---
title: "开发应用"
editLink: false
prev: false
next: false
outline: 2
---

# 开发应用

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/development.mdx) · [中文站对照](https://fastmcp.cn/apps/development)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>预览和测试您的应用程序工具本地没有完整的 MCP 主机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Preview and test your app tools locally without a full MCP host.</p></details>

**引入版本**　3.2.0

![FastMCP 示例](/fastmcp-images/apps/images/dev-app.png)

<p v-pre><code>fastmcp dev apps</code> 给您一个浏览器预览您的应用工具，而不需要一个 MCP 主机客户端。 它同时启动您的服务器和本地 dev UI:您选择一个工具，填充其参数，并且将结果打开一个新的标签。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp dev apps</code> gives you a browser preview for your app tools without needing an MCP host client. It starts your server and a local dev UI side by side: you pick a tool, fill in its arguments, and the rendered result opens in a new tab.</p></details>

<p v-pre>与交互式工具以及自定义的 HTML 应用程序同时工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Works with both Interactive Tools and custom HTML apps.</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab) · [自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

## 快速开始( E)

`bash`

<pre v-pre><code>fastmcp dev apps server.py</code></pre>

<p v-pre>dev UI通过终端打印的启动URL在端口8080上的浏览器中打开。 每个运行会打印一个新的 URL; 打开它可以在另一个浏览器中使用 dev UI，或者关闭标签后使用。 您的 MCP 服务器运行在端口 8000 上，默认启用自动重载—— 保存一个文件，服务器自动重新启动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dev UI opens in your browser on port 8080 through a startup URL that the terminal prints. Each run prints a new URL; open it to use the dev UI in another browser or after closing the tab. Your MCP server runs on port 8000 with auto-reload enabled by default — save a file and the server restarts automatically.</p></details>

## 工作原理

<p v-pre>dev 服务器有三件事：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dev server does three things:</p></details>

<p v-pre>拾取器页面连接到您的 MCP 服务器，找到所有带有UI元数据的工具，并为每个工具制作一个表单。 表格是自动从工具的输入方案生成的——文本字段，滴放，复选框，全部线上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The picker page connects to your MCP server, finds all tools with UI metadata, and renders a form for each one. The forms are auto-generated from the tool's input schema — text fields, dropdowns, checkboxes, all wired up.</p></details>

<p v-pre>当您提交表单时，dev UI会打开一个新标签，通过 MCP 协议调用您的工具并生成结果。 每个结果页面来自一个采摘器发射台，并保留可用，包括重新装入，直到dev服务器停止。 结果页面在 AppBridge 内加载工具的UI资源(Prefab 渲染器或您的自定义 HTML)——与真实使用的协议相同 MCP 主机。 资源运行在一个沙盒的iframe中，因此不能使用 <code>localStorage</code> ，打开弹出，或显示 <code>alert</code> 和 <code>confirm</code> 对话框。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you submit a form, the dev UI opens a new tab that calls your tool via the MCP protocol and renders the result. Each result page comes from a picker launch and stays available, including on reload, until the dev server stops. The result page loads the tool's UI resource (the Prefab renderer or your custom HTML) inside an AppBridge — the same protocol that real MCP hosts use. The resource runs in a sandboxed iframe, so it can't use <code>localStorage</code>, open popups, or show <code>alert</code> and <code>confirm</code> dialogs.</p></details>

<p v-pre>反向代理服务器 <code>/mcp</code> 将浏览器中的请求转发到您的 MCP 服务器，所以 dev UI 的 MCP 客户端保持原产地不变，而不是向另一个端口提出跨原产地请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A reverse proxy on <code>/mcp</code> forwards requests from the browser to your MCP server, so the dev UI's MCP client stays same-origin instead of making cross-origin requests to a different port.</p></details>

## MCP 检查员

<p v-pre>dev UI包括一个检查小组在左侧，可以实时捕捉 MCP 流量。 它显示 JSON-RPC 浏览器和您的服务器之间流传的信息——请求，响应，以及AppBridge <code>postMessage</code> 流量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dev UI includes an inspector panel on the left side that captures MCP traffic in real time. It shows JSON-RPC messages flowing between the browser and your server — requests, responses, and AppBridge <code>postMessage</code> traffic.</p></details>

<p v-pre>每个条目都显示方向，方法，时间，以及一个智能总结。 点击任意条目扩展完整 JSON-RPC 身体。 面板自动滚动到新消息，除非你已经滚动到检查旧消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each entry shows direction, method, timing, and a smart summary. Click any entry to expand the full JSON-RPC body. The panel auto-scrolls to new messages unless you've scrolled up to inspect older ones.</p></details>

<p v-pre>检查官对调试很有用：您可以确切地看到你的工具收到哪些参数，它返回了什么，以及 AppBridge 是如何与渲染器沟通的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The inspector is useful for debugging: you can see exactly what arguments your tool received, what it returned, and how the AppBridge communicated with the renderer.</p></details>

## 选项

`bash`

<pre v-pre><code>fastmcp dev apps server.py:mcp --mcp-port 9000 --dev-port 9090 --no-reload</code></pre>

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>默认值</th><th>描述</th></tr><tr><td>MCP 端口</td><td><code>--mcp-port</code></td><td><code>8000</code></td><td>用于您的 MCP 服务器的端口</td></tr><tr><td>德文端口</td><td><code>--dev-port</code></td><td><code>8080</code></td><td>dev UI 的端口</td></tr><tr><td>自动重新装入</td><td><code>--reload</code> / <code>--no-reload</code></td><td>打开</td><td>监视文件并在更改时重新启动服务器</td></tr><tr><td>东道主</td><td><code>--host</code></td><td><code>127.0.0.1</code></td><td>用于两个本地服务器绑定的接口</td></tr><tr><td>日志小组</td><td><code>--log-panel</code> / <code>--no-log-panel</code></td><td>打开</td><td>在 dev 用户界面中显示或隐藏日志面板</td></tr></tbody></table>

<p v-pre>使用 <code>--host 0.0.0.0</code> ，打开dev UI通过 <code>localhost</code> 或一个IP地址。 要通过主机名来达到它，将主机名传递给 <code>--host</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With <code>--host 0.0.0.0</code>, open the dev UI through <code>localhost</code> or an IP address. To reach it by hostname, pass that hostname to <code>--host</code>.</p></details>

### npm 登记

**引入版本**　4.2.0

<p v-pre>在首跑时，dev服务器从公共npm注册处下载 <code>@modelcontextprotocol/ext-apps</code> 包并缓存。 如果您的网络只允许一个 npm 内镜，设置 <code>npm_config_registry</code> (或 <code>NPM_CONFIG_REGISTRY</code> )到镜像的 URL，相同的变量 npm 读取。 当两个都没有设定，或者值是空的时，dev服务器使用 <code>https://registry.npmjs.org</code> . 镜面必须服务于标准npm tarball布局。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On first run, the dev server downloads the <code>@modelcontextprotocol/ext-apps</code> package from the public npm registry and caches it. If your network only allows an internal npm mirror, set <code>npm_config_registry</code> (or <code>NPM_CONFIG_REGISTRY</code>) to the mirror's URL, the same variable npm reads. When neither is set, or the value is empty, the dev server uses <code>https://registry.npmjs.org</code>. The mirror must serve the standard npm tarball layout.</p></details>

`bash`

<pre v-pre><code>npm_config_registry=https://npm.internal.example.com fastmcp dev apps server.py</code></pre>

<p v-pre>此设置只覆盖 npm 下载。 dev UI也从 <code>esm.sh</code> 加载模块，而该主机是不可配置的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This setting covers only the npm download. The dev UI also loads modules from <code>esm.sh</code>, and that host is not configurable.</p></details>

## 多种工具

<p v-pre>如果您的服务器有多个应用工具，取号会显示一个下拉。 每个工具都获得自己的形式和发射按钮。 工具的 <code>title</code> 在可用时显示，倒回工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server has multiple app tools, the picker shows a dropdown. Each tool gets its own form and launch button. The tool's <code>title</code> is displayed when available, falling back to the tool name.</p></details>

`bash`

<pre v-pre><code># Server with multiple app tools&#10;fastmcp dev apps examples/apps/contacts/contacts_server.py</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
