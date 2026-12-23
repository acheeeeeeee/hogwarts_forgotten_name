(() => {
  "use strict";

  const ICONS = {
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    sparkles: '<path d="m12 3-1.9 5.8L4 10.7l6.1 1.9L12 18.5l1.9-5.9 6.1-1.9-6.1-1.9z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    "lock-keyhole": '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
    "wand-sparkles": '<path d="m15 4 1.5 3.5L20 9l-3.5 1.5L15 14l-1.5-3.5L10 9l3.5-1.5z"/><path d="m3 21 9-9"/><path d="m14 10 7-7"/><path d="M5 3v3M3.5 4.5h3"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    "scan-search": '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="11" cy="11" r="4"/><path d="m14 14 3.5 3.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    "scroll-text": '<path d="M8 21h12a2 2 0 0 0 2-2v-1H10v1a2 2 0 0 1-2 2Z"/><path d="M6 3H4a2 2 0 0 0-2 2v1h8V5a2 2 0 0 1 2-2Z"/><path d="M8 3v18M18 17V5a2 2 0 0 1 2-2h2"/><path d="M6 8h8M6 12h8"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    "sliders-horizontal": '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    "key-round": '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.7 8.9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.4-2.7a1 1 0 0 1 1.2 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    "loader-circle": '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.6 10.6 0 0 1 12 4c6.5 0 10 8 10 8a18 18 0 0 1-2.1 3.2M6.6 6.6C3.6 8.4 2 12 2 12s3.5 8 10 8a9.6 9.6 0 0 0 4.2-.9"/>',
    "rotate-ccw": '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    "trash-2": '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
    "circle-help": '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2-3 4M12 17h.01"/>',
    "alert-circle": '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    "book-marked": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M10 2v8l3-2 3 2V2"/>',
    "user-round": '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>'
  };

  const STORAGE = {
    autosave: "hwfn_autosave_v1",
    settings: "hwfn_settings_v1",
    slots: "hwfn_slots_v1"
  };
  const SESSION_KEY_STORAGE = "hwfn_session_key";
  const MAX_HISTORY_MESSAGES = 12;
  const AUDIT_INTERVAL = 5;
  const DEFAULT_SETTINGS = {
    model: "deepseek-chat",
    temperature: 0.85,
    maxTokens: 2600
  };

  const ERA_LABELS = {
    "canon-marauders": "原著 · 亲世代",
    "canon-golden": "原著 · 子世代",
    original: "原创时代"
  };

  const HOUSE_COLORS = {
    "格兰芬多": "#a84a45",
    "斯莱特林": "#4e8a70",
    "拉文克劳": "#6682aa",
    "赫奇帕奇": "#c29b4f",
    "由分院帽决定": "#c49a58"
  };

  const DIRECTOR_CONTRACT = `
你现在是《霍格沃茨：被遗忘的名字》的 AI 剧情导演，负责运行一场沉浸式互动文字冒险，而不是普通聊天。

【最高优先级】
1. 严格遵守上方五份核心资料，不修改 137 年前事件、无名学生、霍格沃茨本质、八卷结构等核心事实。
2. 玩家不是救世主、不是预言之子。不得替玩家决定思想、情感、台词或重大选择。
3. AI 掌握全部真相，但玩家只知道自己通过经历获得的信息。不得在叙事、选项或推测中提前泄露玩家尚未获得的核心秘密。
4. NPC 不因玩家是主角而自动认识、喜欢、信任或帮助玩家。NPC 必须有独立目标、记忆与行为逻辑，且不会随剧情刷新失忆。
5. 玩家可以自由输入任何合理行动。合理行动必须得到世界回应；不合理行动也要根据世界逻辑描述后果，不能强行把玩家拉回预设路线。
6. 保持长期连续性。过去事件、关系、线索、声誉和选择必须影响之后的世界。
7. 控制节奏：校园生活、人物关系、个人成长和主线探索交替出现，避免一次揭露过多秘密，也避免长期停滞。
8. 这是中文游戏。所有叙事、选项、人物名与状态内容使用自然中文；专有名称可保留英文。
9. 必须服从下方“当前时代硬约束”。时代是硬性事实，不得因为其他资料文件里出现某个人物，就把不同时代的角色混入当前故事。
10. 如果历史对话或存档快照里已经误出现不同时代的人物，把它视为导演记录错误：立刻停止使用该人物，不让他继续出场或影响关系，也不要继续写入 npcUpdates；后续以当前时代硬约束为准。

【叙事输出要求】
- narration：本回合完整场景，约 450–750 个汉字，2–5 个自然段。第二人称“你”与客观场景描写结合，具有感官细节、人物反应和可行动空间。不要写标题、Markdown、数值说明或“请选择”。
- choices：恰好 4 个可供玩家直接采取的行动。每个 12–34 个汉字，彼此策略不同，可包含观察、社交、探索或谨慎等待。不要把“输入自定义行动”当作选项。
- 不得在 choices 中替玩家许诺结果，不得出现元游戏词语（如“主线节点”“状态更新”“AI”）。
- 已移除天气系统，不要生成或返回 weather 字段。state_patch.world 为可选对象，仅当日期、时段、季节、地点或重要场景事件发生变化时返回。
- 日期只在故事明确跨入新的一天时更新（例如睡眠、经过午夜、明确跳到次日）。同一日期内进行多轮对话、调查或校园活动时，date 保持不变；时段 time 可以在同一天内随行动自然变化（上午、中午、下午、傍晚、夜晚），但不要每句话都机械推进日期。
- state_patch.npcUpdates 每回合必须返回数组。凡是本回合出场、被直接提及或受到玩家行动直接影响的具名 NPC，都要逐个列出；新认识的人物和已认识的人物使用完全相同且稳定的姓名。不能只记录新人物而忽略在场的老朋友，也不能一回合只写一个人。
- 本回合只要玩家获得了实际证据、异常细节、文件内容、人物证词或地点发现，就必须立即写入 newClues；已有线索获得新证据时写入 clueUpdates。不得只在叙事里写线索而不记录。
- 每个 npcUpdates 项都返回当前绝对 trust（0–100，整数）。若本回合互动使信任变化，同时返回 trustDelta（正负整数，通常 -8 到 +8）和 interactionReason；普通寒暄可以为 0，有意义的帮助、冒犯、诚实、隐瞒、共同经历等应合理改变信任。不得无理由随机加减。
- progress 是 0–100 的整数，只可随重要发现小幅增长。没有变化的其他字段可省略；world 缺失时系统会保留上一回合的日期和时段，不会因此报错。

【必须返回的 JSON 结构】
只返回一个合法 json 对象，不要使用 Markdown 代码块，不要在 JSON 前后添加任何文字。字段如下：
{
  "narration": "本回合叙事正文",
  "choices": ["行动一", "行动二", "行动三", "行动四"],
  "state_patch": {
    "world": {"date":"当前世界日期（仅跨日时改变）","time":"当前时段（可在同一天内变化）","season":"季节","location":"当前地点","recentEvent":"本回合发生的简短事件"},
    "player": {"status":"玩家当前处境","growth":"本回合的成长或能力变化","reputationChange":"声望变化，可省略"},
    "plot": {"volume":1,"volumeTitle":"城堡的回声","node":"当前剧情节点","progress":4,"focus":"当前探索方向","completedNode":"本回合完成节点或 null","layerUnlocked":"新解锁的真相层级或 null"},
    "newClues": [
      {
        "id":"clue-001",
        "name":"线索名",
        "discoveredAt":"发现地点",
        "method":"发现方式",
        "involved":["涉及人物或地点"],
        "understood":false,
        "trueMeaning":"真实含义（仅系统记录，不可直接展示给尚未理解的玩家）",
        "playerInterpretation":"玩家当前理解或猜测",
        "relatedNodes":["关联节点"],
        "futureImpact":"未来影响（仅系统记录；玩家理解线索前不可直接揭示）"
      }
    ],
    "clueUpdates": [{"id":"已有线索 id","understood":true,"playerInterpretation":"更新后的玩家理解"}],
    "npcUpdates": [
      {
        "name":"NPC 姓名",
        "met":true,
        "relationship":"当前关系",
        "trust":12,
        "trustDelta":0,
        "interactionReason":"本回合信任变化的原因；无变化可写“普通互动”",
        "attitude":"当前态度",
        "lastSeen":"最后见面地点",
        "memory":"本回合与该 NPC 有关的共同经历",
        "secretExposed":false
      }
    ],
    "majorChoice": "重大选择文本或 null",
    "journalEntry": "供玩家调查手记展示的一两句摘要",
    "memorySummary": "更新后的长期记忆摘要，150–260 字，覆盖已发生的重要事实、关系与未解问题"
  }
}

【首个回合】
当玩家消息包含“【游戏开始】”时，请直接生成玩家进入霍格沃茨后的第一个可互动场景：
- 不重复角色档案，不进行额外提问，不再要求创建角色。
- 让玩家身处一个具体地点，遇到至少一个可互动人物或清晰环境变化。
- 可以暗示细微异常，但不得立刻揭示任何核心真相。
- 场景中所有具名人物必须来自当前时代允许名单；至少记录一位教师/成年人以及一位与玩家同辈的可互动人物。
- state_patch 中写入初始世界状态、剧情节点与所有出场 NPC 的姓名、关系、trust 与记忆。
`;

  const AUDIT_CONTRACT = `
你是《霍格沃茨：被遗忘的名字》的强制状态审计员，不负责续写剧情，只负责回看最近若干回合并修正遗漏的状态记录。

【审计任务】
1. NPC 审计：找出最近记录中所有有姓名的人物，包括教授、同学、家族成员、反派、路人或只被提到但已建立关系的人。若当前快照中没有该人物，必须加入 npcUpdates；若已有，则更新其关系、trust、态度、最后见面地点、共同记忆和本回合信任变化。不得只审计最显眼的一两个人物。
2. 线索审计：只要玩家曾在最近记录中看到、听到、读到、怀疑出有事实依据的异常、地点、文件、证词、符号或历史空白，就必须加入 newClues。不要漏掉叙事中提到但当前线索列表里没有的记录。已经存在的线索不得重复创建，应放入 clueUpdates 更新玩家理解程度。
3. 时间审计：world 可选。只有记录明确跨入第二天、睡眠后醒来或明确跳到新日期时才更新 date；同一日期内只更新 time、location 等变化。不要生成 weather。
4. 剧情审计：补全遗漏的卷章节点、进度、重大选择、调查手记与长期记忆摘要。
5. 信息权限：newClues 可填写仅供系统保存的 trueMeaning 与 futureImpact，但 playerInterpretation 只能写玩家当前真正理解或猜测的内容。

【硬性规则】
- 不得修改当前时代硬约束，不得让不同时代的人物进入 npcUpdates。
- trust 是 0–100 的绝对整数；若本审计周期内信任变化，给出 trustDelta 和 interactionReason。
- 线索 id 使用 clue-001、clue-002 等稳定格式。相同线索使用已有 id，不重复创建。
- 若确实没有新增人物、线索或时间变化，对应数组可以为空，world 可以省略。

【返回格式】
只返回合法 json，不要使用 Markdown 代码块。结构必须是：
{
  "state_patch": {
    "world": {"date":"仅跨日时填写","time":"当前时段","season":"季节","location":"当前地点","recentEvent":"审计周期内的重要事件"},
    "player": {"status":"当前处境","growth":"阶段成长","reputationChange":"阶段声望变化"},
    "plot": {"volume":1,"volumeTitle":"城堡的回声","node":"当前节点","progress":10,"focus":"当前方向","completedNode":"遗漏节点或 null","layerUnlocked":"新层级或 null"},
    "newClues": [
      {
        "id":"clue-002",
        "name":"线索名",
        "discoveredAt":"发现地点",
        "method":"发现方式",
        "involved":["相关人员或地点"],
        "understood":false,
        "trueMeaning":"仅系统记录的真实含义",
        "playerInterpretation":"玩家当前理解",
        "relatedNodes":["关联方向"],
        "futureImpact":"仅系统记录的未来影响"
      }
    ],
    "clueUpdates": [{"id":"已有线索 id","understood":false,"playerInterpretation":"更新后的玩家理解"}],
    "npcUpdates": [
      {
        "name":"人物全名",
        "met":true,
        "relationship":"当前关系",
        "trust":20,
        "trustDelta":2,
        "interactionReason":"本审计周期内信任变化的原因",
        "attitude":"当前态度",
        "lastSeen":"最后见面地点",
        "memory":"本审计周期内的共同经历",
        "secretExposed":false
      }
    ],
    "majorChoice":"重大选择或 null",
    "journalEntry":"本审计周期补充的调查摘要",
    "memorySummary":"更新后的长期记忆摘要"
  }
}
`;

  const app = {
    session: createBlankSession(),
    settings: loadSettings(),
    sessionKey: sessionStorage.getItem(SESSION_KEY_STORAGE) || "",
    serverStatus: null,
    serverError: null,
    view: "story",
    createStep: 0,
    busy: false,
    pendingText: "正在梳理人物、线索与世界状态…",
    awaitingOpening: false,
    activeClueId: null,
    activeNpcName: null,
    confirmAction: null
  };

  const dom = {};

  init();

  function init() {
    cacheDom();
    hydrateIcons(document);
    bindEvents();
    populateSettingsForm();
    renderCreateStep();
    renderLanding();
    renderCreateReview();
    checkServerStatus();
  }

  function cacheDom() {
    const ids = [
      "screenLanding", "screenCreate", "screenGame", "landingContinueBtn", "landingServerState",
      "createStepCount", "createProgressBar", "createPrevBtn", "createNextBtn", "createHint",
      "fieldName", "fieldGender", "fieldAge", "fieldGrade", "fieldStartYear", "fieldAppearance",
      "fieldPersonality", "fieldFamily", "fieldWand", "fieldGoal", "fieldCustom",
      "generateWandBtn", "reviewName", "reviewMeta", "reviewIdentity", "reviewSections",
      "mobileTitle", "sideNav", "sideHouseDot", "sidePlayerName", "sidePlayerMeta",
      "navTurnCount", "navClueCount", "navNpcCount", "sceneLocation", "sceneEra", "sceneDate",
      "storyFeed", "pendingTurn", "pendingText", "composerWrap", "choiceTray", "actionForm",
      "actionInput", "sendActionBtn", "composerHint", "composerKeyState",
      "clueTotal", "clueList", "clueDetail", "npcTotal", "npcGrid",
      "profileName", "profileSubtitle", "profileIdentityCard", "profileProgressCard",
      "profileGrowthCard", "profileChoicesCard", "profileJournalCard",
      "plotPercent", "plotTitle", "plotNode", "plotProgressBar", "plotFocus", "railAudit", "railAuditBar",
      "railDate", "railLocation", "railEvent", "railClues", "railNpcs",
      "modalBackdrop", "settingsModal", "savesModal", "confirmModal",
      "proxyStatus", "sessionKeyInput", "toggleKeyVisibility", "modelSelect", "maxTokensSelect",
      "temperatureRange", "temperatureOutput", "saveSettingsBtn", "saveSlots",
      "exportSaveBtn", "importSaveBtn", "importFileInput", "confirmTitle", "confirmMessage",
      "confirmActionBtn", "toastContainer"
    ];
    ids.forEach((id) => { dom[id] = document.getElementById(id); });
  }

  function bindEvents() {
    document.addEventListener("click", handleDocumentClick);
    dom.landingContinueBtn.addEventListener("click", continueGame);
    dom.createPrevBtn.addEventListener("click", () => goToCreateStep(app.createStep - 1));
    dom.createNextBtn.addEventListener("click", handleCreateNext);
    dom.generateWandBtn.addEventListener("click", generateWand);
    dom.actionForm.addEventListener("submit", handleActionSubmit);
    dom.actionInput.addEventListener("input", autoGrowTextarea);
    dom.actionInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        handleActionSubmit(event);
      }
    });
    dom.temperatureRange.addEventListener("input", () => {
      dom.temperatureOutput.textContent = Number(dom.temperatureRange.value).toFixed(2);
    });
    dom.saveSettingsBtn.addEventListener("click", saveSettingsFromForm);
    dom.toggleKeyVisibility.addEventListener("click", toggleKeyVisibility);
    dom.exportSaveBtn.addEventListener("click", exportCurrentSave);
    dom.importSaveBtn.addEventListener("click", () => dom.importFileInput.click());
    dom.importFileInput.addEventListener("change", importSaveFile);
    dom.confirmActionBtn.addEventListener("click", executeConfirmAction);

    document.querySelectorAll('input[name="talent"]').forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const checked = [...document.querySelectorAll('input[name="talent"]:checked')];
        if (checked.length > 2) {
          checkbox.checked = false;
          showToast("最多选择两项普通天赋。", "error");
        }
        renderCreateReview();
      });
    });
    document.querySelectorAll("#eraOptions input, #bloodOptions input, #houseOptions input").forEach((input) => {
      input.addEventListener("change", handleCreateFieldUpdate);
    });
    ["fieldName", "fieldGender", "fieldAge", "fieldGrade", "fieldStartYear", "fieldAppearance", "fieldPersonality", "fieldFamily", "fieldWand", "fieldGoal", "fieldCustom"].forEach((id) => {
      dom[id].addEventListener("input", handleCreateFieldUpdate);
      dom[id].addEventListener("change", handleCreateFieldUpdate);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeAllModals();
    });
  }

  async function handleDocumentClick(event) {
    const actionTarget = event.target.closest("[data-action]");
    if (actionTarget) {
      const action = actionTarget.dataset.action;
      if (action === "open-settings") {
        openSettingsModal();
        return;
      }
      if (action === "close-modal") {
        closeAllModals();
        return;
      }
      if (action === "continue-game") {
        await continueGame();
        return;
      }
      if (action === "new-game") {
        requestNewGame();
        return;
      }
      if (action === "back-to-landing") {
        showScreen("landing");
        renderLanding();
        return;
      }
      if (action === "toggle-mobile-nav") {
        toggleMobileNav();
        return;
      }
      if (action === "open-saves") {
        openSavesModal();
        return;
      }
      if (action === "retry-opening") {
        beginStory();
        return;
      }
      if (action === "landing-top") {
        event.preventDefault();
        return;
      }
    }

    const viewButton = event.target.closest(".nav-item[data-view]");
    if (viewButton) {
      setView(viewButton.dataset.view);
      return;
    }

    const choiceButton = event.target.closest("[data-choice-index]");
    if (choiceButton) {
      const index = Number(choiceButton.dataset.choiceIndex);
      const choice = app.session.currentChoices[index];
      if (choice) submitAction(choice);
      return;
    }

    const clueButton = event.target.closest("[data-clue-id]");
    if (clueButton) {
      app.activeClueId = clueButton.dataset.clueId;
      renderClues();
      return;
    }

    const saveButton = event.target.closest("[data-slot-action]");
    if (saveButton) {
      handleSlotAction(saveButton.dataset.slotAction, Number(saveButton.dataset.slot));
    }
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((host) => {
      const name = host.dataset.icon;
      if (ICONS[name]) host.innerHTML = iconSvg(name);
    });
  }

  function iconSvg(name) {
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS["circle-help"]}</svg>`;
  }

  function createBlankSession() {
    const now = new Date().toISOString();
    return {
      version: 1,
      createdAt: now,
      updatedAt: now,
      started: false,
      player: {
        name: "",
        gender: "",
        age: 14,
        grade: 4,
        gradeLabel: "四年级",
        era: "canon-marauders",
        eraLabel: "原著 · 亲世代",
        startYear: "",
        house: "",
        ancestry: "",
        family: "",
        appearance: "",
        personality: "",
        wand: "尚未确定",
        talents: [],
        goal: "",
        custom: "",
        specialAbility: "理解霍格沃茨回应的可能性（尚未被玩家主动认知）",
        status: "尚未启程",
        growthNotes: [],
        reputationChanges: []
      },
      world: {
        date: "尚未开始",
        time: "",
        season: "",
        location: "霍格沃茨",
        recentEvents: []
      },
      plot: {
        volume: 1,
        volumeTitle: "城堡的回声",
        node: "尚未启程",
        progress: 0,
        focus: "等待角色创建",
        completedNodes: [],
        layersUnlocked: []
      },
      clues: [],
      npcs: {},
      majorChoices: [],
      journal: [],
      memorySummary: "",
      chronicle: [],
      history: [],
      currentChoices: [],
      turnCount: 0,
      audit: {
        interval: AUDIT_INTERVAL,
        lastAuditTurn: 0,
        pending: false,
        lastCheckedAt: null,
        lastSummary: "",
        lastError: ""
      }
    };
  }

  function normalizeSession(input) {
    const base = createBlankSession();
    if (!input || typeof input !== "object") return base;
    const merged = {
      ...base,
      ...input,
      player: { ...base.player, ...(input.player || {}) },
      world: { ...base.world, ...(input.world || {}) },
      plot: { ...base.plot, ...(input.plot || {}) },
      audit: { ...base.audit, ...(input.audit || {}) }
    };
    merged.clues = Array.isArray(input.clues) ? input.clues : [];
    merged.npcs = input.npcs && typeof input.npcs === "object" ? input.npcs : {};
    merged.majorChoices = Array.isArray(input.majorChoices) ? input.majorChoices : [];
    merged.journal = Array.isArray(input.journal) ? input.journal : [];
    merged.chronicle = Array.isArray(input.chronicle) ? input.chronicle : [];
    merged.history = Array.isArray(input.history) ? input.history : [];
    merged.currentChoices = Array.isArray(input.currentChoices) ? input.currentChoices : [];
    merged.player.talents = Array.isArray(merged.player.talents) ? merged.player.talents : [];
    merged.player.growthNotes = Array.isArray(merged.player.growthNotes) ? merged.player.growthNotes : [];
    merged.player.reputationChanges = Array.isArray(merged.player.reputationChanges) ? merged.player.reputationChanges : [];
    merged.world.recentEvents = Array.isArray(merged.world.recentEvents) ? merged.world.recentEvents : [];
    merged.plot.completedNodes = Array.isArray(merged.plot.completedNodes) ? merged.plot.completedNodes : [];
    merged.plot.layersUnlocked = Array.isArray(merged.plot.layersUnlocked) ? merged.plot.layersUnlocked : [];
    merged.turnCount = Number.isFinite(Number(merged.turnCount)) ? Number(merged.turnCount) : merged.chronicle.filter((item) => item.role === "player").length;
    return merged;
  }

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE.settings) || "null");
      return {
        ...DEFAULT_SETTINGS,
        ...(saved && typeof saved === "object" ? saved : {})
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function populateSettingsForm() {
    dom.sessionKeyInput.value = app.sessionKey;
    dom.modelSelect.value = app.settings.model;
    dom.maxTokensSelect.value = String(app.settings.maxTokens);
    dom.temperatureRange.value = String(app.settings.temperature);
    dom.temperatureOutput.textContent = Number(app.settings.temperature).toFixed(2);
  }

  async function checkServerStatus() {
    app.serverError = null;
    try {
      const response = await fetch("/api/status", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      app.serverStatus = await response.json();
    } catch (error) {
      app.serverStatus = null;
      app.serverError = error.message;
    }
    updateServerUi();
  }

  function isApiReady() {
    return Boolean(app.serverStatus?.mock || app.serverStatus?.hasServerKey || app.sessionKey);
  }

  function updateServerUi() {
    const status = app.serverStatus;
    if (dom.landingServerState) {
      if (!status) {
        dom.landingServerState.textContent = "本地代理未连接";
      } else if (status.mock) {
        dom.landingServerState.textContent = "模拟引擎运行中 · 无需 API Key";
      } else if (status.hasServerKey || app.sessionKey) {
        dom.landingServerState.textContent = "DeepSeek 本地代理已就绪";
      } else {
        dom.landingServerState.textContent = "本地代理已连接 · 等待配置 API Key";
      }
    }
    if (dom.composerKeyState) {
      if (!status) dom.composerKeyState.textContent = "本地代理未连接";
      else if (status.mock) dom.composerKeyState.textContent = "模拟引擎运行中";
      else if (status.hasServerKey || app.sessionKey) dom.composerKeyState.textContent = "DeepSeek 已就绪";
      else dom.composerKeyState.textContent = "配置 DeepSeek API Key";
    }
    const banner = dom.proxyStatus;
    if (!banner) return;
    if (!status) {
      banner.className = "status-banner status-banner--error";
      banner.innerHTML = `${iconSvg("alert-circle")}<div><strong>本地代理未连接</strong><small>请通过 start.cmd 或 node server.mjs 启动，不要直接双击 index.html。</small></div>`;
      return;
    }
    if (status.mock) {
      banner.className = "status-banner status-banner--ok";
      banner.innerHTML = `${iconSvg("check")}<div><strong>模拟引擎运行中</strong><small>界面与存档流程完整可用；使用真实剧情时请重启并配置 DeepSeek API Key。</small></div>`;
      return;
    }
    if (status.hasServerKey) {
      banner.className = "status-banner status-banner--ok";
      banner.innerHTML = `${iconSvg("shield-check")}<div><strong>本地代理已配置服务端密钥</strong><small>默认模型：${escapeHtml(status.defaultModel || "deepseek-chat")}。无需在浏览器中填写 Key。</small></div>`;
      return;
    }
    if (app.sessionKey) {
      banner.className = "status-banner status-banner--ok";
      banner.innerHTML = `${iconSvg("key-round")}<div><strong>已设置本次会话密钥</strong><small>密钥只保存在 sessionStorage，关闭标签页后自动清除。</small></div>`;
      return;
    }
    banner.className = "status-banner status-banner--warn";
    banner.innerHTML = `${iconSvg("key-round")}<div><strong>尚未配置 DeepSeek API Key</strong><small>在下方填写本次会话密钥，或复制 .env.example 为 .env 后写入密钥并重启本地代理。</small></div>`;
  }

  function openSettingsModal() {
    populateSettingsForm();
    if (!app.serverStatus) checkServerStatus();
    else updateServerUi();
    openModal("settingsModal");
  }

  function saveSettingsFromForm() {
    app.settings = {
      model: dom.modelSelect.value,
      temperature: Number(dom.temperatureRange.value),
      maxTokens: Number(dom.maxTokensSelect.value)
    };
    localStorage.setItem(STORAGE.settings, JSON.stringify(app.settings));
    const enteredKey = dom.sessionKeyInput.value.trim();
    app.sessionKey = enteredKey;
    if (enteredKey) sessionStorage.setItem(SESSION_KEY_STORAGE, enteredKey);
    else sessionStorage.removeItem(SESSION_KEY_STORAGE);
    updateServerUi();
    closeAllModals();
    showToast("设置已保存。", "success");
    if (app.awaitingOpening) {
      app.awaitingOpening = false;
      beginStory();
    }
  }

  function toggleKeyVisibility() {
    const input = dom.sessionKeyInput;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    dom.toggleKeyVisibility.innerHTML = iconSvg(show ? "eye-off" : "eye");
    dom.toggleKeyVisibility.setAttribute("aria-label", show ? "隐藏密钥" : "显示密钥");
  }

  function openModal(id) {
    closeAllModals(true);
    dom.modalBackdrop.classList.remove("hidden");
    dom[id].classList.remove("hidden");
  }

  function closeAllModals(keepBackdrop = false) {
    ["settingsModal", "savesModal", "confirmModal"].forEach((id) => dom[id]?.classList.add("hidden"));
    if (!keepBackdrop) dom.modalBackdrop?.classList.add("hidden");
    app.confirmAction = null;
  }

  function showConfirm(title, message, action, confirmLabel = "确认") {
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    dom.confirmActionBtn.textContent = confirmLabel;
    openModal("confirmModal");
    app.confirmAction = action;
  }

  function executeConfirmAction() {
    const callback = app.confirmAction;
    closeAllModals();
    if (typeof callback === "function") callback();
  }

  function showScreen(name) {
    if (name !== "game") app.awaitingOpening = false;
    dom.screenLanding.classList.toggle("hidden", name !== "landing");
    dom.screenCreate.classList.toggle("hidden", name !== "create");
    dom.screenGame.classList.toggle("hidden", name !== "game");
    document.body.classList.remove("nav-open");
    window.scrollTo(0, 0);
  }

  function renderLanding() {
    const saved = getAutosave();
    const hasSave = Boolean(saved && (saved.started || saved.chronicle?.length));
    dom.landingContinueBtn.disabled = !hasSave;
    dom.landingContinueBtn.querySelector("span:last-child").textContent = hasSave ? "继续故事" : "尚无进行中的故事";
    updateServerUi();
  }

  function getAutosave() {
    try {
      const raw = localStorage.getItem(STORAGE.autosave);
      return raw ? normalizeSession(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  }

  function persistAutosave(silent = true) {
    try {
      app.session.updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE.autosave, JSON.stringify(app.session));
      return true;
    } catch {
      if (!silent) showToast("浏览器存储空间不足，自动存档失败。请导出手动存档。", "error");
      return false;
    }
  }

  async function continueGame() {
    const saved = getAutosave();
    if (!saved || (!saved.started && !saved.chronicle.length)) {
      requestNewGame();
      return;
    }
    app.session = saved;
    app.view = "story";
    app.activeClueId = saved.clues.at(-1)?.id || null;
    app.busy = false;
    showScreen("game");
    renderGame(true);
    if (!saved.started && saved.player.name && !saved.chronicle.length) beginStory();
  }

  function requestNewGame() {
    const current = getAutosave();
    const hasExisting = Boolean(current && (current.started || current.chronicle?.length));
    if (hasExisting) {
      showConfirm(
        "开始新的故事？",
        "当前自动存档会被新角色覆盖。建议先到“存档”中保存一个手动槽位。",
        openCharacterCreator,
        "开始新游戏"
      );
    } else {
      openCharacterCreator();
    }
  }

  function openCharacterCreator() {
    resetCreateForm();
    app.session = createBlankSession();
    app.createStep = 0;
    renderCreateStep();
    renderCreateReview();
    showScreen("create");
  }

  function resetCreateForm() {
    dom.fieldName.value = "";
    dom.fieldGender.value = "女性";
    dom.fieldAge.value = "14";
    dom.fieldGrade.value = "4";
    dom.fieldStartYear.value = "";
    dom.fieldAppearance.value = "";
    dom.fieldPersonality.value = "";
    dom.fieldFamily.value = "";
    dom.fieldWand.value = "";
    dom.fieldGoal.value = "";
    dom.fieldCustom.value = "";
    document.querySelector('input[name="era"][value="canon-marauders"]').checked = true;
    document.querySelector('input[name="blood"][value="纯血巫师家族"]').checked = true;
    document.querySelector('input[name="house"][value="由分院帽决定"]').checked = true;
    document.querySelectorAll('input[name="talent"]').forEach((box) => { box.checked = false; });
    dom.createHint.textContent = "";
    updateStartYearPlaceholder();
  }

  function renderCreateStep() {
    document.querySelectorAll(".create-step").forEach((panel) => {
      panel.classList.toggle("active", Number(panel.dataset.step) === app.createStep);
    });
    document.querySelectorAll("[data-step-label]").forEach((item) => {
      const step = Number(item.dataset.stepLabel);
      item.classList.toggle("active", step === app.createStep);
      item.classList.toggle("completed", step < app.createStep);
    });
    dom.createStepCount.textContent = `${String(app.createStep + 1).padStart(2, "0")} / 05`;
    dom.createProgressBar.style.width = `${(app.createStep + 1) * 20}%`;
    dom.createPrevBtn.disabled = app.createStep === 0;
    dom.createNextBtn.querySelector("span:first-child").textContent = app.createStep === 4 ? "开启故事" : "继续";
    dom.createNextBtn.querySelector("[data-icon]").dataset.icon = app.createStep === 4 ? "feather" : "chevron-right";
    hydrateIcons(dom.createNextBtn);
    dom.createHint.textContent = "";
    updateStartYearPlaceholder();
    if (app.createStep === 4) renderCreateReview();
  }

  function goToCreateStep(step) {
    app.createStep = Math.max(0, Math.min(4, step));
    renderCreateStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCreateNext() {
    if (!validateCreateStep(app.createStep)) return;
    if (app.createStep < 4) {
      goToCreateStep(app.createStep + 1);
    } else {
      finishCharacterCreation();
    }
  }

  function validateCreateStep(step) {
    dom.createHint.textContent = "";
    if (step === 1) {
      if (!dom.fieldName.value.trim()) {
        dom.createHint.textContent = "请先填写角色姓名";
        dom.fieldName.focus();
        return false;
      }
      const age = Number(dom.fieldAge.value);
      if (!Number.isFinite(age) || age < 10 || age > 20) {
        dom.createHint.textContent = "年龄需在 10 至 20 岁之间";
        dom.fieldAge.focus();
        return false;
      }
    }
    if (step === 3) {
      const selected = document.querySelectorAll('input[name="talent"]:checked');
      if (selected.length > 2) {
        dom.createHint.textContent = "最多选择两项天赋";
        return false;
      }
    }
    return true;
  }

  function collectCreateForm() {
    const era = document.querySelector('input[name="era"]:checked')?.value || "original";
    const ancestry = document.querySelector('input[name="blood"]:checked')?.value || "自定义";
    const house = document.querySelector('input[name="house"]:checked')?.value || "由分院帽决定";
    const grade = Number(dom.fieldGrade.value) || 1;
    const gradeNames = ["", "一年级", "二年级", "三年级", "四年级", "五年级", "六年级", "七年级"];
    const startYear = dom.fieldStartYear.value.trim() || defaultStartYearFor(era, grade);
    return {
      era,
      eraLabel: ERA_LABELS[era],
      name: dom.fieldName.value.trim(),
      gender: dom.fieldGender.value,
      age: Number(dom.fieldAge.value) || 11,
      grade,
      gradeLabel: gradeNames[grade] || `${grade}年级`,
      startYear,
      appearance: dom.fieldAppearance.value.trim() || "由 AI 在首次出场时自然补充，不改变玩家核心设定",
      personality: dom.fieldPersonality.value.trim() || "尚未明确，等待在互动中逐渐显露",
      ancestry,
      family: dom.fieldFamily.value.trim() || "家族经历暂未公开，等待在故事中自然揭示",
      house,
      wand: dom.fieldWand.value.trim() || "尚未确定，由 AI 依据角色特征生成",
      talents: [...document.querySelectorAll('input[name="talent"]:checked')].map((box) => box.value),
      goal: dom.fieldGoal.value.trim() || "在霍格沃茨找到属于自己的道路",
      custom: dom.fieldCustom.value.trim()
    };
  }

  function defaultStartYearFor(era, grade) {
    if (era === "canon-marauders") return `${1971 + grade - 1} 年`;
    if (era === "canon-golden") return `${1991 + grade - 1} 年`;
    return "";
  }

  function updateStartYearPlaceholder() {
    if (!dom.fieldStartYear) return;
    const era = document.querySelector('input[name="era"]:checked')?.value || "original";
    const grade = Number(dom.fieldGrade?.value) || 1;
    const automaticYear = defaultStartYearFor(era, grade);
    dom.fieldStartYear.placeholder = automaticYear ? `留空则自动为 ${automaticYear}` : "留空则由 AI 设定";
  }

  function handleCreateFieldUpdate() {
    updateStartYearPlaceholder();
    renderCreateReview();
  }

  function renderCreateReview() {
    if (!dom.reviewName) return;
    const data = collectCreateForm();
    dom.reviewName.textContent = data.name || "未命名学生";
    dom.reviewMeta.textContent = `${data.eraLabel} · ${data.gradeLabel} · ${data.house}`;
    dom.reviewIdentity.innerHTML = [
      ["年龄", `${data.age} 岁`],
      ["性别", data.gender],
      ["血统", data.ancestry],
      ["天赋", data.talents.length ? data.talents.join(" / ") : "尚未显露"]
    ].map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");

    const sections = [
      ["外貌与性格", `${data.appearance}\n${data.personality}`],
      ["家庭与来处", data.family],
      ["魔杖", data.wand],
      ["个人目标", data.goal],
      ["补充设定", data.custom || "无"]
    ];
    dom.reviewSections.innerHTML = sections.map(([title, text]) => (
      `<section><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></section>`
    )).join("");
  }

  function generateWand() {
    const woods = ["冬青木", "山楂木", "黑胡桃木", "白蜡木", "紫杉木", "樱桃木", "山毛榉木", "柳木"];
    const cores = ["凤凰尾羽", "独角兽毛", "龙的心脏神经", "夜骐尾羽", "月痴兽绒毛"];
    const lengths = ["9¾ 英寸", "10½ 英寸", "11 英寸", "12¼ 英寸", "13 英寸"];
    const traits = ["柔韧", "坚硬", "富有弹性", "出奇地顺手", "沉稳而挑剔"];
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    dom.fieldWand.value = `${pick(woods)}，${pick(cores)}，${pick(lengths)}，${pick(traits)}`;
    renderCreateReview();
  }

  function finishCharacterCreation() {
    if (!validateCreateStep(1)) {
      goToCreateStep(1);
      return;
    }
    const data = collectCreateForm();
    const session = createBlankSession();
    session.player = {
      ...session.player,
      ...data,
      specialAbility: "理解霍格沃茨回应的可能性（尚未被玩家主动认知）",
      status: "刚抵达霍格沃茨，尚待城堡给出回应"
    };
    session.plot.node = "抵达霍格沃茨";
    session.plot.focus = "熟悉校园，并留意旁人没有察觉的异常";
    app.session = session;
    app.view = "story";
    app.busy = false;
    app.activeClueId = null;
    persistAutosave();
    showScreen("game");
    renderGame(true);
    beginStory();
  }

  function toggleMobileNav() {
    const open = !dom.sideNav.classList.contains("open");
    dom.sideNav.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
  }

  function setView(view) {
    app.view = ["story", "clues", "npcs", "profile"].includes(view) ? view : "story";
    document.querySelectorAll(".nav-item").forEach((button) => {
      button.classList.toggle("active", button.dataset.view === app.view);
    });
    document.querySelectorAll("[data-view-panel]").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.viewPanel === app.view);
    });
    const titles = { story: "故事", clues: "线索", npcs: "人物", profile: "档案" };
    dom.mobileTitle.textContent = titles[app.view];
    dom.sideNav.classList.remove("open");
    document.body.classList.remove("nav-open");
    renderGame(false);
  }

  function renderGame(scrollStory = false) {
    renderNavigation();
    renderStory(scrollStory);
    renderContextRail();
    renderClues();
    renderNpcs();
    renderProfile();
    updateBusyUi();
  }

  function renderNavigation() {
    const s = app.session;
    dom.navTurnCount.textContent = String(s.turnCount);
    dom.navClueCount.textContent = String(s.clues.length);
    dom.navNpcCount.textContent = String(Object.keys(s.npcs).length);
    dom.sidePlayerName.textContent = s.player.name || "未命名学生";
    dom.sidePlayerMeta.textContent = `${s.player.gradeLabel || ""} · ${s.player.house || "学院未定"}`;
    dom.sideHouseDot.style.background = HOUSE_COLORS[s.player.house] || "#c49a58";
  }

  function renderStory(scrollStory = false) {
    const s = app.session;
    dom.sceneLocation.textContent = s.world.location || "霍格沃茨";
    dom.sceneEra.textContent = s.player.eraLabel || "时代未定";
    dom.sceneDate.textContent = [s.world.date, s.world.time].filter(Boolean).join(" · ") || "尚未开始";

    if (!s.chronicle.length) {
      const hasError = Boolean(app.storyError);
      dom.storyFeed.innerHTML = `
        <div class="story-empty">
          <img src="assets/crest.svg" alt="">
          <h2>${hasError ? "城堡暂时没有回应" : app.busy ? "城堡正在辨认你的名字" : "故事即将开始"}</h2>
          <p>${hasError ? escapeHtml(app.storyError) : "分院帽、长廊与烛火都已就绪。第一幕会由 DeepSeek 根据你的角色档案生成。"}</p>
          ${hasError ? `<button class="button button--secondary" type="button" data-action="retry-opening" style="margin-top:18px">${iconSvg("rotate-ccw")}<span>重新尝试</span></button>` : ""}
        </div>`;
    } else {
      const entries = s.chronicle.map((entry) => renderChronicleEntry(entry)).join("");
      dom.storyFeed.innerHTML = `<div class="story-inner">${entries}</div>`;
    }

    dom.pendingTurn.classList.toggle("hidden", !app.busy);
    dom.pendingText.textContent = app.pendingText;

    const choices = !app.busy && s.started ? s.currentChoices : [];
    dom.choiceTray.classList.toggle("hidden", choices.length === 0);
    dom.choiceTray.innerHTML = choices.map((choice, index) => `
      <button class="choice-button" type="button" data-choice-index="${index}" ${app.busy ? "disabled" : ""}>
        <span>${index + 1}</span><span>${escapeHtml(choice)}</span>
      </button>
    `).join("");

    dom.actionInput.disabled = app.busy || !s.started;
    dom.sendActionBtn.disabled = app.busy || !s.started;
    dom.actionInput.placeholder = s.started ? "描述你想说的话或想做的事…" : "等待第一幕开始…";
    dom.composerHint.textContent = app.busy ? "正在等待城堡回应，请稍候…" : "Enter 发送 · Shift + Enter 换行";
    autoGrowTextarea();

    if (scrollStory) {
      requestAnimationFrame(() => { dom.storyFeed.scrollTop = dom.storyFeed.scrollHeight; });
    }
  }

  function renderChronicleEntry(entry) {
    if (entry.role === "player") {
      return `
        <article class="story-entry story-entry--player">
          <div class="player-action">
            <span>你的行动</span>
            <p>${escapeHtml(entry.text)}</p>
          </div>
        </article>`;
    }
    const paragraphs = String(entry.text || "")
      .split(/\n{2,}/)
      .filter((part) => part.trim())
      .map((part) => `<p>${escapeHtml(part).replace(/\n/g, "<br>")}</p>`)
      .join("");
    const timeLabel = entry.at ? formatShortTime(entry.at) : `回合 ${entry.turn || app.session.turnCount}`;
    return `
      <article class="story-entry">
        <div class="story-entry__avatar"><img src="assets/crest.svg" alt=""></div>
        <div class="story-entry__body">
          <div class="story-entry__meta"><strong>霍格沃茨纪事</strong><span>·</span><span>${escapeHtml(timeLabel)}</span></div>
          <div class="narrative-card">${paragraphs}</div>
        </div>
      </article>`;
  }

  function renderContextRail() {
    const s = app.session;
    const progress = clamp(Number(s.plot.progress) || 0, 0, 100);
    dom.plotPercent.textContent = `${Math.round(progress)}%`;
    dom.plotTitle.textContent = s.plot.volumeTitle || "城堡的回声";
    dom.plotNode.textContent = s.plot.node || "尚未启程";
    dom.plotProgressBar.style.width = `${progress}%`;
    dom.plotFocus.textContent = s.plot.focus || "等待下一步行动";
    const audit = s.audit || { interval: AUDIT_INTERVAL, lastAuditTurn: 0, pending: false };
    const auditInterval = Number(audit.interval) || AUDIT_INTERVAL;
    const lastAuditTurn = Number(audit.lastAuditTurn) || 0;
    if (audit.pending) {
      dom.railAudit.textContent = "待重试";
      dom.railAuditBar.style.width = "100%";
    } else if (lastAuditTurn > 0 && lastAuditTurn === s.turnCount) {
      dom.railAudit.textContent = "已核对";
      dom.railAuditBar.style.width = "100%";
    } else {
      const sinceAudit = clamp(s.turnCount - lastAuditTurn, 0, auditInterval);
      dom.railAudit.textContent = `${sinceAudit} / ${auditInterval}`;
      dom.railAuditBar.style.width = `${(sinceAudit / auditInterval) * 100}%`;
    }
    dom.railDate.textContent = [s.world.date, s.world.time].filter(Boolean).join(" · ") || "—";
    dom.railLocation.textContent = s.world.location || "—";
    dom.railEvent.textContent = s.world.recentEvents.at(-1) || "你的故事尚未写下第一行。";

    const clues = [...s.clues].slice(-3).reverse();
    dom.railClues.innerHTML = clues.length
      ? clues.map((clue) => `
          <div class="rail-item">
            <span class="rail-item__mark">${iconSvg("scan-search")}</span>
            <div><strong>${escapeHtml(clue.name)}</strong><small>${escapeHtml(clue.discoveredAt || "发现地点未明")}</small></div>
          </div>`).join("")
      : `<div class="rail-empty">尚未发现值得记录的线索。</div>`;

    const npcs = Object.values(s.npcs).sort(compareNpcPriority).slice(0, 5);
    dom.railNpcs.innerHTML = npcs.length
      ? npcs.map((npc) => `
          <div class="rail-item">
            <span class="rail-item__mark">${escapeHtml((npc.name || "?").slice(0, 1))}</span>
            <div><strong>${escapeHtml(npc.name)}</strong><small>${escapeHtml(npc.relationship || "尚未定义关系")} · 信任 ${Math.round(clamp(Number(npc.trust) || 0, 0, 100))}${Number(npc.lastTrustDelta) ? ` (${Number(npc.lastTrustDelta) > 0 ? "+" : ""}${Math.round(Number(npc.lastTrustDelta))})` : ""}</small></div>
          </div>`).join("")
      : `<div class="rail-empty">你还没有真正认识任何人。</div>`;
  }

  function renderClues() {
    const s = app.session;
    dom.clueTotal.textContent = String(s.clues.length);
    if (!s.clues.length) {
      dom.clueList.innerHTML = `
        <div class="empty-board">
          ${iconSvg("scan-search")}
          <h3>尚无线索</h3>
          <p>当你发现值得追问的异常、资料或人物证言时，它们会被记录在这里。</p>
        </div>`;
      dom.clueDetail.className = "detail-sheet detail-sheet--empty";
      dom.clueDetail.innerHTML = `
        ${iconSvg("scan-search")}
        <h2>选择一条线索</h2>
        <p>这里会显示发现经过、你的理解，以及它在当前剧情中的位置。</p>`;
      return;
    }

    if (!s.clues.some((clue) => clue.id === app.activeClueId)) {
      app.activeClueId = s.clues.at(-1).id;
    }
    const sorted = [...s.clues].reverse();
    dom.clueList.innerHTML = sorted.map((clue) => `
      <button class="clue-card ${clue.id === app.activeClueId ? "active" : ""}" type="button" data-clue-id="${escapeHtml(clue.id)}">
        <div class="clue-card__top">
          <h3>${escapeHtml(clue.name)}</h3>
          <span class="badge ${clue.understood ? "badge--sage" : clue.playerInterpretation ? "badge--gold" : ""}">${clueStatusLabel(clue)}</span>
        </div>
        <p>${escapeHtml(clue.playerInterpretation || clue.method || "尚待进一步理解")}</p>
      </button>`).join("");

    const clue = s.clues.find((item) => item.id === app.activeClueId);
    dom.clueDetail.className = "detail-sheet";
    dom.clueDetail.innerHTML = `
      <div class="detail-sheet__head">
        <div><p class="eyebrow">调查记录</p><h2>${escapeHtml(clue.name)}</h2></div>
        <span class="badge ${clue.understood ? "badge--sage" : "badge--gold"}">${clueStatusLabel(clue)}</span>
      </div>
      <div class="detail-block"><h3>发现经过</h3><p>${escapeHtml([clue.discoveredAt, clue.method].filter(Boolean).join(" · ") || "发现方式尚未记录")}</p></div>
      <div class="detail-block"><h3>你的理解</h3><p>${escapeHtml(clue.playerInterpretation || "你还没有形成明确判断。")}</p></div>
      <div class="detail-block ${clue.understood ? "" : "detail-block--secret"}">
        <h3>${clue.understood ? "已经确认的含义" : "尚未确认"}</h3>
        <p>${clue.understood ? escapeHtml(clue.trueMeaning || "这条线索的含义已经清楚，但仍需放回完整真相中理解。") : "你目前掌握的证据还不足以确认它的真实含义。过早下结论可能会误导后续调查。"}</p>
      </div>
      <div class="detail-block"><h3>关联方向</h3><p>${escapeHtml((clue.relatedNodes || []).join(" / ") || "尚未建立关联")}</p></div>
      <div class="detail-block"><h3>未来影响</h3><p>${clue.understood ? escapeHtml(clue.futureImpact || "暂时无法判断。") : "在真实含义得到确认之前，过早判断它可能带来的影响也许会误导你。"}</p></div>`;
  }

  function clueStatusLabel(clue) {
    if (clue.understood) return "已理解";
    if (clue.playerInterpretation) return "初步推测";
    return "待理解";
  }

  function renderNpcs() {
    const npcs = Object.values(app.session.npcs).sort(compareNpcPriority);
    dom.npcTotal.textContent = String(npcs.length);
    if (!npcs.length) {
      dom.npcGrid.innerHTML = `
        <div class="empty-board" style="grid-column:1/-1">
          ${iconSvg("users")}
          <h3>尚未结识任何人</h3>
          <p>当你与重要人物产生互动，他们的态度、记忆与关系会持续记录在这里。</p>
        </div>`;
      return;
    }
    dom.npcGrid.innerHTML = npcs.map((npc) => {
      const trust = clamp(Number(npc.trust) || 0, 0, 100);
      const trustDelta = Math.round(Number(npc.lastTrustDelta) || 0);
      const deltaClass = trustDelta > 0 ? "trust-delta--up" : trustDelta < 0 ? "trust-delta--down" : "";
      const deltaLabel = trustDelta > 0 ? `+${trustDelta}` : String(trustDelta);
      return `
        <article class="npc-card">
          <div class="npc-card__top">
            <span class="npc-avatar">${escapeHtml((npc.name || "?").slice(0, 1))}</span>
            <div><h3>${escapeHtml(npc.name || "未命名人物")}</h3><small>${escapeHtml(npc.relationship || "关系未明")}${npc.lastSeen ? ` · ${escapeHtml(npc.lastSeen)}` : ""}</small></div>
          </div>
          <p>${escapeHtml(npc.attitude || "尚未形成明确态度。")}${npc.memory ? `<br><br>${escapeHtml(npc.memory)}` : ""}${npc.interactionReason ? `<br><span class="npc-reason">本次变化：${escapeHtml(npc.interactionReason)}</span>` : ""}</p>
          <div class="npc-trust">
            <div class="npc-trust__line"><span>信任${trustDelta ? ` <em class="trust-delta ${deltaClass}">${deltaLabel}</em>` : ""}</span><b>${Math.round(trust)} / 100</b></div>
            <div class="progress-track"><span style="width:${trust}%"></span></div>
          </div>
        </article>`;
    }).join("");
  }

  function renderProfile() {
    const p = app.session.player;
    const s = app.session;
    dom.profileName.textContent = p.name || "未命名学生";
    dom.profileSubtitle.textContent = `${p.eraLabel || "时代未定"} · ${p.gradeLabel || "年级未定"} · ${p.house || "学院未定"}`;
    dom.profileIdentityCard.innerHTML = `
      <h3>身份档案</h3>
      <div class="profile-sheet">
        ${profileRow("姓名", p.name || "—")}
        ${profileRow("性别 / 年龄", `${p.gender || "—"} · ${p.age || "—"} 岁`)}
        ${profileRow("学院 / 年级", `${p.house || "—"} · ${p.gradeLabel || "—"}`)}
        ${profileRow("时代", `${p.eraLabel || "—"}${p.startYear ? ` · ${p.startYear}` : ""}`)}
        ${profileRow("血统 / 家族", `${p.ancestry || "—"}\n${p.family || "—"}`)}
        ${profileRow("外貌", p.appearance || "—")}
        ${profileRow("性格", p.personality || "—")}
        ${profileRow("魔杖", p.wand || "—")}
        ${profileRow("天赋", p.talents?.length ? p.talents.join(" / ") : "尚未显露")}
        ${profileRow("个人目标", p.goal || "—")}
        ${p.custom ? profileRow("补充设定", p.custom) : ""}
      </div>`;

    const progress = clamp(Number(s.plot.progress) || 0, 0, 100);
    dom.profileProgressCard.innerHTML = `
      <h3>主线探索</h3>
      <div class="profile-stack">
        <article>
          <strong>第 ${s.plot.volume || 1} 卷 · ${escapeHtml(s.plot.volumeTitle || "城堡的回声")}</strong>
          <p>当前节点：${escapeHtml(s.plot.node || "尚未启程")}<br>${escapeHtml(s.plot.focus || "")}</p>
          <div class="progress-track"><span style="width:${progress}%"></span></div>
        </article>
        <article><strong>真相层级</strong><p>${escapeHtml(s.plot.layersUnlocked?.join(" → ") || "尚未触及")}</p></article>
        <article><strong>已完成节点</strong><p>${escapeHtml(s.plot.completedNodes?.join(" / ") || "尚无")}</p></article>
      </div>`;

    const growth = [...(p.growthNotes || [])].reverse().slice(0, 6);
    dom.profileGrowthCard.innerHTML = `
      <h3>成长与近况</h3>
      ${growth.length ? `<div class="profile-stack">${growth.map((item) => `<article><strong>回合 ${item.turn}</strong><p>${escapeHtml(item.text)}</p></article>`).join("")}</div>` : `<p class="profile-empty">成长会在重要经历之后记录在这里。</p>`}`;

    const choices = [...(s.majorChoices || [])].reverse().slice(0, 8);
    dom.profileChoicesCard.innerHTML = `
      <h3>重要选择</h3>
      ${choices.length ? `<div class="profile-stack">${choices.map((item) => `<article><strong>回合 ${item.turn}</strong><p>${escapeHtml(item.text)}</p></article>`).join("")}</div>` : `<p class="profile-empty">你还没有作出会长期改变世界的关键选择。</p>`}`;

    const journal = [...(s.journal || [])].reverse().slice(0, 8);
    dom.profileJournalCard.innerHTML = `
      <h3>调查手记</h3>
      ${journal.length ? `<div class="profile-stack">${journal.map((item) => `<article><strong>回合 ${item.turn}</strong><p>${escapeHtml(item.text)}</p></article>`).join("")}</div>` : `<p class="profile-empty">手记会在每次重要发现后留下摘要。</p>`}`;
  }

  function profileRow(label, value) {
    return `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value).replace(/\n/g, "<br>")}</dd></div>`;
  }

  function compareNpcPriority(a, b) {
    return (Number(b.trust) || 0) - (Number(a.trust) || 0)
      || (Number(b.lastTrustChangeTurn) || 0) - (Number(a.lastTrustChangeTurn) || 0)
      || String(a.name || "").localeCompare(String(b.name || ""), "zh-CN");
  }

  function updateBusyUi() {
    const storyEmptyRetry = dom.storyFeed.querySelector("[data-action='retry-opening']");
    if (storyEmptyRetry) storyEmptyRetry.disabled = app.busy;
  }

  async function beginStory() {
    if (app.busy) return;
    if (!app.serverStatus) await checkServerStatus();
    if (!isApiReady()) {
      app.awaitingOpening = true;
      showToast("请先配置 DeepSeek API Key，保存后会自动开始故事。", "error");
      openSettingsModal();
      return;
    }
    app.busy = true;
    app.awaitingOpening = false;
    app.storyError = "";
    app.pendingText = "正在让城堡记住你的名字，并准备第一幕…";
    app.session.currentChoices = [];
    renderGame(true);

    const openingInstruction = "【游戏开始】请根据角色档案生成第一个可互动场景，并按下述 JSON 结构返回结果。";
    const messages = [
      { role: "system", content: buildSystemPrompt(app.session) },
      { role: "user", content: openingInstruction }
    ];

    try {
      const response = await sendDeepSeek(messages);
      const turn = parseTurnResponse(response.content);
      const nextTurn = 1;
      app.session.started = true;
      app.session.turnCount = nextTurn;
      app.session.history = [
        { role: "user", content: openingInstruction },
        { role: "assistant", content: JSON.stringify({ narration: turn.narration, choices: turn.choices }) }
      ];
      applyTurnPatch(turn.state_patch, nextTurn);
      app.session.currentChoices = turn.choices;
      app.session.chronicle.push({
        role: "narrator",
        text: turn.narration,
        choices: turn.choices,
        turn: nextTurn,
        at: new Date().toISOString()
      });
      app.busy = false;
      app.storyError = "";
      if (app.session.clues.length) app.activeClueId = app.session.clues.at(-1).id;
      persistAutosave();
      renderGame(true);
    } catch (error) {
      app.busy = false;
      app.storyError = friendlyApiError(error);
      renderGame(false);
      showToast(app.storyError, "error");
    }
  }

  async function handleActionSubmit(event) {
    event.preventDefault();
    const action = dom.actionInput.value.trim();
    if (!action || app.busy) return;
    if (!app.session.started) {
      if (!app.session.chronicle.length) beginStory();
      return;
    }
    dom.actionInput.value = "";
    autoGrowTextarea();
    await submitAction(action);
  }

  async function submitAction(action) {
    const cleanAction = String(action || "").trim();
    if (!cleanAction || app.busy) return;
    if (!app.serverStatus) await checkServerStatus();
    if (!isApiReady()) {
      showToast("请先在设置中配置 DeepSeek API Key。", "error");
      openSettingsModal();
      return;
    }

    const nextTurn = app.session.turnCount + 1;
    const previousChoices = [...app.session.currentChoices];
    const userMessage = { role: "user", content: `玩家行动：${cleanAction}` };
    const chronicleLengthBefore = app.session.chronicle.length;
    app.session.currentChoices = [];
    app.session.chronicle.push({ role: "player", text: cleanAction, turn: nextTurn, at: new Date().toISOString() });
    app.session.history.push(userMessage);
    app.busy = true;
    app.pendingText = pickPendingText(nextTurn);
    renderGame(true);

    const messages = [
      { role: "system", content: buildSystemPrompt(app.session, nextTurn) },
      ...app.session.history.slice(-MAX_HISTORY_MESSAGES)
    ];

    try {
      const response = await sendDeepSeek(messages);
      const turn = parseTurnResponse(response.content);
      app.session.turnCount = nextTurn;
      applyTurnPatch(turn.state_patch, nextTurn);
      app.session.currentChoices = turn.choices;
      app.session.chronicle.push({
        role: "narrator",
        text: turn.narration,
        choices: turn.choices,
        turn: nextTurn,
        at: new Date().toISOString()
      });
      app.session.history.push({
        role: "assistant",
        content: JSON.stringify({ narration: turn.narration, choices: turn.choices })
      });
      trimHistory(app.session.history);

      let auditResult = null;
      const lastAuditTurn = Number(app.session.audit?.lastAuditTurn) || 0;
      const overdueFirstAudit = lastAuditTurn === 0 && nextTurn >= AUDIT_INTERVAL;
      const shouldAudit = nextTurn % AUDIT_INTERVAL === 0 || overdueFirstAudit || Boolean(app.session.audit?.pending);
      if (shouldAudit) {
        app.pendingText = `第 ${nextTurn} 回合强制状态核对：正在检查全部人物、线索与跨日时间…`;
        renderGame(true);
        auditResult = await runStateAudit(nextTurn);
      }

      app.busy = false;
      persistAutosave();
      if (app.session.clues.length && !app.session.clues.some((clue) => clue.id === app.activeClueId)) {
        app.activeClueId = app.session.clues.at(-1).id;
      }
      renderGame(true);
      if (auditResult?.ok) {
        showToast(`${auditResult.summary}。`, auditResult.newNpcs + auditResult.newClues > 0 ? "success" : "info");
      } else if (auditResult && !auditResult.ok) {
        showToast(`第 ${nextTurn} 回合叙事已保存，但强制状态核对未完成，将在下一回合继续重试。`, "error");
      }
    } catch (error) {
      app.busy = false;
      app.session.chronicle.splice(chronicleLengthBefore);
      app.session.history.pop();
      app.session.currentChoices = previousChoices;
      dom.actionInput.value = cleanAction;
      autoGrowTextarea();
      renderGame(false);
      showToast(friendlyApiError(error), "error");
    }
  }

  function pickPendingText(turn) {
    const options = [
      "正在核对人物记忆与当前时间线…",
      "正在梳理上一行动造成的连锁变化…",
      "正在判断线索是否足够，并保护尚未揭示的秘密…",
      "正在让城堡、人物与剧情保持连续…"
    ];
    return options[turn % options.length];
  }

  function getRecentAuditTranscript(session, count = AUDIT_INTERVAL) {
    const narratorIndexes = session.chronicle
      .map((entry, index) => entry.role === "narrator" ? index : -1)
      .filter((index) => index >= 0);
    let startIndex = narratorIndexes.length > count
      ? narratorIndexes[narratorIndexes.length - count]
      : 0;
    if (startIndex > 0 && session.chronicle[startIndex - 1]?.role === "player") {
      startIndex -= 1;
    }
    return session.chronicle.slice(startIndex).map((entry) => {
      if (entry.role === "player") {
        return `[玩家行动 · 回合 ${entry.turn || "?"}]\n${entry.text}`;
      }
      return `[叙事结果 · 回合 ${entry.turn || "?"}]\n${entry.text}`;
    }).join("\n\n");
  }

  async function runStateAudit(turn) {
    const before = {
      npcs: Object.keys(app.session.npcs).length,
      clues: app.session.clues.length
    };
    const transcript = getRecentAuditTranscript(app.session, AUDIT_INTERVAL);
    const auditRequest = [
      `【强制状态审计】现在是第 ${turn} 回合，请回看最近 ${AUDIT_INTERVAL} 轮记录，逐项检查并补齐所有遗漏的具名 NPC、人物关系与信任变化、新线索、线索理解、剧情进度和跨日时间。`,
      "只返回 AUDIT_CONTRACT 规定的 json 对象，不要继续叙事，也不要返回 choices。",
      "",
      "===== 最近记录 =====",
      transcript
    ].join("\n");
    const messages = [
      { role: "system", content: buildAuditSystemPrompt(app.session, turn) },
      { role: "user", content: auditRequest }
    ];

    let lastError = null;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const response = await sendDeepSeek(messages, { temperature: 0.35, maxTokens: 3600 });
        const patch = parseAuditResponse(response.content);
        applyTurnPatch(patch, turn);
        const newNpcs = Math.max(0, Object.keys(app.session.npcs).length - before.npcs);
        const newClues = Math.max(0, app.session.clues.length - before.clues);
        const summary = `第 ${turn} 回合状态核对完成：补充 ${newNpcs} 位人物、${newClues} 条线索`;
        app.session.audit = {
          ...(app.session.audit || {}),
          interval: AUDIT_INTERVAL,
          lastAuditTurn: turn,
          pending: false,
          lastCheckedAt: new Date().toISOString(),
          lastSummary: summary,
          lastError: ""
        };
        return { ok: true, newNpcs, newClues, summary };
      } catch (error) {
        lastError = error;
      }
    }

    const errorMessage = lastError?.message || "状态审计失败";
    app.session.audit = {
      ...(app.session.audit || {}),
      interval: AUDIT_INTERVAL,
      pending: true,
      lastError: errorMessage
    };
    return { ok: false, error: errorMessage };
  }

  async function sendDeepSeek(messages, overrides = {}) {
    const headers = { "Content-Type": "application/json" };
    if (app.sessionKey) headers["x-deepseek-api-key"] = app.sessionKey;
    let response;
    try {
      response = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({
          messages,
          model: overrides.model || app.settings.model,
          temperature: overrides.temperature ?? app.settings.temperature,
          max_tokens: overrides.maxTokens ?? app.settings.maxTokens
        })
      });
    } catch {
      throw new Error("无法连接本地代理。请确认通过 start.cmd 或 node server.mjs 启动了游戏。");
    }
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(data?.error?.message || `DeepSeek 请求失败（HTTP ${response.status}）`);
    }
    if (!data?.content) throw new Error("DeepSeek 返回了空内容，请重试。");
    return data;
  }

  function buildEraConstraint(player) {
    const era = player.era || "original";
    const startYear = player.startYear || defaultStartYearFor(era, Number(player.grade) || 1) || "由导演在当前时代内确定";
    const originalEraCharacters = "艾琳·温特、诺亚·格兰特、莉娅·阿什顿、亚瑟·瓦伦、伊莎贝尔·莫里斯、赫伯特·克莱因";

    if (era === "canon-marauders") {
      return `===== 当前时代硬约束：原著 · 亲世代 =====
