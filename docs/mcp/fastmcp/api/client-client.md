---
title: "fastmcp.client.client"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.client

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-client.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-client)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.client.client 模块的参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.client module.</p></details>

## 类

### `ClientSessionState`

<p v-pre>为客户端实例持有全部会话相关状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Holds all session-related state for a Client instance.</p></details>

<p v-pre>这允许将配置(复制后)与会话状态(每个新客户端实例都应该是新鲜的)进行干净的分离。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows clean separation of configuration (which is copied) from session state (which should be fresh for each new client instance).</p></details>

### `CallToolResult`

<p v-pre>分析工具调用的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parsed result from a tool call.</p></details>

### `Client`

<p v-pre>MCP 委托客户端将管理层连接到一个传输实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP client that delegates connection management to a Transport instance.</p></details>

<p v-pre>客户类负责 MCP 协议逻辑，而传输则处理连接的建立和管理。 客户端提供使用资源，提示，工具和其他 MCP 能力的工作方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Client class is responsible for MCP protocol logic, while the Transport handles connection establishment and management. Client provides methods for working with resources, prompts, tools and other MCP capabilities.</p></details>

<p v-pre>此客户端支持重入上下文管理器(多块并存 <code>async with client:</code> 块)，使用引用计数和背景会话管理。 这样，在任何情况下，只要客户使用嵌套或同时使用，就可以有效地重复使用会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This client supports reentrant context managers (multiple concurrent <code>async with client:</code> blocks) using reference counting and background session management. This allows efficient session reuse in any scenario with nested or concurrent client usage.</p></details>

<p v-pre>MCP SDK 1.10 启用了在 call_tool()执行期间的自动列表_tools()调用。 这造成了一种赛事条件，当其他任务等待时，事件可以重设，从而造成僵局。 这个问题在代理方案下被公开，但影响到任何重复使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP SDK 1.10 introduced automatic list_tools() calls during call_tool() execution. This created a race condition where events could be reset while other tasks were waiting on them, causing deadlocks. The issue was exposed in proxy scenarios but affects any reentrant usage.</p></details>

<p v-pre>解决方案使用引用计数来跟踪活跃的上下文管理器，一个管理会话生命周期的后台任务，事件来协调任务，并确保所有会话状态的改变在锁内发生。 事件只有在需要的时候才会创建，从不重设外部锁。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The solution uses reference counting to track active context managers, a background task to manage the session lifecycle, events to coordinate between tasks, and ensures all session state changes happen within a lock. Events are only created when needed, never reset outside locks.</p></details>

<p v-pre>这种设计可以防止在任务等待被其他任务取代的事件时出现种族条件，确保在同时发生的情景中进行可靠的协调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This design prevents race conditions where tasks wait on events that get replaced by other tasks, ensuring reliable coordination in concurrent scenarios.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transport</code> :连接源规范，可以是\:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Connection source specification, which can be\:</p></details>

<p v-pre>- 客户传输\:直接传输实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ClientTransport\: Direct transport instance</p></details>

<p v-pre>- FastMCP \:在进程 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP\: In-process FastMCP server</p></details>

<p v-pre>- 任意URL或str\:要连接的 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AnyUrl or str\: URL to connect to</p></details>

<p v-pre>- 路径\: Python (.py) 或节点(.js) 脚本以运行 stdio</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path\: Python (.py) or Node (.js) script to run over stdio</p></details>

<p v-pre>- MCCONfig\: MCP 服务器配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCPConfig\: MCP server configuration</p></details>

<p v-pre>- dict\: 传输配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- dict\: Transport configuration</p></details>

<p v-pre>- <code>roots</code> :可选的根列表或根汉德勒文件系统访问</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>roots</code>: Optional RootsList or RootsHandler for filesystem access</p></details>

<p v-pre>- <code>sampling_handler</code> :可选采样请求处理器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>sampling_handler</code>: Optional handler for sampling requests</p></details>

<p v-pre>- <code>log_handler</code> :日志消息的可选处理器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>log_handler</code>: Optional handler for log messages</p></details>

<p v-pre>- <code>message_handler</code> :协议消息的可选处理器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message_handler</code>: Optional handler for protocol messages</p></details>

