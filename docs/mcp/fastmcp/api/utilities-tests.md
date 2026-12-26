---
title: "fastmcp.utilities.tests"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.tests

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-tests.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-tests)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.utilities.ests 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.tests module.</p></details>

## 函数

### `temporary_settings`

`python`

<pre v-pre><code>temporary_settings(**kwargs: Any)</code></pre>

<p v-pre>暂时超载 FastMCP 设置值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Temporarily override FastMCP setting values.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>kwargs</code> :要覆盖的设置，包括嵌套设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: The settings to override, including nested settings.</p></details>

### `run_server_in_process`

`python`

<pre v-pre><code>run_server_in_process(server_fn: Callable[..., None], *args: Any, **kwargs: Any) -&gt; Generator[str, None, None]</code></pre>

<p v-pre>运行一个 FastMCP 服务器的上下文管理器在单独的进程中返回服务器URL. 当上下文管理器退出时，服务器进程会被杀死。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Context manager that runs a FastMCP server in a separate process and returns the server URL. When the context manager is exited, the server process is killed.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_fn</code> :运行一个 FastMCP 服务器的函数。 FastMCP 服务器不能被腌制，所以我们需要一个创建和运行一个功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_fn</code>: The function that runs a FastMCP server. FastMCP servers are not pickleable, so we need a function that creates and runs one.</p></details>

<p v-pre>- <code>*args</code> :传递给服务器函数的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>*args</code>: Arguments to pass to the server function.</p></details>

<p v-pre>- <code>provide_host_and_port</code> :是否向服务器提供主机和端口作为kwargs的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>provide_host_and_port</code>: Whether to provide the host and port to the server function as kwargs.</p></details>

<p v-pre>- <code>host</code> :主机将服务器绑定到(默认\:"127.0.0.1").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>: Host to bind the server to (default\: "127.0.0.1").</p></details>

<p v-pre>- <code>port</code> :将服务器绑定到(默认\:找到可用的端口)的端口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port to bind the server to (default\: find available port).</p></details>

<p v-pre>- <code>kwargs</code> :要传递到服务器函数的关键词参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: Keyword arguments to pass to the server function.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The server URL.</p></details>

### `run_server_async`

`python`

<pre v-pre><code>run_server_async(server: FastMCP, port: int | None = None, transport: Literal['http', 'streamable-http', 'sse'] = 'http', path: str = '/mcp', host: str = '127.0.0.1') -&gt; AsyncGenerator[str, None]</code></pre>

<p v-pre>在真实端口上启动一个 FastMCP 服务器作为Ayncio任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start a FastMCP server on a real port as an asyncio task.</p></details>

<p v-pre>这运行了当前进程中的真正的乌维克纳服务器，绑定在真正的TCP端口上，并输出其URL. 当测试中的行为是真实的关于网络时使用它——真正的套接字，TLS，或者一个服务器，它必须被进程内客户端以外的东西所达到。 否则更喜欢 <code>asgi_client</code> 或 <code>asgi_server</code> ，它们可以进行相同的HTTP堆栈，而不绑定一个端口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This runs a real uvicorn server in the current process, bound to a real TCP port, and yields its URL. Use it when the behaviour under test is genuinely about the network — real sockets, TLS, or a server that must be reachable by something other than an in-process client. Otherwise prefer <code>asgi_client</code> or <code>asgi_server</code>, which exercise the same HTTP stack without binding a port.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : FastMCP 服务器实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: FastMCP server instance</p></details>

<p v-pre>- <code>port</code> : 绑定的端口( 默认\: 找到可用的端口)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port to bind to (default\: find available port)</p></details>

<p v-pre>- <code>transport</code> :传输类型(“http”、“流式http”或“sse”)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport type ("http", "streamable-http", or "sse")</p></details>

<p v-pre>- <code>path</code> :服务器的URL路径(默认\:"/mcp")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: URL path for the server (default\: "/mcp")</p></details>

<p v-pre>- <code>host</code> : host to compond (default\: "127.0.0.1") (默认值)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>: Host to bind to (default\: "127.0.0.1")</p></details>

### `asgi_server`

`python`

<pre v-pre><code>asgi_server(server: FastMCP, transport: Literal['http', 'streamable-http', 'sse'] = 'http', path: str | None = None, **http_app_kwargs: Any) -&gt; AsyncGenerator[ASGIServer, None]</code></pre>

<p v-pre>服务于 FastMCP 服务器的 HTTP app在进程，没有套接字和乌维克纳。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serve a FastMCP server's HTTP app in-process, with no socket and no uvicorn.</p></details>

