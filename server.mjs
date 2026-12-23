import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OPEN_BROWSER = process.argv.includes("--open");
const FORCE_MOCK = process.argv.includes("--mock");

loadDotEnv(path.join(ROOT, ".env"));

const HOST = process.env.HOST || "127.0.0.1";
const BASE_PORT = Number.parseInt(process.env.PORT || "4173", 10);
const DEEPSEEK_BASE_URL = (process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com").replace(/\/+$/, "");
const DEFAULT_MODEL = process.env.DEEPSEEK_MODEL || "deepseek-chat";
const MOCK_MODE = FORCE_MOCK || process.env.HWFN_MOCK === "1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

const PUBLIC_TOP_LEVEL = new Set(["index.html", "css", "js", "assets"]);

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index < 1) continue;
    const key = trimmed.slice(0, index).trim();
    let value = trimmed.slice(index + 1).trim();
    if ((value.startsWith("\"") && value.endsWith("\"")) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function readJsonBody(req, limit = 1_600_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error("请求内容过大"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch {
        reject(Object.assign(new Error("请求不是有效的 JSON"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 90) {
    throw Object.assign(new Error("messages 必须是 1 到 90 条的数组"), { status: 400 });
  }
  return messages.map((message) => {
    if (!message || !["system", "user", "assistant"].includes(message.role)) {
      throw Object.assign(new Error("消息角色无效"), { status: 400 });
    }
    if (typeof message.content !== "string" || message.content.length === 0) {
      throw Object.assign(new Error("消息内容不能为空"), { status: 400 });
    }
    if (message.content.length > 90_000) {
      throw Object.assign(new Error("单条消息过长"), { status: 413 });
    }
    return { role: message.role, content: message.content };
  });
}

function extractPlayerName(systemText) {
  const matches = [...systemText.matchAll(/"name"\s*:\s*"([^"\n]{1,30})"/g)];
  return matches.length ? matches.at(-1)[1] : "年轻的学生";
}

function extractEraId(systemText) {
  const match = systemText.match(/"eraId"\s*:\s*"([^"]+)"/);
  return match ? match[1] : "original";
}

function makeMockTurn(messages) {
  const systemText = messages.find((message) => message.role === "system")?.content || "";
  const lastUser = [...messages].reverse().find((message) => message.role === "user")?.content || "";
  const opening = lastUser.includes("【游戏开始】");
  const auditRequest = lastUser.includes("【强制状态审计】");
  const playerName = extractPlayerName(systemText);
  const eraId = extractEraId(systemText);
  const peerByEra = {
    "canon-marauders": { name: "莉莉·伊万斯", attitude: "专注而敏锐，愿意帮助认真对待课程的同学" },
    "canon-golden": { name: "纳威·隆巴顿", attitude: "友善但有些紧张，对城堡里的异常格外敏感" },
    original: { name: "莉娅·阿什顿", attitude: "好奇，仍保持谨慎" }
  };
  const peer = peerByEra[eraId] || peerByEra.original;
  const secondPeerByEra = {
    "canon-marauders": "小天狼星·布莱克",
    "canon-golden": "罗恩·韦斯莱",
    original: "诺亚·格兰特"
  };
  const secondPeer = secondPeerByEra[eraId] || secondPeerByEra.original;
  const auditNpcByEra = {
    "canon-marauders": { name: "马琳·麦金农", attitude: "直率、警觉，愿意和细心的人交换消息" },
    "canon-golden": { name: "迪安·托马斯", attitude: "温和友善，但不愿轻易谈论夜里的发现" },
    original: { name: "亚瑟·瓦伦", attitude: "谨慎而敏锐，会记住别人忽略的细节" }
  };
  const auditNpc = auditNpcByEra[eraId] || auditNpcByEra.original;

  if (auditRequest) {
    return {
      narration: "强制状态核对完成。",
      choices: [],
      state_patch: {
        world: {
          date: "9月2日",
          time: "上午",
          season: "初秋",
          location: "霍格沃茨主楼梯",
          recentEvent: "跨入新的一天，城堡里的异常仍未得到解答"
        },
        newClues: [
          {
            id: "clue-002",
            name: "封页上的旧印章",
            discoveredAt: "旧走廊的窗台",
            method: "在检查封存记录时发现与137年前有关的残缺印章",
            involved: ["霍格沃茨城堡", "旧记录"],
            understood: false,
            trueMeaning: "该印章属于137年前参与城堡深层结构研究的秘密小组。",
            playerInterpretation: "这枚印章不像普通校徽，也许与那段被抹去的历史有关。",
            relatedNodes: ["被抹去的人"],
            futureImpact: "可用来辨认137年前秘密研究留下的其他痕迹。"
          }
        ],
        clueUpdates: [],
        npcUpdates: [
          {
            name: peer.name,
            met: true,
            relationship: "同学",
            trust: 15,
            trustDelta: 3,
            interactionReason: "玩家在核对记录后主动分享了发现",
            attitude: peer.attitude,
            lastSeen: "霍格沃茨主楼梯",
            memory: "与玩家一起确认了旧记录中的异常日期",
            secretExposed: false
          },
          {
            name: auditNpc.name,
            met: true,
            relationship: "同学",
            trust: 10,
            trustDelta: 0,
            interactionReason: "状态审计补录：最近几轮曾短暂交谈",
            attitude: auditNpc.attitude,
            lastSeen: "旧走廊窗台",
            memory: "曾向玩家指出旧印章上的异常纹路",
            secretExposed: false
          }
        ],
        journalEntry: "强制核对补录：你发现旧记录上的残缺印章，并确认同一天内的线索正在逐渐连成一条线。",
        memorySummary: `玩家与${peer.name}、${auditNpc.name}建立了初步联系，获得线索“封页上的旧印章”，进入新的一天后继续调查城堡历史中的空白。`
      }
    };
  }

  if (opening) {
    return {
      narration: [
        `${playerName}，九月一日的暮色落在霍格沃茨的石墙上。细雨从湖面斜斜吹来，礼堂的烛火在窗外潮湿的空气里轻轻摇晃。你跟随级长穿过人群，长桌上响起刀叉与低语交织的声音。`,
        "分院帽的帽檐裂开一道像旧书折痕的缝。就在它准备开口的瞬间，你听见城堡深处传来一声极轻的、几乎不属于这个世界的回响。周围的人仍在交谈，似乎只有你注意到了。",
        "“怎么了？”坐在你旁边的同学压低声音问。他的目光顺着你的视线望向礼堂尽头那扇紧闭的侧门，门缝下有一线微弱的冷光。"
      ].join("\n\n"),
      choices: [
        "先不动声色，仔细观察那扇侧门的冷光",
        "向身旁的同学询问那扇门后面是什么",
        "把注意力放回分院仪式，等待城堡再次回应",
        "在用餐结束后，借口离席去查看侧门"
      ],
      state_patch: {
        world: {
          date: "9月1日",
          time: "傍晚",
          season: "初秋",
          location: "霍格沃茨礼堂",
          recentEvent: "新生抵达城堡，礼堂上方燃着烛火"
        },
        player: {
          status: "刚抵达霍格沃茨，尚在熟悉校园",
          growth: "第一次听见城堡深处无法解释的回响",
          reputationChange: "尚未建立声望"
        },
        plot: {
          volume: 1,
          volumeTitle: "城堡的回声",
          node: "抵达霍格沃茨",
          progress: 4,
          focus: "熟悉环境，并留意旁人没有察觉的异常",
          completedNode: "抵达霍格沃茨",
          layerUnlocked: "异常"
        },
        newClues: [],
        clueUpdates: [],
        npcUpdates: [
          {
            name: "米勒娃·麦格",
            met: true,
            relationship: "师生",
            trust: 12,
            trustDelta: 0,
            interactionReason: "初次见面，尚未产生直接互动",
            attitude: "严格、克制，但会留意真正用心的学生",
            lastSeen: "礼堂",
            memory: "主持了新生的抵达与分院流程",
            secretExposed: false
          },
          {
            name: peer.name,
            met: true,
            relationship: "同学",
            trust: 8,
            trustDelta: 0,
            interactionReason: "初次见面",
            attitude: peer.attitude,
            lastSeen: "礼堂",
            memory: "注意到玩家听见了礼堂深处的回响",
            secretExposed: false
          }
        ],
        majorChoice: null,
        journalEntry: "抵达霍格沃茨的第一个傍晚，你听见礼堂侧门后传来一阵只有你能察觉的回响。",
        memorySummary: "玩家刚抵达霍格沃茨礼堂，第一次察觉城堡深处异常的回响，并在一位同学面前暴露了短暂的出神。"
      }
    };
  }

  const aboutArchive = /图书馆|档案|书|校刊|记录/.test(lastUser);
  const aboutCorridor = /走廊|城堡|回声|侧门|冷光|探索/.test(lastUser);
  const clue = aboutArchive
    ? {
        id: "clue-001",
        name: "缺页的旧校刊",
        discoveredAt: "图书馆旧期刊区",
        method: "翻阅历年校刊时发现装订处被整齐裁去的一页",
        involved: ["图书馆", "旧校刊"],
        understood: false,
        trueMeaning: "被裁去的页面记录着137年前一项不应存在的学生研究名单。",
        playerInterpretation: "有人刻意删去了某一段历史。",
        relatedNodes: ["被抹去的人"],
        futureImpact: "可作为调查137年前历史空白的起点。"
      }
    : aboutCorridor
      ? {
          id: "clue-001",
          name: "走廊尽头的冷风",
          discoveredAt: "礼堂侧门外的旧走廊",
          method: "在无人经过的走廊里察觉到不自然的魔法回声",
          involved: ["霍格沃茨城堡"],
          understood: false,
          trueMeaning: "城堡深层魔法节点正在以极其微弱的方式向可感知者发出提示。",
          playerInterpretation: "这也许只是穿堂风，但它似乎对某种脚步作出了回应。",
          relatedNodes: ["城堡的回声"],
          futureImpact: "暗示城堡本身拥有接近意识的魔法结构。"
        }
      : null;

  const location = aboutArchive ? "图书馆旧期刊区" : aboutCorridor ? "礼堂侧门外的旧走廊" : "塔楼回廊";
  return {
    narration: [
      `你选择了：${lastUser.replace(/^玩家行动[：:]\s*/, "").slice(0, 70)}。`,
      `霍格沃茨没有立刻给出答案。长廊里的火把被一阵看不见的气流压低了一瞬，远处传来移动楼梯沉重的摩擦声。${aboutArchive ? "在图书馆最偏僻的书架后，你找到一本封面褪色的旧校刊，其中一页被裁得异常整齐。" : aboutCorridor ? "你靠近那扇门时，石墙没有移动，冷风却从门缝中停了半拍，像是在辨认你的脚步。" : "你留意到来往学生的谈话里，反复出现一个被大家自然略过的旧日期。它没有留在任何人的记忆里，却在你的脑海里异常清晰。"}`,
      "当你试图再多看清一点时，不远处响起脚步声。对方还没有露面，但某个目光已经越过书架或廊柱，落在了你身上。"
    ].join("\n\n"),
    choices: [
      "留在原地，继续确认刚才的异常是否会出现第二次",
      "装作若无其事，先观察来人的反应",
      "主动向附近的人提起那个异常细节",
      "记下线索，暂时离开并前往图书馆查证"
    ],
    state_patch: {
      world: {
        date: "9月1日",
        time: "夜晚",
        season: "初秋",
        location,
        recentEvent: aboutArchive
          ? "在旧校刊中发现一页被裁去的记录"
          : aboutCorridor
            ? "在城堡旧走廊里第二次察觉异常回声"
            : "对校园里的异常线索进行了进一步观察"
      },
      player: {
        status: "开始主动留意霍格沃茨中的历史空白",
        growth: "逐渐学会分辨城堡的回应与普通环境声",
        reputationChange: "仍未被多数学生注意"
      },
      plot: {
        volume: 1,
        volumeTitle: "城堡的回声",
        node: clue ? "发现第一处异常痕迹" : "校园中的第一次试探",
        progress: clue ? 9 : 6,
        focus: clue ? "弄清被抹去的记录与当前异常之间的联系" : "寻找值得追查的异常地点",
        completedNode: clue ? "发现第一条线索" : null,
        layerUnlocked: clue ? "关联" : null
      },
      newClues: clue ? [clue] : [],
      clueUpdates: [],
      npcUpdates: [
        {
          name: peer.name,
          met: true,
          relationship: "同学",
          trust: 12,
          trustDelta: 4,
          interactionReason: "玩家愿意认真调查异常，并向同伴提供了可验证的观察",
          attitude: peer.attitude,
          lastSeen: location,
          memory: "注意到玩家对城堡异常的敏感反应",
          secretExposed: false
        },
        {
          name: secondPeer,
          met: true,
          relationship: "同学",
          trust: 6,
          trustDelta: 0,
          interactionReason: "在走廊附近短暂碰面",
          attitude: "带着好奇远远观察玩家，还没有主动靠近",
          lastSeen: location,
          memory: "看见玩家在旧走廊里停留并观察四周",
          secretExposed: false
        }
      ],
      majorChoice: null,
      journalEntry: clue ? `你发现了线索“${clue.name}”，并开始怀疑霍格沃茨的历史中存在被人刻意抹去的部分。` : "你进一步观察了校园，却尚未确认异常是否有规律。",
      memorySummary: `玩家在${location}进行了一次谨慎调查，${clue ? `获得线索“${clue.name}”` : "尚未获得决定性证据"}。城堡的回应比之前更清楚，但仍无法解释。`
    }
  };
}

async function handleChat(req, res) {
  const body = await readJsonBody(req);
  const messages = validateMessages(body.messages);
  const model = typeof body.model === "string" && body.model.trim() ? body.model.trim().slice(0, 80) : DEFAULT_MODEL;
  const temperature = clampNumber(body.temperature, 0.1, 1.4, 0.85);
  const maxTokens = clampNumber(body.max_tokens, 600, 6000, 2600);

  if (MOCK_MODE) {
    const mock = makeMockTurn(messages);
    sendJson(res, 200, {
      content: JSON.stringify(mock),
      model: "mock-deepseek-chat",
      mock: true,
      usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 }
    });
    return;
  }

  const sessionKey = typeof req.headers["x-deepseek-api-key"] === "string"
    ? req.headers["x-deepseek-api-key"].trim()
    : "";
  const apiKey = sessionKey || process.env.DEEPSEEK_API_KEY || "";
  if (!apiKey) {
    throw Object.assign(new Error("尚未配置 DeepSeek API Key。请在设置中临时填写，或复制 .env.example 为 .env 后写入 DEEPSEEK_API_KEY。"), {
      status: 401,
      code: "missing_api_key"
    });
  }

  const payload = {
    model,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: false
  };
  if (!model.includes("reasoner")) {
    payload.response_format = { type: "json_object" };
  }

  let upstream;
  try {
    upstream = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(150_000)
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    const causeCode = error?.cause?.code || error?.cause?.errors?.[0]?.code || error?.code || "";
    const connectionMessage = causeCode === "EACCES"
      ? "当前运行环境禁止访问外网（EACCES）。请退出受限环境后，用 start.cmd 或普通 PowerShell 启动本地代理。"
      : causeCode === "ENOTFOUND"
        ? "无法解析 api.deepseek.com（ENOTFOUND），请检查网络或 DNS。"
        : `无法连接 DeepSeek：${error.message}${causeCode ? `（${causeCode}）` : ""}`;
    throw Object.assign(new Error(timedOut ? "DeepSeek 响应超时，请稍后重试。" : connectionMessage), {
      status: timedOut ? 504 : 502,
      code: timedOut ? "upstream_timeout" : "upstream_unreachable"
    });
  }

  const raw = await upstream.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    data = null;
  }

  if (!upstream.ok) {
    const upstreamMessage = data?.error?.message || raw.slice(0, 400) || `HTTP ${upstream.status}`;
    throw Object.assign(new Error(`DeepSeek 请求失败：${upstreamMessage}`), {
      status: upstream.status === 401 ? 401 : 502,
      code: "deepseek_error",
      upstreamStatus: upstream.status
    });
  }

  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    throw Object.assign(new Error("DeepSeek 返回了空内容，请重试或切换为 deepseek-chat 模型。"), {
      status: 502,
      code: "empty_response"
    });
  }

  sendJson(res, 200, {
    content,
    model: data.model || model,
    usage: data.usage || null,
    mock: false
  });
}

function serveStatic(req, res, pathname) {
  const relative = pathname === "/" ? "index.html" : pathname.slice(1);
  const topLevel = relative.split(/[\\/]/)[0];
  if (!PUBLIC_TOP_LEVEL.has(topLevel)) {
    sendJson(res, 404, { error: { message: "未找到该文件" } });
    return;
  }

  let decoded;
  try {
    decoded = decodeURIComponent(relative);
  } catch {
    sendJson(res, 400, { error: { message: "无效的文件路径" } });
    return;
  }

  const filePath = path.resolve(ROOT, decoded);
  if (filePath !== path.join(ROOT, "index.html") && !filePath.startsWith(ROOT + path.sep)) {
    sendJson(res, 403, { error: { message: "禁止访问" } });
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      sendJson(res, 404, { error: { message: "未找到该文件" } });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": [".html", ".css", ".js"].includes(ext) ? "no-cache" : "public, max-age=3600"
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (req.method === "GET" && url.pathname === "/api/status") {
      sendJson(res, 200, {
        ok: true,
        mock: MOCK_MODE,
        hasServerKey: Boolean(process.env.DEEPSEEK_API_KEY),
        defaultModel: DEFAULT_MODEL,
        provider: "DeepSeek",
        version: "1.0.0"
      });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/chat") {
      await handleChat(req, res);
      return;
    }
    if (req.method === "GET" || req.method === "HEAD") {
      serveStatic(req, res, url.pathname);
      return;
    }
    sendJson(res, 405, { error: { message: "不支持的请求方法" } });
  } catch (error) {
    const status = error?.status || 500;
    if (status >= 500) console.error("[server]", error);
    sendJson(res, status, {
      error: {
        message: error?.message || "服务器内部错误",
        code: error?.code || "server_error",
        upstreamStatus: error?.upstreamStatus
      }
    });
  }
});

function listen(port, attemptsLeft = 10) {
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attemptsLeft > 0) {
      listen(port + 1, attemptsLeft - 1);
      return;
    }
    console.error("启动失败：", error.message);
    process.exit(1);
  });
  server.listen(port, HOST, () => {
    const url = `http://${HOST}:${port}`;
    console.log("");
    console.log("《霍格沃茨：被遗忘的名字》");
    console.log(`本地地址：${url}`);
    console.log(`运行模式：${MOCK_MODE ? "模拟引擎（无需 API Key）" : "DeepSeek"}`);
    if (!MOCK_MODE) {
      console.log(`服务端密钥：${process.env.DEEPSEEK_API_KEY ? "已配置" : "未配置（可在网页设置中临时填写）"}`);
    }
    console.log("按 Ctrl+C 停止服务。");
    console.log("");
    if (OPEN_BROWSER) openUrl(url);
  });
}

function openUrl(url) {
  try {
    if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    } else if (process.platform === "darwin") {
      spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
    } else {
      spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch {
    // The URL is already printed; failure to open a browser is non-fatal.
  }
}

listen(BASE_PORT);