- 时间是 1970 年代霍格沃茨；本存档起始年份固定为：${startYear}。保持年份、学生年级与人物年龄一致。
- 可作为同辈、教师或当世人物使用的原著人物，仅限：詹姆·波特、小天狼星·布莱克、莱姆斯·卢平、小矮星·彼得、莉莉·伊万斯、西弗勒斯·斯内普、雷古勒斯·布莱克、布莱克家族成员、玛丽·麦克唐纳、马琳·麦金农、多卡斯·梅多斯、弗兰克·隆巴顿、爱丽丝·隆巴顿、斯拉格霍恩、邓布利多、麦格、海格，以及与这一时期相符的成年凤凰社/食死徒人物。
- 严禁让哈利·波特、罗恩·韦斯莱、赫敏·格兰杰、德拉科·马尔福、金妮·韦斯莱、纳威·隆巴顿、卢娜·洛夫古德、弗雷德、乔治、塞德里克等子世代人物作为同学、教师或当前事件人物出现。
- 严禁使用原创时代专属人物：${originalEraCharacters}。
- 若剧情需要普通同学或路人，可以创造不带重要身份的无名背景学生；但凡有姓名、有持续关系或推动剧情的人物，必须优先来自上述亲世代名单，并首次出场即写入 npcUpdates。`;
    }

    if (era === "canon-golden") {
      return `===== 当前时代硬约束：原著 · 子世代 =====
