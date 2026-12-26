import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"自定义 HTML 应用","description":"","frontmatter":{"title":"自定义 HTML 应用","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/apps/low-level.md","filePath":"mcp/fastmcp/apps/low-level.md"}'),p={name:"mcp/fastmcp/apps/low-level.md"};function r(c,e,n,i,d,l){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="自定义-html-应用" tabindex="-1">自定义 HTML 应用 <a class="header-anchor" href="#自定义-html-应用" aria-label="Permalink to &quot;自定义 HTML 应用&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/low-level.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/apps/low-level" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>使用自己的HTML,CSS，以及JavaScript直接使用 MCP Apps 扩展来构建应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>Build apps with your own HTML, CSS, and JavaScript using the MCP Apps extension directly.</p></details><p><strong>引入版本</strong>　3.0.0</p><p>本页面中的一切都是在您需要完全控制时使用：您自己的HTML，您的JavaScript框架，一个地图库，一个3D查看器，自定义视频播放。 交互式工具包 MCP Apps 扩展名，所以你永远不用去想它——这个页面是您需要思考时所达到的。</p><details class="mcp-en"><summary>英文对照</summary><p>Everything on this page is for when you want full control: your own HTML, your own JavaScript framework, a map library, a 3D viewer, custom video playback. Interactive Tools wrap the MCP Apps extension so you never have to think about it — this page is what you reach for when you need to think about it.</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/prefab.html">交互式工具</a></p><p>将合作两件事： <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK作为主机通信，以及 FastMCP &#39;s <code>AppConfig</code> 作为资源和CSP.</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll be working with two things: the <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK for host communication, and FastMCP&#39;s <code>AppConfig</code> for resources and CSP.</p></details><p><a href="https://github.com/modelcontextprotocol/ext-apps" target="_blank" rel="noreferrer">@modelcontextprotocol/ext-apps</a></p><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>An MCP App有两部分：</p><details class="mcp-en"><summary>英文对照</summary><p>An MCP App has two parts:</p></details><p>1. 工作并返回数据的工具</p><details class="mcp-en"><summary>英文对照</summary><p>1. A tool that does the work and returns data</p></details><p>2. A <code>ui://</code> 包含使数据成为 HTML 的资源</p><details class="mcp-en"><summary>英文对照</summary><p>2. A <code>ui://</code> resource containing the HTML that renders that data</p></details><p>该工具通过 <code>AppConfig</code> 宣布使用哪一种资源。 当主机调用工具时，它也会获取链接的资源，使其在沙盒的iframe中，并通过 <code>postMessage</code> 将工具结果推入应用中。 该应用还可以调用工具回，允许交互工作流程。</p><details class="mcp-en"><summary>英文对照</summary><p>The tool declares which resource to use via <code>AppConfig</code>. When the host calls the tool, it also fetches the linked resource, renders it in a sandboxed iframe, and pushes the tool result into the app via <code>postMessage</code>. The app can also call tools back, enabling interactive workflows.</p></details><p><code>python</code></p><pre><code>import json

from fastmcp import FastMCP
from fastmcp.apps import AppConfig, ResourceCSP

mcp = FastMCP(&quot;My App Server&quot;)

