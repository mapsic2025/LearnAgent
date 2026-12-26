---
title: "自定义 HTML 应用"
editLink: false
prev: false
next: false
outline: 2
---

# 自定义 HTML 应用

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/low-level.mdx) · [中文站对照](https://fastmcp.cn/apps/low-level)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用自己的HTML,CSS，以及JavaScript直接使用 MCP Apps 扩展来构建应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build apps with your own HTML, CSS, and JavaScript using the MCP Apps extension directly.</p></details>

**引入版本**　3.0.0

<p v-pre>本页面中的一切都是在您需要完全控制时使用：您自己的HTML，您的JavaScript框架，一个地图库，一个3D查看器，自定义视频播放。 交互式工具包 MCP Apps 扩展名，所以你永远不用去想它——这个页面是您需要思考时所达到的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Everything on this page is for when you want full control: your own HTML, your own JavaScript framework, a map library, a 3D viewer, custom video playback. Interactive Tools wrap the MCP Apps extension so you never have to think about it — this page is what you reach for when you need to think about it.</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab)

<p v-pre>将合作两件事： <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK作为主机通信，以及 FastMCP 's <code>AppConfig</code> 作为资源和CSP.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You'll be working with two things: the <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK for host communication, and FastMCP's <code>AppConfig</code> for resources and CSP.</p></details>

[@modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)

## 工作原理

<p v-pre>An MCP App有两部分：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An MCP App has two parts:</p></details>

<p v-pre>1. 工作并返回数据的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A tool that does the work and returns data</p></details>

<p v-pre>2. A <code>ui://</code> 包含使数据成为 HTML 的资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. A <code>ui://</code> resource containing the HTML that renders that data</p></details>

<p v-pre>该工具通过 <code>AppConfig</code> 宣布使用哪一种资源。 当主机调用工具时，它也会获取链接的资源，使其在沙盒的iframe中，并通过 <code>postMessage</code> 将工具结果推入应用中。 该应用还可以调用工具回，允许交互工作流程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool declares which resource to use via <code>AppConfig</code>. When the host calls the tool, it also fetches the linked resource, renders it in a sandboxed iframe, and pushes the tool result into the app via <code>postMessage</code>. The app can also call tools back, enabling interactive workflows.</p></details>

`python`

<pre v-pre><code>import json&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.apps import AppConfig, ResourceCSP&#10;&#10;mcp = FastMCP("My App Server")&#10;&#10;# The tool does the work&#10;@mcp.tool(app=AppConfig(resource_uri="ui://my-app/view.html"))&#10;def generate_chart(data: list[float]) -&gt; str:&#10;    return json.dumps({"values": data})&#10;&#10;# The resource provides the UI&#10;@mcp.resource("ui://my-app/view.html")&#10;def chart_view() -&gt; str:&#10;    return "&lt;html&gt;...&lt;/html&gt;"</code></pre>

## AppConfig

<p v-pre><code>AppConfig</code> 控制一个工具或资源如何参与Apps扩展。 从 <code>fastmcp.apps</code> 导入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>AppConfig</code> controls how a tool or resource participates in the Apps extension. Import it from <code>fastmcp.apps</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.apps import AppConfig</code></pre>

<p v-pre>工具上，您通常会设定 <code>resource_uri</code> 以指向UI资源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On tools, you'll typically set <code>resource_uri</code> to point to the UI resource:</p></details>

`python`

<pre v-pre><code>@mcp.tool(app=AppConfig(resource_uri="ui://my-app/view.html"))&#10;def my_tool() -&gt; str:&#10;    return "result"</code></pre>

<p v-pre>您也可以用骆驼Case键通过原始的dict，匹配线条格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also pass a raw dict with camelCase keys, matching the wire format:</p></details>

`python`

<pre v-pre><code>@mcp.tool(app={"resourceUri": "ui://my-app/view.html"})&#10;def my_tool() -&gt; str:&#10;    return "result"</code></pre>

