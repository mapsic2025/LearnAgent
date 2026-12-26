---
title: "构建 MCP 应用"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 构建 MCP 应用

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/apps/build.mdx)

> Build an MCP App
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

获取启动的指南，用于构建交互式 UI 应用程序 MCP Apps

<details class="mcp-en"><summary>英文对照</summary><p>Getting started guide for building interactive UI applications with MCP Apps</p></details>

## 前置条件

你需要20个或以上的节点 与 MCP 工具和资源的熟悉性被推荐，因为 MCP Apps 结合了两种原始人。 体验到 MCP TypeScript SDK将帮助你更好地理解服务器侧模式。

[Node.js](https://nodejs.org/en/download) · [MCP tools](https://modelcontextprotocol.io/specification/latest/server/tools) · [resources](https://modelcontextprotocol.io/specification/latest/server/resources) · [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)

<details class="mcp-en"><summary>英文对照</summary><p>You'll need Node.js 20 or higher. Familiarity with MCP tools and resources is recommended since MCP Apps combine both primitives. Experience with the MCP TypeScript SDK will help you better understand the server-side patterns.</p></details>

## 开始使用

最快的创建 MCP App的方法是使用一个具有 MCP Apps 技能的AI编码代理。 如果您喜欢手动设置一个项目，请跳到手动设置。

[Manual setup](https://modelcontextprotocol.io/extensions/apps/build#manual-setup)

<details class="mcp-en"><summary>英文对照</summary><p>The fastest way to create an MCP App is using an AI coding agent with the MCP Apps skill. If you prefer to set up a project manually, skip to Manual setup.</p></details>

### 使用 AI 编码代理

AI编码代理与技能支持可以脚手架完整 MCP App项目为你。 技能是您代理商在相关时所装入的指令和资源的文件夹。 他们教AI如何执行专门任务如创建 MCP Apps .

<details class="mcp-en"><summary>英文对照</summary><p>AI coding agents with Skills support can scaffold a complete MCP App project for you. Skills are folders of instructions and resources that your agent loads when relevant. They teach the AI how to perform specialized tasks like creating MCP Apps.</p></details>

`create-mcp-app` 技能包括架构指导，最佳做法，以及代理商用来生成您项目的工作实例。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;create-mcp-app&#96; skill includes architecture guidance, best practices, and working examples that the agent uses to generate your project.</p></details>

#### 安装技能

如果您正在使用 Claude Code ，您可以直接安装该技能，其方式是：

<details class="mcp-en"><summary>英文对照</summary><p>If you are using Claude Code, you can install the skill directly with:</p></details>

<pre v-pre><code>/plugin marketplace add modelcontextprotocol/ext-apps&#10;/plugin install mcp-apps@modelcontextprotocol-ext-apps</code></pre>

您也可以使用Vercel Swills CLI在不同的AI编码代理中安装技能：

[Vercel Skills CLI](https://skills.sh/)

<details class="mcp-en"><summary>英文对照</summary><p>You can also use the Vercel Skills CLI to install skills across different AI coding agents:</p></details>

*bash*

<pre v-pre><code>npx skills add modelcontextprotocol/ext-apps</code></pre>

或者，您可以通过克隆ex-apps寄存器来手动安装该技能：

<details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can install the skill manually by cloning the ext-apps repository:</p></details>

*bash*

<pre v-pre><code>git clone https://github.com/modelcontextprotocol/ext-apps.git</code></pre>

然后把技能复制到合适的地点供你的经纪人使用：

<details class="mcp-en"><summary>英文对照</summary><p>And then copying the skill to the appropriate location for your agent:</p></details>

| 探员<br><small>Agent</small> | 技能目录(macOS/Linux)<br><small>Skills directory (macOS/Linux)</small> | 技能目录( Windows)<br><small>Skills directory (Windows)</small> |
| --- | --- | --- |
| Claude Code<br>[Claude Code](https://docs.anthropic.com/en/docs/claude-code/skills) | `~/.claude/skills/` | `%USERPROFILE%\.claude\skills\` |
| VS代码和 GitHub 副驾驶<br><small>VS Code and GitHub Copilot</small><br>[VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills) · [GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) | `~/.copilot/skills/` | `%USERPROFILE%\.copilot\skills\` |
| 双子座CLI<br><small>Gemini CLI</small><br>[Gemini CLI](https://geminicli.com/docs/cli/skills/) | `~/.gemini/skills/` | `%USERPROFILE%\.gemini\skills\` |
| 线条<br><small>Cline</small><br>[Cline](https://cline.bot/blog/cline-3-48-0-skills-and-websearch-make-cline-smarter) | `~/.cline/skills/` | `%USERPROFILE%\.cline\skills\` |
| 鹅<br><small>Goose</small><br>[Goose](https://goose-docs.ai/docs/guides/context-engineering/using-skills/) | `~/.config/goose/skills/` | `%USERPROFILE%\.config\goose\skills\` |
| 代码<br><small>Codex</small><br>[Codex](https://developers.openai.com/codex/skills/) | `~/.codex/skills/` | `%USERPROFILE%\.codex\skills\` |
| 光标<br><small>Cursor</small><br>[Cursor](https://cursor.com/docs/context/skills) | `~/.cursor/skills/` | `%USERPROFILE%\.cursor\skills\` |

**说明**

这一清单并不全面。 其他代理商可以在不同地点支持技能;检查您的代理商的文档。

<details class="mcp-en"><summary>英文对照</summary><p>This list is not comprehensive. Other agents may support skills in different locations; check your agent's documentation.</p></details>

例如，用 Claude Code 您可以在全球安装该技能(所有项目中都可以使用):

<details class="mcp-en"><summary>英文对照</summary><p>For example, with Claude Code you can install the skill globally (available in all projects):</p></details>

*bash macOS/Linux*

<pre v-pre><code>cp -r ext-apps/plugins/mcp-apps/skills/create-mcp-app ~/.claude/skills/create-mcp-app</code></pre>

*powershell Windows*

<pre v-pre><code>Copy-Item -Recurse ext-apps\plugins\mcp-apps\skills\create-mcp-app $env:USERPROFILE\.claude\skills\create-mcp-app</code></pre>

或者只通过复制到您的项目目录中的 `.claude/skills/` 来安装它：

<details class="mcp-en"><summary>英文对照</summary><p>Or install it for a single project only by copying to &#96;.claude/skills/&#96; in your project directory:</p></details>

*bash macOS/Linux*

<pre v-pre><code>mkdir -p .claude/skills &amp;&amp; cp -r ext-apps/plugins/mcp-apps/skills/create-mcp-app .claude/skills/create-mcp-app</code></pre>

*powershell Windows*

<pre v-pre><code>New-Item -ItemType Directory -Force -Path .claude\skills | Out-Null; Copy-Item -Recurse ext-apps\plugins\mcp-apps\skills\create-mcp-app .claude\skills\create-mcp-app</code></pre>

为了验证技能安装，请询问你的经纪人"你能得到哪些技能?"——你应该将 `create-mcp-app` 视为现有技能之一。

<details class="mcp-en"><summary>英文对照</summary><p>To verify the skill is installed, ask your agent "What skills do you have access to?" — you should see &#96;create-mcp-app&#96; as one of the available skills.</p></details>

#### 创建您的应用程序

请您的 AI 编码代理构建：

<details class="mcp-en"><summary>英文对照</summary><p>Ask your AI coding agent to build it:</p></details>

<pre v-pre><code>Create an MCP App that displays a color picker</code></pre>

代理将识别 `create-mcp-app` 技能是相关的，加载其指令，然后用服务器，UI，和配置文件来脚手架一个完整的项目。

<details class="mcp-en"><summary>英文对照</summary><p>The agent will recognize the &#96;create-mcp-app&#96; skill is relevant, load its instructions, then scaffold a complete project with server, UI, and configuration files.</p></details>

创建新 MCP 应用与 Claude Code

<details class="mcp-en"><summary>英文对照</summary><p>Creating a new MCP App with Claude Code</p></details>

#### 运行您的应用程序

*bash macOS/Linux*

<pre v-pre><code>npm install &amp;&amp; npm run build &amp;&amp; npm run serve</code></pre>

*powershell Windows*

<pre v-pre><code>npm install; npm run build; npm run serve</code></pre>

**提示**

您可能需要在运行上面的命令之前先确定您是否在应用程序文件夹中。

<details class="mcp-en"><summary>英文对照</summary><p>You might need to make sure that you are first in the app folder before running the commands above.</p></details>

#### 测试您的应用程序

遵循下面测试应用程序的指示。 对于采色者的例子，开始一个新的聊天，请Claude提供一种采色者。

[Testing your app](https://modelcontextprotocol.io/extensions/apps/build#testing-your-app)

<details class="mcp-en"><summary>英文对照</summary><p>Follow the instructions in Testing your app below. For the color picker example, start a new chat and ask Claude to provide you a color picker.</p></details>

测试 Claude 的选色器

<details class="mcp-en"><summary>英文对照</summary><p>Testing the color picker in Claude</p></details>

### 手动设置

如果你没有使用AI编码代理，或者更喜欢理解设置过程，就跟着这些步骤。

<details class="mcp-en"><summary>英文对照</summary><p>If you're not using an AI coding agent, or prefer to understand the setup process, follow these steps.</p></details>

#### 创建项目结构

一个典型的 MCP App项目将服务器代码与UI代码区分开来：

<details class="mcp-en"><summary>英文对照</summary><p>A typical MCP App project separates the server code from the UI code:</p></details>

&lt;Tree&gt;&lt;Tree.Folder name="my-mcp-app"默认开放&gt;&lt;Tree.File name="package.json"/&gt;Tree.File name="tsconfig.json"/&gt;Tree.File name="vite.config.ts"/&gt;Tree.File name="server.ts" 注释=" MCP 服务器，带有工具+资源"/&gt;Tree.File name="mcp-app.html" 注释="UI 入口"/". &lt;Tree.folder name="src"默认开放&gt;&lt;Tree.file name="mcp-app.ts"注释="UI逻辑"////Tree.folder"/"Tree.folder" 默认开放"Tree.file name="Mcp-app.ts" 注释="UI逻辑"//"Tree.folder" /"Tree.folder"/"Tree.folder" /"Tree.folder" /"Tree.

<details class="mcp-en"><summary>英文对照</summary><p>&lt;Tree&gt; &lt;Tree.Folder name="my-mcp-app" defaultOpen&gt; &lt;Tree.File name="package.json" /&gt; &lt;Tree.File name="tsconfig.json" /&gt; &lt;Tree.File name="vite.config.ts" /&gt; &lt;Tree.File name="server.ts" comment="MCP server with tool + resource" /&gt; &lt;Tree.File name="mcp-app.html" comment="UI entry point" /&gt; &lt;Tree.Folder name="src" defaultOpen&gt; &lt;Tree.File name="mcp-app.ts" comment="UI logic" /&gt; &lt;/Tree.Folder&gt; &lt;/Tree.Folder&gt; &lt;/Tree&gt;</p></details>

服务器注册工具并服务UI资源。 UI资源最终会在安全iframe中以默认CSP配置提供。 如果你的应用软件有CSS和JS资产，你需要配置CSP，或者你可以用类似 `vite-plugin-singlefile` 的工具将你的资产捆绑到HTML中，这就是我们在这个教程中要做的。

[configure CSP](https://apps.extensions.modelcontextprotocol.io/api/documents/Patterns.html#configuring-csp-and-cors)

<details class="mcp-en"><summary>英文对照</summary><p>The server registers the tool and serves the UI resource. The UI resource will eventually be rendered in a secure iframe with deny-by-default CSP configuration. If your app has CSS and JS assets, you will need to configure CSP, or you can bundle your assets into the HTML with a tool like &#96;vite-plugin-singlefile&#96;, which is what we will do in this tutorial.</p></details>

#### 安装依赖关系

*bash*

<pre v-pre><code>npm install @modelcontextprotocol/ext-apps @modelcontextprotocol/server @modelcontextprotocol/node @modelcontextprotocol/express express cors&#10;npm install -D typescript vite vite-plugin-singlefile @types/express @types/cors tsx</code></pre>

`ext-apps` 包既为服务器侧(注册工具与资源)，也为客户端侧(UI-host通信的 `App` 类)提供了帮助。 Vite with the `vite-plugin-singlefile` 插件在这里用于将您的UI和资产捆绑到一个HTML文件中，以方便使用，但这是可选的——如果配置CSP，可以使用任意捆绑器或服务未捆绑的文件。

[configure CSP](https://apps.extensions.modelcontextprotocol.io/api/documents/Patterns.html#configuring-csp-and-cors)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;ext-apps&#96; package provides helpers for both the server side (registering tools and resources) and the client side (the &#96;App&#96; class for UI-to-host communication). Vite with the &#96;vite-plugin-singlefile&#96; plugin is used here to bundle your UI and assets into a single HTML file for convenience, but this is optional — you can use any bundler or serve unbundled files if you configure CSP.</p></details>

#### 配置工程

#### package.json

`"type": "module"` 设置可以实现ES模块语法。 `serve` 脚本运行您的服务器，使用 `tsx` 执行 TypeScript .

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;"type": "module"&#96; setting enables ES module syntax. The &#96;serve&#96; script runs your server using &#96;tsx&#96; for TypeScript execution.</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "module",&#10;  "scripts": {&#10;    "build": "vite build",&#10;    "serve": "npx tsx server.ts"&#10;  }&#10;}</code></pre>

#### tsconfig.json

TypeScript 配置针对现代JavaScript ( `ES2022` )，使用具有捆绑分辨率的ESNext模块，与Vite合作良好。 `include` 阵列既涵盖根码中的服务器代码，也涵盖 `src/` 中的UI代码。

<details class="mcp-en"><summary>英文对照</summary><p>The TypeScript configuration targets modern JavaScript (&#96;ES2022&#96;) and uses ESNext modules with bundler resolution, which works well with Vite. The &#96;include&#96; array covers both the server code in the root and UI code in &#96;src/&#96;.</p></details>

*json*

<pre v-pre><code>{&#10;  "compilerOptions": {&#10;    "target": "ES2022",&#10;    "module": "ESNext",&#10;    "moduleResolution": "bundler",&#10;    "strict": true,&#10;    "esModuleInterop": true,&#10;    "skipLibCheck": true,&#10;    "outDir": "dist"&#10;  },&#10;  "include": ["*.ts", "src/**/*.ts"]&#10;}</code></pre>

#### vite.config.ts

*typescript*

<pre v-pre><code>import { defineConfig } from "vite";&#10;import { viteSingleFile } from "vite-plugin-singlefile";&#10;&#10;export default defineConfig({&#10;  plugins: [viteSingleFile()],&#10;  build: {&#10;    outDir: "dist",&#10;    rollupOptions: {&#10;      input: "mcp-app.html",&#10;    },&#10;  },&#10;});</code></pre>

#### 构建工程

随着项目结构和配置的建立，继续构建一个 MCP App下面，以实施服务器和UI.

[Building an MCP App](https://modelcontextprotocol.io/extensions/apps/build#building-an-mcp-app)

<details class="mcp-en"><summary>英文对照</summary><p>With the project structure and configuration in place, continue to Building an MCP App below to implement the server and UI.</p></details>

## 建一个 MCP App

让我们构建一个显示当前服务器时间的简单应用程序。 这个例子显示了完整的模式：用UI元数据注册一个工具，服务捆绑的HTML作为资源，以及构建一个与服务器通信的UI.

<details class="mcp-en"><summary>英文对照</summary><p>Let's build a simple app that displays the current server time. This example demonstrates the full pattern: registering a tool with UI metadata, serving the bundled HTML as a resource, and building a UI that communicates with the server.</p></details>

### 服务器执行

服务器需要做两件事：注册一个包含 `_meta.ui.resourceUri` 字段的工具，注册一个为捆绑的HTML服务的资源管理器。 以下是完整的服务器文件：

<details class="mcp-en"><summary>英文对照</summary><p>The server needs to do two things: register a tool that includes the &#96;_meta.ui.resourceUri&#96; field, and register a resource handler that serves the bundled HTML. Here's the complete server file:</p></details>

*typescript*

<pre v-pre><code>// server.ts&#10;console.log("Starting MCP App server...");&#10;&#10;import { originValidation } from "@modelcontextprotocol/express";&#10;import { toNodeHandler } from "@modelcontextprotocol/node";&#10;import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";&#10;import {&#10;  registerAppTool,&#10;  registerAppResource,&#10;  RESOURCE_MIME_TYPE,&#10;} from "@modelcontextprotocol/ext-apps/server";&#10;import cors from "cors";&#10;import express from "express";&#10;import fs from "node:fs/promises";&#10;import path from "node:path";&#10;&#10;// The ui:// scheme tells hosts this is an MCP App resource.&#10;// The path structure is arbitrary; organize it however makes sense for your app.&#10;const resourceUri = "ui://get-time/mcp-app.html";&#10;&#10;// Called once per request, so concurrent requests don't share a server&#10;function createServer() {&#10;  const server = new McpServer({&#10;    name: "My MCP App Server",&#10;    version: "1.0.0",&#10;  });&#10;&#10;  // Register the tool that returns the current time&#10;  registerAppTool(&#10;    server,&#10;    "get-time",&#10;    {&#10;      title: "Get Time",&#10;      description: "Returns the current server time.",&#10;      _meta: { ui: { resourceUri } },&#10;    },&#10;    async () =&gt; {&#10;      const time = new Date().toISOString();&#10;      return {&#10;        content: [{ type: "text", text: time }],&#10;      };&#10;    },&#10;  );&#10;&#10;  // Register the resource that serves the bundled HTML&#10;  registerAppResource(&#10;    server,&#10;    resourceUri,&#10;    resourceUri,&#10;    { mimeType: RESOURCE_MIME_TYPE },&#10;    async () =&gt; {&#10;      const html = await fs.readFile(&#10;        path.join(import.meta.dirname, "dist", "mcp-app.html"),&#10;        "utf-8",&#10;      );&#10;      return {&#10;        contents: [&#10;          { uri: resourceUri, mimeType: RESOURCE_MIME_TYPE, text: html },&#10;        ],&#10;      };&#10;    },&#10;  );&#10;&#10;  return server;&#10;}&#10;&#10;// Expose the MCP server over HTTP&#10;const expressApp = express();&#10;expressApp.use(cors());&#10;// Reject browser requests from any other site&#10;expressApp.use(originValidation(["localhost", "claude.ai"]));&#10;expressApp.use(express.json());&#10;&#10;const handler = toNodeHandler(createMcpHandler(createServer));&#10;expressApp.all("/mcp", (req, res) =&gt; void handler(req, res, req.body));&#10;&#10;expressApp.listen(3001, (err) =&gt; {&#10;  if (err) {&#10;    console.error("Error starting server:", err);&#10;    process.exit(1);&#10;  }&#10;  console.log("Server listening on http://localhost:3001/mcp");&#10;});</code></pre>

拆分关键部分：

<details class="mcp-en"><summary>英文对照</summary><p>Let's break down the key parts:</p></details>

- `resourceUri` : `ui://` 计划告诉主机这是 MCP App资源。 路径结构是任意的。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;resourceUri&#96;: The &#96;ui://&#96; scheme tells hosts this is an MCP App resource. The path structure is arbitrary.</p></details>

- `registerAppTool` :用 `_meta.ui.resourceUri` 字段注册一个工具。 当主机调用此工具时，UI会被获取并渲染，工具结果在到达时传递给它。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;registerAppTool&#96;: Registers a tool with the &#96;_meta.ui.resourceUri&#96; field. When the host calls this tool, the UI is fetched and rendered, and the tool result is passed to it upon arrival.</p></details>

- `registerAppResource` :当主机请求UI资源时，服务捆绑的HTML.

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;registerAppResource&#96;: Serves the bundled HTML when the host requests the UI resource.</p></details>

- Express服务器：在端口3001上通过HTTP显示服务器 MCP .

<details class="mcp-en"><summary>英文对照</summary><p>- Express server: Exposes the MCP server over HTTP on port 3001.</p></details>

### UI 执行

UI包含一个HTML页面和一个 TypeScript 模块，使用 `App` 类与主机进行通信。 这里是 HTML:

<details class="mcp-en"><summary>英文对照</summary><p>The UI consists of an HTML page and a TypeScript module that uses the &#96;App&#96; class to communicate with the host. Here's the HTML:</p></details>

*html*

<pre v-pre><code>&lt;!-- mcp-app.html --&gt;&#10;&lt;!DOCTYPE html&gt;&#10;&lt;html lang="en"&gt;&#10;  &lt;head&gt;&#10;    &lt;meta charset="UTF-8" /&gt;&#10;    &lt;title&gt;Get Time App&lt;/title&gt;&#10;  &lt;/head&gt;&#10;  &lt;body&gt;&#10;    &lt;p&gt;&#10;      &lt;strong&gt;Server Time:&lt;/strong&gt;&#10;      &lt;code id="server-time"&gt;Loading...&lt;/code&gt;&#10;    &lt;/p&gt;&#10;    &lt;button id="get-time-btn"&gt;Get Server Time&lt;/button&gt;&#10;    &lt;script type="module" src="/src/mcp-app.ts"&gt;&lt;/script&gt;&#10;  &lt;/body&gt;&#10;&lt;/html&gt;</code></pre>

TypeScript 模块：

<details class="mcp-en"><summary>英文对照</summary><p>And the TypeScript module:</p></details>

*typescript*

<pre v-pre><code>// src/mcp-app.ts&#10;import { App } from "@modelcontextprotocol/ext-apps";&#10;&#10;const serverTimeEl = document.getElementById("server-time")!;&#10;const getTimeBtn = document.getElementById("get-time-btn")!;&#10;&#10;const app = new App({ name: "Get Time App", version: "1.0.0" });&#10;&#10;// Establish communication with the host&#10;app.connect();&#10;&#10;// Handle the initial tool result pushed by the host&#10;app.ontoolresult = (result) =&gt; {&#10;  const time = result.content?.find((c) =&gt; c.type === "text")?.text;&#10;  serverTimeEl.textContent = time ?? "[ERROR]";&#10;};&#10;&#10;// Proactively call tools when users interact with the UI&#10;getTimeBtn.addEventListener("click", async () =&gt; {&#10;  const result = await app.callServerTool({&#10;    name: "get-time",&#10;    arguments: {},&#10;  });&#10;  const time = result.content?.find((c) =&gt; c.type === "text")?.text;&#10;  serverTimeEl.textContent = time ?? "[ERROR]";&#10;});</code></pre>

关键部分：

<details class="mcp-en"><summary>英文对照</summary><p>The key parts:</p></details>

- `app.connect()` :建立与主办方的沟通。 应用程序初始化时，请打这个调用。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;app.connect()&#96;: Establishes communication with the host. Call this once when your app initializes.</p></details>

- `app.ontoolresult` :当主机推出一个工具导致您的应用时(例如，当工具被首次调用和UI使)，一个点火回击。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;app.ontoolresult&#96;: A callback that fires when the host pushes a tool result to your app (e.g., when the tool is first called and the UI renders).</p></details>

- `app.callServerTool()` :让你的应用程序在服务器上主动调用工具。 记住每个调用都涉及一个往返到服务器，所以设计你的UI来优雅地处理空闲问题。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;app.callServerTool()&#96;: Lets your app proactively call tools on the server. Keep in mind that each call involves a round-trip to the server, so design your UI to handle latency gracefully.</p></details>

`App` 类提供了额外的记录方法，打开URL，以及用您应用程序的结构化数据更新模型上下文。 参见API文件全文。

[API documentation](https://apps.extensions.modelcontextprotocol.io/api/)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;App&#96; class provides additional methods for logging, opening URLs, and updating the model's context with structured data from your app. See the full API documentation.</p></details>

## 测试您的应用程序

为了测试您的 MCP App，构建用户界面并启动本地服务器：

<details class="mcp-en"><summary>英文对照</summary><p>To test your MCP App, build the UI and start your local server:</p></details>

*bash macOS/Linux*

<pre v-pre><code>npm run build &amp;&amp; npm run serve</code></pre>

*powershell Windows*

<pre v-pre><code>npm run build; npm run serve</code></pre>

在默认配置中，您的服务器将在 `http://localhost:3001/mcp` 时可用。 然而，要看到你的应用程序渲染，你需要一个支持 MCP Apps 的主机 MCP . 你有几个选择

<details class="mcp-en"><summary>英文对照</summary><p>In the default configuration, your server will be available at &#96;http://localhost:3001/mcp&#96;. However, to see your app render, you need an MCP host that supports MCP Apps. You have several options.</p></details>

### 与Claude的测试

Claude (web) and Claude Desktop 支持 MCP Apps . 本地开发，你需要将你的服务器提供到互联网上。 可以在当地运行一个 MCP 服务器，并使用 `cloudflared` 这样的工具来隧道交通通过。

[Claude](https://claude.ai) · [Claude Desktop](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>Claude (web) and Claude Desktop support MCP Apps. For local development, you'll need to expose your server to the internet. You can run an MCP server locally and use tools like &#96;cloudflared&#96; to tunnel traffic through.</p></details>

在单独的终端中，运行：

<details class="mcp-en"><summary>英文对照</summary><p>In a separate terminal, run:</p></details>

*bash*

<pre v-pre><code>npx cloudflared tunnel --url http://localhost:3001</code></pre>

复制生成的 URL, append `/mcp` (例如， `https://random-name.trycloudflare.com/mcp` )，并将其作为自定义连接器在Claude中添加 - 点击您的配置文件，转到设置，连接器，最后添加自定义连接器。

[custom connector](https://support.anthropic.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp)

<details class="mcp-en"><summary>英文对照</summary><p>Copy the generated URL, append &#96;/mcp&#96; (e.g., &#96;https://random-name.trycloudflare.com/mcp&#96;), and add it as a custom connector in Claude - click on your profile, go to Settings, Connectors, and finally Add custom connector.</p></details>

**说明**

Claude的所有计划都有自定义的连接器。 自由计划允许一个。

<details class="mcp-en"><summary>英文对照</summary><p>Custom connectors are available on all Claude plans. The Free plan allows one.</p></details>

在Claude添加自定义连接符

<details class="mcp-en"><summary>英文对照</summary><p>Adding a custom connector in Claude</p></details>

### 与基本主机进行测试

`ext-apps` 寄存器包括一个测试主机用于开发。 清除重播和安装依赖性：

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;ext-apps&#96; repository includes a test host for development. Clone the repo and install dependencies:</p></details>

*bash macOS/Linux*

<pre v-pre><code>git clone https://github.com/modelcontextprotocol/ext-apps.git&#10;cd ext-apps/examples/basic-host&#10;npm install</code></pre>

*powershell Windows*

<pre v-pre><code>git clone https://github.com/modelcontextprotocol/ext-apps.git&#10;cd ext-apps\examples\basic-host&#10;npm install</code></pre>

运行 `npm start` 从 `ext-apps/examples/basic-host/` 开始基本主机测试接口。 要连接到特定的服务器(例如，您正在开发的服务器)，需要通过 `SERVERS` 环境变量内置：

<details class="mcp-en"><summary>英文对照</summary><p>Running &#96;npm start&#96; from &#96;ext-apps/examples/basic-host/&#96; will start the basic-host test interface. To connect it to a specific server (e.g., one you're developing), pass the &#96;SERVERS&#96; environment variable inline:</p></details>

*bash macOS/Linux*

<pre v-pre><code>SERVERS='["http://localhost:3001/mcp"]' npm start</code></pre>

*powershell Windows*

<pre v-pre><code>$env:SERVERS='["http://localhost:3001/mcp"]'; npm start</code></pre>

导航到 `http://localhost:8080` . 可以看到一个简单的界面，可以选择一个工具并给它打调用。 当您调用工具时，主机会获取 UI 资源，并让它在一个沙盒的 iframe 中。 然后您可以与您的应用程序交互，并验证工具调用正确。

<details class="mcp-en"><summary>英文对照</summary><p>Navigate to &#96;http://localhost:8080&#96;. You'll see a simple interface where you can select a tool and call it. When you call your tool, the host fetches the UI resource and renders it in a sandboxed iframe. You can then interact with your app and verify that tool calls work correctly.</p></details>

QR 代码示例 MCP App 运行与基本主机

<details class="mcp-en"><summary>英文对照</summary><p>Example of the QR code MCP App running with the basic host</p></details>

## 深入学习

#### API 文档

[API Documentation](https://apps.extensions.modelcontextprotocol.io/api/)

完整的 SDK 参考和 API 细节

<details class="mcp-en"><summary>英文对照</summary><p>Full SDK reference and API details</p></details>

#### GitHub 仓库

[GitHub Repository](https://github.com/modelcontextprotocol/ext-apps)

源代码、示例和问题跟踪器

<details class="mcp-en"><summary>英文对照</summary><p>Source code, examples, and issue tracker</p></details>

#### 规范

[Specification](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx)

实施者的技术规范

<details class="mcp-en"><summary>英文对照</summary><p>Technical specification for implementers</p></details>

## 反馈

MCP Apps 正在积极开发中。 如果遇到问题或有改进想法，请在 GitHub 寄存器上打开一个问题。 对于扩展方向的更广泛讨论，请加入谈话 GitHub 讨论。

[GitHub repository](https://github.com/modelcontextprotocol/ext-apps/issues) · [GitHub Discussions](https://github.com/modelcontextprotocol/ext-apps/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps is under active development. If you encounter issues or have ideas for improvements, open an issue on the GitHub repository. For broader discussions about the extension's direction, join the conversation in GitHub Discussions.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
