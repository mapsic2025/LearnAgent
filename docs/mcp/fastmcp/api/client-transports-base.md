---
title: "fastmcp.client.transports.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.client.transports.base模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.transports.base module.</p></details>

## 类

### `ClientSessionKwargs`

<p v-pre>MCP 客户端会议构建器的关键词参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keyword arguments for the MCP ClientSession constructor.</p></details>

### `VersionAwareClientSession`

<p v-pre>跳过输出- schema 重验证不匹配的被绑定的调用的会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A session that skips output-schema revalidation for mismatched pinned calls.</p></details>

<p v-pre><code>ClientSession.call_tool</code> 重新验证一个工具的结构化内容，与服务器所广告的输出计划相对照，由工具* name* 查看。 该缓存只持有列出的(最高)版本的图案，所以一个被绑在另一个版本上的调用——服务器作为请求的版本执行的调用——将会对照一个没有描述其结果的图案进行检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ClientSession.call_tool</code> revalidates a tool's structured content against the output schema the server advertised, looked up by tool *name*. That cache holds only the listed (highest) version's schema, so a call pinned to a different version -- which the server executes as the requested version -- would be checked against a schema that does not describe its result.</p></details>

<p v-pre>届会记录了 <code>_meta.fastmcp.version</code> 中每个列出的工具广告版本。 对该版本的固定调用与往常一样有效;对任何其他版本的固定调用跳过检查，因为其计划无法在电线上获得。 每一次无标调用都像以前一样验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The session records the version each listed tool advertises in <code>_meta.fastmcp.version</code>. A pinned call to that version validates as usual; a pinned call to any other version skips the check, since its schema is not obtainable over the wire. Every unpinned call validates as before.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_tool_result`

`python`

<pre v-pre><code>validate_tool_result(self, name: str, result: mcp_types.CallToolResult) -&gt; None</code></pre>

### `TransportOptions`

<p v-pre>一个客户端希望如何建立连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How one client wants its connection built.</p></details>

<p v-pre>这些属于客户而不是传输，因此客户之间共享的传输不会泄露一个客户端的设置给另一个客户端。 不同的客户端层可能拥有不同的字段;一个添加其设置的层必须保留现有的选项，而不是替换捆绑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These belong to the client rather than to the transport, so a transport shared between clients doesn't leak one client's settings to another. Different client layers may own different fields; a layer that adds its settings must preserve the existing options rather than replace the bundle.</p></details>

<p v-pre>属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes:</p></details>

<p v-pre>- <code>session_class</code> :即时处理的客户端会议类。 默认跳过输出-schema验证一个被绑定到列表中以外的版本的工具调用，其结果没有被广告的chema描述;代理额外提供一个会话，为每个结果跳过它，因为它们会继电器而不是消耗它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>session_class</code>: The ClientSession class to instantiate. The default skips output-schema validation for a tool call pinned to a version other than the listed one, whose result no advertised schema describes; proxies additionally supply a session that skips it for every result, since they relay rather than consume them.</p></details>

<p v-pre>- <code>forward_incoming_headers</code> :是否将符合条件的入境HTTP头向上游转发，包括授权。 Hop专用的HTTP头和 MCP 传输，路由，以及事件流状态被排除在外，因为每个后端连接都拥有该状态。 仅适合代理人;受到HTTP和SSE传输的荣誉，被其他人忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>forward_incoming_headers</code>: Whether to forward eligible inbound HTTP headers upstream, including authorization. Hop-specific HTTP headers and MCP transport, routing, and event-stream state are excluded because each backend connection owns that state. Only appropriate for proxies; honored by the HTTP and SSE transports and ignored by the others.</p></details>

<p v-pre>- <code>backend_mode</code> :连接 <code>mode</code> ，以给后端客户端，一个包传输基于这个客户端的代理，因此连接链会说一个协议时代结束。 <code>None</code> 将每个后端客户端留给自己的默认。 由 <code>MCPConfigTransport</code> 荣誉，其多服务器形式在配置的服务器上挂载一个代理，并解决一个共享的时代的集合;被直接连接到单一后端的传输忽略，因为那些传输包含连接客户端自己的会话和时代。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>backend_mode</code>: The connect <code>mode</code> to give backend clients that a wrapping transport builds on this client's behalf, so a chain of connections speaks one protocol era end to end. <code>None</code> leaves each backend client at its own default. Honored by <code>MCPConfigTransport</code>, whose multi-server form mounts a proxy per configured server and resolves one shared era for the aggregate; ignored by transports that connect to a single backend directly, since those carry the connecting client's own session and era.</p></details>

<p v-pre>- <code>backend_init_timeout</code> :给后端客户端的 <code>init_timeout</code> (秒)，即包装传输基于这个客户端的代理，因此一个从未完成握手的后端的界限与这个客户端自己的握手方式相同。 <code>None</code> 将每个后端客户端留给自己的默认。 被 <code>MCPConfigTransport</code> 的多服务器形式所尊崇;被直接连接到单一后端的传输器所忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>backend_init_timeout</code>: The <code>init_timeout</code> (seconds) to give backend clients that a wrapping transport builds on this client's behalf, so a backend that never completes its handshake is bounded the same way this client's own handshake is. <code>None</code> leaves each backend client at its own default. Honored by <code>MCPConfigTransport</code>'s multi-server form; ignored by transports that connect to a single backend directly.</p></details>

### `ClientTransport`

<p v-pre>不同 MCP 客户端传输机制的抽象基类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Abstract base class for different MCP client transport mechanisms.</p></details>

<p v-pre>ATransport负责建立和管理与 MCP 服务器的连接，并在Aync语境下提供客户端会议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Transport is responsible for establishing and managing connections to an MCP server, and providing a ClientSession within an async context.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `connect_session`

`python`

<pre v-pre><code>connect_session(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; AsyncGenerator[ClientSession, None]</code></pre>

<p v-pre>建立连接并生成活跃的客户端会议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Establishes a connection and yields an active ClientSession.</p></details>

<p v-pre>客户会议*不是* 预计将在此上下文管理器中初始化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The ClientSession is *not* expected to be initialized in this context manager.</p></details>

<p v-pre>仅保证会话在同步上下文管理器范围内有效。 连接设置和拆解都是在此背景下处理的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The session is guaranteed to be valid only within the scope of the async context manager. Connection setup and teardown are handled within this context.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transport_options</code> :连接客户端希望如何构建这种连接。 省略时适用默认。 运送人必须经过这个过程</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport_options</code>: How the connecting client wants this connection built. Defaults apply when omitted. A transport that wraps others must pass this along.</p></details>

<p v-pre>- <code>session_kwargs</code> :要传递给客户端会议构建器的关键词参数(如回调，超时).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>session_kwargs</code>: Keyword arguments to pass to the ClientSession constructor (e.g., callbacks, timeouts).</p></details>

#### `close`

`python`

<pre v-pre><code>close(self)</code></pre>

<p v-pre>关闭传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Close the transport.</p></details>

#### `get_session_id`

`python`

<pre v-pre><code>get_session_id(self) -&gt; str | None</code></pre>

<p v-pre>如果有的话，获取此传送的会话ID。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the session ID for this transport, if available.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
