---
title: "fastmcp.server.context"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.context

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-context.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-context)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 参考setmcp.server.context模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.context module.</p></details>

## 函数

### `set_transport`

`python`

<pre v-pre><code>set_transport(transport: TransportType) -&gt; Token[TransportType | None]</code></pre>

<p v-pre>设置当前传输类型。 返回重置的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the current transport type. Returns token for reset.</p></details>

### `reset_transport`

`python`

<pre v-pre><code>reset_transport(token: Token[TransportType | None]) -&gt; None</code></pre>

<p v-pre>重置传输到上一个值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reset transport to previous value.</p></details>

### `set_context`

`python`

<pre v-pre><code>set_context(context: Context) -&gt; Generator[Context, None, None]</code></pre>

## 类

### `LogData`

<p v-pre>将日志参数传递给客户端处理器的数据对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Data object for passing log arguments to client-side handlers.</p></details>

<p v-pre>这提供了一个接口，可以匹配 Python 标准库记录，用于与结构化的日志兼容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provides an interface to match the Python standard library logging, for compatibility with structured logging.</p></details>

### `Context`

<p v-pre>提供 MCP 功能访问的上下文对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Context object providing access to MCP capabilities.</p></details>

<p v-pre>这为 MCP 的RequestContext功能提供了更清洁的界面。 它被注入到通过类型提示请求它的工具和资源函数中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provides a cleaner interface to MCP's RequestContext functionality. It gets injected into tool and resource functions that request it via type hints.</p></details>

<p v-pre>要在工具函数中使用上下文，请添加一个带有上下文类型注释的参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use context in a tool function, add a parameter with the Context type annotation:</p></details>

`python`

<pre v-pre><code>@server.tool&#10;async def my_tool(x: int, ctx: Context) -&gt; str:&#10;    # Log messages to the client&#10;    await ctx.info(f"Processing {x}")&#10;    await ctx.debug("Debug info")&#10;    await ctx.warning("Warning message")&#10;    await ctx.error("Error message")&#10;&#10;    # Report progress&#10;    await ctx.report_progress(50, 100, "Processing")&#10;&#10;    # Access resources&#10;    data = await ctx.read_resource("resource://data")&#10;&#10;    # Get request info&#10;    request_id = ctx.request_id&#10;    client_id = ctx.client_id&#10;&#10;    # Manage state (persists across requests on handshake-era sessions)&#10;    await ctx.set_state("key", "value")&#10;    value = await ctx.get_state("key")&#10;&#10;    # Store non-serializable values for the current request only&#10;    await ctx.set_state("client", http_client, serializable=False)&#10;&#10;    return str(x)</code></pre>

<p v-pre>州管理：背景状态由 <code>session_id</code> 键入。 在身份识别符持续到 MCP 会话的握手时代(legacy)连接上，状态在请求之间持续存在，在客户端之间被隔离。 在 2026-07-28 连接上，默认 <code>Client</code> 谈判，每个请求都是新连接，因此状态不会结转到下一个请求。 使用Session State获取必须超过请求的数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>State Management: Context state is keyed by <code>session_id</code>. On handshake-era (legacy) connections that identifier lasts for the MCP session, so state persists across requests and is isolated between clients. On 2026-07-28 connections, which <code>Client</code> negotiates by default, every request is a fresh connection, so state does not carry over to the next request. Use Session State for data that must outlive a request.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>上下文参数名称只要附加上下文注释即可成为任何内容。 上下文是可选的——不需要它的工具可以省略参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The context parameter name can be anything as long as it's annotated with Context. The context is optional - tools that don't need it can omit the parameter.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `is_background_task`

`python`

<pre v-pre><code>is_background_task(self) -&gt; bool</code></pre>

<p v-pre>当后台任务运行时，情况是真实的 ( Docket 工作进程)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>True when this context is running in a background task (Docket worker).</p></details>

<p v-pre>True, importment <code>ctx.elicit()</code> 无法使用;当任务重运行时，返回 <code>InputRequiredResult</code> 并读 <code>ctx.input_responses</code> / <code>ctx.request_state</code> ，以收集输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When True, imperative <code>ctx.elicit()</code> is unavailable; gather input by returning an <code>InputRequiredResult</code> and reading <code>ctx.input_responses</code> / <code>ctx.request_state</code> when the task re-runs.</p></details>

#### `task_id`

