import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"客户端传输方式","description":"","frontmatter":{"title":"客户端传输方式","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/transports.md","filePath":"mcp/fastmcp/clients/transports.md"}'),n={name:"mcp/fastmcp/clients/transports.md"};function r(c,e,i,p,d,l){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="客户端传输方式" tabindex="-1">客户端传输方式 <a class="header-anchor" href="#客户端传输方式" aria-label="Permalink to &quot;客户端传输方式&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/transports.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/transports" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>配置客户端与 MCP 服务器的连接和通信方式。</p><details class="mcp-en"><summary>英文对照</summary><p>Configure how clients connect to and communicate with MCP servers.</p></details><p><strong>引入版本</strong>　2.0.0</p><p>运算处理您的客户端和 MCP 服务器之间的基础连接。 虽然客户端可以根据您传递给它的东西自动选择一个传输，但即时传输明确赋予您对配置的充分控制。</p><details class="mcp-en"><summary>英文对照</summary><p>Transports handle the underlying connection between your client and MCP servers. While the client can automatically select a transport based on what you pass to it, instantiating transports explicitly gives you full control over configuration.</p></details><h2 id="stio-传输" tabindex="-1">STIO 传输 <a class="header-anchor" href="#stio-传输" aria-label="Permalink to &quot;STIO 传输&quot;">​</a></h2><p>STIO通过子进程管道与 MCP 服务器进行通信。 在使用STIO时，您的客户端会发射和管理服务器进程，控制其生命周期和环境。</p><details class="mcp-en"><summary>英文对照</summary><p>STDIO transport communicates with MCP servers through subprocess pipes. When using STDIO, your client launches and manages the server process, controlling its lifecycle and environment.</p></details><p><strong>警告</strong></p><p>STIO服务器只继承一个小的环境变量允许列表——仅够定位一个解释器和家目录。 包括API密钥和其他证书在内的壳中其他任何内容，除非明确通过 <code>env</code> ，否则不会到达服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>STDIO servers inherit only a small allowlist of environment variables — just enough to locate an interpreter and a home directory. Anything else in your shell, including API keys and other credentials, does not reach the server unless you pass it through <code>env</code> explicitly.</p></details><p>许可列表是针对平台的。 在POSIX系统中，它是 <code>HOME</code> , <code>LOGNAME</code> , <code>PATH</code> , <code>SHELL</code> , <code>TERM</code> , <code>USER</code> ;在Windows上是 <code>APPDATA</code> , <code>HOMEDRIVE</code> , <code>HOMEPATH</code> , <code>LOCALAPPDATA</code> , <code>PATH</code> , <code>PATHEXT</code> , <code>PROCESSOR_ARCHITECTURE</code> , <code>SYSTEMDRIVE</code> , <code>SYSTEMROOT</code> , <code>TEMP</code> , <code>USERNAME</code> , <code>USERPROFILE</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The allowlist is platform-specific. On POSIX systems it is <code>HOME</code>, <code>LOGNAME</code>, <code>PATH</code>, <code>SHELL</code>, <code>TERM</code>, and <code>USER</code>; on Windows it is <code>APPDATA</code>, <code>HOMEDRIVE</code>, <code>HOMEPATH</code>, <code>LOCALAPPDATA</code>, <code>PATH</code>, <code>PATHEXT</code>, <code>PROCESSOR_ARCHITECTURE</code>, <code>SYSTEMDRIVE</code>, <code>SYSTEMROOT</code>, <code>TEMP</code>, <code>USERNAME</code>, and <code>USERPROFILE</code>.</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.transports import StdioTransport

transport = StdioTransport(
    command=&quot;python&quot;,
    args=[&quot;my_server.py&quot;, &quot;--verbose&quot;],
    env={&quot;API_KEY&quot;: &quot;secret&quot;, &quot;LOG_LEVEL&quot;: &quot;DEBUG&quot;},
    cwd=&quot;/path/to/server&quot;
)
client = Client(transport)</code></pre><p>为了方便，客户端可以从文件路径推断STDIO的传输，尽管这限制了配置选项。 传递 a <code>Path</code> :从一个赤裸的*字符串中推断出一个子进程，像 <code>Client(&quot;my_server.py&quot;)</code> 被贬低，从4.0开始——它警告，在 FastMCP 5中，一个字符串将只会意味着一个URL:</p><details class="mcp-en"><summary>英文对照</summary><p>For convenience, the client can infer STDIO transport from file paths, though this limits configuration options. Pass a <code>Path</code>: inferring a subprocess from a bare *string* like <code>Client(&quot;my_server.py&quot;)</code> is deprecated as of 4.0 — it warns, and in FastMCP 5 a string will only ever mean a URL:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import Client

