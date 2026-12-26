---
title: "fastmcp.server.http"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.http

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-http.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-http)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 参考setmcp.server.http module.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.http module.</p></details>

## 函数

### `set_http_request`

`python`

<pre v-pre><code>set_http_request(request: Request) -&gt; Generator[Request, None, None]</code></pre>

### `create_base_app`

`python`

<pre v-pre><code>create_base_app(routes: list[BaseRoute], middleware: list[Middleware], debug: bool = False, lifespan: Callable | None = None) -&gt; StarletteWithLifespan</code></pre>

<p v-pre>创建一个基础 Starlette 具有常见中间软件和路由的应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a base Starlette app with common middleware and routes.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>routes</code> : 应用中要包含的路线列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>routes</code>: List of routes to include in the app</p></details>

<p v-pre>- <code>middleware</code> : 用于应用的中间软件列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>middleware</code>: List of middleware to include in the app</p></details>

<p v-pre>- <code>debug</code> :是否启用调试模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>debug</code>: Whether to enable debug mode</p></details>

<p v-pre>- <code>lifespan</code> :应用程序的可选生命周期管理器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>lifespan</code>: Optional lifespan manager for the app</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- A Starlette 申请</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Starlette application</p></details>

### `create_sse_app`

`python`

<pre v-pre><code>create_sse_app(server: FastMCP[LifespanResultT], message_path: str, sse_path: str, auth: AuthProvider | None = None, debug: bool = False, routes: list[BaseRoute] | None = None, middleware: list[Middleware] | None = None, host_origin_protection: HostOriginProtection = False, allowed_hosts: Sequence[str] | None = None, allowed_origins: Sequence[str] | None = None) -&gt; StarletteWithLifespan</code></pre>

<p v-pre>返回 SSE 服务器应用程序的示例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return an instance of the SSE server app.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : FastMCP 服务器实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: The FastMCP server instance</p></details>

<p v-pre>- <code>message_path</code> :SSE消息的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message_path</code>: Path for SSE messages</p></details>

<p v-pre>- <code>sse_path</code> :SSE连接的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>sse_path</code>: Path for SSE connections</p></details>

<p v-pre>- <code>auth</code> :可选认证提供者(AuthProvider)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: Optional authentication provider (AuthProvider)</p></details>

<p v-pre>- <code>debug</code> :是否启用调试模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>debug</code>: Whether to enable debug mode</p></details>

<p v-pre>- <code>routes</code> :定制路线的可选列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>routes</code>: Optional list of custom routes</p></details>

<p v-pre>- <code>middleware</code> :中间软件的可选列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>middleware</code>: Optional list of middleware</p></details>

<p v-pre>- <code>host_origin_protection</code> :是否在请求到达SSE连接和消息端点之前验证主机和源头。 默认为 False 兼容性。 “ 自动” 保护本地主机服务器和明确的主机/ 原产地许可列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host_origin_protection</code>: Whether to validate Host and Origin headers before requests reach the SSE connection and message endpoints. Defaults to False for compatibility. "auto" protects localhost-bound servers and explicit host/origin allowlists.</p></details>

<p v-pre>- <code>allowed_hosts</code> :可能出现在主机头中的额外主机名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_hosts</code>: Additional hostnames that may appear in the Host header.</p></details>

<p v-pre>- <code>allowed_origins</code> :请求守护者信任的额外浏览器来源。 当浏览器JavaScript必须读取跨源响应时，单独配置 CORS。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_origins</code>: Additional browser origins trusted by the request guard. Configure CORS separately when browser JavaScript must read cross-origin responses.</p></details>

<p v-pre>返回：A Starlette 应用程序，带有请求的ContextMiddleware</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: A Starlette application with RequestContextMiddleware</p></details>

### `create_streamable_http_app`

`python`

<pre v-pre><code>create_streamable_http_app(server: FastMCP[LifespanResultT], streamable_http_path: str, event_store: EventStore | None = None, retry_interval: int | None = None, auth: AuthProvider | None = None, json_response: bool = False, stateless_http: bool = False, debug: bool = False, routes: list[BaseRoute] | None = None, middleware: list[Middleware] | None = None, host_origin_protection: HostOriginProtection = False, allowed_hosts: Sequence[str] | None = None, allowed_origins: Sequence[str] | None = None, session_idle_timeout: float | Literal['auto'] | None = 'auto', max_request_body_size: int | None = None) -&gt; StarletteWithLifespan</code></pre>

<p v-pre>返回可流式HTTP服务器应用程序的示例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return an instance of the StreamableHTTP server app.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : FastMCP 服务器实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: The FastMCP server instance</p></details>