`python`

<pre v-pre><code>task_id(self) -&gt; str | None</code></pre>

<p v-pre>如果在后台任务中运行，获取后台任务 ID。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the background task ID if running in a background task.</p></details>

<p v-pre>如果未在后台任务上下文中运行，则返回无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns None if not running in a background task context.</p></details>

#### `origin_request_id`

`python`

<pre v-pre><code>origin_request_id(self) -&gt; str | None</code></pre>

<p v-pre>如果有的话，请获取此执行请求的ID。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the request ID that originated this execution, if available.</p></details>

<p v-pre>在前景请求模式中，这是当前请求_id. 在后台任务模式中，如果任务可用，则在任务提交时会捕获此请求_ id。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In foreground request mode, this is the current request_id. In background task mode, this is the request_id captured when the task was submitted, if one was available.</p></details>

#### `fastmcp`

`python`

<pre v-pre><code>fastmcp(self) -&gt; FastMCP</code></pre>

<p v-pre>获得 FastMCP 例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the FastMCP instance.</p></details>

#### `request_context`

`python`

<pre v-pre><code>request_context(self) -&gt; FastMCPRequestContext | None</code></pre>

<p v-pre>访问基本请求背景。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access to the underlying request context.</p></details>

<p v-pre>当 MCP 会话尚未建立时返回无。 返回 FastMCP请求Context 包件，一旦有 MCP 会话可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns None when the MCP session has not been established yet. Returns the FastMCPRequestContext wrapper once the MCP session is available.</p></details>

<p v-pre>对于HTTP请求在中间软件中访问，使用 <code>get_http_request()</code> 从sitemcp.server.dependencience，不管 MCP 会话是否可用，都有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For HTTP request access in middleware, use <code>get_http_request()</code> from fastmcp.server.dependencies, which works whether or not the MCP session is available.</p></details>

<p v-pre>中间软件示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example in middleware:</p></details>

`python`

<pre v-pre><code>async def on_request(self, context, call_next):&#10;    ctx = context.fastmcp_context&#10;    if ctx.request_context:&#10;        # MCP session available - can access session_id, request_id, etc.&#10;        session_id = ctx.session_id&#10;    else:&#10;        # MCP session not available yet - use HTTP helpers&#10;        from fastmcp.server.dependencies import get_http_request&#10;        request = get_http_request()&#10;    return await call_next(context)</code></pre>

#### `client_extension_settings`

`python`

<pre v-pre><code>client_extension_settings(self, identifier: str) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>此请求的每个请求选择设置为 MCP 扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This request's per-request opt-in settings for an MCP extension.</p></details>

<p v-pre>SEP -2133 延期谈判每一份请求：客户在每份请求中重复其延期能力 <code>_meta</code> 下级 <code>io.modelcontextprotocol/clientCapabilities</code> → <code>extensions</code> → <code>identifier</code> . 返回此请求所选择的扩展时所宣布的设置 dict( 可能是空的)，或者 <code>None</code> 返回它不是( 或没有活动请求)。 这个连接了一个扩展的 <code>tools/call</code> 截击器——它接收了一个 FastMCP <code>Context</code> ——到请求中宣布的客户能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SEP-2133 extensions negotiate per request: the client repeats its extension capabilities in each request's <code>_meta</code> under <code>io.modelcontextprotocol/clientCapabilities</code> → <code>extensions</code> → <code>identifier</code>. Returns the declared settings dict (possibly empty) when the extension was opted in for this request, or <code>None</code> when it was not (or there is no active request). This bridges an extension's <code>tools/call</code> interceptor — which receives a FastMCP <code>Context</code> — to the request's declared client capabilities.</p></details>

#### `input_responses`

`python`

<pre v-pre><code>input_responses(self) -&gt; mcp_types.InputResponses | None</code></pre>

<p v-pre>客户对先前的答复 <code>InputRequiredResult.input_requests</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client responses to a prior <code>InputRequiredResult.input_requests</code>.</p></details>

