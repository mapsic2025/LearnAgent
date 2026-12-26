import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"HTTP 部署","description":"","frontmatter":{"title":"HTTP 部署","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/deployment/http.md","filePath":"mcp/fastmcp/deployment/http.md"}'),r={name:"mcp/fastmcp/deployment/http.md"};function n(p,e,c,i,d,l){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="http-部署" tabindex="-1">HTTP 部署 <a class="header-anchor" href="#http-部署" aria-label="Permalink to &quot;HTTP 部署&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/deployment/http.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/deployment/http" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将您的 FastMCP 服务器安装在 HTTP 上，用于远程访问</p><details class="mcp-en"><summary>英文对照</summary><p>Deploy your FastMCP server over HTTP for remote access</p></details><p><strong>提示</strong></p><p>STIO传输是适合本地开发和桌面应用的完美工具。 但为了释放出 MCP 的全部潜力——集中服务，多客户访问，网络可用性——你需要远程HTTP部署。</p><details class="mcp-en"><summary>英文对照</summary><p>STDIO transport is perfect for local development and desktop applications. But to unlock the full potential of MCP—centralized services, multi-client access, and network availability—you need remote HTTP deployment.</p></details><p>这个指南会带您通过部署您的 FastMCP 服务器作为远程 MCP 服务，通过URL可以访问。 一旦部署，你的 MCP 服务器将可通过网络提供，允许多个客户端同时连接，并允许与基于云的LLM应用程序集成。 本指南特别侧重于远程 MCP 部署，而不是本地的STDIO服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide walks you through deploying your FastMCP server as a remote MCP service that&#39;s accessible via a URL. Once deployed, your MCP server will be available over the network, allowing multiple clients to connect simultaneously and enabling integration with cloud-based LLM applications. This guide focuses specifically on remote MCP deployment, not local STDIO servers.</p></details><h2 id="选择您的方法" tabindex="-1">选择您的方法 <a class="header-anchor" href="#选择您的方法" aria-label="Permalink to &quot;选择您的方法&quot;">​</a></h2><p>FastMCP 提供了两种将您的服务器作为HTTP服务部署的方法。 理解权衡有助于你选择正确的方法来满足你的需求。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP provides two ways to deploy your server as an HTTP service. Understanding the trade-offs helps you choose the right approach for your needs.</p></details><p>直接的HTTP服务器方法更简单，更适合快速启动。 您修改了您的服务器的 <code>run()</code> 方法，以使用 HTTP 传输， FastMCP 处理所有网络服务器配置。 这种方法对于独立部署非常有效，在那里，您希望您的 MCP 服务器成为唯一运行在端口的服务。</p><details class="mcp-en"><summary>英文对照</summary><p>The direct HTTP server approach is simpler and perfect for getting started quickly. You modify your server&#39;s <code>run()</code> method to use HTTP transport, and FastMCP handles all the web server configuration. This approach works well for standalone deployments where you want your MCP server to be the only service running on a port.</p></details><p>人工智能化应用方法赋予你更多的控制和灵活性。 与其直接运行服务器，不如创建一个ASGI应用程序，可以由 Uvicorn 服务。 这种方法在您需要多个工作进程，自定义中间软件等高级服务器功能时，或者在您与现有的网络应用程序整合时，会更好。</p><details class="mcp-en"><summary>英文对照</summary><p>The ASGI application approach gives you more control and flexibility. Instead of running the server directly, you create an ASGI application that can be served by Uvicorn. This approach is better when you need advanced server features like multiple workers, custom middleware, or when you&#39;re integrating with existing web applications.</p></details><h3 id="直接-http-服务器" tabindex="-1">直接 HTTP 服务器 <a class="header-anchor" href="#直接-http-服务器" aria-label="Permalink to &quot;直接 HTTP 服务器&quot;">​</a></h3><p>将您的 MCP 服务器上线的最简单的方法是使用内置的 <code>run()</code> 方法与HTTP 运算。 这种方法可以处理您的所有服务器配置，并且当您想要一个独立的 MCP 服务器而不增加复杂性时，是理想的。</p><details class="mcp-en"><summary>英文对照</summary><p>The simplest way to get your MCP server online is to use the built-in <code>run()</code> method with HTTP transport. This approach handles all the server configuration for you and is ideal when you want a standalone MCP server without additional complexity.</p></details><p><code>python server.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

@mcp.tool
def process_data(input: str) -&gt; str:
    &quot;&quot;&quot;Process data on the server&quot;&quot;&quot;
    return f&quot;Processed: {input}&quot;

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, host=&quot;0.0.0.0&quot;, port=8000)</code></pre><p>以简单的 Python 命令运行您的服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Run your server with a simple Python command:</p></details><p><code>bash</code></p><pre><code>python server.py</code></pre><p>您的服务器现在可以在 <code>http://localhost:8000/mcp</code> 访问(或使用您的服务器的实际IP地址进行远程访问)。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server is now accessible at <code>http://localhost:8000/mcp</code> (or use your server&#39;s actual IP address for remote access).</p></details><p>这种方法在您想要以最小配置快速上线时是理想的。 它适合内部工具，开发环境，或者在不需要高级服务器特性的地方进行简单的部署。 内置服务器处理所有HTTP细节，让你专注于你的 MCP 执行。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach is ideal when you want to get online quickly with minimal configuration. It&#39;s perfect for internal tools, development environments, or simple deployments where you don&#39;t need advanced server features. The built-in server handles all the HTTP details, letting you focus on your MCP implementation.</p></details><h3 id="asgi-应用程序" tabindex="-1">ASGI 应用程序 <a class="header-anchor" href="#asgi-应用程序" aria-label="Permalink to &quot;ASGI 应用程序&quot;">​</a></h3><p>对于生产部署，你往往会想要更多的控制你的服务器运行。 FastMCP 可以创建一个标准的ASGI应用程序，与任何ASGI服务器如 Uvicorn ,Gunicorn，或Hypercorn一起工作。 这种方法在需要配置高级服务器选项，运行多个员工，或与现有基础设施整合时特别有用。</p><details class="mcp-en"><summary>英文对照</summary><p>For production deployments, you&#39;ll often want more control over how your server runs. FastMCP can create a standard ASGI application that works with any ASGI server like Uvicorn, Gunicorn, or Hypercorn. This approach is particularly useful when you need to configure advanced server options, run multiple workers, or integrate with existing infrastructure.</p></details><p><code>python app.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

@mcp.tool
def process_data(input: str) -&gt; str:
    &quot;&quot;&quot;Process data on the server&quot;&quot;&quot;
    return f&quot;Processed: {input}&quot;

# Create ASGI application
app = mcp.http_app()</code></pre><p>使用任何 ASGI 服务器运行 -这里有一个实例 Uvicorn :</p><details class="mcp-en"><summary>英文对照</summary><p>Run with any ASGI server - here&#39;s an example with Uvicorn:</p></details><p><code>bash</code></p><pre><code>uvicorn app:app --host 0.0.0.0 --port 8000</code></pre><p>您的服务器在同一URL: <code>http://localhost:8000/mcp</code> (或使用您的服务器实际IP地址进行远程访问) 访问。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server is accessible at the same URL: <code>http://localhost:8000/mcp</code> (or use your server&#39;s actual IP address for remote access).</p></details><p>小规模工业化倡议方法在生产环境中亮丽，需要可靠性和性能。 您可以运行多个工作进程流程，处理并行请求，添加自定义的中端软件进行记录或监测，与现有的部署管道整合，或者作为更大应用程序的一部分挂载您的 MCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>The ASGI approach shines in production environments where you need reliability and performance. You can run multiple worker processes to handle concurrent requests, add custom middleware for logging or monitoring, integrate with existing deployment pipelines, or mount your MCP server as part of a larger application.</p></details><h2 id="配置您的服务器" tabindex="-1">配置您的服务器 <a class="header-anchor" href="#配置您的服务器" aria-label="Permalink to &quot;配置您的服务器&quot;">​</a></h2><h3 id="自定义路径" tabindex="-1">自定义路径 <a class="header-anchor" href="#自定义路径" aria-label="Permalink to &quot;自定义路径&quot;">​</a></h3><p>默认，你的 MCP 服务器在 <code>/mcp</code> 属于你的领地。 您可以自定义此路径以适应您的 URL 结构，或者避免与已有的终点冲突。 在将 MCP 纳入现有应用或遵循具体的API公约时，这一点特别有用。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, your MCP server is accessible at <code>/mcp</code> on your domain. You can customize this path to fit your URL structure or avoid conflicts with existing endpoints. This is particularly useful when integrating MCP into an existing application or following specific API conventions.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

# Option 1: With mcp.run()
mcp.run(transport=&quot;http&quot;, host=&quot;0.0.0.0&quot;, port=8000, path=&quot;/api/mcp&quot;)

# Option 2: With ASGI app
app = mcp.http_app(path=&quot;/api/mcp&quot;)</code></pre><p>现在您的服务器可以访问 <code>http://localhost:8000/api/mcp</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>Now your server is accessible at <code>http://localhost:8000/api/mcp</code>.</p></details><h3 id="身份认证" tabindex="-1">身份认证 <a class="header-anchor" href="#身份认证" aria-label="Permalink to &quot;身份认证&quot;">​</a></h3><p><strong>警告</strong></p><p>远程 MCP 服务器的认证被高度推荐。 一些LLM客户端需要远程服务器认证，并且会拒绝没有它连接。</p><details class="mcp-en"><summary>英文对照</summary><p>Authentication is highly recommended for remote MCP servers. Some LLM clients require authentication for remote servers and will refuse to connect without it.</p></details><p>FastMCP 支持多种认证方法来保障您的远程服务器的安全。 完整配置选项，包括Bearer coords, JWT，和 OAuth ，请参见认证概览。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP supports multiple authentication methods to secure your remote server. See the Authentication Overview for complete configuration options including Bearer tokens, JWT, and OAuth.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/authentication.html">身份认证</a></p><p>如果您正在路径前缀下安装一个认证服务器，请在下面查看挂载认证服务器，以考虑重要的路由。</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re mounting an authenticated server under a path prefix, see Mounting Authenticated Servers below for important routing considerations.</p></details><h3 id="宿主和原产地保护" tabindex="-1">宿主和原产地保护 <a class="header-anchor" href="#宿主和原产地保护" aria-label="Permalink to &quot;宿主和原产地保护&quot;">​</a></h3><p>FastMCP 可以在请求到达 MCP 会话处理之前验证 <code>Host</code> 和浏览器 <code>Origin</code> 头。 相同的设置适用于 Streamable HTTP 和遗留的SSE 运算。 这个请求的守护者保护了本地宿主的服务器，使其免受DNS重新绑定攻击。 默认情况下，服务器在回转主机上启动 <code>run()</code> ，而默认情况下，则在 <code>http_app()</code> 和其他主机上保持关闭，以保持与现有的ASGI，服务器无，以及反向代用部署的兼容性。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP can validate <code>Host</code> and browser <code>Origin</code> headers before requests reach MCP session handling. The same settings apply to Streamable HTTP and to the legacy SSE transport. This request guard protects localhost-bound servers from DNS rebinding attacks. It is on by default for servers started with <code>run()</code> on a loopback host, and stays off by default for <code>http_app()</code> and other hosts to preserve compatibility with existing ASGI, serverless, and reverse-proxy deployments.</p></details><p>把这当成一个请求守卫而不是CORS中间的软件 它决定一项请求能否达到 MCP 会话处理。 CORS仍然是单独的浏览器响应头政策;当浏览器JavaScript必须读取跨源响应时，将CORS中端软件分别配置。</p><details class="mcp-en"><summary>英文对照</summary><p>Think of this as a request guard rather than CORS middleware. It decides whether a request can reach MCP session handling. CORS remains a separate browser response-header policy; configure CORS middleware separately when browser JavaScript must read cross-origin responses.</p></details><p>启用严格的验证与 <code>host_origin_protection=True</code> . 当部署在公共主机名后面时，添加主机名客户端用于达到你的 MCP 端点。 如果基于浏览器的 MCP 客户端运行在单独的源上，也添加该源：</p><details class="mcp-en"><summary>英文对照</summary><p>Enable strict validation with <code>host_origin_protection=True</code>. When you deploy behind a public hostname, add the hostname clients use to reach your MCP endpoint. If a browser-based MCP client runs on a separate origin, add that origin as well:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

