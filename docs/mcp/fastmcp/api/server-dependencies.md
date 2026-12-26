---
title: "fastmcp.server.dependencies"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.dependencies

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-dependencies.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-dependencies)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>依赖性注射 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection for FastMCP.</p></details>

<p v-pre>DI特性(Depends,ExtinualContext,ExtinualFastMCP)使用不为DI引擎的pydocket进行工作。 备案目录特定依赖( <code>CurrentDocket</code> , <code>CurrentWorker</code> )和后台任务执行在 <code>fastmcp-tasks</code> 包中直播。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>DI features (Depends, CurrentContext, CurrentFastMCP) work without pydocket using the uncalled-for DI engine. The docket-specific dependencies (<code>CurrentDocket</code>, <code>CurrentWorker</code>) and background task execution live in the <code>fastmcp-tasks</code> package.</p></details>

## 函数

### `bind_request_context`

`python`

<pre v-pre><code>bind_request_context(ctx: ServerRequestContext) -&gt; Generator[FastMCPRequestContext, None, None]</code></pre>

<p v-pre>绑甲 <code>FastMCPRequestContext</code> ，为处理器的期间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bind a <code>FastMCPRequestContext</code> for the duration of a handler.</p></details>

<p v-pre>构造 SDK 的每请求上下文的包装，并设置/重置 <code>fastmcp_request_ctx</code> 背景Var. 每个请求适配器和初始化的中间软件都输入此功能 <code>Context</code> ，依赖帮助者可以读取来自ContextVar的主动请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Constructs the wrapper from the SDK's per-request context and sets/resets the <code>fastmcp_request_ctx</code> ContextVar. Every request adapter and the initialize middleware enters this so <code>Context</code> and dependency helpers can read the active request from the ContextVar.</p></details>

### `extract_version_spec`

`python`

<pre v-pre><code>extract_version_spec(meta: dict[str, Any] | None) -&gt; str | None</code></pre>

<p v-pre>从一个解开的 <code>_meta</code> 块中提取 FastMCP 组件版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract the FastMCP component version from a lifted <code>_meta</code> block.</p></details>

### `set_background_context_factory`

`python`

<pre v-pre><code>set_background_context_factory(factory: Callable[[], Awaitable[Context | None]] | None) -&gt; None</code></pre>

<p v-pre>安装( 或清除)后台任务 <code>Context</code> 工厂。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install (or clear) the background-task <code>Context</code> factory.</p></details>

<p v-pre>工厂在工作进程内部调用时返回一个已经输入的 <code>Context</code> (因此 <code>_current_context</code> 是用来清理的)，或者在没有任务上下文时返回 <code>None</code> . 传 <code>None</code> 恢复核心无工倒背行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The factory returns an already-entered <code>Context</code> (so <code>_current_context</code> is set for cleanup) when called inside a worker, or <code>None</code> when there is no task context. Passing <code>None</code> restores core's no-worker-fallback behavior.</p></details>

### `set_worker_server_resolver`

`python`

<pre v-pre><code>set_worker_server_resolver(resolver: Callable[[], FastMCP | None] | None) -&gt; None</code></pre>

<p v-pre>安装(或清除) <code>get_server()</code> 使用的工作进程-服务器解析器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install (or clear) the worker-server resolver used by <code>get_server()</code>.</p></details>

### `is_docket_available`

`python`

<pre v-pre><code>is_docket_available() -&gt; bool</code></pre>

<p v-pre>检查是否安装了兼容的 pydocket (XQ 0. 19. 0)，是否可导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a compatible pydocket (&gt;= 0.19.0) is installed and importable.</p></details>

<p v-pre>3个事情必须是真的，对于 fastmcp 的任务特性工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Three things have to be true for fastmcp's task features to work:</p></details>

<p v-pre>1. pydocket 分布元数据可以发现</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. pydocket distribution metadata is discoverable</p></details>

<p v-pre>2. 其版本至少为 <code>_MIN_DOCKET_VERSION</code> (旧版本是缺少的符号，如 <code>docket.dependencies.current_execution</code> ，该符号在请求热路上禁用mcp导入)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. its version is at least <code>_MIN_DOCKET_VERSION</code> (older versions are missing symbols like <code>docket.dependencies.current_execution</code>, which fastmcp imports on the request hot path)</p></details>