<p v-pre>这是测试一个 FastMCP 服务器通过HTTP的最快方式。 服务器的真 Starlette app 以 <code>http_app()</code> 构建，并且其生命周期开始，然后每个请求都会在当前事件循环上直接发送到应用程序中。 跳过端口绑定，uvicorn 启动和连接设置完全，同时仍然行使 HTTP 堆栈的完整功能：中间软件、 认证、会话管理和 SSE 流线运行都和生产时一样运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the fastest way to test a FastMCP server over HTTP. The server's real Starlette app is built with <code>http_app()</code> and its lifespan is started, then every request is dispatched directly into the app on the current event loop. That skips port binding, uvicorn startup and connection setup entirely, while still exercising the full HTTP stack: middleware, authentication, session management and SSE streaming all run exactly as they do in production.</p></details>

<p v-pre>当几个测试共享一个服务器但每个服务器都需要自己的客户端时，将这个作为固定器使用。 单测试， <code>asgi_client</code> 一步内将一个连接的客户端交给你。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this as a fixture when several tests share one server but each needs its own client. For a single test, <code>asgi_client</code> hands you a connected client in one step.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : FastMCP 服务器实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: FastMCP server instance.</p></details>

<p v-pre>- <code>transport</code> :传输类型("http","流体-http"，或"sse").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport type ("http", "streamable-http", or "sse").</p></details>

<p v-pre>- <code>path</code> :服务器的URL路径(默认为SSE的"/mcp"，或"/sse").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: URL path for the server (defaults to "/mcp", or "/sse" for SSE).</p></details>

<p v-pre>- <code>http_app_kwargs</code> :向 <code>server.http_app()</code> 转交了补充论点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>http_app_kwargs</code>: Additional arguments forwarded to <code>server.http_app()</code>.</p></details>

### `asgi_client`

`python`

<pre v-pre><code>asgi_client(server: FastMCP, transport: Literal['http', 'streamable-http', 'sse'] = 'http', path: str | None = None, **client_kwargs: Any) -&gt; AsyncGenerator[Client, None]</code></pre>

<p v-pre>服务一个 FastMCP 服务器，通过HTTP在进程，并生成一个连接 <code>Client</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serve a FastMCP server over HTTP in-process and yield a connected <code>Client</code>.</p></details>

<p v-pre>这是在真实的HTTP堆栈上测试服务器的最短路径。 服务器的 Starlette 应用程序是构建和启动的，请求会直接在当前的事件循环上发送到它——没有端口，没有乌维克，没有子进程——但是中间软件，认证，会话管理和SSE流都表现得像生产中一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the shortest path to testing a server over a real HTTP stack. The server's Starlette app is built and started, and requests are dispatched straight into it on the current event loop — no port, no uvicorn, no subprocess — but middleware, authentication, session management and SSE streaming all behave as in production.</p></details>

<p v-pre>达到 <code>asgi_server</code> ，相反当一个固定必须服务于每个建立自己客户端的几个测试，或者当一个测试需要原始的HTTP访问该应用时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reach for <code>asgi_server</code> instead when a fixture must serve several tests that each build their own client, or when a test needs raw HTTP access to the app.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : FastMCP 服务器实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: FastMCP server instance.</p></details>

<p v-pre>- <code>transport</code> :传输类型("http","流体-http"，或"sse").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport type ("http", "streamable-http", or "sse").</p></details>

<p v-pre>- <code>path</code> :服务器的URL路径(默认为SSE的"/mcp"，或"/sse").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: URL path for the server (defaults to "/mcp", or "/sse" for SSE).</p></details>

<p v-pre>- <code>headers</code> :HTTP头随每个请求一起发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>headers</code>: HTTP headers to send with every request.</p></details>

<p v-pre>- <code>auth</code> :客户端认证，为HTTP传输所接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: Client authentication, as accepted by the HTTP transports.</p></details>

<p v-pre>- <code>client_kwargs</code> :向 <code>Client</code> 转交了补充论点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_kwargs</code>: Additional arguments forwarded to <code>Client</code>.</p></details>

## 类

### `ASGIServer`

<p v-pre>A FastMCP 服务器的真HTTP应用，在无插座的进程中可达。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server's real HTTP app, reachable in-process with no sockets.</p></details>

<p v-pre>Yielded by <code>asgi_server</code>. <code>url</code> 看起来像一个普通的服务器URL，其背后的应用程序是真文章——认证中枢软件，会话管理器，SSE框架和重定向全部运行——但每个请求都会直接被发送到当前事件循环的ASGI应用程序中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Yielded by <code>asgi_server</code>. The <code>url</code> looks like an ordinary server URL and the app behind it is the genuine article — auth middleware, session manager, SSE framing and redirects all run — but every request is dispatched straight into the ASGI application on the current event loop.</p></details>