app = mcp.http_app(
    host_origin_protection=True,
    allowed_hosts=[&quot;mcp.example.com&quot;],
    allowed_origins=[&quot;https://app.example.com&quot;],
)</code></pre><p>对于直接服务器方法，将相同的值传递给 <code>run()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For the direct server approach, pass the same values to <code>run()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

if __name__ == &quot;__main__&quot;:
    mcp.run(
        transport=&quot;http&quot;,
        host=&quot;0.0.0.0&quot;,
        port=8000,
        host_origin_protection=True,
        allowed_hosts=[&quot;mcp.example.com&quot;],
        allowed_origins=[&quot;https://app.example.com&quot;],
    )</code></pre><p>您也可以用环境变量配置这些值：</p><details class="mcp-en"><summary>英文对照</summary><p>You can also configure these values with environment variables:</p></details><p><code>bash</code></p><pre><code>export FASTMCP_HTTP_HOST_ORIGIN_PROTECTION=true
export FASTMCP_HTTP_ALLOWED_HOSTS=&#39;[&quot;mcp.example.com&quot;]&#39;
export FASTMCP_HTTP_ALLOWED_ORIGINS=&#39;[&quot;https://app.example.com&quot;]&#39;</code></pre><p>使用 <code>host_origin_protection=&quot;auto&quot;</code> 保护本地主机直接服务器，同时允许ASGI，无服务器，和反向代理部署，除非它们配置了明确的信任规则，否则它们可以保持其现有的主机处理。 当既未设置参数，也未设置 <code>FASTMCP_HTTP_HOST_ORIGIN_PROTECTION</code> 时， <code>run()</code> 在回转主机(默认 <code>127.0.0.1</code> , <code>localhost</code> 或 <code>::1</code> )上使用 <code>&quot;auto&quot;</code> ，因此用户浏览器中的一页无法通过DNS重新绑定到达本地服务器; <code>run()</code> 在任何其他主机上， <code>http_app()</code> ，使用 <code>False</code> . 反向代理背后的回转式服务器，转发其公用 <code>Host</code> 头应设置 <code>allowed_hosts</code> ，或 <code>host_origin_protection=False</code> ，以保持旧行为。 <code>host_origin_protection=False</code> 禁用请求守护： FastMCP 然后不为这个端点提供Host/Origin验证或DNS-重新绑定的保护。 这比 <code>True</code> 减少了保护;如果这些检查依赖反向代理，则必须配置并强制执行那里。 认证和CORS服务于不同的目的，不取代Host/Origin验证。</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>host_origin_protection=&quot;auto&quot;</code> to protect localhost-bound direct servers while allowing ASGI, serverless, and reverse-proxy deployments to keep their existing Host handling unless they configure explicit trust rules. When neither the argument nor <code>FASTMCP_HTTP_HOST_ORIGIN_PROTECTION</code> is set, <code>run()</code> on a loopback host (the default <code>127.0.0.1</code>, <code>localhost</code> or <code>::1</code>) uses <code>&quot;auto&quot;</code>, so a page in the user&#39;s browser cannot reach the local server through DNS rebinding; <code>run()</code> on any other host, and <code>http_app()</code>, use <code>False</code>. A loopback-bound server behind a reverse proxy that forwards its public <code>Host</code> header should set <code>allowed_hosts</code>, or <code>host_origin_protection=False</code> to keep the old behavior. <code>host_origin_protection=False</code> disables the request guard: FastMCP then provides no Host/Origin validation or DNS-rebinding protection for this endpoint. This reduces protection compared with <code>True</code>; if you rely on a reverse proxy for these checks, you must configure and enforce them there. Authentication and CORS serve separate purposes and do not replace Host/Origin validation.</p></details><h3 id="请求体大小" tabindex="-1">请求体大小 <a class="header-anchor" href="#请求体大小" aria-label="Permalink to &quot;请求体大小&quot;">​</a></h3><p>默认情况下， Streamable HTTP 拒绝大于4 MiB的请求体，并有 <code>413</code> 个响应。 接收文件作为基数64的工具在文件数据的大约3 MiB 时到达此位。 设置 <code>max_request_body_size</code> ，以字节表示，以接受更大的请求：</p><details class="mcp-en"><summary>英文对照</summary><p>By default, Streamable HTTP rejects request bodies larger than 4 MiB with a <code>413</code> response. A tool that receives a file as base64 reaches that at about 3 MiB of file data. Set <code>max_request_body_size</code>, in bytes, to accept larger requests:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

app = mcp.http_app(max_request_body_size=16 * 1024 * 1024)</code></pre><p>服务器将每个请求体读入内存，所以将限制紧贴在工具需要的地方。 如果 nginx在前面，则提高它的 <code>client_max_body_size</code> 也，默认是 1 MiB. <code>run()</code> 不接受此选项，因此使用一个ASGI服务器服务应用程序。 遗产SSE传输忽略了它，并保持了4 MiB的极限。</p><details class="mcp-en"><summary>英文对照</summary><p>The server reads each request body into memory, so keep the limit close to what your tools need. If nginx is in front, raise its <code>client_max_body_size</code> too, which is 1 MiB by default. <code>run()</code> does not accept this option, so serve the app with an ASGI server. The legacy SSE transport ignores it and keeps the 4 MiB limit.</p></details><h3 id="网关运行请求头" tabindex="-1">网关运行请求头 <a class="header-anchor" href="#网关运行请求头" aria-label="Permalink to &quot;网关运行请求头&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p>在您 MCP 服务器前的网关，加载平衡器，或反向代理经常需要先行路径请求，然后读取 JSON-RPC 体—— 体可能是SSE流，或者网关可能只是想要避免解析。 在谈判现代 <code>2026-07-28</code> 协议的连接上， Streamable HTTP 客户端基于 MCP Python SDK(包括 FastMCP 自己的客户端)，将路由信息作为HTTP头条附加到每个请求中，这样中介就可以单独发送到头条上：</p><details class="mcp-en"><summary>英文对照</summary><p>A gateway, load balancer, or reverse proxy in front of your MCP server often needs to route a request before it reads the JSON-RPC body — the body may be an SSE stream, or the gateway may simply want to avoid parsing it. On a connection that negotiates the modern <code>2026-07-28</code> protocol, Streamable HTTP clients built on the MCP Python SDK (including FastMCP&#39;s own client) attach routing information to each request as HTTP headers so an intermediary can dispatch on headers alone:</p></details><p>- <code>Mcp-Method</code> 在每个请求中都带有 JSON-RPC 方法(例如 <code>tools/call</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>Mcp-Method</code> carries the JSON-RPC method (for example <code>tools/call</code>) on every request.</p></details><p>- <code>Mcp-Name</code> 目标名称在命名操作上——工具名称 <code>tools/call</code> ，提示名称 <code>prompts/get</code> ，资源URI为 <code>resources/read</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>Mcp-Name</code> carries the target&#39;s name on named operations — the tool name for <code>tools/call</code>, the prompt name for <code>prompts/get</code>, the resource URI for <code>resources/read</code>.</p></details><p>- <code>Mcp-Param-*</code> 带有一个 <code>tools/call</code> 的选定参数值，每个选择的参数有一个标题。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>Mcp-Param-*</code> carries selected argument values for a <code>tools/call</code>, one header per opted-in parameter.</p></details><p>FastMCP HTTP 传输既不是条，也不是重写这些头，因此一个网关能像客户端发送的一样看到它们。 <code>Host</code> / <code>Origin</code> 请求安全检查时只检查 <code>Host</code> 和 <code>Origin</code> ，使线路头没有动。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP&#39;s HTTP transport neither strips nor rewrites these headers, so a gateway sees them exactly as the client sent them. The <code>Host</code>/<code>Origin</code> request guard inspects only <code>Host</code> and <code>Origin</code> and leaves the routing headers untouched.</p></details><p><strong>警告</strong></p><p>这些头是现代 <code>2026-07-28</code> 协议的一个特征。 一个客户端通过一个较早的协议修订连接——包括一个运行在遗留模式中，或者一个已经倒回遗留服务器的客户端——完全不发送路由头。 设计网关路由需要头头而不是假设头头出现：如果请求在没有头头头的情况下到达，则掉回检查身体或者将其引向默认的后端，而不是丢弃。</p><details class="mcp-en"><summary>英文对照</summary><p>These headers are a feature of the modern <code>2026-07-28</code> protocol. A client connected over an earlier protocol revision — including one running in legacy mode or one that has fallen back to a legacy server — sends no routing headers at all. Design gateway routing to require the headers rather than assume their presence: if a request arrives without them, fall back to inspecting the body or route it to a default backend, rather than dropping it.</p></details><p>要将一个参数暴露为 <code>Mcp-Param-*</code> 头，用 <code>x-mcp-header</code> JSON Schema 扩展标注参数。 FastMCP 将注释带入工具的广告输入方案，一个符合的客户端将参数映射成一个名为 <code>Mcp-Param-&lt;token&gt;</code> 的页眉：</p><details class="mcp-en"><summary>英文对照</summary><p>To expose an argument as an <code>Mcp-Param-*</code> header, annotate the parameter with the <code>x-mcp-header</code> JSON Schema extension. FastMCP carries the annotation into the tool&#39;s advertised input schema, and a conforming client mirrors the argument into a header named <code>Mcp-Param-&lt;token&gt;</code>:</p></details><p><code>python</code></p><pre><code>from typing import Annotated

from pydantic import Field

from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

@mcp.tool
def query_tenant(
    tenant: Annotated[str, Field(json_schema_extra={&quot;x-mcp-header&quot;: &quot;Tenant&quot;})],
    sql: str,
) -&gt; str:
    &quot;&quot;&quot;A call to this tool sends the tenant value as an \`Mcp-Param-Tenant\` header.&quot;&quot;&quot;
    ...</code></pre><p>一个网关现在可以在 <code>Mcp-Param-Tenant</code> 上行驶——例如，将每个租户钉在一个专用的后端上——而不检查请求体。 注释只允许在 <code>string</code> , <code>integer</code> , <code>boolean</code> 参数上进行。 这些头头广告了路由意图;把它们当作不可信的提示，因为服务器仍然将请求体验证为真言的来源。</p><details class="mcp-en"><summary>英文对照</summary><p>A gateway can now route on <code>Mcp-Param-Tenant</code> — for example, pinning each tenant to a dedicated backend — without inspecting the request body. The annotation is only permitted on <code>string</code>, <code>integer</code>, and <code>boolean</code> parameters. These headers advertise routing intent; treat them as untrusted hints, since the server still validates the request body as the source of truth.</p></details><p><strong>提示</strong></p><p>当在另一个服务器前放置一个 FastMCP 代理时，代理机会重新发布每个后端工具的 <code>x-mcp-header</code> 注释，因此路由头也跨代理机跳动工作。 请求头本身是每跳一次重生成，而不是逐字传输，因为每个都描述了一个HTTP请求。</p><details class="mcp-en"><summary>英文对照</summary><p>When you put a FastMCP proxy in front of another server, the proxy re-advertises each backend tool&#39;s <code>x-mcp-header</code> annotation, so routing headers work across the proxy hop as well. The headers themselves are regenerated per hop rather than forwarded verbatim, since each describes a single HTTP request.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/providers/proxy.html">MCP 代理提供方</a></p><h3 id="健康检查" tabindex="-1">健康检查 <a class="header-anchor" href="#健康检查" aria-label="Permalink to &quot;健康检查&quot;">​</a></h3><p>健康检查端点对于监测您的部署服务器并确保其反应正确至关重要。 FastMCP 允许您在您 MCP 的终点的同时添加定制路径，从而方便实施同时与两种部署方法配合的卫生检查。</p><details class="mcp-en"><summary>英文对照</summary><p>Health check endpoints are essential for monitoring your deployed server and ensuring it&#39;s responding correctly. FastMCP allows you to add custom routes alongside your MCP endpoints, making it easy to implement health checks that work with both deployment approaches.</p></details><p><code>python</code></p><pre><code>from starlette.requests import Request
from starlette.responses import JSONResponse

from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)


@mcp.custom_route(&quot;/health&quot;, methods=[&quot;GET&quot;])
async def health_check(request: Request) -&gt; JSONResponse:
    return JSONResponse({&quot;status&quot;: &quot;healthy&quot;, &quot;service&quot;: &quot;mcp-server&quot;})</code></pre><p>这个健康端点将在 <code>http://localhost:8000/health</code> 可用，并可以被负载平衡器，监测系统，或部署平台用来验证你的服务器运行。</p><details class="mcp-en"><summary>英文对照</summary><p>This health endpoint will be available at <code>http://localhost:8000/health</code> and can be used by load balancers, monitoring systems, or deployment platforms to verify your server is running.</p></details><p><strong>说明</strong></p><p>自定义路由从不受到服务器认证的中间软件的保护，即使配置了一个 <code>AuthProvider</code> . 这是设计上的——定制路线的主要用途是诸如健康检查和准备状态探测器等未经认证的操作终点。 如果您需要认证的 HTTP 端点与您的 MCP 服务器并列，请在 FastAPI 应用程序中挂载，并在您的路径中使用 FastAPI &#39; s <code>Depends()</code> 认证。</p><details class="mcp-en"><summary>英文对照</summary><p>Custom routes are never protected by the server&#39;s authentication middleware, even when an <code>AuthProvider</code> is configured. This is by design — the primary use case for custom routes is unauthenticated operational endpoints like health checks and readiness probes. If you need authenticated HTTP endpoints alongside your MCP server, mount it in a FastAPI app and use FastAPI&#39;s <code>Depends()</code> for auth on your routes.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/fastapi.html">FastAPI 集成</a></p><h3 id="自定义中间软件" tabindex="-1">自定义中间软件 <a class="header-anchor" href="#自定义中间软件" aria-label="Permalink to &quot;自定义中间软件&quot;">​</a></h3><p><strong>引入版本</strong>　2.3.2</p><p>将自定义 Starlette 中间软件添加到您的 FastMCP ASGI 应用程序中：</p><details class="mcp-en"><summary>英文对照</summary><p>Add custom Starlette middleware to your FastMCP ASGI apps:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from starlette.middleware import Middleware
from starlette.middleware.cors import CORSMiddleware

# Create your FastMCP server
mcp = FastMCP(&quot;MyServer&quot;)

# Define middleware
middleware = [
    Middleware(
        CORSMiddleware,
        allow_origins=[&quot;*&quot;],
        allow_methods=[&quot;*&quot;],
        allow_headers=[&quot;*&quot;],
    )
]

# Create ASGI app with middleware
http_app = mcp.http_app(middleware=middleware)</code></pre><h3 id="浏览器客户端的-cors" tabindex="-1">浏览器客户端的 CORS <a class="header-anchor" href="#浏览器客户端的-cors" aria-label="Permalink to &quot;浏览器客户端的 CORS&quot;">​</a></h3><p><strong>提示</strong></p><p>大部分 MCP 客户端，包括您通过浏览器访问的像 ChatGPT 或Claude的客户端，不需要CORS配置。 只有在与一个 MCP 客户端合作时，才能启用CORS，该客户端直接从浏览器连接，例如调试工具或检查器。</p><details class="mcp-en"><summary>英文对照</summary><p>Most MCP clients, including those that you access through a browser like ChatGPT or Claude, don&#39;t need CORS configuration. Only enable CORS if you&#39;re working with an MCP client that connects directly from a browser, such as debugging tools or inspectors.</p></details><p>当在网页浏览器中运行的JavaScript直接连接到你的 MCP 服务器时，需要CORS(Cross-Origin资源共享). 这不同于通过浏览器使用LLM——在这种情况下，浏览器连接到LLM服务，LLM服务连接到你的 MCP 服务器(不需要CORS).</p><details class="mcp-en"><summary>英文对照</summary><p>CORS (Cross-Origin Resource Sharing) is needed when JavaScript running in a web browser connects directly to your MCP server. This is different from using an LLM through a browser—in that case, the browser connects to the LLM service, and the LLM service connects to your MCP server (no CORS needed).</p></details><p>当主机和原产地保护程序在请求时运行。 将浏览器客户端来源添加到 <code>allowed_origins</code> ，所以信任的浏览器请求到达了 CORS 中间软件，然后配置 CORS，让浏览器 JavaScript 读取它所需要的 MCP 响应头。 Seting <code>allowed_origins</code> 信任请求;它不会发出 <code>Access-Control-Allow-Origin</code> 或其他 CORS 响应头。</p><details class="mcp-en"><summary>英文对照</summary><p>Host and Origin protection runs before CORS when it is active for a request. Add browser client origins to <code>allowed_origins</code> so trusted browser requests reach the CORS middleware, then configure CORS to let browser JavaScript read the MCP response headers it needs. Setting <code>allowed_origins</code> trusts the request; it does not emit <code>Access-Control-Allow-Origin</code> or other CORS response headers.</p></details><p>基于浏览器的 MCP 需要CORS的客户端包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Browser-based MCP clients that need CORS include:</p></details><p>- MCP Inspector -基于浏览器的测试调试工具 MCP 服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- MCP Inspector - Browser-based debugging tool for testing MCP servers</p></details><p>-基于自定义浏览器的 MCP 客户端 -如果您正在构建一个直接连接到 MCP 服务器的网络应用程序</p><details class="mcp-en"><summary>英文对照</summary><p>- Custom browser-based MCP clients - If you&#39;re building a web app that directly connects to MCP servers</p></details><p>对于这些情景，加入带有 MCP 协议所需的特定标题的CORS中间软件：</p><details class="mcp-en"><summary>英文对照</summary><p>For these scenarios, add CORS middleware with the specific headers required for MCP protocol:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from starlette.middleware import Middleware
from starlette.middleware.cors import CORSMiddleware

mcp = FastMCP(&quot;MyServer&quot;)

# Configure CORS for browser-based clients
middleware = [
    Middleware(
        CORSMiddleware,
        allow_origins=[&quot;*&quot;],  # Allow all origins; use specific origins for security
        allow_methods=[&quot;GET&quot;, &quot;POST&quot;, &quot;DELETE&quot;, &quot;OPTIONS&quot;],
        allow_headers=[
            &quot;mcp-protocol-version&quot;,
            &quot;mcp-session-id&quot;,
            &quot;mcp-method&quot;,
            &quot;mcp-name&quot;,
            &quot;Authorization&quot;,
            &quot;Content-Type&quot;,
        ],
        expose_headers=[&quot;mcp-session-id&quot;],
    )
]

app = mcp.http_app(middleware=middleware)</code></pre><p>密钥配置细节：</p><details class="mcp-en"><summary>英文对照</summary><p>Key configuration details:</p></details><p>- <code>allow_origins</code> :为生产部署具体说明确切的起源(例如 <code>[&quot;http://localhost:3000&quot;]</code> )而不是 <code>[&quot;*&quot;]</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>allow_origins</code>: Specify exact origins (e.g., <code>[&quot;http://localhost:3000&quot;]</code>) rather than <code>[&quot;*&quot;]</code> for production deployments</p></details><p>- <code>allow_headers</code> :必须包括 <code>mcp-protocol-version</code> , <code>mcp-session-id</code> , <code>Authorization</code> (用于认证的服务器). <code>2026-07-28</code> 协议上的客户端也发送 <code>mcp-method</code> 和 <code>mcp-name</code> 路由头，每个工具参数加注 <code>x-mcp-header</code> 的1 <code>Mcp-Param-*</code> 个头;列出这些标题也</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>allow_headers</code>: Must include <code>mcp-protocol-version</code>, <code>mcp-session-id</code>, and <code>Authorization</code> (for authenticated servers). Clients on the <code>2026-07-28</code> protocol also send the <code>mcp-method</code> and <code>mcp-name</code> routing headers, plus one <code>Mcp-Param-*</code> header for each tool parameter annotated with <code>x-mcp-header</code>; list those too</p></details><p>- <code>expose_headers</code> :必须包含 <code>mcp-session-id</code> ，所以JavaScript可以从响应中读取会话ID，并在后续请求中发送。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>expose_headers</code>: Must include <code>mcp-session-id</code> so JavaScript can read the session ID from responses and send it in subsequent requests</p></details><p>没有 <code>expose_headers=[&quot;mcp-session-id&quot;]</code> ，浏览器会收到会话ID，但JavaScript无法访问，导致会话管理失败。</p><details class="mcp-en"><summary>英文对照</summary><p>Without <code>expose_headers=[&quot;mcp-session-id&quot;]</code>, browsers will receive the session ID but JavaScript won&#39;t be able to access it, causing session management to fail.</p></details><p><strong>警告</strong></p><p>生产安全：生产中永远不要使用 <code>allow_origins=[&quot;*&quot;]</code> . 指定基于浏览器的客户端的确切来源。 使用通配符可以使您的服务器被任何网站未经授权的访问。</p><details class="mcp-en"><summary>英文对照</summary><p>Production Security: Never use <code>allow_origins=[&quot;*&quot;]</code> in production. Specify the exact origins of your browser-based clients. Using wildcards exposes your server to unauthorized access from any website.</p></details><h3 id="sse-长跑操作投票" tabindex="-1">SSE 长跑操作投票 <a class="header-anchor" href="#sse-长跑操作投票" aria-label="Permalink to &quot;SSE 长跑操作投票&quot;">​</a></h3><p><strong>引入版本</strong>　2.14.0</p><p><strong>说明</strong></p><p>此特性仅适用于StreamableHTTP传输(默认为 <code>http_app()</code> ). 它不适用于遗留下来的SSE传输( <code>transport=&quot;sse&quot;</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>This feature only applies to the StreamableHTTP transport (the default for <code>http_app()</code>). It does not apply to the legacy SSE transport (<code>transport=&quot;sse&quot;</code>).</p></details><p>当运行需要很长时间才能完成的工具时，你可能会遇到负载平衡器或代理器终止了闲置时间太长的连接的问题。 SEP -1699引入SSE投票，通过允许服务器优雅地关闭连接，并让客户端自动重联来解决。</p><details class="mcp-en"><summary>英文对照</summary><p>When running tools that take a long time to complete, you may encounter issues with load balancers or proxies terminating connections that stay idle too long. SEP-1699 introduces SSE polling to solve this by allowing the server to gracefully close connections and have clients automatically reconnect.</p></details><p><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1699" target="_blank" rel="noreferrer">SEP-1699</a></p><p>要启用SSE 投票，在创建您的 HTTP 应用程序时配置一个 <code>EventStore</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>To enable SSE polling, configure an <code>EventStore</code> when creating your HTTP application:</p></details><p><code>python</code></p><pre><code>import asyncio

from fastmcp import FastMCP, Context
from fastmcp.server.event_store import EventStore

mcp = FastMCP(&quot;My Server&quot;)


async def do_expensive_work() -&gt; None:
    await asyncio.sleep(1)


@mcp.tool
async def long_running_task(ctx: Context) -&gt; str:
    &quot;&quot;&quot;A task that takes several minutes to complete.&quot;&quot;&quot;
    for i in range(100):
        await ctx.report_progress(i, 100)

        # Periodically close the connection to avoid load balancer timeouts
        # Client will automatically reconnect and resume receiving progress
        if i % 30 == 0 and i &gt; 0:
            await ctx.close_sse_stream()

        await do_expensive_work()

    return &quot;Done!&quot;

# Configure with EventStore for resumability
event_store = EventStore()
app = mcp.http_app(
    event_store=event_store,
    retry_interval=2000,  # Client reconnects after 2 seconds
)</code></pre><p>如何运作：</p><details class="mcp-en"><summary>英文对照</summary><p>How it works:</p></details><p>1. <code>event_store</code> 配置时，服务器会存储所有事件(进度更新，结果)，并带有独特的ID</p><details class="mcp-en"><summary>英文对照</summary><p>1. When <code>event_store</code> is configured, the server stores all events (progress updates, results) with unique IDs</p></details><p>2. 调用 <code>ctx.close_sse_stream()</code> 优雅地关闭了 HTTP 连接</p><details class="mcp-en"><summary>英文对照</summary><p>2. Calling <code>ctx.close_sse_stream()</code> gracefully closes the HTTP connection</p></details><p>3. 客户端自动重连接到一个 <code>Last-Event-ID</code> 请求头</p><details class="mcp-en"><summary>英文对照</summary><p>3. The client automatically reconnects with a <code>Last-Event-ID</code> header</p></details><p>4. 服务器重播客户端断开时错过的事件</p><details class="mcp-en"><summary>英文对照</summary><p>4. The server replays any events the client missed during the disconnection</p></details><p><code>retry_interval</code> 参数(以毫秒计)控制客户端等待多久才能重新连接。 选择一个值，以服务器负载平衡响应。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>retry_interval</code> parameter (in milliseconds) controls how long clients wait before reconnecting. Choose a value that balances responsiveness with server load.</p></details><p><strong>说明</strong></p><p><code>close_sse_stream()</code> 如果调用时没有配置一个 <code>EventStore</code> ，则是一个不调用，这样就可以安全地将其包含在可能运行在不同部署配置的工具中。</p><details class="mcp-en"><summary>英文对照</summary><p><code>close_sse_stream()</code> is a no-op if called without an <code>EventStore</code> configured, so you can safely include it in tools that may run in different deployment configurations.</p></details><h4 id="自定义存储后端" tabindex="-1">自定义存储后端 <a class="header-anchor" href="#自定义存储后端" aria-label="Permalink to &quot;自定义存储后端&quot;">​</a></h4><p>默认情况下， <code>EventStore</code> 使用内存存储。 对于具有多个服务器实例的生产部署，可以使用 <code>key_value</code> 包提供自定义存储后端。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, <code>EventStore</code> uses in-memory storage. For production deployments with multiple server instances, you can provide a custom storage backend using the <code>key_value</code> package.</p></details><p>Redis 的例子要求有可选的依赖性。 在运行示例前安装：</p><details class="mcp-en"><summary>英文对照</summary><p>The Redis example requires an optional dependency. Install it before running the example:</p></details><p><code>bash</code></p><pre><code>pip install &quot;py-key-value-aio[redis]&quot;</code></pre><p>见 Redis 存储以获取更多配置选项。</p><details class="mcp-en"><summary>英文对照</summary><p>See Redis storage for more configuration options.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/storage-backends.html">存储后端</a></p><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.event_store import EventStore
from key_value.aio.stores.redis import RedisStore

mcp = FastMCP(&quot;My Server&quot;)

# Use Redis for distributed deployments
redis_store = RedisStore(url=&quot;redis://localhost:6379&quot;)
event_store = EventStore(
    storage=redis_store,
    max_events_per_stream=100,  # Keep last 100 events per stream
    ttl=3600,  # Events expire after 1 hour
)

app = mcp.http_app(event_store=event_store)</code></pre><h2 id="与网络框架的整合" tabindex="-1">与网络框架的整合 <a class="header-anchor" href="#与网络框架的整合" aria-label="Permalink to &quot;与网络框架的整合&quot;">​</a></h2><p>如果您已经运行了网络应用程序，可以通过将一个 FastMCP 服务器作为子应用程序安装，来添加 MCP 能力。 这使得您可以同时在现有的API端点上公开 MCP 工具，共享相同的域和基础设施。 MCP 服务器只是你应用程序中的另一种途径，使得管理和部署变得容易。</p><details class="mcp-en"><summary>英文对照</summary><p>If you already have a web application running, you can add MCP capabilities by mounting a FastMCP server as a sub-application. This allows you to expose MCP tools alongside your existing API endpoints, sharing the same domain and infrastructure. The MCP server becomes just another route in your application, making it easy to manage and deploy.</p></details><h3 id="上载-starlette" tabindex="-1">上载 Starlette <a class="header-anchor" href="#上载-starlette" aria-label="Permalink to &quot;上载 Starlette&quot;">​</a></h3><p>在 Starlette 应用程序中挂载您的 FastMCP 服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Mount your FastMCP server in a Starlette application:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from starlette.applications import Starlette
from starlette.routing import Mount

# Create your FastMCP server
mcp = FastMCP(&quot;MyServer&quot;)

@mcp.tool
def analyze(data: str) -&gt; dict:
    return {&quot;result&quot;: f&quot;Analyzed: {data}&quot;}

# Create the ASGI app
mcp_app = mcp.http_app(path=&quot;/mcp&quot;)

# Create a Starlette app and mount the MCP server
app = Starlette(
    routes=[
        Mount(&quot;/mcp-server&quot;, app=mcp_app),
        # Add other routes as needed
    ],
    lifespan=mcp_app.lifespan,
)</code></pre><p>MCP 端点将在结果的 Starlette 应用的 <code>/mcp-server/mcp</code> 上提供。</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP endpoint will be available at <code>/mcp-server/mcp</code> of the resulting Starlette app.</p></details><p><strong>警告</strong></p><p>对于 Streamable HTTP 传输，您必须把生命周期背景从 FastMCP 应用传递到产生的 Starlette 应用，因为巢的生命周期不被识别。 否则， FastMCP 服务器的会话管理器将不会被适当初始化。</p><details class="mcp-en"><summary>英文对照</summary><p>For Streamable HTTP transport, you must pass the lifespan context from the FastMCP app to the resulting Starlette app, as nested lifespans are not recognized. Otherwise, the FastMCP server&#39;s session manager will not be properly initialized.</p></details><h4 id="嵌入的山峰" tabindex="-1">嵌入的山峰 <a class="header-anchor" href="#嵌入的山峰" aria-label="Permalink to &quot;嵌入的山峰&quot;">​</a></h4><p>您可以通过筑巢山创建复杂的路径结构：</p><details class="mcp-en"><summary>英文对照</summary><p>You can create complex routing structures by nesting mounts:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from starlette.applications import Starlette
from starlette.routing import Mount

# Create your FastMCP server
mcp = FastMCP(&quot;MyServer&quot;)

# Create the ASGI app
mcp_app = mcp.http_app(path=&quot;/mcp&quot;)

# Create nested application structure
inner_app = Starlette(routes=[Mount(&quot;/inner&quot;, app=mcp_app)])
app = Starlette(
    routes=[Mount(&quot;/outer&quot;, app=inner_app)],
    lifespan=mcp_app.lifespan,
)</code></pre><p>在此设置中， MCP 服务器可以在 <code>/outer/inner/mcp</code> 路径上访问。</p><details class="mcp-en"><summary>英文对照</summary><p>In this setup, the MCP server is accessible at the <code>/outer/inner/mcp</code> path.</p></details><h3 id="fastapi-整合" tabindex="-1">FastAPI 整合 <a class="header-anchor" href="#fastapi-整合" aria-label="Permalink to &quot;FastAPI 整合&quot;">​</a></h3><p>关于 FastAPI - 特定的集成模式，包括将 MCP 服务器安装到 FastAPI 应用程序和从 FastAPI 应用程序生成 MCP 服务器，参见 FastAPI 集成指南。</p><details class="mcp-en"><summary>英文对照</summary><p>For FastAPI-specific integration patterns including both mounting MCP servers into FastAPI apps and generating MCP servers from FastAPI apps, see the FastAPI Integration guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/fastapi.html">FastAPI 集成</a></p><p>以下是一个简单的例子，说明如何在已有的 FastAPI 应用程序中添加 MCP :</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s a quick example showing how to add MCP to an existing FastAPI application:</p></details><p><code>python</code></p><pre><code>from fastapi import FastAPI
from fastmcp import FastMCP

# Create your MCP server
mcp = FastMCP(&quot;API Tools&quot;)

@mcp.tool
def query_database(query: str) -&gt; dict:
    &quot;&quot;&quot;Run a database query&quot;&quot;&quot;
    return {&quot;result&quot;: &quot;data&quot;}

# Create the MCP ASGI app with path=&quot;/&quot; since we&#39;ll mount at /mcp
mcp_app = mcp.http_app(path=&quot;/&quot;)

# Create FastAPI app with MCP lifespan (required for session management)
api = FastAPI(lifespan=mcp_app.lifespan)

@api.get(&quot;/api/status&quot;)
def status():
    return {&quot;status&quot;: &quot;ok&quot;}

# Mount MCP at /mcp
api.mount(&quot;/mcp&quot;, mcp_app)

# Run with: uvicorn app:api --host 0.0.0.0 --port 8000</code></pre><p>您现有的API 仍然在 <code>http://localhost:8000/api</code> 而 MCP 可用 <code>http://localhost:8000/mcp</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>Your existing API remains at <code>http://localhost:8000/api</code> while MCP is available at <code>http://localhost:8000/mcp</code>.</p></details><p><strong>警告</strong></p><p>与 Starlette 一样，你必须把生命周期从 MCP 应用传递到 FastAPI . 没有这个，会话管理器不会适当初始化，请求会失败。</p><details class="mcp-en"><summary>英文对照</summary><p>Just like with Starlette, you must pass the lifespan from the MCP app to FastAPI. Without this, the session manager won&#39;t initialize properly and requests will fail.</p></details><h2 id="多个-http-应用共享一个服务器" tabindex="-1">多个 HTTP 应用共享一个服务器 <a class="header-anchor" href="#多个-http-应用共享一个服务器" aria-label="Permalink to &quot;多个 HTTP 应用共享一个服务器&quot;">​</a></h2><p>当同一服务器需要不同的认证提供者时，例如域迁移期间服务新旧主机名时，使用单独的HTTP应用。 每个提供者可以发布自己的元数据，配置自己的发行者，受众，并重新定位URL，而应用共享服务器的工具和资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Use separate HTTP apps when the same server needs different authentication providers, such as serving old and new hostnames during a domain migration. Each provider can advertise its own metadata and configure its own issuer, audience, and redirect URLs, while the apps share the server&#39;s tools and resources.</p></details><p>传 <code>auth=</code> 至 <code>http_app()</code> ，为该应用程序选择一个提供者，不需更改 <code>mcp.auth</code> . Omitting <code>auth</code> 使用服务器配置的提供者，和以前一样。 明确通过 <code>auth=None</code> 仅禁用该应用程序的认证;它不会继承服务器的提供者。</p><details class="mcp-en"><summary>英文对照</summary><p>Pass <code>auth=</code> to <code>http_app()</code> to select a provider for that app without changing <code>mcp.auth</code>. Omitting <code>auth</code> uses the server&#39;s configured provider, as before. Explicitly passing <code>auth=None</code> disables authentication for that app only; it does not inherit the server&#39;s provider.</p></details><p>拥有共享服务器资源 <code>mcp.lifespan_context()</code> . 在启动 HTTP 应用程序之前输入此上下文，并保持打开，直到每个应用程序停止。 每个应用软件也必须运行自己的生命周期，以初始化并关闭其传输。</p><details class="mcp-en"><summary>英文对照</summary><p>Own the shared server resources with <code>mcp.lifespan_context()</code>. Enter this context before starting any of the HTTP apps, and keep it open until every app has stopped. Each app must also run its own lifespan to initialize and shut down its transport.</p></details><p>这个例子引导两个主机名来分离认证的应用程序。 外侧 Starlette 应用启动共享的HTTP客户端一次，然后启动两个 MCP 应用：</p><details class="mcp-en"><summary>英文对照</summary><p>This example routes two hostnames to separate authenticated apps. The outer Starlette app starts the shared HTTP client once, then starts both MCP apps:</p></details><p><code>python app.py</code></p><pre><code>from contextlib import AsyncExitStack, asynccontextmanager

import httpx2
from pydantic import AnyHttpUrl
from starlette.applications import Starlette
from starlette.routing import Host

from fastmcp import Context, FastMCP
from fastmcp.server.auth import RemoteAuthProvider
from fastmcp.server.auth.providers.jwt import JWTVerifier


@asynccontextmanager
async def resources(server: FastMCP):
    async with httpx2.AsyncClient() as http:
        yield {&quot;http&quot;: http}


mcp = FastMCP(&quot;Shared Server&quot;, lifespan=resources)


@mcp.tool
def ready(ctx: Context) -&gt; bool:
    return not ctx.lifespan_context[&quot;http&quot;].is_closed


http_apps = {}
for host in (&quot;old.example.com&quot;, &quot;new.example.com&quot;):
    verifier = JWTVerifier(
        jwks_uri=&quot;https://identity.example.com/.well-known/jwks.json&quot;,
        issuer=&quot;https://identity.example.com/&quot;,
        audience=f&quot;https://{host}/mcp&quot;,
    )
    auth = RemoteAuthProvider(
        token_verifier=verifier,
        authorization_servers=[AnyHttpUrl(&quot;https://identity.example.com&quot;)],
        base_url=f&quot;https://{host}&quot;,
    )
    http_apps[host] = mcp.http_app(auth=auth)


@asynccontextmanager
async def app_lifespan(app: Starlette):
    async with mcp.lifespan_context():
        async with AsyncExitStack() as stack:
            for http_app in http_apps.values():
                await stack.enter_async_context(http_app.lifespan(http_app))
            yield


app = Starlette(
    routes=[Host(host, app=http_app) for host, http_app in http_apps.items()],
    lifespan=app_lifespan,
)</code></pre><p>将此保存为 <code>app.py</code> ，将身份提供器设置替换为您的部署值，运行为：</p><details class="mcp-en"><summary>英文对照</summary><p>Save this as <code>app.py</code>, replace the identity-provider settings with your deployment&#39;s values, and run it with:</p></details><p><code>bash</code></p><pre><code>uvicorn app:app --host 0.0.0.0 --port 8000</code></pre><p>通过您的 TLS 反向代理来将两个公共主机名都引导到这个部署，保存 <code>Host</code> 头。 每个主机名服务 <code>/mcp</code> 和自己的认证元数据。 在关机时， <code>AsyncExitStack</code> 关闭应用程序使用生命周期前 <code>lifespan_context()</code> 关闭共享的 HTTP 客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>Route both public hostnames to this deployment through your TLS reverse proxy, preserving the <code>Host</code> header. Each hostname serves <code>/mcp</code> and its own authentication metadata. At shutdown, <code>AsyncExitStack</code> closes the app lifespans before <code>lifespan_context()</code> closes the shared HTTP client.</p></details><p><code>FastMCP(lifespan=...)</code> 仍然配置您的资源设置和拆解。 <code>mcp.lifespan_context()</code> 运行包括供应商和扩展的服务器完整生命周期;它与供应商的 <code>lifespan()</code> 钩子不同。 一个单独的HTTP应用已经自动管理了这个生命周期，不需要额外的所有者上下文。</p><details class="mcp-en"><summary>英文对照</summary><p><code>FastMCP(lifespan=...)</code> still configures your resource setup and teardown. <code>mcp.lifespan_context()</code> runs the complete server lifecycle, including providers and extensions; it is distinct from a provider&#39;s <code>lifespan()</code> hook. A single HTTP app already manages this lifecycle automatically and needs no extra owner context.</p></details><p><strong>警告</strong></p><p>外侧上下文是所有者，而不是背景参考计算服务。 如果您在独立任务中开始应用，则仅在进入 <code>mcp.lifespan_context()</code> 后开始这些任务，并在离开前等待其关闭。 在同一任务中输入或退出所有者上下文。 独立重叠的拥有者上下文没有附加所有者，此模式不支持。</p><details class="mcp-en"><summary>英文对照</summary><p>The outer context is the owner, not a background reference-counted service. If you start apps in independent tasks, start those tasks only after entering <code>mcp.lifespan_context()</code> and await their shutdown before leaving it. Enter and exit the owner context in the same task. Independently overlapping owner contexts without an enclosing owner are not supported by this pattern.</p></details><h2 id="正在挂载认证服务器" tabindex="-1">正在挂载认证服务器 <a class="header-anchor" href="#正在挂载认证服务器" aria-label="Permalink to &quot;正在挂载认证服务器&quot;">​</a></h2><p><strong>引入版本</strong>　2.13.0</p><p><strong>提示</strong></p><p>本节仅在您正在将一个 OAuth - 受保护 FastMCP 服务器安装在使用 <code>Mount()</code> 的另外一个应用程序的路径前缀下(如 <code>/api</code> )时才适用。</p><details class="mcp-en"><summary>英文对照</summary><p>This section only applies if you&#39;re mounting an OAuth-protected FastMCP server under a path prefix (like <code>/api</code>) inside another application using <code>Mount()</code>.</p></details><p>如果您在根位部署您的 FastMCP 服务器，没有任何 <code>Mount()</code> 前缀，那么众所周知的路线自动包含在 <code>mcp.http_app()</code> 中，不需要做任何特殊的事情。</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re deploying your FastMCP server at root level without any <code>Mount()</code> prefix, the well-known routes are automatically included in <code>mcp.http_app()</code> and you don&#39;t need to do anything special.</p></details><p>OAuth 规范( RFC 8414 和 RFC 9728 )要求发现元数据在您域的根层下，在众所周知的路径上可以访问。 当您在像 <code>/api</code> 这样的路径前缀下挂载一个 OAuth - 受保护 FastMCP 服务器时，这会产生一个路径挑战：您的操作 OAuth 端点在前缀下移动，但发现端点必须保留在根部。</p><details class="mcp-en"><summary>英文对照</summary><p>OAuth specifications (RFC 8414 and RFC 9728) require discovery metadata to be accessible at well-known paths under the root level of your domain. When you mount an OAuth-protected FastMCP server under a path prefix like <code>/api</code>, this creates a routing challenge: your operational OAuth endpoints move under the prefix, but discovery endpoints must remain at the root.</p></details><p><strong>警告</strong></p><p>避免的常见错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Common Mistakes to Avoid:</p></details><p>1. 忘记挂载 <code>.well-known</code> 路由在 root - FastMCP 中，当您的服务器挂载在路径前缀下时，无法自动这样做。 您必须明确在根部设置知名路线。</p><details class="mcp-en"><summary>英文对照</summary><p>1. Forgetting to mount <code>.well-known</code> routes at root - FastMCP cannot do this automatically when your server is mounted under a path prefix. You must explicitly mount well-known routes at the root level.</p></details><p>2. 包含在 base_url 和mcp_path 中的挂载前缀 - 挂载前缀(如 <code>/api</code> ) 仅应在 <code>base_url</code> 中，而不是 <code>mcp_path</code> 中。 否则你会得到双轨。</p><details class="mcp-en"><summary>英文对照</summary><p>2. Including mount prefix in both base_url AND mcp_path - The mount prefix (like <code>/api</code>) should only be in <code>base_url</code>, not in <code>mcp_path</code>. Otherwise you&#39;ll get double paths.</p></details><p>正确吗?</p><details class="mcp-en"><summary>英文对照</summary><p>✅ Correct:</p></details><p><code>python</code></p><pre><code>base_url = &quot;http://localhost:8000/api&quot;
mcp_path = &quot;/mcp&quot;
# Result: /api/mcp</code></pre><p>错误：</p><details class="mcp-en"><summary>英文对照</summary><p>❌ Wrong:</p></details><p><code>python</code></p><pre><code>base_url = &quot;http://localhost:8000/api&quot;
mcp_path = &quot;/api/mcp&quot;
# Result: /api/api/mcp (double prefix!)</code></pre><p>遵循下面的配置指令，正确设置安装。</p><details class="mcp-en"><summary>英文对照</summary><p>Follow the configuration instructions below to set up mounting correctly.</p></details><p><strong>警告</strong></p><p>中央软件冲突：</p><details class="mcp-en"><summary>英文对照</summary><p>CORS Middleware Conflicts:</p></details><p>如果您正在将 FastMCP 与自己的CORS中间软件整合到现有的应用程序中，请注意层化的CORS中间软件可能造成冲突(如 <code>.well-known</code> 路由或OPSIONs请求的404个错误).</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re integrating FastMCP into an existing application with its own CORS middleware, be aware that layering CORS middleware can cause conflicts (such as 404 errors on <code>.well-known</code> routes or OPTIONS requests).</p></details><p>FastMCP 和 MCP SDK已经为 OAuth 路线处理过CORS. 如果您在自己的应用程序路径上需要 CORS，请考虑使用子应用程序模式：挂载 FastMCP 和您的路径作为单独的应用程序，每一个都带有自己的中间软件，而不是添加全应用程序的 CORS 中间软件。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP and the MCP SDK already handle CORS for OAuth routes. If you need CORS on your own application routes, consider using the sub-app pattern: mount FastMCP and your routes as separate apps, each with their own middleware, rather than adding application-wide CORS middleware.</p></details><h3 id="路由类型" tabindex="-1">路由类型 <a class="header-anchor" href="#路由类型" aria-label="Permalink to &quot;路由类型&quot;">​</a></h3><p>OAuth - 受保护 MCP 服务器暴露了两类路线：</p><details class="mcp-en"><summary>英文对照</summary><p>OAuth-protected MCP servers expose two categories of routes:</p></details><p>操作路线处理 OAuth 流和 MCP 协议：</p><details class="mcp-en"><summary>英文对照</summary><p>Operational routes handle the OAuth flow and MCP protocol:</p></details><p>- <code>/authorize</code> - OAuth 授权终点</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>/authorize</code> - OAuth authorization endpoint</p></details><p><code>/token</code> - 托肯交换端点</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>/token</code> - Token exchange endpoint</p></details><p>- <code>/auth/callback</code> - OAuth 回调处理器</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>/auth/callback</code> - OAuth callback handler</p></details><p>- <code>/mcp</code> - MCP 协议终点</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>/mcp</code> - MCP protocol endpoint</p></details><p>发现路径为 OAuth 客户端提供元数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Discovery routes provide metadata for OAuth clients:</p></details><p><code>/.well-known/oauth-authorization-server</code> - 授权服务器元数据</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>/.well-known/oauth-authorization-server</code> - Authorization server metadata</p></details><p>- <code>/.well-known/oauth-protected-resource/*</code> - 受保护的资源元数据</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>/.well-known/oauth-protected-resource/*</code> - Protected resource metadata</p></details><p>当您在前缀下挂载您的 MCP 应用程序时，操作路线随它移动，但发现路线必须保持根位，以便符合RFC.</p><details class="mcp-en"><summary>英文对照</summary><p>When you mount your MCP app under a prefix, operational routes move with it, but discovery routes must stay at root level for RFC compliance.</p></details><h3 id="配置参数" tabindex="-1">配置参数 <a class="header-anchor" href="#配置参数" aria-label="Permalink to &quot;配置参数&quot;">​</a></h3><p>三个参数控制路线的位置和如何结合：</p><details class="mcp-en"><summary>英文对照</summary><p>Three parameters control where routes are located and how they combine:</p></details><p><code>base_url</code> 告诉客户端在哪里找到业务终点。 这包括任何 Starlette <code>Mount()</code> 路径前缀(如 <code>/api</code> ):</p><details class="mcp-en"><summary>英文对照</summary><p><code>base_url</code> tells clients where to find operational endpoints. This includes any Starlette <code>Mount()</code> path prefix (e.g., <code>/api</code>):</p></details><p><code>python</code></p><pre><code>base_url=&quot;http://localhost:8000/api&quot;  # Includes mount prefix</code></pre><p><code>mcp_path</code> 是内部 FastMCP 端点路径，它被附加在 <code>base_url</code> 上：</p><details class="mcp-en"><summary>英文对照</summary><p><code>mcp_path</code> is the internal FastMCP endpoint path, which gets appended to <code>base_url</code>:</p></details><p><code>python</code></p><pre><code>mcp_path=&quot;/mcp&quot;  # Internal MCP path, NOT the mount prefix</code></pre><p><code>issuer_url</code> (可选)控制授权服务器身份以进行 OAuth 发现。 默认为 <code>base_url</code> . 它设定了授权服务器元数据中所公布的 <code>issuer</code> 和在已发行的符号上所公布的 <code>iss</code> ，而该元数据的终点继续指向 <code>base_url</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>issuer_url</code> (optional) controls the authorization server identity for OAuth discovery. Defaults to <code>base_url</code>. It sets the <code>issuer</code> advertised in the authorization server metadata and the <code>iss</code> on issued tokens, while the endpoints in that metadata continue to point at <code>base_url</code>.</p></details><p><code>python</code></p><pre><code># Usually not needed - just set base_url and it works
issuer_url=&quot;http://localhost:8000&quot;  # Only if you want root-level discovery</code></pre><p>当 <code>issuer_url</code> 有路径(或明示或默认从 <code>base_url</code> ), FastMCP 每 RFC 8414 创建路径感知发现路径。 例如，如果 <code>base_url</code> 是 <code>http://localhost:8000/api</code> ，授权服务器元数据将位于 <code>/.well-known/oauth-authorization-server/api</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When <code>issuer_url</code> has a path (either explicitly or by defaulting from <code>base_url</code>), FastMCP creates path-aware discovery routes per RFC 8414. For example, if <code>base_url</code> is <code>http://localhost:8000/api</code>, the authorization server metadata will be at <code>/.well-known/oauth-authorization-server/api</code>.</p></details><p>密钥 invariant: <code>base_url + mcp_path = actual externally-accessible MCP URL</code></p><details class="mcp-en"><summary>英文对照</summary><p>Key Invariant: <code>base_url + mcp_path = actual externally-accessible MCP URL</code></p></details><p>示例</p><details class="mcp-en"><summary>英文对照</summary><p>Example:</p></details><p>- <code>base_url</code> : <code>http://localhost:8000/api</code> (挂号前缀 <code>/api</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>base_url</code>: <code>http://localhost:8000/api</code> (mount prefix <code>/api</code>)</p></details><p>- <code>mcp_path</code> : <code>/mcp</code> (内部路径)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>mcp_path</code>: <code>/mcp</code> (internal path)</p></details><p>-结果： <code>http://localhost:8000/api/mcp</code> (最后 MCP 个终点)</p><details class="mcp-en"><summary>英文对照</summary><p>- Result: <code>http://localhost:8000/api/mcp</code> (final MCP endpoint)</p></details><p>注意挂载前缀( <code>/api</code> from <code>Mount(&quot;/api&quot;, ...)</code> )在 <code>base_url</code> 中进行，而 <code>mcp_path</code> 只是内部 MCP 的路线。 两次都不要包括挂载前缀，否则你就会得到 <code>/api/api/mcp</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Note that the mount prefix (<code>/api</code> from <code>Mount(&quot;/api&quot;, ...)</code>) goes in <code>base_url</code>, while <code>mcp_path</code> is just the internal MCP route. Don&#39;t include the mount prefix in both places or you&#39;ll get <code>/api/api/mcp</code>.</p></details><h3 id="上载战略" tabindex="-1">上载战略 <a class="header-anchor" href="#上载战略" aria-label="Permalink to &quot;上载战略&quot;">​</a></h3><p>当挂载一个 OAuth - 受保护的服务器时，在路径前缀下，声明您的 URL 前面，以澄清关系：</p><details class="mcp-en"><summary>英文对照</summary><p>When mounting an OAuth-protected server under a path prefix, declare your URLs upfront to make the relationships clear:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.github import GitHubProvider
from starlette.applications import Starlette
from starlette.routing import Mount

# Define the routing structure
ROOT_URL = &quot;http://localhost:8000&quot;
MOUNT_PREFIX = &quot;/api&quot;
MCP_PATH = &quot;/mcp&quot;</code></pre><p>以 <code>base_url</code> 创建认证提供者：</p><details class="mcp-en"><summary>英文对照</summary><p>Create the auth provider with <code>base_url</code>:</p></details><p><code>python</code></p><pre><code>auth = GitHubProvider(
    client_id=&quot;your-client-id&quot;,
    client_secret=&quot;your-client-secret&quot;,
    base_url=f&quot;{ROOT_URL}{MOUNT_PREFIX}&quot;,  # Operational endpoints under prefix
    # issuer_url defaults to base_url - path-aware discovery works automatically
)</code></pre><p>创建 MCP 应用程序，生成指定路径的操作路径：</p><details class="mcp-en"><summary>英文对照</summary><p>Create the MCP app, which generates operational routes at the specified path:</p></details><p><code>python</code></p><pre><code>mcp = FastMCP(&quot;Protected Server&quot;, auth=auth)
mcp_app = mcp.http_app(path=MCP_PATH)</code></pre><p>从认证提供者那里获取发现路线。 <code>mcp_path</code> 参数应该与创建 MCP app时所用的路径相匹配：</p><details class="mcp-en"><summary>英文对照</summary><p>Retrieve the discovery routes from the auth provider. The <code>mcp_path</code> argument should match the path used when creating the MCP app:</p></details><p><code>python</code></p><pre><code>well_known_routes = auth.get_well_known_routes(mcp_path=MCP_PATH)</code></pre><p>终于，把一切装上 Starlette 应用，在根和根上有发现路径 MCP 前缀下的应用程序：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, mount everything in the Starlette app with discovery routes at root and the MCP app under the prefix:</p></details><p><code>python</code></p><pre><code>app = Starlette(
    routes=[
        *well_known_routes,  # Discovery routes at root level
        Mount(MOUNT_PREFIX, app=mcp_app),  # Operational routes under prefix
    ],
    lifespan=mcp_app.lifespan,
)</code></pre><p>此配置生成以下 URL 结构：</p><details class="mcp-en"><summary>英文对照</summary><p>This configuration produces the following URL structure:</p></details><p>- MCP 终点： <code>http://localhost:8000/api/mcp</code></p><details class="mcp-en"><summary>英文对照</summary><p>- MCP endpoint: <code>http://localhost:8000/api/mcp</code></p></details><p>- OAuth 授权： <code>http://localhost:8000/api/authorize</code></p><details class="mcp-en"><summary>英文对照</summary><p>- OAuth authorization: <code>http://localhost:8000/api/authorize</code></p></details><p>- OAuth 回调： <code>http://localhost:8000/api/auth/callback</code></p><details class="mcp-en"><summary>英文对照</summary><p>- OAuth callback: <code>http://localhost:8000/api/auth/callback</code></p></details><p>- 授权服务器元数据： <code>http://localhost:8000/.well-known/oauth-authorization-server/api</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Authorization server metadata: <code>http://localhost:8000/.well-known/oauth-authorization-server/api</code></p></details><p>- 受保护资源元数据： <code>http://localhost:8000/.well-known/oauth-protected-resource/api/mcp</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Protected resource metadata: <code>http://localhost:8000/.well-known/oauth-protected-resource/api/mcp</code></p></details><p>两种发现端点每 RFC 8414 和 RFC 9728 使用路径感知URL，匹配 <code>base_url</code> 路径。</p><details class="mcp-en"><summary>英文对照</summary><p>Both discovery endpoints use path-aware URLs per RFC 8414 and RFC 9728, matching the <code>base_url</code> path.</p></details><h3 id="完整示例" tabindex="-1">完整示例 <a class="header-anchor" href="#完整示例" aria-label="Permalink to &quot;完整示例&quot;">​</a></h3><p>下面是一个完整的工作例子，显示所有块在一起：</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s a complete working example showing all the pieces together:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.github import GitHubProvider
from starlette.applications import Starlette
from starlette.routing import Mount
import uvicorn

# Define routing structure
ROOT_URL = &quot;http://localhost:8000&quot;
MOUNT_PREFIX = &quot;/api&quot;
MCP_PATH = &quot;/mcp&quot;

# Create OAuth provider
auth = GitHubProvider(
    client_id=&quot;your-client-id&quot;,
    client_secret=&quot;your-client-secret&quot;,
    base_url=f&quot;{ROOT_URL}{MOUNT_PREFIX}&quot;,
    # issuer_url defaults to base_url - path-aware discovery works automatically
)

# Create MCP server
mcp = FastMCP(&quot;Protected Server&quot;, auth=auth)

@mcp.tool
def analyze(data: str) -&gt; dict:
    return {&quot;result&quot;: f&quot;Analyzed: {data}&quot;}

# Create MCP app
mcp_app = mcp.http_app(path=MCP_PATH)

# Get discovery routes for root level
well_known_routes = auth.get_well_known_routes(mcp_path=MCP_PATH)

# Assemble the application
app = Starlette(
    routes=[
        *well_known_routes,
        Mount(MOUNT_PREFIX, app=mcp_app),
    ],
    lifespan=mcp_app.lifespan,
)

if __name__ == &quot;__main__&quot;:
    uvicorn.run(app, host=&quot;0.0.0.0&quot;, port=8000)</code></pre><p>关于 OAuth 认证的更多细节，参见认证指南。</p><details class="mcp-en"><summary>英文对照</summary><p>For more details on OAuth authentication, see the Authentication guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/authentication.html">身份认证</a></p><h2 id="生产部署" tabindex="-1">生产部署 <a class="header-anchor" href="#生产部署" aria-label="Permalink to &quot;生产部署&quot;">​</a></h2><h3 id="与-uvicorn-一起运行" tabindex="-1">与 Uvicorn 一起运行 <a class="header-anchor" href="#与-uvicorn-一起运行" aria-label="Permalink to &quot;与 Uvicorn 一起运行&quot;">​</a></h3><p>部署到生产时，会希望优化你的服务器，以达到性能和可靠性。 Uvicorn 提供了几种提高服务器能力的选项：</p><details class="mcp-en"><summary>英文对照</summary><p>When deploying to production, you&#39;ll want to optimize your server for performance and reliability. Uvicorn provides several options to improve your server&#39;s capabilities:</p></details><p><code>bash</code></p><pre><code># Run with basic configuration
uvicorn app:app --host 0.0.0.0 --port 8000

# Run with multiple workers for production (requires stateless mode - see below)
uvicorn app:app --host 0.0.0.0 --port 8000 --workers 4</code></pre><h3 id="水平缩放" tabindex="-1">水平缩放 <a class="header-anchor" href="#水平缩放" aria-label="Permalink to &quot;水平缩放&quot;">​</a></h3><p><strong>引入版本</strong>　2.10.2</p><p>当部署 FastMCP 在一个负载平衡器或运行多个服务器实例时，需要了解HTTP传输如何处理会话并适当配置您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>When deploying FastMCP behind a load balancer or running multiple server instances, you need to understand how the HTTP transport handles sessions and configure your server appropriately.</p></details><h4 id="理解会议" tabindex="-1">理解会议 <a class="header-anchor" href="#理解会议" aria-label="Permalink to &quot;理解会议&quot;">​</a></h4><p>默认情况下， FastMCP 的 Streamable HTTP 传输维持服务器侧会话。 一次会话会保留服务器保存的上下文，它覆盖同一客户端的多个请求，它携带着握手时代的后通道，服务器启动的请求如引出推倒。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, FastMCP&#39;s Streamable HTTP transport maintains server-side sessions. A session holds the context a server keeps across multiple requests from the same client, and it carries the handshake-era back-channel that server-initiated requests like elicitation push down.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/elicitation.html">向用户征询输入</a></p><p>这对单人部署来说是完全可行的。 然而，会话存储在每一个服务器实例的内存中，这在水平缩放时会产生挑战。</p><details class="mcp-en"><summary>英文对照</summary><p>This works perfectly for single-instance deployments. However, sessions are stored in memory on each server instance, which creates challenges when scaling horizontally.</p></details><h4 id="没有无状态模式" tabindex="-1">没有无状态模式 <a class="header-anchor" href="#没有无状态模式" aria-label="Permalink to &quot;没有无状态模式&quot;">​</a></h4><p>当运行一个负载平衡器(Traefik, nginx, HAProxy, Kubernetes) 后面的多个服务器实例时，同一客户端的请求可能会被路由到不同的实例：</p><details class="mcp-en"><summary>英文对照</summary><p>When running multiple server instances behind a load balancer (Traefik, nginx, HAProxy, Kubernetes, etc.), requests from the same client may be routed to different instances:</p></details><p>1. 客户端连接到实例 A – 实例 A 创建的会话</p><details class="mcp-en"><summary>英文对照</summary><p>1. Client connects to Instance A → session created on Instance A</p></details><p>2. 下一个请求路径到实例 B ~会话不存在 ~ 请求失败 ~</p><details class="mcp-en"><summary>英文对照</summary><p>2. Next request routes to Instance B → session doesn&#39;t exist → request fails</p></details><p>你可能期望粘滞的会话(会议亲和)来解决这一点，但它们并不可靠地与客户 MCP 合作。</p><details class="mcp-en"><summary>英文对照</summary><p>You might expect sticky sessions (session affinity) to solve this, but they don&#39;t work reliably with MCP clients.</p></details><p><strong>警告</strong></p><p>为什么粘性会话没有效果：大多数 MCP 客户端——包括Cursor和 Claude Code ——使用内部 <code>fetch()</code> ，不正确转发 <code>Set-Cookie</code> 头。 没有饼干，负载平衡器无法识别哪个实例应该处理后续的请求。 这是这些客户端如何执行HTTP的一个限制，而不是你可以用负载平衡器配置来修正的东西。</p><details class="mcp-en"><summary>英文对照</summary><p>Why sticky sessions don&#39;t work: Most MCP clients—including Cursor and Claude Code—use <code>fetch()</code> internally and don&#39;t properly forward <code>Set-Cookie</code> headers. Without cookies, load balancers can&#39;t identify which instance should handle subsequent requests. This is a limitation in how these clients implement HTTP, not something you can fix with load balancer configuration.</p></details><h4 id="启用无状态模式" tabindex="-1">启用无状态模式 <a class="header-anchor" href="#启用无状态模式" aria-label="Permalink to &quot;启用无状态模式&quot;">​</a></h4><p>对于水平级部署，启用无状态的HTTP模式。 在无状态模式下，每项请求都创造了新的传输环境，从而完全不需要会议亲和。</p><details class="mcp-en"><summary>英文对照</summary><p>For horizontally scaled deployments, enable stateless HTTP mode. In stateless mode, each request creates a fresh transport context, eliminating the need for session affinity entirely.</p></details><p>备选案文1:via <code>http_app()</code></p><details class="mcp-en"><summary>英文对照</summary><p>Option 1: Via <code>http_app()</code></p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

@mcp.tool
def process(data: str) -&gt; str:
    return f&quot;Processed: {data}&quot;

app = mcp.http_app(stateless_http=True)</code></pre><p>备选案文2:via <code>run()</code></p><details class="mcp-en"><summary>英文对照</summary><p>Option 2: Via <code>run()</code></p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;My Server&quot;)

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, stateless_http=True)</code></pre><p>备选办法3:环境变数</p><details class="mcp-en"><summary>英文对照</summary><p>Option 3: Via environment variable</p></details><p><code>bash</code></p><pre><code>FASTMCP_STATELESS_HTTP=true uvicorn app:app --host 0.0.0.0 --port 8000 --workers 4</code></pre><h3 id="环境变量" tabindex="-1">环境变量 <a class="header-anchor" href="#环境变量" aria-label="Permalink to &quot;环境变量&quot;">​</a></h3><p>生产部署绝不应当像API密钥或认证符一样硬码敏感信息。 相反，使用环境变量来配置运行时的服务器。 这可以保持您的代码安全，并使得可以很容易地将相同的代码部署到不同的环境，配置不同。</p><details class="mcp-en"><summary>英文对照</summary><p>Production deployments should never hardcode sensitive information like API keys or authentication tokens. Instead, use environment variables to configure your server at runtime. This keeps your code secure and makes it easy to deploy the same code to different environments with different configurations.</p></details><p>以下是使用静态符号认证促进发展的例子(建议制作 OAuth ): 使用静态符号认证开发的，使用静态符号认证的，使用静态符号认证开发的，使用静态符号认证的，使用静态符符符符号认证开发( OAuth 建议制作):</p><details class="mcp-en"><summary>英文对照</summary><p>Here&#39;s an example using static token authentication for development (OAuth is recommended for production):</p></details><p><code>python</code></p><pre><code>import os
from fastmcp import FastMCP
from fastmcp.server.auth import StaticTokenVerifier

# Read configuration from environment
auth_token = os.environ.get(&quot;MCP_AUTH_TOKEN&quot;)
if auth_token:
    auth = StaticTokenVerifier(tokens={auth_token: {&quot;sub&quot;: &quot;admin&quot;, &quot;client_id&quot;: &quot;cli&quot;}})
    mcp = FastMCP(&quot;Production Server&quot;, auth=auth)
else:
    mcp = FastMCP(&quot;Production Server&quot;)

app = mcp.http_app()</code></pre><p>将您的秘密安全地存储在环境变量中：</p><details class="mcp-en"><summary>英文对照</summary><p>Deploy with your secrets safely stored in environment variables:</p></details><p><code>bash</code></p><pre><code>MCP_AUTH_TOKEN=secret uvicorn app:app --host 0.0.0.0 --port 8000</code></pre><h3 id="oauth-托肯安保" tabindex="-1">OAuth 托肯安保 <a class="header-anchor" href="#oauth-托肯安保" aria-label="Permalink to &quot;OAuth 托肯安保&quot;">​</a></h3><p><strong>引入版本</strong>　2.13.0</p><p>如果你使用 OAuth 代理， FastMCP 向客户发布自己的JWT代币，而不是转发上游提供商代币。 这保持了适当的 OAuth 2.0 符号边界。</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re using the OAuth Proxy, FastMCP issues its own JWT tokens to clients instead of forwarding upstream provider tokens. This maintains proper OAuth 2.0 token boundaries.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><p>默认行为( 仅开发):</p><details class="mcp-en"><summary>英文对照</summary><p>Default Behavior (Development Only):</p></details><p>默认情况下， FastMCP 在每个平台上自动以同样的方式管理密码密钥：签名密钥是决定性的，从你的 OAuth 客户端密钥中衍生出来，因此只要密钥不变，它就能在服务器重启中存活下来。 仅适合开发和当地测试。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, FastMCP automatically manages cryptographic keys the same way on every platform: the signing key is deterministically derived from your OAuth client secret, so it survives server restarts as long as the secret doesn&#39;t change. Suitable only for development and local testing.</p></details><p>这种自动办法对发展是方便的，但不适合生产部署。</p><details class="mcp-en"><summary>英文对照</summary><p>This automatic approach is convenient for development but not suitable for production deployments.</p></details><p>用于生产：</p><details class="mcp-en"><summary>英文对照</summary><p>For Production:</p></details><p>制作需要明确的密钥管理，以确保令牌在重启后存活下来，并可在多个服务器实例中共享。 这需要以下两件事共同工作：</p><details class="mcp-en"><summary>英文对照</summary><p>Production requires explicit key management to ensure tokens survive restarts and can be shared across multiple server instances. This requires the following two things working together:</p></details><p>1. JWT 明确签名给客户端的签名令牌的密钥</p><details class="mcp-en"><summary>英文对照</summary><p>1. Explicit JWT signing key for signing tokens issued to clients</p></details><p>2. 持续网络可访问存储上游信号(被包装在 <code>FernetEncryptionWrapper</code> 中，以便在休息时加密敏感数据)</p><details class="mcp-en"><summary>英文对照</summary><p>2. Persistent network-accessible storage for upstream tokens (wrapped in <code>FernetEncryptionWrapper</code> to encrypt sensitive data at rest)</p></details><p>配置( O):</p><details class="mcp-en"><summary>英文对照</summary><p>Configuration:</p></details><p>Redis 以下例子要求可选 Redis 依赖性：</p><details class="mcp-en"><summary>英文对照</summary><p>The Redis example below requires the optional Redis dependency:</p></details><p><code>bash</code></p><pre><code>pip install &quot;py-key-value-aio[redis]&quot;</code></pre><p>见 Redis 存储以获取更多配置选项。</p><details class="mcp-en"><summary>英文对照</summary><p>See Redis storage for more configuration options.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/storage-backends.html">存储后端</a></p><p>在您的认证提供者中添加两个参数：</p><details class="mcp-en"><summary>英文对照</summary><p>Add two parameters to your auth provider:</p></details><p><code>python</code></p><pre><code>import os

from cryptography.fernet import Fernet
from key_value.aio.stores.redis import RedisStore
from key_value.aio.wrappers.encryption import FernetEncryptionWrapper

from fastmcp.server.auth.providers.github import GitHubProvider

auth = GitHubProvider(
    client_id=os.environ[&quot;GITHUB_CLIENT_ID&quot;],
    client_secret=os.environ[&quot;GITHUB_CLIENT_SECRET&quot;],
    jwt_signing_key=os.environ[&quot;JWT_SIGNING_KEY&quot;],
    client_storage=FernetEncryptionWrapper(
        key_value=RedisStore(host=&quot;redis.example.com&quot;, port=6379),
        fernet=Fernet(os.environ[&quot;STORAGE_ENCRYPTION_KEY&quot;])
    ),
    base_url=&quot;https://your-server.com&quot;  # use HTTPS
)</code></pre><p>生产需要两种参数。 没有明确的签名密钥，则信使会用从客户端密钥中衍生出来的密钥签名，因此旋转客户端密钥会使每一个发行的信使无效。 没有持续的存储，信使是服务器的本地化，并且不会被信任到主机之间。 将您的存储后端包装在 <code>FernetEncryptionWrapper</code> 中，以在休息时加密敏感 OAuth 符号 -不加密，符号以普通文本存储。</p><details class="mcp-en"><summary>英文对照</summary><p>Both parameters are required for production. Without an explicit signing key, tokens are signed with a key derived from the client secret, so rotating the client secret invalidates every issued token. Without persistent storage, tokens are local to the server and won&#39;t be trusted across hosts. Wrap your storage backend in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without encryption, tokens are stored in plaintext.</p></details><p>关于代号架构和密钥管理的更多细节，参见 OAuth 代理密钥和存储管理。</p><details class="mcp-en"><summary>英文对照</summary><p>For more details on the token architecture and key management, see OAuth Proxy Key and Storage Management.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><h2 id="反转代理-nginx" tabindex="-1">反转代理( nginx) <a class="header-anchor" href="#反转代理-nginx" aria-label="Permalink to &quot;反转代理( nginx)&quot;">​</a></h2><p>在生产中，你一般会运行你的 FastMCP 服务器在像nginx这样的逆向代理后。 一个反向代理提供TLS终止，基于域的路由，静态文件服务，以及互联网与您的应用程序之间的额外安全层。</p><details class="mcp-en"><summary>英文对照</summary><p>In production, you&#39;ll typically run your FastMCP server behind a reverse proxy like nginx. A reverse proxy provides TLS termination, domain-based routing, static file serving, and an additional layer of security between the internet and your application.</p></details><h3 id="运行-fastmcp-作为-linux-服务" tabindex="-1">运行 FastMCP 作为 Linux 服务 <a class="header-anchor" href="#运行-fastmcp-作为-linux-服务" aria-label="Permalink to &quot;运行 FastMCP 作为 Linux 服务&quot;">​</a></h3><p>在配置 nginx 之前，您需要您的 FastMCP 服务器作为背景服务运行。 一个系统化的单元文件确保您的服务器在失败时自动启动并重新启动。</p><details class="mcp-en"><summary>英文对照</summary><p>Before configuring nginx, you need your FastMCP server running as a background service. A systemd unit file ensures your server starts automatically and restarts on failure.</p></details><p>创建文件于 <code>/etc/systemd/system/fastmcp.service</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Create a file at <code>/etc/systemd/system/fastmcp.service</code>:</p></details><p><code>ini</code></p><pre><code>[Unit]
Description=FastMCP Server
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/opt/fastmcp
ExecStart=/opt/fastmcp/.venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
Restart=always
RestartSec=5
Environment=&quot;PATH=/opt/fastmcp/.venv/bin&quot;

[Install]
WantedBy=multi-user.target</code></pre><p>启用并启动服务：</p><details class="mcp-en"><summary>英文对照</summary><p>Enable and start the service:</p></details><p><code>bash</code></p><pre><code>sudo systemctl daemon-reload
sudo systemctl enable fastmcp
sudo systemctl start fastmcp</code></pre><p>这假设您的ASGI应用程序在 <code>/opt/fastmcp/app.py</code> 中，虚拟环境在 <code>/opt/fastmcp/.venv</code> . 调整路径以匹配您的部署布局。</p><details class="mcp-en"><summary>英文对照</summary><p>This assumes your ASGI application is in <code>/opt/fastmcp/app.py</code> with a virtual environment at <code>/opt/fastmcp/.venv</code>. Adjust paths to match your deployment layout.</p></details><h3 id="nginx-配置-r" tabindex="-1">nginx 配置( R) <a class="header-anchor" href="#nginx-配置-r" aria-label="Permalink to &quot;nginx 配置( R)&quot;">​</a></h3><p>FastMCP 的 Streamable HTTP 运算使用Server-Sent Events(SSE)进行流化响应。 这需要特定的 nginx 设置来防止缓冲断开事件流。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP&#39;s Streamable HTTP transport uses Server-Sent Events (SSE) for streaming responses. This requires specific nginx settings to prevent buffering from breaking the event stream.</p></details><p>创建站点配置： <code>/etc/nginx/sites-available/fastmcp</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Create a site configuration at <code>/etc/nginx/sites-available/fastmcp</code>:</p></details><p><code>nginx</code></p><pre><code>server {
    listen 80;
    server_name mcp.example.com;

    # Redirect HTTP to HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name mcp.example.com;

    ssl_certificate /etc/letsencrypt/live/mcp.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/mcp.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Connection &#39;&#39;;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Required for SSE (Server-Sent Events) streaming
        proxy_buffering off;
        proxy_cache off;

        # Allow long-lived connections for streaming responses
        proxy_read_timeout 300s;
        proxy_send_timeout 300s;
    }
}</code></pre><p>启用站点并重新装入 nginx:</p><details class="mcp-en"><summary>英文对照</summary><p>Enable the site and reload nginx:</p></details><p><code>bash</code></p><pre><code>sudo ln -s /etc/nginx/sites-available/fastmcp /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx</code></pre><p>您的 FastMCP 服务器现在可在 <code>https://mcp.example.com/mcp</code> 访问。</p><details class="mcp-en"><summary>英文对照</summary><p>Your FastMCP server is now accessible at <code>https://mcp.example.com/mcp</code>.</p></details><p><strong>警告</strong></p><p>SSE缓冲是最常见的问题。 如果客户端连接但从未收到流回(进度更新，工具结果)，验证 <code>proxy_buffering off</code> 设置。 没有它，nginx会缓冲整个SSE流，只有在连接关闭时才交付，这中断了实时的通信。</p><details class="mcp-en"><summary>英文对照</summary><p>SSE buffering is the most common issue. If clients connect but never receive streaming responses (progress updates, tool results), verify that <code>proxy_buffering off</code> is set. Without it, nginx buffers the entire SSE stream and delivers it only when the connection closes, which breaks real-time communication.</p></details><h3 id="主要考虑因素" tabindex="-1">主要考虑因素 <a class="header-anchor" href="#主要考虑因素" aria-label="Permalink to &quot;主要考虑因素&quot;">​</a></h3><p>当部署 FastMCP 在反向代理后，记住这些点：</p><details class="mcp-en"><summary>英文对照</summary><p>When deploying FastMCP behind a reverse proxy, keep these points in mind:</p></details><p>- 禁用缓冲：SSE需要 <code>proxy_buffering off</code> ，所以事件立即到达客户端。 这是最重要的一个环境。</p><details class="mcp-en"><summary>英文对照</summary><p>- Disable buffering: SSE requires <code>proxy_buffering off</code> so events reach clients immediately. This is the single most important setting.</p></details><p>- 增加超时：默认nginx <code>proxy_read_timeout</code> 是60秒。 长跑 MCP 工具会导致连接下降。 设定超时时间，时间至少为300秒，或者在工具运行时间更长时，时间更长。 对于可能超过任何超时的工具，使用SSE Polling优雅地处理代理断开。</p><details class="mcp-en"><summary>英文对照</summary><p>- Increase timeouts: The default nginx <code>proxy_read_timeout</code> is 60 seconds. Long-running MCP tools will cause the connection to drop. Set timeouts to at least 300 seconds, or higher if your tools run longer. For tools that may exceed any timeout, use SSE Polling to gracefully handle proxy disconnections.</p></details><p>- 使用 HTTP/1.1: set <code>proxy_http_version 1.1</code> 和 <code>proxy_set_header Connection &#39;&#39;</code> ，以便在 nginx 和您的服务器之间实现保持- 保持连接。 清除 <code>Connection</code> 头可以防止客户端发送 <code>Connection: close</code> 到您的上游，这将打破 SSE 流。 两种设置都需要适当的SSE支持。</p><details class="mcp-en"><summary>英文对照</summary><p>- Use HTTP/1.1: Set <code>proxy_http_version 1.1</code> and <code>proxy_set_header Connection &#39;&#39;</code> to enable keep-alive connections between nginx and your server. Clearing the <code>Connection</code> header prevents clients from sending <code>Connection: close</code> to your upstream, which would break SSE streams. Both settings are required for proper SSE support.</p></details><p>-前置头：通过 <code>X-Forwarded-For</code> 和 <code>X-Forwarded-Proto</code> ，所以你的 FastMCP 服务器可以确定真正的客户端IP和协议。 这对记录和 OAuth 重定向URL很重要。</p><details class="mcp-en"><summary>英文对照</summary><p>- Forward headers: Pass <code>X-Forwarded-For</code> and <code>X-Forwarded-Proto</code> so your FastMCP server can determine the real client IP and protocol. This is important for logging and for OAuth redirect URLs.</p></details><p>- TLS终止：让nginx处理 TLS 证书(例如通过Let&#39;s Enterprotect with Certbot). 您的 FastMCP 服务器可以运行在 Plain HTTP 内部。</p><details class="mcp-en"><summary>英文对照</summary><p>- TLS termination: Let nginx handle TLS certificates (e.g., via Let&#39;s Encrypt with Certbot). Your FastMCP server can then run on plain HTTP internally.</p></details><h3 id="挂载在路径前缀下" tabindex="-1">挂载在路径前缀下 <a class="header-anchor" href="#挂载在路径前缀下" aria-label="Permalink to &quot;挂载在路径前缀下&quot;">​</a></h3><p>如果您想要您的 MCP 服务器在像 <code>https://example.com/api/mcp</code> 这样的子路径可用，而不是在根域，请调整 nginx <code>location</code> 块：</p><details class="mcp-en"><summary>英文对照</summary><p>If you want your MCP server available at a subpath like <code>https://example.com/api/mcp</code> instead of at the root domain, adjust the nginx <code>location</code> block:</p></details><p><code>nginx</code></p><pre><code>location /api/ {
    proxy_pass http://127.0.0.1:8000/;
    proxy_http_version 1.1;
    proxy_set_header Connection &#39;&#39;;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;

    # Required for SSE streaming
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 300s;
    proxy_send_timeout 300s;
}</code></pre><p>注意 <code>location /api/</code> 和 <code>proxy_pass http://127.0.0.1:8000/</code> 上的后缀 <code>/</code> ——这保证了nginx在转发到您的服务器前将 <code>/api</code> 前缀剥离。</p><details class="mcp-en"><summary>英文对照</summary><p>Note the trailing <code>/</code> on both <code>location /api/</code> and <code>proxy_pass http://127.0.0.1:8000/</code> — this ensures nginx strips the <code>/api</code> prefix before forwarding to your server.</p></details><p>如果您服务于遗留的SSE传输方式，也设置 Uvicorn 的 <code>root_path</code> 到剥离的前缀 ( <code>--root-path /api</code> ，或 <code>uvicorn_config={&quot;root_path&quot;: &quot;/api&quot;}</code> 与 <code>mcp.run()</code> )，所以服务器广告其消息端点为 <code>/api/messages/</code> . 仅在代理剥离前缀时设置 <code>root_path</code> :直接连接到服务器的客户端使用 <code>root_path</code> 设定两次获得前缀和一个404.</p><details class="mcp-en"><summary>英文对照</summary><p>If you serve the legacy SSE transport this way, also set Uvicorn&#39;s <code>root_path</code> to the stripped prefix (<code>--root-path /api</code>, or <code>uvicorn_config={&quot;root_path&quot;: &quot;/api&quot;}</code> with <code>mcp.run()</code>) so the server advertises its message endpoint as <code>/api/messages/</code>. Only set <code>root_path</code> when a proxy strips the prefix: a client that connects directly to a server with <code>root_path</code> set gets the prefix twice and a 404.</p></details><p>如果您使用 OAuth 认证并带有挂载前缀，请参见挂载认证服务器的额外配置。</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re using OAuth authentication with a mount prefix, see Mounting Authenticated Servers for additional configuration.</p></details><h2 id="测试您的部署" tabindex="-1">测试您的部署 <a class="header-anchor" href="#测试您的部署" aria-label="Permalink to &quot;测试您的部署&quot;">​</a></h2><p>一旦您的服务器被部署，请用 URL 连接到它的 URL FastMCP 客户端可以确认它可以到达，并列出您期望的工具。 为了测试你的服务器在代码中的行为，参见Testing.</p><details class="mcp-en"><summary>英文对照</summary><p>Once your server is deployed, connect to its URL with the FastMCP client to confirm it is reachable and lists the tools you expect. To test your server&#39;s behavior in code, see Testing.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/client.html">FastMCP 客户端</a> · <a href="/LearnAgent/mcp/fastmcp/servers/testing.html">测试 FastMCP 服务器</a></p><h2 id="正在托管您的服务器" tabindex="-1">正在托管您的服务器 <a class="header-anchor" href="#正在托管您的服务器" aria-label="Permalink to &quot;正在托管您的服务器&quot;">​</a></h2><p>这个指南已经向您展示了如何创建一个 HTTP-访问 MCP 服务器，但您仍然需要一个托管提供者，才能在互联网上提供。 您的 FastMCP 服务器可以在支持 Python 网络应用程序的任何地方运行：</p><details class="mcp-en"><summary>英文对照</summary><p>This guide has shown you how to create an HTTP-accessible MCP server, but you&#39;ll still need a hosting provider to make it available on the internet. Your FastMCP server can run anywhere that supports Python web applications:</p></details><p>- Cloud VM(AWS EC2，谷歌计算引擎，Azure VM)</p><details class="mcp-en"><summary>英文对照</summary><p>- Cloud VMs (AWS EC2, Google Compute Engine, Azure VMs)</p></details><p>- 容器平台(云层运行、容器实例、ECS)</p><details class="mcp-en"><summary>英文对照</summary><p>- Container platforms (Cloud Run, Container Instances, ECS)</p></details><p>- 服务平台(Railway、Render、Vercel)</p><details class="mcp-en"><summary>英文对照</summary><p>- Platform-as-a-Service (Railway, Render, Vercel)</p></details><p>- 边缘平台 ( Cloudflare 工作进程)</p><details class="mcp-en"><summary>英文对照</summary><p>- Edge platforms (Cloudflare Workers)</p></details><p>- 库伯内特集群(自我管理或管理)</p><details class="mcp-en"><summary>英文对照</summary><p>- Kubernetes clusters (self-managed or managed)</p></details><p>关键要求是 Python 3.11+支持和暴露HTTP端口的能力。 大多数提供者会要求您按照他们的部署格式来包装您的服务器(requestments.txt,Dockerfile等). 关于管理，零配置部署，参见 FastMCP Gateway.</p><details class="mcp-en"><summary>英文对照</summary><p>The key requirements are Python 3.11+ support and the ability to expose an HTTP port. Most providers will require you to package your server (requirements.txt, Dockerfile, etc.) according to their deployment format. For managed, zero-configuration deployment, see FastMCP Gateway.</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/fastmcp-gateway.html">FastMCP Gateway</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,548)])])}const h=t(r,[["render",n]]);export{u as __pageData,h as default};