# The tool does the work
@mcp.tool(app=AppConfig(resource_uri=&quot;ui://my-app/view.html&quot;))
def generate_chart(data: list[float]) -&gt; str:
    return json.dumps({&quot;values&quot;: data})

# The resource provides the UI
@mcp.resource(&quot;ui://my-app/view.html&quot;)
def chart_view() -&gt; str:
    return &quot;&lt;html&gt;...&lt;/html&gt;&quot;</code></pre><h2 id="appconfig" tabindex="-1">AppConfig <a class="header-anchor" href="#appconfig" aria-label="Permalink to &quot;AppConfig&quot;">​</a></h2><p><code>AppConfig</code> 控制一个工具或资源如何参与Apps扩展。 从 <code>fastmcp.apps</code> 导入：</p><details class="mcp-en"><summary>英文对照</summary><p><code>AppConfig</code> controls how a tool or resource participates in the Apps extension. Import it from <code>fastmcp.apps</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.apps import AppConfig</code></pre><p>工具上，您通常会设定 <code>resource_uri</code> 以指向UI资源：</p><details class="mcp-en"><summary>英文对照</summary><p>On tools, you&#39;ll typically set <code>resource_uri</code> to point to the UI resource:</p></details><p><code>python</code></p><pre><code>@mcp.tool(app=AppConfig(resource_uri=&quot;ui://my-app/view.html&quot;))
def my_tool() -&gt; str:
    return &quot;result&quot;</code></pre><p>您也可以用骆驼Case键通过原始的dict，匹配线条格式：</p><details class="mcp-en"><summary>英文对照</summary><p>You can also pass a raw dict with camelCase keys, matching the wire format:</p></details><p><code>python</code></p><pre><code>@mcp.tool(app={&quot;resourceUri&quot;: &quot;ui://my-app/view.html&quot;})
def my_tool() -&gt; str:
    return &quot;result&quot;</code></pre><h3 id="工具可见度" tabindex="-1">工具可见度 <a class="header-anchor" href="#工具可见度" aria-label="Permalink to &quot;工具可见度&quot;">​</a></h3><p><code>visibility</code> 工具出现的地方的字段控制：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>visibility</code> field controls where a tool appears:</p></details><p>- <code>[&quot;model&quot;]</code> — LLM可见</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>[&quot;model&quot;]</code> — visible to the LLM</p></details><p>- <code>[&quot;app&quot;]</code> — 可以从应用程序 UI 内部调用，而不在 LLM 工具列表中</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>[&quot;app&quot;]</code> — callable from within the app UI, kept out of the LLM&#39;s tool list</p></details><p>- <code>[&quot;model&quot;, &quot;app&quot;]</code> - 两者</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>[&quot;model&quot;, &quot;app&quot;]</code> — both</p></details><p>Omitting <code>visibility</code> 默认为两台观众。</p><details class="mcp-en"><summary>英文对照</summary><p>Omitting <code>visibility</code> defaults to both audiences.</p></details><p>当您有工具时，这样做是有用的，这些工具只是作为应用程序交互流的一部分才有意义，而不是作为独立的 LLM 动作。</p><details class="mcp-en"><summary>英文对照</summary><p>This is useful when you have tools that only make sense as part of the app&#39;s interactive flow, not as standalone LLM actions.</p></details><p>App工具可见度不是安全边界。 <code>visibility=[&quot;app&quot;]</code> 要求主机从模型的工具列表中省略一个工具;它不授权调用者或防止直接 <code>tools/call</code> 请求。 服务器无法区分一个模型起源请求和同一连接上的应用程序起源请求 MCP . 任何知道工具名称的客户端都可以调用，但需接受服务器的认证和授权检查。 使用这些检查和服务器侧验证来执行敏感操作，而不是依赖可见度。</p><details class="mcp-en"><summary>英文对照</summary><p>App tool visibility is not a security boundary. <code>visibility=[&quot;app&quot;]</code> asks the host to omit a tool from the model&#39;s tool list; it does not authorize callers or prevent direct <code>tools/call</code> requests. The server cannot distinguish a model-originated request from an app-originated request on the same MCP connection. Any client that knows the tool&#39;s name can call it, subject to the server&#39;s authentication and authorization checks. Enforce sensitive operations with those checks and server-side validation, rather than relying on visibility.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/authentication.html">身份认证</a> · <a href="/LearnAgent/mcp/fastmcp/servers/authorization.html">授权</a></p><p>可见度是声明，在 <code>tools/list</code> 上，主机进行过滤—— MCP Apps 规范定义的划分。 每个工具都通过广告来标注携带其 <code>visibility</code> 元数据，这也是让一个代理或网关转发它：一个中介只能向它能看见的工具的路径。</p><details class="mcp-en"><summary>英文对照</summary><p>Visibility is a declaration, and on <code>tools/list</code> the host does the filtering — the division the MCP Apps specification defines. Every tool is advertised carrying its <code>visibility</code> metadata, which is also what lets a proxy or gateway forward it: an intermediary can only route to a tool it can see.</p></details><p>FastMCP 还将声明应用于自己的模型化表面。 工具搜索和代码模式将只应用工具排除在其结果和调用工具代理之外。 这保持了模型的发现与所宣称的观众一致;直接 MCP 的调用仍然使用服务器的认证和授权规则。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP also applies the declaration to its own model-facing surfaces. Tool search and code mode exclude app-only tools from their results and call-tool proxies. This keeps the model&#39;s discovery consistent with the declared audience; direct MCP calls still use the server&#39;s authentication and authorization rules.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/tool-search.html">工具搜索</a></p><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.apps import AppConfig

mcp = FastMCP(&quot;My App Server&quot;)

@mcp.tool(
    app=AppConfig(
        resource_uri=&quot;ui://my-app/view.html&quot;,
        visibility=[&quot;app&quot;],
    )
)
def refresh_data() -&gt; str:
    &quot;&quot;&quot;Refresh data for the app UI.&quot;&quot;&quot;
    return &quot;Latest data&quot;</code></pre><h3 id="appconfig-字段" tabindex="-1">appconfig 字段 <a class="header-anchor" href="#appconfig-字段" aria-label="Permalink to &quot;appconfig 字段&quot;">​</a></h3><table><tbody><tr><th>字段</th><th>类型</th><th>描述</th></tr><tr><td><code>resource_uri</code></td><td><code>str</code></td><td>UI 资源的 URI。 仅限工具。</td></tr><tr><td><code>visibility</code></td><td><code>list[str]</code></td><td>工具出现的地方： <code>&quot;model&quot;</code> , <code>&quot;app&quot;</code> ，或两者兼有。 仅限工具。</td></tr><tr><td><code>csp</code></td><td><code>ResourceCSP</code></td><td>iframe的内容安全政策。</td></tr><tr><td><code>permissions</code></td><td><code>ResourcePermissions</code></td><td>框架沙盒权限。</td></tr><tr><td><code>domain</code></td><td><code>str</code></td><td>iframe的恒沙箱来源。</td></tr><tr><td><code>prefers_border</code></td><td><code>bool</code></td><td>用户界面是否偏爱可见的边框。</td></tr></tbody></table><p><strong>说明</strong></p><p>关于资源， <code>resource_uri</code> 和 <code>visibility</code> 绝不能设置——资源*是*UI. 仅用于 <code>csp</code> , <code>permissions</code> 的资源使用 <code>AppConfig</code> ，以及其他显示设置。</p><details class="mcp-en"><summary>英文对照</summary><p>On resources, <code>resource_uri</code> and <code>visibility</code> must not be set — the resource *is* the UI. Use <code>AppConfig</code> on resources only for <code>csp</code>, <code>permissions</code>, and other display settings.</p></details><h2 id="用户界面资源" tabindex="-1">用户界面资源 <a class="header-anchor" href="#用户界面资源" aria-label="Permalink to &quot;用户界面资源&quot;">​</a></h2><p>使用 <code>ui://</code> 方案的资源会自动与MIME类型一同服务 <code>text/html;profile=mcp-app</code> . 不需要手动设置。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources using the <code>ui://</code> scheme are automatically served with the MIME type <code>text/html;profile=mcp-app</code>. No need to set it manually.</p></details><p><code>python</code></p><pre><code>@mcp.resource(&quot;ui://my-app/view.html&quot;)
def my_view() -&gt; str:
    return &quot;&lt;html&gt;...&lt;/html&gt;&quot;</code></pre><p>HTML可以是任何东西——一个完整的单页应用程序，一个简单的显示，或者一个复杂的交互式工具。 主机将其制成沙箱式的iframe，并建立一个 <code>postMessage</code> 通信通道。</p><details class="mcp-en"><summary>英文对照</summary><p>The HTML can be anything — a full single-page app, a simple display, or a complex interactive tool. The host renders it in a sandboxed iframe and establishes a <code>postMessage</code> channel for communication.</p></details><h3 id="写入应用程序-html" tabindex="-1">写入应用程序 HTML <a class="header-anchor" href="#写入应用程序-html" aria-label="Permalink to &quot;写入应用程序 HTML&quot;">​</a></h3><p>您的HTML应用使用 <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK与主机进行通信。 最简单的方法是从CDN装入：</p><details class="mcp-en"><summary>英文对照</summary><p>Your HTML app communicates with the host using the <code>@modelcontextprotocol/ext-apps</code> JavaScript SDK. The simplest approach is to load it from a CDN:</p></details><p><a href="https://github.com/modelcontextprotocol/ext-apps" target="_blank" rel="noreferrer">@modelcontextprotocol/ext-apps</a></p><p><code>html</code></p><pre><code>&lt;script type=&quot;module&quot;&gt;
  import { App } from &quot;https://unpkg.com/@modelcontextprotocol/ext-apps@0.4.0/app-with-deps&quot;;

  const app = new App({ name: &quot;My App&quot;, version: &quot;1.0.0&quot; });

  // Receive tool results pushed by the host
  app.ontoolresult = ({ content }) =&gt; {
    const text = content?.find(c =&gt; c.type === &#39;text&#39;);
    if (text) {
      document.getElementById(&#39;output&#39;).textContent = text.text;
    }
  };

  // Connect to the host
  await app.connect();
&lt;/script&gt;</code></pre><p><code>App</code> 对象提供：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>App</code> object provides:</p></details><p>- <code>app.ontoolresult</code> — 接收主机推动的工具结果的回调</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>app.ontoolresult</code> — callback that receives tool results pushed by the host</p></details><p>- <code>app.callServerTool({name, arguments})</code> —从应用程序内调用服务器上的工具</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>app.callServerTool({name, arguments})</code> — call a tool on the server from within the app</p></details><p>- <code>app.onhostcontextchanged</code> —对主机上下文的更改(例如安全区域内设)的回调</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>app.onhostcontextchanged</code> — callback for host context changes (e.g., safe area insets)</p></details><p>- <code>app.getHostContext()</code> —— 获得当前主机上下文</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>app.getHostContext()</code> — get current host context</p></details><p>参见完整API参考的全版ex-apps SDK文档。</p><details class="mcp-en"><summary>英文对照</summary><p>See the full ext-apps SDK documentation for the complete API reference.</p></details><p><a href="https://github.com/modelcontextprotocol/ext-apps" target="_blank" rel="noreferrer">ext-apps SDK documentation</a></p><p><strong>说明</strong></p><p>如果您的 HTML 载入外部脚本、 样式或让 API 调用，您需要在 CSP 配置中声明这些域。 见下面的安全部分。</p><details class="mcp-en"><summary>英文对照</summary><p>If your HTML loads external scripts, styles, or makes API calls, you need to declare those domains in the CSP configuration. See Security below.</p></details><h2 id="安全" tabindex="-1">安全 <a class="header-anchor" href="#安全" aria-label="Permalink to &quot;安全&quot;">​</a></h2><p>应用软件在沙盒式iframes中运行，并附带一个逐项拒绝内容安全政策。 默认情况下，只允许内置脚本和样式——没有外部网络访问。</p><details class="mcp-en"><summary>英文对照</summary><p>Apps run in sandboxed iframes with a deny-by-default Content Security Policy. By default, only inline scripts and styles are allowed — no external network access.</p></details><h3 id="内容安全政策" tabindex="-1">内容安全政策 <a class="header-anchor" href="#内容安全政策" aria-label="Permalink to &quot;内容安全政策&quot;">​</a></h3><p>如果您的应用程序需要加载外部资源( CDN 脚本、 API 调用、 嵌入式 if your app need to load outrecours)，则以 <code>ResourceCSP</code> 声明允许的域：</p><details class="mcp-en"><summary>英文对照</summary><p>If your app needs to load external resources (CDN scripts, API calls, embedded iframes), declare the allowed domains with <code>ResourceCSP</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.apps import AppConfig, ResourceCSP

@mcp.resource(
    &quot;ui://my-app/view.html&quot;,
    app=AppConfig(
        csp=ResourceCSP(
            resource_domains=[&quot;https://unpkg.com&quot;, &quot;https://cdn.example.com&quot;],
            connect_domains=[&quot;https://api.example.com&quot;],
        )
    ),
)
def my_view() -&gt; str:
    return &quot;&lt;html&gt;...&lt;/html&gt;&quot;</code></pre><table><tbody><tr><th>社区支助项目外地</th><th>控制器</th></tr><tr><td><code>connect_domains</code></td><td><code>fetch</code>, XHR, WebSocket (<code>connect-src</code>)</td></tr><tr><td><code>resource_domains</code></td><td>脚本，图像，样式，字体 ( <code>script-src</code> ，等).</td></tr><tr><td><code>frame_domains</code></td><td>网纹iframes ( <code>frame-src</code> ).</td></tr><tr><td><code>base_uri_domains</code></td><td>文档库 URI ( <code>base-uri</code> )</td></tr></tbody></table><h3 id="权限" tabindex="-1">权限 <a class="header-anchor" href="#权限" aria-label="Permalink to &quot;权限&quot;">​</a></h3><p>如果您的应用程序需要相机或剪贴板访问等浏览器能力，请通过 <code>ResourcePermissions</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>If your app needs browser capabilities like camera or clipboard access, request them via <code>ResourcePermissions</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.apps import AppConfig, ResourcePermissions

@mcp.resource(
    &quot;ui://my-app/view.html&quot;,
    app=AppConfig(
        permissions=ResourcePermissions(
            camera={},
            clipboard_write={},
        )
    ),
)
def my_view() -&gt; str:
    return &quot;&lt;html&gt;...&lt;/html&gt;&quot;</code></pre><p>主机可能给予或可能不给予这些许可。 您的应用程序应该使用 JavaScript 特性检测作为倒置。</p><details class="mcp-en"><summary>英文对照</summary><p>Hosts may or may not grant these permissions. Your app should use JavaScript feature detection as a fallback.</p></details><h2 id="示例-qr-代码服务器" tabindex="-1">示例：QR 代码服务器 <a class="header-anchor" href="#示例-qr-代码服务器" aria-label="Permalink to &quot;示例：QR 代码服务器&quot;">​</a></h2><p>这个例子创建了一个生成QR代码的工具和一个将它们变成图像的应用。 以官制 MCP Apps 为例。 需要 <code>qrcode[pil]</code> 包头。</p><details class="mcp-en"><summary>英文对照</summary><p>This example creates a tool that generates QR codes and an app that renders them as images. It&#39;s based on the official MCP Apps example. Requires the <code>qrcode[pil]</code> package.</p></details><p><a href="https://github.com/modelcontextprotocol/ext-apps/tree/main/examples/qr-server" target="_blank" rel="noreferrer">official MCP Apps example</a></p><p><code>python expandable</code></p><pre><code>import base64
import io

import qrcode

from fastmcp import FastMCP
from fastmcp.apps import AppConfig, ResourceCSP
from fastmcp.tools import ToolResult
from mcp.types import ImageContent

mcp = FastMCP(&quot;QR Code Server&quot;)

VIEW_URI = &quot;ui://qr-server/view.html&quot;


@mcp.tool(app=AppConfig(resource_uri=VIEW_URI))
def generate_qr(text: str = &quot;https://gofastmcp.com&quot;) -&gt; ToolResult:
    &quot;&quot;&quot;Generate a QR code from text.&quot;&quot;&quot;
    qr = qrcode.QRCode(version=1, box_size=10, border=4)
    qr.add_data(text)
    qr.make(fit=True)

    img = qr.make_image()
    buffer = io.BytesIO()
    img.save(buffer, format=&quot;PNG&quot;)
    b64 = base64.b64encode(buffer.getvalue()).decode()

    return ToolResult(
        content=[ImageContent(type=&quot;image&quot;, data=b64, mime_type=&quot;image/png&quot;)]
    )


@mcp.resource(
    VIEW_URI,
    app=AppConfig(csp=ResourceCSP(resource_domains=[&quot;https://unpkg.com&quot;])),
)
def view() -&gt; str:
    &quot;&quot;&quot;Interactive QR code viewer.&quot;&quot;&quot;
    return &quot;&quot;&quot;\\
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta name=&quot;color-scheme&quot; content=&quot;light dark&quot;&gt;
  &lt;style&gt;
    body { display: flex; justify-content: center;
           align-items: center; height: 340px; width: 340px;
           margin: 0; background: transparent; }
    img  { width: 300px; height: 300px; border-radius: 8px;
           box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
  &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div id=&quot;qr&quot;&gt;&lt;/div&gt;
  &lt;script type=&quot;module&quot;&gt;
    import { App } from
      &quot;https://unpkg.com/@modelcontextprotocol/ext-apps@0.4.0/app-with-deps&quot;;

    const app = new App({ name: &quot;QR View&quot;, version: &quot;1.0.0&quot; });

    app.ontoolresult = ({ content }) =&gt; {
      const img = content?.find(c =&gt; c.type === &#39;image&#39;);
      if (img) {
        const el = document.createElement(&#39;img&#39;);
        el.src = \`data:\${img.mimeType};base64,\${img.data}\`;
        el.alt = &quot;QR Code&quot;;
        document.getElementById(&#39;qr&#39;).replaceChildren(el);
      }
    };

    await app.connect();
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;&quot;&quot;&quot;</code></pre><p>该工具生成QR代码作为基数64 PNG. 资源从unpkg(在CSP中宣布)加载 MCP Apps JS SDK，听取工具结果，并制作图像。 主机把它们一起电线——当LLM调用 <code>generate_qr</code> 时，QR代码出现在对话内部的交互式框架中。</p><details class="mcp-en"><summary>英文对照</summary><p>The tool generates a QR code as a base64 PNG. The resource loads the MCP Apps JS SDK from unpkg (declared in the CSP), listens for tool results, and renders the image. The host wires them together — when the LLM calls <code>generate_qr</code>, the QR code appears in an interactive frame inside the conversation.</p></details><h2 id="检查客户端支持" tabindex="-1">检查客户端支持 <a class="header-anchor" href="#检查客户端支持" aria-label="Permalink to &quot;检查客户端支持&quot;">​</a></h2><p>并非所有主机都支持Apps扩展名。 您可以使用工具的背景在运行时检查：</p><details class="mcp-en"><summary>英文对照</summary><p>Not all hosts support the Apps extension. You can check at runtime using the tool&#39;s context:</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><p><code>python</code></p><pre><code>from fastmcp import Context
from fastmcp.apps import AppConfig, UI_EXTENSION_ID

@mcp.tool(app=AppConfig(resource_uri=&quot;ui://my-app/view.html&quot;))
async def my_tool(ctx: Context) -&gt; str:
    if ctx.client_supports_extension(UI_EXTENSION_ID):
        # Return data optimized for UI rendering
        return rich_response()
    else:
        # Fall back to plain text
        return plain_text_response()</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,125)])])}const h=t(p,[["render",r]]);export{u as __pageData,h as default};
