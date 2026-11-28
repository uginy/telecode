import { readProviderApiKey } from "../config/secrets";
import { THINKING_LEVELS, type ThinkingLevelSetting } from "../config/settings";
import { createRuntime } from "../engine/createRuntime";
import type { RuntimeConfig } from "../engine/types";
import { createWorkspaceTools, filterToolsByAllowed } from "../tools";
import { findProvider, isCliProvider, normalizeProvider, PROVIDER_CATALOG, providerRequiresApiKey } from "./providerCatalog";

export const AGENTS_BLOCK_MARKER = "```telecode-agents";
export const MAX_SUBAGENTS = 5;
export const SUBAGENT_TIMEOUT_MS = 10 * 60_000;
export const SUBAGENT_REPORT_CHARS = 4_000;
/** Same set as the strict safe-mode profile. */
const READ_ONLY_TOOLS = ["read", "glob", "grep"];

export interface SubagentTask {
	role: string;
	prompt: string;
	provider?: string;
	model?: string;
	thinking?: ThinkingLevelSetting;
}

type SubagentStatus = "ok" | "error" | "timeout" | "aborted";

const optionalString = (value: unknown) => value === undefined || typeof value === "string";
const isText = (value: unknown) => typeof value === "string" && value.trim().length > 0;

/** Parses the JSON inside a telecode-agents block; returns an error message for the agent on bad input. */
export function parseAgentsBlock(json: string): SubagentTask[] | string {
	let value: unknown;
	try {
		value = JSON.parse(json);
	} catch (error) {
		return `invalid JSON (${error instanceof Error ? error.message : String(error)})`;
	}
	if (!Array.isArray(value)) return "the block must hold a JSON array of agents";
	if (value.length < 1 || value.length > MAX_SUBAGENTS) return `use 1 to ${MAX_SUBAGENTS} agents, got ${value.length}`;
	for (const [index, item] of value.entries()) {
		const task = item as Record<string, unknown>;
		const where = `agent #${index + 1}`;
		if (!task || typeof task !== "object") return `${where} must be an object`;
		if (!isText(task.role) || !isText(task.prompt)) return `${where} needs non-empty "role" and "prompt" strings`;
		if (!optionalString(task.provider) || !optionalString(task.model)) return `${where}: "provider" and "model" must be strings`;
		if (task.thinking !== undefined && !(THINKING_LEVELS as readonly unknown[]).includes(task.thinking)) {
			return `${where}: "thinking" must be one of ${THINKING_LEVELS.join(", ")}`;
		}
	}
	return value as SubagentTask[];
}

function resolveConfig(task: SubagentTask, main: RuntimeConfig, thinking: ThinkingLevelSetting): RuntimeConfig | string {
	const mainProvider = normalizeProvider(main.provider);
	const provider = normalizeProvider(task.provider || main.provider);
	const same = provider === mainProvider;
	const option = findProvider(provider);
	if (!same && !option) return `Unknown provider "${provider}".`;

	const model = (task.model || (same ? main.model : option?.defaultModel) || "").trim();
	if (!model && !isCliProvider(provider)) return `Model is required for provider "${provider}".`;

	const apiKey = (same && main.apiKey) || readProviderApiKey(provider);
	if (providerRequiresApiKey(provider) && !apiKey) return `No API key saved for provider "${provider}".`;

	return {
		provider,
		model,
		apiKey,
		baseUrl: same ? main.baseUrl : option?.baseUrl,
		maxSteps: main.maxSteps,
		allowedTools: READ_ONLY_TOOLS,
		cwd: main.cwd,
		responseStyle: main.responseStyle,
		language: main.language,
		allowOutOfWorkspace: false,
		thinkingLevel: thinking,
		safeModeProfile: "strict",
	};
}

function subagentPrompt(task: SubagentTask): string {
	return [
		`You are a read-only sub-agent with the role "${task.role}".`,
		"You can read and search files in the workspace but cannot change anything.",
		"Do the task below and finish with a concise report of findings, citing file:line where relevant.",
		"",
		"Task:",
		task.prompt,
	].join("\n");
}

/** The final report sits at the end of the stream, so keep the tail. */
const tail = (value: string) => (value.length > SUBAGENT_REPORT_CHARS ? `…${value.slice(-SUBAGENT_REPORT_CHARS)}` : value);