### 工具可见度

<p v-pre><code>visibility</code> 工具出现的地方的字段控制：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>visibility</code> field controls where a tool appears:</p></details>

<p v-pre>- <code>["model"]</code> — LLM可见</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>["model"]</code> — visible to the LLM</p></details>

<p v-pre>- <code>["app"]</code> — 可以从应用程序 UI 内部调用，而不在 LLM 工具列表中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>["app"]</code> — callable from within the app UI, kept out of the LLM's tool list</p></details>

<p v-pre>- <code>["model", "app"]</code> - 两者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>["model", "app"]</code> — both</p></details>

<p v-pre>Omitting <code>visibility</code> 默认为两台观众。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Omitting <code>visibility</code> defaults to both audiences.</p></details>

<p v-pre>当您有工具时，这样做是有用的，这些工具只是作为应用程序交互流的一部分才有意义，而不是作为独立的 LLM 动作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful when you have tools that only make sense as part of the app's interactive flow, not as standalone LLM actions.</p></details>

<p v-pre>App工具可见度不是安全边界。 <code>visibility=["app"]</code> 要求主机从模型的工具列表中省略一个工具;它不授权调用者或防止直接 <code>tools/call</code> 请求。 服务器无法区分一个模型起源请求和同一连接上的应用程序起源请求 MCP . 任何知道工具名称的客户端都可以调用，但需接受服务器的认证和授权检查。 使用这些检查和服务器侧验证来执行敏感操作，而不是依赖可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>App tool visibility is not a security boundary. <code>visibility=["app"]</code> asks the host to omit a tool from the model's tool list; it does not authorize callers or prevent direct <code>tools/call</code> requests. The server cannot distinguish a model-originated request from an app-originated request on the same MCP connection. Any client that knows the tool's name can call it, subject to the server's authentication and authorization checks. Enforce sensitive operations with those checks and server-side validation, rather than relying on visibility.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication) · [授权](/mcp/fastmcp/servers/authorization)

<p v-pre>可见度是声明，在 <code>tools/list</code> 上，主机进行过滤—— MCP Apps 规范定义的划分。 每个工具都通过广告来标注携带其 <code>visibility</code> 元数据，这也是让一个代理或网关转发它：一个中介只能向它能看见的工具的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Visibility is a declaration, and on <code>tools/list</code> the host does the filtering — the division the MCP Apps specification defines. Every tool is advertised carrying its <code>visibility</code> metadata, which is also what lets a proxy or gateway forward it: an intermediary can only route to a tool it can see.</p></details>

<p v-pre>FastMCP 还将声明应用于自己的模型化表面。 工具搜索和代码模式将只应用工具排除在其结果和调用工具代理之外。 这保持了模型的发现与所宣称的观众一致;直接 MCP 的调用仍然使用服务器的认证和授权规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP also applies the declaration to its own model-facing surfaces. Tool search and code mode exclude app-only tools from their results and call-tool proxies. This keeps the model's discovery consistent with the declared audience; direct MCP calls still use the server's authentication and authorization rules.</p></details>

[工具搜索](/mcp/fastmcp/servers/transforms/tool-search)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.apps import AppConfig&#10;&#10;mcp = FastMCP("My App Server")&#10;&#10;@mcp.tool(&#10;    app=AppConfig(&#10;        resource_uri="ui://my-app/view.html",&#10;        visibility=["app"],&#10;    )&#10;)&#10;def refresh_data() -&gt; str:&#10;    """Refresh data for the app UI."""&#10;    return "Latest data"</code></pre>

### appconfig 字段