<p v-pre>多轮护航频道( SEP -2322]. 一个守护工具检查这个，以决定每回合的操作： <code>None</code> 在初始回合(还没有要求，或者客户端没有回复就重新测试)，所以工具返回一个 <code>InputRequiredResult</code> 来询问;在后一轮呈现，所以工具读取答案和收益。 这是一种按键匹配 <code>input_requests</code> 映射工具的映射;每个值都是客户端对该请求的结果(a <code>ElicitResult</code> , <code>CreateMessageResult</code> ，或 <code>ListRootsResult</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The multi-round-trip guard channel (SEP-2322). A guard tool inspects this to decide what to do on each round: <code>None</code> on the initial round (nothing has been asked yet, or the client retried without responses), so the tool returns an <code>InputRequiredResult</code> to ask; present on a later round, so the tool reads the answers and proceeds. It is a mapping whose keys match the <code>input_requests</code> map the tool minted; each value is the client's result for that request (an <code>ElicitResult</code>, <code>CreateMessageResult</code>, or <code>ListRootsResult</code>).</p></details>

<p v-pre>在后台任务中没有线请求，因此这回落到所交付的任务内守护环(参见任务扩展)的响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In a background task there is no wire request, so this falls back to the responses the in-task guard loop delivered (see the tasks extension).</p></details>

#### `request_state`

`python`

<pre v-pre><code>request_state(self) -&gt; str | None</code></pre>

<p v-pre>之前的不透明状态回响 <code>InputRequiredResult.request_state</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Opaque state echoed from a prior <code>InputRequiredResult.request_state</code>.</p></details>

<p v-pre>多轮护航通道( SEP - 2322):任何在较早的一轮上放置 <code>InputRequiredResult.request_state</code> 的工具都在这里交回(如平话——框架封在线上，在工具运行前解封，因此在读完之前，篡改被拒绝). <code>None</code> 初轮中。 用它来绕几圈来携带少量的计算状态而不重新定义它</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The multi-round-trip guard channel (SEP-2322): whatever a tool put in <code>InputRequiredResult.request_state</code> on an earlier round is handed back here (as plaintext — the framework seals it on the wire and unseals it before the tool runs, so tampering is rejected before this is read). <code>None</code> on the initial round. Use it to carry a small amount of computed state across rounds without re-deriving it.</p></details>

<p v-pre>在后台任务中没有线请求，因此这回落到状态中重新注入的任务内守护环(参见任务扩展).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In a background task there is no wire request, so this falls back to the state the in-task guard loop re-injected (see the tasks extension).</p></details>

#### `lifespan_context`

`python`

<pre v-pre><code>lifespan_context(self) -&gt; dict[str, Any]</code></pre>

<p v-pre>访问服务器的生命周期背景。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access the server's lifespan context.</p></details>

<p v-pre>返回由*this* 服务器生命周期函数生成的上下文。 对于一个挂载的孩子来说，这是孩子自己的生命周期，而不是父母的生命周期—— MCP 会话总是属于父母，因此从请求上下文读取会还给父母的。 我们直接从服务器的缓存生命周期结果读取，由每个服务器设定 <code>_lifespan_manager</code> ，不管挂载位置如何。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the context dict yielded by *this* server's lifespan function. For a mounted child this is the child's own lifespan, not the parent's — the MCP session always belongs to the parent, so reading from the request context would return the parent's. We read directly from the server's cached lifespan result instead, which is set by the per-server <code>_lifespan_manager</code> regardless of mount position.</p></details>

<p v-pre>如果没有配置生命周期，返回空的指令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns an empty dict if no lifespan was configured.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>@server.tool&#10;def my_tool(ctx: Context) -&gt; str:&#10;    db = ctx.lifespan_context.get("db")&#10;    if db:&#10;        return db.query("SELECT 1")&#10;    return "No database connection"</code></pre>

#### `report_progress`

`python`

<pre v-pre><code>report_progress(self, progress: float, total: float | None = None, message: str | None = None) -&gt; None</code></pre>

<p v-pre>报告当前行动的进展情况。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Report progress for the current operation.</p></details>

<p v-pre>既在前景( MCP 进度通知)，又在背景( Docket 任务执行)背景下工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Works in both foreground (MCP progress notifications) and background (Docket task execution) contexts.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>progress</code> :当前进度值，例如： 24</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>progress</code>: Current progress value e.g. 24</p></details>

<p v-pre>- <code>total</code> :可选总值，例如： 100</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>total</code>: Optional total value e.g. 100</p></details>

<p v-pre>- <code>message</code> :描述当前进展的可选状态信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message</code>: Optional status message describing current progress</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self) -&gt; list[SDKResource]</code></pre>