<p v-pre>3. 包实际进口——在存在元数据但 <code>import docket</code> 的情况下，防止损坏/部分安装的安全</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. the package actually imports — guards against broken/partial installs where metadata exists but <code>import docket</code> blows up</p></details>

<p v-pre>任何失败都意味着我们把备审案件视为无法处理，并回到无任务代码路径，而不是在请求中深入崩溃。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Any of those failing means we treat docket as unavailable and fall back to the no-tasks code paths instead of crashing deep inside a request.</p></details>

### `transform_context_annotations`

`python`

<pre v-pre><code>transform_context_annotations(fn: Callable[..., Any]) -&gt; Callable[..., Any]</code></pre>

<p v-pre>将逐类注入的参数转换为依赖默认参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform injected-by-type params into Dependency-defaulted params.</p></details>

<p v-pre>转换所有参数，键入上下文( 输入 <code>= CurrentContext()</code> ) 和用户会议( 输入 <code>= CurrentSession()</code> )，键入到使用 Docket 的 DI 系统，除非它们已经存在基于依赖的默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms ALL params typed as Context (into <code>= CurrentContext()</code>) and as UserSession (into <code>= CurrentSession()</code>) to use Docket's DI system, unless they already have a Dependency-based default.</p></details>

<p v-pre>这统一了遗留类型注解 DI 与 Docket 的 departments() 系统，使两种图案都能够通过单一的解析路径工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This unifies the legacy type annotation DI with Docket's Depends() system, allowing both patterns to work through a single resolution path.</p></details>

<p v-pre>注：只有POSITINAL_OR_KEYWORD参数被重排(在不设参数之后有默认参数). 关键WORD_ONLY参数保持其位置，因为 Python 允许它们任意顺序存在默认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: Only POSITIONAL_OR_KEYWORD parameters are reordered (params with defaults after those without). KEYWORD_ONLY parameters keep their position since Python allows them to have defaults in any order.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :转换函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: Function to transform</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 具有修改过的签名的函数(相同的函数对象，更新 __ 签名_)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Function with modified signature (same function object, updated __signature__)</p></details>

### `get_context`

`python`

<pre v-pre><code>get_context() -&gt; Context</code></pre>

<p v-pre>直接获取当前 FastMCP 背景实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current FastMCP Context instance directly.</p></details>

### `get_server`

`python`

<pre v-pre><code>get_server() -&gt; FastMCP</code></pre>

<p v-pre>直接获取当前 FastMCP 服务器实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current FastMCP server instance directly.</p></details>

