# Change Log

All notable changes to the "telecode-ai" extension will be documented in this file.

## [0.3.0] - 2026-11-28

- Added parallel sub-agents: for a task such as "check the project from several angles" the agent can start up to 5 read-only sub-agents at once, each with its own role, provider, model and reasoning level, and then write one answer from their reports. It works with every provider, Claude Code, Codex and Antigravity CLIs included, in VS Code, Telegram and WhatsApp. Sub-agents can only read and search files, stop after 10 minutes, and stop with the task. See the README.
- The About tab heading is now "What's new" and lists sub-agents first.

## [0.2.2] - 2026-11-21

- Claude Code CLI model list: dropped the bare `fable`/`opus`/`sonnet`/`haiku` aliases; it shows `default` and the versioned models only.

## [0.2.1] - 2026-11-21

- Claude Code CLI now lists every model of the signed-in account (read from the CLI's own model cache, e.g. `claude-fable-5-2` and Fable 1M) after the `fable`/`opus`/`sonnet`/`haiku` aliases, newest first, with the reasoning levels of each model. Before, it offered only `opus`, `sonnet` and `haiku`.
- The model picker shows up to 100 models (it scrolls) instead of cutting the list at 12.
- Refreshing the model list shows "Loading models…" in the picker and spins the refresh button until the list arrives; a failed load no longer leaves the picker stuck. Status notes are translated.

## [0.2.0] - 2026-11-21

- Added subscriptions through local CLIs: pick Claude Code, Codex or Antigravity CLI as the provider to run tasks on the plan you are signed in to in that CLI. The CLI takes the whole task with its own tools, continues its session between tasks, and gets its permission mode from the Safe Mode Profile. TeleCode tools, prompt stack, `maxSteps`, steering and images do not apply to CLI runs.
- The provider is now a grouped dropdown instead of a text field. Added xAI, DeepSeek, Mistral, Groq, Cerebras, Z.AI, Fireworks, Together, Kimi For Coding, LM Studio and a Custom OpenAI-compatible entry; old values such as `moonshot` keep working.
- Each provider keeps its own API key in SecretStorage; the previous single key moves to the selected provider.
- Model lists load live from the provider's API (OpenAI-style `/models`, Anthropic, Google, Mistral) as soon as the provider is picked, newest first. The bundled list is used only without a key or when listing fails, with a note.
- Models newer than the bundled catalog (e.g. `claude-fable-5-2`) take the API and reasoning settings of their closest family member.
- The Reasoning dropdown shows the levels the selected model supports; `xhigh` and `max` were added to `telecode.thinkingLevel` and `/think`.
- Model discovery now names the API key on HTTP 401/403.
- The About tab lists what is new.

## [0.1.25] - 2026-11-02

- Fixed the agent always replying in Russian when the language setting is `auto` (the default): it now answers in the language of the request.
- Telegram status messages now follow the UI language / VS Code locale instead of defaulting to Russian.

## [0.1.24] - 2026-10-25

- The agent now follows repository rules from `AGENTS.md`, `CLAUDE.md` and `.cursorrules` in the workspace root.
- Long runs stay inside the model context window: older large tool outputs are trimmed before each request.
- Plain messages sent while a task is running now steer that task instead of queueing a new one; `/run` still queues.
- Added the `telecode.thinkingLevel` setting and `/think` command for models that support reasoning.
- Telegram task reviews now carry Commit / Revert / Changes / Rerun buttons.
- Removed the non-existent `TodoWrite` and `Task` tools from the default allowed tools.
- Fixed `/task last` and history order when two tasks finish in the same millisecond.

## [0.1.23] - 2026-10-20

- Added privacy-first, lightweight telemetry using PostHog to monitor extension adoption, geographic regions, and core channel activity.
- Integrated strict adherence to `vscode.env.isTelemetryEnabled` and anonymized distinct identifiers (zero PII, no code or workspace data tracked).
- Added web analytics to the landing page with event tracking for language switching and Marketplace install clicks.

## [0.1.22] - 2026-10-16

- Replaced the model dropdown with searchable autocomplete, keyboard navigation and a free-model filter based on OpenRouter pricing.
- Updated the agent runtime to `@earendil-works/pi-agent-core` and `pi-ai` 1.3.0 with native provider registration and sequential tool execution.
- Updated WhatsApp to the patched Baileys 6.7.24 release, pinned exactly to avoid resolving the deprecated 6.17.16 version.
- Added a connection test for the selected model and key without sending workspace contents or running tools.
- Updated model defaults and discovery, including tool-capable OpenRouter models and built-in lists for direct providers.
- Migrated existing API keys and Telegram tokens to scoped VS Code SecretStorage; failed migrations preserve plaintext values.
- Blocked Telegram startup without a valid allowed chat ID and excluded local task/session data from VSIX packages.
- Enforced tool-call limits and corrected failure propagation so provider errors are not recorded as successful tasks.
- Guarded task commit/revert against pre-existing work and subsequent file edits; task commits preserve unrelated staged changes.
- Included the webview in release builds and corrected its TypeScript configuration.
- Improved WhatsApp QR rendering and stopped reconnect loops when another session replaces the connection.
- Updated onboarding, permission descriptions and dependency tooling.

## [0.1.20]

- **Remote Control**: Added shared remote task history filters, task lookup helpers, artifacts delivery, lightweight remote git commands, workspace project memory commands, and persisted recurring schedules for Telegram and WhatsApp.
- **Scheduler**: Lowered the minimum recurring interval to `1` minute for practical testing and lightweight automation.
- **Messenger UX**: Reduced WhatsApp scheduled-task reply noise, removed unnecessary auto-review noise for read-only questions, and made remote `git status` output human-readable.
- **Prompting**: Added workspace-scoped project memory injection from `.telecode/project-memory.md`.
- **Testing**: Added `npm test` and `npm run test:coverage`, plus new regression coverage for remote task scoping and persisted schedules.
- **Documentation**: Updated architecture and README docs to reflect the current messenger-first command surface and scheduler capabilities.
- **Architecture**: Reduced `src/extension.ts` to a composition root and moved lifecycle orchestration into dedicated controllers for commands, runtime, channels, config application, dev watchers, settings sync, fetch logging, and UI status handling.
- **Channel Runtime**: Unified Telegram and WhatsApp runtime bootstrap/reuse logic behind a shared channel runtime helper to keep policy/signature behavior consistent.
- **Telegram Maintenance**: Extracted Telegram presentation parsing and task progress/typing helpers from the channel runtime class.
- **WhatsApp Maintenance**: Extracted WhatsApp message parsing, payload summarization, and presentation helpers from the channel runtime class.
- **Tests**: Added regression coverage for config apply scheduling, command dispatch, shared channel runtime bootstrap, Telegram presentation/progress, and WhatsApp helper modules.

## [0.1.19]

- **Native Toolchain Expansion**: Added two powerful zero-dependency tools that significantly expand autonomous capabilities:
  - `fetch_url`: Empowers the agent to read readable text from any HTTP website without relying on external APIs.
  - `diagnostics`: Allows the agent to instantly read VS Code TypeScript/ESLint errors without running compilers, dramatically speeding up the debug loop.
- **Default Tools**: Enabled `Fetch` and `Diagnostics` as default tools for balanced and power mode profiles.

## [0.1.18]

- **WhatsApp Enhancements**: Added logging of WhatsApp tool invocations directly into the task timeline for better traceability.
- **Log Management**: Renamed channel log retention settings and unified them to be shared across all communication channels.
- **Maintenance**: Refined runtime/config cleanup processes and standardized TypeScript formatting across the codebase.

## [0.1.17]

- **Compatibility**: Downgraded VS Code engine requirement and `@types/vscode` to `^1.107.0` to ensure full compatibility with AntiGravityIDE.
- **Documentation**: Updated `AGENTS.md` to include comprehensive Git workflow guidelines for the autonomous agent.

## [0.1.16]

- **Build Fix**: Resolved extension activation crash (`Cannot find module 'qrcode'`) by explicitly bundling `@whiskeysockets/baileys`, `qrcode`, and `pino` directly into the extension artifact.

## [0.1.15]

- **Panel Onboarding UX**: Added a multilingual info tooltip next to the main header brand to clarify the agent's primary control interface (WhatsApp & Telegram), with refined, glitch-free hover logic for reading tooltip copy.

## [0.1.14]

- **WhatsApp Onboarding**: Injected explicit UI hints in the Settings tab to guide users on correctly starting the agent and scanning the QR code inside the "Logs" tab.

## [0.1.13]

- **Security Awareness**: Highlighted the `Access Mode` field with stark warnings (`Safest` vs `DANGEROUS`) to prevent users from accidentally exposing the autonomous bash execution to arbitrary strangers.
- **Settings Cleanup**: Removed archaic `Recovery On Auth` flags leftover from the Puppeteer architecture, streamlining configuring and the runtime payload.

## [0.1.12]

- **WhatsApp Engine Migration**: Completely replaced heavy Puppeteer/Chrome headless initialization with lightweight WebSockets via `@whiskeysockets/baileys`.
- **Typing Indicators**: The AI now displays a real-time "typing..." ("composing") status in WhatsApp when it’s actively thinking/running tasks.
- **Connection Stability**: Fixed the 405 Connection Failure issues by emulating modern WhatsApp Web handshakes (`fetchLatestBaileysVersion()`, desktop browser spoofing). Disconnected sessions correctly handle stop events without falling into an infinite reconnect loop.
- **QR Code Rendering**: Fixed auth payload payload format to natively render QR codes in the VS Code Webview as SVG.

## [0.1.9]

- **Extension Icon**: Fixed SVG geometry and added `viewBox` for correct rendering in the VS Code Activity Bar.
- **Chat UI Refinement**:
  - Redesigned chat interface with a clean, minimalist aesthetic.
  - Introduced compact control variants to improve UI density.
  - Implemented channel-specific message themes (blue for Telegram, green for WhatsApp).
- **Architecture**: Refactored and decomposed large modules (Messaging Repository, Routing) into smaller, more maintainable components.
- **Documentation**: Streamlined `README.md` by moving specific version highlights to the Change Log.

## [0.1.8]

- Unified top control flow: one Start/Stop toggle now controls runtime + enabled channels.
- Added WhatsApp access policy settings: `self`, `allowlist`, `all`, plus allowlist phone list.
- Hardened Telegram startup path (preflight + non-blocking polling start behavior).
- Improved grouped logs with clearer channel filtering and reduced noisy prefixes.
- Polished Settings UX (aligned Save button, safer placeholders, clearer channel hints).
- Updated About and landing copy to match current capabilities.

## [0.1.0]

- Initial MVP release.
- Added pi-agent-core and pi-ai integration.
- Added native coding tools (ReadFile, WriteFile, EditFile, Glob, Grep, Bash).
- Integrated Telegram bot for remote management and background execution.
- Added dynamic i18n localization (English and Russian).