<p v-pre>- <code>progress_handler</code> :进度通知的可选处理器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>progress_handler</code>: Optional handler for progress notifications</p></details>

<p v-pre>- <code>timeout</code> :请求的可选超时(秒或时代尔塔)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout</code>: Optional timeout for requests (seconds or timedelta)</p></details>

<p v-pre>- <code>init_timeout</code> :初始连接的可选超时(秒或时代尔塔). 设定为 0 以禁用。 如果无，则使用 FastMCP 全局设置中的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>init_timeout</code>: Optional timeout for initial connection (seconds or timedelta). Set to 0 to disable. If None, uses the value in the FastMCP global settings.</p></details>

<p v-pre>- <code>client_info</code> :此客户端的身份向服务器声明。 默认为 <code>fastmcp</code> ，并安装了 FastMCP 版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_info</code>: The identity this client declares to servers. Defaults to <code>fastmcp</code> and the installed FastMCP version.</p></details>

<p v-pre>- <code>mode</code> :连接时间的协议时代谈判。 <code>"auto"</code> (默认)探析 <code>server/discover</code> ，并商议现代，否定列表-倒置回落到初始化的握手中，用于任何不是现代同行的积极证据的服务器——安全对抗混合的遗产车队和现代服务器。 <code>"legacy"</code> 强迫初始化的握手，字节-同前V4行为;选择加入其中，将旧的握手钉上。 现代版本字符串(如。 <code>"2026-07-28"</code> )在没有探测器的情况下直接采用该版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mode</code>: Protocol-era negotiation at connect time. <code>"auto"</code> (the default) probes <code>server/discover</code> and negotiates the modern era, denylist-falling-back to the initialize handshake for any server that is not positive evidence of a modern peer — safe against a mixed fleet of legacy and modern servers. <code>"legacy"</code> forces the initialize handshake, byte-identical to pre-v4 behavior; opt into it to pin the old handshake. A modern version string (e.g. <code>"2026-07-28"</code>) adopts that version directly without a probe.</p></details>

<p v-pre>- <code>prior_discover</code> :一个先前获得的 <code>DiscoverResult</code> ，当 <code>mode</code> 是一个版本的针，再利用而不是合成一个最小的针时，通过。 忽略了其他的线索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prior_discover</code>: A previously obtained <code>DiscoverResult</code> to adopt when <code>mode</code> is a version pin, reused instead of synthesizing a minimal one. Ignored otherwise.</p></details>

<p v-pre>- <code>input_required_max_rounds</code> :在驾驶员放弃前，Cap on <code>InputRequiredResult</code> ( SEP -2322)重试轮次为 <code>call_tool</code> / <code>get_prompt</code> / <code>read_resource</code> . 只在2026年时代的发射服务器上才能达到 <code>InputRequiredResult</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>input_required_max_rounds</code>: Cap on <code>InputRequiredResult</code> (SEP-2322) retry rounds for <code>call_tool</code> / <code>get_prompt</code> / <code>read_resource</code> before the driver gives up. Only reachable on 2026-era servers that emit <code>InputRequiredResult</code>.</p></details>

<p v-pre>- <code>cache</code> :客户端响应缓存( SEP -2549)，选入。 <code>None</code> (默认)和 <code>False</code> 禁用它; <code>True</code> 启用默认的内存商店荣誉服务器 <code>ttlMs</code> / <code>cacheScope</code> 提示; a <code>CacheConfig</code> 自定义它。 荣誉只是现代的，所以缓存是对于遗留的连接的惰性。 一个自定义 <code>CacheConfig</code> 商店需要 <code>target_id</code> ，因为 FastMCP 传输不会暴露服务器URL来从中获取共享存储身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache</code>: Client-side response caching (SEP-2549), opt-in. <code>None</code> (default) and <code>False</code> disable it; <code>True</code> enables the default in-memory store honoring server <code>ttlMs</code>/<code>cacheScope</code> hints; a <code>CacheConfig</code> customizes it. Honoring is modern-only, so a cache is inert on legacy connections. A custom <code>CacheConfig</code> store requires <code>target_id</code>, since FastMCP transports expose no server URL to derive a shared-store identity from.</p></details>

