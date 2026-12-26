---
title: "Streamable HTTP"
outline: 2
prev: false
next: false
editLink: false
---

# Streamable HTTP

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/transports/streamable-http.mdx)

> Streamable HTTP
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**提示**

协议在 2025-03-26 版引入 Streamable HTTP，取代 2024-11-05 版的 HTTP+SSE 传输。

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>Streamable HTTP was introduced in protocol version 2025-03-26 as a replacement for the HTTP+SSE transport from protocol version 2024-11-05.</p></details>

**提示**

2026-07-28 版修改了 Streamable HTTP 的行为。客户端必须正确处理向后兼容问题。主要变化如下。

<details class="mcp-en"><summary>英文对照</summary><p>Revision 2026-07-28 changed the behavior of Streamable HTTP. Clients must ensure they handle backwards compatibility correctly. Changes included:</p></details>

- 移除了用于建立事件流的 GET 端点。

<details class="mcp-en"><summary>英文对照</summary><p>- Removal of the GET stream endpoint.</p></details>

- 移除了协议层会话。

<details class="mcp-en"><summary>英文对照</summary><p>- Removal of protocol-level sessions.</p></details>

详见变更记录和下文的「向后兼容」。

[主要变更](/mcp/zh/specification/2026-07-28/changelog) · [Backward Compatibility](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#backward-compatibility)

<details class="mcp-en"><summary>英文对照</summary><p>See the changelog and Backward Compatibility below.</p></details>

使用 Streamable HTTP 时，服务器作为独立进程运行，可以同时处理多个客户端连接。其工作方式如下。

<details class="mcp-en"><summary>英文对照</summary><p>In the Streamable HTTP transport, the server operates as an independent process that can handle multiple client connections. At a glance:</p></details>

- 服务器提供一个接受 POST 的 HTTP 端点，称为 MCP 端点。

<details class="mcp-en"><summary>英文对照</summary><p>- The server exposes a single HTTP endpoint (the MCP endpoint) that accepts POST.</p></details>

- 客户端每发送一条 JSON-RPC 请求或通知，都要单独发起一次 HTTP POST。

<details class="mcp-en"><summary>英文对照</summary><p>- The client sends every JSON-RPC request or notification as its own HTTP POST.</p></details>

- 服务器可以返回单个 JSON 对象，也可以返回仅对应本次请求的服务器发送事件（SSE）流。流中先发送相关通知，最后给出最终响应。

[Server-Sent Events](https://en.wikipedia.org/wiki/Server-sent_events)

<details class="mcp-en"><summary>英文对照</summary><p>- The server answers each request with either a single JSON object or a Server-Sent Events (SSE) stream scoped to that request, carrying request-related notifications followed by the final response.</p></details>

- 若服务器需要与客户端交互（采样、征询输入、查询根目录），则按多轮往返请求模式（MRTR，SEP-2322）把输入请求嵌入结果中。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr) · [SEP-2322 · 多轮往返请求](/mcp/zh/sep-2322)

<details class="mcp-en"><summary>英文对照</summary><p>- Server-to-client interactions (sampling, elicitation, roots) are embedded in results as input requests per Multi Round-Trip Requests (MRTR) (SEP-2322).</p></details>

- 列表变化、资源更新等需要长期接收的变更通知，通过 `subscriptions/listen` 请求的响应流送达。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>- Long-lived change notifications (such as list changes and resource updates) are delivered on the response stream of a &#96;subscriptions/listen&#96; request.</p></details>

这些交互的时序图见「消息流」。

[Message Flow](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#message-flow)

<details class="mcp-en"><summary>英文对照</summary><p>See Message Flow for sequence diagrams of these interactions.</p></details>

服务器必须提供一个支持 POST 的 HTTP 端点路径，以下称为 MCP 端点，例如 `https://example.com/mcp`。

<details class="mcp-en"><summary>英文对照</summary><p>The server MUST provide a single HTTP endpoint path (hereafter referred to as the MCP endpoint) that supports POST. For example, this could be a URL like &#96;https://example.com/mcp&#96;.</p></details>

## 端点与安全

实现 Streamable HTTP 传输时，请遵循以下要求。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing Streamable HTTP transport:</p></details>

1. 服务器必须验证所有传入连接的 `Origin` 请求头，防范 DNS 重绑定攻击。

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST validate the &#96;Origin&#96; header on all incoming connections to prevent DNS rebinding attacks.</p></details>

- 如果 `Origin` 请求头存在且无效，服务器必须返回 HTTP 403 Forbidden。响应体可以包含一条没有 `id` 的 JSON-RPC 错误响应。

<details class="mcp-en"><summary>英文对照</summary><p>- If the &#96;Origin&#96; header is present and invalid, servers MUST respond with HTTP 403 Forbidden. The HTTP response body MAY comprise a JSON-RPC _error response_ that has no &#96;id&#96;.</p></details>

2. 在本地运行时，服务器应该只绑定到 localhost（127.0.0.1），避免监听所有网络接口（0.0.0.0）。

<details class="mcp-en"><summary>英文对照</summary><p>2. When running locally, servers SHOULD bind only to localhost (127.0.0.1) rather than all network interfaces (0.0.0.0).</p></details>

3. 服务器应该对所有连接实施适当的身份验证。

<details class="mcp-en"><summary>英文对照</summary><p>3. Servers SHOULD implement proper authentication for all connections.</p></details>

如果缺少这些保护措施，攻击者可能通过 DNS 重绑定，从远程网站访问本地的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Without these protections, attackers could use DNS rebinding to interact with local MCP servers from remote websites.</p></details>

## 发送消息

客户端每发送一条 JSON-RPC 消息，都必须向 MCP 端点发起一次新的 HTTP POST 请求。

<details class="mcp-en"><summary>英文对照</summary><p>Every JSON-RPC message sent from the client MUST be a new HTTP POST request to the MCP endpoint.</p></details>

1. 客户端必须使用 HTTP POST 发送 JSON-RPC 消息。

<details class="mcp-en"><summary>英文对照</summary><p>1. The client MUST use HTTP POST to send JSON-RPC messages.</p></details>

2. 客户端必须在 `Accept` 请求头中同时列出 `application/json` 和 `text/event-stream`，表明支持这两种内容类型。

<details class="mcp-en"><summary>英文对照</summary><p>2. The client MUST include an &#96;Accept&#96; header listing both &#96;application/json&#96; and &#96;text/event-stream&#96; as supported content types.</p></details>

3. 客户端必须为每个 POST 请求附上请求元数据头。

[request metadata headers](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#request-metadata)

<details class="mcp-en"><summary>英文对照</summary><p>3. The client MUST include the request metadata headers on each POST request.</p></details>

4. 每个 HTTP POST 的请求体必须是单条 JSON-RPC 请求或通知。客户端不得发送 JSON-RPC 响应。

<details class="mcp-en"><summary>英文对照</summary><p>4. The body of the HTTP POST MUST be a single JSON-RPC _request_ or _notification_. The client MUST NOT send JSON-RPC _responses_.</p></details>

5. 如果请求体是一条 JSON-RPC 通知，按以下规则处理。

<details class="mcp-en"><summary>英文对照</summary><p>5. If the body is a JSON-RPC _notification_:</p></details>

- 服务器若接受通知，必须返回 HTTP 状态码 `202 Accepted`，不带响应体。

<details class="mcp-en"><summary>英文对照</summary><p>- If the server accepts it, the server MUST return HTTP status code &#96;202 Accepted&#96; with no body.</p></details>

- 服务器若无法接受通知，必须返回 HTTP 错误状态码（例如 `400 Bad Request`）。响应体可以包含一条不带 `id` 的 JSON-RPC 错误响应。

<details class="mcp-en"><summary>英文对照</summary><p>- If the server cannot accept it, it MUST return an HTTP error status code (e.g., &#96;400 Bad Request&#96;). The HTTP response body MAY comprise a JSON-RPC _error response_ that has no &#96;id&#96;.</p></details>

6. 如果请求体是一条 JSON-RPC 请求，服务器必须返回 `Content-Type: application/json`（单个 JSON 对象）或 `Content-Type: text/event-stream`（SSE 响应流）。客户端必须支持两种返回方式。

<details class="mcp-en"><summary>英文对照</summary><p>6. If the body is a JSON-RPC _request_, the server MUST return either &#96;Content-Type: application/json&#96; (a single JSON object) or &#96;Content-Type: text/event-stream&#96; (an SSE response stream). The client MUST support both.</p></details>

**说明**

本版核心协议没有定义通过 Streamable HTTP 从客户端发往服务器的通知。核心协议中唯一由客户端发送的通知 `notifications/cancelled` 仅用于 stdio。使用 Streamable HTTP 时，关闭 SSE 响应流本身即代表取消，因此无需发送 `notifications/cancelled`，详见「取消请求」。上文说明的是使用 POST 传送通知的一般机制，本版未规定此类 POST 的请求头要求。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio) · [取消请求](/mcp/zh/specification/2026-07-28/basic/patterns/cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>This revision of the core protocol defines no client-to-server _notifications_ over Streamable HTTP. The only client-sent notification in the core protocol, &#96;notifications/cancelled&#96;, is used only on the stdio transport; on Streamable HTTP, closing the SSE response stream is itself the cancellation signal and no &#96;notifications/cancelled&#96; message is expected (see Cancellation). The notification rules above describe the transport mechanics for a notification POST; header requirements for notification POSTs are not defined by this revision.</p></details>

## 接收消息

服务器返回 SSE 响应流（`Content-Type: text/event-stream`）时，遵循以下规则。

<details class="mcp-en"><summary>英文对照</summary><p>When the server returns an SSE response stream (&#96;Content-Type: text/event-stream&#96;):</p></details>

- 在最终响应之前，服务器可以发送 JSON-RPC 通知，例如 `notifications/progress` 或 `notifications/message`。通知必须与客户端的原请求有关。

[进度通知](/mcp/zh/specification/2026-07-28/basic/patterns/progress) · [日志](/mcp/zh/specification/2026-07-28/server/utilities/logging)

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY send JSON-RPC _notifications_ — for example, &#96;notifications/progress&#96; or &#96;notifications/message&#96; — before the final response. These notifications MUST relate to the originating client request.</p></details>

- 服务器不得在此流上发送独立的 JSON-RPC 请求。需要客户端采样、征询输入或列出根目录时，服务器按 MRTR（SEP-2322）把输入请求嵌入 `InputRequiredResult` 中，不通过任何流单独发出这些请求。此前从 `2025-03-26` 到 `2025-11-25` 的 Streamable HTTP 允许服务器通过 SSE 流发出这类请求。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) · [多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr) · [SEP-2322 · 多轮往返请求](/mcp/zh/sep-2322)

<details class="mcp-en"><summary>英文对照</summary><p>- The server MUST NOT send independent JSON-RPC _requests_ on this stream. Server-to-client interactions (sampling, elicitation, list-roots) are embedded as input requests inside an &#96;InputRequiredResult&#96; per MRTR (SEP-2322), not delivered as separate requests on this or any other stream. This is a change from Streamable HTTP in protocol versions &#96;2025-03-26&#96; through &#96;2025-11-25&#96;, where servers could send such requests on SSE streams.</p></details>

- 服务器发送最终的 JSON-RPC 响应后应该结束该流。

<details class="mcp-en"><summary>英文对照</summary><p>- The final JSON-RPC _response_ SHOULD terminate the stream.</p></details>

客户端发送 `subscriptions/listen` 请求以获取长期通知流。服务器返回一个持续打开的 SSE 流，发送客户端订阅的变更通知，例如 `notifications/tools/list_changed` 和 `notifications/resources/updated`。`notifications/progress` 和 `notifications/message` 等只与特定请求相关的通知仅通过相应请求的响应流发送，不会进入订阅流。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>Long-lived notification streams are obtained by sending a &#96;subscriptions/listen&#96; request. The server's response is itself an SSE stream that stays open and delivers the change notifications the client opted in to (such as &#96;notifications/tools/list_changed&#96; or &#96;notifications/resources/updated&#96;). Request-scoped notifications like &#96;notifications/progress&#96; and &#96;notifications/message&#96; are not delivered on the listen stream — they flow only on the response stream of the request they relate to.</p></details>

启动 SSE 流时，服务器应该在 HTTP 响应中加入 `X-Accel-Buffering: no`，指示 nginx 等反向代理关闭响应缓冲，让客户端及时收到事件。若缺少此响应头，代理可能先积累多条消息才转发，增加延迟，影响 SSE 的实时性。

<details class="mcp-en"><summary>英文对照</summary><p>When initiating an SSE stream, servers SHOULD include the &#96;X-Accel-Buffering: no&#96; header in the HTTP response. This instructs reverse proxies (such as nginx) to disable response buffering, ensuring that SSE events are delivered to clients immediately rather than being held in a buffer. Without this header, proxies may accumulate messages before sending them to the client, introducing unwanted latency and potentially breaking the real-time nature of SSE communication.</p></details>

**说明**

对于长时间保持打开的流，特别是 `subscriptions/listen` 响应流，建议服务器定期发送以冒号开头的 SSE 注释行（例如 `:\r\n`）作为保活信号，避免在没有通知时触发中间设备或客户端的空闲超时。根据 SSE 规范，以冒号开头的行是注释，不带事件数据。客户端必须忽略这些行，不得将其当作格式错误的输入。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions) · [SSE specification](https://en.wikipedia.org/wiki/Server-sent_events)

<details class="mcp-en"><summary>英文对照</summary><p>For long-lived streams — in particular the &#96;subscriptions/listen&#96; response stream — servers are encouraged to periodically emit an SSE comment line (a line beginning with a colon, e.g. &#96;:\r\n&#96;) as a keep-alive. This keeps the connection from being closed by intermediaries or client idle timeouts during quiet periods when no notifications are flowing. Per the SSE specification, any line beginning with a colon is a comment that carries no event data; clients must ignore such lines and must not treat them as malformed input.</p></details>

不支持通过 `Last-Event-ID` 恢复 SSE 流。

<details class="mcp-en"><summary>英文对照</summary><p>Resumable SSE streams via &#96;Last-Event-ID&#96; are not supported.</p></details>

## 消息流

以下时序图展示了同一个 MCP 端点上的几种消息流。

<details class="mcp-en"><summary>英文对照</summary><p>The following diagrams illustrate the message flows on a single MCP endpoint.</p></details>

请求与响应。每个请求使用独立的 POST。服务器逐次决定返回单个 JSON 对象还是 SSE 流。

<details class="mcp-en"><summary>英文对照</summary><p>Requests and responses. Each request is its own POST; the server chooses per request whether to respond with a single JSON object or an SSE stream:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    note over Client,Server: Simple response&#10;    Client-&gt;&gt;Server: POST tools/call (JSON-RPC request)&#10;    Server--&gt;&gt;Client: 200 OK, application/json&lt;br/&gt;JSON-RPC response&#10;&#10;    note over Client,Server: Streaming response&#10;    Client-&gt;&gt;Server: POST tools/call (JSON-RPC request)&#10;    note over Server: Opens SSE stream&lt;br/&gt;scoped to this request&#10;    Server--&gt;&gt;Client: SSE: notifications/progress&#10;    Server--&gt;&gt;Client: SSE: notifications/progress&#10;    Server--&gt;&gt;Client: SSE: JSON-RPC response&#10;    note over Client,Server: Stream closes&#10;&#10;    note over Client,Server: Notification&#10;    Client-&gt;&gt;Server: POST (JSON-RPC notification)&#10;    Server--&gt;&gt;Client: 202 Accepted</code></pre>

服务器与客户端的交互（MRTR）。服务器需要采样、征询输入或获取根目录时，会返回包含 `inputRequests` 的 `InputRequiredResult`，不单独发起 JSON-RPC 请求。客户端携带对应的 `inputResponses` 重试原请求，详见「多轮往返请求」。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) · [多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>Server-to-client interactions (MRTR). When the server needs input from the client — sampling, elicitation, or roots — it does not send its own JSON-RPC request. It returns an &#96;InputRequiredResult&#96; containing &#96;inputRequests&#96;, and the client retries the original request with the matching &#96;inputResponses&#96; (see Multi Round-Trip Requests):</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: POST tools/call (id: 1)&#10;    note over Server: Needs user input or&lt;br/&gt;an LLM completion&#10;    Server--&gt;&gt;Client: InputRequiredResult&lt;br/&gt;(inputRequests: elicitation/create)&#10;    note over Client: Gathers the requested input&#10;    Client-&gt;&gt;Server: POST tools/call (id: 2)&lt;br/&gt;(original params + inputResponses)&#10;    Server--&gt;&gt;Client: Final result</code></pre>

变更通知。需要接收服务器主动发出的变更通知时，客户端使用 `subscriptions/listen` 开启长期流。此响应流保持打开，只传输客户端指定类型的通知。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>Change notifications. Clients that want server-initiated change notifications open a long-lived stream with &#96;subscriptions/listen&#96;; the response stream stays open and carries only the notification types the client opted in to:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: POST subscriptions/listen&lt;br/&gt;(notification filter)&#10;    Server--&gt;&gt;Client: SSE: notifications/subscriptions/acknowledged&#10;    note over Client,Server: Stream stays open&#10;    Server--&gt;&gt;Client: SSE: notifications/tools/list_changed&#10;    Server--&gt;&gt;Client: SSE: notifications/resources/updated&#10;    note over Client,Server: Until the client or server closes the stream</code></pre>

## 取消请求

当 SSE 响应流关闭时，服务器必须视为对应请求被取消。每个请求都有各自的响应流，因此可以明确判断哪一个请求断开。服务器应该尽快停止处理该请求，且不得再为该请求发送任何消息。完整规则见「取消请求」。

[取消请求](/mcp/zh/specification/2026-07-28/basic/patterns/cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>Closing the SSE response stream MUST be treated by the server as cancellation of that request. Because each request has its own response stream, the transport-level disconnect is unambiguous. The server SHOULD stop work on the cancelled request as soon as practical and MUST NOT send any further messages for it. See Cancellation for the full rules.</p></details>

## 请求元数据

Streamable HTTP 把 JSON-RPC 消息体中的部分字段复制到 HTTP 请求头，方便负载均衡器、网关和可观测性工具直接检查请求并进行路由，无需解析请求体。

<details class="mcp-en"><summary>英文对照</summary><p>The Streamable HTTP transport mirrors selected JSON-RPC body fields into HTTP headers so that intermediaries (load balancers, gateways, observability tooling) can route and inspect requests without parsing the body.</p></details>

### 协议版本请求头

发送到 MCP 端点的每个 POST 请求都必须包含 `MCP-Protocol-Version` 请求头。

<details class="mcp-en"><summary>英文对照</summary><p>Every POST request to the MCP endpoint MUST include an &#96;MCP-Protocol-Version&#96; header.</p></details>

例如 `MCP-Protocol-Version: 2026-07-28`。

<details class="mcp-en"><summary>英文对照</summary><p>For example: &#96;MCP-Protocol-Version: 2026-07-28&#96;</p></details>

请求头的值必须与请求体 `_meta` 中的 `io.modelcontextprotocol/protocolVersion` 一致。若两者不符，服务器必须拒绝请求，返回 `400 Bad Request` 和 `HeaderMismatch` 类型的 JSON-RPC 错误，详见「服务器验证」。

[Server Validation](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#server-validation)

<details class="mcp-en"><summary>英文对照</summary><p>The header value MUST match the &#96;io.modelcontextprotocol/protocolVersion&#96; field carried in the request body's &#96;_meta&#96;. If the values do not match, the server MUST reject the request with &#96;400 Bad Request&#96; and a &#96;HeaderMismatch&#96; JSON-RPC error (see Server Validation).</p></details>

如果服务器未实现客户端要求的协议版本（无论该版本未知，还是服务器知道但选择不支持），必须返回 `400 Bad Request`，并在 `UnsupportedProtocolVersionError` 中列出所支持的版本。具体流程见「版本管理」中的「协议版本协商」。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) · [版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>If the server does not implement the requested protocol version (whether the version is unknown to the server, or is a known version the server has chosen not to support), it MUST respond with &#96;400 Bad Request&#96; and an &#96;UnsupportedProtocolVersionError&#96; listing its supported versions. See Versioning: Protocol Version Negotiation for the negotiation flow.</p></details>

如果服务器没有实现请求的 RPC 方法，必须返回 `404 Not Found` 和代码为 `-32601` 的 JSON-RPC 错误（`Method not found`）。

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports) · [Backward Compatibility](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#backward-compatibility)

<details class="mcp-en"><summary>英文对照</summary><p>If the server does not implement the requested RPC method, it MUST respond with &#96;404 Not Found&#96; and a JSON-RPC error with code &#96;-32601&#96; (&#96;Method not found&#96;). The JSON-RPC error body distinguishes this case from a &#96;404&#96; returned by a legacy HTTP+SSE server that does not host the modern MCP endpoint (see Backward Compatibility).</p></details>

早于 `2025-06-18` 的版本未定义 `MCP-Protocol-Version` 请求头。若服务器兼容这些客户端，可以把缺少此头的请求视为 `2025-03-26` 版请求。若不兼容，服务器必须按「服务器验证」中的规则拒绝此类请求。

[Server Validation](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#server-validation)

<details class="mcp-en"><summary>英文对照</summary><p>A server that supports clients implementing protocol versions earlier than &#96;2025-06-18&#96; (which did not define the &#96;MCP-Protocol-Version&#96; header) MAY treat a request that omits the header as protocol version &#96;2025-03-26&#96;. A server that does not support such clients MUST reject a request without the header per Server Validation.</p></details>

### 标准请求头

| 页眉名称<br><small>Header Name</small> | 源字段<br><small>Source Field</small> | 所需时间<br><small>Required For</small> |
| --- | --- | --- |
| `Mcp-Method` | `method` | 所有请求<br><small>All requests</small> |
| `Mcp-Name` | `params.name` 或 `params.uri`<br><small>params.name or params.uri</small> | `tools/call` , `resources/read` , `prompts/get` 请求<br><small>tools/call, resources/read, prompts/get requests</small> |

这些头是 必需 遵守。

<details class="mcp-en"><summary>英文对照</summary><p>These headers are REQUIRED for compliance.</p></details>

如果 `Mcp-Name` 源值不能安全地作为普通的ASCII头值表示，客户端 必须 使用在"价值编码"中描述的Base64 sentinel格式编码它。

[Value Encoding](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#value-encoding)

<details class="mcp-en"><summary>英文对照</summary><p>If the &#96;Mcp-Name&#96; source value cannot be safely represented as a plain ASCII header value, clients MUST encode it using the Base64 sentinel format described in Value Encoding.</p></details>

`tools/call` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;tools/call&#96; request:</p></details>

*http*

<pre v-pre><code>POST /mcp HTTP/1.1&#10;Host: example.com&#10;Content-Type: application/json&#10;Accept: application/json, text/event-stream&#10;MCP-Protocol-Version: 2026-07-28&#10;Mcp-Method: tools/call&#10;Mcp-Name: get_weather&#10;&#10;{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "location": "Seattle, WA"&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;}</code></pre>

`resources/read` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;resources/read&#96; request:</p></details>

*http*

<pre v-pre><code>POST /mcp HTTP/1.1&#10;Host: example.com&#10;Content-Type: application/json&#10;Accept: application/json, text/event-stream&#10;MCP-Protocol-Version: 2026-07-28&#10;Mcp-Method: resources/read&#10;Mcp-Name: file:///projects/myapp/config.json&#10;&#10;{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "resources/read",&#10;  "params": {&#10;    "uri": "file:///projects/myapp/config.json",&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;}</code></pre>

### 自定义工具参数中的请求头

MCP 服务器可以在工具 `inputSchema` 的参数定义里设置扩展属性 `x-mcp-header`，指定需映射到 HTTP 请求头的工具参数。 关于如何对工具参数进行注释的细节，请参见工具定义。

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MAY designate specific tool parameters to be mirrored into HTTP headers using an &#96;x-mcp-header&#96; extension property in the parameter's schema within the tool's &#96;inputSchema&#96;. See Tool Definitions for details on how to annotate tool parameters.</p></details>

虽然服务器使用 `x-mcp-header` 是可选的，但客户端 必须 支持这个功能。 当服务器的工具定义包括 `x-mcp-header` 说明时，将客户端 必须 将指定的参数值映射到HTTP头中。

<details class="mcp-en"><summary>英文对照</summary><p>While the use of &#96;x-mcp-header&#96; is optional for servers, clients MUST support this feature. When a server's tool definition includes &#96;x-mcp-header&#96; annotations, conforming clients MUST mirror the designated parameter values into HTTP headers.</p></details>

#### Schema 扩展

`x-mcp-header` 属性指定用于构建头名的名称部分 `Mcp-Param-{name}` .

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;x-mcp-header&#96; property specifies the name portion used to construct the header name &#96;Mcp-Param-&#123;name&#125;&#96;.</p></details>

`x-mcp-header` 价值的限制：

<details class="mcp-en"><summary>英文对照</summary><p>Constraints on &#96;x-mcp-header&#96; values:</p></details>

- 不得 空的 - 空的 - 不得 be empty\]

<details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT be empty</p></details>

- 必须 匹配 HTTP 字段名称符号语法 ( `1*tchar` , RFC 9110 节 5.1)

[RFC 9110 Section 5.1](https://datatracker.ietf.org/doc/html/rfc9110#section-5.1)

<details class="mcp-en"><summary>英文对照</summary><p>- MUST match HTTP field-name token syntax (&#96;1*tchar&#96;, RFC 9110 Section 5.1)</p></details>

- 不得 包含控制字符，包括车厢返回(CR, `\r` )或线路信号(LF, `\n` )

<details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT contain control characters, including carriage return (CR, &#96;\r&#96;) or line feed (LF, &#96;\n&#96;)</p></details>

- 必须 在 `inputSchema` 中所有 `x-mcp-header` 值中，无区分大小写的独特性

<details class="mcp-en"><summary>英文对照</summary><p>- MUST be case-insensitively unique among all &#96;x-mcp-header&#96; values in the &#96;inputSchema&#96;</p></details>

- 必须 仅适用于原始类型的参数(整数，字符串，布尔). 不允许有 `number` 类型的参数。 整数 必须 位于JavaScript的安全范围内(−2&lt;sup&gt;53&lt;/sup 1至2&lt;sup&gt;53&lt;/sup 1).

<details class="mcp-en"><summary>英文对照</summary><p>- MUST only be applied to parameters with primitive types (integer, string, boolean). Parameters with type &#96;number&#96; are not permitted. Integer values MUST be within the safe range for JavaScript (−2&lt;sup&gt;53&lt;/sup&gt;+1 to 2&lt;sup&gt;53&lt;/sup&gt;−1)</p></details>

- 必须 仅适用于从chema 根部可按表达的属性：通过仅由 `properties` 键组成的链可达。 路径不得经过 `items` 或其他数组关键字、组合关键字（`oneOf`、`anyOf`、`allOf`、`not`）、条件关键字（`if`、`then`、`else`）或 `$ref`。 只要链中的每个步骤都是 `properties` 键，巢固对象属性就被允许。 注释 `x-mcp-header` 其他任何地方的注释都使得注释——从而使得工具定义——无效。

<details class="mcp-en"><summary>英文对照</summary><p>- MUST only be applied to properties that are _statically reachable_ from the schema root: reachable via a chain consisting solely of &#96;properties&#96; keys. The chain MUST NOT pass through &#96;items&#96; (or any other array keyword), composition keywords (&#96;oneOf&#96;, &#96;anyOf&#96;, &#96;allOf&#96;, &#96;not&#96;), conditional keywords (&#96;if&#96;/&#96;then&#96;/&#96;else&#96;), or &#96;$ref&#96;. Nested object properties are permitted as long as every step in the chain is a &#96;properties&#96; key. An &#96;x-mcp-header&#96; annotation anywhere else makes the annotation — and thus the tool definition — invalid.</p></details>

标题提取的定义是读取注释属性的确切属性路径(链式 `properties` 键导致它)的实例值。 如果在调用参数中该路径上没有值，则省略标题。

<details class="mcp-en"><summary>英文对照</summary><p>Header extraction is defined as reading the instance value at the exact property path of the annotated property (the chain of &#96;properties&#96; keys leading to it). If no value is present at that path in the call arguments, the header is omitted.</p></details>

使用 Streamable HTTP 传输 必须 的客户拒绝任何 `x-mcp-header` 值违反这些限制的工具定义。 拒绝表示客户端 必须 将无效工具排除在 `tools/list` 的结果之外。 客户端 应该 在拒绝工具定义时日志一个警告，包括工具名称和拒绝原因。 这确保了单一的不正确工具定义不会阻止其他有效工具的使用。 使用其他传输(如 stdio )的客户 可以 完全忽略了 `x-mcp-header` 说明。

<details class="mcp-en"><summary>英文对照</summary><p>Clients using the Streamable HTTP transport MUST reject tool definitions where any &#96;x-mcp-header&#96; value violates these constraints. Rejection means the client MUST exclude the invalid tool from the result of &#96;tools/list&#96;. Clients SHOULD log a warning when rejecting a tool definition, including the tool name and the reason for rejection. This ensures that a single malformed tool definition does not prevent other valid tools from being used. Clients using other transports (e.g., stdio) MAY ignore &#96;x-mcp-header&#96; annotations entirely.</p></details>

示例工具定义：

<details class="mcp-en"><summary>英文对照</summary><p>Example tool definition:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "execute_sql",&#10;  "description": "Execute SQL on Google Cloud Spanner",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "region": {&#10;        "type": "string",&#10;        "description": "The region to execute the query in",&#10;        "x-mcp-header": "Region"&#10;      },&#10;      "query": {&#10;        "type": "string",&#10;        "description": "The SQL query to execute"&#10;      }&#10;    },&#10;    "required": ["region", "query"]&#10;  }&#10;}</code></pre>

正在生成 HTTP 请求：

<details class="mcp-en"><summary>英文对照</summary><p>Resulting HTTP request:</p></details>

*http*

<pre v-pre><code>POST /mcp HTTP/1.1&#10;Host: example.com&#10;Content-Type: application/json&#10;Accept: application/json, text/event-stream&#10;MCP-Protocol-Version: 2026-07-28&#10;Mcp-Method: tools/call&#10;Mcp-Name: execute_sql&#10;Mcp-Param-Region: us-west1&#10;&#10;{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    },&#10;    "name": "execute_sql",&#10;    "arguments": {&#10;      "region": "us-west1",&#10;      "query": "SELECT * FROM users"&#10;    }&#10;  }&#10;}</code></pre>

#### 值编码

客户端 必须 在将它们纳入HTTP头之前，先编码参数值，以确保安全传输并防止注射攻击。

<details class="mcp-en"><summary>英文对照</summary><p>Clients MUST encode parameter values before including them in HTTP headers to ensure safe transmission and prevent injection attacks.</p></details>

类型转换：将参数值转换为字符串表示：

<details class="mcp-en"><summary>英文对照</summary><p>Type conversion: Convert the parameter value to its string representation:</p></details>

- `string` : 以数值为正

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;string&#96;: Use the value as-is</p></details>

- `integer` :转换为小数字符串表示式(例如 `42` , `-7` )

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;integer&#96;: Convert to decimal string representation (e.g., &#96;42&#96;, &#96;-7&#96;)</p></details>

- `boolean` :转换为小写 `"true"` 或 `"false"`

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;boolean&#96;: Convert to lowercase &#96;"true"&#96; or &#96;"false"&#96;</p></details>

per RFC 9110 ,HTTP头字段值必须包含可见的ASCII字符(0x21-0x7E)，空间(0x20)，以及水平标签(0x09). 当一个值不能安全地作为普通的ASCII头值(例如它包含非ASCII字符，控制字符，或者有领跑/串行的白空)表示时，客户端 必须 使用UTF-8代表的Base64编码，其格式如下：

[RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110#name-field-values)

<details class="mcp-en"><summary>英文对照</summary><p>Per RFC 9110, HTTP header field values must consist of visible ASCII characters (0x21-0x7E), space (0x20), and horizontal tab (0x09). When a value cannot be safely represented as a plain ASCII header value (e.g., it contains non-ASCII characters, control characters, or has leading/trailing whitespace), clients MUST use Base64 encoding of the UTF-8 representation with the following format:</p></details>

*text*

<pre v-pre><code>Mcp-Param-{Name}: =?base64?{Base64EncodedValue}?=</code></pre>

相同的编码规则适用于 `Mcp-Name` 头值。 工具和即时名称仅 应该 - 受限制为头部安全字符，因此安全套件外的某个名称(或资源URI)被携带为：

<details class="mcp-en"><summary>英文对照</summary><p>The same encoding rule applies to the &#96;Mcp-Name&#96; header value. Tool and prompt names are only SHOULD-constrained to header-safe characters, so a name (or resource URI) outside the safe set is carried as:</p></details>

*text*

<pre v-pre><code>Mcp-Name: =?base64?{Base64EncodedValue}?=</code></pre>

前缀 `=?base64?` 和后缀 `?=` 表示值为Base64-encoded. 这些标记对大小写敏感， 必须 出现时与所显示的完全相同(小写). 需要检查这些值的服务器和中介 必须 相应解码。 特别是，服务器 必须 在服务器验证期间将其与相应的请求体值进行比较之前，解码一个编码的 `Mcp-Name` 或 `Mcp-Param-{Name}` 值。

[Server Validation](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#server-validation)

<details class="mcp-en"><summary>英文对照</summary><p>The prefix &#96;=?base64?&#96; and suffix &#96;?=&#96; indicate that the value is Base64-encoded. These markers are case-sensitive and MUST appear exactly as shown (lowercase). Servers and intermediaries that need to inspect these values MUST decode them accordingly. In particular, servers MUST decode an encoded &#96;Mcp-Name&#96; or &#96;Mcp-Param-&#123;Name&#125;&#96; value before comparing it to the corresponding request body value during Server Validation.</p></details>

为了避免模糊，客户端 必须 也编码 Base64-encode 任何与哨点模式(即从 `=?base64?` 开始，以 `?=` 结束)匹配的Plain-ASCII值。

<details class="mcp-en"><summary>英文对照</summary><p>To avoid ambiguity, clients MUST also Base64-encode any plain-ASCII value that matches the sentinel pattern (i.e., starts with &#96;=?base64?&#96; and ends with &#96;?=&#96;).</p></details>

编码示例：

<details class="mcp-en"><summary>英文对照</summary><p>Encoding examples:</p></details>

| 原值<br><small>Original Value</small> | 原因<br><small>Reason</small> | 编码请求头值<br><small>Encoded Header Value</small> |
| --- | --- | --- |
| `"us-west1"` | 普通ASCII 软件<br><small>Plain ASCII</small> | `Mcp-Param-Region: us-west1` |
| `"Hello, 世界"` | 包含非ASCII<br><small>Contains non-ASCII</small> | `Mcp-Param-Greeting: =?base64?SGVsbG8sIOS4lueVjA==?=` |
| `" padded "` | 铅/拖网空间<br><small>Leading/trailing spaces</small> | `Mcp-Param-Text: =?base64?IHBhZGRlZCA=?=` |
| `"line1\nline2"` | 包含新行<br><small>Contains newline</small> | `Mcp-Param-Text: =?base64?bGluZTEKbGluZTI=?=` |
| `"=?base64?literal?="` | 匹配的哨兵模式<br><small>Matches sentinel pattern</small> | `Mcp-Param-Val: =?base64?PT9iYXNlNjQ/bGl0ZXJhbD89?=` |

#### 客户行为

当通过HTTP传输构建一个 `tools/call` 请求时，客户端 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>When constructing a &#96;tools/call&#96; request via HTTP transport, the client MUST:</p></details>

1. 从请求体提取任何标准标题的值(例如， `method` , `params.name` , `params.uri` ).

<details class="mcp-en"><summary>英文对照</summary><p>1. Extract the values for any standard headers from the request body (e.g., &#96;method&#96;, &#96;params.name&#96;, &#96;params.uri&#96;).</p></details>

2. 在请求中附加 `Mcp-Method` 页头，并在适用的情况下加上 `Mcp-Name` 页头。

<details class="mcp-en"><summary>英文对照</summary><p>2. Append the &#96;Mcp-Method&#96; header and, if applicable, &#96;Mcp-Name&#96; header to the request.</p></details>

3. 检查工具的 `inputSchema` 标记为 `x-mcp-header` 的属性，并提取每个注释属性的精确属性路径的值，在没有值时省略标题(见Schema扩展).

[Schema Extension](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#schema-extension)

<details class="mcp-en"><summary>英文对照</summary><p>3. Inspect the tool's &#96;inputSchema&#96; for properties marked with &#96;x-mcp-header&#96; and extract the value at each annotated property's exact property path, omitting the header when no value is present (see Schema Extension).</p></details>

4. 根据数值编码规则编码值。

[Value Encoding](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#value-encoding)

<details class="mcp-en"><summary>英文对照</summary><p>4. Encode the values according to the Value Encoding rules.</p></details>

5. 请求中附加一个 `Mcp-Param-{Name}: {Value}` 标题。

<details class="mcp-en"><summary>英文对照</summary><p>5. Append a &#96;Mcp-Param-&#123;Name&#125;: &#123;Value&#125;&#96; header to the request.</p></details>

如果服务器拒绝一个带有 `HeaderMismatch` 错误的请求，因为需要的 `Mcp-Param-*` 头丢失或与消息体不符，客户端 应该 调用 `tools/list` 检查工具的 `inputSchema` 的更改，然后用适当的头重新尝试原始请求。

[HeaderMismatch](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#server-validation)

<details class="mcp-en"><summary>英文对照</summary><p>If the server rejects a request with a &#96;HeaderMismatch&#96; error because required &#96;Mcp-Param-*&#96; headers are missing or do not match the body, the client SHOULD call &#96;tools/list&#96; to check for changes to the tool's &#96;inputSchema&#96;, then retry the original request with the appropriate headers.</p></details>

#### 自定义请求头的服务器行为

中间服务器不承认一个 `Mcp-Param-{Name}` 头 必须 转发到它，否则会忽略它，这是HTTP语义RFC的要求。

[HTTP Semantics RFC](https://www.rfc-editor.org/rfc/rfc9110.html#name-field-names)

<details class="mcp-en"><summary>英文对照</summary><p>Intermediate servers that do not recognize an &#96;Mcp-Param-&#123;Name&#125;&#96; header MUST forward it and otherwise ignore it, as required by the HTTP Semantics RFC.</p></details>

服务器 必须 拒绝带有一个识别 `Mcp-Param-{Name}` 标题，包含无效字符的请求(参见价值编码).

[Value Encoding](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#value-encoding)

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST reject requests with a recognized &#96;Mcp-Param-&#123;Name&#125;&#96; header that contains invalid characters (see Value Encoding).</p></details>

任何处理消息正文的服务器 必须 验证编码头值，在解码后如果Base64-encoded，则匹配请求体中的相应值。 服务器 必须 拒绝具有 `400 Bad Request` HTTP状态和 JSON-RPC 错误代码 `-32020` ( `HeaderMismatch` )的请求，如果任何验证失败。

<details class="mcp-en"><summary>英文对照</summary><p>Any server that processes the message body MUST validate that encoded header values, after decoding if Base64-encoded, match the corresponding values in the request body. Servers MUST reject requests with a &#96;400 Bad Request&#96; HTTP status and JSON-RPC error code &#96;-32020&#96; (&#96;HeaderMismatch&#96;) if any validation fails.</p></details>

| 假设<br><small>Scenario</small> | 客户行为<br><small>Client Behavior</small> | 服务器行为<br><small>Server Behavior</small> |
| --- | --- | --- |
| 提供参数值<br><small>Parameter value provided</small> | 客户端 必须 包括标题<br><small>Client MUST include the header</small> | 服务器 必须 验证请求头匹配正文<br><small>Server MUST validate header matches body</small> |
| 参数值为 `null`<br><small>Parameter value is null</small> | 客户端 必须 省略了标题<br><small>Client MUST omit the header</small> | 服务器 不得 期望标题<br><small>Server MUST NOT expect the header</small> |
| 参数中未显示参数<br><small>Parameter not in arguments</small> | 客户端 必须 省略了标题<br><small>Client MUST omit the header</small> | 服务器 不得 期望标题<br><small>Server MUST NOT expect the header</small> |
| 客户端省略了标题，但值在正文中<br><small>Client omits header but value is in body</small> | 不符合规定的客户端<br><small>Non-conforming client</small> | 服务器 必须 拒绝请求<br><small>Server MUST reject the request</small> |

### 案件敏感性

标题名称(在 RFC 9110 中称为"域名")是忽略大小写。 客户端和服务器 必须 对标题名称使用对大小写不敏感比较。 标题\_ 值\_(如方法名称)是区分大小写。

[RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110#name-field-names)

<details class="mcp-en"><summary>英文对照</summary><p>Header names (called "field names" in RFC 9110) are case-insensitive. Clients and servers MUST use case-insensitive comparisons for header names. Header _values_ (such as method names) are case-sensitive.</p></details>

### 服务器验证

处理请求体的服务器 必须 在请求头中指定的值与请求体中的相应值不符时拒绝请求。 这可以防止网络中不同组件依赖不同来源的真伪时的潜在安全弱点(例如，在头值上设置负载平衡器路由，而 MCP 服务器则根据体值执行).

<details class="mcp-en"><summary>英文对照</summary><p>Servers that process the request body MUST reject requests where the values specified in the headers do not match the corresponding values in the request body. This prevents potential security vulnerabilities when different components in the network rely on different sources of truth (e.g., a load balancer routing on the header value while the MCP server executes based on the body value).</p></details>

**说明**

在验证整数参数值时，服务器 应该 对头值和体值进行数字比较，而不是作为字符串(例如， `42.0` 和 `42` 被认为是等价的).

<details class="mcp-en"><summary>英文对照</summary><p>When validating integer parameter values, servers SHOULD compare the header value and the body value numerically rather than as strings (e.g., &#96;42.0&#96; and &#96;42&#96; are considered equal).</p></details>

在因头部验证失败而拒绝请求时，服务器 必须 返回HTTP状态 `400 Bad Request` 和 必须 包括使用以下错误代码的 JSON-RPC 错误反应：服务器在错误时，会使用一个错误的代码，以表示错误。

<details class="mcp-en"><summary>英文对照</summary><p>When rejecting a request due to header validation failure, servers MUST return HTTP status &#96;400 Bad Request&#96; and MUST include a JSON-RPC error response using the following error code:</p></details>

| 代码<br><small>Code</small> | 名称<br><small>Name</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| `-32020` | `HeaderMismatch`<br>[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) | HTTP 头头与请求体中的相应值不符，或者需要头头缺失/形成结构。<br><small>The HTTP headers do not match the corresponding values in the request body, or required headers are missing/malformed.</small> |

此错误代码是从子距离分配的 MCP 规范保留，用于协议定义的错误。 见错误代码。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This error code is allocated from the sub-range the MCP specification reserves for protocol-defined errors. See Error Codes.</p></details>

示例错误反应：

<details class="mcp-en"><summary>英文对照</summary><p>Example error response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32020,&#10;    "message": "Header mismatch: Mcp-Name header value 'foo' does not match body value 'bar'"&#10;  }&#10;}</code></pre>

验证失败条件包括：

<details class="mcp-en"><summary>英文对照</summary><p>Validation failure conditions include:</p></details>

- 缺少一个要求的标准头( `MCP-Protocol-Version` , `Mcp-Method` , `Mcp-Name` ).

<details class="mcp-en"><summary>英文对照</summary><p>- A required standard header (&#96;MCP-Protocol-Version&#96;, &#96;Mcp-Method&#96;, &#96;Mcp-Name&#96;) is missing.</p></details>

-一个标题值与相应的请求正体值不符。 对于允许Base64 sentinel编码( `Mcp-Name` 和 `Mcp-Param-{Name}` )，服务器 必须 解码编码值(见价值编码)的标头，在将其与体值进行比较之前。

[Value Encoding](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#value-encoding)

<details class="mcp-en"><summary>英文对照</summary><p>- A header value does not match the corresponding request body value. For headers that permit the Base64 sentinel encoding (&#96;Mcp-Name&#96; and &#96;Mcp-Param-&#123;Name&#125;&#96;), servers MUST decode encoded values (see Value Encoding) before comparing them to the body value.</p></details>

-一个标题值包含无效字符。

<details class="mcp-en"><summary>英文对照</summary><p>- A header value contains invalid characters.</p></details>

**说明**

Intermeditories 必须 返回一个合适的HTTP错误状态(例如， `400 Bad Request` )，用于验证失败，但不需要返回一个 JSON-RPC 错误响应。

<details class="mcp-en"><summary>英文对照</summary><p>Intermediaries MUST return an appropriate HTTP error status (e.g., &#96;400 Bad Request&#96;) for validation failures but are not required to return a JSON-RPC error response.</p></details>

**说明**

执行基于镜像头(例如，路由或租户的费率限制)政策的中介机构 应该 验证 `MCP-Protocol-Version` 头表示需要头-体验证的版本。 如果版本更老或没有头头，中介机构 应该 拒绝了请求，而不是信任未经验证的头头值。

<details class="mcp-en"><summary>英文对照</summary><p>Intermediaries that enforce policy based on mirrored headers (e.g., routing or rate-limiting by tenant) SHOULD verify that the &#96;MCP-Protocol-Version&#96; header indicates a version that requires header–body validation. If the version is older or the header is absent, the intermediary SHOULD reject the request rather than trusting unvalidated header values.</p></details>

**说明**

MRTR重试与原请求相同 `Mcp-Method` 和 `Mcp-Name` . 仅 `inputResponses` 或 `requestState` 在体内将其识别为复试。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>An MRTR retry has the same &#96;Mcp-Method&#96; and &#96;Mcp-Name&#96; as the original request. Only &#96;inputResponses&#96; or &#96;requestState&#96; in the body identifies it as a retry.</p></details>

## 向后兼容

一个既支持现代(每个请求-元数据) MCP 版本，又支持遗留版本的客户端，需要 `initialize` 握手 可以 检测服务器执行时先尝试现代请求的哪个时代。 `400 Bad Request` ，客户端 应该 在倒回前检查响应体：现代服务器也使用 `400` 用于 `UnsupportedProtocolVersionError` , `MissingRequiredClientCapabilityError` ，以及头-验证失败。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>A client that supports both modern (per-request-metadata) MCP versions and a legacy version that requires an &#96;initialize&#96; handshake MAY detect which era the server implements by attempting a modern request first. On &#96;400 Bad Request&#96;, the client SHOULD inspect the response body before falling back: modern servers also use &#96;400&#96; for &#96;UnsupportedProtocolVersionError&#96;, &#96;MissingRequiredClientCapabilityError&#96;, and header-validation failures.</p></details>

-如果消息体包含一个公认的现代 JSON-RPC 错误，服务器会说 MCP 的现代版本——使用所广告的 `supported` 版本进行重试或更正请求，而不是倒置。

<details class="mcp-en"><summary>英文对照</summary><p>- If the body contains a recognized modern JSON-RPC error, the server speaks a modern version of MCP — retry using the advertised &#96;supported&#96; versions or correct the request, rather than falling back.</p></details>

-如果身体是空的或不是一个公认的现代 JSON-RPC 错误，请回 `initialize` ，并延续遗留版本，供后续请求使用。

<details class="mcp-en"><summary>英文对照</summary><p>- If the body is empty or is not a recognized modern JSON-RPC error, fall back to &#96;initialize&#96; and continue with the legacy version for subsequent requests.</p></details>

新旧协议的划分方式和面向实现者的兼容性矩阵，参见「版本管理」的「向后兼容」一节。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>See Versioning: Backward Compatibility for the era model and a compatibility matrix for implementors.</p></details>

### 较早 Streamable HTTP 修订版

协议版本 `2025-03-26` 至 `2025-11-25` 也使用了 Streamable HTTP 传输，但形状不同：服务器可以通过 `Mcp-Session-Id` 头指定会话(终止于HTTP DELETE)，客户端可以使用HTTP GET打开独立的SSE流接收服务器启动的信息， 服务器可以发送 JSON-RPC \_ requests\_在SSE流上，流流通过 `Last-Event-ID` 可以被恢复。 这些机制都不是这一修订的一部分。

[传输协议](/mcp/zh/specification/2025-11-25/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>Protocol versions &#96;2025-03-26&#96; through &#96;2025-11-25&#96; also used the Streamable HTTP transport, but in a different shape: servers could assign a session via the &#96;Mcp-Session-Id&#96; header (terminated with HTTP DELETE), clients could open a standalone SSE stream with HTTP GET to receive server-initiated messages, servers could send JSON-RPC _requests_ on SSE streams, and streams were resumable via &#96;Last-Event-ID&#96;. None of these mechanisms are part of this revision.</p></details>

仅支持此修订并接收老客户端的此类流量的服务器 应该 回应如下：

<details class="mcp-en"><summary>英文对照</summary><p>A server that supports only this revision and receives such traffic from an older client SHOULD respond as follows:</p></details>

- HTTP Get 或 DELETE to the MCP 终点：以 `405 Method Not Allowed` 响应。

<details class="mcp-en"><summary>英文对照</summary><p>- HTTP GET or DELETE to the MCP endpoint: respond with &#96;405 Method Not Allowed&#96;.</p></details>

- An `Mcp-Session-Id` 请求头：忽略它，不要薄荷或回声会话ID.

<details class="mcp-en"><summary>英文对照</summary><p>- An &#96;Mcp-Session-Id&#96; header on a request: ignore it, and do not mint or echo session IDs.</p></details>

- A `Last-Event-ID` 头号：忽略它;溪流不能被恢复。

<details class="mcp-en"><summary>英文对照</summary><p>- A &#96;Last-Event-ID&#96; header: ignore it; streams are not resumable.</p></details>

需要与说这些协议版本的对应方进行交互操作的服务器和客户端除了上述版本-谈判倒置外，还执行相应修订(例如 2025-11-25 : Streamable HTTP )中描述的行为。

[传输协议](/mcp/zh/specification/2025-11-25/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>Servers and clients that need to interoperate with counterparts speaking those protocol versions implement the behavior described in the corresponding revision (for example, 2025-11-25: Streamable HTTP), in addition to the version-negotiation fallback described above.</p></details>

### HTTP+SSE 传输 ( 2024-11-05 ).

**警告**

弃用：HTTP+SSE 运离协议版本 2024-11-05 自协议版本 `2025-03-26` 起已弃用，并被归类为特征生命周期政策( SEP -2596)下的弃用。 新实施 不应 通过;现有实施 应该 迁移到 Streamable HTTP . 它有资格在今后的修订中予以删除;见已弃用的特征登记册。

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports) · [功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [SEP-2596](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2596) · [Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http) · [已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated: The HTTP+SSE transport from protocol version 2024-11-05 has been deprecated since protocol version &#96;2025-03-26&#96; and is classified as Deprecated under the feature lifecycle policy (SEP-2596). New implementations SHOULD NOT adopt it; existing implementations SHOULD migrate to Streamable HTTP. It is eligible for removal in a future revision; see the deprecated features registry.</p></details>

客户端和服务器可以保持与被弃用的HTTP+SSE传输(从协议版本 2024-11-05 )的向后兼容性如下：

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers can maintain backward compatibility with the deprecated HTTP+SSE transport (from protocol version 2024-11-05) as follows:</p></details>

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

2. 尝试 POST 请求服务器 URL，并带有上面定义的 `Accept` 头：

<details class="mcp-en"><summary>英文对照</summary><p>2. Attempt to POST a request to the server URL, with an &#96;Accept&#96; header as defined above:</p></details>

-如果成功，客户端可以假定这是支持新 Streamable HTTP 传输的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- If it succeeds, the client can assume this is a server supporting the new Streamable HTTP transport.</p></details>

-如果它与 HTTP 状态代码 `400 Bad Request` , `404 Not Found` 或 `405 Method Not Allowed` 失败，且响应体不是一个公认的现代 JSON-RPC 错误(现代服务器返回一个，用于不支持的版本，未知的方法，或标题验证失败):

<details class="mcp-en"><summary>英文对照</summary><p>- If it fails with HTTP status code &#96;400 Bad Request&#96;, &#96;404 Not Found&#96;, or &#96;405 Method Not Allowed&#96; and the response body is not a recognized modern JSON-RPC error (a modern server returns one for unsupported version, unknown method, or header-validation failure):</p></details>

- 向服务器 URL 发出 GET 请求，期望这将打开 SSE 流，并返回一个 `endpoint` 事件作为第一个事件。

<details class="mcp-en"><summary>英文对照</summary><p>- Issue a GET request to the server URL, expecting that this will open an SSE stream and return an &#96;endpoint&#96; event as the first event.</p></details>

-当 `endpoint` 事件到达时，客户端可以假设这是运行旧HTTP+SSE传输的服务器，并且应该使用该传输来进行所有后续的通信。

<details class="mcp-en"><summary>英文对照</summary><p>- When the &#96;endpoint&#96; event arrives, the client can assume this is a server running the old HTTP+SSE transport, and should use that transport for all subsequent communication.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