<p v-pre>列出服务器上的所有可用资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all available resources from the server.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器上可用的资源对象列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of Resource objects available on the server</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self) -&gt; list[SDKPrompt]</code></pre>

<p v-pre>列出服务器上的所有可用的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all available prompts from the server.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器上可用的快速对象列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of Prompt objects available on the server</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, arguments: dict[str, Any] | None = None) -&gt; GetPromptResult</code></pre>

<p v-pre>获得带有可选参数的提示名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a prompt by name with optional arguments.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> : 获取的提示的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The name of the prompt to get</p></details>

<p v-pre>- <code>arguments</code> :可选论点传递给迅速</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Optional arguments to pass to the prompt</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 快速的结果</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The prompt result</p></details>

#### `read_resource`

`python`

<pre v-pre><code>read_resource(self, uri: str | AnyUrl) -&gt; ResourceResult</code></pre>

<p v-pre>由 URI 读取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a resource by URI.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> : 资源URI读取</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: Resource URI to read</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 含有内容的资源回收</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ResourceResult with contents</p></details>

#### `log`

`python`

<pre v-pre><code>log(self, message: str, level: LoggingLevel | None = None, logger_name: str | None = None, extra: Mapping[str, Any] | None = None) -&gt; None</code></pre>

<p v-pre>向客户端发送日志消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a log message to the client.</p></details>

<p v-pre>发送到客户端的消息也会登录到 <code>fastmcp.server.context.to_client</code> 的日志中，其级别为 <code>DEBUG</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages sent to Clients are also logged to the <code>fastmcp.server.context.to_client</code> logger with a level of <code>DEBUG</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>message</code> :日志信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message</code>: Log message</p></details>

<p v-pre>- <code>level</code> :可选日志级别。 一种"调试","信息","通知","警告","错误","关键","警报"，或"紧急". 默认是"info".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>level</code>: Optional log level. One of "debug", "info", "notice", "warning", "error", "critical", "alert", or "emergency". Default is "info".</p></details>

<p v-pre>- <code>logger_name</code> :可选日志名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>logger_name</code>: Optional logger name</p></details>

<p v-pre>- <code>extra</code> :用于附加参数的可选映射</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>extra</code>: Optional mapping for additional arguments</p></details>

#### `transport`

`python`

<pre v-pre><code>transport(self) -&gt; TransportType | None</code></pre>

<p v-pre>获取当前传输类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current transport type.</p></details>

<p v-pre>返回运行此服务器所用的传输类型：" stdio ","sse"，或"流线可读 - http"。 如果在服务器上下文之外调用，则返回无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the transport type used to run this server: "stdio", "sse", or "streamable-http". Returns None if called outside of a server context.</p></details>

#### `client_supports_extension`

`python`

<pre v-pre><code>client_supports_extension(self, extension_id: str) -&gt; bool</code></pre>

<p v-pre>检查连接客户端是否支持给定的 MCP 扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check whether the connected client supports a given MCP extension.</p></details>

<p v-pre>检查客户端所申报的 <code>extensions</code> 能力，从会话的 <code>client_capabilities</code> 读取。 分会话以请求模式和后台任务模式提供，即时会话保留了宣布的能力。 <code>False</code> 当没有会话(例如，分布式工作进程没有直播会话，或在任何上下文之外)或当客户端没有为扩展作广告时，返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inspects the <code>extensions</code> capability the client declared, read from the session's <code>client_capabilities</code>. The session is available in request mode and in background-task mode, where the snapshot session preserves the declared capabilities. Returns <code>False</code> when no session is available (e.g., a distributed worker with no live session, or outside any context) or when the client did not advertise the extension.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 fastmcp.apps.config 导入 UI_EXTENSION_ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp.apps.config import UI_EXTENSION_ID</p></details>

<p v-pre>@mcp.tool async def my_tool(ctx: Context) -&gt; str: if ctx.client_supports_extension(UI_EXTENSION_ID): return "UI-capable client" return "text-only client"</p>

#### `client_id`

`python`

<pre v-pre><code>client_id(self) -&gt; str | None</code></pre>

<p v-pre>如果有客户身份，请提供</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the client ID if available.</p></details>

#### `request_id`

`python`

<pre v-pre><code>request_id(self) -&gt; str</code></pre>

<p v-pre>获取此请求的唯一身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the unique ID for this request.</p></details>

