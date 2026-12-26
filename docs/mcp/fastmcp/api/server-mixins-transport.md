---
title: "fastmcp.server.mixins.transport"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.mixins.transport

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-mixins-transport.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-mixins-transport)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 服务器的传输相关方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport-related methods for FastMCP Server.</p></details>

## 类

### `TransportMixin`

<p v-pre>Mixin提供与传输相关的方法用于 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing transport-related methods for FastMCP.</p></details>

<p v-pre>包括HTTP/ stdio /SSE传输处理和定制HTTP线路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Includes HTTP/stdio/SSE transport handling and custom HTTP routes.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `run_async`

`python`

<pre v-pre><code>run_async(self: FastMCP, transport: Transport | None = None, show_banner: bool | None = None, **transport_kwargs: Any) -&gt; None</code></pre>

<p v-pre>同步运行服务器 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the FastMCP server asynchronously.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transport</code> :要使用的传输协议(" stdio ","http","sse"，或"流式-http")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol to use ("stdio", "http", "sse", or "streamable-http")</p></details>

<p v-pre>- <code>show_banner</code> :是否显示服务器横幅。 如果没有，请使用 FASTMCP_SHOW_SERVER_BAnner 设置(默认\:True)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>show_banner</code>: Whether to display the server banner. If None, uses the FASTMCP_SHOW_SERVER_BANNER setting (default\: True).</p></details>

#### `run`

`python`

<pre v-pre><code>run(self: FastMCP, transport: Transport | None = None, show_banner: bool | None = None, **transport_kwargs: Any) -&gt; None</code></pre>

<p v-pre>运行 FastMCP 服务器。 注意这是一个同步函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the FastMCP server. Note this is a synchronous function.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transport</code> :要使用的传输协议(“http”、“ stdio ”、“sse”或“流式-http”)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol to use ("http", "stdio", "sse", or "streamable-http")</p></details>

<p v-pre>- <code>show_banner</code> :是否显示服务器横幅。 如果没有，请使用 FASTMCP_SHOW_SERVER_BAnner 设置(默认\:True)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>show_banner</code>: Whether to display the server banner. If None, uses the FASTMCP_SHOW_SERVER_BANNER setting (default\: True).</p></details>

#### `custom_route`

`python`

<pre v-pre><code>custom_route(self: FastMCP, path: str, methods: list[str], name: str | None = None, include_in_schema: bool = True) -&gt; Callable[[Callable[[Request], Awaitable[Response]]], Callable[[Request], Awaitable[Response]]]</code></pre>

<p v-pre>在 FastMCP 服务器上注册自定义的 HTTP 路由的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a custom HTTP route on the FastMCP server.</p></details>

<p v-pre>允许在标准 MCP 协议之外添加任意的HTTP端点，这可以用于 OAuth 回调，健康检查，或admin API. 处理器函数必须是接受 Starlette 请求并返回回复的async函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Allows adding arbitrary HTTP endpoints outside the standard MCP protocol, which can be useful for OAuth callbacks, health checks, or admin APIs. The handler function must be an async function that accepts a Starlette Request and returns a Response.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>path</code> :路由的URL路径(例如"/auth/召回").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: URL path for the route (e.g., "/auth/callback")</p></details>

<p v-pre>- <code>methods</code> : HTTP支持方法列表(例如["GET","POST"]).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>methods</code>: List of HTTP methods to support (e.g., ["GET", "POST"])</p></details>

