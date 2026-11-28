import { afterEach, describe, expect, it, vi } from "vitest";
import type { AgentRuntime, RuntimeConfig, RuntimeEvent, RuntimeListener } from "../src/engine/types";

const { runSubagentsMock } = vi.hoisted(() => ({ runSubagentsMock: vi.fn() }));

vi.mock("vscode", () => ({ workspace: { workspaceFolders: [] }, DiagnosticSeverity: {} }));
vi.mock("../src/config/secrets", () => ({ readProviderApiKey: () => "" }));
vi.mock("../src/agent/subagents", async (importOriginal) => ({
	...(await importOriginal<typeof import("../src/agent/subagents")>()),
	runSubagents: runSubagentsMock,
}));

import { AgentsBlockFilter, OrchestratingRuntime } from "../src/agent/orchestratingRuntime";

const config: RuntimeConfig = { provider: "openai", model: "gpt-x", apiKey: "k", maxSteps: 5, allowedTools: [], cwd: "/w" };

type Turn = { deltas: string[]; end?: "done" | "error" };
const block = (json: string) => `\`\`\`telecode-agents\n${json}\n\`\`\`\n`;
const VALID = '[{"role":"security","prompt":"check auth"}]';

/** Inner runtime that plays one scripted turn per prompt() call. */
function createInner(...turns: Turn[]) {
	const listeners = new Set<RuntimeListener>();
	const prompts: string[] = [];
	const inner: AgentRuntime & { abort: ReturnType<typeof vi.fn>; steer: ReturnType<typeof vi.fn> } = {
		engine: "cli",
		abort: vi.fn(),
		steer: vi.fn(),
		onEvent: (listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		},
		prompt: vi.fn(async (message: string) => {
			prompts.push(message);
			const turn = turns[prompts.length - 1] ?? { deltas: [] };
			for (const delta of turn.deltas) listeners.forEach((l) => l({ type: "text_delta", delta }));
			const end = turn.end ?? "done";
			listeners.forEach((l) => l(end === "done" ? { type: "done" } : { type: "error", message: "boom" }));
		}),
	};
	return { inner, prompts };
}

function start(...turns: Turn[]) {
	const { inner, prompts } = createInner(...turns);
	const runtime = new OrchestratingRuntime(inner, config);
	const events: RuntimeEvent[] = [];
	runtime.onEvent((event) => events.push(event));
	const text = () => events.flatMap((e) => (e.type === "text_delta" ? [e.delta] : [])).join("");
	const count = (type: RuntimeEvent["type"]) => events.filter((e) => e.type === type).length;
	const statuses = () => events.flatMap((e) => (e.type === "status" ? [e.message] : []));
	return { runtime, inner, prompts, events, text, count, statuses };
}

describe("AgentsBlockFilter", () => {
	it("holds back a split marker and releases it when it turns out to be plain text", () => {
		const filter = new AgentsBlockFilter();
		expect(filter.push("see ``")).toBe("see ");
		expect(filter.push("`ts\ncode")).toBe("```ts\ncode");
		expect(filter.end()).toEqual({ delta: "", block: undefined });
	});
});