<p v-pre>如果 MCP 请求上下文不可用，则要加高运行时点 Error。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises RuntimeError if MCP request context is not available.</p></details>

#### `session_id`

`python`

<pre v-pre><code>session_id(self) -&gt; str</code></pre>

<p v-pre>获取当前 MCP 连接的标识符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the identifier of the current MCP connection.</p></details>

<p v-pre>在握手时代(legacy)连接上，这对整个会话 MCP 是稳定的：谈判会话ID 超过流式HTTP，或者每个会话生成一次在其他传输上。 在 2026-07-28 连接上， <code>Client</code> 默认谈判，每个请求都是自己的连接，并获得新的标识符，因此不能用于在工具调用之间共享数据。 使用会话状态来进行此操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On handshake-era (legacy) connections this is stable for the whole MCP session: the negotiated session ID over streamable HTTP, or an ID generated once per session on other transports. On 2026-07-28 connections, which <code>Client</code> negotiates by default, every request is its own connection and gets a new identifier, so it can't be used to share data between tool calls. Use Session State for that.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 谈判产生的会话 ID，如果有的话</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The negotiated session ID when there is one, otherwise a generated</p></details>

<p v-pre>- 连接的ID。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ID for the current connection.</p></details>

#### `session`

`python`

<pre v-pre><code>session(self) -&gt; ServerSession</code></pre>

<p v-pre>进入基础会话供高级使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access to the underlying session for advanced usage.</p></details>

<p v-pre>在请求模式中：从活动请求上下文返回会话。 在后台任务模式中：返回存储在上下文创建中的会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In request mode: Returns the session from the active request context. In background task mode: Returns the session stored at Context creation.</p></details>

<p v-pre>如果没有会话，则会提高运行时错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises RuntimeError if no session is available.</p></details>

#### `debug`

`python`

<pre v-pre><code>debug(self, message: str, logger_name: str | None = None, extra: Mapping[str, Any] | None = None) -&gt; None</code></pre>

<p v-pre>发送一个 <code>DEBUG</code> - 级别消息到连接 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a <code>DEBUG</code>-level message to the connected MCP Client.</p></details>

<p v-pre>发送到客户端的消息也会登录到 <code>fastmcp.server.context.to_client</code> 的日志中，其级别为 <code>DEBUG</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages sent to Clients are also logged to the <code>fastmcp.server.context.to_client</code> logger with a level of <code>DEBUG</code>.</p></details>

#### `info`

`python`

<pre v-pre><code>info(self, message: str, logger_name: str | None = None, extra: Mapping[str, Any] | None = None) -&gt; None</code></pre>

<p v-pre>发送一个 <code>INFO</code> - 级别消息到连接 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a <code>INFO</code>-level message to the connected MCP Client.</p></details>

<p v-pre>发送到客户端的消息也会登录到 <code>fastmcp.server.context.to_client</code> 的日志中，其级别为 <code>DEBUG</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages sent to Clients are also logged to the <code>fastmcp.server.context.to_client</code> logger with a level of <code>DEBUG</code>.</p></details>

#### `warning`

`python`

<pre v-pre><code>warning(self, message: str, logger_name: str | None = None, extra: Mapping[str, Any] | None = None) -&gt; None</code></pre>

<p v-pre>发送一个 <code>WARNING</code> - 级别消息到连接 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a <code>WARNING</code>-level message to the connected MCP Client.</p></details>

<p v-pre>发送到客户端的消息也会登录到 <code>fastmcp.server.context.to_client</code> 的日志中，其级别为 <code>DEBUG</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages sent to Clients are also logged to the <code>fastmcp.server.context.to_client</code> logger with a level of <code>DEBUG</code>.</p></details>

#### `error`

`python`

<pre v-pre><code>error(self, message: str, logger_name: str | None = None, extra: Mapping[str, Any] | None = None) -&gt; None</code></pre>

<p v-pre>发送一个 <code>ERROR</code> - 级别消息到连接 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a <code>ERROR</code>-level message to the connected MCP Client.</p></details>

<p v-pre>发送到客户端的消息也会登录到 <code>fastmcp.server.context.to_client</code> 的日志中，其级别为 <code>DEBUG</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages sent to Clients are also logged to the <code>fastmcp.server.context.to_client</code> logger with a level of <code>DEBUG</code>.</p></details>

#### `send_notification`

