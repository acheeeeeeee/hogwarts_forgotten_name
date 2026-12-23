# 霍格沃茨：被遗忘的名字

基于 DeepSeek 的本地 AI 互动文字冒险。项目采用 **HTML 前端 + Node.js 本地轻量代理**，不需要安装任何 npm 依赖。

## 快速开始

需要本机已安装 [Node.js 18 或更高版本](https://nodejs.org/)。

### 方式一：使用 `.env`（推荐）

1. 将 `.env.example` 复制为 `.env`。
2. 在 `.env` 中填写：

   ```dotenv
   DEEPSEEK_API_KEY=sk-your-key-here
   DEEPSEEK_MODEL=deepseek-chat
   ```

3. 双击 `start.cmd`。脚本会启动本地代理并自动打开浏览器。

### 方式二：在页面中临时填写

1. 直接双击 `start.cmd`。
2. 点击页面右上角的设置按钮，将 API Key 填入“本次会话 API Key”。
3. 密钥只保存在当前标签页的 `sessionStorage` 中，关闭标签页后清除，不会写入存档。

也可以在 PowerShell 中启动：

```powershell
$env:DEEPSEEK_API_KEY = "sk-your-key-here"
node server.mjs --open
```

## 无需密钥预览界面

模拟模式可以完整跑通角色创建、剧情回合、线索、人物、档案和存档流程：

```powershell
node server.mjs --open --mock
```

模拟模式返回固定演示剧情，不代表真实 AI 质量。

## 功能

- 五步角色创建：时代、身份、来处、天赋与最终确认
- DeepSeek 动态剧情导演，返回叙事、4 个行动选项与结构化状态变化
- 自由输入行动，合理与不合理行动均交由世界逻辑回应
- 主线卷章、探索进度、世界时间与地点状态
- 每 5 个回合强制触发一次状态审计，专门补齐遗漏的具名 NPC、信任变化、新线索、剧情进度与跨日时间
- 调查线索板：区分玩家推测与已经确认的真实含义，避免前端提前剧透
- 人物关系页：记录关系、信任、态度、最后见面地点与共同经历
- 玩家档案、成长记录、重大选择与调查手记
- 自动存档、3 个手动存档位、JSON 导出与导入
- 本地代理保管服务端密钥，浏览器端不直接请求 DeepSeek
- 桌面端与手机端响应式布局

## 项目结构

```text
hogwarts-forgotten-name/
├─ index.html              页面结构
├─ css/styles.css          视觉与响应式样式
├─ js/app.js               游戏流程、提示词、状态合并与存档
├─ js/world-data.js        从 5 份 DOCX 编译出的世界资料
├─ assets/                 原创城堡场景与徽记 SVG
├─ server.mjs              静态文件服务与 DeepSeek 转发代理
├─ start.cmd / start.ps1   Windows 启动脚本
├─ tools/compile_sources.py  原始 DOCX 重新编译脚本
└─ .env.example
```

## 工作方式

每次玩家行动，前端会把以下内容发送给本地代理：

1. 五份完整世界资料与导演输出规范
2. 当前角色、世界、卷章、线索、人物与长期记忆快照
3. 最近 6 个回合的对话上下文
4. 玩家本回合行动

每当回合数到达 5 的倍数时，前端会再发送一次精简的“状态审计”请求，让 DeepSeek 回看最近 5 轮并补齐遗漏的人物、线索、关系和跨日时间。审计请求不生成新的剧情回合；如果失败会自动重试一次。

本地代理再转发到 `https://api.deepseek.com/chat/completions`，默认模型为 `deepseek-chat`，并要求 DeepSeek 返回 JSON。前端校验并合并 `state_patch`，随后自动存档。

## 安全与使用说明

- 请勿把真实 `.env` 文件、API Key 或包含私人内容的存档发送给他人。
- 本项目没有账号系统，所有存档都保存在当前浏览器的 `localStorage` 中。清理浏览器数据前请导出 JSON 存档。
- DeepSeek 偶尔可能返回不完整 JSON 或把状态写偏。失败回合不会消耗当前剧情进度，可以直接重试。
- 当前请求为非流式，等待期间会显示城堡状态提示。若想缩短等待，可在设置中降低最大输出长度。
- 如修改原始 DOCX，可用安装了 `python-docx` 的 Python 重新生成内置世界资料：

  ```powershell
  python tools/compile_sources.py
  ```

## 常见问题

**页面显示“本地代理未连接”**

不要直接双击 `index.html`。请通过 `start.cmd` 或 `node server.mjs` 启动，并使用终端中显示的 `http://127.0.0.1:端口` 地址。

**DeepSeek 返回 401**

检查 `.env` 或设置页中的 API Key 是否正确，以及该密钥是否有可用额度。

**端口被占用**

代理会从 `4173` 开始自动尝试后续端口，实际地址以启动窗口输出为准。
