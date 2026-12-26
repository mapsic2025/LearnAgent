---
title: "fastmcp.server.providers.proxy"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.proxy

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-proxy.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-proxy)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>代理服务器到远程 MCP 的代理代理服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ProxyProvider for proxying to remote MCP servers.</p></details>

<p v-pre>这个模块提供了 <code>ProxyProvider</code> 类，通过客户端工厂从远程 MCP 服务器中代理组件。 它还提供代理组件类，将执行转发到远程服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the <code>ProxyProvider</code> class that proxies components from a remote MCP server via a client factory. It also provides proxy component classes that forward execution to remote servers.</p></details>

## 函数

### `default_proxy_roots_handler`

`python`

<pre v-pre><code>default_proxy_roots_handler(context: ServerRequestContext[Any, Any]) -&gt; RootsList</code></pre>

<p v-pre>远程服务器向代理服务器连接客户端转发列表根请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward list roots request from remote server to proxy's connected clients.</p></details>

<p v-pre>一个握手时代后端仍然可以发行 <code>roots/list</code> ，代理是后端的客户端，因此它将请求转发到自己的前端会话上。 这通过SDK会话到达电线，而不是一种 <code>Context</code> 方法： <code>ctx.list_roots()</code> 不是 FastMCP 服务器授权API的一部分，因为 SEP -2322从现代协议中移除了服务器启动的请求。 接力只存在于两腿握手时代的对接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A handshake-era backend can still issue <code>roots/list</code>, and the proxy is that backend's client, so it relays the request onto its own front session. This reaches the wire through the SDK session rather than a <code>Context</code> method: <code>ctx.list_roots()</code> is not part of FastMCP's server-authoring API, because SEP-2322 removed server-initiated requests from the modern protocol. The relay exists only for handshake-era interop on both legs.</p></details>

### `default_proxy_sampling_handler`

`python`

<pre v-pre><code>default_proxy_sampling_handler(messages: list[mcp_types.SamplingMessage], params: mcp_types.CreateMessageRequestParams, context: ServerRequestContext[Any, Any]) -&gt; mcp_types.CreateMessageResult | mcp_types.CreateMessageResultWithTools</code></pre>

<p v-pre>将远程服务器的采样请求转发给代理端的连接客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward sampling request from remote server to proxy's connected clients.</p></details>

<p v-pre>中继通过SDK会话的原因与 <code>default_proxy_roots_handler</code> 相同：服务器启动的采样不属于 FastMCP 服务器授权的API，只有当代理机双腿都说握手时代时，这个路径才会运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Relays through the SDK session for the same reason as <code>default_proxy_roots_handler</code>: server-initiated sampling is not part of FastMCP's server-authoring API, and this path only ever runs when both legs of the proxy speak the handshake era.</p></details>

### `default_proxy_elicitation_handler`

`python`

<pre v-pre><code>default_proxy_elicitation_handler(message: str, response_type: type, params: mcp_types.ElicitRequestParams, context: ServerRequestContext[Any, Any]) -&gt; ElicitResult</code></pre>

<p v-pre>将远程服务器的引领请求转发到代理端的连接客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward elicitation request from remote server to proxy's connected clients.</p></details>

### `default_proxy_log_handler`

`python`

<pre v-pre><code>default_proxy_log_handler(message: LogMessage) -&gt; None</code></pre>

<p v-pre>从远程服务器转发日志通知到代理端的连接客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward log notification from remote server to proxy's connected clients.</p></details>

### `default_proxy_progress_handler`

`python`

<pre v-pre><code>default_proxy_progress_handler(progress: float, total: float | None, message: str | None) -&gt; None</code></pre>

<p v-pre>从远程服务器将进度通知转发给代理端的连接客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward progress notification from remote server to proxy's connected clients.</p></details>

### `default_proxy_message_handler`

`python`

<pre v-pre><code>default_proxy_message_handler(message: mcp_types.ServerNotification | Exception) -&gt; None</code></pre>

<p v-pre>从远程服务器向代理服务器连接的客户端转发列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward list-changed notifications from remote server to proxy's connected clients.</p></details>

<p v-pre>记录和进展有专门的处理器;工具、资源和快速列表更改的通知只通过处理器到达。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Logging and progress have dedicated handlers; the tool, resource, and prompt list-changed notifications only arrive through the message handler.</p></details>