`python`

<pre v-pre><code>send_notification(self, notification: mcp_types.ServerNotification) -&gt; None</code></pre>

<p v-pre>立即向客户发送通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a notification to the client immediately.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>notification</code> : MCP 通知实例(例如，工具列表更改通知())</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>notification</code>: An MCP notification instance (e.g., ToolListChangedNotification())</p></details>

#### `close_sse_stream`

`python`

<pre v-pre><code>close_sse_stream(self) -&gt; None</code></pre>

<p v-pre>关闭当前响应流以触发客户端重联。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Close the current response stream to trigger client reconnection.</p></details>

<p v-pre>当使用配置了事件Store的StreamableHTTP传输时，这种方法会优雅地关闭当前请求的HTTP连接。 客户端会自动重联(在 <code>retry_interval</code> 毫秒后)，并通过事件Store恢复接收其遗留下来的事件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using StreamableHTTP transport with an EventStore configured, this method gracefully closes the HTTP connection for the current request. The client will automatically reconnect (after <code>retry_interval</code> milliseconds) and resume receiving events from where it left off via the EventStore.</p></details>

<p v-pre>这对长期运行的操作有用，以避免负载平衡器超时。 与其将连接打开几分钟，不如定期关闭，让客户端重新连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for long-running operations to avoid load balancer timeouts. Instead of holding a connection open for minutes, you can periodically close and let the client reconnect.</p></details>

#### `elicit`

`python`

<pre v-pre><code>elicit(self, message: str, response_type: type[T]) -&gt; AcceptedElicitation[T] | DeclinedElicitation | CancelledElicitation</code></pre>

<p v-pre>接受的引证将包含响应数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The accepted elicitation will contain the response data</p></details>

#### `elicit`

`python`

<pre v-pre><code>elicit(self, message: str, response_type: list[str]) -&gt; AcceptedElicitation[str] | DeclinedElicitation | CancelledElicitation</code></pre>

<p v-pre>当响应_类型是字符串列表时，已接受的引出将包含选定的字符串响应</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When response_type is a list of strings, the accepted elicitation will contain the selected string response</p></details>

#### `elicit`

`python`

<pre v-pre><code>elicit(self, message: str, response_type: dict[str, dict[str, str]]) -&gt; AcceptedElicitation[str] | DeclinedElicitation | CancelledElicitation</code></pre>

<p v-pre>当响应_ 类型是标题 dict 的 dict 映射密钥时，接受的引出将包含选中的密钥</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When response_type is a dict mapping keys to title dicts, the accepted elicitation will contain the selected key</p></details>

#### `elicit`

`python`

<pre v-pre><code>elicit(self, message: str, response_type: list[list[str]]) -&gt; AcceptedElicitation[list[str]] | DeclinedElicitation | CancelledElicitation</code></pre>

<p v-pre>当响应_类型是包含字符串列表(多选择)的列表时，被接受的引出将包含一个选中字符串列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When response_type is a list containing a list of strings (multi-select), the accepted elicitation will contain a list of selected strings</p></details>

#### `elicit`

`python`

<pre v-pre><code>elicit(self, message: str, response_type: list[dict[str, dict[str, str]]]) -&gt; AcceptedElicitation[list[str]] | DeclinedElicitation | CancelledElicitation</code></pre>

<p v-pre>当响应_类型是包含标题 dict 映射密钥( 带有标题的多选择) 的列表时，被接受的引出将包含一个选中密钥的列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When response_type is a list containing a dict mapping keys to title dicts (multi-select with titles), the accepted elicitation will contain a list of selected keys</p></details>

#### `elicit`

`python`

<pre v-pre><code>elicit(self, message: str, response_type: type[T] | list[str] | dict[str, dict[str, str]] | list[list[str]] | list[dict[str, dict[str, str]]]) -&gt; AcceptedElicitation[T] | AcceptedElicitation[dict[str, Any]] | AcceptedElicitation[str] | AcceptedElicitation[list[str]] | DeclinedElicitation | CancelledElicitation</code></pre>

<p v-pre>向客户发送请求，等待答复。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send an elicitation request to the client and await the response.</p></details>

<p v-pre>随时拨打这种方法，通过客户端向用户请求额外信息。 客户端必须支持引出，否则请求会出错。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call this method at any time to request additional information from the user through the client. The client must support elicitation, or the request will error.</p></details>