client = Client(Path(&quot;my_server.py&quot;))  # Limited - no configuration options</code></pre><p><strong>警告</strong></p><p>传输推论将其输入视为可信赖的配置。 一个命名现有 <code>.py</code> 或 <code>.js</code> 文件的字符串会以子进程开始该文件，一个配置词典可以运行任何带有任何参数的命令。 接受用户服务器位置的应用程序应当在自己的边界验证，并明确构建传输，例如 <code>StreamableHttpTransport(url=...)</code> 为URL，而不是将原始值传递给 <code>Client</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Transport inference treats its input as trusted configuration. A string naming an existing <code>.py</code> or <code>.js</code> file starts that file as a subprocess, and a configuration dictionary can run any command with any arguments. An application that accepts server locations from users should validate them at its own boundary and construct the transport explicitly, for example <code>StreamableHttpTransport(url=...)</code> for a URL, rather than passing the raw value to <code>Client</code>.</p></details><h3 id="环境变量" tabindex="-1">环境变量 <a class="header-anchor" href="#环境变量" aria-label="Permalink to &quot;环境变量&quot;">​</a></h3><p>通过 <code>env</code> 的值被合并在继承的允许列表之上，因此您添加配置而不是替换基环境。 服务器需要的超出许可列表的列表必须明确列出。</p><details class="mcp-en"><summary>英文对照</summary><p>Values you pass through <code>env</code> are merged on top of the inherited allowlist, so you add configuration rather than replacing the base environment. Anything your server needs beyond the allowlist has to be listed explicitly.</p></details><p>选择性转发仅通过您服务器需要的变量：</p><details class="mcp-en"><summary>英文对照</summary><p>Selective forwarding passes only the variables your server needs:</p></details><p><code>python</code></p><pre><code>import os

from fastmcp import Client
from fastmcp.client.transports import StdioTransport

required_vars = [&quot;API_KEY&quot;, &quot;DATABASE_URL&quot;, &quot;REDIS_HOST&quot;]
env = {var: os.environ[var] for var in required_vars if var in os.environ}

transport = StdioTransport(command=&quot;python&quot;, args=[&quot;server.py&quot;], env=env)
client = Client(transport)</code></pre><p>从。env文件装入时，使配置与代码区分开来：</p><details class="mcp-en"><summary>英文对照</summary><p>Loading from .env files keeps configuration separate from code:</p></details><p><code>python</code></p><pre><code>from dotenv import dotenv_values
from fastmcp import Client
from fastmcp.client.transports import StdioTransport

env = {
    key: value
    for key, value in dotenv_values(&quot;.env&quot;).items()
    if value is not None
}
transport = StdioTransport(command=&quot;python&quot;, args=[&quot;server.py&quot;], env=env)
client = Client(transport)</code></pre><h3 id="持续会话" tabindex="-1">持续会话 <a class="header-anchor" href="#持续会话" aria-label="Permalink to &quot;持续会话&quot;">​</a></h3><p>STIO传输默认在多个客户端上下保持会话( <code>keep_alive=True</code> ). 此复用相同的子进程进行多个连接，提高了性能。</p><details class="mcp-en"><summary>英文对照</summary><p>STDIO transports maintain sessions across multiple client contexts by default (<code>keep_alive=True</code>). This reuses the same subprocess for multiple connections, improving performance.</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.transports import StdioTransport

transport = StdioTransport(command=&quot;python&quot;, args=[&quot;server.py&quot;])
client = Client(transport)