describe("OrchestratingRuntime", () => {
	afterEach(() => {
		vi.clearAllMocks();
		vi.useRealTimers();
	});

	it("passes a plain turn through and prefixes the instruction", async () => {
		const s = start({ deltas: ["Hello ", "world"] });
		await s.runtime.prompt("hi");

		expect(s.text()).toBe("Hello world");
		expect(s.count("done")).toBe(1);
		expect(s.prompts[0]).toMatch(/^\[TeleCode\] You can delegate[\s\S]*User task:\nhi$/);
		expect(runSubagentsMock).not.toHaveBeenCalled();
	});

	it("runs a trailing block, hides it and sends the reports back to the same session", async () => {
		runSubagentsMock.mockResolvedValue("## security — ok\nall good");
		const json = block(VALID);
		// The marker arrives split across three chunks.
		const s = start({ deltas: [`Plan:\n${json.slice(0, 2)}`, json.slice(2, 10), json.slice(10)] }, { deltas: ["Final answer"] });
		await s.runtime.prompt("review");

		expect(runSubagentsMock).toHaveBeenCalledWith([{ role: "security", prompt: "check auth" }], config, expect.any(AbortSignal), expect.any(Function));
		expect(s.prompts[1]).toContain("Sub-agent reports are below");
		expect(s.prompts[1]).toContain("## security — ok\nall good");
		expect(s.text()).toBe("Plan:\nFinal answer");
		expect(s.count("done")).toBe(1);
		expect(s.events.at(-1)).toEqual({ type: "done" });
		expect(s.statuses()).toContain("subagents_start count=1 roles=security");
	});

	it("shows a block followed by more text as an example", async () => {
		const s = start({ deltas: ["Format:\n", block(VALID), "That is how it looks."] });
		await s.runtime.prompt("explain");

		expect(s.text()).toBe(`Format:\n${block(VALID)}That is how it looks.`);
		expect(runSubagentsMock).not.toHaveBeenCalled();
		expect(s.count("done")).toBe(1);
	});

	it("asks for a fix once on a broken block, then runs the corrected one", async () => {
		runSubagentsMock.mockResolvedValue("reports");
		const s = start({ deltas: [block("not json")] }, { deltas: [block(VALID)] }, { deltas: ["Done"] });
		await s.runtime.prompt("review");

		expect(s.prompts[1]).toContain("block was not run: invalid JSON");
		expect(s.statuses().some((m) => m.startsWith("subagents_invalid invalid JSON"))).toBe(true);
		expect(runSubagentsMock).toHaveBeenCalledOnce();
		expect(s.text()).toBe("Done");
		expect(s.count("done")).toBe(1);
	});

	it("ignores a second request after the sub-agents ran", async () => {
		runSubagentsMock.mockResolvedValue("reports");
		const s = start({ deltas: [block(VALID)] }, { deltas: ["Summary\n", block(VALID)] });
		await s.runtime.prompt("review");

		expect(runSubagentsMock).toHaveBeenCalledOnce();
		expect(s.prompts).toHaveLength(2);
		expect(s.statuses()).toContain("subagents_ignored: sub-agents already ran for this task");
		expect(s.text()).toBe("Summary\n");
		expect(s.count("done")).toBe(1);
	});

	it("does not run a block from a failed turn", async () => {
		const s = start({ deltas: [block(VALID)], end: "error" });
		await s.runtime.prompt("review");

		expect(runSubagentsMock).not.toHaveBeenCalled();
		expect(s.count("error")).toBe(1);
		expect(s.prompts).toHaveLength(1);
	});

	it("stops the sub-agents and sends nothing more on abort", async () => {
		runSubagentsMock.mockImplementation(
			(_tasks, _config, signal: AbortSignal) => new Promise((resolve) => signal.addEventListener("abort", () => resolve("aborted"))),
		);
		const s = start({ deltas: [block(VALID)] });
		const pending = s.runtime.prompt("review");
		await vi.waitFor(() => expect(runSubagentsMock).toHaveBeenCalled());
		s.runtime.abort();
		await pending;

		expect(s.inner.abort).toHaveBeenCalledOnce();
		expect(s.prompts).toHaveLength(1);
		expect(s.events.at(-1)).toEqual({ type: "error", message: "Task interrupted." });
	});

	it("queues steer messages while sub-agents run and passes them on otherwise", async () => {
		let finish = (_value: string) => {};
		runSubagentsMock.mockImplementation(() => new Promise((resolve) => (finish = resolve)));
		const s = start({ deltas: [block(VALID)] }, { deltas: ["ok"] });
		s.runtime.steer?.("before");
		expect(s.inner.steer).toHaveBeenCalledWith("before");

		const pending = s.runtime.prompt("review");
		await vi.waitFor(() => expect(runSubagentsMock).toHaveBeenCalled());
		s.runtime.steer?.("also check logging");
		finish("reports");
		await pending;

		expect(s.inner.steer).toHaveBeenCalledOnce();
		expect(s.prompts[1]).toContain("User messages sent while sub-agents ran:\nalso check logging");
	});

	it("sends heartbeats while sub-agents run", async () => {
		vi.useFakeTimers();
		let finish = (_value: string) => {};
		runSubagentsMock.mockImplementation(() => new Promise((resolve) => (finish = resolve)));
		const s = start({ deltas: [block(VALID)] }, { deltas: ["ok"] });
		const pending = s.runtime.prompt("review");
		await vi.advanceTimersByTimeAsync(61_000);
		finish("reports");
		await pending;
		await vi.advanceTimersByTimeAsync(60_000);

		expect(s.statuses().filter((m) => m === "event:subagents_heartbeat")).toHaveLength(2);
	});
});