<p v-pre>- <code>extensions</code> :Opt-in客户端扩展( SEP -2133)，一个序列 <code>mcp.client.extension.ClientExtension</code> 例。 每一个都贡献其能力广告、结果主张和通知约束力，所有这些内容都与基础会议有关。 用户提供的通知绑定由 FastMCP 的内部任务状态绑定组成，而不是替换。 一项声称 <code>call_tool</code> 的结果通过拥有扩展的解析器透明地解决。 对于只发布广告的条目，使用 <code>mcp.client.advertise(identifier, settings)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>extensions</code>: Opt-in client extensions (SEP-2133), a sequence of <code>mcp.client.extension.ClientExtension</code> instances. Each contributes its capability advertisement, its result claims, and its notification bindings, all of which are threaded into the underlying session. User-supplied notification bindings compose with FastMCP's internal task-status binding rather than replacing it. A claimed <code>call_tool</code> result is resolved transparently through the owning extension's resolver. For an advertise-only entry, use <code>mcp.client.advertise(identifier, settings)</code>.</p></details>

<p v-pre>- <code>result_claims</code> : 附加 <code>ResultClaim</code> s( SEP -2133] 键于已通过 <code>extensions</code> 公示的扩展标识，与该扩展本身的主张合并。 很少直接需要;更喜欢在扩展本身上申报索赔。 所主张的形状是现代的，对遗留的连接是惰性的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>result_claims</code>: Additional <code>ResultClaim</code>s (SEP-2133) keyed by the identifier of an extension already advertised through <code>extensions</code>, merged with that extension's own claims. Rarely needed directly; prefer declaring claims on the extension itself. Claimed shapes are modern-only and inert on a legacy connection.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

`python`

<pre v-pre><code># Connect to FastMCP server&#10;client = Client("http://localhost:8080")&#10;&#10;async with client:&#10;    # List available resources&#10;    resources = await client.list_resources()&#10;&#10;    # Call a tool&#10;    result = await client.call_tool("my_tool", {"param": "value"})</code></pre>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `session`

`python`

<pre v-pre><code>session(self) -&gt; ClientSession</code></pre>

<p v-pre>获取当前活动会话。 如果未连接，则会提高运行时错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the current active session. Raises RuntimeError if not connected.</p></details>

#### `prior_discover`

`python`

<pre v-pre><code>prior_discover(self) -&gt; mcp_types.DiscoverResult | None</code></pre>

<p v-pre>当 <code>mode</code> 标定现代版本时，配置的结果将被采用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configured result to adopt when <code>mode</code> pins a modern version.</p></details>

#### `initialize_result`

`python`

<pre v-pre><code>initialize_result(self) -&gt; mcp_types.InitializeResult | None</code></pre>

<p v-pre>获取初始化请求的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the result of the initialization request.</p></details>

<p v-pre><code>None</code> 关于现代( <code>server/discover</code> )连接，通过 <code>DiscoverResult</code> 而不是 <code>InitializeResult</code> 谈判。 使用 <code>protocol_version</code> , <code>server_info</code> , <code>server_capabilities</code> , <code>instructions</code> 用于时代中立访问谈判服务器元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>None</code> on a modern (<code>server/discover</code>) connection, which negotiates via a <code>DiscoverResult</code> rather than an <code>InitializeResult</code>. Use <code>protocol_version</code>, <code>server_info</code>, <code>server_capabilities</code>, and <code>instructions</code> for era-neutral access to the negotiated server metadata.</p></details>

#### `protocol_version`

`python`

<pre v-pre><code>protocol_version(self) -&gt; str | None</code></pre>

<p v-pre>谈判协议版本，或 <code>None</code> 当断开时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The negotiated protocol version, or <code>None</code> when disconnected.</p></details>

<p v-pre>设定在连接时间谈判期间，不分时代：初始化握手， <code>server/discover</code> ，或直接版本的针头全部弹出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set during connect-time negotiation regardless of era: the initialize handshake, <code>server/discover</code>, or a direct version pin all populate it.</p></details>

#### `server_capabilities`

`python`

