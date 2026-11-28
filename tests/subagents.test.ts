import { afterEach, describe, expect, it, vi } from "vitest";
import type { AgentTool } from "@earendil-works/pi-agent-core";
import type { RuntimeConfig, RuntimeListener } from "../src/engine/types";

const { createRuntimeMock, readProviderApiKeyMock } = vi.hoisted(() => ({
	createRuntimeMock: vi.fn(),
	readProviderApiKeyMock: vi.fn((_provider: string) => ""),
}));

vi.mock("vscode", () => ({
	workspace: {
		getConfiguration: () => ({ get: () => undefined }),
		workspaceFolders: [{ uri: { fsPath: "/test/workspace" }, name: "workspace" }],
	},
	Uri: { file: (f: string) => ({ fsPath: f }) },
	DiagnosticSeverity: { Error: 0, Warning: 1, Information: 2, Hint: 3 },
}));
vi.mock("../src/engine/createRuntime", () => ({ createRuntime: createRuntimeMock }));
vi.mock("../src/config/secrets", () => ({ readProviderApiKey: readProviderApiKeyMock }));

import {
	parseAgentsBlock,
	runSubagents,
	subagentsInstruction,
	SUBAGENT_REPORT_CHARS,
	SUBAGENT_TIMEOUT_MS,
	type SubagentTask,
} from "../src/agent/subagents";

const main: RuntimeConfig = {
	provider: "anthropic",
	model: "claude-main",
	apiKey: "main-key",
	maxSteps: 30,
	allowedTools: [],
	cwd: "/test/workspace",
	thinkingLevel: "medium",
	safeModeProfile: "power",
	allowOutOfWorkspace: true,
};

type Behavior = (emit: RuntimeListener, aborted: Promise<void>) => Promise<void>;

/** Each call to createRuntime takes the next behavior; records config, tools and abort calls. */
function queueRuntimes(...behaviors: Behavior[]) {
	const calls: { config: RuntimeConfig; tools: AgentTool[]; abort: ReturnType<typeof vi.fn> }[] = [];
	createRuntimeMock.mockImplementation((config: RuntimeConfig, tools: AgentTool[]) => {
		const behavior = behaviors[calls.length];
		const listeners: RuntimeListener[] = [];
		let resolveAbort = () => {};
		const aborted = new Promise<void>((resolve) => (resolveAbort = resolve));
		const abort = vi.fn(() => resolveAbort());
		calls.push({ config, tools, abort });
		return {
			engine: "pi",
			runtime: {
				engine: "pi",
				abort,
				onEvent: (listener: RuntimeListener) => {
					listeners.push(listener);
					return () => {};
				},
				prompt: () => behavior((event) => listeners.forEach((l) => l(event)), aborted),
			},
		};
	});
	return calls;
}

const reply = (text: string): Behavior => async (emit) => {
	emit({ type: "text_delta", delta: text });
	emit({ type: "done" });
};

const untilAborted: Behavior = async (emit, aborted) => {
	await aborted;
	emit({ type: "error", message: "Task interrupted." });
};

const run = (tasks: SubagentTask[], signal = new AbortController().signal, onStatus = vi.fn()) =>
	runSubagents(tasks, main, signal, onStatus);

describe("parseAgentsBlock", () => {
	it("accepts a valid array", () => {
		expect(parseAgentsBlock('[{"role":"a","prompt":"x","provider":"codex","thinking":"high"}]')).toEqual([
			{ role: "a", prompt: "x", provider: "codex", thinking: "high" },
		]);
	});

	it.each([
		["not json", "invalid JSON"],
		['{"role":"a"}', "JSON array"],
		["[]", "1 to 5 agents, got 0"],
		[JSON.stringify(Array.from({ length: 6 }, () => ({ role: "a", prompt: "x" }))), "got 6"],
		['[{"role":"a"}]', 'non-empty "role" and "prompt"'],
		['[{"role":"a","prompt":"x","model":1}]', '"provider" and "model" must be strings'],
		['[{"role":"a","prompt":"x","thinking":"huge"}]', '"thinking" must be one of'],
	])("rejects %s", (json, error) => {
		expect(parseAgentsBlock(json)).toContain(error);
	});
});

