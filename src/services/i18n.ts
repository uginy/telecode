/**
 * i18n.ts
 * Centralized internationalization service for TeleCode AI.
 */

export type Language = 'ru' | 'en';

export interface Translations {
  // Runtime statuses
  tools_available: string;
  prompt_stack: string;
  prompt_stack_missing: string;
  llm_config: string;
  tool_execution_start: string;
  tool_execution_update: string;
  tool_execution_end: string;
  agent_start: string;
  turn_start: string;
  message_start: string;
  message_end: string;
  turn_end: string;
  agent_end: string;

  // UI - Tabs & General
  tab_logs: string;
  tab_settings: string;
  btn_save_settings: string;
  btn_start: string;
  btn_stop: string;
  btn_run: string;
  prompt_placeholder: string;
  option_auto: string;
  option_status_minimal: string;
  option_status_normal: string;
  option_status_debug: string;
  safe_mode_label: string;
  safe_mode_strict: string;
  safe_mode_balanced: string;
  safe_mode_power: string;
  tt_tab_logs: string;
  tt_tab_settings: string;
  tt_brand_info: string;
  tt_toggle_agent_start: string;
  tt_toggle_agent_stop: string;
  tt_toggle_channels_connect: string;
  tt_toggle_channels_disconnect: string;
  tt_send_prompt: string;
  tt_safe_mode: string;
  tt_clear_filters: string;
  tt_save_settings: string;
  tt_fetch_models: string;
  models_loading: string;
  models_loaded: string;
  btn_test_connection: string;
  test_connection_hint: string;
  btn_view_grouped: string;
  btn_view_list: string;
  btn_collapse_all: string;
  btn_expand_all: string;
  btn_pin_filters: string;
  preset_bugfix: string;
  preset_refactor: string;
  preset_tests: string;
  run_summary_empty: string;

  // UI - Settings General
  settings_general_title: string;
  settings_general_desc: string;

  // UI - Settings About
  settings_about_title: string;
  settings_about_desc: string;
  about_version: string;
  about_tagline: string;
  about_link_github: string;
  about_link_website: string;
  about_link_marketplace: string;
  about_card_core_title: string;
  about_card_core_text: string;
  about_card_remote_title: string;
  about_card_remote_text: string;
  about_card_tools_title: string;
  about_card_tools_text: string;
  about_feature_agent: string;
  about_feature_files: string;
  about_feature_terminal: string;
  about_feature_remote: string;
  about_feature_multimodal: string;
  about_feature_subscriptions: string;
  about_whatsnew_title: string;
  about_new_subagents: string;
  about_new_cli: string;
  about_new_providers: string;
  about_new_models: string;
  about_new_reasoning: string;
  about_new_keys: string;
  about_feature_i18n: string;

  // UI - Settings Inference
  settings_inference_title: string;
  settings_inference_desc: string;
  field_provider: string;
  field_provider_hint: string;
  field_base_url: string;
  field_base_url_hint: string;
  field_api_key: string;
  field_api_key_hint: string;
  field_model: string;
  field_model_hint: string;
  model_no_matches: string;
  model_free_only: string;
  field_thinking: string;
  field_thinking_hint: string;
  thinking_unsupported: string;
  thinking_off: string;
  thinking_minimal: string;
  thinking_low: string;
  thinking_medium: string;
  thinking_high: string;
  thinking_xhigh: string;
  thinking_max: string;
  thinking_cli_default: string;
  provider_group_cli: string;
  provider_cli_hint: string;
  provider_group_api: string;
  provider_group_local: string;
  provider_group_custom: string;
  field_response_style: string;
  field_response_style_hint: string;
  field_language: string;
  field_language_hint: string;
  field_ui_language: string;
  field_ui_language_hint: string;
  field_status_verbosity: string;
  field_status_verbosity_hint: string;
  field_safe_mode_profile: string;
  field_safe_mode_profile_hint: string;
  field_max_steps: string;
  field_max_steps_hint: string;
  field_log_max_chars: string;
  field_log_max_chars_hint: string;
  field_channel_log_lines: string;
  field_channel_log_lines_hint: string;