<pre v-pre><code>server_capabilities(self) -&gt; mcp_types.ServerCapabilities | None</code></pre>

<p v-pre>服务器的广告能力，或者 <code>None</code> 当断开时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server's advertised capabilities, or <code>None</code> when disconnected.</p></details>

<p v-pre>由任何谈判结果产生(关于遗产的 <code>InitializeResult</code> ，关于现代的 <code>DiscoverResult</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Populated from whichever negotiation result the era produced (the <code>InitializeResult</code> on legacy, the <code>DiscoverResult</code> on modern).</p></details>

#### `server_info`

`python`

<pre v-pre><code>server_info(self) -&gt; mcp_types.Implementation | None</code></pre>

<p v-pre>会话的服务器身份，或 <code>None</code> 当断开时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The session's server identity, or <code>None</code> when disconnected.</p></details>

<p v-pre>由任何谈判结果产生(关于遗产的 <code>InitializeResult</code> ，关于现代的 <code>DiscoverResult</code> )。 一个直接被钉住的现代版本使用一个带有空名的合成身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Populated from whichever negotiation result the era produced (the <code>InitializeResult</code> on legacy, the <code>DiscoverResult</code> on modern). A directly pinned modern version uses a synthesized identity with an empty name.</p></details>

#### `instructions`

`python`

<pre v-pre><code>instructions(self) -&gt; str | None</code></pre>

<p v-pre>服务器的指示，或 <code>None</code> 当不存在或断开时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server's instructions, or <code>None</code> when absent or disconnected.</p></details>

<p v-pre>由任何谈判结果产生(关于遗产的 <code>InitializeResult</code> ，关于现代的 <code>DiscoverResult</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Populated from whichever negotiation result the era produced (the <code>InitializeResult</code> on legacy, the <code>DiscoverResult</code> on modern).</p></details>

#### `set_roots`

`python`

<pre v-pre><code>set_roots(self, roots: RootsList | RootsHandler) -&gt; None</code></pre>

<p v-pre>为客户端设置根。 这不会自动调用 <code>send_roots_list_changed</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the roots for the client. This does not automatically call <code>send_roots_list_changed</code>.</p></details>

<p v-pre>连接的会话，立即用新会话的根回答打开;否则它们从下一个连接开始应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A connected session that was opened with roots answers with the new roots immediately; otherwise they apply from the next connection.</p></details>

#### `set_sampling_callback`

`python`

<pre v-pre><code>set_sampling_callback(self, sampling_callback: SamplingHandler, sampling_capabilities: mcp_types.SamplingCapability | None = None) -&gt; None</code></pre>

<p v-pre>设定客户端的回调样本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the sampling callback for the client.</p></details>

<p v-pre>与采样处理器打开的连接会话立即使用新的会话;否则，对于 <code>sampling_capabilities</code> ，修改适用于下一个连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A connected session that was opened with a sampling handler uses the new one immediately; otherwise, and for <code>sampling_capabilities</code>, the change applies from the next connection.</p></details>

#### `set_elicitation_callback`

`python`

<pre v-pre><code>set_elicitation_callback(self, elicitation_callback: ElicitationHandler) -&gt; None</code></pre>

<p v-pre>为客户端设定调用回调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the elicitation callback for the client.</p></details>

<p v-pre>与引线处理器打开的连接会话立即使用新的会话;否则它从下一个连接开始适用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A connected session that was opened with an elicitation handler uses the new one immediately; otherwise it applies from the next connection.</p></details>

#### `is_connected`

`python`

<pre v-pre><code>is_connected(self) -&gt; bool</code></pre>

<p v-pre>检查客户端是否已连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if the client is currently connected.</p></details>

#### `new`

`python`

<pre v-pre><code>new(self) -&gt; Client[ClientTransportT]</code></pre>

<p v-pre>创建一个配置相同但新会话状态的新客户端实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a new client instance with the same configuration but fresh session state.</p></details>

<p v-pre>这创造了一个具有相同传输，处理器，和配置的新客户端，但没有活动会话。 用于创建不与原始客户端共享状态的独立会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This creates a new client with the same transport, handlers, and configuration, but with no active session. Useful for creating independent sessions that don't share state with the original client.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 一个新的客户端实例，配置相同但已断开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A new Client instance with the same configuration but disconnected state.</p></details>

#### `initialize`

`python`

<pre v-pre><code>initialize(self, timeout: datetime.timedelta | float | int | None = None) -&gt; mcp_types.InitializeResult</code></pre>

<p v-pre>向服务器发送初始化请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send an initialize request to the server.</p></details>

<p v-pre>这种方法与服务器进行 MCP 初始化握手，交换能力和服务器信息。 其为偶发性 - 多次调用它返回第一次调用时的缓存结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method performs the MCP initialization handshake with the server, exchanging capabilities and server information. It is idempotent - calling it multiple times returns the cached result from the first call.</p></details>

<p v-pre>初始化在进入客户端上下文管理器时自动发生，除非 <code>auto_initialize=False</code> 在客户端构建过程中被设定。 只有在自动初始化被禁用时，才需要人工调用这种方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The initialization happens automatically when entering the client context manager unless <code>auto_initialize=False</code> was set during client construction. Manual calls to this method are only needed when auto-initialization is disabled.</p></details>

<p v-pre>有了 <code>mode="auto"</code> 或被钉住的现代版本，连接时间谈判可能采用现代 <code>server/discover</code> 时代，这个时代没有 <code>InitializeResult</code> ;在这种情况下，这种方法会上升。 读取 <code>protocol_version</code> , <code>server_info</code> , <code>server_capabilities</code> ，以及 <code>instructions</code> 代替，或使用 <code>mode="legacy"</code> 当你需要握手结果时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With <code>mode="auto"</code> or a pinned modern version, connect-time negotiation may adopt the modern <code>server/discover</code> era, which has no <code>InitializeResult</code>; in that case this method raises. Read <code>protocol_version</code>, <code>server_info</code>, <code>server_capabilities</code>, and <code>instructions</code> instead, or use <code>mode="legacy"</code> when you need the handshake result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>timeout</code> :初始化请求的可选超时(秒或时代尔塔). 如果无，请使用客户端的init_timeout设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout</code>: Optional timeout for the initialization request (seconds or timedelta). If None, uses the client's init_timeout setting.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器初始化响应，包含服务器信息，能力，协议版本，以及可选指令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The server's initialization response containing server info, capabilities, protocol version, and optional instructions.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果客户端没有连接，初始化时间结束，或者谈判时代没有 <code>InitializeResult</code> (一种现代 <code>discover</code> 连接).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the client is not connected, initialization times out, or the negotiated era carries no <code>InitializeResult</code> (a modern <code>discover</code> connection).</p></details>

#### `close`

`python`

<pre v-pre><code>close(self)</code></pre>

#### `listen`

`python`

<pre v-pre><code>listen(self) -&gt; AbstractAsyncContextManager[Subscription]</code></pre>

<p v-pre>打开 <code>subscriptions/listen</code> 变迁事件流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Open a <code>subscriptions/listen</code> stream of change events.</p></details>

<p v-pre>2026-07-28 连接服务器时，没有固定的频道来推动更改通知，所以它们到达客户端打开的流上。 输入等待服务器的承认( <code>subscription.honored</code> );每件事都是一个级触发器来反射。 启用 <code>cache</code> 后，匹配缓存列表在事件产生前被删除，因此立即反省即可看到更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On 2026-07-28 connections the server has no standing channel to push change notifications on, so they arrive on a stream the client opens. Entering waits for the server's acknowledgment (<code>subscription.honored</code>); each event is a level trigger to refetch. With <code>cache</code> enabled, the matching cached list is evicted before the event is yielded, so an immediate refetch sees the change.</p></details>

`python`

<pre v-pre><code>async with client.listen(tools_list_changed=True) as subscription:&#10;    async for event in subscription:&#10;        tools = await client.list_tools()</code></pre>

<p v-pre><code>mcp.client.subscriptions.ListenNotSupportedError</code> 在握手时代连接上加注 <code>message_handler</code> ，而其中 <code>message_handler</code> 收到相同的通知。 迭代升起 <code>mcp.client.subscriptions.SubscriptionLost</code> 当流从服务器侧结束(shutdown，重启，或一个已丢弃的连接);事件不重播，所以重联后进行反射。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises <code>mcp.client.subscriptions.ListenNotSupportedError</code> on a handshake-era connection, where <code>message_handler</code> receives the same notifications instead. Iterating raises <code>mcp.client.subscriptions.SubscriptionLost</code> when the stream ends from the server side (shutdown, restart, or a dropped connection); events are not replayed, so refetch after reconnecting.</p></details>

#### `ping`

`python`

<pre v-pre><code>ping(self) -&gt; bool</code></pre>

<p v-pre>寄求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a ping request.</p></details>

#### `cancel`

`python`

<pre v-pre><code>cancel(self, request_id: str | int, reason: str | None = None) -&gt; None</code></pre>

<p v-pre>发送取消通知，用于处理中的请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a cancellation notification for an in-progress request.</p></details>

#### `progress`

`python`

<pre v-pre><code>progress(self, progress_token: str | int, progress: float, total: float | None = None, message: str | None = None) -&gt; None</code></pre>

<p v-pre>发送进度通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a progress notification.</p></details>

#### `set_logging_level`

`python`

<pre v-pre><code>set_logging_level(self, level: mcp_types.LoggingLevel) -&gt; None</code></pre>

<p v-pre>发送日志/ 设置级别请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a logging/setLevel request.</p></details>

<p v-pre>仅限握手时代服务器。 <code>logging/setLevel</code> 要求服务器为会话的其余部分记住一个关卡， 2026-07-28 协议没有会话可以记住它——这个方法在该时代的注册中是没有的。 日志* 通知*没有受到影响：它们骑着请求的自流，所以服务器的 <code>ctx.info()</code> 仍然可以到达您手中。 以接收方的级别过滤，以您 <code>log_handler</code> 表示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handshake-era servers only. <code>logging/setLevel</code> asks the server to remember a level for the rest of the session, and the 2026-07-28 protocol has no session to remember it in — the method is absent from that era's registry. Log *notifications* are unaffected: they ride the request's own stream, so a server's <code>ctx.info()</code> still reaches you. Filter by level on the receiving side instead, in your <code>log_handler</code>.</p></details>

#### `send_roots_list_changed`

`python`

<pre v-pre><code>send_roots_list_changed(self) -&gt; None</code></pre>

<p v-pre>发送根/ 列表_ 更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a roots/list_changed notification.</p></details>

#### `complete_mcp`

`python`

<pre v-pre><code>complete_mcp(self, ref: mcp_types.ResourceTemplateReference | mcp_types.PromptReference, argument: dict[str, str], context_arguments: dict[str, Any] | None = None) -&gt; mcp_types.CompleteResult</code></pre>

<p v-pre>发送完成请求并返回完整 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a completion request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ref</code> : 引用完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ref</code>: The reference to complete.</p></details>

<p v-pre>- <code>argument</code> :通过完成请求的论据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>argument</code>: Arguments to pass to the completion request.</p></details>

<p v-pre>- <code>context_arguments</code> :可选上下文论证，与完成请求一起包含。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context_arguments</code>: Optional context arguments to include with the completion request. Defaults to None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types.completeResult:协议的完整响应对象，包含完成和任何附加元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.CompleteResult: The complete response object from the protocol, containing the completion and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `complete`

`python`

<pre v-pre><code>complete(self, ref: mcp_types.ResourceTemplateReference | mcp_types.PromptReference, argument: dict[str, str], context_arguments: dict[str, Any] | None = None) -&gt; mcp_types.Completion</code></pre>

<p v-pre>向服务器发送完成请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a completion request to the server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ref</code> : 引用完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ref</code>: The reference to complete.</p></details>

<p v-pre>- <code>argument</code> :通过完成请求的论据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>argument</code>: Arguments to pass to the completion request.</p></details>

<p v-pre>- <code>context_arguments</code> :可选上下文论证，与完成请求一起包含。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context_arguments</code>: Optional context arguments to include with the completion request. Defaults to None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_类型。补全：完成对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.Completion: The completion object.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `generate_name`

`python`

<pre v-pre><code>generate_name(cls, name: str | None = None) -&gt; str</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