async function runSubagent(task: SubagentTask, main: RuntimeConfig, signal: AbortSignal): Promise<{ status: SubagentStatus; section: string }> {
	const thinking = task.thinking ?? main.thinkingLevel ?? "off";
	const config = resolveConfig(task, main, thinking);
	const label = typeof config === "string" ? normalizeProvider(task.provider || main.provider) : `${config.provider}/${config.model || "default"}`;
	const result = (status: SubagentStatus, body: string) => ({ status, section: `## ${task.role} (${label}, thinking=${thinking}) — ${status}\n${body}` });
	if (typeof config === "string") return result("error", config);
	if (signal.aborted) return result("aborted", "Not started: the task was stopped.");

	let output = "";
	let error: string | undefined;
	let stopped: SubagentStatus | undefined;
	let abortRuntime = () => {};
	const stop = (status: SubagentStatus) => {
		stopped ??= status;
		abortRuntime();
	};
	const onAbort = () => stop("aborted");
	signal.addEventListener("abort", onAbort, { once: true });
	const timer = setTimeout(() => stop("timeout"), SUBAGENT_TIMEOUT_MS);
	try {
		// open_workspace is always allowed by the filter but opens a VS Code folder, so it is not read-only.
		const tools = filterToolsByAllowed(createWorkspaceTools(), READ_ONLY_TOOLS).filter((tool) => tool.name !== "open_workspace");
		// Plain createRuntime, not the orchestrating wrapper: sub-agents cannot start sub-agents.
		const { runtime } = createRuntime(config, tools);
		abortRuntime = () => runtime.abort();
		runtime.onEvent((event) => {
			if (event.type === "text_delta") output += event.delta;
			else if (event.type === "error") error ??= event.message;
		});
		await runtime.prompt(subagentPrompt(task));
	} catch (err) {
		error ??= err instanceof Error ? err.message : String(err);
	} finally {
		clearTimeout(timer);
		signal.removeEventListener("abort", onAbort);
	}

	const status = stopped ?? (error ? "error" : "ok");
	const report = tail(output.trim());
	const reason = status === "timeout" ? `Stopped after ${SUBAGENT_TIMEOUT_MS / 60_000} minutes.` : status === "ok" ? undefined : error;
	return result(status, [report || (reason ? "" : "(no output)"), reason && `Error: ${reason}`].filter(Boolean).join("\n\n"));
}

/** Runs all sub-agents at once and returns their reports, one section each. Never throws. */
export async function runSubagents(
	tasks: SubagentTask[],
	main: RuntimeConfig,
	signal: AbortSignal,
	onStatus: (message: string) => void,
): Promise<string> {
	const sections = await Promise.all(
		tasks.map(async (task) => {
			const { status, section } = await runSubagent(task, main, signal);
			onStatus(`subagent_done role=${task.role} status=${status}`);
			return section;
		}),
	);
	return sections.join("\n\n");
}

function availableProviders(main: RuntimeConfig): string {
	const mainId = normalizeProvider(main.provider);
	const others = PROVIDER_CATALOG.filter(
		(option) => option.id !== mainId && (option.kind === "cli" || (option.kind === "api" && readProviderApiKey(option.id))),
	).map((option) => (option.kind === "api" && !option.defaultModel ? `${option.id} (needs model)` : option.id));
	return [`${mainId} (yours, model ${main.model || "default"})`, ...others].join(", ");
}

/** Prepended to every task of the main agent, so it survives context compaction and restored history. */
export function subagentsInstruction(main: RuntimeConfig): string {
	return [
		`[TeleCode] You can delegate to up to ${MAX_SUBAGENTS} read-only sub-agents that run in parallel, each with its own provider, model and reasoning level.`,
		"Use this only when the task clearly benefits from independent looks (for example, reviewing the project from several angles); otherwise ignore it.",
		"To use it, end your reply with exactly one block like this and write nothing after it:",
		AGENTS_BLOCK_MARKER,
		'[{"role":"security","prompt":"self-contained task","provider":"codex","model":"optional","thinking":"high"}]',
		"```",
		"provider, model and thinking are optional and default to yours. Sub-agents do not see this conversation, so every prompt must be self-contained.",
		"You will then receive their reports and write the final answer.",
		`Providers: ${availableProviders(main)}. Thinking: ${THINKING_LEVELS.join(", ")}.`,
	].join("\n");
}

export function reportsPrompt(reports: string, steered: string[]): string {
	const notes = steered.length > 0 ? `\n\nUser messages sent while sub-agents ran:\n${steered.join("\n")}` : "";
	return `[TeleCode] Sub-agent reports are below. Write the final answer for the user from them; do not start sub-agents again.${notes}\n\n${reports}`;
}

export function invalidBlockPrompt(error: string): string {
	return `[TeleCode] Your telecode-agents block was not run: ${error}. Send a corrected block, or answer without sub-agents.`;
}