<p v-pre>注意 MCP 协议只支持具有原始类型的简单对象计划。 您可以提供数据类，TypedDict，或 BaseModel 来遵循。 如果您提供原始类型，则会为 MCP 交互生成一个具有单一"值"字段的物体计划，并在响应后自动解构成原始类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note that the MCP protocol only supports simple object schemas with primitive types. You can provide a dataclass, TypedDict, or BaseModel to comply. If you provide a primitive type, an object schema with a single "value" field will be generated for the MCP interaction and automatically deconstructed into the primitive type upon response.</p></details>

<p v-pre><code>response_type</code> 需要这样。 Pass <code>bool</code> 当您只需要确认;空的计程器会让一些客户端渲染出空的，不起作用的形式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>response_type</code> is required. Pass <code>bool</code> when all you need is a confirmation; an empty schema leaves some clients rendering an empty, non-functional form.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>message</code> :解释需要何种信息的可人阅读的信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message</code>: A human-readable message explaining what information is needed</p></details>

<p v-pre>- <code>response_type</code> :反应的种类，它应该是原始类型或数据类或BaseModel. 如果它是原始类型，则会产生一个具有单一"值"字段的物体计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>response_type</code>: The type of the response, which should be a primitive type or dataclass or BaseModel. If it is a primitive type, an object schema with a single "value" field will be generated.</p></details>