<table v-pre><tbody><tr><th>字段</th><th>类型</th><th>描述</th></tr><tr><td><code>resource_uri</code></td><td><code>str</code></td><td>UI 资源的 URI。 仅限工具。</td></tr><tr><td><code>visibility</code></td><td><code>list[str]</code></td><td>工具出现的地方： <code>"model"</code> , <code>"app"</code> ，或两者兼有。 仅限工具。</td></tr><tr><td><code>csp</code></td><td><code>ResourceCSP</code></td><td>iframe的内容安全政策。</td></tr><tr><td><code>permissions</code></td><td><code>ResourcePermissions</code></td><td>框架沙盒权限。</td></tr><tr><td><code>domain</code></td><td><code>str</code></td><td>iframe的恒沙箱来源。</td></tr><tr><td><code>prefers_border</code></td><td><code>bool</code></td><td>用户界面是否偏爱可见的边框。</td></tr></tbody></table>

**说明**

<p v-pre>关于资源， <code>resource_uri</code> 和 <code>visibility</code> 绝不能设置——资源*是*UI. 仅用于 <code>csp</code> , <code>permissions</code> 的资源使用 <code>AppConfig</code> ，以及其他显示设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On resources, <code>resource_uri</code> and <code>visibility</code> must not be set — the resource *is* the UI. Use <code>AppConfig</code> on resources only for <code>csp</code>, <code>permissions</code>, and other display settings.</p></details>

## 用户界面资源

<p v-pre>使用 <code>ui://</code> 方案的资源会自动与MIME类型一同服务 <code>text/html;profile=mcp-app</code> . 不需要手动设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources using the <code>ui://</code> scheme are automatically served with the MIME type <code>text/html;profile=mcp-app</code>. No need to set it manually.</p></details>

`python`

<pre v-pre><code>@mcp.resource("ui://my-app/view.html")&#10;def my_view() -&gt; str:&#10;    return "&lt;html&gt;...&lt;/html&gt;"</code></pre>

<p v-pre>HTML可以是任何东西——一个完整的单页应用程序，一个简单的显示，或者一个复杂的交互式工具。 主机将其制成沙箱式的iframe，并建立一个 <code>postMessage</code> 通信通道。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The HTML can be anything — a full single-page app, a simple display, or a complex interactive tool. The host renders it in a sandboxed iframe and establishes a <code>postMessage</code> channel for communication.</p></details>

### 写入应用程序 HTML

<p v-pre>您的HTML应用使用 <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK与主机进行通信。 最简单的方法是从CDN装入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your HTML app communicates with the host using the <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK. The simplest approach is to load it from a CDN:</p></details>

[@modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)

`html`

<pre v-pre><code>&lt;script type="module"&gt;&#10;  import { App } from "https://unpkg.com/@modelcontextprotocol/ext-apps@0.4.0/app-with-deps";&#10;&#10;  const app = new App({ name: "My App", version: "1.0.0" });&#10;&#10;  // Receive tool results pushed by the host&#10;  app.ontoolresult = ({ content }) =&gt; {&#10;    const text = content?.find(c =&gt; c.type === 'text');&#10;    if (text) {&#10;      document.getElementById('output').textContent = text.text;&#10;    }&#10;  };&#10;&#10;  // Connect to the host&#10;  await app.connect();&#10;&lt;/script&gt;</code></pre>

<p v-pre><code>App</code> 对象提供：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>App</code> object provides:</p></details>

<p v-pre>- <code>app.ontoolresult</code> — 接收主机推动的工具结果的回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app.ontoolresult</code> — callback that receives tool results pushed by the host</p></details>