  // UI - Settings Telegram
  settings_telegram_title: string;
  settings_telegram_desc: string;
  field_telegram_enabled: string;
  field_telegram_enabled_hint: string;
  field_telegram_token: string;
  field_telegram_token_hint: string;
  field_telegram_chat_id: string;
  field_telegram_chat_id_hint: string;
  field_telegram_api_root: string;
  field_telegram_api_root_hint: string;
  field_telegram_force_ipv4: string;
  field_telegram_force_ipv4_hint: string;
  settings_whatsapp_title: string;
  settings_whatsapp_desc: string;
  field_whatsapp_enabled: string;
  field_whatsapp_enabled_hint: string;
  field_whatsapp_session_path: string;
  field_whatsapp_session_path_hint: string;
  field_whatsapp_access_mode: string;
  field_whatsapp_access_mode_hint: string;
  option_whatsapp_access_self: string;
  option_whatsapp_access_allowlist: string;
  option_whatsapp_access_all: string;
  field_whatsapp_allowed_phones: string;
  field_whatsapp_allowed_phones_hint: string;
  field_whatsapp_allowed_phones_error: string;
  field_whatsapp_allowed_phones_error_required: string;
  field_whatsapp_self_commands: string;
  field_whatsapp_self_commands_hint: string;
  