<p v-pre>- <code>response_title</code> :当 <code>response_type</code> 是scalar,literal,Enum，或dict/list的简称形式之一时，为包的 <code>value</code> 字段显示的可选标签。 覆盖自动生成的"Value"标签。 升 <code>TypeError</code> 如果通过 BaseModel，数据类，或 <code>None</code> 响应类型(在模型上使用 <code>Field(title=...)</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>response_title</code>: Optional label to display for the wrapped <code>value</code> field when <code>response_type</code> is a scalar, Literal, Enum, or one of the dict/list shorthand forms. Overrides the auto-generated "Value" label. Raises <code>TypeError</code> if passed with a BaseModel, dataclass, or <code>None</code> response type (use <code>Field(title=...)</code> on the model instead).</p></details>

<p v-pre>- <code>response_description</code> :可选描述附在包扎的 <code>value</code> 字段上。 与范围规则相同 <code>response_title</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>response_description</code>: Optional description to attach to the wrapped <code>value</code> field. Same scope rules as <code>response_title</code>.</p></details>

#### `set_state`

`python`

<pre v-pre><code>set_state(self, key: str, value: Any) -&gt; None</code></pre>

<p v-pre>在州库中设置一个值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set a value in the state store.</p></details>

<p v-pre>默认情况下，数值会存储在州立商店的 <code>session_id</code> 之下。 它们在握手时代(遗留)连接上坚持各种要求，但不能在 2026-07-28 连接上坚持，因为 <code>session_id</code> 是按要求建立的;使用Session State来进行这些连接。 数值必须是JSON-序列可分(注释，列表，字符串，数字等).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, values are stored in the state store under <code>session_id</code>. They persist across requests on handshake-era (legacy) connections, but not on 2026-07-28 connections, where <code>session_id</code> is per-request; use Session State for those. Values must be JSON-serializable (dicts, lists, strings, numbers, etc.).</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>对于非序列值(如HTTP客户端，数据库连接)，通过 <code>serializable=False</code> . 这些值存储在请求范围的命令中，并且只对当前进行活化 MCP 请求(工具调用、资源读取或即时渲染)。 以后的请求中将不提供这些表格。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For non-serializable values (e.g., HTTP clients, database connections), pass <code>serializable=False</code>. These values are stored in a request-scoped dict and only live for the current MCP request (tool call, resource read, or prompt render). They will not be available in subsequent requests.</p></details>

<p v-pre>密钥自动与会话标识符前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key is automatically prefixed with the session identifier.</p></details>

#### `get_state`

`python`

<pre v-pre><code>get_state(self, key: str) -&gt; Any</code></pre>

<p v-pre>从州商店得到一个值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a value from the state store.</p></details>

<p v-pre>先检查请求-扫描态(与 <code>serializable=False</code> 设置)，然后返回会话-扫描态商店。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Checks request-scoped state first (set with <code>serializable=False</code>), then falls back to the session-scoped state store.</p></details>

<p v-pre>如果没有找到密钥，则返回无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns None if the key is not found.</p></details>

#### `delete_state`

`python`

<pre v-pre><code>delete_state(self, key: str) -&gt; None</code></pre>

<p v-pre>从州商店删除一个值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delete a value from the state store.</p></details>

<p v-pre>从请求范围及会话范围仓库中移除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Removes from both request-scoped and session-scoped stores.</p></details>

#### `enable_components`

`python`

<pre v-pre><code>enable_components(self) -&gt; None</code></pre>

<p v-pre>只启用此会话的匹配标准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable components matching criteria for this session only.</p></details>

<p v-pre>届会规则凌驾于全球变换之上。 规则累积——每次调用都会为会话增加一条新规则。 后标记凌驾于前一种标记(可见性转换语义).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session rules override global transforms. Rules accumulate - each call adds a new rule to the session. Later marks override earlier ones (Visibility transform semantics).</p></details>

<p v-pre>只向本会话发送通知：工具列表更改通知，资源列表更改通知，以及快速列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sends notifications to this session only: ToolListChangedNotification, ResourceListChangedNotification, and PromptListChangedNotification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>names</code> :组件名称或URI匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>names</code>: Component names or URIs to match.</p></details>

<p v-pre>- <code>keys</code> :要匹配的组件密钥(例如&#123;'tool\:my_tool@v1&#125;)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>keys</code>: Component keys to match (e.g., &#123;"tool\:my_tool@v1"&#125;).</p></details>

<p v-pre>- <code>version</code> :组件版本 spec tomatch.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Component version spec to match.</p></details>

<p v-pre>- <code>tags</code> :要匹配的标记(组件必须至少有一个).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Tags to match (component must have at least one).</p></details>

<p v-pre>- <code>components</code> :要匹配的组件类型(例如&#123;'工具',"即时"&#125;).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Component types to match (e.g., &#123;"tool", "prompt"&#125;).</p></details>

<p v-pre>- <code>match_all</code> :如果真，无论其他标准如何，都匹配所有组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>match_all</code>: If True, matches all components regardless of other criteria.</p></details>

#### `disable_components`

`python`

<pre v-pre><code>disable_components(self) -&gt; None</code></pre>

<p v-pre>只禁用此会话的匹配标准组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Disable components matching criteria for this session only.</p></details>

<p v-pre>届会规则凌驾于全球变换之上。 规则累积——每次调用都会为会话增加一条新规则。 后标记凌驾于前一种标记(可见性转换语义).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session rules override global transforms. Rules accumulate - each call adds a new rule to the session. Later marks override earlier ones (Visibility transform semantics).</p></details>

<p v-pre>只向本会话发送通知：工具列表更改通知，资源列表更改通知，以及快速列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sends notifications to this session only: ToolListChangedNotification, ResourceListChangedNotification, and PromptListChangedNotification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>names</code> :组件名称或URI匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>names</code>: Component names or URIs to match.</p></details>

<p v-pre>- <code>keys</code> :要匹配的组件密钥(例如&#123;'tool\:my_tool@v1&#125;)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>keys</code>: Component keys to match (e.g., &#123;"tool\:my_tool@v1"&#125;).</p></details>

<p v-pre>- <code>version</code> :组件版本 spec tomatch.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Component version spec to match.</p></details>

<p v-pre>- <code>tags</code> :要匹配的标记(组件必须至少有一个).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Tags to match (component must have at least one).</p></details>

<p v-pre>- <code>components</code> :要匹配的组件类型(例如&#123;'工具',"即时"&#125;).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Component types to match (e.g., &#123;"tool", "prompt"&#125;).</p></details>

<p v-pre>- <code>match_all</code> :如果真，无论其他标准如何，都匹配所有组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>match_all</code>: If True, matches all components regardless of other criteria.</p></details>

#### `reset_visibility`

`python`

<pre v-pre><code>reset_visibility(self) -&gt; None</code></pre>

<p v-pre>清除全部会话可见度规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clear all session visibility rules.</p></details>

<p v-pre>使用此选项可以重置会话的可见度，以返回全局默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this to reset session visibility back to global defaults.</p></details>

<p v-pre>只向本会话发送通知：工具列表更改通知，资源列表更改通知，以及快速列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sends notifications to this session only: ToolListChangedNotification, ResourceListChangedNotification, and PromptListChangedNotification.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
