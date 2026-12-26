import{_ as t,o,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"MCP 代理提供方","description":"","frontmatter":{"title":"MCP 代理提供方","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/providers/proxy.md","filePath":"mcp/fastmcp/servers/providers/proxy.md"}'),s={name:"mcp/fastmcp/servers/providers/proxy.md"};function n(c,e,d,i,p,l){return o(),a("div",null,[...e[0]||(e[0]=[r(`<h1 id="mcp-代理提供方" tabindex="-1">MCP 代理提供方 <a class="header-anchor" href="#mcp-代理提供方" aria-label="Permalink to &quot;MCP 代理提供方&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/providers/proxy.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/providers/proxy" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>其他 MCP 服务器的源组件</p><details class="mcp-en"><summary>英文对照</summary><p>Source components from other MCP servers</p></details><p><strong>引入版本</strong>　2.0.0</p><p>代理提供者源组件来自另一个 MCP 服务器，通过客户端连接。 这样您就可以公开任何 MCP 服务器的工具，资源，并通过您自己的服务器提示，无论源是本地的还是通过网络访问的。</p><details class="mcp-en"><summary>英文对照</summary><p>The Proxy Provider sources components from another MCP server through a client connection. This lets you expose any MCP server&#39;s tools, resources, and prompts through your own server, whether the source is local or accessed over the network.</p></details><h2 id="为什么使用代理提供者" tabindex="-1">为什么使用代理提供者 <a class="header-anchor" href="#为什么使用代理提供者" aria-label="Permalink to &quot;为什么使用代理提供者&quot;">​</a></h2><p>代理提供者可以：</p><details class="mcp-en"><summary>英文对照</summary><p>The Proxy Provider enables:</p></details><p>- 桥梁传输：通过 stdio 提供HTTP服务器，或反之亦然</p><details class="mcp-en"><summary>英文对照</summary><p>- Bridge transports: Make an HTTP server available via stdio, or vice versa</p></details><p>- 综合服务器：将多个源服务器合并为一个统一的服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Aggregate servers: Combine multiple source servers into one unified server</p></details><p>- 增加安全性：充当有认证和授权的受控网关</p><details class="mcp-en"><summary>英文对照</summary><p>- Add security: Act as a controlled gateway with authentication and authorization</p></details><p>- 简化访问：即使后端服务器改变，也提供稳定的端点</p><details class="mcp-en"><summary>英文对照</summary><p>- Simplify access: Provide a stable endpoint even if backend servers change</p></details><p>代理服务坐落在你的客户端和源服务器之间：客户端向代理发送一个 MCP 请求，代理通过后端所讲的传输方式转发，回复方式也一样。</p><details class="mcp-en"><summary>英文对照</summary><p>The proxy sits between your client and the source server: the client sends an MCP request to the proxy, the proxy forwards it over whichever transport the backend speaks, and the response comes back the same way.</p></details><p><code>mermaid</code></p><pre><code>sequenceDiagram
    participant Client as Your Client
    participant Proxy as FastMCP Proxy
    participant Backend as Source Server

    Client-&gt;&gt;Proxy: MCP Request (stdio)
    Proxy-&gt;&gt;Backend: MCP Request (HTTP/stdio/SSE)
    Backend--&gt;&gt;Proxy: MCP Response
    Proxy--&gt;&gt;Client: MCP Response</code></pre><h2 id="快速启动" tabindex="-1">快速启动 <a class="header-anchor" href="#快速启动" aria-label="Permalink to &quot;快速启动&quot;">​</a></h2><p><strong>引入版本</strong>　2.10.3</p><p>使用 <code>create_proxy()</code> 创建代理服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Create a proxy using <code>create_proxy()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.server import create_proxy

# create_proxy() accepts URLs, file paths, and transports directly
proxy = create_proxy(&quot;http://example.com/mcp&quot;, name=&quot;MyProxy&quot;)

if __name__ == &quot;__main__&quot;:
    proxy.run()</code></pre><p>给您：</p><details class="mcp-en"><summary>英文对照</summary><p>This gives you:</p></details><p>- 安全地同时处理请求</p><details class="mcp-en"><summary>英文对照</summary><p>- Safe concurrent request handling</p></details><p>- 自动转发 MCP 特性(采样、引引引等)</p><details class="mcp-en"><summary>英文对照</summary><p>- Automatic forwarding of MCP features (sampling, elicitation, etc.)</p></details><p>-会话隔离，以防止上下文混合</p><details class="mcp-en"><summary>英文对照</summary><p>- Session isolation to prevent context mixing</p></details><p><strong>提示</strong></p><p>要在另一个 FastMCP 服务器内挂载代理服务器，请参见挂载外部服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>To mount a proxy inside another FastMCP server, see Mounting External Servers.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/composition.html">组合服务器</a></p><h2 id="连接语义" tabindex="-1">连接语义 <a class="header-anchor" href="#连接语义" aria-label="Permalink to &quot;连接语义&quot;">​</a></h2><p>FastMCP 代理是懒散的桥梁。 创建代理对象并启动本地服务器不会与上游服务器联系。 在客户端谈判期间，代理方利用后端客户端现有的生命周期和谈判模式，对可选服务器元数据进行最优处理请求;一个不可用的后端不会阻止客户端与代理方连接。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP proxies are lazy bridges. Creating the proxy object and starting the local server do not contact the upstream server. During client negotiation, the proxy makes a best-effort request for optional server metadata using the backend client&#39;s existing lifecycle and negotiation mode; an unavailable backend does not prevent the client from connecting to the proxy.</p></details><p>随后 MCP 请求，如 <code>ping</code> , <code>tools/list</code> , <code>resources/list</code> , <code>prompts/list</code> ，工具调用，资源读取，采样，引证，记录，以及进度等，必要时与后端连接。 组件提供者失败跟随 <code>provider_error_strategy</code> :默认 <code>&quot;warn&quot;</code> 日志并跳过一个失败提供者，而 <code>&quot;raise&quot;</code> 则向客户端报告失败。</p><details class="mcp-en"><summary>英文对照</summary><p>Subsequent MCP requests such as <code>ping</code>, <code>tools/list</code>, <code>resources/list</code>, <code>prompts/list</code>, tool calls, resource reads, sampling, elicitation, logging, and progress connect to the backend as needed. Component provider failures follow <code>provider_error_strategy</code>: the default <code>&quot;warn&quot;</code> logs and skips a failed provider, while <code>&quot;raise&quot;</code> reports the failure to the client.</p></details><h2 id="传输桥梁" tabindex="-1">传输桥梁 <a class="header-anchor" href="#传输桥梁" aria-label="Permalink to &quot;传输桥梁&quot;">​</a></h2><p>一个常用的例子是连接服务器之间的传输：</p><details class="mcp-en"><summary>英文对照</summary><p>A common use case is bridging transports between servers:</p></details><p><code>python</code></p><pre><code>from fastmcp.server import create_proxy

# Bridge HTTP server to local stdio
http_proxy = create_proxy(&quot;http://example.com/mcp/sse&quot;, name=&quot;HTTP-to-stdio&quot;)

# Run locally via stdio for Claude Desktop
if __name__ == &quot;__main__&quot;:
    http_proxy.run()  # Defaults to stdio</code></pre><p>或通过 HTTP 公开本地服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Or expose a local server via HTTP:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp.server import create_proxy

# Bridge local server to HTTP
local_proxy = create_proxy(Path(&quot;local_server.py&quot;), name=&quot;stdio-to-HTTP&quot;)

if __name__ == &quot;__main__&quot;:
    local_proxy.run(transport=&quot;http&quot;, host=&quot;0.0.0.0&quot;, port=8080)</code></pre><h2 id="会话隔离" tabindex="-1">会话隔离 <a class="header-anchor" href="#会话隔离" aria-label="Permalink to &quot;会话隔离&quot;">​</a></h2><p><strong>引入版本</strong>　2.10.3</p><p><code>create_proxy()</code> 提供会话隔离 -每个请求都获得自己的孤立后端会话：</p><details class="mcp-en"><summary>英文对照</summary><p><code>create_proxy()</code> provides session isolation - each request gets its own isolated backend session:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp.server import create_proxy

# Each request creates a fresh backend session (recommended)
proxy = create_proxy(Path(&quot;backend_server.py&quot;))

# Multiple clients can use this proxy simultaneously:
# - Client A calls a tool → gets isolated session
# - Client B calls a tool → gets different session
# - No context mixing</code></pre><h3 id="共享会议" tabindex="-1">共享会议 <a class="header-anchor" href="#共享会议" aria-label="Permalink to &quot;共享会议&quot;">​</a></h3><p>如果您通过一个已经连接的客户端，代理服务器会重新使用该会话：</p><details class="mcp-en"><summary>英文对照</summary><p>If you pass an already-connected client, the proxy reuses that session:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import Client
from fastmcp.server import create_proxy

async with Client(Path(&quot;backend_server.py&quot;)) as connected_client:
    # This proxy reuses the connected session
    proxy = create_proxy(connected_client)

    # ⚠️ Warning: All requests share the same session</code></pre><p><strong>警告</strong></p><p>共同会议可能导致同时发生的情况的杂乱。 仅在单线情况下使用或有明确同步。</p><details class="mcp-en"><summary>英文对照</summary><p>Shared sessions may cause context mixing in concurrent scenarios. Use only in single-threaded situations or with explicit synchronization.</p></details><p>复用会话保持它连接的设置，所以后端工具结果会对照其宣布的输出计划进行验证，而不是按原样进行中继。 一个连接的 <code>ProxyClient</code> 是例外：代理从它中为每个请求构建一个新会话。</p><details class="mcp-en"><summary>英文对照</summary><p>A reused session keeps the settings it connected with, so backend tool results are validated against their declared output schema instead of relayed as-is. A connected <code>ProxyClient</code> is the exception: the proxy builds a fresh session from it for each request.</p></details><h2 id="http-转发请求头" tabindex="-1">HTTP 转发请求头 <a class="header-anchor" href="#http-转发请求头" aria-label="Permalink to &quot;HTTP 转发请求头&quot;">​</a></h2><p>代理将符合条件的 HTTP 请求头，包括 <code>Authorization</code> 和自定义请求头，默认情况下转发到 HTTP 和 SSE 后端。 后端传输上配置的页眉优先。 饼干和特定连接头不包括在内。</p><details class="mcp-en"><summary>英文对照</summary><p>Proxies forward eligible incoming HTTP headers, including <code>Authorization</code> and custom headers, to HTTP and SSE backends by default. Headers configured on the backend transport take precedence. Cookies and connection-specific headers are excluded.</p></details><p>当代理机拥有自己的 <code>auth</code> 时，它不会转发客户端的 <code>Authorization</code> 头：该代号是给代理机发布的， MCP 服务器不得通过。 给后端自己的证书传输。</p><details class="mcp-en"><summary>英文对照</summary><p>When the proxy has its own <code>auth</code>, it doesn&#39;t forward the client&#39;s <code>Authorization</code> header: that token was issued for the proxy, and MCP servers must not pass it through. Give the backend its own credentials on its transport.</p></details><p>当您的后端使用它自己配置的头部或认证时，设置 <code>forward_incoming_headers=False</code> 在它的 <code>ProxyClient</code> 上。 设置也适用于一个 MCP 配置中的每一后端。</p><details class="mcp-en"><summary>英文对照</summary><p>When your backend uses its own configured headers or authentication, set <code>forward_incoming_headers=False</code> on its <code>ProxyClient</code>. The setting also applies to every backend in an MCP configuration.</p></details><p><code>python</code></p><pre><code>from fastmcp.client.transports import StreamableHttpTransport
from fastmcp.server import create_proxy
from fastmcp.server.providers.proxy import ProxyClient

transport = StreamableHttpTransport(
    &quot;http://backend:8000/mcp&quot;,
    headers={&quot;x-api-key&quot;: &quot;backend-api-key&quot;},
)
backend = ProxyClient(transport, forward_incoming_headers=False)
proxy = create_proxy(backend)</code></pre><h2 id="mcp-特性转发" tabindex="-1">MCP 特性转发 <a class="header-anchor" href="#mcp-特性转发" aria-label="Permalink to &quot;MCP 特性转发&quot;">​</a></h2><p><strong>引入版本</strong>　2.10.3</p><p>代理自动转发 MCP 协议特性：</p><details class="mcp-en"><summary>英文对照</summary><p>Proxies automatically forward MCP protocol features:</p></details><table><tbody><tr><th>功能</th><th>描述</th></tr><tr><td>根目录</td><td>文件系统根访问请求</td></tr><tr><td>采样</td><td>LLM 完成请求</td></tr><tr><td>征询用户输入</td><td>用户输入请求</td></tr><tr><td>日志</td><td>后端的日志消息</td></tr><tr><td>进度</td><td>进度报告</td></tr></tbody></table><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp.server import create_proxy

# All features forwarded automatically
proxy = create_proxy(Path(&quot;advanced_backend.py&quot;))

# When the backend:
# - Requests LLM sampling → forwarded to your client
# - Logs messages → appear in your client
# - Reports progress → shown in your client</code></pre><p>代理只在客户端声明时才会声明根，采样，并引出其后端，所以一个不引出就掉回客户端的后端仍然通过代理来进行。 接线员你递给 <code>ProxyClient</code> 你自己在代理上回答，并保持申报。</p><details class="mcp-en"><summary>英文对照</summary><p>The proxy declares roots, sampling, and elicitation to its backend only when your client declared them, so a backend that falls back for clients without elicitation still does so through the proxy. A handler you pass to the <code>ProxyClient</code> yourself answers on the proxy and stays declared.</p></details><p>协议扩展不会自动转发，因为代理机不知道其后端支持哪一个。 要转发后端的技能发现，请通过 <code>skills=True</code> 到 <code>create_proxy</code> 或 <code>ProxyProvider</code> ;参见代理服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Protocol extensions are not forwarded automatically, because the proxy doesn&#39;t know which ones its backend supports. To forward a backend&#39;s Skills discovery, pass <code>skills=True</code> to <code>create_proxy</code> or <code>ProxyProvider</code>; see Proxied servers.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/skills.html">通过 MCP 分发 Skills</a></p><h3 id="功能障碍" tabindex="-1">功能障碍 <a class="header-anchor" href="#功能障碍" aria-label="Permalink to &quot;功能障碍&quot;">​</a></h3><p>选择性禁用转发：</p><details class="mcp-en"><summary>英文对照</summary><p>Selectively disable forwarding:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp.server.providers.proxy import ProxyClient

backend = ProxyClient(
    Path(&quot;backend_server.py&quot;),
    sampling_handler=None,  # Disable LLM sampling
    log_handler=None        # Disable log forwarding
)</code></pre><h3 id="工具结果已中继-未检查" tabindex="-1">工具结果已中继，未检查 <a class="header-anchor" href="#工具结果已中继-未检查" aria-label="Permalink to &quot;工具结果已中继，未检查&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p>代理无法对照广告输出计划验证后端工具结果。 决定服务器是否遵守自己的合同属于消费结果的客户端，该客户端为自己验证。</p><details class="mcp-en"><summary>英文对照</summary><p>A proxy does not validate backend tool results against the advertised output schema. Deciding whether a server honored its own contract belongs to the client consuming the result, and that client validates for itself.</p></details><p>当一个 2026-07-28 后端返回带有非对象子方案的结构化内容时，一个 2026-07-28 调用者会收到原始的策略和值。 早 MCP 客户端需要对象输出的图案，因此代理端广告一个 <code>result</code> 属性，并在该密钥下包结构值。 FastMCP 客户端仍然通过 <code>CallToolResult.data</code> 公开原始值。</p><details class="mcp-en"><summary>英文对照</summary><p>When a 2026-07-28 backend returns structured content with a non-object schema, a 2026-07-28 caller receives the original schema and value. Earlier MCP clients require an object output schema, so the proxy advertises a <code>result</code> property and wraps the structured value under that key. FastMCP clients still expose the original value through <code>CallToolResult.data</code>.</p></details><p>这很重要当一个后端的宣布的策略是微弱错误的——一个enum 缺少了一个变量，它实际上返回，比如。 一个执行schema的代理将用自己的错误来取代后端的工作响应，客户端永远不会看到后端实际所说的。</p><details class="mcp-en"><summary>英文对照</summary><p>This matters when a backend&#39;s declared schema is subtly wrong — an enum missing a variant it actually returns, say. A proxy that enforced the schema would replace the backend&#39;s working response with an error of its own, and the client would never see what the backend actually said.</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import Client
from fastmcp.server import create_proxy

proxy = create_proxy(Path(&quot;backend_server.py&quot;))

async with Client(proxy) as client:
    # The backend&#39;s response arrives as the backend sent it. If it violates
    # the backend&#39;s own output schema, this client raises — its decision.
    result = await client.call_tool(&quot;get_status&quot;)</code></pre><p>跳过检查也会避免每一次代理调用中一次 <code>tools/list</code> 往返后端，因为验证需要后端的计程器，而代理则会每请求建立一条新的连接。</p><details class="mcp-en"><summary>英文对照</summary><p>Skipping the check also avoids a <code>tools/list</code> round trip to the backend on every proxied call, since validation would need the backend&#39;s schemas and a proxy builds a fresh connection per request.</p></details><h3 id="协议时代镜像" tabindex="-1">协议时代镜像 <a class="header-anchor" href="#协议时代镜像" aria-label="Permalink to &quot;协议时代镜像&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p>一个代理是其正面的服务器和一个客户端的背面，两个 MCP 协议时代在单个会话上具有相互排斥的交互模式。 在握手时代( 2025-11-25 )，后端可以推动服务器启动的请求——采样，引领，根——代理转发给您的客户端。 在现代( 2026-07-28 )上，这些推力已经消失;一个后端的守护工具转而返回一个输入请求，即代理继电器因此返回。 单一的代理会话会说一个时代，所以整个链条必须约定端对端。</p><details class="mcp-en"><summary>英文对照</summary><p>A proxy is a server on its front and a client on its back, and the two MCP protocol eras have mutually exclusive interaction models on a single session. On the handshake era (≤2025-11-25) the backend can push server-initiated requests — sampling, elicitation, roots — which the proxy forwards to your client. On the modern era (2026-07-28) those pushes are gone; a backend guard tool instead returns an input request that the proxy relays back as a result. A single proxy session speaks one era, so the whole chain has to agree end-to-end.</p></details><p>默认情况下，代理转发时代：无论客户端在前面谈判哪个时代，代理商在其后端连接上谈判同一个时代，每个请求。 握手客户端到达握手后端，所以服务器启动的转发工作;现代客户端到达现代后端，所以一个守护工具的输入请求进行圆路。 不同的客户端打同一个代理，在自己的时代中每个都得到一个后端会话——时代从不交叉。</p><details class="mcp-en"><summary>英文对照</summary><p>By default the proxy relays the era: whatever era your client negotiates on the front, the proxy negotiates the same era on its backend connection, per request. A handshake client reaches a handshake backend, so server-initiated forwarding works; a modern client reaches a modern backend, so a guard tool&#39;s input request round-trips. Different clients hitting the same proxy each get a backend session in their own era — the eras never cross.</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import Client
from fastmcp.server import create_proxy

# No mode: the backend mirrors each client&#39;s negotiated era.
proxy = create_proxy(Path(&quot;backend_server.py&quot;))

# A handshake client gets a handshake backend (push-forwarding works).
async with Client(proxy, mode=&quot;legacy&quot;) as client:
    ...

# A modern client gets a modern backend (guard tools round-trip).
async with Client(proxy, mode=&quot;auto&quot;) as client:
    ...</code></pre><p>传递一个明确 <code>mode</code> 将后端钉在一个时代，不管客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>Passing an explicit <code>mode</code> pins the backend to one era regardless of the client:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
# Always negotiate the modern era upstream, whatever the client speaks.
proxy = create_proxy(Path(&quot;backend_server.py&quot;), mode=&quot;auto&quot;)</code></pre><p>平宁打破了末端到末端的时代协议，所以保留给一个只说一个时代的后端。 一个现代绑定后端的握手客户端仍然得到其输入请求：代理通过发送普通的引出，采样，或根请求来回答后端的输入请求。 其他分歧，如现代客户要求用一个手握式后端的守卫往返，通过正常的时代大门浮出水面，而不是默默地贬低。 镜像适用于从目标中创建的代理，代理连接自己(一个URL，路径，配置，或 <code>FastMCP</code> 实例);当你手递 <code>create_proxy</code> 一个已经配置的 <code>Client</code> ，该客户端携带自己的模式，镜像不会覆盖它。</p><details class="mcp-en"><summary>英文对照</summary><p>Pinning breaks the end-to-end era agreement, so reserve it for a backend that only speaks one era. A handshake client of a modern-pinned backend still gets its input requests: the proxy answers the backend&#39;s input request by sending your client an ordinary elicitation, sampling, or roots request. Other disagreements, such as a modern client asking for a guard round-trip against a handshake-pinned backend, surface through the normal era gates rather than silently degrading. Mirroring applies to proxies created from a target the proxy connects itself (a URL, path, config, or <code>FastMCP</code> instance); when you hand <code>create_proxy</code> an already-configured <code>Client</code>, that client carries its own mode and mirroring does not override it.</p></details><p>多服务器配置添加了 hop: FastMCP 每个配置的服务器将一个代理端挂载到路由器上，您的客户端会直接向路由器而不是任何后端说话。 时代贯穿整个深度，所以每个真正的后端都商议你的客户所做过的时代——而不仅仅是他们面前的路由器。</p><details class="mcp-en"><summary>英文对照</summary><p>A multi-server configuration adds a hop: FastMCP mounts one proxy per configured server onto a router, and your client talks to that router rather than to any backend directly. The era carries through the whole depth, so each real backend negotiates the era your client did — not just the router in front of them.</p></details><p><code>python</code></p><pre><code>proxy = create_proxy(
    {
        &quot;mcpServers&quot;: {
            &quot;weather&quot;: {&quot;url&quot;: &quot;https://weather.example.com/mcp&quot;},
            &quot;calendar&quot;: {&quot;url&quot;: &quot;https://calendar.example.com/mcp&quot;},
        }
    }
)</code></pre><p>这里的现代客户端在现代会话上既达到 <code>weather</code> 又达到 <code>calendar</code> ，因此在任何一个圆通路上都有一个守护工具结束。 一种显式 <code>mode</code> 在配置中将每个后端都钉上，同样的方式将一个单端钉上。</p><details class="mcp-en"><summary>英文对照</summary><p>A modern client here reaches both <code>weather</code> and <code>calendar</code> on modern sessions, so a guard tool on either one round-trips end to end. An explicit <code>mode</code> pins every backend in the configuration, the same way it pins a single one.</p></details><h3 id="请求元数据" tabindex="-1">请求元数据 <a class="header-anchor" href="#请求元数据" aria-label="Permalink to &quot;请求元数据&quot;">​</a></h3><p>请求 <code>_meta</code> 遵循相同的连接边界。 进度符，追踪，任务状态，以及应用程序或供应商元数据通过代理到后端。 连接自有的密钥——协议版本，客户身份，以及客户端能力——从前端连接中永远不复制：现代后端会话戳破自己谈判的值，握手时代后端接收到无。 这即使在两个连接商谈不同的时代时也维持住，比如现代客户端通过一个明确的(creaty) <code>mode</code> 到达一个只握手的后端。</p><details class="mcp-en"><summary>英文对照</summary><p>Request <code>_meta</code> follows the same connection boundary. Progress tokens, tracing, task state, and application or vendor metadata pass through the proxy to the backend. The connection-owned keys — protocol version, client identity, and client capabilities — never copy from the frontend connection: a modern backend session stamps its own negotiated values, and a handshake-era backend receives none. This holds even when the two connections negotiate different eras, such as a modern client reaching a handshake-only backend through an explicit <code>mode</code>.</p></details><h2 id="基于配置的代理" tabindex="-1">基于配置的代理 <a class="header-anchor" href="#基于配置的代理" aria-label="Permalink to &quot;基于配置的代理&quot;">​</a></h2><p><strong>引入版本</strong>　2.4.0</p><p>从配置词典创建代理：</p><details class="mcp-en"><summary>英文对照</summary><p>Create proxies from configuration dictionaries:</p></details><p><code>python</code></p><pre><code>from fastmcp.server import create_proxy

config = {
    &quot;mcpServers&quot;: {
        &quot;default&quot;: {
            &quot;url&quot;: &quot;https://example.com/mcp&quot;,
            &quot;transport&quot;: &quot;http&quot;
        }
    }
}

proxy = create_proxy(config, name=&quot;Config-Based Proxy&quot;)</code></pre><h3 id="多服务代理" tabindex="-1">多服务代理 <a class="header-anchor" href="#多服务代理" aria-label="Permalink to &quot;多服务代理&quot;">​</a></h3><p>将多个服务器与自动命名间隔合并：</p><details class="mcp-en"><summary>英文对照</summary><p>Combine multiple servers with automatic namespacing:</p></details><p><code>python</code></p><pre><code>from fastmcp.server import create_proxy

config = {
    &quot;mcpServers&quot;: {
        &quot;weather&quot;: {
            &quot;url&quot;: &quot;https://weather-api.example.com/mcp&quot;,
            &quot;transport&quot;: &quot;http&quot;
        },
        &quot;calendar&quot;: {
            &quot;url&quot;: &quot;https://calendar-api.example.com/mcp&quot;,
            &quot;transport&quot;: &quot;http&quot;
        }
    }
}

# Creates unified proxy with prefixed components:
# - weather_get_forecast
# - calendar_add_event
composite = create_proxy(config, name=&quot;Composite&quot;)</code></pre><h2 id="组件前置" tabindex="-1">组件前置 <a class="header-anchor" href="#组件前置" aria-label="Permalink to &quot;组件前置&quot;">​</a></h2><p>近端组件遵循标准前缀规则：</p><details class="mcp-en"><summary>英文对照</summary><p>Proxied components follow standard prefixing rules:</p></details><table><tbody><tr><th>组件类型</th><th>模式</th></tr><tr><td>工具</td><td><code>{prefix}_{tool_name}</code></td></tr><tr><td>提示模板</td><td><code>{prefix}_{prompt_name}</code></td></tr><tr><td>资源</td><td><code>protocol://{prefix}/path</code></td></tr><tr><td>模板</td><td><code>protocol://{prefix}/...</code></td></tr></tbody></table><h2 id="镜像组件" tabindex="-1">镜像组件 <a class="header-anchor" href="#镜像组件" aria-label="Permalink to &quot;镜像组件&quot;">​</a></h2><p><strong>引入版本</strong>　2.10.5</p><p>代理服务器的组件是&quot;mirrored&quot;:它们反映了远程服务器的状态，每个调用都到后端。 要隐藏或重命名代理组件，在代理或挂载该组件的服务器上应用可见度或转换：</p><details class="mcp-en"><summary>英文对照</summary><p>Components from a proxy server are &quot;mirrored&quot;: they reflect the remote server&#39;s state, and every call goes to the backend. To hide or rename a proxied component, apply visibility or transforms on the proxy or on the server that mounts it:</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a> · <a href="/LearnAgent/mcp/fastmcp/servers/transforms/transforms.html">转换机制概览</a></p><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp.server import create_proxy

proxy = create_proxy(Path(&quot;backend_server.py&quot;))

# Hide one backend tool from clients of this proxy
proxy.disable(names={&quot;useful_tool&quot;})</code></pre><h2 id="业绩考量" tabindex="-1">业绩考量 <a class="header-anchor" href="#业绩考量" aria-label="Permalink to &quot;业绩考量&quot;">​</a></h2><p>代理引入网络空闲度：</p><details class="mcp-en"><summary>英文对照</summary><p>Proxying introduces network latency:</p></details><table><tbody><tr><th>运行</th><th>当地</th><th>近端( HTTP)</th></tr><tr><td><code>list_tools()</code></td><td>1-2米) 宽度</td><td>300-400毫米口径</td></tr><tr><td><code>call_tool()</code></td><td>1-2米) 宽度</td><td>200-500毫米(千米)</td></tr></tbody></table><p>当安装代理服务器时，此空闲性会影响母服务器上的所有操作。</p><details class="mcp-en"><summary>英文对照</summary><p>When mounting proxy servers, this latency affects all operations on the parent server.</p></details><h3 id="组件列表缓存" tabindex="-1">组件列表缓存 <a class="header-anchor" href="#组件列表缓存" aria-label="Permalink to &quot;组件列表缓存&quot;">​</a></h3><p><strong>引入版本</strong>　3.2.0</p><p><code>ProxyProvider</code> 缓存后端组件列表(工具，资源，模板，提示)，这样个人的浏览——如在 <code>call_tool</code> 期间按名称解析一个工具——不需要单独的后端连接。 缓存存储原始元数据，并共享到所有代理会话中;在服务器层进行缓存查询后，仍然应用每个会话的可见度，认证，以及变换。 缓存每次发出明确调用 <code>list_*</code> 时都会刷新，条目在可配置的 TTL(默认为300秒)后失效。</p><details class="mcp-en"><summary>英文对照</summary><p><code>ProxyProvider</code> caches the backend&#39;s component lists (tools, resources, templates, prompts) so that individual lookups — like resolving a tool by name during <code>call_tool</code> — don&#39;t require a separate backend connection. The cache stores raw component metadata and is shared across all proxy sessions; per-session visibility, auth, and transforms are still applied after cache lookup by the server layer. The cache refreshes whenever an explicit <code>list_*</code> call is made, and entries expire after a configurable TTL (default 300 seconds).</p></details><p>对于组件列表动态变化的后端，通过设置禁用缓存 <code>cache_ttl=0</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>For backends whose component lists change dynamically, disable caching by setting <code>cache_ttl=0</code>.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.providers.proxy import ProxyProvider, ProxyClient

# Default 300s TTL
provider = ProxyProvider(lambda: ProxyClient(&quot;http://backend/mcp&quot;))

# Custom TTL
provider = ProxyProvider(lambda: ProxyClient(&quot;http://backend/mcp&quot;), cache_ttl=60)

# Disable caching
provider = ProxyProvider(lambda: ProxyClient(&quot;http://backend/mcp&quot;), cache_ttl=0)</code></pre><h3 id="无状态人后端的会话重用" tabindex="-1">无状态人后端的会话重用 <a class="header-anchor" href="#无状态人后端的会话重用" aria-label="Permalink to &quot;无状态人后端的会话重用&quot;">​</a></h3><p>默认情况下，每个工具调用都会打开一个新鲜的 MCP 会话到后端。 这是安全默认，因为它防止了状态在请求之间泄露。 然而，对于无状态的HTTP后端，如果没有会话状态可以保护，这种间接费用是不必要的。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, each tool call opens a fresh MCP session to the backend. This is the safe default because it prevents state from leaking between requests. However, for stateless HTTP backends where there&#39;s no session state to protect, this overhead is unnecessary.</p></details><p>您可以通过提供返回同一客户端实例的客户端厂商来重新使用单个后端会话：</p><details class="mcp-en"><summary>英文对照</summary><p>You can reuse a single backend session by providing a client factory that returns the same client instance:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.providers.proxy import FastMCPProxy, ProxyClient

base_client = ProxyClient(&quot;http://backend:8000/mcp&quot;, forward_incoming_headers=False)
shared_client = base_client.new()

proxy = FastMCPProxy(
    client_factory=lambda: shared_client,
    name=&quot;ReusedSessionProxy&quot;,
)</code></pre><p>这消除了 MCP 初始化手握每一次调用，这可以减少负载下的时间。 <code>Client</code> 使用其会话周期的参考计算，因此同时调用者可以共享同一实例。</p><details class="mcp-en"><summary>英文对照</summary><p>This eliminates the MCP initialization handshake on every call, which can reduce latency under load. The <code>Client</code> uses reference counting for its session lifecycle, so concurrent callers can share the same instance.</p></details><p>当一个会话连接时，转发头会附加，因此共享会话会带有打开它到每个重复使用它的请求的任何请求的页眉。 设置在共享客户端上 <code>forward_incoming_headers=False</code> ，并直接给予其后端的资质。</p><details class="mcp-en"><summary>英文对照</summary><p>Forwarded headers are attached when a session connects, so a shared session carries the headers of whichever request opened it to every request that reuses it. Set <code>forward_incoming_headers=False</code> on a shared client, as above, and give it the backend credentials directly.</p></details><p><strong>警告</strong></p><p>只有知道后端后方的复用会话才为无状态(如无状态的HTTP). 对于状态后端( stdio 进程，跟踪会话状态的服务器)，使用默认的新鲜会话行为来避免上下文的混合。</p><details class="mcp-en"><summary>英文对照</summary><p>Only reuse sessions when you know the backend is stateless (e.g. stateless HTTP). For stateful backends (stdio processes, servers that track session state), use the default fresh-session behavior to avoid context mixing.</p></details><h2 id="进阶用法" tabindex="-1">进阶用法 <a class="header-anchor" href="#进阶用法" aria-label="Permalink to &quot;进阶用法&quot;">​</a></h2><h3 id="转发服务器元数据" tabindex="-1">转发服务器元数据 <a class="header-anchor" href="#转发服务器元数据" aria-label="Permalink to &quot;转发服务器元数据&quot;">​</a></h3><p>添加 <code>ProxyMetadataMiddleware</code> 当一个用 <code>ProxyProvider</code> 构建的网关同时应暴露后端指令和命名空间 <code>_meta</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add <code>ProxyMetadataMiddleware</code> when a gateway built with <code>ProxyProvider</code> should also expose backend instructions and namespaced <code>_meta</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers.proxy import (
    ProxyClient,
    ProxyMetadataMiddleware,
    ProxyProvider,
)

backend = ProxyProvider(lambda: ProxyClient(&quot;http://backend:8000/mcp&quot;, mode=&quot;auto&quot;))
gateway = FastMCP(
    &quot;Controlled Gateway&quot;,
    providers=[backend],
    middleware=[ProxyMetadataMiddleware(backend)],
)</code></pre><p>默认情况下，网关会保留自己的 <code>serverInfo</code> ;通过 <code>identity=&quot;upstream&quot;</code> ，在可用时使用后端身份。 前端指令和 <code>_meta</code> 值在碰撞中获胜。 中间软件从不复制上游协议版本，连接元数据，能力，缓存政策， <code>resultType</code> ，或未知的顶级字段。 如果后端无法使用，客户端仍然可以无需其可选元数据即可连接。</p><details class="mcp-en"><summary>英文对照</summary><p>By default the gateway keeps its own <code>serverInfo</code>; pass <code>identity=&quot;upstream&quot;</code> to use the backend identity when available. Frontend instructions and <code>_meta</code> values win on collisions. The middleware never copies upstream protocol versions, connection metadata, capabilities, cache policy, <code>resultType</code>, or unknown top-level fields. If the backend is unavailable, the client can still connect without its optional metadata.</p></details><h3 id="fastmcpproxy-类" tabindex="-1">FastMCPProxy 类 <a class="header-anchor" href="#fastmcpproxy-类" aria-label="Permalink to &quot;FastMCPProxy 类&quot;">​</a></h3><p>为明确会话控制，直接使用 <code>FastMCPProxy</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For explicit session control, use <code>FastMCPProxy</code> directly:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp.server.providers.proxy import FastMCPProxy, ProxyClient

# Custom session factory
def create_client():
    return ProxyClient(Path(&quot;backend_server.py&quot;))

proxy = FastMCPProxy(client_factory=create_client)</code></pre><p>这使得您可以完全控制会话创建和再利用策略。</p><details class="mcp-en"><summary>英文对照</summary><p>This gives you full control over session creation and reuse strategies.</p></details><h3 id="将代理组件添加到现有服务器" tabindex="-1">将代理组件添加到现有服务器 <a class="header-anchor" href="#将代理组件添加到现有服务器" aria-label="Permalink to &quot;将代理组件添加到现有服务器&quot;">​</a></h3><p>挂载代理服务器以添加其它服务器的组件：</p><details class="mcp-en"><summary>英文对照</summary><p>Mount a proxy to add components from another server:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server import create_proxy

server = FastMCP(&quot;My Server&quot;)

# Add local tools
@server.tool
def local_tool() -&gt; str:
    return &quot;Local result&quot;

# Mount proxied tools from another server
external = create_proxy(&quot;http://external-server/mcp&quot;)
server.mount(external)

# Now server has both local and proxied tools</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,204)])])}const h=t(s,[["render",n]]);export{u as __pageData,h as default};