<p v-pre>- <code>app.callServerTool(&#123;name, arguments&#125;)</code> —从应用程序内调用服务器上的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app.callServerTool(&#123;name, arguments&#125;)</code> — call a tool on the server from within the app</p></details>

<p v-pre>- <code>app.onhostcontextchanged</code> —对主机上下文的更改(例如安全区域内设)的回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app.onhostcontextchanged</code> — callback for host context changes (e.g., safe area insets)</p></details>

<p v-pre>- <code>app.getHostContext()</code> —— 获得当前主机上下文</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app.getHostContext()</code> — get current host context</p></details>

<p v-pre>参见完整API参考的全版ex-apps SDK文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the full ext-apps SDK documentation for the complete API reference.</p></details>

[ext-apps SDK documentation](https://github.com/modelcontextprotocol/ext-apps)

**说明**

<p v-pre>如果您的 HTML 载入外部脚本、 样式或让 API 调用，您需要在 CSP 配置中声明这些域。 见下面的安全部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your HTML loads external scripts, styles, or makes API calls, you need to declare those domains in the CSP configuration. See Security below.</p></details>

## 安全

<p v-pre>应用软件在沙盒式iframes中运行，并附带一个逐项拒绝内容安全政策。 默认情况下，只允许内置脚本和样式——没有外部网络访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apps run in sandboxed iframes with a deny-by-default Content Security Policy. By default, only inline scripts and styles are allowed — no external network access.</p></details>

### 内容安全政策

<p v-pre>如果您的应用程序需要加载外部资源( CDN 脚本、 API 调用、 嵌入式 if your app need to load outrecours)，则以 <code>ResourceCSP</code> 声明允许的域：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your app needs to load external resources (CDN scripts, API calls, embedded iframes), declare the allowed domains with <code>ResourceCSP</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.apps import AppConfig, ResourceCSP&#10;&#10;@mcp.resource(&#10;    "ui://my-app/view.html",&#10;    app=AppConfig(&#10;        csp=ResourceCSP(&#10;            resource_domains=["https://unpkg.com", "https://cdn.example.com"],&#10;            connect_domains=["https://api.example.com"],&#10;        )&#10;    ),&#10;)&#10;def my_view() -&gt; str:&#10;    return "&lt;html&gt;...&lt;/html&gt;"</code></pre>

<table v-pre><tbody><tr><th>社区支助项目外地</th><th>控制器</th></tr><tr><td><code>connect_domains</code></td><td><code>fetch</code>, XHR, WebSocket (<code>connect-src</code>)</td></tr><tr><td><code>resource_domains</code></td><td>脚本，图像，样式，字体 ( <code>script-src</code> ，等).</td></tr><tr><td><code>frame_domains</code></td><td>网纹iframes ( <code>frame-src</code> ).</td></tr><tr><td><code>base_uri_domains</code></td><td>文档库 URI ( <code>base-uri</code> )</td></tr></tbody></table>

### 权限

<p v-pre>如果您的应用程序需要相机或剪贴板访问等浏览器能力，请通过 <code>ResourcePermissions</code> 请求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your app needs browser capabilities like camera or clipboard access, request them via <code>ResourcePermissions</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.apps import AppConfig, ResourcePermissions&#10;&#10;@mcp.resource(&#10;    "ui://my-app/view.html",&#10;    app=AppConfig(&#10;        permissions=ResourcePermissions(&#10;            camera={},&#10;            clipboard_write={},&#10;        )&#10;    ),&#10;)&#10;def my_view() -&gt; str:&#10;    return "&lt;html&gt;...&lt;/html&gt;"</code></pre>

<p v-pre>主机可能给予或可能不给予这些许可。 您的应用程序应该使用 JavaScript 特性检测作为倒置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hosts may or may not grant these permissions. Your app should use JavaScript feature detection as a fallback.</p></details>

## 示例：QR 代码服务器

<p v-pre>这个例子创建了一个生成QR代码的工具和一个将它们变成图像的应用。 以官制 MCP Apps 为例。 需要 <code>qrcode[pil]</code> 包头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This example creates a tool that generates QR codes and an app that renders them as images. It's based on the official MCP Apps example. Requires the <code>qrcode[pil]</code> package.</p></details>

[official MCP Apps example](https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/qr-server)

`python expandable`

<pre v-pre><code>import base64&#10;import io&#10;&#10;import qrcode&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.apps import AppConfig, ResourceCSP&#10;from fastmcp.tools import ToolResult&#10;from mcp.types import ImageContent&#10;&#10;mcp = FastMCP("QR Code Server")&#10;&#10;VIEW_URI = "ui://qr-server/view.html"&#10;&#10;&#10;@mcp.tool(app=AppConfig(resource_uri=VIEW_URI))&#10;def generate_qr(text: str = "https://gofastmcp.com") -&gt; ToolResult:&#10;    """Generate a QR code from text."""&#10;    qr = qrcode.QRCode(version=1, box_size=10, border=4)&#10;    qr.add_data(text)&#10;    qr.make(fit=True)&#10;&#10;    img = qr.make_image()&#10;    buffer = io.BytesIO()&#10;    img.save(buffer, format="PNG")&#10;    b64 = base64.b64encode(buffer.getvalue()).decode()&#10;&#10;    return ToolResult(&#10;        content=[ImageContent(type="image", data=b64, mime_type="image/png")]&#10;    )&#10;&#10;&#10;@mcp.resource(&#10;    VIEW_URI,&#10;    app=AppConfig(csp=ResourceCSP(resource_domains=["https://unpkg.com"])),&#10;)&#10;def view() -&gt; str:&#10;    """Interactive QR code viewer."""&#10;    return """\&#10;&lt;!DOCTYPE html&gt;&#10;&lt;html&gt;&#10;&lt;head&gt;&#10;  &lt;meta name="color-scheme" content="light dark"&gt;&#10;  &lt;style&gt;&#10;    body { display: flex; justify-content: center;&#10;           align-items: center; height: 340px; width: 340px;&#10;           margin: 0; background: transparent; }&#10;    img  { width: 300px; height: 300px; border-radius: 8px;&#10;           box-shadow: 0 2px 8px rgba(0,0,0,0.1); }&#10;  &lt;/style&gt;&#10;&lt;/head&gt;&#10;&lt;body&gt;&#10;  &lt;div id="qr"&gt;&lt;/div&gt;&#10;  &lt;script type="module"&gt;&#10;    import { App } from&#10;      "https://unpkg.com/@modelcontextprotocol/ext-apps@0.4.0/app-with-deps";&#10;&#10;    const app = new App({ name: "QR View", version: "1.0.0" });&#10;&#10;    app.ontoolresult = ({ content }) =&gt; {&#10;      const img = content?.find(c =&gt; c.type === 'image');&#10;      if (img) {&#10;        const el = document.createElement('img');&#10;        el.src = `data:${img.mimeType};base64,${img.data}`;&#10;        el.alt = "QR Code";&#10;        document.getElementById('qr').replaceChildren(el);&#10;      }&#10;    };&#10;&#10;    await app.connect();&#10;  &lt;/script&gt;&#10;&lt;/body&gt;&#10;&lt;/html&gt;"""</code></pre>

<p v-pre>该工具生成QR代码作为基数64 PNG. 资源从unpkg(在CSP中宣布)加载 MCP Apps JS SDK，听取工具结果，并制作图像。 主机把它们一起电线——当LLM调用 <code>generate_qr</code> 时，QR代码出现在对话内部的交互式框架中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool generates a QR code as a base64 PNG. The resource loads the MCP Apps JS SDK from unpkg (declared in the CSP), listens for tool results, and renders the image. The host wires them together — when the LLM calls <code>generate_qr</code>, the QR code appears in an interactive frame inside the conversation.</p></details>

## 检查客户端支持

<p v-pre>并非所有主机都支持Apps扩展名。 您可以使用工具的背景在运行时检查：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Not all hosts support the Apps extension. You can check at runtime using the tool's context:</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

`python`

<pre v-pre><code>from fastmcp import Context&#10;from fastmcp.apps import AppConfig, UI_EXTENSION_ID&#10;&#10;@mcp.tool(app=AppConfig(resource_uri="ui://my-app/view.html"))&#10;async def my_tool(ctx: Context) -&gt; str:&#10;    if ctx.client_supports_extension(UI_EXTENSION_ID):&#10;        # Return data optimized for UI rendering&#10;        return rich_response()&#10;    else:&#10;        # Fall back to plain text&#10;        return plain_text_response()</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
