---
title: "fastmcp.server.low_level"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.low_level

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-low_level.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-low_level)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.server.low_level 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.low_level module.</p></details>

## 函数

### `client_supports_extension`

`python`

<pre v-pre><code>client_supports_extension(session: ServerSession, extension_id: str) -&gt; bool</code></pre>

<p v-pre>检查连接客户端是否支持给定的 MCP 扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check whether the connected client supports a given MCP extension.</p></details>

<p v-pre>检查客户端申报的 <code>extensions</code> 能力，从 <code>session.client_capabilities</code> 读取。 在 2026-07-28 + 能力骑着每个请求的 <code>_meta</code> 信封，而客户端信息保留可选性，因此能力可以存在，而 <code>session.client_params</code> 是 <code>None</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inspects the <code>extensions</code> capability the client declared, read from <code>session.client_capabilities</code>. On 2026-07-28+ capabilities ride every request's <code>_meta</code> envelope while client info stays optional, so capabilities can be present while <code>session.client_params</code> is <code>None</code>.</p></details>

<p v-pre>SDK v2 声明 <code>extensions</code> 是一个真实的字段在 <code>ClientCapabilities</code> 上，所以一个客户端发送 <code>ClientCapabilities(extensions=&#123;...&#125;)</code> 直接填充字段。 我们先读到这个字段，然后回到 <code>model_extra</code> ，只针对作为额外钥匙携带 <code>extensions</code> 的遗留序列化客户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SDK v2 declares <code>extensions</code> as a real field on <code>ClientCapabilities</code>, so a client sending <code>ClientCapabilities(extensions=&#123;...&#125;)</code> populates the field directly. We read that field first and fall back to <code>model_extra</code> only for legacy-serialized clients that carried <code>extensions</code> as an extra key.</p></details>

## 类

### `FastMCPServerMiddleware`

<p v-pre>根发送 FastMCP 中件链，在SDK的中件层。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Root dispatch for the FastMCP middleware chain, in the SDK's middleware layer.</p></details>

<p v-pre>v2不再让 FastMCP 子类 <code>ServerSession</code> (跑步者按请求构造)，所以旧 <code>MiddlewareServerSession._received_request</code> 的覆置被一个 <code>ServerMiddleware</code> ——SDK自身中间软件列表中一个普通条目所取代。 坐在发送的根部，这是一个单一的切入点，通过这个切入点，*每一个* 输入的信息流——请求，通知，取消， <code>initialize</code> ，甚至SDK仍然可以交给我们的错误或无法循序的信息。 它绑定 FastMCP 请求-文本背景Var，并重新应用整个链条的应用 <code>SharedContext</code> ，然后运行 FastMCP <code>Middleware</code> 链条，从而 <code>on_message</code> / <code>on_request</code> / <code>on_notification</code> 观察消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>v2 no longer lets FastMCP subclass <code>ServerSession</code> (the runner constructs it per request), so the old <code>MiddlewareServerSession._received_request</code> override is replaced by a <code>ServerMiddleware</code> — an ordinary entry in the SDK's own middleware list. Sitting at the root of dispatch, this is the single entry point through which *every* inbound message flows — requests, notifications, cancellations, <code>initialize</code>, and even malformed or unroutable messages the SDK can still hand us. It binds the FastMCP request-context ContextVar and re-applies the app-scoped <code>SharedContext</code> for the whole chain, then runs the FastMCP <code>Middleware</code> chain so <code>on_message</code> / <code>on_request</code> / <code>on_notification</code> observe the message.</p></details>

<p v-pre>调度形状：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dispatch shapes:</p></details>

<p v-pre>- 谈判运行* 完整* FastMCP 链在此： <code>initialize</code> 发送通过 <code>on_initialize</code> 和 <code>server/discover</code> 至 <code>on_discover</code> . 也没有内部 FastMCP sDK在通过中件切换器返回前，将两种结果序列化，因此，这个根适配器在输入模型之前恢复核心结果 FastMCP 中间的软件观察它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Negotiation runs the *whole* FastMCP chain here: <code>initialize</code> dispatches through <code>on_initialize</code> and <code>server/discover</code> through <code>on_discover</code>. Neither has an interior FastMCP handler adapter, and the SDK serializes both results before returning through its middleware seam, so this root adapter restores core results to typed models before FastMCP middleware observes them.</p></details>

<p v-pre>- 组件方法( <code>tools/call</code> , <code>tools/list</code> , <code>resources/read</code> ,.)仍然运行着它们的 FastMCP 链*在*在*在操作器适配器中， 在那里 <code>on_call_tool</code> 收到输入的组件结果，一个工具例外通过 <code>on_message</code> / <code>on_request</code> 传播到内置错误/logb/timing中件所期望的准确位置。 根发送不会为这些重运行链条——它只有在这样的请求失败时* 在内地运行之前(结构变形的参数，路由)才进入，所以 <code>on_message</code> 仍然观察失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The component methods (<code>tools/call</code>, <code>tools/list</code>, <code>resources/read</code>, ...) still run their FastMCP chain *interior*, in the handler adapter, where <code>on_call_tool</code> receives the typed component result and a tool exception propagates through <code>on_message</code>/<code>on_request</code> exactly where the built-in error/logging/timing middleware expect it. The root dispatch does not re-run the chain for these — it only steps in when such a request fails *before* the interior runs (malformed params, routing), so <code>on_message</code> still observes the failure.</p></details>

<p v-pre>- 其余消息均不会触发 FastMCP 内部分派，包括所有通知（含 <code>notifications/cancelled</code> 和 <code>notifications/initialized</code>）、<code>ping</code>、<code>logging/setLevel</code> 和无法路由或与组件无关的请求。根分派在这里执行 <code>"outer"</code> 阶段（<code>on_message</code> 加 <code>on_request</code> 或 <code>on_notification</code>）， 正在包装真正的 SDK 调度。 这弥补了这些消息被中件所看不见的长期空白 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Every other message — all notifications (including <code>notifications/cancelled</code> and <code>notifications/initialized</code>), <code>ping</code>, <code>logging/setLevel</code>, and any unroutable/non-component request — has no interior FastMCP dispatch, so the root dispatch runs the <code>"outer"</code> pass (<code>on_message</code> plus <code>on_request</code>/<code>on_notification</code>) here, wrapping the real SDK dispatch. This closes the long-standing gap where these messages were invisible to FastMCP middleware.</p></details>

### `LowLevelServer`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `fastmcp`

`python`

<pre v-pre><code>fastmcp(self) -&gt; FastMCP</code></pre>

<p v-pre>获得 FastMCP 例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the FastMCP instance.</p></details>

#### `create_initialization_options`

`python`

<pre v-pre><code>create_initialization_options(self, notification_options: NotificationOptions | None = None, experimental_capabilities: dict[str, dict[str, Any]] | None = None, extensions: dict[str, dict[str, Any]] | None = None) -&gt; InitializationOptions</code></pre>

#### `get_capabilities`

`python`

<pre v-pre><code>get_capabilities(self, notification_options: NotificationOptions | None = None, experimental_capabilities: dict[str, dict[str, Any]] | None = None, extensions: dict[str, dict[str, Any]] | None = None) -&gt; mcp_types.ServerCapabilities</code></pre>

<p v-pre>覆盖以广告方式发布注册扩展和 MCP Apps UI扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to advertise registered extensions and the MCP Apps UI extension.</p></details>

<p v-pre><code>ServerCapabilities.extensions</code> 是v2中一个真正的宣布字段，所以我们直接更新。 <code>FastMCP(experimental_capabilities=...)</code> 合并也生活在这里而不是 <code>create_initialization_options</code> :现代 <code>server/discover</code> 处理者直接称这个，完全没有经过 <code>create_initialization_options</code> , 所以合并到那里才到达握手时代 <code>initialize</code> 反应和静态投放的构造器配置实验能力 <code>discover</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ServerCapabilities.extensions</code> is a real declared field in v2, so we update it directly. The <code>FastMCP(experimental_capabilities=...)</code> merge also lives here rather than in <code>create_initialization_options</code>: the modern <code>server/discover</code> handler calls this directly, without going through <code>create_initialization_options</code> at all, so merging there only reached the handshake-era <code>initialize</code> response and silently dropped constructor-configured experimental capabilities from <code>discover</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