describe("runSubagents", () => {
	afterEach(() => {
		vi.clearAllMocks();
		readProviderApiKeyMock.mockImplementation(() => "");
		vi.useRealTimers();
	});

	it("runs sub-agents in parallel with their own read-only config", async () => {
		let started = 0;
		let release = () => {};
		const bothStarted = new Promise<void>((resolve) => (release = resolve));
		const waitForBoth = (text: string): Behavior => async (emit) => {
			if (++started === 2) release();
			await bothStarted;
			emit({ type: "text_delta", delta: text });
		};
		readProviderApiKeyMock.mockImplementation((provider) => (provider === "openai" ? "openai-key" : ""));
		const calls = queueRuntimes(waitForBoth("security report"), waitForBoth("perf report"));
		const onStatus = vi.fn();

		const output = await run(
			[
				{ role: "security", prompt: "check auth" },
				{ role: "perf", prompt: "check loops", provider: "openai", model: "gpt-x", thinking: "high" },
			],
			undefined,
			onStatus,
		);

		expect(calls.map((c) => [c.config.provider, c.config.model, c.config.apiKey, c.config.thinkingLevel])).toEqual([
			["anthropic", "claude-main", "main-key", "medium"],
			["openai", "gpt-x", "openai-key", "high"],
		]);
		for (const { config, tools } of calls) {
			expect(config).toMatchObject({ safeModeProfile: "strict", allowOutOfWorkspace: false, cwd: "/test/workspace" });
			const names = tools.map((tool) => tool.name);
			expect(names).toContain("read_file");
			for (const forbidden of ["write_file", "edit_file", "bash", "open_workspace"]) expect(names).not.toContain(forbidden);
		}
		expect(output).toContain("## security (anthropic/claude-main, thinking=medium) — ok\nsecurity report");
		expect(output).toContain("## perf (openai/gpt-x, thinking=high) — ok\nperf report");
		expect(onStatus).toHaveBeenCalledWith("subagent_done role=perf status=ok");
	});

	it("reports each failure in its own section without stopping the others", async () => {
		const calls = queueRuntimes(reply("fine"), async (emit) => {
			emit({ type: "error", message: "rate limited" });
		});

		const output = await run([
			{ role: "a", prompt: "x" },
			{ role: "b", prompt: "x" },
			{ role: "c", prompt: "x", provider: "openai", model: "gpt-x" },
			{ role: "d", prompt: "x", provider: "openai" },
			{ role: "e", prompt: "x", provider: "nope" },
		]);

		expect(calls).toHaveLength(2);
		expect(output).toContain("## a (anthropic/claude-main, thinking=medium) — ok\nfine");
		expect(output).toContain("— error\nError: rate limited");
		expect(output).toContain('## c (openai, thinking=medium) — error\nNo API key saved for provider "openai".');
		expect(output).toContain('## d (openai, thinking=medium) — error\nModel is required for provider "openai".');
		expect(output).toContain('Unknown provider "nope".');
	});

	it("uses the CLI default model when none is given", async () => {
		const calls = queueRuntimes(reply("ok"));
		await run([{ role: "cli", prompt: "x", provider: "codex" }]);
		expect(calls[0].config).toMatchObject({ provider: "codex", model: "default", safeModeProfile: "strict" });
	});

	it("aborts every sub-agent when the signal fires", async () => {
		const calls = queueRuntimes(untilAborted, untilAborted);
		const controller = new AbortController();
		const pending = run([{ role: "a", prompt: "x" }, { role: "b", prompt: "x" }], controller.signal);
		await vi.waitFor(() => expect(calls).toHaveLength(2));
		controller.abort();

		const output = await pending;
		expect(calls.every((c) => c.abort.mock.calls.length === 1)).toBe(true);
		expect(output.match(/— aborted/g)).toHaveLength(2);
	});

	it("stops a sub-agent at the timeout", async () => {
		vi.useFakeTimers();
		const calls = queueRuntimes(async (emit, aborted) => {
			emit({ type: "text_delta", delta: "partial" });
			await untilAborted(emit, aborted);
		});
		const pending = run([{ role: "slow", prompt: "x" }]);
		await vi.advanceTimersByTimeAsync(SUBAGENT_TIMEOUT_MS);

		const output = await pending;
		expect(calls[0].abort).toHaveBeenCalledOnce();
		expect(output).toContain("— timeout\npartial\n\nError: Stopped after 10 minutes.");
	});

	it("keeps only the tail of a long answer", async () => {
		queueRuntimes(reply(`${"x".repeat(10_000)}FINAL`));
		const output = await run([{ role: "long", prompt: "x" }]);
		expect(output).toContain("FINAL");
		expect(output.length).toBeLessThan(SUBAGENT_REPORT_CHARS + 200);
	});
});

describe("subagentsInstruction", () => {
	it("lists only providers that can run", () => {
		readProviderApiKeyMock.mockImplementation((provider) => (provider === "openai" ? "k" : ""));
		const text = subagentsInstruction(main);
		expect(text).toContain("anthropic (yours, model claude-main)");
		expect(text).toContain("codex");
		expect(text).toContain("openai (needs model)");
		expect(text).not.toContain("deepseek");
		expect(text).toContain("```telecode-agents");
	});
});
