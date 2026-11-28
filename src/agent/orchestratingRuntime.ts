import type { AgentRuntime, ImageContentExt, RuntimeConfig, RuntimeEvent, RuntimeListener } from "../engine/types";
import {
	AGENTS_BLOCK_MARKER,
	invalidBlockPrompt,
	parseAgentsBlock,
	reportsPrompt,
	runSubagents,
	subagentsInstruction,
	type SubagentTask,
} from "./subagents";

/** Follow-up prompts per task: one for a corrected block, one for the reports. */
const MAX_FOLLOW_UPS = 2;
const HEARTBEAT_MS = 30_000;
const FENCE = "```";

/** Length of the longest tail of text that could be the start of the marker. */
function markerPrefixLength(text: string): number {
	for (let length = Math.min(AGENTS_BLOCK_MARKER.length - 1, text.length); length > 0; length--) {
		if (text.endsWith(AGENTS_BLOCK_MARKER.slice(0, length))) return length;
	}
	return 0;
}

/**
 * Streams a turn's text while holding back a telecode-agents block until the turn shows whether
 * it is a request (nothing after it) or an example (text follows, so it is shown after all).
 */
export class AgentsBlockFilter {
	private text = "";
	private shown = 0;

	push(delta: string): string {
		this.text += delta;
		return this.flushTo(this.scan(false).visible);
	}

	/** Ends the turn: the rest of the visible text, and the block body when the turn ended with one. */
	end(): { delta: string; block?: string } {
		const { visible, block } = this.scan(true);
		const delta = this.flushTo(visible);
		this.text = "";
		this.shown = 0;
		return { delta, block };
	}

	private flushTo(end: number): string {
		if (end <= this.shown) return "";
		const delta = this.text.slice(this.shown, end);
		this.shown = end;
		return delta;
	}

	private scan(ended: boolean): { visible: number; block?: string } {
		const text = this.text;
		const plain = { visible: ended ? text.length : text.length - markerPrefixLength(text) };
		const start = text.lastIndexOf(AGENTS_BLOCK_MARKER);
		if (start === -1) return plain;
		const bodyStart = start + AGENTS_BLOCK_MARKER.length;
		const close = text.indexOf(FENCE, bodyStart);
		const body = close === -1 ? text.slice(bodyStart) : text.slice(bodyStart, close);
		if (close !== -1 && text.slice(close + FENCE.length).trim() !== "") return plain;
		return ended ? { visible: start, block: body } : { visible: start };
	}
}

/**
 * Wraps the main agent's runtime so any engine (pi or CLI) can start sub-agents: the agent ends a turn
 * with a telecode-agents block, the wrapper runs the sub-agents and sends their reports back to the
 * same session. Consumers see one task: the block is hidden and the intermediate "done" is held back.
 */
export class OrchestratingRuntime implements AgentRuntime {
	readonly engine: AgentRuntime["engine"];
	readonly steer?: (message: string) => void;
	readonly getModelInfo?: AgentRuntime["getModelInfo"];
	readonly getPromptInfo?: AgentRuntime["getPromptInfo"];
	readonly getMessages?: AgentRuntime["getMessages"];

	private readonly listeners = new Set<RuntimeListener>();
	private readonly filter = new AgentsBlockFilter();
	private block: string | undefined;
	private turnFailed = false;
	private orchestrating = false;
	private aborted = false;
	private steered: string[] = [];
	private controller = new AbortController();

	constructor(
		private readonly inner: AgentRuntime,
		private readonly config: RuntimeConfig,
	) {
		this.engine = inner.engine;
		this.getModelInfo = inner.getModelInfo?.bind(inner);
		this.getPromptInfo = inner.getPromptInfo?.bind(inner);
		this.getMessages = inner.getMessages?.bind(inner);
		const innerSteer = inner.steer?.bind(inner);
		if (innerSteer) {
			this.steer = (message) => (this.orchestrating ? void this.steered.push(message) : innerSteer(message));
		}
		inner.onEvent((event) => this.handle(event));
	}

	async prompt(message: string, images?: ImageContentExt[]): Promise<void> {
		this.aborted = false;
		this.controller = new AbortController();
		this.steered = [];
		let spawned = false;
		let next = `${subagentsInstruction(this.config)}\n\nUser task:\n${message}`;
		let nextImages = images;

		for (let followUps = 0; ; followUps++) {
			this.block = undefined;
			this.turnFailed = false;
			await this.inner.prompt(next, nextImages);
			const block = this.block;
			if (block === undefined || this.aborted) return;

			if (spawned || followUps >= MAX_FOLLOW_UPS) {
				this.emit({ type: "status", message: "subagents_ignored: sub-agents already ran for this task" });
				this.emit({ type: "done" });
				return;
			}
			const tasks = parseAgentsBlock(block);
			if (typeof tasks === "string") {
				this.emit({ type: "status", message: `subagents_invalid ${tasks}` });
				next = invalidBlockPrompt(tasks);
			} else {
				spawned = true;
				const reports = await this.runTasks(tasks);
				if (this.aborted) {
					this.emit({ type: "error", message: "Task interrupted." });
					return;
				}
				next = reportsPrompt(reports, this.steered.splice(0));
			}
			nextImages = undefined;
		}
	}

	abort(): void {
		this.aborted = true;
		this.controller.abort();
		this.inner.abort();
	}

	onEvent(listener: RuntimeListener): () => void {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}

	private async runTasks(tasks: SubagentTask[]): Promise<string> {
		this.orchestrating = true;
		const status = (message: string) => this.emit({ type: "status", message });
		status(`subagents_start count=${tasks.length} roles=${tasks.map((task) => task.role).join(",")}`);
		// Keeps the task watchdog from treating quiet sub-agents as a hung task.
		const heartbeat = setInterval(() => status("event:subagents_heartbeat"), HEARTBEAT_MS);
		try {
			return await runSubagents(tasks, this.config, this.controller.signal, status);
		} finally {
			clearInterval(heartbeat);
			this.orchestrating = false;
		}
	}

	private handle(event: RuntimeEvent): void {
		if (event.type === "text_delta") {
			const delta = this.filter.push(event.delta);
			if (delta) this.emit({ type: "text_delta", delta });
			return;
		}
		if (event.type === "error" || event.type === "done") {
			const { delta, block } = this.filter.end();
			if (delta) this.emit({ type: "text_delta", delta });
			if (event.type === "error") this.turnFailed = true;
			// A turn that ends with a request keeps its "done": prompt() decides what happens next.
			if (event.type === "done" && block !== undefined && !this.turnFailed) {
				this.block = block;
				return;
			}
		}
		this.emit(event);
	}

	private emit(event: RuntimeEvent): void {
		for (const listener of this.listeners) listener(event);
	}
}
