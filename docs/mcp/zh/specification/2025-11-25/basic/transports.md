---
title: "传输协议"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 传输协议

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/transports.mdx)

> Transports
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 使用 JSON-RPC 编码消息。 JSON-RPC 消息 必须 被UTF-8编码。

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses JSON-RPC to encode messages. JSON-RPC messages MUST be UTF-8 encoded.</p></details>

协议目前定义了客户端-服务器通信的两个标准传输机制：

<details class="mcp-en"><summary>英文对照</summary><p>The protocol currently defines two standard transport mechanisms for client-server communication:</p></details>

1. stdio ，通信超越标准进出

[stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#stdio)

<details class="mcp-en"><summary>英文对照</summary><p>1. stdio, communication over standard in and standard out</p></details>

2. Streamable HTTP

[Streamable HTTP](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#streamable-http)

客户端 应该 尽可能支持 stdio .

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD support stdio whenever possible.</p></details>

客户端和服务器也可以以可插件的方式实施自定义传输。

[custom transports](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#custom-transports)

<details class="mcp-en"><summary>英文对照</summary><p>It is also possible for clients and servers to implement custom transports in a pluggable fashion.</p></details>

## stdio

stdio 传输中：

<details class="mcp-en"><summary>英文对照</summary><p>In the stdio transport:</p></details>

- 客户端发射 MCP 服务器作为子进程。

<details class="mcp-en"><summary>英文对照</summary><p>- The client launches the MCP server as a subprocess.</p></details>

- 服务器读取 JSON-RPC 条来自其标准输入( `stdin` )的信息，并发送信息到其标准输出( `stdout` ).

<details class="mcp-en"><summary>英文对照</summary><p>- The server reads JSON-RPC messages from its standard input (&#96;stdin&#96;) and sends messages to its standard output (&#96;stdout&#96;).</p></details>

- 信息是个别的 JSON-RPC 请求、通知或答复。

<details class="mcp-en"><summary>英文对照</summary><p>- Messages are individual JSON-RPC requests, notifications, or responses.</p></details>

- 消息之间以换行符分隔，消息内部不得包含换行符。

<details class="mcp-en"><summary>英文对照</summary><p>- Messages are delimited by newlines, and MUST NOT contain embedded newlines.</p></details>

- 服务器 可以 将 UTF-8 字符串写入其标准错误( `stderr` )，用于任何记录目的，包括信息、 调试和错误消息。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY write UTF-8 strings to its standard error (&#96;stderr&#96;) for any logging purposes including informational, debug, and error messages.</p></details>

- 客户端可以捕获、转发或忽略服务器的 `stderr` 输出，不应仅凭 `stderr` 有输出就认定发生了错误。

<details class="mcp-en"><summary>英文对照</summary><p>- The client MAY capture, forward, or ignore the server's &#96;stderr&#96; output and SHOULD NOT assume &#96;stderr&#96; output indicates error conditions.</p></details>

- 服务器不得向自己的 `stdout` 写入有效 MCP 消息以外的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MUST NOT write anything to its &#96;stdout&#96; that is not a valid MCP message.</p></details>

- 客户端不得向服务器的 `stdin` 写入有效 MCP 消息以外的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>- The client MUST NOT write anything to the server's &#96;stdin&#96; that is not a valid MCP message.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server Process&#10;&#10;    Client-&gt;&gt;+Server Process: Launch subprocess&#10;    loop Message Exchange&#10;        Client-&gt;&gt;Server Process: Write to stdin&#10;        Server Process-&gt;&gt;Client: Write to stdout&#10;        Server Process--)Client: Optional logs on stderr&#10;    end&#10;    Client-&gt;&gt;Server Process: Close stdin, terminate subprocess&#10;    deactivate Server Process</code></pre>

## Streamable HTTP

**提示**

这取代了协议版本的HTTP+SSE传输 2024-11-05 . 参见下面的向后兼容性指南。

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports) · [backwards compatibility](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#backwards-compatibility)

<details class="mcp-en"><summary>英文对照</summary><p>This replaces the HTTP+SSE transport from protocol version 2024-11-05. See the backwards compatibility guide below.</p></details>

在 Streamable HTTP 传输中，服务器作为一个独立进程运行，可以处理多个客户端连接。 这种传输使用HTTP POST并获得请求。 服务器可以可选择使用Server-Sent Events(SSE)来流传多个服务器消息。 这允许基本的 MCP 服务器，以及支持流式和服务器对客户端的通知和请求的功能丰富的服务器。

[Server-Sent Events](https://en.wikipedia.org/wiki/Server-sent_events)

<details class="mcp-en"><summary>英文对照</summary><p>In the Streamable HTTP transport, the server operates as an independent process that can handle multiple client connections. This transport uses HTTP POST and GET requests. Server can optionally make use of Server-Sent Events (SSE) to stream multiple server messages. This permits basic MCP servers, as well as more feature-rich servers supporting streaming and server-to-client notifications and requests.</p></details>

服务器 必须 提供了一个单一的HTTP端点路径(以下简称为 MCP 端点)，支持POST和GET方法。 例如，这可能是像 `https://example.com/mcp` 这样的URL.

<details class="mcp-en"><summary>英文对照</summary><p>The server MUST provide a single HTTP endpoint path (hereafter referred to as the MCP endpoint) that supports both POST and GET methods. For example, this could be a URL like &#96;https://example.com/mcp&#96;.</p></details>

#### 安全警告

实现 Streamable HTTP 传输时，请遵循以下要求。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing Streamable HTTP transport:</p></details>

1. 服务器 必须 验证所有接通的 `Origin` 头，以防止 DNS 重新绑定攻击

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST validate the &#96;Origin&#96; header on all incoming connections to prevent DNS rebinding attacks</p></details>

-如果 `Origin` 头存在且无效，服务器 必须 会用HTTP 403 Forbidden响应。 HTTP 响应体 可以 包含一个 JSON-RPC \_ 错误响应\_没有 `id`

<details class="mcp-en"><summary>英文对照</summary><p>- If the &#96;Origin&#96; header is present and invalid, servers MUST respond with HTTP 403 Forbidden. The HTTP response body MAY comprise a JSON-RPC _error response_ that has no &#96;id&#96;</p></details>

2. 当本地运行时，服务器 应该 仅绑定到localhost(127.0.0.1) 而不是所有的网络接口(0.0.0.0)

<details class="mcp-en"><summary>英文对照</summary><p>2. When running locally, servers SHOULD bind only to localhost (127.0.0.1) rather than all network interfaces (0.0.0.0)</p></details>

3. 服务器 应该 对所有连接实施适当的认证

<details class="mcp-en"><summary>英文对照</summary><p>3. Servers SHOULD implement proper authentication for all connections</p></details>

如果缺少这些保护措施，攻击者可能通过 DNS 重绑定，从远程网站访问本地的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Without these protections, attackers could use DNS rebinding to interact with local MCP servers from remote websites.</p></details>

### 向服务器发送消息

客户端每发送一条 JSON-RPC 消息，都必须向 MCP 端点发起一次新的 HTTP POST 请求。

<details class="mcp-en"><summary>英文对照</summary><p>Every JSON-RPC message sent from the client MUST be a new HTTP POST request to the MCP endpoint.</p></details>

1. 客户端 必须 使用 HTTP POST 发送 JSON-RPC 消息到 MCP 端点。

<details class="mcp-en"><summary>英文对照</summary><p>1. The client MUST use HTTP POST to send JSON-RPC messages to the MCP endpoint.</p></details>

2. 客户端 必须 包括一个 `Accept` 头，同时列出 `application/json` 和 `text/event-stream` 作为支持的内容类型。

<details class="mcp-en"><summary>英文对照</summary><p>2. The client MUST include an &#96;Accept&#96; header, listing both &#96;application/json&#96; and &#96;text/event-stream&#96; as supported content types.</p></details>

3. POST请求的正文 必须 是一个单 JSON-RPC \_ request\_,\_ Notification\_，或\_response\_.

<details class="mcp-en"><summary>英文对照</summary><p>3. The body of the POST request MUST be a single JSON-RPC _request_, _notification_, or _response_.</p></details>

4. 如果输入为 JSON-RPC \_ 答复\_或\_ 通知\_:

<details class="mcp-en"><summary>英文对照</summary><p>4. If the input is a JSON-RPC _response_ or _notification_:</p></details>

-如果服务器接受输入，服务器 必须 返回HTTP状态代码202 Accept，没有消息体。

<details class="mcp-en"><summary>英文对照</summary><p>- If the server accepts the input, the server MUST return HTTP status code 202 Accepted with no body.</p></details>

-如果服务器无法接受输入，则它 必须 返回一个HTTP错误状态代码(例如400 Bad Request). HTTP响应体 可以 包含一个 JSON-RPC \_error响应\_没有 `id` .

<details class="mcp-en"><summary>英文对照</summary><p>- If the server cannot accept the input, it MUST return an HTTP error status code (e.g., 400 Bad Request). The HTTP response body MAY comprise a JSON-RPC _error response_ that has no &#96;id&#96;.</p></details>

5. 如果输入为 JSON-RPC \_ request\_，服务器 必须 要么返回 `Content-Type: text/event-stream` ，启动一个SSE流，要么 `Content-Type: application/json` ，返回一个JSON对象。 客户 必须 支持这两个案件。

<details class="mcp-en"><summary>英文对照</summary><p>5. If the input is a JSON-RPC _request_, the server MUST either return &#96;Content-Type: text/event-stream&#96;, to initiate an SSE stream, or &#96;Content-Type: application/json&#96;, to return one JSON object. The client MUST support both these cases.</p></details>

6. 如果服务器启动 SSE 流：

<details class="mcp-en"><summary>英文对照</summary><p>6. If the server initiates an SSE stream:</p></details>

- 服务器 应该 立即发送由事件ID和一个空 `data` 字段组成的SSE事件，以便让客户端向重联(使用该事件ID作为 `Last-Event-ID` )提供素材。

<details class="mcp-en"><summary>英文对照</summary><p>- The server SHOULD immediately send an SSE event consisting of an event ID and an empty &#96;data&#96; field in order to prime the client to reconnect (using that event ID as &#96;Last-Event-ID&#96;).</p></details>

- 服务器向客户端发送带有事件ID的SSE事件后，服务器 可以 随时关闭\_连接\_(不终止\_SSE流\_)，以避免持有长寿连接。 客户端 应该 之后通过尝试重新连接"波尔"SSE流。

<details class="mcp-en"><summary>英文对照</summary><p>- After the server has sent an SSE event with an event ID to the client, the server MAY close the _connection_ (without terminating the _SSE stream_) at any time in order to avoid holding a long-lived connection. The client SHOULD then "poll" the SSE stream by attempting to reconnect.</p></details>

-如果服务器在终止\_SSE流前确实关闭了\_连接\_，则它 应该 在关闭连接前发送一个标准 `retry` 字段的SSE事件。 客户端 必须 尊重 `retry` 字段，等待给定的毫秒数后再尝试重联。

[retry](https://html.spec.whatwg.org/multipage/server-sent-events.html#:~:text=field%20name%20is%20%22retry%22)

<details class="mcp-en"><summary>英文对照</summary><p>- If the server does close the _connection_ prior to terminating the _SSE stream_, it SHOULD send an SSE event with a standard &#96;retry&#96; field before closing the connection. The client MUST respect the &#96;retry&#96; field, waiting the given number of milliseconds before attempting to reconnect.</p></details>

- SSE流 应该 最终包括一个 JSON-RPC \_回應\_为 JSON-RPC \_请求\_发送到POST机构。

<details class="mcp-en"><summary>英文对照</summary><p>- The SSE stream SHOULD eventually include a JSON-RPC _response_ for the JSON-RPC _request_ sent in the POST body.</p></details>

-服务器 可以 发送 JSON-RPC \_请求\_和\_通知\_前发送 JSON-RPC \_回复\_. 这些消息 应该 与源客户端有关\_request\_.

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY send JSON-RPC _requests_ and _notifications_ before sending the JSON-RPC _response_. These messages SHOULD relate to the originating client _request_.</p></details>

- 服务器 可以 如果会话到期，则终止 SSE 流。

[session](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#session-management)

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY terminate the SSE stream if the session expires.</p></details>

- JSON-RPC \_应\_已发后，服务器 应该 终止SSE流。

<details class="mcp-en"><summary>英文对照</summary><p>- After the JSON-RPC _response_ has been sent, the server SHOULD terminate the SSE stream.</p></details>

- 断开连接 可以 随时发生(例如由于网络条件). 因此：

<details class="mcp-en"><summary>英文对照</summary><p>- Disconnection MAY occur at any time (e.g., due to network conditions). Therefore:</p></details>

- 断开连接 不应 被解释为客户端取消其请求。

<details class="mcp-en"><summary>英文对照</summary><p>- Disconnection SHOULD NOT be interpreted as the client cancelling its request.</p></details>

- 取消，客户端 应该 明确发送 MCP `CancelledNotification` .

<details class="mcp-en"><summary>英文对照</summary><p>- To cancel, the client SHOULD explicitly send an MCP &#96;CancelledNotification&#96;.</p></details>

- 为了避免由于断开而导致消息丢失，服务器 可以 使流可恢复。

[resumable](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#resumability-and-redelivery)

<details class="mcp-en"><summary>英文对照</summary><p>- To avoid message loss due to disconnection, the server MAY make the stream resumable.</p></details>

### 正在收听服务器发送的消息

1. 客户端 可以 发行HTTP Get to the MCP end point. 这可以用来打开一个SSE流，使服务器能够与客户端通信，而客户端无需先通过HTTP POST发送数据。

<details class="mcp-en"><summary>英文对照</summary><p>1. The client MAY issue an HTTP GET to the MCP endpoint. This can be used to open an SSE stream, allowing the server to communicate to the client, without the client first sending data via HTTP POST.</p></details>

2. 客户端 必须 包括一个 `Accept` 头，将 `text/event-stream` 列为支持的内容类型。

<details class="mcp-en"><summary>英文对照</summary><p>2. The client MUST include an &#96;Accept&#96; header, listing &#96;text/event-stream&#96; as a supported content type.</p></details>

3. 服务器 必须 或返回 `Content-Type: text/event-stream` 以响应此 HTTP GET，或返回 HTTP 405 方法不允许，表示服务器在此端点不提供 SSE 流。

<details class="mcp-en"><summary>英文对照</summary><p>3. The server MUST either return &#96;Content-Type: text/event-stream&#96; in response to this HTTP GET, or else return HTTP 405 Method Not Allowed, indicating that the server does not offer an SSE stream at this endpoint.</p></details>

4. 如果服务器启动 SSE 流：

<details class="mcp-en"><summary>英文对照</summary><p>4. If the server initiates an SSE stream:</p></details>

- 服务器 可以 发送 JSON-RPC \_ 请求\_ 和\_ 通知\_在流。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY send JSON-RPC _requests_ and _notifications_ on the stream.</p></details>

-这些消息 应该 与任何同时运行 JSON-RPC \_ 请求\_客户端无关。

<details class="mcp-en"><summary>英文对照</summary><p>- These messages SHOULD be unrelated to any concurrently-running JSON-RPC _request_ from the client.</p></details>

- 服务器 不得 在流上发送一个 JSON-RPC \_ 响应\_除非恢复与先前客户端请求相关的流。

[resuming](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#resumability-and-redelivery)

<details class="mcp-en"><summary>英文对照</summary><p>- The server MUST NOT send a JSON-RPC _response_ on the stream unless resuming a stream associated with a previous client request.</p></details>

- 服务器 可以 随时关闭SSE流。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY close the SSE stream at any time.</p></details>

-如果服务器关闭了\_connect\_而不终止\_stream\_，则它 应该 遵循POST请求描述的相同的投票行为：发送一个 `retry` 字段，并允许客户端重新连接。

<details class="mcp-en"><summary>英文对照</summary><p>- If the server closes the _connection_ without terminating the _stream_, it SHOULD follow the same polling behavior as described for POST requests: sending a &#96;retry&#96; field and allowing the client to reconnect.</p></details>

-客户端 可以 随时关闭SSE流。

<details class="mcp-en"><summary>英文对照</summary><p>- The client MAY close the SSE stream at any time.</p></details>

### 多个连接

1. 客户端 可以 仍然同时连接多个SSE流。

<details class="mcp-en"><summary>英文对照</summary><p>1. The client MAY remain connected to multiple SSE streams simultaneously.</p></details>

2. 服务器 必须 只在其连接的流上发送每条 JSON-RPC 条消息;即 不得 通过多个流播发相同消息。

<details class="mcp-en"><summary>英文对照</summary><p>2. The server MUST send each of its JSON-RPC messages on only one of the connected streams; that is, it MUST NOT broadcast the same message across multiple streams.</p></details>

- 减少信息损失的风险 可以 ，使溪流可恢复。

[resumable](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#resumability-and-redelivery)

<details class="mcp-en"><summary>英文对照</summary><p>- The risk of message loss MAY be mitigated by making the stream resumable.</p></details>

### 恢复和再交付

支持恢复中断的连接，并重播否则可能丢失的信息：

<details class="mcp-en"><summary>英文对照</summary><p>To support resuming broken connections, and redelivering messages that might otherwise be lost:</p></details>

1. 服务器 可以 将一个 `id` 字段附加到他们的SSE事件上，如SSE标准所述。

[SSE standard](https://html.spec.whatwg.org/multipage/server-sent-events.html#event-stream-interpretation)

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MAY attach an &#96;id&#96; field to their SSE events, as described in the SSE standard.</p></details>

-如果存在，ID 必须 将具有全球独特性，涵盖该会话内的所有流，或者与该特定客户端的所有流，如果会话管理没有被使用的话。

[session](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#session-management)

<details class="mcp-en"><summary>英文对照</summary><p>- If present, the ID MUST be globally unique across all streams within that session—or all streams with that specific client, if session management is not in use.</p></details>

- 事件ID 应该 编码充分的信息，以识别源流，使服务器能够将一个 `Last-Event-ID` 与正确的流连接起来。

<details class="mcp-en"><summary>英文对照</summary><p>- Event IDs SHOULD encode sufficient information to identify the originating stream, enabling the server to correlate a &#96;Last-Event-ID&#96; to the correct stream.</p></details>

2. 如果客户端希望在断开后恢复(无论是网络故障还是服务器启动的关闭)，它 应该 会发布HTTP GET到 MCP 端点，并包含 `Last-Event-ID` 头来表示它收到的最后一个事件ID.

[Last-Event-ID](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-last-event-id-header)

<details class="mcp-en"><summary>英文对照</summary><p>2. If the client wishes to resume after a disconnection (whether due to network failure or server-initiated closure), it SHOULD issue an HTTP GET to the MCP endpoint, and include the &#96;Last-Event-ID&#96; header to indicate the last event ID it received.</p></details>

- 服务器 可以 使用此头重放在上次事件ID后发送的消息，\_在断开的流上，并从该点恢复流。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY use this header to replay messages that would have been sent after the last event ID, _on the stream that was disconnected_, and to resume the stream from that point.</p></details>

- 服务器 不得 重播本会在不同的流流中发送的信息。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MUST NOT replay messages that would have been delivered on a different stream.</p></details>

-无论原始流是如何启动的(通过POST或GET)，这一机制都适用。 复出总是通过HTTP获得 `Last-Event-ID` .

<details class="mcp-en"><summary>英文对照</summary><p>- This mechanism applies regardless of how the original stream was initiated (via POST or GET). Resumption is always via HTTP GET with &#96;Last-Event-ID&#96;.</p></details>

换句话说，这些事件ID应该由服务器在\_per-stream\_的基础上指定，以作为该特定流内的光标。

<details class="mcp-en"><summary>英文对照</summary><p>In other words, these event IDs should be assigned by servers on a _per-stream_ basis, to act as a cursor within that particular stream.</p></details>

### 会话管理

a MCP "会话"由一个客户端和一个服务器之间的逻辑上相关的交互组成，从初始化阶段开始。 支持想要建立状态会话的服务器：

[生命周期](/mcp/zh/specification/2025-11-25/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>An MCP "session" consists of logically related interactions between a client and a server, beginning with the initialization phase. To support servers which want to establish stateful sessions:</p></details>

1. 一个使用 Streamable HTTP 传输 可以 的服务器在初始化时指定会话ID，方法是在包含 `InitializeResult` 的HTTP响应上将其包含在 `MCP-Session-Id` 头中。

<details class="mcp-en"><summary>英文对照</summary><p>1. A server using the Streamable HTTP transport MAY assign a session ID at initialization time, by including it in an &#96;MCP-Session-Id&#96; header on the HTTP response containing the &#96;InitializeResult&#96;.</p></details>

-会话ID 应该 具有全球独特性和加密安全性(例如安全生成的UUID、JWT或加密散列)。

<details class="mcp-en"><summary>英文对照</summary><p>- The session ID SHOULD be globally unique and cryptographically secure (e.g., a securely generated UUID, a JWT, or a cryptographic hash).</p></details>

-会话ID 必须 只包含可见的ASCII字符(范围从0x21到0x7E).

<details class="mcp-en"><summary>英文对照</summary><p>- The session ID MUST only contain visible ASCII characters (ranging from 0x21 to 0x7E).</p></details>

- 客户端 必须 安全处理会话ID，详情请参见会话劫持缓解。

[Session Hijacking mitigations](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices#session-hijacking)

<details class="mcp-en"><summary>英文对照</summary><p>- The client MUST handle the session ID in a secure manner, see Session Hijacking mitigations for more details.</p></details>

2. 如果服务器在初始化过程中返回一个 `MCP-Session-Id` ，使用 Streamable HTTP 运 必须 的客户端将它列入 `MCP-Session-Id` 头中，包含在他们随后所有的HTTP请求中。

<details class="mcp-en"><summary>英文对照</summary><p>2. If an &#96;MCP-Session-Id&#96; is returned by the server during initialization, clients using the Streamable HTTP transport MUST include it in the &#96;MCP-Session-Id&#96; header on all of their subsequent HTTP requests.</p></details>

- 需要会话ID 应该 的服务器在不设 `MCP-Session-Id` 头(除初始化)的情况下，以 HTTP 400 Bad Request 回应请求。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers that require a session ID SHOULD respond to requests without an &#96;MCP-Session-Id&#96; header (other than initialization) with HTTP 400 Bad Request.</p></details>

3. 服务器 可以 随时终止会话，之后它 必须 以 HTTP 404 找不到对包含会话ID的请求做出回复。

<details class="mcp-en"><summary>英文对照</summary><p>3. The server MAY terminate the session at any time, after which it MUST respond to requests containing that session ID with HTTP 404 Not Found.</p></details>

4. 当客户端收到HTTP 404响应包含一个 `MCP-Session-Id` 的请求时，它 必须 通过发送一个新的 `InitializeRequest` ，而未附上会话ID，开始一个新的会话。

<details class="mcp-en"><summary>英文对照</summary><p>4. When a client receives HTTP 404 in response to a request containing an &#96;MCP-Session-Id&#96;, it MUST start a new session by sending a new &#96;InitializeRequest&#96; without a session ID attached.</p></details>

5. 不再需要特定会话的客户端(例如，因为用户正在离开客户端应用程序) 应该 将一个HTTP DELETE发送到 MCP 端点，并带有 `MCP-Session-Id` 头，以明确终止会话。

<details class="mcp-en"><summary>英文对照</summary><p>5. Clients that no longer need a particular session (e.g., because the user is leaving the client application) SHOULD send an HTTP DELETE to the MCP endpoint with the &#96;MCP-Session-Id&#96; header, to explicitly terminate the session.</p></details>

- 服务器 可以 以 HTTP 405 方法不允许回应此请求，表示服务器不允许客户端终止会话。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY respond to this request with HTTP 405 Method Not Allowed, indicating that the server does not allow clients to terminate sessions.</p></details>

### 序列图

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    note over Client, Server: initialization&#10;&#10;    Client-&gt;&gt;+Server: POST InitializeRequest&#10;    Server-&gt;&gt;-Client: InitializeResponse&lt;br&gt;MCP-Session-Id: 1868a90c...&#10;&#10;    Client-&gt;&gt;+Server: POST InitializedNotification&lt;br&gt;MCP-Session-Id: 1868a90c...&#10;    Server-&gt;&gt;-Client: 202 Accepted&#10;&#10;    note over Client, Server: client requests&#10;    Client-&gt;&gt;+Server: POST ... request ...&lt;br&gt;MCP-Session-Id: 1868a90c...&#10;&#10;    alt single HTTP response&#10;      Server-&gt;&gt;Client: ... response ...&#10;    else server opens SSE stream&#10;      loop while connection remains open&#10;          Server-)Client: ... SSE messages from server ...&#10;      end&#10;      Server-)Client: SSE event: ... response ...&#10;    end&#10;    deactivate Server&#10;&#10;    note over Client, Server: client notifications/responses&#10;    Client-&gt;&gt;+Server: POST ... notification/response ...&lt;br&gt;MCP-Session-Id: 1868a90c...&#10;    Server-&gt;&gt;-Client: 202 Accepted&#10;&#10;    note over Client, Server: server requests&#10;    Client-&gt;&gt;+Server: GET&lt;br&gt;MCP-Session-Id: 1868a90c...&#10;    loop while connection remains open&#10;        Server-)Client: ... SSE messages from server ...&#10;    end&#10;    deactivate Server</code></pre>

### 协议版本请求头

如果使用HTTP，客户端 必须 在随后对 MCP 服务器的所有请求中都包含 `MCP-Protocol-Version: <protocol-version>` HTTP头，允许 MCP 服务器根据 MCP 协议版本进行响应。

<details class="mcp-en"><summary>英文对照</summary><p>If using HTTP, the client MUST include the &#96;MCP-Protocol-Version: &lt;protocol-version&gt;&#96; HTTP header on all subsequent requests to the MCP server, allowing the MCP server to respond based on the MCP protocol version.</p></details>

例如： `MCP-Protocol-Version: 2025-11-25`

<details class="mcp-en"><summary>英文对照</summary><p>For example: &#96;MCP-Protocol-Version: 2025-11-25&#96;</p></details>

客户端发送的协议版本 应该 是初始化过程中谈判的版本。

[生命周期](/mcp/zh/specification/2025-11-25/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>The protocol version sent by the client SHOULD be the one negotiated during initialization.</p></details>

对于向后兼容，如果服务器确实\_not\_收到 `MCP-Protocol-Version` 页眉，并且没有其他方法识别版本——例如依赖初始化期间谈判的协议版本——服务器 应该 假设协议版本 `2025-03-26` .

<details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, if the server does _not_ receive an &#96;MCP-Protocol-Version&#96; header, and has no other way to identify the version - for example, by relying on the protocol version negotiated during initialization - the server SHOULD assume protocol version &#96;2025-03-26&#96;.</p></details>

如果服务器收到请求时有无效或不支持 `MCP-Protocol-Version` ，则 必须 以 `400 Bad Request` 回应。

<details class="mcp-en"><summary>英文对照</summary><p>If the server receives a request with an invalid or unsupported &#96;MCP-Protocol-Version&#96;, it MUST respond with &#96;400 Bad Request&#96;.</p></details>

### 向后兼容性

客户端和服务器可以保持与被弃用的HTTP+SSE传输(从协议版本 2024-11-05 )的倒向兼容性如下：

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers can maintain backwards compatibility with the deprecated HTTP+SSE transport (from protocol version 2024-11-05) as follows:</p></details>

想要支持老客户的服务器应当：

<details class="mcp-en"><summary>英文对照</summary><p>Servers wanting to support older clients should:</p></details>

- 继续托管旧传输的SSE和POST端点，同时托管为 Streamable HTTP 传输定义的新" MCP 端点".

<details class="mcp-en"><summary>英文对照</summary><p>- Continue to host both the SSE and POST endpoints of the old transport, alongside the new "MCP endpoint" defined for the Streamable HTTP transport.</p></details>

- 也可以将旧的POST终点和新的 MCP 终点合并，但这可能会带来不需要的复杂性。

<details class="mcp-en"><summary>英文对照</summary><p>- It is also possible to combine the old POST endpoint and the new MCP endpoint, but this may introduce unneeded complexity.</p></details>

希望支持旧服务器的客户应当：

<details class="mcp-en"><summary>英文对照</summary><p>Clients wanting to support older servers should:</p></details>

1. 接受用户提供的 MCP 服务器URL，该服务器可能指向使用旧传输或新传输的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. Accept an MCP server URL from the user, which may point to either a server using the old transport or the new transport.</p></details>

2. 尝试将 POST a `InitializeRequest` 切换到服务器 URL，并带有上面定义的 `Accept` 头条：

<details class="mcp-en"><summary>英文对照</summary><p>2. Attempt to POST an &#96;InitializeRequest&#96; to the server URL, with an &#96;Accept&#96; header as defined above:</p></details>

-如果成功，客户端可以假定这是支持新 Streamable HTTP 传输的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- If it succeeds, the client can assume this is a server supporting the new Streamable HTTP transport.</p></details>

-如果它失败，并使用以下 HTTP 状态代码“ 400 坏请求 ”、“ 404 找不到” 或“ 405 方法不允许”:

<details class="mcp-en"><summary>英文对照</summary><p>- If it fails with the following HTTP status codes "400 Bad Request", "404 Not Found" or "405 Method Not Allowed":</p></details>

- 向服务器 URL 发出 GET 请求，期望这将打开 SSE 流，并返回一个 `endpoint` 事件作为第一个事件。

<details class="mcp-en"><summary>英文对照</summary><p>- Issue a GET request to the server URL, expecting that this will open an SSE stream and return an &#96;endpoint&#96; event as the first event.</p></details>

-当 `endpoint` 事件到达时，客户端可以假设这是运行旧HTTP+SSE传输的服务器，并且应该使用该传输来进行所有后续的通信。

<details class="mcp-en"><summary>英文对照</summary><p>- When the &#96;endpoint&#96; event arrives, the client can assume this is a server running the old HTTP+SSE transport, and should use that transport for all subsequent communication.</p></details>

## 自定义传输

客户端和服务器 可以 实施额外的定制传输机制，以适应其具体需求。 协议是可忽略的传输，可以在任何支持双向消息交换的通信通道上执行。

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers MAY implement additional custom transport mechanisms to suit their specific needs. The protocol is transport-agnostic and can be implemented over any communication channel that supports bidirectional message exchange.</p></details>

选择支持自定义传输的实现者 必须 确保保留 JSON-RPC 由 MCP 定义的电文格式和生命周期要求。 自定义传输 应该 记录了他们特定的连接建立和消息交换模式，以帮助互操作性。

<details class="mcp-en"><summary>英文对照</summary><p>Implementers who choose to support custom transports MUST ensure they preserve the JSON-RPC message format and lifecycle requirements defined by MCP. Custom transports SHOULD document their specific connection establishment and message exchange patterns to aid interoperability.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