<p v-pre>在后台任务工作者中，任务扩展的解析器首先被咨询，因此一个挂载的子任务解决到儿童服务器而不是启动工作进程的根(# 3571).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In a background-task worker the tasks extension's resolver is consulted first, so a mounted-child task resolves to the child server rather than the root that started the worker (#3571).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 活动 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The active FastMCP server</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果上下文中没有服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no server in context</p></details>

### `get_session`

`python`

<pre v-pre><code>get_session(session_id: str) -&gt; Session</code></pre>

<p v-pre>解决并验证一个 <code>Session</code> ，以表示一个明示 <code>session_id</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve and validate a <code>Session</code> for an explicit <code>session_id</code>.</p></details>

<p v-pre>与 <code>session_id: SessionId</code> 工具参数对齐(代理从 <code>create_session</code> 获得一个ID，并传回). 对于一个没有代理通过功能的每个用户的单桶，注射 <code>session: UserSession</code> 代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pair with a <code>session_id: SessionId</code> tool argument (the agent obtains an id from <code>create_session</code> and passes it back). For a single per-user bucket with nothing for the agent to pass, inject <code>session: UserSession</code> instead.</p></details>

<p v-pre>国家按键 <code>(principal, session_id)</code> :经认证的校长是隔离墙， <code>session_id</code> 在其中组织会话。 id一定是在目前主机下由 <code>create_session</code> 计时;一个从未创建，或者在不同的主机下创建的id会提高 <code>InvalidSession</code> ，而不是解析为新鲜的空桶(具体原因在调试级别上记录，从未返回调用者).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>State is keyed by <code>(principal, session_id)</code>: the authenticated principal is the isolation wall and <code>session_id</code> organizes sessions within it. The id must have been minted by <code>create_session</code> under the current principal; an id that was never created, or created under a different principal, raises <code>InvalidSession</code> rather than resolving to a fresh empty bucket (the specific reason is logged at debug level, never returned to the caller).</p></details>

<p v-pre>如 <code>get_server()</code> ，这通过任务感知服务器解决，所以不需要前缘背景——它从一个 <code>task=True</code> 工具的 Docket 工作进程以及一个正常的请求中起作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Like <code>get_server()</code>, this resolves through the task-aware server, so it needs no foreground context — it works from a <code>task=True</code> tool's Docket worker as well as a normal request.</p></details>

### `get_http_request`

`python`

<pre v-pre><code>get_http_request() -&gt; Request</code></pre>

<p v-pre>获取当前 HTTP 请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current HTTP request.</p></details>

<p v-pre>Ties MCP SDK的要求_ctx先回，然后回落到 FastMCP 的HTTP上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tries MCP SDK's request_ctx first, then falls back to FastMCP's HTTP context.</p></details>

### `get_http_headers`

`python`

<pre v-pre><code>get_http_headers(include_all: bool = False, include: set[str] | None = None) -&gt; dict[str, str]</code></pre>

<p v-pre>如果有的话，从当前 HTTP 请求中提取请求头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract headers from the current HTTP request if available.</p></details>

<p v-pre>绝不提出例外，即使没有活动 HTTP 请求(在这种情况下返回空的指令)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Never raises an exception, even if there is no active HTTP request (in which case an empty dict is returned).</p></details>

<p v-pre>默认情况下，脱除问题头像 <code>content-length</code> ，证书头像 <code>authorization</code> 和 <code>cookie</code> ，如果被转至下游服务，就会引起问题。 如果 <code>include_all</code> 是True，则所有请求头都被退回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, strips problematic headers like <code>content-length</code>, and credential headers like <code>authorization</code> and <code>cookie</code>, that cause issues if forwarded to downstream services. If <code>include_all</code> is True, all headers are returned.</p></details>

<p v-pre><code>include</code> 参数允许包含特定头符，即使它们通常会被排除在外。 这对需要将授权头转发到上游 MCP 服务器的代理传输有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>include</code> parameter allows specific headers to be included even if they would normally be excluded. This is useful for proxy transports that need to forward authorization headers to upstream MCP servers.</p></details>

### `get_access_token`

`python`

<pre v-pre><code>get_access_token() -&gt; AccessToken | None</code></pre>

<p v-pre>从当前上下文获取 FastMCP 访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the FastMCP access token from the current context.</p></details>

<p v-pre>此函数首先试图从当前 HTTP 请求的范围中获取令牌，对于SDK 的 auth_context_var 的长寿连接来说，其更可靠，其特性在令牌刷新后可能会变得stale。 如果无请求，则回落到SDK的上下文 var.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function first tries to get the token from the current HTTP request's scope, which is more reliable for long-lived connections where the SDK's auth_context_var may become stale after token refresh. Falls back to the SDK's context var if no request is available.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 访问证，如果有经认证的用户可用，无其他。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The access token if an authenticated user is available, None otherwise.</p></details>

### `without_injected_parameters`

`python`

<pre v-pre><code>without_injected_parameters(fn: Callable[..., Any]) -&gt; Callable[..., Any]</code></pre>

<p v-pre>创建一个不注入参数的包件函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a wrapper function without injected parameters.</p></details>

<p v-pre>返回一个将上下文、用户会议和 Docket 依赖参数排除在外的包头，使其安全地与 Pydantic TypeAdapter 一起用于生成和验证计划。 包装器内部处理所有依赖分辨率，调用时则进行上下文注射。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns a wrapper that excludes Context, UserSession, and Docket dependency parameters, making it safe to use with Pydantic TypeAdapter for schema generation and validation. The wrapper internally handles all dependency resolution and Context injection when called.</p></details>

<p v-pre>处理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles:</p></details>

<p v-pre>- 遗症注射(总是有效)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Legacy Context injection (always works)</p></details>

<p v-pre>- 取决于()注射(总是可行的 -- -- 使用备查目录或销售的DI引擎)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Depends() injection (always works - uses docket or vendored DI engine)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :具有上下文和/或依赖关系的原始函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: Original function with Context and/or dependencies</p></details>

<p v-pre>- <code>run_in_thread</code> :为同步 <code>fn</code> ，是否在解决依赖关系后将调用发送给工作进程线程。 默认为True。 设定为 False 调用 <code>fn</code> 内含事件环线程——线程- 功能库(例如。 Windows COM) (英语). 忽略了自动调频器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_in_thread</code>: For sync <code>fn</code>, whether to dispatch the call to a worker thread after resolving dependencies. Defaults to True. Set to False to call <code>fn</code> inline on the event loop thread — required for thread-affinity libraries (e.g. Windows COM). Ignored for async fns.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-不注入参数的 Async 包件功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Async wrapper function without injected parameters</p></details>

### `resolve_dependencies`

`python`

<pre v-pre><code>resolve_dependencies(fn: Callable[..., Any], arguments: dict[str, Any]) -&gt; AsyncGenerator[dict[str, Any], None]</code></pre>

<p v-pre>解决一个函数的依赖性 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve dependencies for a FastMCP function.</p></details>

<p v-pre>This function:</p>

<p v-pre>1. 从用户参数( 安全) 中过滤任何依赖性参数名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Filters out any dependency parameter names from user arguments (security)</p></details>

<p v-pre>2. 通过 DI 系统解析参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Resolves Depends() parameters via the DI system</p></details>

<p v-pre>过滤通过提供依赖参数名称的值，防止外部调用者压倒注入参数。 这是安全特征。 过滤的参数也为解析框架提供了信息，因此CallArgument()引用依赖参数解决了依赖性，而从来不是一个调用者提供值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The filtering prevents external callers from overriding injected parameters by providing values for dependency parameter names. This is a security feature. The filtered arguments also feed the resolution frame, so a CallArgument() reference to a dependency parameter resolves the dependency and never a caller-supplied value.</p></details>

<p v-pre>注：上下文注射是通过转换_context_注释()处理的，在注册时间将 <code>ctx: Context</code> 转换为 <code>ctx: Context = Depends(get_context)</code> ，所以所有注射都通过统一的DI系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: Context injection is handled via transform_context_annotations() which converts <code>ctx: Context</code> to <code>ctx: Context = Depends(get_context)</code> at registration time, so all injection goes through the unified DI system.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :解决依赖性的函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: The function to resolve dependencies for</p></details>

<p v-pre>- <code>arguments</code> :用户参数(可能包含匹配依赖名称的密钥，将被过滤出去)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: User arguments (may contain keys that match dependency names, which will be filtered out)</p></details>

### `CurrentContext`

`python`

<pre v-pre><code>CurrentContext() -&gt; Context</code></pre>

<p v-pre>获取当前 FastMCP 背景实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current FastMCP Context instance.</p></details>

<p v-pre>这种依赖性为当前 MCP 操作提供了访问活动 FastMCP 上下文(工具/资源/即时调用).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency provides access to the active FastMCP Context for the current MCP operation (tool/resource/prompt call).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 取决于活动上下文实例的依赖性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to the active Context instance</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果找不到活动上下文(在解析期间)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no active context found (during resolution)</p></details>

### `OptionalCurrentContext`

`python`

<pre v-pre><code>OptionalCurrentContext() -&gt; Context | None</code></pre>

<p v-pre>获取当前 FastMCP 背景，或者在没有上下文活动时无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current FastMCP Context, or None when no context is active.</p></details>

### `CurrentFastMCP`

`python`

<pre v-pre><code>CurrentFastMCP() -&gt; FastMCP</code></pre>

<p v-pre>获取当前 FastMCP 服务器实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current FastMCP server instance.</p></details>

<p v-pre>这种依赖性提供了对活动 FastMCP 服务器的访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency provides access to the active FastMCP server.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 解决当前 FastMCP 服务器的依赖性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to the active FastMCP server</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果上下文中没有服务器(在解析期间)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no server in context (during resolution)</p></details>

### `CurrentRequest`

`python`

<pre v-pre><code>CurrentRequest() -&gt; Request</code></pre>

<p v-pre>获取当前 HTTP 请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current HTTP request.</p></details>

<p v-pre>此依赖性为当前HTTP请求提供了访问 Starlette 请求对象。 仅在运行HTTP传输(SSE或 Streamable HTTP )时可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency provides access to the Starlette Request object for the current HTTP request. Only available when running over HTTP transports (SSE or Streamable HTTP).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-对活动方的依赖 Starlette</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to the active Starlette Request</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果上下文中没有HTTP请求(如STIO传输)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no HTTP request in context (e.g., STDIO transport)</p></details>

### `CurrentHeaders`

`python`

<pre v-pre><code>CurrentHeaders() -&gt; dict[str, str]</code></pre>

<p v-pre>获取 HTTP 请求头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current HTTP request headers.</p></details>

<p v-pre>此依赖性为当前请求提供了访问 HTTP 头条，包括 <code>authorization</code> 财务报告和已审计财务报表 <code>cookie</code> 头，哪个 <code>get_http_headers()</code> 默认扣款。 当没有 HTTP 请求时返回空词典，使其安全使用可能运行于任何传输的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency provides access to the HTTP headers for the current request, including the <code>authorization</code> and <code>cookie</code> headers, which <code>get_http_headers()</code> withholds by default. Returns an empty dictionary when no HTTP request is available, making it safe to use in code that might run over any transport.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 解决标题名称词典 -&gt; 值的依赖</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to a dictionary of header name -&gt; value</p></details>

### `CurrentAccessToken`

`python`

<pre v-pre><code>CurrentAccessToken() -&gt; AccessToken</code></pre>

<p v-pre>为认证的用户获取当前访问令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current access token for the authenticated user.</p></details>

<p v-pre>这种依赖性为当前认证的请求提供了访问 AccessToken 的机会。 如果没有认证，则会产生错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency provides access to the AccessToken for the current authenticated request. Raises an error if no authentication is present.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 确定主动AccessToken的依赖性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to the active AccessToken</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果没有认证用户(使用获取_ access_token() 供选择)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no authenticated user (use get_access_token() for optional)</p></details>

### `TokenClaim`

`python`

<pre v-pre><code>TokenClaim(name: str) -&gt; str</code></pre>

<p v-pre>从访问符上获取一个具体的索赔要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a specific claim from the access token.</p></details>

<p v-pre>这种依赖从当前访问符中提取一个单一的索偿值。 它可以在不需要全信标对象的情况下，获得用户识别符，角色或其他信标的主张。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency extracts a single claim value from the current access token. It's useful for getting user identifiers, roles, or other token claims without needing the full token object.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :提取权的主张名称(如"oid","sub","email").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The name of the claim to extract (e.g., "oid", "sub", "email")</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 以字符串形式确定索赔价值的依赖性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to the claim value as a string</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果无访问令牌或索赔缺失</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no access token is available or claim is missing</p></details>

## 类

### `FastMCPRequestContext`

<p v-pre>FastMCP - 拥有的包装器围绕SDK的每请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP-owned wrapper around the SDK's per-request context.</p></details>

<p v-pre>SDK v2 跑者将每个操作员手拿一个新鲜的 <code>ServerRequestContext</code> 作为论据，而不是通过背景Var来公开。 FastMCP 拥有此背景Var ( <code>fastmcp_request_ctx</code> )，每个请求适配器在处理器的顶端绑定一个 <code>FastMCPRequestContext</code> (初始化的中间软件也绑定它).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The SDK v2 runner hands each handler a fresh <code>ServerRequestContext</code> as an argument rather than exposing it through a ContextVar. FastMCP owns this ContextVar (<code>fastmcp_request_ctx</code>) and each request adapter binds a <code>FastMCPRequestContext</code> at the top of the handler (and the initialize middleware binds it too).</p></details>

<p v-pre>包装器而不是原始上下文，因为SDK的 <code>ServerRequestContext.meta</code> 是只携带 <code>progress_token</code> 的光线 <code>RequestParamsMeta</code> TypedDict——它不携带 <code>_meta.fastmcp</code> 或分布式追踪母体。 住在原始的石板里 <code>_meta</code> ，包装器曾经举起过如此下游的消费者有一个稳定的表面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A wrapper rather than the raw context because the SDK's <code>ServerRequestContext.meta</code> is a bare <code>RequestParamsMeta</code> TypedDict that only carries <code>progress_token</code> — it does not carry <code>_meta.fastmcp</code> or the distributed-trace parent. Those live in the raw params dict under <code>_meta</code>, which this wrapper lifts once so downstream consumers have a stable surface.</p></details>

### `ProgressLike`

<p v-pre>进度跟踪接口协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for progress tracking interface.</p></details>

<p v-pre>定义InMemory Process(服务器上下文)和 Docket 's Process(工作进程上下文)之间的共同界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Defines the common interface between InMemoryProgress (server context) and Docket's Progress (worker context).</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `current`

`python`

<pre v-pre><code>current(self) -&gt; int | None</code></pre>

<p v-pre>当前进展值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Current progress value.</p></details>

#### `total`

`python`

<pre v-pre><code>total(self) -&gt; int</code></pre>

<p v-pre>总/目标进度值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Total/target progress value.</p></details>

#### `message`

`python`

<pre v-pre><code>message(self) -&gt; str | None</code></pre>

<p v-pre>当前的进展信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Current progress message.</p></details>

#### `set_total`

`python`

<pre v-pre><code>set_total(self, total: int) -&gt; None</code></pre>

<p v-pre>设定进度跟踪的总量/目标值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the total/target value for progress tracking.</p></details>

#### `increment`

`python`

<pre v-pre><code>increment(self, amount: int = 1) -&gt; None</code></pre>

<p v-pre>原子递增当前进度值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Atomically increment the current progress value.</p></details>

#### `set_message`

`python`

<pre v-pre><code>set_message(self, message: str | None) -&gt; None</code></pre>

<p v-pre>更新进度状态信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update the progress status message.</p></details>

### `InMemoryProgress`

<p v-pre>用于即时工具执行的内存进度跟踪器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In-memory progress tracker for immediate tool execution.</p></details>

<p v-pre>提供与 Docket 进步相同的接口，但存储状态在内存中而不是 Redis . 可用于测试和立即执行，因为不需要在各种过程中看到进展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides the same interface as Docket's Progress but stores state in memory instead of Redis. Useful for testing and immediate execution where progress doesn't need to be observable across processes.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `current`

`python`

<pre v-pre><code>current(self) -&gt; int | None</code></pre>

#### `total`

`python`

<pre v-pre><code>total(self) -&gt; int</code></pre>

#### `message`

`python`

<pre v-pre><code>message(self) -&gt; str | None</code></pre>

#### `set_total`

`python`

<pre v-pre><code>set_total(self, total: int) -&gt; None</code></pre>

<p v-pre>设定进度跟踪的总量/目标值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the total/target value for progress tracking.</p></details>

#### `increment`

`python`

<pre v-pre><code>increment(self, amount: int = 1) -&gt; None</code></pre>

<p v-pre>原子递增当前进度值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Atomically increment the current progress value.</p></details>

#### `set_message`

`python`

<pre v-pre><code>set_message(self, message: str | None) -&gt; None</code></pre>

<p v-pre>更新进度状态信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update the progress status message.</p></details>

### `Progress`

<p v-pre>服务器和工作进程两方面都起作用的进步依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Progress dependency that works in both server and worker contexts.</p></details>

<p v-pre>在一个 Docket 工作进程中，执行 Redis 的代表支持进展(可观察跨程序)。 否则，使用内膜跟踪。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In a Docket worker, delegates to the execution's Redis-backed progress (observable across processes). Otherwise, uses in-memory tracking.</p></details>

<p v-pre>共同的默认实例充当了无状态工厂—— <code>__aenter__</code> 创造了新的 <code>Progress</code> 每次引用，因此并行任务永远不能共享可变状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The shared default instance acts as a stateless factory — <code>__aenter__</code> creates a fresh <code>Progress</code> per invocation so concurrent tasks never share mutable state.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `current`

`python`

<pre v-pre><code>current(self) -&gt; int | None</code></pre>

<p v-pre>当前进展值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Current progress value.</p></details>

#### `total`

`python`

<pre v-pre><code>total(self) -&gt; int</code></pre>

<p v-pre>总/目标进度值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Total/target progress value.</p></details>

#### `message`

`python`

<pre v-pre><code>message(self) -&gt; str | None</code></pre>

<p v-pre>当前的进展信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Current progress message.</p></details>

#### `set_total`

`python`

<pre v-pre><code>set_total(self, total: int) -&gt; None</code></pre>

<p v-pre>设定进度跟踪的总量/目标值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the total/target value for progress tracking.</p></details>

#### `increment`

`python`

<pre v-pre><code>increment(self, amount: int = 1) -&gt; None</code></pre>

<p v-pre>原子递增当前进度值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Atomically increment the current progress value.</p></details>

#### `set_message`

`python`

<pre v-pre><code>set_message(self, message: str | None) -&gt; None</code></pre>

<p v-pre>更新进度状态信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update the progress status message.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