  // Telegram phases
  tg_studying_request: string;
  tg_phase_preparing: string;
  tg_phase_running_agent: string;
  tg_phase_analyzing: string;
  tg_phase_planning: string;
  tg_phase_reviewing: string;
  tg_phase_using_tools: string;
  tg_phase_finalizing: string;
  tg_phase_done: string;
  tg_phase_writing: string;
  tg_phase_reviewing_tool: string;
  tg_phase_tool_error: string;
  tg_phase_runtime_error: string;
  tg_tool_searching: string;
  tg_tool_editing: string;
  tg_tool_executing: string;
  tg_tool_testing: string;
  tg_tool_git: string;
  tg_status_running: string;
  tg_status_idle: string;
  tg_status_error: string;
  tg_label_status: string;
  tg_label_phase: string;
  tg_label_provider: string;
  tg_label_model: string;
  tg_label_style: string;
  tg_label_language: string;
  tg_help_title: string;
  tg_cmd_status: string;
  tg_cmd_settings: string;
  tg_cmd_run: string;
  tg_cmd_stop: string;
  tg_cmd_last: string;
  tg_cmd_logs: string;
  tg_cmd_changes: string;
  tg_cmd_diff: string;
  tg_cmd_rollback: string;
  tg_cmd_provider: string;
  tg_cmd_model: string;
  tg_cmd_help: string;
  tg_bot_online: string;
  tg_denied: string;
  tg_connected: string;
  tg_lifecycle_starting: string;
  tg_lifecycle_stopping: string;
  tg_lifecycle_stopped: string;
  tg_lifecycle_start_failed: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  ru: {
    tools_available: 'Инструменты загружены',
    prompt_stack: 'Стек промптов',
    prompt_stack_missing: 'Отсутствующие слои промпта',
    llm_config: 'Конфигурация LLM',
    tool_execution_start: 'Начинаю инструмент',
    tool_execution_update: 'Выполняю инструмент',
    tool_execution_end: 'Завершил инструмент',
    agent_start: 'Агент запущен',
    turn_start: 'Новый шаг рассуждения',
    message_start: 'Формирую ответ',
    message_end: 'Ответ сформирован',
    turn_end: 'Шаг завершен',
    agent_end: 'Выполнение завершено',

    tab_logs: 'Логи',
    tab_settings: 'Настройки',
    btn_save_settings: 'Сохранить настройки',
    btn_start: 'Запустить',
    btn_stop: 'Остановить',
    btn_run: 'Пуск ▶',
    prompt_placeholder: 'Опишите задачу...',
    option_auto: 'Авто',
    option_status_minimal: 'Минимум',
    option_status_normal: 'Нормально',
    option_status_debug: 'Отладка',
    safe_mode_label: 'Режим:',
    safe_mode_strict: 'Строгий',
    safe_mode_balanced: 'Сбаланс.',
    safe_mode_power: 'Мощный',
    tt_tab_logs: 'Логи выполнения',
    tt_tab_settings: 'Настройки TeleCode AI',
    tt_brand_info: 'Панель управления ботом. Основные команды и работу с агентом удобнее всего вести через WhatsApp и/или Telegram!',
    tt_toggle_agent_start: 'Запустить TeleCode (агент + каналы)',
    tt_toggle_agent_stop: 'Остановить TeleCode (агент + каналы)',
    tt_toggle_channels_connect: 'Подключить каналы',
    tt_toggle_channels_disconnect: 'Отключить каналы',
    tt_send_prompt: 'Отправить задачу (Ctrl/Cmd+Enter)',
    tt_safe_mode: 'Профиль прав агента',
    tt_clear_filters: 'Сбросить фильтры логов',
    tt_save_settings: 'Сохранить настройки',
    tt_fetch_models: 'Обновить список моделей',
    models_loading: 'Загрузка моделей…',
    models_loaded: 'Загружено моделей: {count}',
    btn_test_connection: 'Проверить подключение',
    test_connection_hint: 'Один короткий запрос к выбранной модели без файлов проекта. Может тарифицироваться провайдером.',
    btn_view_grouped: 'Группа',
    btn_view_list: 'Список',
    btn_collapse_all: 'Свернуть всё',
    btn_expand_all: 'Развернуть всё',
    btn_pin_filters: 'Фикс. фильтры',
    preset_bugfix: 'Багфикс',
    preset_refactor: 'Рефактор',
    preset_tests: 'Тесты',
    run_summary_empty: 'Запусков пока нет',

    settings_general_title: 'Общие',
    settings_general_desc: 'Глобальные настройки приложения.',

    settings_about_title: 'О программе',
    settings_about_desc: 'Информация о возможностях TeleCode AI.',
    about_version: 'Версия',
    about_tagline: 'Автономный coding-агент с удалённым управлением прямо в VS Code.',
    about_link_github: 'GitHub',
    about_link_website: 'Сайт',
    about_link_marketplace: 'Marketplace',
    about_card_core_title: 'Ядро',
    about_card_core_text: 'Автономный цикл: план → инструменты → правки → проверка для реальных задач.',
    about_card_remote_title: 'Удалённо',
    about_card_remote_text: 'Каналы Telegram и WhatsApp с единым старт/стоп и политиками доступа для безопасного удалённого управления.',
    about_card_tools_title: 'Инструменты',
    about_card_tools_text: 'Инструменты workspace для чтения/редактирования, поиска по коду и shell-команд.',
    about_feature_agent: 'Автономный агентный цикл: планирует, использует инструменты и доводит задачу до конца.',
    about_feature_files: 'Нативный coding-toolchain: read/write/edit, glob/grep, bash и контекст workspace.',
    about_feature_terminal: 'Выполнение shell-команд с таймаутом и прозрачными логами.',
    about_feature_remote: 'Удалённое управление через Telegram и WhatsApp, пока VS Code открыт на вашей машине.',
    about_feature_multimodal: '15 провайдеров по API-ключу, локальные Ollama и LM Studio и любой OpenAI-совместимый сервер.',
    about_feature_subscriptions: 'Подписки через локальные CLI: Claude Code, Codex и Antigravity выполняют задачи по тарифу, под которым вы в них вошли.',
    about_whatsnew_title: 'Что нового',
    about_new_subagents: 'Параллельные субагенты: попросите проверить проект «под разными углами», и агент запустит до 5 субагентов только на чтение, каждого на своём провайдере, модели и уровне рассуждения, а потом сведёт их отчёты в один ответ. Работает с любым провайдером, включая CLI.',
    about_new_cli: 'Подписки через локальные CLI: Claude Code, Codex и Antigravity берут задачу целиком и работают по вашему тарифу. «Профиль безопасности» задаёт их режим разрешений, а сессия CLI продолжается от задачи к задаче.',
    about_new_providers: 'Выбор провайдера из списка с группами. Добавлены xAI, DeepSeek, Mistral, Groq, Cerebras, Z.AI, Fireworks, Together, Kimi For Coding и LM Studio.',
    about_new_models: 'Список моделей загружается из API провайдера сразу при его выборе, новые сверху, поэтому свежие модели появляются без обновления TeleCode.',
    about_new_reasoning: 'В списке Reasoning только уровни, которые поддерживает выбранная модель, теперь вплоть до «Очень высокий» и «Максимальный».',
    about_new_keys: 'У каждого провайдера свой API-ключ: при переключении ключи больше не нужно вводить заново.',
    about_feature_i18n: 'Полная многоязычность (интерфейс и ответы агента).',

    settings_inference_title: 'Инференс',
    settings_inference_desc: 'Настройка модели и API для работы агента.',
    field_provider: 'Провайдер',
    field_provider_hint: 'Где работает модель агента. У каждого провайдера свой API-ключ.',
    field_base_url: 'Base URL',
    field_base_url_hint: 'Кастомный эндпоинт API. Оставьте пустым для значений по умолчанию.',
    field_api_key: 'API Key',
    field_api_key_hint: 'Безопасно хранится в VS Code. Используется для запросов к выбранному провайдеру.',
    field_model: 'Модель',
    field_model_hint: 'Начните вводить название. ↑ ↓ — выбор, Enter — подтвердить. Можно ввести любой ID. ↻ — обновить список.',
    model_no_matches: 'Совпадений нет. Можно ввести ID модели вручную.',
    model_free_only: 'Только бесплатные модели',
    field_thinking: 'Reasoning',
    field_thinking_hint: 'Сколько модель думает перед действием. В списке только уровни, которые поддерживает выбранная модель.',
    thinking_unsupported: 'Модель не поддерживает reasoning',
    thinking_off: 'Выкл',
    thinking_minimal: 'Минимальный',
    thinking_low: 'Низкий',
    thinking_medium: 'Средний',
    thinking_high: 'Высокий',
    thinking_xhigh: 'Очень высокий',
    thinking_max: 'Максимальный',
    thinking_cli_default: 'По умолчанию CLI',
    provider_group_cli: 'Подписка (локальный CLI)',
    provider_cli_hint: 'Запускает CLI, установленный на этом компьютере, с подпиской, под которой вы вошли в нём. Задача уходит в CLI целиком: он работает своими инструментами, а «Профиль безопасности» задаёт его режим разрешений.',
    provider_group_api: 'По API-ключу',
    provider_group_local: 'Локальные модели',
    provider_group_custom: 'Свой сервер',
    field_response_style: 'Стиль ответов',
    field_response_style_hint: 'Насколько подробными должны быть ответы агента.',
    field_language: 'Язык общения',
    field_language_hint: 'Язык, на котором будет отвечать агент.',
    field_ui_language: 'Язык интерфейса',
    field_ui_language_hint: 'Язык меню, вкладок и настроек расширения.',
    field_status_verbosity: 'Детализация статусов',
    field_status_verbosity_hint: 'Сколько служебных статусов показывать в логах.',
    field_safe_mode_profile: 'Профиль безопасности',
    field_safe_mode_profile_hint: 'Strict: чтение и поиск. Balanced: правки и shell. Power: пути вне проекта. Shell выполняется без изоляции.',
    field_max_steps: 'Макс. шагов',
    field_max_steps_hint: 'Максимальное количество вызовов инструментов (1–1000).',
    field_log_max_chars: 'Буфер логов (симв.)',
    field_log_max_chars_hint: 'Максимальный размер логов в UI в памяти перед обрезкой старых строк.',
    field_channel_log_lines: 'Линии логов каналов',
    field_channel_log_lines_hint: 'Максимальное число строк логов в памяти для каждого канала.',

    settings_telegram_title: 'Telegram Бот',
    settings_telegram_desc: 'Управление задачами через внешнего бота.',
    field_telegram_enabled: 'Включить Telegram бота',
    field_telegram_enabled_hint: 'Управление каналом только здесь. Запуск вместе с TeleCode.',
    field_telegram_token: 'Токен бота',
    field_telegram_token_hint: 'Токен от @BotFather.',
    field_telegram_chat_id: 'Chat ID',
    field_telegram_chat_id_hint: 'Ваш ID или ID группы для доступа к боту.',
    field_telegram_api_root: 'API Root',
    field_telegram_api_root_hint: 'Адрес сервера Telegram (оставьте пустым для стандартного).',
    field_telegram_force_ipv4: 'Форсировать IPv4',
    field_telegram_force_ipv4_hint: 'Рекомендуется для macOS — решает проблемы с IPv6.',
    settings_whatsapp_title: 'WhatsApp Бот',
    settings_whatsapp_desc: 'Управление задачами через WhatsApp Web.',
    field_whatsapp_enabled: 'Включить WhatsApp бота',
    field_whatsapp_enabled_hint: 'Активирует WhatsApp интеграцию. После включения и запуска агента перейдите во вкладку Логи, там появится QR-код. Откройте WhatsApp на телефоне → Связанные устройства → Привязка устройства и отсканируйте код.',
    field_whatsapp_session_path: 'Путь сессии',
    field_whatsapp_session_path_hint: 'Локальная папка для сохранения сессии авторизации WhatsApp. Избавляет от повторного сканирования при рестарте VS Code. По умолчанию: ~/.telecode-ai/',
    field_whatsapp_access_mode: 'Режим доступа',
    field_whatsapp_access_mode_hint: '⚠️ Контроль безопасности. Кто может отправлять задачи в WhatsApp-бот.',
    option_whatsapp_access_self: 'Только я',
    option_whatsapp_access_allowlist: 'Список номеров',
    option_whatsapp_access_all: 'Все чаты',
    field_whatsapp_allowed_phones: 'Разрешённые номера',
    field_whatsapp_allowed_phones_hint: 'Список номеров через запятую (например, +12025550111), с которых разрешено управлять агентом.',
    field_whatsapp_allowed_phones_error: 'Неверный формат номеров для режима списка.',
    field_whatsapp_allowed_phones_error_required: 'Добавьте минимум один номер для режима списка.',
    field_whatsapp_self_commands: 'Разрешить self-команды',
    field_whatsapp_self_commands_hint: 'Разрешает отправлять команды боту в чат к самому себе ("Вы" в WhatsApp). Это безопасно и удобно.',
  
    tg_studying_request: 'Изучаю ваш запрос...',
    tg_phase_preparing: 'Готовлюсь к ответу...',
    tg_phase_running_agent: 'Запускаю агента...',
    tg_phase_analyzing: 'Разбираюсь в задаче...',
    tg_phase_planning: 'Планирую решение...',
    tg_phase_reviewing: 'Проверяю результат...',
    tg_phase_using_tools: 'Использую инструменты...',
    tg_phase_finalizing: 'Завершаю работу...',
    tg_phase_done: 'Готово, отправляю!',
    tg_phase_writing: 'Пишу ответ...',
    tg_phase_reviewing_tool: 'Проверяю результат инструмента...',
    tg_phase_tool_error: 'Инструмент завершился с ошибкой...',
    tg_phase_runtime_error: 'Произошла ошибка рантайма...',
    tg_tool_searching: 'Поиск и анализ кода',
    tg_tool_editing: 'Фикшу баг и вношу правки',
    tg_tool_executing: 'Запускаю команды и проверяю проект',
    tg_tool_testing: 'Проверяю качество: тесты и линт',
    tg_tool_git: 'Проверяю изменения в git',
    tg_status_running: 'выполняется',
    tg_status_idle: 'ожидание',
    tg_status_error: 'ошибка',
    tg_label_status: 'статус',
    tg_label_phase: 'фаза',
    tg_label_provider: 'провайдер',
    tg_label_model: 'модель',
    tg_label_style: 'стиль',
    tg_label_language: 'язык',
    tg_help_title: 'Команды TeleCode AI Telegram:',
    tg_cmd_status: 'статус выполнения и модели',
    tg_cmd_settings: 'снимок текущих настроек',
    tg_cmd_run: 'запустить задачу',
    tg_cmd_stop: 'остановить активный запуск',
    tg_cmd_last: 'показать последний ответ',
    tg_cmd_logs: 'недавние логи (по умолчанию 20)',
    tg_cmd_changes: 'состояние git-репозитория',
    tg_cmd_diff: 'git diff для файла',
    tg_cmd_rollback: 'откатить изменения до HEAD',
    tg_cmd_provider: 'сменить провайдера',
    tg_cmd_model: 'сменить модель',
    tg_cmd_help: 'это сообщение',
    tg_bot_online: 'Бот TeleCode AI онлайн. Используйте /help для просмотра команд.',
    tg_denied: 'Доступ запрещен для User ID {id}. Обновите telecode.telegram.chatId в настройках.',
    tg_connected: 'TeleCode AI подключен. Отправьте /status',
    tg_lifecycle_starting: 'Запускаю бота TeleCode AI...',
    tg_lifecycle_stopping: 'Останавливаю бота TeleCode AI...',
    tg_lifecycle_stopped: 'Бот TeleCode AI остановлен.',
    tg_lifecycle_start_failed: 'Не удалось запустить бота TeleCode AI: {error}',
  },
  en: {
    tools_available: 'Tools loaded',
    prompt_stack: 'Prompt stack',
    prompt_stack_missing: 'Prompt stack missing',
    llm_config: 'LLM config',
    tool_execution_start: 'Starting tool',
    tool_execution_update: 'Executing tool',
    tool_execution_end: 'Completed tool',
    agent_start: 'Agent started',
    turn_start: 'New reasoning step',
    message_start: 'Generating response',
    message_end: 'Response generated',
    turn_end: 'Step completed',
    agent_end: 'Execution completed',

    tab_logs: 'Logs',
    tab_settings: 'Settings',
    btn_save_settings: 'Save Settings',
    btn_start: 'Start',
    btn_stop: 'Stop',
    btn_run: 'Run ▶',
    prompt_placeholder: 'Describe the task...',
    option_auto: 'Auto',
    option_status_minimal: 'Minimal',
    option_status_normal: 'Normal',
    option_status_debug: 'Debug',
    safe_mode_label: 'Mode:',
    safe_mode_strict: 'Strict',
    safe_mode_balanced: 'Balanced',
    safe_mode_power: 'Power',
    tt_tab_logs: 'Execution logs',
    tt_tab_settings: 'TeleCode AI settings',
    tt_brand_info: 'Bot control panel. The main workflow and sending commands are designed to be used via WhatsApp and/or Telegram!',
    tt_toggle_agent_start: 'Start TeleCode (agent + channels)',
    tt_toggle_agent_stop: 'Stop TeleCode (agent + channels)',
    tt_toggle_channels_connect: 'Connect channels',
    tt_toggle_channels_disconnect: 'Disconnect channels',
    tt_send_prompt: 'Send task (Ctrl/Cmd+Enter)',
    tt_safe_mode: 'Agent permission profile',
    tt_clear_filters: 'Clear log filters',
    tt_save_settings: 'Save settings',
    tt_fetch_models: 'Refresh model list',
    models_loading: 'Loading models…',
    models_loaded: 'Models loaded: {count}',
    btn_test_connection: 'Test connection',
    test_connection_hint: 'One short request to the selected model without project files. Provider usage charges may apply.',
    btn_view_grouped: 'Group',
    btn_view_list: 'List',
    btn_collapse_all: 'Collapse all',
    btn_expand_all: 'Expand all',
    btn_pin_filters: 'Pin filters',
    preset_bugfix: 'Bugfix',
    preset_refactor: 'Refactor',
    preset_tests: 'Tests',
    run_summary_empty: 'No runs yet',

    settings_general_title: 'General',
    settings_general_desc: 'Global application preferences.',

    settings_about_title: 'About',
    settings_about_desc: 'Capabilities of TeleCode AI.',
    about_version: 'Version',
    about_tagline: 'Remote-controlled autonomous coding agent inside VS Code.',
    about_link_github: 'GitHub',
    about_link_website: 'Website',
    about_link_marketplace: 'Marketplace',
    about_card_core_title: 'Core',
    about_card_core_text: 'Autonomous loop with plan → tools → apply → verify cycle for real coding tasks.',
    about_card_remote_title: 'Remote',
    about_card_remote_text: 'Telegram and WhatsApp channels with unified start/stop and access policies for safe remote control.',
    about_card_tools_title: 'Tools',
    about_card_tools_text: 'Workspace tools for reading/editing files, searching code, and running shell commands.',
    about_feature_agent: 'Autonomous agent loop: plans, executes tools, edits code, and iterates until done.',
    about_feature_files: 'Native coding toolchain: read/write/edit, glob/grep, bash, workspace context.',
    about_feature_terminal: 'Shell commands with timeouts and transparent execution logs.',
    about_feature_remote: 'Telegram and WhatsApp remote control: run tasks from your phone while VS Code stays open.',
    about_feature_multimodal: '15 API providers, local Ollama and LM Studio, and any OpenAI-compatible server.',
    about_feature_subscriptions: 'Subscriptions through local CLIs: Claude Code, Codex and Antigravity run tasks on the plan you are signed in to.',
    about_whatsnew_title: "What's new",
    about_new_subagents: 'Parallel sub-agents: ask to check the project "from several angles" and the agent starts up to 5 read-only sub-agents, each on its own provider, model and reasoning level, then merges their reports into one answer. Works with any provider, CLIs included.',
    about_new_cli: 'Subscriptions through local CLIs: Claude Code, Codex and Antigravity take the whole task on your own plan. The Safe Mode Profile sets their permission mode, and the CLI session continues from task to task.',
    about_new_providers: 'Provider dropdown grouped by type. Added xAI, DeepSeek, Mistral, Groq, Cerebras, Z.AI, Fireworks, Together, Kimi For Coding and LM Studio.',
    about_new_models: "Models load live from the provider's API as soon as you pick it, newest first, so new releases appear without a TeleCode update.",
    about_new_reasoning: 'The Reasoning list shows only the levels the selected model supports, now up to Extra high and Max.',
    about_new_keys: 'Each provider keeps its own API key, so switching providers no longer means retyping keys.',
    about_feature_i18n: 'Full multi-language support (UI and responses).',

    settings_inference_title: 'Inference',
    settings_inference_desc: 'Model and API configuration for the agent loop.',
    field_provider: 'Provider',
    field_provider_hint: "Where the agent's model runs. Each provider keeps its own API key.",
    field_base_url: 'Base URL',
    field_base_url_hint: 'Custom API endpoint. Leave blank to use provider default.',
    field_api_key: 'API Key',
    field_api_key_hint: 'Saved securely by VS Code. Used for requests to your configured provider.',
    field_model: 'Model',
    field_model_hint: 'Type to search models. ↑ ↓ to select, Enter to confirm. Any model ID is allowed. ↻ refreshes the list.',
    model_no_matches: 'No matches. You can enter a model ID manually.',
    model_free_only: 'Free models only',
    field_thinking: 'Reasoning',
    field_thinking_hint: 'How long the model thinks before acting. The list shows the levels the selected model supports.',
    thinking_unsupported: 'This model does not support reasoning',
    thinking_off: 'Off',
    thinking_minimal: 'Minimal',
    thinking_low: 'Low',
    thinking_medium: 'Medium',
    thinking_high: 'High',
    thinking_xhigh: 'Extra high',
    thinking_max: 'Max',
    thinking_cli_default: 'CLI default',
    provider_group_cli: 'Subscription (local CLI)',
    provider_cli_hint: 'Runs the CLI installed on this computer with the subscription you signed in to there. The task goes to the CLI as a whole: it uses its own tools, and the Safe Mode Profile sets its permission mode.',
    provider_group_api: 'API key',
    provider_group_local: 'Local models',
    provider_group_custom: 'Custom server',
    field_response_style: 'Response Style',
    field_response_style_hint: 'Style of text responses from the agent.',
    field_language: 'Response Language',
    field_language_hint: "Agent's response language.",
    field_ui_language: 'UI Language',
    field_ui_language_hint: 'Language for tabs, buttons and settings.',
    field_status_verbosity: 'Status Verbosity',
    field_status_verbosity_hint: 'How many runtime status lines to show in logs.',
    field_safe_mode_profile: 'Safe Mode Profile',
    field_safe_mode_profile_hint: 'Strict: read/search. Balanced: edits and shell. Power: paths outside the project. Shell commands are not sandboxed.',
    field_max_steps: 'Max Steps',
    field_max_steps_hint: 'Max tool calls allowed per task (1–1000).',
    field_log_max_chars: 'Log Buffer (chars)',
    field_log_max_chars_hint: 'Maximum in-memory UI log buffer size before trimming old lines.',
    field_channel_log_lines: 'Channel Log Lines',
    field_channel_log_lines_hint: 'Maximum number of log lines kept in memory for each channel.',

    settings_telegram_title: 'Telegram Bot',
    settings_telegram_desc: 'Receive and respond to tasks via a Telegram bot.',
    field_telegram_enabled: 'Enable Telegram Bot',
    field_telegram_enabled_hint: 'Channel control is here only. Starts with TeleCode.',
    field_telegram_token: 'Bot Token',
    field_telegram_token_hint: 'Token from @BotFather.',
    field_telegram_chat_id: 'Chat ID',
    field_telegram_chat_id_hint: 'Your Telegram ID or group ID allowed to send tasks.',
    field_telegram_api_root: 'API Root',
    field_telegram_api_root_hint: 'Custom API server URL (leave blank for default).',
    field_telegram_force_ipv4: 'Force IPv4',
    field_telegram_force_ipv4_hint: 'Recommended for macOS — avoids IPv6 issues.',
    settings_whatsapp_title: 'WhatsApp Bot',
    settings_whatsapp_desc: 'Receive and respond to tasks via WhatsApp Web.',
    field_whatsapp_enabled: 'Enable WhatsApp Bot',
    field_whatsapp_enabled_hint: 'Activates WhatsApp integration. Check this, start the agent, and switch to Logs tab for the QR code. Open WhatsApp on phone → Settings → Linked Devices to scan.',
    field_whatsapp_session_path: 'Session Path',
    field_whatsapp_session_path_hint: 'Local directory to store auth session. Allows reconnecting without rescanning QR. Default: ~/.telecode-ai/',
    field_whatsapp_access_mode: 'Access Mode',
    field_whatsapp_access_mode_hint: '⚠️ Security control. Who can send tasks to the agent?',
    option_whatsapp_access_self: 'Self only',
    option_whatsapp_access_allowlist: 'Allowlist',
    option_whatsapp_access_all: 'All chats',
    field_whatsapp_allowed_phones: 'Allowed Phones',
    field_whatsapp_allowed_phones_hint: 'Comma-separated list of phone numbers (e.g. +12025550111, 447700900000) allowed to use the agent.',
    field_whatsapp_allowed_phones_error: 'Invalid phone list for allowlist mode.',
    field_whatsapp_allowed_phones_error_required: 'Add at least one phone for allowlist mode.',
    field_whatsapp_self_commands: 'Allow Self Commands',
    field_whatsapp_self_commands_hint: 'Allows you to send messages to "Yourself" in WhatsApp to control the agent safely.',
  
    tg_studying_request: 'Studying your request...',
    tg_phase_preparing: 'Preparing response...',
    tg_phase_running_agent: 'Starting agent...',
    tg_phase_analyzing: 'Analyzing the task...',
    tg_phase_planning: 'Planning the solution...',
    tg_phase_reviewing: 'Reviewing the result...',
    tg_phase_using_tools: 'Using tools...',
    tg_phase_finalizing: 'Finalizing...',
    tg_phase_done: 'Done, sending!',
    tg_phase_writing: 'Writing response...',
    tg_phase_reviewing_tool: 'Reviewing tool result...',
    tg_phase_tool_error: 'Tool error...',
    tg_phase_runtime_error: 'Runtime error...',
    tg_tool_searching: 'Searching and analyzing code',
    tg_tool_editing: 'Fixing bugs and making edits',
    tg_tool_executing: 'Running commands and checking project',
    tg_tool_testing: 'Quality check: tests and lint',
    tg_tool_git: 'Checking git changes',
    tg_status_running: 'running',
    tg_status_idle: 'idle',
    tg_status_error: 'error',
    tg_label_status: 'status',
    tg_label_phase: 'phase',
    tg_label_provider: 'provider',
    tg_label_model: 'model',
    tg_label_style: 'style',
    tg_label_language: 'language',
    tg_help_title: 'TeleCode AI Telegram commands:',
    tg_cmd_status: 'runtime and model status',
    tg_cmd_settings: 'current config snapshot',
    tg_cmd_run: 'run task',
    tg_cmd_stop: 'stop active run',
    tg_cmd_last: 'show last answer',
    tg_cmd_logs: 'recent logs (default 20)',
    tg_cmd_changes: 'git working tree summary',
    tg_cmd_diff: 'git diff for file',
    tg_cmd_rollback: 'restore changed files to HEAD',
    tg_cmd_provider: 'switch provider',
    tg_cmd_model: 'switch model',
    tg_cmd_help: 'this message',
    tg_bot_online: 'TeleCode AI bot is online. Use /help to see commands.',
    tg_denied: 'Access denied for User ID {id}. Update telecode.telegram.chatId in settings.',
    tg_connected: 'TeleCode AI connected. Send /status',
    tg_lifecycle_starting: 'Starting TeleCode AI bot...',
    tg_lifecycle_stopping: 'Stopping TeleCode AI bot...',
    tg_lifecycle_stopped: 'TeleCode AI bot stopped.',
    tg_lifecycle_start_failed: 'Failed to start TeleCode AI bot: {error}',
  }
};