<p v-pre>- <code>name</code> :路由的可选名称(以引用此路由，并带有 Starlette 的反向URL检索功能)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for the route (to reference this route with Starlette's reverse URL lookup feature)</p></details>

<p v-pre>- <code>include_in_schema</code> :是否包含在 OpenAPI 计划，默认为True</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>include_in_schema</code>: Whether to include in OpenAPI schema, defaults to True</p></details>

#### `run_stdio_async`

`python`

<pre v-pre><code>run_stdio_async(self: FastMCP, show_banner: bool = True, log_level: str | None = None, stateless: bool = False) -&gt; None</code></pre>

<p v-pre>使用 stdio 运算运行服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the server using stdio transport.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>show_banner</code> :是否显示服务器横幅</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>show_banner</code>: Whether to display the server banner</p></details>

<p v-pre>- <code>log_level</code> :服务器的日志级别</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>log_level</code>: Log level for the server</p></details>

<p v-pre>- <code>stateless</code> :是否在无状态模式下运行(没有会话初始化)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless</code>: Whether to run in stateless mode (no session initialization)</p></details>

#### `run_http_async`

`python`

<pre v-pre><code>run_http_async(self: FastMCP, show_banner: bool = True, transport: Literal['http', 'streamable-http', 'sse'] = 'http', host: str | None = None, port: int | None = None, log_level: str | None = None, path: str | None = None, uvicorn_config: dict[str, Any] | None = None, middleware: list[ASGIMiddleware] | None = None, json_response: bool | None = None, stateless_http: bool | None = None, stateless: bool | None = None, host_origin_protection: HostOriginProtection | None = None, allowed_hosts: list[str] | None = None, allowed_origins: list[str] | None = None, sockets: list[socket.socket] | None = None) -&gt; None</code></pre>

<p v-pre>使用 HTTP 传输运行服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the server using HTTP transport.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transport</code> :要使用的传输协议 - “http”(默认)、“可流式http”或“sse”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol to use - "http" (default), "streamable-http", or "sse"</p></details>

<p v-pre>- <code>host</code> :要绑定的主机地址(默认设置。host)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>: Host address to bind to (defaults to settings.host)</p></details>

<p v-pre>- <code>port</code> :绑定的端口(默认设置。port)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port to bind to (defaults to settings.port)</p></details>

<p v-pre>- <code>log_level</code> :服务器的日志级别(默认设置。log_level)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>log_level</code>: Log level for the server (defaults to settings.log_level)</p></details>

<p v-pre>- <code>path</code> : 终点的路径(默认为设置。sreatual_http_path或sets.sse_path)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: Path for the endpoint (defaults to settings.streamable_http_path or settings.sse_path)</p></details>

<p v-pre>- <code>uvicorn_config</code> : Uvicorn 服务器的额外配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uvicorn_config</code>: Additional configuration for the Uvicorn server</p></details>

<p v-pre>- <code>middleware</code> :适用于应用程序的中间软件列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>middleware</code>: A list of middleware to apply to the app</p></details>

<p v-pre>- <code>json_response</code> :是否使用 JSON 响应格式(默认设置。json_response)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>json_response</code>: Whether to use JSON response format (defaults to settings.json_response)</p></details>

<p v-pre>- <code>stateless_http</code> :是否使用无状态的 HTTP(默认设置。stateless_http)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless_http</code>: Whether to use stateless HTTP (defaults to settings.stateless_http)</p></details>

<p v-pre>- <code>stateless</code> :无状态者别名_http 统一CLI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless</code>: Alias for stateless_http for CLI consistency</p></details>

<p v-pre>- <code>host_origin_protection</code> :在请求到达 MCP 终点之前是否验证主机和源头。 默认设置。http_host_rigin_ protection. "自动"保护本地寄存服务器和明确的主机/rigind profiles.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host_origin_protection</code>: Whether to validate Host and Origin headers before requests reach the MCP endpoint. Defaults to settings.http_host_origin_protection. "auto" protects localhost-bound servers and explicit host/origin allowlists.</p></details>

<p v-pre>- <code>allowed_hosts</code> :可能出现在主机头中的额外主机名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_hosts</code>: Additional hostnames that may appear in the Host header.</p></details>

<p v-pre>- <code>allowed_origins</code> :请求守护者信任的额外浏览器来源。 当浏览器JavaScript必须读取跨源响应时，单独配置 CORS。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_origins</code>: Additional browser origins trusted by the request guard. Configure CORS separately when browser JavaScript must read cross-origin responses.</p></details>

<p v-pre>- <code>sockets</code> :预先装入的插座传递给 Uvicorn</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>sockets</code>: Pre-bound sockets to pass to Uvicorn</p></details>

#### `http_app`

`python`

<pre v-pre><code>http_app(self: FastMCP, path: str | None = None, middleware: list[ASGIMiddleware] | None = None, json_response: bool | None = None, stateless_http: bool | None = None, transport: Literal['http', 'streamable-http', 'sse'] = 'http', event_store: EventStore | None = None, retry_interval: int | None = None, host_origin_protection: HostOriginProtection | None = None, allowed_hosts: list[str] | None = None, allowed_origins: list[str] | None = None, session_idle_timeout: float | Literal['auto'] | None = None, max_request_body_size: int | None = None) -&gt; StarletteWithLifespan</code></pre>

<p v-pre>使用指定的 HTTP 传输创建一个 Starlette 应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a Starlette app using the specified HTTP transport.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>path</code> : HTTP 终点的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: The path for the HTTP endpoint</p></details>

<p v-pre>- <code>middleware</code> :适用于应用程序的中间软件列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>middleware</code>: A list of middleware to apply to the app</p></details>

<p v-pre>- <code>json_response</code> :是否使用JSON响应格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>json_response</code>: Whether to use JSON response format</p></details>

<p v-pre>- <code>stateless_http</code> :是否使用无状态模式(每请求一次新传输)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless_http</code>: Whether to use stateless mode (new transport per request)</p></details>

<p v-pre>- <code>transport</code> :使用“http”、“流式http”或“sse”的传输协议</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol to use - "http", "streamable-http", or "sse"</p></details>

<p v-pre>- <code>event_store</code> :SSE投票/续约的选秀活动商店。 设定时，使客户端在服务器启动断开后能够重新连接并恢复接收事件。 仅用于流式-http传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>event_store</code>: Optional event store for SSE polling/resumability. When set, enables clients to reconnect and resume receiving events after server-initiated disconnections. Only used with streamable-http transport.</p></details>

<p v-pre>- <code>retry_interval</code> :可选重试间隔以毫秒计，用于SSE投票。 控制服务器启动断开后客户端应如何快速重联。 需要设置事件_store。 仅用于流式-http传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>retry_interval</code>: Optional retry interval in milliseconds for SSE polling. Controls how quickly clients should reconnect after server-initiated disconnections. Requires event_store to be set. Only used with streamable-http transport.</p></details>

<p v-pre>- <code>host_origin_protection</code> :在请求到达 MCP 终点之前是否验证主机和源头。 默认设置。http_host_rigin_ protection. "自动"保护本地寄存服务器和明确的主机/rigind profiles.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host_origin_protection</code>: Whether to validate Host and Origin headers before requests reach the MCP endpoint. Defaults to settings.http_host_origin_protection. "auto" protects localhost-bound servers and explicit host/origin allowlists.</p></details>

<p v-pre>- <code>allowed_hosts</code> :可能出现在主机头中的额外主机名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_hosts</code>: Additional hostnames that may appear in the Host header.</p></details>

<p v-pre>- <code>allowed_origins</code> :请求守护者信任的额外浏览器来源。 当浏览器JavaScript必须读取跨源响应时，单独配置 CORS。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_origins</code>: Additional browser origins trusted by the request guard. Configure CORS separately when browser JavaScript must read cross-origin responses.</p></details>

<p v-pre>- <code>session_idle_timeout</code> :流式-HTTP会话在终止前最多可闲置时间秒。 当无时，倒回 <code>http_session_idle_timeout</code> 设置。"自动"使用 MCP SDK的默认。 要禁用超时，设置 <code>FASTMCP_HTTP_SESSION_IDLE_TIMEOUT=none</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>session_idle_timeout</code>: Maximum time in seconds a streamable-HTTP session may remain idle before it is terminated. When None, falls back to the <code>http_session_idle_timeout</code> setting. "auto" uses the MCP SDK's default. To disable the timeout, set <code>FASTMCP_HTTP_SESSION_IDLE_TIMEOUT=none</code>.</p></details>

<p v-pre>- <code>max_request_body_size</code> :请求体的字节中最大尺寸。 较大请求得到413个答复。 当无时，使用 MCP SDK的默认值(4 MiB). 仅用于流式-http传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_request_body_size</code>: Maximum size in bytes of a request body. Larger requests receive a 413 response. When None, uses the MCP SDK's default (4 MiB). Only used with streamable-http transport.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 与指定的传输配置的应用程序 Starlette</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Starlette application configured with the specified transport</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