## 类

### `ProxyInitializeMiddleware`

<p v-pre>初始化时为转发指令而弃用的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecated middleware for forwarding instructions during initialization.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_initialize`

`python`

<pre v-pre><code>on_initialize(self, context: MiddlewareContext[mcp_types.InitializeRequest], call_next: CallNext[mcp_types.InitializeRequest, mcp_types.InitializeResult | None]) -&gt; mcp_types.InitializeResult | None</code></pre>

### `ProxyTool`

<p v-pre>一个在远程服务器上代表和执行工具的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Tool that represents and executes a tool on a remote server.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `model_copy`

`python`

<pre v-pre><code>model_copy(self, **kwargs: Any) -&gt; ProxyTool</code></pre>

<p v-pre>覆盖以保留名称更改时的_ backend_name。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to preserve _backend_name when name changes.</p></details>

#### `from_mcp_tool`

`python`

<pre v-pre><code>from_mcp_tool(cls, client_factory: ClientFactoryT, mcp_tool: mcp_types.Tool) -&gt; ProxyTool</code></pre>

<p v-pre>工厂方法从原始 MCP 工具schema创建代用工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Factory method to create a ProxyTool from a raw MCP tool schema.</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, arguments: dict[str, Any], context: Context | None = None) -&gt; ToolResult</code></pre>

<p v-pre>通过客户端进行调用来执行工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Executes the tool by making a call through the client.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `ProxyResource`

<p v-pre>一个代表并读取远程服务器中的资源的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Resource that represents and reads a resource from a remote server.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `model_copy`

`python`

<pre v-pre><code>model_copy(self, **kwargs: Any) -&gt; ProxyResource</code></pre>

<p v-pre>覆盖以保留在 uri 变化时的_backend_uri。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to preserve _backend_uri when uri changes.</p></details>

#### `from_mcp_resource`

`python`

<pre v-pre><code>from_mcp_resource(cls, client_factory: ClientFactoryT, mcp_resource: mcp_types.Resource) -&gt; ProxyResource</code></pre>

<p v-pre>工厂方法从原始 MCP 资源计划创建代理资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Factory method to create a ProxyResource from a raw MCP resource schema.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>从远程服务器读取资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the resource content from the remote server.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `ProxyTemplate`

<p v-pre>一个资源调试，它代表并创建远程服务器模板的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A ResourceTemplate that represents and creates resources from a remote server template.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `model_copy`

`python`

<pre v-pre><code>model_copy(self, **kwargs: Any) -&gt; ProxyTemplate</code></pre>

<p v-pre>覆盖以保存_ backend_uri_template当 uri_template 变化时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to preserve _backend_uri_template when uri_template changes.</p></details>

#### `from_mcp_template`

`python`

<pre v-pre><code>from_mcp_template(cls, client_factory: ClientFactoryT, mcp_template: mcp_types.ResourceTemplate) -&gt; ProxyTemplate</code></pre>

<p v-pre>工厂方法从原始 MCP 模板计划创建代用调制解调器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Factory method to create a ProxyTemplate from a raw MCP template schema.</p></details>

#### `create_resource`

`python`

<pre v-pre><code>create_resource(self, uri: str, params: dict[str, Any], context: Context | None = None) -&gt; ProxyResource</code></pre>

<p v-pre>通过调用远程服务器从模板创建资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a resource from the template by calling the remote server.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `ProxyPrompt`

<p v-pre>代表远程服务器并发出提示的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Prompt that represents and renders a prompt from a remote server.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `model_copy`

`python`

<pre v-pre><code>model_copy(self, **kwargs: Any) -&gt; ProxyPrompt</code></pre>

<p v-pre>覆盖以保留名称更改时的_ backend_name。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to preserve _backend_name when name changes.</p></details>

#### `from_mcp_prompt`

`python`

<pre v-pre><code>from_mcp_prompt(cls, client_factory: ClientFactoryT, mcp_prompt: mcp_types.Prompt) -&gt; ProxyPrompt</code></pre>

<p v-pre>工厂方法从生的 MCP 创建一个代理Prompt MCP 的 expoten schema.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Factory method to create a ProxyPrompt from a raw MCP prompt schema.</p></details>

#### `render`

`python`

<pre v-pre><code>render(self, arguments: dict[str, Any]) -&gt; PromptResult</code></pre>

<p v-pre>通过客户端打个调用来提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Render the prompt by making a call through the client.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `ProxyProvider`

<p v-pre>提供方通过客户端工厂代理到远程服务器 MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider that proxies to a remote MCP server via a client factory.</p></details>

<p v-pre>此提供者从远程服务器获取组件，并将将执行转发到远程服务器的代理服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider fetches components from a remote server and returns Proxy* component instances that forward execution to the remote server.</p></details>

<p v-pre>此提供者返回的所有组件都具有任务_ config. mode="forbidden"，因为任务不能通过代理执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All components returned by this provider have task_config.mode="forbidden" because tasks cannot be executed through a proxy.</p></details>

<p v-pre>组件列表(工具，资源，模板，提示)被缓存，这样单个的浏览(例如，在 <code>call_tool</code> 期间)就可以从缓存中解析，而不是打开新的后端连接。 缓存存储后端的原始组件元数据，并共享到所有会话中;在服务器层的缓存查询后，每个会话的可见度和认证过滤被应用。 每当发出 <code>list_*</code> 调用时缓存都会被刷新，条目在 <code>cache_ttl</code> 秒后失效(默认为300). 设定 <code>cache_ttl=0</code> 以禁用缓存。 推荐给组件列表动态变化的后端禁用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Component lists (tools, resources, templates, prompts) are cached so that individual lookups (e.g. during <code>call_tool</code>) can resolve from the cache instead of opening a new backend connection. The cache stores the backend's raw component metadata and is shared across all sessions; per-session visibility and auth filtering are applied after cache lookup by the server layer. The cache is refreshed whenever a <code>list_*</code> call is made, and entries expire after <code>cache_ttl</code> seconds (default 300). Set <code>cache_ttl=0</code> to disable caching. Disabling is recommended for backends whose component lists change dynamically.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `required_extensions`

`python`

<pre v-pre><code>required_extensions(self) -&gt; Sequence[ServerExtension]</code></pre>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>返回空列表，因为代理组件不支持任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return empty list since proxy components don't support tasks.</p></details>

<p v-pre>覆盖基础执行，以避免在服务器生命周期初始化时调用列表_ 工具( )，它将在设置任何上下文之前打开客户端。 所有代理* 组件都有任务_ config.mode="forbidden".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override the base implementation to avoid calling list_tools() during server lifespan initialization, which would open the client before any context is set. All Proxy* components have task_config.mode="forbidden".</p></details>

### `ProxyMetadataMiddleware`

<p v-pre>从一个 <code>ProxyProvider</code> 后端转发可选服务器元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward optional server metadata from a <code>ProxyProvider</code> backend.</p></details>

<p v-pre>指令和命名空间元数据被转发，前端值优先。 协议版本，能力，缓存策略，以及结果类型从后端中从未复制过。 <code>identity</code> 控制服务器身份是否仍然是网关，或者在可用时使用后端。 它默认提供商的身份;一个明确的价值也适用于提供商的代理结果，因此发现和结果总是一致的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Instructions and namespaced metadata are forwarded with frontend values taking precedence. Protocol versions, capabilities, cache policy, and result type are never copied from the backend. <code>identity</code> controls whether server identity remains the gateway's or uses the backend's when available. It defaults to the provider's identity; an explicit value also applies to the provider's proxied results, so discovery and results always agree.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_initialize`