async def efficient_multiple_operations():
    async with client:
        await client.list_tools()

    async with client:  # Reuses the same subprocess
        await client.call_tool(&quot;process_data&quot;, {&quot;file&quot;: &quot;data.csv&quot;})</code></pre><p>当传输选项和请求超时匹配时，会话会重新使用。 连接到不同的 <code>Client(timeout=...)</code> 重新启动一个闲置的子进程。 如果另一个客户端仍然连接，则新客户端共享其会话和该会话的超时， FastMCP 登录一个警告;当同时客户端需要不同的默认时使用单独的传输。 逐个调用 <code>timeout</code> 的超音速不会重新启动会话。</p><details class="mcp-en"><summary>英文对照</summary><p>A kept-alive session is reused when the transport options and request timeout match. Connecting with a different <code>Client(timeout=...)</code> restarts an idle subprocess. If another client is still connected, the new client shares its session and that session&#39;s timeout, and FastMCP logs a warning; use separate transports when concurrent clients need different defaults. Per-call <code>timeout</code> overrides do not restart the session.</p></details><p>要启动每个连接的新子进程，禁用会话持续：</p><details class="mcp-en"><summary>英文对照</summary><p>To start a fresh subprocess for each connection, disable session persistence:</p></details><p><code>python</code></p><pre><code>transport = StdioTransport(command=&quot;python&quot;, args=[&quot;server.py&quot;], keep_alive=False)</code></pre><p>连接到传输的客户同时分享其子进程，当最后的连接中断时，该子进程停止。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients connected to the transport at the same time share its subprocess, which stops when the last of them disconnects.</p></details><p>一个持续会话属于创建它的事件循环，因此从另一个循环中以透明的方式开始一个新的子进程。 共享循环之间的一个传输仍然有效，但只在一个循环内重复使用子进程——如果两个循环试图在同一传输上举行重叠的会话，则会提高，这需要每个循环一个传输。 旧子进程在启动它的环上关闭，因此该环仍然必须运行或已经关闭：如果它被停止但仍开放(如在 <code>loop.run_until_complete(...)</code> 之后)，从另一个环上重复使用会提高，直到您关闭客户端在原环上。</p><details class="mcp-en"><summary>英文对照</summary><p>A persisted session belongs to the event loop that created it, so reuse from a different loop transparently starts a fresh subprocess instead. Sharing one transport between loops still works, but only reuses the subprocess within a single loop — and it raises if two loops try to hold overlapping sessions on the same transport, which needs one transport per loop. The old subprocess is shut down on the loop that started it, so that loop must still be running or already closed: if it is stopped but still open (as after <code>loop.run_until_complete(...)</code>), reuse from another loop raises until you close the client on the original loop.</p></details><p>当客户端从脚本路径推断出一个 stdio 传输时，没有传输配置，所以通过 <code>keep_alive</code> 到 <code>Client</code> 代替。 它为传输设定了选项，压倒传输所产生的任何价值：</p><details class="mcp-en"><summary>英文对照</summary><p>When the client infers a stdio transport from a script path, there is no transport to configure, so pass <code>keep_alive</code> to the <code>Client</code> instead. It sets the option on the transport, overriding any value the transport was created with:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import Client

client = Client(Path(&quot;server.py&quot;), keep_alive=False)</code></pre><p>只有 stdio 传输保持子进程的生命力，所以通过 <code>keep_alive</code> 与HTTP,SSE，内模，或 MCP 配置传输提升一个 <code>ValueError</code> . 在 MCP 配置中，在每个 stdio 服务器条目上设置 <code>keep_alive</code> ，代替。</p><details class="mcp-en"><summary>英文对照</summary><p>Only stdio transports keep a subprocess alive, so passing <code>keep_alive</code> with an HTTP, SSE, in-memory, or MCP config transport raises a <code>ValueError</code>. In an MCP config, set <code>keep_alive</code> on each stdio server entry instead.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/mcp-json-configuration.html">MCP JSON Configuration 集成</a></p><h2 id="http-传输" tabindex="-1">HTTP 传输 <a class="header-anchor" href="#http-传输" aria-label="Permalink to &quot;HTTP 传输&quot;">​</a></h2><p><strong>引入版本</strong>　2.3.0</p><p>HTTP传输连接到 MCP 服务器，作为网络服务运行。 这是建议用于生产部署的传输。</p><details class="mcp-en"><summary>英文对照</summary><p>HTTP transport connects to MCP servers running as web services. This is the recommended transport for production deployments.</p></details><p>默认情况下，即将到来的SSE事件仅限于1 MiB. 如果服务器返回更大的工具结果或资源，则在 <code>StreamableHttpTransport</code> 上设定 <code>max_sse_event_size</code> ，设置到一个位数限制，以容纳它们，或者使用 <code>None</code> 来禁用限制：</p><details class="mcp-en"><summary>英文对照</summary><p>Incoming SSE events are limited to 1 MiB by default. If a server returns larger tool results or resources, set <code>max_sse_event_size</code> on <code>StreamableHttpTransport</code> to a byte limit that accommodates them, or use <code>None</code> to disable the limit:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport

transport = StreamableHttpTransport(
    &quot;https://api.example.com/mcp&quot;,
    max_sse_event_size=8 * 1024 * 1024,
)
client = Client(transport)</code></pre><p>同一字段与 <code>max_sse_event_size</code> 在一个 MCP config的远程服务器条目上可以使用，在构建传输时会转发。 从一个赤裸的 URL ( <code>Client(&quot;https://api.example.com/mcp&quot;)</code> ) 创建的客户端保留了 1 MiB 默认;通过一个明确的 <code>StreamableHttpTransport</code> ，以提升或禁用它。</p><details class="mcp-en"><summary>英文对照</summary><p>The same field is available as <code>max_sse_event_size</code> on an MCP config&#39;s remote server entry, which forwards it when building the transport. A client created from a bare URL (<code>Client(&quot;https://api.example.com/mcp&quot;)</code>) keeps the 1 MiB default; pass an explicit <code>StreamableHttpTransport</code> as above to raise or disable it.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/mcp-json-configuration.html">MCP JSON Configuration 集成</a></p><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport

transport = StreamableHttpTransport(
    url=&quot;https://api.example.com/mcp&quot;,
    headers={
        &quot;Authorization&quot;: &quot;Bearer your-token-here&quot;,
        &quot;X-Custom-Header&quot;: &quot;value&quot;
    }
)
client = Client(transport)</code></pre><p>FastMCP 也提供认证帮助：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP also provides authentication helpers:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.auth import BearerAuth

client = Client(
    &quot;https://api.example.com/mcp&quot;,
    auth=BearerAuth(&quot;your-token-here&quot;)
)</code></pre><h3 id="ssl-校验" tabindex="-1">SSL 校验 <a class="header-anchor" href="#ssl-校验" aria-label="Permalink to &quot;SSL 校验&quot;">​</a></h3><p>默认情况下，HTTPS连接会通过HTTPX2使用操作系统的信托存储来验证服务器的SSL证书。 您可以用 <code>verify</code> 参数定制此行为;参见 HTTPX2 的 SSL 指南。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, HTTPS connections verify the server&#39;s SSL certificate using the operating system&#39;s trust store through HTTPX2. You can customize this behavior with the <code>verify</code> parameter; see HTTPX2&#39;s SSL guide.</p></details><p><a href="https://pydantic.dev/docs/httpx2/advanced/ssl/" target="_blank" rel="noreferrer">HTTPX2&#39;s SSL guide</a></p><p>保持部署所用的信任存储流。 更新 certifi不更新操作系统的 CA 商店或由 <code>SSL_CERT_FILE</code> , <code>SSL_CERT_DIR</code> 或 <code>verify</code> 选择的自定义捆绑。 自定义客户端工厂配置自己的TLS验证。 更新信任仓库后重建容器并重新启动进程。 这对服务器向 OAuth 供应商，JWKS端点，以及上游API发出外向HTTPS请求也很重要。</p><details class="mcp-en"><summary>英文对照</summary><p>Keep the trust store used by your deployment current. Updating certifi does not update the operating system&#39;s CA store or a custom bundle selected by <code>SSL_CERT_FILE</code>, <code>SSL_CERT_DIR</code>, or <code>verify</code>. Custom client factories configure their own TLS verification. Rebuild containers and restart processes after updating trust stores. This also matters for servers making outbound HTTPS requests to OAuth providers, JWKS endpoints, and upstream APIs.</p></details><p>对于2026年10月的eMudhra CA事件，遵循 FastMCP 安全通知。 A FastMCP 光是包件升级并不能补救每个信托店。</p><details class="mcp-en"><summary>英文对照</summary><p>For the October 2026 eMudhra CA incident, follow the FastMCP security notice. A FastMCP package upgrade alone does not remediate every trust store.</p></details><p><a href="https://github.com/PrefectHQ/fastmcp/blob/main/SECURITY.md#certificate-authority-incident-october-2026" target="_blank" rel="noreferrer">FastMCP security notice</a></p><p><code>Client</code> 上的 <code>verify</code> 参数接受布尔，CA捆绑路径，或 <code>ssl.SSLContext</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>verify</code> parameter on <code>Client</code> accepts a boolean, a CA bundle path, or an <code>ssl.SSLContext</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

# Disable SSL verification (e.g., for self-signed certs in development)
client = Client(&quot;https://dev-server.internal/mcp&quot;, verify=False)

# Use a custom CA bundle
client = Client(&quot;https://corp-server.internal/mcp&quot;, verify=&quot;/path/to/ca-bundle.pem&quot;)

# Use a custom SSL context for full control
import ssl
ctx = ssl.create_default_context()
ctx.load_verify_locations(&quot;/path/to/internal-ca.pem&quot;)
client = Client(&quot;https://corp-server.internal/mcp&quot;, verify=ctx)</code></pre><p><code>verify</code> 参数也直接在 <code>StreamableHttpTransport</code> 和 <code>SSETransport</code> 上提供：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>verify</code> parameter is also available directly on <code>StreamableHttpTransport</code> and <code>SSETransport</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport

transport = StreamableHttpTransport(
    url=&quot;https://dev-server.internal/mcp&quot;,
    verify=False,
)
client = Client(transport)</code></pre><h3 id="自定义-http-客户端" tabindex="-1">自定义 HTTP 客户端 <a class="header-anchor" href="#自定义-http-客户端" aria-label="Permalink to &quot;自定义 HTTP 客户端&quot;">​</a></h3><p>对于除了SSL设置之外的任何事物——代理，mTLS，事件钩——通过一个 <code>httpx_client_factory</code> . 工厂接收 <code>headers</code> , <code>auth</code> , <code>follow_redirects</code> ，加上客户配置一个(例如 <code>Client(transport, timeout=60)</code> )时的 <code>timeout</code> . 接受 <code>kwargs</code> ，使工厂保持前置兼容。</p><details class="mcp-en"><summary>英文对照</summary><p>For anything beyond SSL settings — proxies, mTLS, event hooks — pass an <code>httpx_client_factory</code>. The factory receives <code>headers</code>, <code>auth</code>, and <code>follow_redirects</code>, plus <code>timeout</code> when the client has one configured (for example <code>Client(transport, timeout=60)</code>). Accept <code>kwargs</code> so the factory stays forward-compatible.</p></details><p>当没有配置客户端超时时，工厂拥有超时：没有通过，并且一个 <code>httpx2.AsyncClient</code> 没有使用 httpx 5 秒默认的构建，这对许多 MCP 工具调用来说太短了。 设定默认值为 <code>setdefault</code> ，因此明确的客户端超时仍然获胜。 保留读取超时未设置：请求时，将 httpx <code>ReadTimeout</code> 关闭整个 MCP 会话，因此请求超时属于客户端 ( <code>Client(timeout=...)</code> 或每调用 <code>timeout</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>When no client timeout is configured, the factory owns the timeout: none is passed, and an <code>httpx2.AsyncClient</code> built without one uses httpx&#39;s 5 second default, which is too short for many MCP tool calls. Set a default with <code>setdefault</code>, so an explicit client timeout still wins. Leave the read timeout unset: an httpx <code>ReadTimeout</code> on a request closes the whole MCP session, so request timeouts belong to the client (<code>Client(timeout=...)</code> or a per-call <code>timeout</code>):</p></details><p><code>python</code></p><pre><code>import httpx2
from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport

def httpx_client_factory(**kwargs):
    kwargs.setdefault(&quot;timeout&quot;, httpx2.Timeout(30.0, read=None))
    return httpx2.AsyncClient(verify=False, **kwargs)

transport = StreamableHttpTransport(
    url=&quot;https://api.example.com/mcp&quot;,
    httpx_client_factory=httpx_client_factory,
)
client = Client(transport)</code></pre><p>此30s连接超时，没有读限匹配当没有使用工厂时适用的内容 FastMCP 。</p><details class="mcp-en"><summary>英文对照</summary><p>This 30s connect timeout with no read limit matches what FastMCP applies when no factory is used.</p></details><h3 id="sse-传输" tabindex="-1">SSE 传输 <a class="header-anchor" href="#sse-传输" aria-label="Permalink to &quot;SSE 传输&quot;">​</a></h3><p>服务器-恒星传输为向后兼容性维护。 使用 Streamable HTTP 用于新部署，除非您有特定的基础设施要求。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-Sent Events transport is maintained for backward compatibility. Use Streamable HTTP for new deployments unless you have specific infrastructure requirements.</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
from fastmcp.client.transports import SSETransport

transport = SSETransport(
    url=&quot;https://api.example.com/sse&quot;,
    headers={&quot;Authorization&quot;: &quot;Bearer token&quot;}
)
client = Client(transport)</code></pre><h2 id="记忆传输" tabindex="-1">记忆传输 <a class="header-anchor" href="#记忆传输" aria-label="Permalink to &quot;记忆传输&quot;">​</a></h2><p>内膜传输直接连接到同一 Python 进程范围内的 FastMCP 服务器实例。 这消除了子进程管理和网络的间接费用，使得测试成为理想。</p><details class="mcp-en"><summary>英文对照</summary><p>In-memory transport connects directly to a FastMCP server instance within the same Python process. This eliminates both subprocess management and network overhead, making it ideal for testing.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP, Client
import os

mcp = FastMCP(&quot;TestServer&quot;)

@mcp.tool
def greet(name: str) -&gt; str:
    prefix = os.environ.get(&quot;GREETING_PREFIX&quot;, &quot;Hello&quot;)
    return f&quot;{prefix}, {name}!&quot;

client = Client(mcp)

async with client:
    result = await client.call_tool(&quot;greet&quot;, {&quot;name&quot;: &quot;World&quot;})</code></pre><p><strong>说明</strong></p><p>与STIO传输不同，内存服务器与您的客户端代码共享相同的内存空间和环境变量。</p><details class="mcp-en"><summary>英文对照</summary><p>Unlike STDIO transports, in-memory servers share the same memory space and environment variables as your client code.</p></details><h2 id="多服务器配置" tabindex="-1">多服务器配置 <a class="header-anchor" href="#多服务器配置" aria-label="Permalink to &quot;多服务器配置&quot;">​</a></h2><p><strong>引入版本</strong>　2.4.0</p><p>连接到配置词典中定义的多个服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Connect to multiple servers defined in a configuration dictionary:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

config = {
    &quot;mcpServers&quot;: {
        &quot;weather&quot;: {
            &quot;url&quot;: &quot;https://weather.example.com/mcp&quot;,
            &quot;transport&quot;: &quot;http&quot;
        },
        &quot;assistant&quot;: {
            &quot;command&quot;: &quot;python&quot;,
            &quot;args&quot;: [&quot;./assistant.py&quot;],
            &quot;env&quot;: {&quot;LOG_LEVEL&quot;: &quot;INFO&quot;}
        }
    }
}

client = Client(config)

async with client:
    # Tools are namespaced by server
    weather = await client.call_tool(&quot;weather_get_forecast&quot;, {&quot;city&quot;: &quot;NYC&quot;})
    answer = await client.call_tool(&quot;assistant_ask&quot;, {&quot;question&quot;: &quot;What?&quot;})</code></pre><h3 id="服务器超时" tabindex="-1">服务器超时 <a class="header-anchor" href="#服务器超时" aria-label="Permalink to &quot;服务器超时&quot;">​</a></h3><p>在服务器条目上设定 <code>timeout</code> 以限制其请求可等待的时间。 入门超时使用毫秒，适用于HTTP,SSE，和STIO服务器，并优先于传递给 <code>Client</code> 的超时。 省略或 <code>null</code> 条目超时使用客户端超时; <code>0</code> 禁用后端会话的超时。</p><details class="mcp-en"><summary>英文对照</summary><p>Set <code>timeout</code> on a server entry to limit how long its requests can wait. Entry timeouts use milliseconds, apply to HTTP, SSE, and STDIO servers, and take precedence over the timeout passed to <code>Client</code>. An omitted or <code>null</code> entry timeout uses the client timeout; <code>0</code> disables the timeout for that backend session.</p></details><p>例如，给气象服务器5秒，并且对没有自己限制的条目使用30秒的客户端超时：</p><details class="mcp-en"><summary>英文对照</summary><p>For example, give the weather server 5 seconds and use a 30-second client timeout for entries without their own limit:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client

config = {
    &quot;mcpServers&quot;: {
        &quot;weather&quot;: {
            &quot;url&quot;: &quot;https://weather.example.com/mcp&quot;,
            &quot;timeout&quot;: 5000,
        },
        &quot;assistant&quot;: {
            &quot;command&quot;: &quot;python&quot;,
            &quot;args&quot;: [&quot;./assistant.py&quot;],
        },
    }
}

client = Client(config, timeout=30)</code></pre><p>拥有多个服务器，客户端超时也会限制整个路由请求，因此后端超时无法延长该外部限制。 具有工具转换或标签过滤器的复合客户端和配置使用后端代理会话：一次调用 <code>timeout</code> 无法扩展这些会话的配置限制。 <code>sse_read_timeout</code> 仍然是SSE连接的单独设置。</p><details class="mcp-en"><summary>英文对照</summary><p>With multiple servers, the client timeout also limits the entire routed request, so a backend timeout cannot extend that outer limit. Composite clients and configurations with tool transformations or tag filters use backend proxy sessions: a per-call <code>timeout</code> cannot extend those sessions&#39; configured limits. <code>sse_read_timeout</code> remains a separate setting for the SSE connection.</p></details><h3 id="工具转换" tabindex="-1">工具转换 <a class="header-anchor" href="#工具转换" aria-label="Permalink to &quot;工具转换&quot;">​</a></h3><p>FastMCP 支持配置内的工具转换。 您可以从服务器中更改工具的名称、描述、标记和参数。 在添加任何服务器名前缀之前，按该工具的名称在服务器上按下每个转换键。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP supports tool transformations within the configuration. You can change names, descriptions, tags, and arguments for tools from a server. Key each transformation by the tool&#39;s name on that server, before any server-name prefix is added.</p></details><p><code>python</code></p><pre><code>config = {
    &quot;mcpServers&quot;: {
        &quot;weather&quot;: {
            &quot;url&quot;: &quot;https://weather.example.com/mcp&quot;,
            &quot;transport&quot;: &quot;http&quot;,
            &quot;tools&quot;: {
                &quot;get_forecast&quot;: {
                    &quot;name&quot;: &quot;miami_weather&quot;,
                    &quot;description&quot;: &quot;Get the weather for Miami&quot;,
                    &quot;arguments&quot;: {
                        &quot;city&quot;: {
                            &quot;default&quot;: &quot;Miami&quot;,
                            &quot;hide&quot;: True,
                        }
                    }
                }
            }
        }
    }
}</code></pre><p>要通过标签过滤工具，在服务器级别使用 <code>include_tags</code> 或 <code>exclude_tags</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>To filter tools by tag, use <code>include_tags</code> or <code>exclude_tags</code> at the server level:</p></details><p><code>python</code></p><pre><code>config = {
    &quot;mcpServers&quot;: {
        &quot;weather&quot;: {
            &quot;url&quot;: &quot;https://weather.example.com/mcp&quot;,
            &quot;include_tags&quot;: [&quot;forecast&quot;]  # Only tools with this tag
        }
    }
}</code></pre><p>Omit <code>include_tags</code> 保留无限制的加入。 空 <code>include_tags</code> 列表不包括任何工具，而空 <code>exclude_tags</code> 列表则排除了无工具。 这些过滤器既适用于单服务器，也适用于多服务器配置的每个服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Omit <code>include_tags</code> to leave inclusion unrestricted. An empty <code>include_tags</code> list includes no tools, while an empty <code>exclude_tags</code> list excludes none. These filters apply to each server in both single-server and multi-server configurations.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,142)])])}const h=t(n,[["render",r]]);export{m as __pageData,h as default};