<p v-pre>因为网络上什么也没有听得到，一个平原 <code>httpx2.AsyncClient()</code> 无法到达这个服务器。 使用 <code>client()</code> 用于一个 FastMCP 客户端， <code>http_client()</code> 用于原始的HTTP断言，以及 <code>transport()</code> 当您需要构建客户端自己传输时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because nothing is listening on the network, a plain <code>httpx2.AsyncClient()</code> cannot reach this server. Use <code>client()</code> for a FastMCP client, <code>http_client()</code> for raw HTTP assertions, and <code>transport()</code> when you need to build the client transport yourself.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `http_client`

`python`

<pre v-pre><code>http_client(self, headers: dict[str, str] | None = None, timeout: httpx2.Timeout | None = None, auth: httpx2.Auth | None = None, **kwargs: Any) -&gt; httpx2.AsyncClient</code></pre>

<p v-pre>与程序内应用绑定的 A <code>httpx2.AsyncClient</code> ，用于原始的HTTP断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An <code>httpx2.AsyncClient</code> bound to the in-process app, for raw HTTP assertions.</p></details>

<p v-pre>相对的URL解决了服务器的源头，因此 <code>client.get("/health")</code> 达到了一个自定义的路由，就像它会针对一个真实的服务器一样，而在同一源头上的绝对URL，如 <code>server.url</code> ，也工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Relative URLs resolve against the server's origin, so <code>client.get("/health")</code> reaches a custom route just as it would against a real server, and absolute URLs on the same origin, such as <code>server.url</code>, work too.</p></details>

<p v-pre>签名匹配 <code>McpHttpClientFactory</code> ，因此这种方法也可以被交给任何需要一个 <code>httpx_client_factory</code> 的事物。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The signature matches <code>McpHttpClientFactory</code>, so this method can also be handed to anything that takes an <code>httpx_client_factory</code>.</p></details>

#### `transport`

`python`

<pre v-pre><code>transport(self, **kwargs: Any) -&gt; StreamableHttpTransport | SSETransport</code></pre>

<p v-pre>A FastMCP 客户端传输线到在流程中的应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP client transport wired to the in-process app.</p></details>

<p v-pre>接受与基础传输( <code>headers</code> , <code>auth</code> ,......)相同的关键词参数; <code>httpx_client_factory</code> 自动提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts the same keyword arguments as the underlying transport (<code>headers</code>, <code>auth</code>, ...); <code>httpx_client_factory</code> is supplied automatically.</p></details>

#### `client`

`python`

<pre v-pre><code>client(self, **client_kwargs: Any) -&gt; Client</code></pre>

<p v-pre>一个未连接的 FastMCP <code>Client</code> 指向了在进程内应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An unconnected FastMCP <code>Client</code> pointed at the in-process app.</p></details>

<p v-pre><code>headers</code> 财务报告和已审计财务报表 <code>auth</code> 配置 HTTP 传输; 所有其他关键字参数都会传递到 <code>Client</code> ( <code>timeout</code> , <code>elicitation_handler</code> ,...). 使用它作为上下文管理器，完全与其他客户端一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>headers</code> and <code>auth</code> configure the underlying HTTP transport; every other keyword argument is passed to <code>Client</code> (<code>timeout</code>, <code>elicitation_handler</code>, ...). Use it as a context manager, exactly like any other client.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>headers</code> :HTTP头随每个请求一起发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>headers</code>: HTTP headers to send with every request.</p></details>

<p v-pre>- <code>auth</code> :客户端认证，为HTTP传输所接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: Client authentication, as accepted by the HTTP transports.</p></details>

<p v-pre>- <code>client_kwargs</code> :向 <code>Client</code> 转交了补充论点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_kwargs</code>: Additional arguments forwarded to <code>Client</code>.</p></details>

### `HeadlessOAuth`

<p v-pre>OAuth 绕过浏览器交互进行测试的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth provider that bypasses browser interaction for testing.</p></details>

<p v-pre>这模拟了完整的 OAuth 程序流，方法是制作HTTP请求，而不是打开浏览器，运行一个回调服务器。 用于自动化测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This simulates the complete OAuth flow programmatically by making HTTP requests instead of opening a browser and running a callback server. Useful for automated testing.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `redirect_handler`

`python`

<pre v-pre><code>redirect_handler(self, authorization_url: str) -&gt; None</code></pre>

<p v-pre>使 HTTP 请求授权 URL 并存储回调处理器的响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Make HTTP request to authorization URL and store response for callback handler.</p></details>

#### `callback_handler`

`python`

<pre v-pre><code>callback_handler(self) -&gt; AuthorizationCodeResult</code></pre>

<p v-pre>解析存储的响应并返回授权码结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse stored response and return the authorization code result.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