<p v-pre>- <code>streamable_http_path</code> :可流式HTTP连接的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>streamable_http_path</code>: Path for StreamableHTTP connections</p></details>

<p v-pre>- <code>event_store</code> :SSE投票/续票的选选活动商店</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>event_store</code>: Optional event store for SSE polling/resumability</p></details>

<p v-pre>- <code>retry_interval</code> :可选重试间隔以毫秒计，用于SSE投票。 控制服务器启动断开后客户端应如何快速重联。 需要设置事件_store。 默认为 SDK 默认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>retry_interval</code>: Optional retry interval in milliseconds for SSE polling. Controls how quickly clients should reconnect after server-initiated disconnections. Requires event_store to be set. Defaults to SDK default.</p></details>

<p v-pre>- <code>auth</code> :可选认证提供者(AuthProvider)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: Optional authentication provider (AuthProvider)</p></details>

<p v-pre>- <code>json_response</code> :是否使用JSON响应格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>json_response</code>: Whether to use JSON response format</p></details>

<p v-pre>- <code>stateless_http</code> :是否使用无状态模式(每请求一次新传输)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless_http</code>: Whether to use stateless mode (new transport per request)</p></details>

<p v-pre>- <code>debug</code> :是否启用调试模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>debug</code>: Whether to enable debug mode</p></details>

<p v-pre>- <code>routes</code> :定制路线的可选列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>routes</code>: Optional list of custom routes</p></details>

<p v-pre>- <code>middleware</code> :中间软件的可选列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>middleware</code>: Optional list of middleware</p></details>

<p v-pre>- <code>host_origin_protection</code> :在请求到达 MCP 终点之前是否验证主机和源头。 默认为 False 兼容性。 “ 自动” 保护本地主机服务器和明确的主机/ 原产地许可列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host_origin_protection</code>: Whether to validate Host and Origin headers before requests reach the MCP endpoint. Defaults to False for compatibility. "auto" protects localhost-bound servers and explicit host/origin allowlists.</p></details>

<p v-pre>- <code>allowed_hosts</code> :可能出现在主机头中的额外主机名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_hosts</code>: Additional hostnames that may appear in the Host header.</p></details>

<p v-pre>- <code>allowed_origins</code> :请求守护者信任的额外浏览器来源。 当浏览器JavaScript必须读取跨源响应时，单独配置 CORS。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>allowed_origins</code>: Additional browser origins trusted by the request guard. Configure CORS separately when browser JavaScript must read cross-origin responses.</p></details>

<p v-pre>- <code>session_idle_timeout</code> :在终止前，每场会议最多可保持闲置时间(秒). 每项请求都提前提出最后期限。 默认为"自动"，它使用 MCP SDK的默认值(1800秒为SDK 2.2). 无时，会议从不活动而结束。 仅适用于状态的 HTTP会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>session_idle_timeout</code>: Maximum time in seconds a session may remain idle before it is terminated. The deadline is pushed forward on every request. Defaults to "auto", which uses the MCP SDK's default (1800 seconds as of SDK 2.2). When None, sessions never expire from inactivity. Only applies to stateful HTTP sessions.</p></details>

<p v-pre>- <code>max_request_body_size</code> :请求体的字节中最大尺寸。 较大请求得到413个答复。 当无时，使用 MCP SDK的默认值(4 MiB).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_request_body_size</code>: Maximum size in bytes of a request body. Larger requests receive a 413 response. When None, uses the MCP SDK's default (4 MiB).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- A Starlette 应用程序，并有可流式HTTP支持</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Starlette application with StreamableHTTP support</p></details>

## 类

### `FastMCPStreamableHTTPSessionManager`

<p v-pre>每次传输会话范围为可回收性储存的会话管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session manager that scopes resumability storage per transport session.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `event_store`

`python`

<pre v-pre><code>event_store(self) -&gt; EventStore | None</code></pre>

`python`

<pre v-pre><code>event_store(self, event_store: EventStore | None) -&gt; None</code></pre>

### `StreamableHTTPASGIApp`

<p v-pre>ASGI应用程序包装器用于 Streamable HTTP 服务器传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ASGI application wrapper for Streamable HTTP server transport.</p></details>

### `HostOriginGuardMiddleware`

<p v-pre>在请求到达 MCP 会话前验证主机和源头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate Host and Origin headers before requests reach MCP sessions.</p></details>

### `StarletteWithLifespan`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; Lifespan[Starlette]</code></pre>

### `RequestContextMiddleware`

<p v-pre>将每个请求存储在上下文Var并设置传输类型的中件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that stores each request in a ContextVar and sets transport type.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
