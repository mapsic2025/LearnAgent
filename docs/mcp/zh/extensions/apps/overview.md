---
title: "MCP Apps 概览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# MCP Apps 概览

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/apps/overview.mdx)

> MCP Apps
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

交互式 UI 应用程序，可以在 MCP 主机内部渲染 Claude Desktop

<details class="mcp-en"><summary>英文对照</summary><p>Interactive UI applications that render inside MCP hosts like Claude Desktop</p></details>

**提示**

综合API文档，先进模式，以及完整规范，请访问官方 MCP Apps 文档。

[参考链接](https://apps.extensions.modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>For comprehensive API documentation, advanced patterns, and the full specification, visit the official MCP Apps documentation.</p></details>

文本答复只能做到如此之远。 有时用户需要与数据互动，而不只是阅读数据。 MCP Apps 让服务器返回交互式HTML接口(数据可视化，表单，仪表板)，直接在聊天中渲染。

<details class="mcp-en"><summary>英文对照</summary><p>Text responses can only go so far. Sometimes users need to interact with data, not just read about it. MCP Apps let servers return interactive HTML interfaces (data visualizations, forms, dashboards) that render directly in the chat.</p></details>

A Excalidraw MCP App 绘制Claude对话中的序列图

<details class="mcp-en"><summary>英文对照</summary><p>An Excalidraw MCP App drawing a sequence diagram inside a Claude conversation</p></details>

## 为什么不只构建一个网络应用?

你可以建立一个独立的网络应用程序，并发送用户链接。 然而， MCP Apps 提供了这些关键优势，一个单独的页面无法匹配：

<details class="mcp-en"><summary>英文对照</summary><p>You could build a standalone web app and send users a link. However, MCP Apps offer these key advantages that a separate page can't match:</p></details>

- 保护环境。 应用软件就住在对话中 用户不会切换标签，失去位置，或者想知道哪个聊天线有那个仪表板。 联合调查局就在那里，同时开展导致这一事件的讨论。

<details class="mcp-en"><summary>英文对照</summary><p>- Context preservation. The app lives inside the conversation. Users don't switch tabs, lose their place, or wonder which chat thread had that dashboard. The UI is right there, alongside the discussion that led to it.</p></details>

- 双向数据流。 您的应用程序可以调用任何在 MCP 服务器上的工具，主机可以将新鲜结果推向您的应用程序。 独立网络应用需要自己的API，认证，以及州管理。 MCP Apps 通过已有的 MCP 图案获得这个。

<details class="mcp-en"><summary>英文对照</summary><p>- Bidirectional data flow. Your app can call any tool on the MCP server, and the host can push fresh results to your app. A standalone web app would need its own API, authentication, and state management. MCP Apps get this via existing MCP patterns.</p></details>

- 与东道主的能力相结合。 该应用程序可以将动作委托给主机，然后可以引用用户已经连接的能力和工具(但需征得用户同意). 应用软件可以要求一个结果(如"安排这个会议")，而无需每个应用程序执行和维持直接的集成(如电子邮件提供商)，而由主机通过用户现有的连接能力进行路径。

<details class="mcp-en"><summary>英文对照</summary><p>- Integration with the host's capabilities. The app can delegate actions to the host, which can then invoke the capabilities and tools the user has already connected (subject to user consent). Instead of every app implementing and maintaining direct integrations (e.g., email providers), the app can request an outcome (like "schedule this meeting"), and the host routes it through the user's existing connected capabilities.</p></details>

- 安全保障 MCP Apps 运行在由主机控制的沙箱式iframe中。 他们不能访问母页，偷饼干，或者逃出他们的容器。 这意味着主机可以安全地制作第三方的应用程序，而无需完全信任服务器作者。

<details class="mcp-en"><summary>英文对照</summary><p>- Security guarantees. MCP Apps run in a sandboxed iframe controlled by the host. They can't access the parent page, steal cookies, or escape their container. This means hosts can safely render third-party apps without trusting the server author completely.</p></details>

如果你的用法不从这些属性中受益，一个普通的网络应用可能更简单。 但如果你想与基于LLM的对话进行紧密的整合， MCP Apps 是一个更好的工具。

<details class="mcp-en"><summary>英文对照</summary><p>If your use case doesn't benefit from these properties, a regular web app might be simpler. But if you want tight integration with the LLM-based conversation, MCP Apps are a much better tool.</p></details>

## MCP Apps 如何工作

传统 MCP 工具返回主机作为对话的一部分所显示的文本，图像，资源或结构化数据。 MCP Apps 扩展此模式，允许工具在主机制作的工具描述中声明对交互UI的引用。

<details class="mcp-en"><summary>英文对照</summary><p>Traditional MCP tools return text, images, resources or structured data that the host displays as part of the conversation. MCP Apps extend this pattern by allowing tools to declare a reference to an interactive UI in their tool description that the host renders in place.</p></details>

核心图案结合了两个 MCP 原始：一个工具在其描述中宣布一个UI资源，另一个UI资源使数据成为交互式HTML接口。

<details class="mcp-en"><summary>英文对照</summary><p>The core pattern combines two MCP primitives: a tool that declares a UI resource in its description, plus a UI resource that renders data as an interactive HTML interface.</p></details>

当一个大型语言模型(LLM)决定调用一个支持 MCP Apps 的工具时，这里会出现这样的情况：

<details class="mcp-en"><summary>英文对照</summary><p>When a large language model (LLM) decides to call a tool that supports MCP Apps, here's what happens:</p></details>

1. UI预装：工具描述包括一个 `_meta.ui.resourceUri` 字段指向一个 `ui://` 资源。 主机可以在工具被调用之前预先加载此资源，使应用程序能够像流化工具输入这样的功能。

<details class="mcp-en"><summary>英文对照</summary><p>1. UI preloading: The tool description includes a &#96;_meta.ui.resourceUri&#96; field pointing to a &#96;ui://&#96; resource. The host can preload this resource before the tool is even called, enabling features like streaming tool inputs to the app.</p></details>

2. 资源获取：主机从服务器获取UI资源。 这个资源包含一个HTML页面，经常与其JavaScript和CSS捆绑，以简单化。 Apps也可以从 `_meta.ui.csp` 中指定的起源加载外部脚本和资源。

<details class="mcp-en"><summary>英文对照</summary><p>2. Resource fetch: The host fetches the UI resource from the server. This resource contains an HTML page, often bundled with its JavaScript and CSS for simplicity. Apps can also load external scripts and resources from origins specified in &#96;_meta.ui.csp&#96;.</p></details>

3. 沙盒渲染：Web主机一般在对话中使HTML在沙盒内产生。 沙盒限制了应用程序对母页的访问，确保了安全。 该资源 `_meta.ui` 的对象可以包括 `permissions` 请求额外能力(如麦克风，相机)和 `csp` 控制该应用的外部来源可以从中装入资源。

[iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)

<details class="mcp-en"><summary>英文对照</summary><p>3. Sandboxed rendering: Web hosts typically render the HTML inside a sandboxed iframe within the conversation. The sandbox restricts the app's access to the parent page, ensuring security. The resource's &#96;_meta.ui&#96; object can include &#96;permissions&#96; to request additional capabilities (e.g., microphone, camera) and &#96;csp&#96; to control what external origins the app can load resources from.</p></details>

4. 双向交流：应用和主机通过 JSON-RPC 协议进行交流，形成自己的方言 MCP . 一些请求和通知与核心 MCP 协议(如 `tools/call` )共享，有些类似(如 `ui/initialize` )，大多数是新加 `ui/` 方法名称前缀。 该应用程序可以请求工具调用，发送消息，更新模型上下文，并接收主机的数据。

<details class="mcp-en"><summary>英文对照</summary><p>4. Bidirectional communication: The app and host communicate through a JSON-RPC protocol that forms its own dialect of MCP. Some requests and notifications are shared with the core MCP protocol (e.g., &#96;tools/call&#96;), some are similar (e.g., &#96;ui/initialize&#96;), and most are new with a &#96;ui/&#96; method name prefix. The app can request tool calls, send messages, update the model's context, and receive data from the host.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant Agent&#10;    participant App as MCP App iframe&#10;    participant Server as MCP Server&#10;&#10;    User-&gt;&gt;Agent: "show me analytics"&#10;    Note over User,App: Interactive app rendered in chat&#10;    Agent-&gt;&gt;Server: tools/call&#10;    Server--&gt;&gt;Agent: tool input/result&#10;    Agent--&gt;&gt;App: tool result pushed to app&#10;    User-&gt;&gt;App: user interacts&#10;    App-&gt;&gt;Agent: tools/call request&#10;    Agent-&gt;&gt;Server: tools/call (forwarded)&#10;    Server--&gt;&gt;Agent: fresh data&#10;    Agent--&gt;&gt;App: fresh data&#10;    Note over User,App: App updates with new data&#10;    App--&gt;&gt;Agent: context update</code></pre>

该应用程序与主机保持隔离，但仍可以通过安全的Message后频道调用 MCP 工具。

<details class="mcp-en"><summary>英文对照</summary><p>The app stays isolated from the host but can still call MCP tools through the secure postMessage channel.</p></details>

## 何时使用 MCP Apps

MCP Apps 使用案件涉及下列情形时，是合适的：

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps are a good fit when your use case involves:</p></details>

探索复杂数据。 一个用户问“显示我按区域销售情况”。一个文本回复可能会列出数字，但一个 MCP App可以提供一个交互式地图，用户点击区域来钻探，盘旋细节，并在指标之间切换，都无需额外的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Exploring complex data. A user asks "show me sales by region." A text response might list numbers, but an MCP App can render an interactive map where users click regions to drill down, hover for details, and toggle between metrics, all without additional prompts.</p></details>

配置许多选项。 部署需要数十项相互依存的选择。 与其说回转对话("哪个区域?""什么实例大小?""可实现自动缩放?")，一个 MCP App会呈现一个格式，用户可以同时看到所有选项，同时有验证和默认。

<details class="mcp-en"><summary>英文对照</summary><p>Configuring with many options. Setting up a deployment involves dozens of interdependent choices. Rather than a back-and-forth conversation ("Which region?" "What instance size?" "Enable autoscaling?"), an MCP App presents a form where users see all options at once, with validation and defaults.</p></details>

央视富媒体。 当用户要求审查一个PDF，看到一个3D模型，或者预览生成的图像时，文本描述会短短。 A MCP App直接将实际的查看器(pan，缩放，旋转)嵌入到对话中。

<details class="mcp-en"><summary>英文对照</summary><p>Viewing rich media. When a user asks to review a PDF, see a 3D model, or preview generated images, text descriptions fall short. An MCP App embeds the actual viewer (pan, zoom, rotate) directly in the conversation.</p></details>

实时监控。 显示活度测量、日志或系统状态的仪表板需要不断更新。 A MCP App维持持续连接，在数据变化时更新显示，而不需要用户询问"现在的状况是什么?

<details class="mcp-en"><summary>英文对照</summary><p>Real-time monitoring. A dashboard showing live metrics, logs, or system status needs continuous updates. An MCP App maintains a persistent connection, updating the display as data changes without requiring the user to ask "what's the status now?"</p></details>

多步工作流程。 核准支出报告、审查代码变化或划分问题涉及逐项审查项目。 A MCP App提供导航控制，动作按钮，以及贯穿交互的状态。

<details class="mcp-en"><summary>英文对照</summary><p>Multi-step workflows. Approving expense reports, reviewing code changes, or triaging issues involves examining items one by one. An MCP App provides navigation controls, action buttons, and state that persists across interactions.</p></details>

## 安全模型

MCP Apps 运行在沙盒式的iframe中，它提供了与宿主应用的强烈隔离。 沙盒阻止您的应用程序访问母窗口的 DOM，读取主机的 cookie 或本地存储，浏览母页，或在父上下文中执行脚本。

[iframe](https://developer.mozilla.org/docs/Web/HTML/Element/iframe) · [DOM](https://developer.mozilla.org/docs/Web/API/Document_Object_Model)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps run in a sandboxed iframe, which provides strong isolation from the host application. The sandbox prevents your app from accessing the parent window's DOM, reading the host's cookies or local storage, navigating the parent page, or executing scripts in the parent context.</p></details>

您的应用程序和主机之间的所有通信都通过Message API后进行。 应用程序能够访问的主机控制器。 例如，一个主机可能会限制一个应用程序可以调用或禁用哪些工具 `sendOpenLink` 能力。

[postMessage API](https://developer.mozilla.org/docs/Web/API/Window/postMessage)

<details class="mcp-en"><summary>英文对照</summary><p>All communication between your app and the host goes through the postMessage API. The host controls which capabilities your app can access. For example, a host might restrict which tools an app can call or disable the &#96;sendOpenLink&#96; capability.</p></details>

沙盒的设计是为了防止应用程序逃逸以访问主机或用户数据。

<details class="mcp-en"><summary>英文对照</summary><p>The sandbox is designed to prevent apps from escaping to access the host or user data.</p></details>

## 框架支助

MCP Apps 使用他们自己的方言 MCP ，以 JSON-RPC 为基础，像核心协议。 一些消息与常规 MCP (如 `tools/call` )共享，而其他信息则针对app(如 `ui/initialize` ). 传输方式为后Message而不是 stdio 或HTTP. 由于都是标准网络原始语，所以可以使用任意框架或完全没有。

[postMessage](https://developer.mozilla.org/docs/Web/API/Window/postMessage)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps use their own dialect of MCP, built on JSON-RPC like the core protocol. Some messages are shared with regular MCP (e.g., &#96;tools/call&#96;), while others are specific to apps (e.g., &#96;ui/initialize&#96;). The transport is postMessage instead of stdio or HTTP. Since it's all standard web primitives, you can use any framework or none at all.</p></details>

`App` 级从 `@modelcontextprotocol/ext-apps` 是方便包装，而不是要求。 如果您喜欢避免依赖性或需要更严格的控制，可以直接执行Message后协议。

[postMessage protocol](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;App&#96; class from &#96;@modelcontextprotocol/ext-apps&#96; is a convenience wrapper, not a requirement. You can implement the postMessage protocol directly if you prefer to avoid dependencies or need tighter control.</p></details>

实例目录包括React,Vue,Svelte,Preact,Solid，和香草JavaScript的启动模板。 这些展示了每个框架系统的建议模式，但它们是实例而不是要求。 任何工作都适合你的情况

[examples directory](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples)

<details class="mcp-en"><summary>英文对照</summary><p>The examples directory includes starter templates for React, Vue, Svelte, Preact, Solid, and vanilla JavaScript. These demonstrate recommended patterns for each framework's system, but they're examples rather than requirements. You can choose whatever works best for your use case.</p></details>

## 客户支持

**说明**

MCP Apps 是核心 MCP 规范的扩展。 主机支持因客户端而异。

[core MCP specification](https://modelcontextprotocol.io/specification/latest)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps is an extension to the core MCP specification. Host support varies by client.</p></details>

参见支持 MCP Apps 的客户端的客户端矩阵。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>See the client matrix for the clients that support MCP Apps.</p></details>

如果你正在建立一个 MCP 客户端，并且想要支持 MCP Apps ，你有两种选择：

<details class="mcp-en"><summary>英文对照</summary><p>If you're building an MCP client and want to support MCP Apps, you have two options:</p></details>

1. 使用框架： `@mcp-ui/client` 包提供了渲染组件，与宿主应用中的 MCP Apps 视图进行渲染和互动。 详情见 MCP - UI文档。

[@mcp-ui/client](https://github.com/MCP-UI-Org/mcp-ui) · [MCP-UI documentation](https://mcpui.dev/)

<details class="mcp-en"><summary>英文对照</summary><p>1. Use a framework: The &#96;@mcp-ui/client&#96; package provides React components for rendering and interacting with MCP Apps views in your host application. See the MCP-UI documentation for usage details.</p></details>

2. 构建在AppBridge上：SDK包括一个App Bridge模块，在沙盒式iframe中处理渲染应用，消息传递，工具调用代理，以及安全政策执行。 基本主机的例子说明了如何整合它。

[App Bridge](https://apps.extensions.modelcontextprotocol.io/api/modules/app-bridge.html) · [basic-host example](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-host)

<details class="mcp-en"><summary>英文对照</summary><p>2. Build on AppBridge: The SDK includes an App Bridge module that handles rendering apps in sandboxed iframes, message passing, tool call proxying, and security policy enforcement. The basic-host example shows how to integrate it.</p></details>

详细执行情况见API文件。

[API documentation](https://apps.extensions.modelcontextprotocol.io/api/)

<details class="mcp-en"><summary>英文对照</summary><p>See the API documentation for implementation details.</p></details>

## 示例

ext-apps仓库包括显示不同使用例的即时运行实例：

[ext-apps repository](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples)

<details class="mcp-en"><summary>英文对照</summary><p>The ext-apps repository includes ready-to-run examples demonstrating different use cases:</p></details>

- 3D和可视化：地图服务器(CesiumJS Global)、三Js服务器(Tree.js场景)、荫色服务器(阴影效果)

[map-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/map-server) · [threejs-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/threejs-server) · [shadertoy-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/shadertoy-server)

<details class="mcp-en"><summary>英文对照</summary><p>- 3D and visualization: map-server (CesiumJS globe), threejs-server (Three.js scenes), shadertoy-server (shader effects)</p></details>

- 数据探索：群集-热映射-服务器，客户-分块-服务器，维基探索-服务器

[cohort-heatmap-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/cohort-heatmap-server) · [customer-segmentation-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/customer-segmentation-server) · [wiki-explorer-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/wiki-explorer-server)

<details class="mcp-en"><summary>英文对照</summary><p>- Data exploration: cohort-heatmap-server, customer-segmentation-server, wiki-explorer-server</p></details>

- 业务应用：情景模型服务器、预算分配服务器

[scenario-modeler-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/scenario-modeler-server) · [budget-allocator-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/budget-allocator-server)

<details class="mcp-en"><summary>英文对照</summary><p>- Business applications: scenario-modeler-server, budget-allocator-server</p></details>

- 媒体：pdf服务器、视频资源服务器、平面音乐服务器、语音服务器(文本对语音)

[pdf-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/pdf-server) · [video-resource-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/video-resource-server) · [sheet-music-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/sheet-music-server) · [say-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/say-server)

<details class="mcp-en"><summary>英文对照</summary><p>- Media: pdf-server, video-resource-server, sheet-music-server, say-server (text-to-speech)</p></details>

- 水电：qr-服务器、系统监测服务器、记录仪(逐字)

[qr-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/qr-server) · [system-monitor-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/system-monitor-server) · [transcript-server](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/transcript-server)

<details class="mcp-en"><summary>英文对照</summary><p>- Utilities: qr-server, system-monitor-server, transcript-server (speech-to-text)</p></details>

- 启动模板：反应、Vue、Svelte、Preact、Solid、香草JavaScript

[React](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-react) · [Vue](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-vue) · [Svelte](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-svelte) · [Preact](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-preact) · [Solid](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-solid) · [vanilla JavaScript](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/basic-server-vanillajs)

<details class="mcp-en"><summary>英文对照</summary><p>- Starter templates: React, Vue, Svelte, Preact, Solid, vanilla JavaScript</p></details>

要开始自己建造 MCP App，参见建设指南。

[构建 MCP 应用](/mcp/zh/extensions/apps/build)

<details class="mcp-en"><summary>英文对照</summary><p>To start building your own MCP App, see the build guide.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