`python`

<pre v-pre><code>on_initialize(self, context: MiddlewareContext[mcp_types.InitializeRequest], call_next: CallNext[mcp_types.InitializeRequest, mcp_types.InitializeResult | None]) -&gt; mcp_types.InitializeResult | None</code></pre>

#### `on_discover`

`python`

<pre v-pre><code>on_discover(self, context: MiddlewareContext[mcp_types.DiscoverRequest], call_next: CallNext[mcp_types.DiscoverRequest, mcp_types.DiscoverResult | dict[str, Any]]) -&gt; mcp_types.DiscoverResult | dict[str, Any]</code></pre>

### `FastMCPProxy`

<p v-pre>A FastMCP 服务器，作为远程 MCP - 符合要求的服务器的代理服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server that acts as a proxy to a remote MCP-compliant server.</p></details>

<p v-pre>这是一台便利包装机，它用代理服务器创建了 FastMCP 服务器。 更多控件时，使用 FastMCP 添加_提供方(ProxyProvider (.) ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is a convenience wrapper that creates a FastMCP server with a ProxyProvider. For more control, use FastMCP with add_provider(ProxyProvider(...)).</p></details>

### `ProxyClient`

<p v-pre>一个转发远程 MCP 服务器和代理客户端之间高级交互的代理客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A proxy client that forwards advanced interactions between a remote MCP server and the proxy's connected clients.</p></details>

<p v-pre>支持转发根、采样、引证、记录、进展、工具、资源和迅速变更清单的通知。 符合条件的输入式HTTP头默认转发;设置 <code>forward_incoming_headers=False</code> 只使用后端传输配置头和认证。 适用于HTTP和SSE后端，包括后端在一个 MCP 配置中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports forwarding roots, sampling, elicitation, logging, progress, and tool, resource, and prompt list-changed notifications. Eligible inbound HTTP headers are forwarded by default; set <code>forward_incoming_headers=False</code> to use only the backend transport's configured headers and authentication. Applies to HTTP and SSE backends, including backends in an MCP configuration.</p></details>

<p v-pre>默认的转发处理器必须解决* 代理服务器* 请求的上下文，以便它们将服务器启动的请求( root/ sampling/ election) 转发回代理服务器自己的连接客户端，而不是转发回他们正在交谈的上游服务器。 在SDK v2下，一个内元后端运行在与这个客户端相同的事件循环中，因此一个处理器内部的天真 <code>get_context()</code> 可以解析后端的上下文，并将请求直接转发回后端——无限循环。 为了避免这种情况， <code>ProxyTool.run</code> (和其他代理组件)在每次后端调用前将代理端 <code>RequestContext</code> 藏于 <code>_proxy_rc_ref</code> ，处理器在转发前被包以恢复。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default forwarding handlers must resolve the *proxy's* request context so they relay server-initiated requests (roots/sampling/elicitation) back to the proxy's own connected client, not to the upstream server they are talking to. Under SDK v2 an in-memory backend runs in the same event loop as this client, so a naive <code>get_context()</code> inside a handler can resolve to the backend's context and forward the request straight back to the backend — an infinite loop. To avoid that, <code>ProxyTool.run</code> (and the other proxy components) stash the proxy-side <code>RequestContext</code> in <code>_proxy_rc_ref</code> before each backend call, and the handlers are wrapped to restore it before forwarding.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `new`

`python`

<pre v-pre><code>new(self) -&gt; ProxyClient[ClientTransportT]</code></pre>

### `StatefulProxyClient`

<p v-pre>一个为代理服务器提供状态客户端工厂的代理客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A proxy client that provides a stateful client factory for the proxy server.</p></details>

<p v-pre>状态代理客户端将其副本绑定到服务器会话中。 当会话退出时，它将被断开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The stateful proxy client bound its copy to the server session. And it will be disconnected when the session is exited.</p></details>

<p v-pre>这对代理一个状态的mcp服务器如Playwright MCP 服务器很有用。 注意，必须确保代理服务器本身也处于状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful to proxy a stateful mcp server such as the Playwright MCP server. Note that it is essential to ensure that the proxy server itself is also stateful.</p></details>

<p v-pre>基址 <code>ProxyClient</code> 已经安装了上下文恢复处理器(参见其docstring);这个子类额外缓存每个稳定 <code>Connection</code> 一个客户端，并在连接被撕毁时强制断开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The base <code>ProxyClient</code> already installs the context-restoring handlers (see its docstring); this subclass additionally caches one client per stable <code>Connection</code> and forces disconnect when the connection is torn down.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `new`

`python`

<pre v-pre><code>new(self) -&gt; StatefulProxyClient[ClientTransportT]</code></pre>

#### `clear`

`python`

<pre v-pre><code>clear(self)</code></pre>

<p v-pre>清除所有缓存客户端并强制断开它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clear all cached clients and force disconnect them.</p></details>

#### `new_stateful`

`python`

<pre v-pre><code>new_stateful(self) -&gt; Client[ClientTransportT]</code></pre>

<p v-pre>创建一个配置相同的新的状态代理客户端实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a new stateful proxy client instance with the same configuration.</p></details>

<p v-pre>使用这种方法作为状态代理服务器的客户端厂。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this method as the client factory for stateful proxy server.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