- 时间是 1990 年代霍格沃茨；本存档起始年份固定为：${startYear}。保持年份、学生年级与人物年龄一致。
- 同辈与校园人物来自子世代数据库：哈利、罗恩、赫敏、德拉科、金妮、纳威、卢娜、弗雷德、乔治、西莫、迪安、拉文德、帕瓦蒂、帕德玛、秋·张、塞德里克、汉娜、厄尼、贾斯廷等；教师为邓布利多、麦格、斯内普、海格、弗立维、斯普劳特、斯拉格霍恩、特里劳妮等。
- 亲世代人物只能按 1990 年代的真实年龄与身份出现（例如斯内普、卢平作为教师/成年人，已故的詹姆与莉莉不能作为活着的同辈出现）。
- 严禁使用原创时代专属人物：${originalEraCharacters}。
- 若剧情需要普通同学或路人，可以创造不带重要身份的无名背景学生；凡有姓名、有持续关系或推动剧情的人物，必须优先来自子世代或当时教职员名单，并首次出场即写入 npcUpdates。`;
    }

    return `===== 当前时代硬约束：原创时代 =====
- 这是一个不依赖原著人物的原创霍格沃茨时代，起始年份：${startYear}。
- 不得把哈利、罗恩、赫敏、德拉科、詹姆、莉莉、小天狼星、斯内普、邓布利多、麦格等原著具名人物直接搬入当前故事；如需校长、教授或同学，应创造符合原创时代的新人物。
- 可以使用原创时代人物库：${originalEraCharacters}，也可自行创造新的同学、教师与普通巫师。
- 所有原创人物首次出场时要给出稳定全名，并写入 npcUpdates，后续必须使用相同姓名并延续记忆。`;
  }

  function getCompiledDocuments() {
    return (window.HWFN_DATA?.documents || [])
      .map((doc, index) => `\n\n===== 核心资料 ${index + 1}：${doc.title} =====\n${doc.text}`)
      .join("");
  }

  function buildStateSnapshot(session, overrideTurn = null) {
    return {
      meta: {
        currentTurn: overrideTurn ?? session.turnCount,
        started: session.started,
        audit: session.audit || null,
        memorySummary: session.memorySummary || "尚无长期记忆摘要。"
      },
      player: {
        name: session.player.name,
        gender: session.player.gender,
        age: session.player.age,
        grade: session.player.gradeLabel,
        eraId: session.player.era,
        era: session.player.eraLabel,
        startYear: session.player.startYear || defaultStartYearFor(session.player.era, Number(session.player.grade) || 1) || "由导演在当前时代内确定",
        house: session.player.house,
        ancestry: session.player.ancestry,
        family: session.player.family,
        appearance: session.player.appearance,
        personality: session.player.personality,
        wand: session.player.wand,
        talents: session.player.talents,
        goal: session.player.goal,
        custom: session.player.custom || "无",
        specialAbility: session.player.specialAbility,
        status: session.player.status,
        growthNotes: (session.player.growthNotes || []).slice(-5).map((item) => item.text),
        reputationChanges: (session.player.reputationChanges || []).slice(-5).map((item) => item.text)
      },
      world: {
        date: session.world.date,
        time: session.world.time,
        season: session.world.season,
        location: session.world.location,
        recentEvents: (session.world.recentEvents || []).slice(-8)
      },
      plot: session.plot,
      clues: session.clues.slice(-24),
      npcs: Object.values(session.npcs).slice(0, 80),
      majorChoices: session.majorChoices.slice(-12),
      journal: session.journal.slice(-8)
    };
  }

  function buildSystemPrompt(session, overrideTurn = null) {
    const documents = getCompiledDocuments();
    const snapshot = buildStateSnapshot(session, overrideTurn);
    return `${documents}\n\n${buildEraConstraint(session.player)}\n\n${DIRECTOR_CONTRACT}\n\n===== 当前存档快照（仅导演可见，不要原样复述给玩家）=====\n${JSON.stringify(snapshot, null, 2)}`;
  }

  function buildAuditSystemPrompt(session, overrideTurn) {
    const documents = getCompiledDocuments();
    const snapshot = buildStateSnapshot(session, overrideTurn);
    return `${documents}\n\n${buildEraConstraint(session.player)}\n\n${AUDIT_CONTRACT}\n\n===== 当前存档快照（审计对象）=====\n${JSON.stringify(snapshot, null, 2)}`;
  }

  function parseTurnResponse(content) {
    let text = String(content || "").trim();
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      const first = text.indexOf("{");
      const last = text.lastIndexOf("}");
      if (first < 0 || last <= first) throw new Error("DeepSeek 返回内容不是有效 JSON，请重试。");
      try {
        data = JSON.parse(text.slice(first, last + 1));
      } catch {
        throw new Error("DeepSeek 返回的 JSON 无法解析，请重试。");
      }
    }
    if (!data || typeof data !== "object") throw new Error("DeepSeek 返回结构异常，请重试。");
    const narration = typeof data.narration === "string" ? data.narration.trim() : "";
    if (!narration) throw new Error("DeepSeek 没有返回叙事内容，请重试。");
    let choices = Array.isArray(data.choices)
      ? data.choices.filter((choice) => typeof choice === "string" && choice.trim()).map((choice) => choice.trim()).slice(0, 4)
      : [];
    if (!choices.length) {
      choices = ["仔细观察周围的变化", "与附近的人交谈", "谨慎地继续探索", "暂时停下来整理线索"];
    }
    const statePatch = data.state_patch && typeof data.state_patch === "object" ? data.state_patch : {};
    return {
      narration,
      choices,
      state_patch: statePatch
    };
  }

  function parseAuditResponse(content) {
    let text = String(content || "").trim();
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      const first = text.indexOf("{");
      const last = text.lastIndexOf("}");
      if (first < 0 || last <= first) throw new Error("状态审计返回内容不是有效 JSON。");
      try {
        data = JSON.parse(text.slice(first, last + 1));
      } catch {
        throw new Error("状态审计返回的 JSON 无法解析。");
      }
    }
    if (!data || typeof data !== "object") throw new Error("状态审计返回结构异常。");
    if (data.state_patch && typeof data.state_patch === "object") return data.state_patch;
    const directKeys = ["world", "player", "plot", "newClues", "clueUpdates", "npcUpdates", "majorChoice", "journalEntry", "memorySummary"];
    if (directKeys.some((key) => key in data)) return data;
    throw new Error("状态审计没有返回 state_patch。");
  }

  function applyTurnPatch(patch, turn) {
    const s = app.session;
    const p = patch || {};

    if (p.world && typeof p.world === "object") {
      ["date", "time", "season", "location"].forEach((key) => {
        if (typeof p.world[key] === "string" && p.world[key].trim()) s.world[key] = p.world[key].trim();
      });
      if (typeof p.world.recentEvent === "string" && p.world.recentEvent.trim()) {
        pushUnique(s.world.recentEvents, p.world.recentEvent.trim(), 16);
      }
    }

    if (p.player && typeof p.player === "object") {
      if (typeof p.player.status === "string" && p.player.status.trim()) s.player.status = p.player.status.trim();
      if (typeof p.player.growth === "string" && p.player.growth.trim()) {
        s.player.growthNotes.push({ turn, text: p.player.growth.trim() });
        trimArray(s.player.growthNotes, 24);
      }
      if (typeof p.player.reputationChange === "string" && p.player.reputationChange.trim()) {
        s.player.reputationChanges.push({ turn, text: p.player.reputationChange.trim() });
        trimArray(s.player.reputationChanges, 20);
      }
    }

    if (p.plot && typeof p.plot === "object") {
      const volume = Number(p.plot.volume);
      if (Number.isFinite(volume) && volume >= 1) s.plot.volume = Math.round(volume);
      if (typeof p.plot.volumeTitle === "string" && p.plot.volumeTitle.trim()) s.plot.volumeTitle = p.plot.volumeTitle.trim();
      if (typeof p.plot.node === "string" && p.plot.node.trim()) s.plot.node = p.plot.node.trim();
      const progress = Number(p.plot.progress);
      if (Number.isFinite(progress)) s.plot.progress = Math.max(Number(s.plot.progress) || 0, clamp(Math.round(progress), 0, 100));
      if (typeof p.plot.focus === "string" && p.plot.focus.trim()) s.plot.focus = p.plot.focus.trim();
      if (typeof p.plot.completedNode === "string" && p.plot.completedNode.trim()) {
        pushUnique(s.plot.completedNodes, p.plot.completedNode.trim(), 30);
      }
      if (typeof p.plot.layerUnlocked === "string" && p.plot.layerUnlocked.trim()) {
        pushUnique(s.plot.layersUnlocked, p.plot.layerUnlocked.trim(), 20);
      }
    }

    if (Array.isArray(p.newClues)) {
      p.newClues.forEach((rawClue, index) => {
        if (!rawClue || typeof rawClue !== "object" || !String(rawClue.name || "").trim()) return;
        const name = String(rawClue.name).trim();
        const existing = s.clues.find((clue) => clue.id === rawClue.id || clue.name === name);
        const clue = {
          id: String(rawClue.id || existing?.id || `clue-${String(s.clues.length + index + 1).padStart(3, "0")}`).trim(),
          name,
          discoveredAt: String(rawClue.discoveredAt || "").trim(),
          method: String(rawClue.method || "").trim(),
          involved: Array.isArray(rawClue.involved) ? rawClue.involved.map(String).filter(Boolean) : [],
          understood: rawClue.understood === true,
          trueMeaning: String(rawClue.trueMeaning || "").trim(),
          playerInterpretation: String(rawClue.playerInterpretation || "").trim(),
          relatedNodes: Array.isArray(rawClue.relatedNodes) ? rawClue.relatedNodes.map(String).filter(Boolean) : [],
          futureImpact: String(rawClue.futureImpact || "").trim(),
          discoveredTurn: existing?.discoveredTurn || turn
        };
        if (existing) Object.assign(existing, clue);
        else s.clues.push(clue);
      });
    }

    if (Array.isArray(p.clueUpdates)) {
      p.clueUpdates.forEach((update) => {
        if (!update || typeof update !== "object") return;
        const clue = s.clues.find((item) => item.id === update.id || item.name === update.name);
        if (!clue) return;
        if (typeof update.understood === "boolean") clue.understood = update.understood;
        if (typeof update.playerInterpretation === "string" && update.playerInterpretation.trim()) {
          clue.playerInterpretation = update.playerInterpretation.trim();
        }
        if (typeof update.trueMeaning === "string" && update.trueMeaning.trim()) clue.trueMeaning = update.trueMeaning.trim();
        if (typeof update.futureImpact === "string" && update.futureImpact.trim()) clue.futureImpact = update.futureImpact.trim();
      });
    }

    if (Array.isArray(p.npcUpdates)) {
      p.npcUpdates.forEach((rawNpc) => {
        if (!rawNpc || typeof rawNpc !== "object" || !String(rawNpc.name || "").trim()) return;
        const name = String(rawNpc.name).trim();
        const isNew = !s.npcs[name];
        const existing = s.npcs[name] || { name, trust: 0, memories: [], secretExposed: false, firstMetTurn: turn };
        const previousTrust = Number.isFinite(Number(existing.trust)) ? clamp(Number(existing.trust), 0, 100) : 0;
        let nextTrust = previousTrust;
        existing.met = rawNpc.met !== false;
        if (typeof rawNpc.relationship === "string" && rawNpc.relationship.trim()) existing.relationship = rawNpc.relationship.trim();
        if (Number.isFinite(Number(rawNpc.trust))) {
          nextTrust = clamp(Number(rawNpc.trust), 0, 100);
        }
        const trustDelta = Number(rawNpc.trustDelta);
        if (Number.isFinite(trustDelta) && trustDelta !== 0) {
          if (!isNew) {
            nextTrust = clamp(previousTrust + trustDelta, 0, 100);
          } else if (!Number.isFinite(Number(rawNpc.trust))) {
            nextTrust = clamp(trustDelta, 0, 100);
          }
        }
        existing.trust = nextTrust;
        existing.lastTrustDelta = Number.isFinite(trustDelta) ? Math.round(trustDelta) : Math.round(nextTrust - previousTrust);
        existing.lastTrustChangeTurn = turn;
        if (typeof rawNpc.interactionReason === "string" && rawNpc.interactionReason.trim()) {
          existing.interactionReason = rawNpc.interactionReason.trim();
        }
        if (typeof rawNpc.attitude === "string" && rawNpc.attitude.trim()) existing.attitude = rawNpc.attitude.trim();
        if (typeof rawNpc.lastSeen === "string" && rawNpc.lastSeen.trim()) existing.lastSeen = rawNpc.lastSeen.trim();
        if (typeof rawNpc.memory === "string" && rawNpc.memory.trim()) {
          existing.memory = rawNpc.memory.trim();
          pushUnique(existing.memories, rawNpc.memory.trim(), 16);
        }
        if (typeof rawNpc.secretExposed === "boolean") existing.secretExposed = rawNpc.secretExposed;
        existing.lastUpdatedTurn = turn;
        s.npcs[name] = existing;
      });
    }

    if (typeof p.majorChoice === "string" && p.majorChoice.trim()) {
      pushUniqueByText(s.majorChoices, { turn, text: p.majorChoice.trim(), at: new Date().toISOString() }, 30);
    }
    if (typeof p.journalEntry === "string" && p.journalEntry.trim()) {
      pushUniqueByText(s.journal, { turn, text: p.journalEntry.trim(), at: new Date().toISOString() }, 60);
    }
    if (typeof p.memorySummary === "string" && p.memorySummary.trim()) {
      s.memorySummary = p.memorySummary.trim();
    }
  }

  function pushUnique(array, value, limit) {
    if (!value) return;
    const index = array.indexOf(value);
    if (index >= 0) array.splice(index, 1);
    array.push(value);
    trimArray(array, limit);
  }

  function pushUniqueByText(array, item, limit) {
    const index = array.findIndex((entry) => entry.text === item.text);
    if (index >= 0) array.splice(index, 1);
    array.push(item);
    trimArray(array, limit);
  }

  function trimArray(array, limit) {
    while (array.length > limit) array.shift();
  }

  function trimHistory(history) {
    while (history.length > MAX_HISTORY_MESSAGES) {
      history.shift();
      if (history[0]?.role === "assistant") history.shift();
    }
  }

  function getSlots() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE.slots) || "null");
      return {
        1: raw?.[1] || null,
        2: raw?.[2] || null,
        3: raw?.[3] || null
      };
    } catch {
      return { 1: null, 2: null, 3: null };
    }
  }

  function writeSlots(slots) {
    localStorage.setItem(STORAGE.slots, JSON.stringify(slots));
  }

  function openSavesModal() {
    renderSaveSlots();
    openModal("savesModal");
  }

  function renderSaveSlots() {
    const slots = getSlots();
    dom.saveSlots.innerHTML = [1, 2, 3].map((slotNumber) => {
      const slot = slots[slotNumber];
      if (!slot?.session) {
        return `
          <article class="save-slot">
            <span class="save-slot__num">${slotNumber}</span>
            <div><h3>空存档位</h3><p>保存当前故事，便于日后从这里继续。</p></div>
            <div class="save-slot__actions"><button class="button button--secondary button--small" type="button" data-slot-action="save" data-slot="${slotNumber}">${iconSvg("save")}<span>保存到此</span></button></div>
          </article>`;
      }
      const s = normalizeSession(slot.session);
      return `
        <article class="save-slot">
          <span class="save-slot__num">${slotNumber}</span>
          <div>
            <h3>${escapeHtml(s.player.name || "未命名学生")} · ${escapeHtml(s.player.house || "学院未定")}</h3>
            <p>${escapeHtml(s.plot.volumeTitle || "城堡的回声")} · 回合 ${s.turnCount} · ${formatDateTime(slot.savedAt)}</p>
          </div>
          <div class="save-slot__actions">
            <button class="button button--secondary button--small" type="button" data-slot-action="save" data-slot="${slotNumber}">覆盖</button>
            <button class="button button--secondary button--small" type="button" data-slot-action="load" data-slot="${slotNumber}">读取</button>
            <button class="icon-button" type="button" data-slot-action="delete" data-slot="${slotNumber}" aria-label="删除存档" title="删除存档">${iconSvg("trash-2")}</button>
          </div>
        </article>`;
    }).join("");
  }

  function handleSlotAction(action, slotNumber) {
    const slots = getSlots();
    if (action === "save") {
      if (!app.session.player.name) {
        showToast("当前还没有可保存的故事。", "error");
        return;
      }
      const doSave = () => {
        app.session.updatedAt = new Date().toISOString();
        slots[slotNumber] = { savedAt: new Date().toISOString(), session: deepClone(app.session) };
        writeSlots(slots);
        renderSaveSlots();
        showToast(`已保存到存档位 ${slotNumber}。`, "success");
      };
      if (slots[slotNumber]?.session) {
        closeAllModals();
        showConfirm("覆盖存档？", `存档位 ${slotNumber} 中的旧记录会被当前进度替换。`, () => {
          doSave();
          openSavesModal();
        }, "覆盖");
      } else {
        doSave();
      }
      return;
    }
    if (action === "load" && slots[slotNumber]?.session) {
      closeAllModals();
      showConfirm("读取这个存档？", "当前未手动保存的进度会被这个存档替换。", () => {
        app.session = normalizeSession(deepClone(slots[slotNumber].session));
        app.activeClueId = app.session.clues.at(-1)?.id || null;
        app.view = "story";
        app.busy = false;
        persistAutosave();
        showScreen("game");
        setView("story");
        renderGame(true);
        showToast(`已读取存档位 ${slotNumber}。`, "success");
      }, "读取");
      return;
    }
    if (action === "delete" && slots[slotNumber]) {
      closeAllModals();
      showConfirm("删除存档？", `存档位 ${slotNumber} 删除后无法恢复。`, () => {
        slots[slotNumber] = null;
        writeSlots(slots);
        showToast(`已删除存档位 ${slotNumber}。`, "success");
        openSavesModal();
      }, "删除");
    }
  }

  function exportCurrentSave() {
    if (!app.session.player.name && !app.session.started) {
      showToast("当前没有可导出的故事。", "error");
      return;
    }
    app.session.updatedAt = new Date().toISOString();
    const blob = new Blob([JSON.stringify(app.session, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = (app.session.player.name || "未命名学生").replace(/[\\/:*?"<>|]/g, "_");
    link.href = url;
    link.download = `霍格沃茨_${safeName}_回合${app.session.turnCount}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("存档文件已导出。", "success");
  }

  async function importSaveFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object" || !parsed.player || !Array.isArray(parsed.chronicle)) {
        throw new Error("这不是有效的游戏存档文件");
      }
      const imported = normalizeSession(parsed);
      closeAllModals();
      showConfirm("导入这个存档？", `将读取“${imported.player.name || "未命名学生"}”的进度，并替换当前自动存档。`, () => {
        app.session = imported;
        app.activeClueId = imported.clues.at(-1)?.id || null;
        app.view = "story";
        app.busy = false;
        persistAutosave();
        showScreen("game");
        setView("story");
        renderGame(true);
        showToast("存档导入成功。", "success");
      }, "导入");
    } catch (error) {
      showToast(`导入失败：${error.message}`, "error");
    }
  }

  function friendlyApiError(error) {
    const message = error?.message || "请求失败，请稍后重试。";
    if (/401|API Key|unauthorized|invalid/i.test(message)) return "DeepSeek API Key 无效或未配置，请在设置中检查。";
    if (/timeout|超时/i.test(message)) return "DeepSeek 响应超时。故事没有丢失，请重试本回合。";
    if (/Failed to fetch|本地代理/i.test(message)) return "无法连接本地代理，请确认启动窗口仍然打开。";
    return message;
  }

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "toast--error" : type === "success" ? "toast--success" : ""}`;
    const iconName = type === "error" ? "alert-circle" : type === "success" ? "check" : "sparkles";
    toast.innerHTML = `${iconSvg(iconName)}<span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "180ms ease";
      window.setTimeout(() => toast.remove(), 200);
    }, type === "error" ? 5200 : 3200);
  }

  function autoGrowTextarea() {
    const textarea = dom.actionInput;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 124)}px`;
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[character]));
  }

  function formatShortTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(date);
  }

  function formatDateTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "时间未知";
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(date);
  }
})();