export class I18nService {
  private currentLanguage: Language = 'ru';

  constructor(lang = 'ru') {
    this.setLanguage(lang);
  }

  public setLanguage(lang: string): void {
    this.currentLanguage = (lang === 'en' || lang === 'ru') ? lang : 'ru';
  }

  public get t(): Translations {
    return TRANSLATIONS[this.currentLanguage];
  }

  public getTranslations(): Translations {
    return this.t;
  }

  /**
   * Formats a raw runtime message into a localized human-readable status.
   */
  public formatStatus(message: string): string {
    const t = this.t;
    
    // Prefix based translations
    if (message.startsWith('tools_available ')) {
      return `${t.tools_available}: ${message.replace('tools_available ', '')}`;
    }
    if (message.startsWith('prompt_stack ')) {
      return `${t.prompt_stack}: ${message.replace('prompt_stack ', '')}`;
    }
    if (message.startsWith('llm_config ')) {
      return `${t.llm_config}: ${message.replace('llm_config ', '')}`;
    }
    if (message.startsWith('tool_execution_start:')) {
      return `${t.tool_execution_start}: ${message.replace('tool_execution_start:', '')}`;
    }
    if (message.startsWith('tool_execution_update:')) {
      return `${t.tool_execution_update}: ${message.replace('tool_execution_update:', '')}`;
    }
    if (message.startsWith('tool_execution_end:')) {
      return `${t.tool_execution_end}: ${message.replace('tool_execution_end:', '')}`;
    }

    // Special formatting for missing prompt layers
    if (message.startsWith('prompt_stack_missing ')) {
      const raw = message.replace('prompt_stack_missing ', '').trim();
      const items = raw.split(',').map(i => i.trim()).filter(i => i.length > 0);
      const prefix = t.prompt_stack_missing;
      if (items.length <= 4) {
        return `${prefix}: ${items.join(', ')}`;
      }
      return `${prefix}: ${items.slice(0, 3).join(', ')} (+${items.length - 3} more)`;
    }

    // Exact match lookup
    const exactMatch = (t as unknown as Record<string, string>)[message];
    return exactMatch || message;
  }
}

/** Global singleton for i18n */
export const i18n = new I18nService();
