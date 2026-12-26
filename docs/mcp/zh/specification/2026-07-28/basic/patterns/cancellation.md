---
title: "取消请求"
outline: 2
prev: false
next: false
editLink: false
---

# 取消请求

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/patterns/cancellation.mdx)

> Cancellation
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )支持通过通知信息可选择地取消在建工程中的请求。 客户 应该 发出取消通知，说明其先前发出的请求应当终止。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports optional cancellation of in-progress requests through notification messages. A client SHOULD send a cancellation notification to indicate that a request it previously issued should be terminated.</p></details>

服务器 必须 当它撕裂订阅流时发送 `notifications/cancelled` 引用 `subscriptions/listen` 请求ID(见订阅). 服务器 不得 发送 `notifications/cancelled` 用于任何其他目的。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>A server MUST send &#96;notifications/cancelled&#96; referencing a &#96;subscriptions/listen&#96; request ID when it tears down that subscription stream (see Subscriptions). Servers MUST NOT send &#96;notifications/cancelled&#96; for any other purpose.</p></details>

## 取消流量

当客户端想要取消一个在建工程请求时，它会发出一份 `notifications/cancelled` 通知，其中包含：

<details class="mcp-en"><summary>英文对照</summary><p>When a client wants to cancel an in-progress request, it sends a &#96;notifications/cancelled&#96; notification containing:</p></details>

- 取消申请的识别

<details class="mcp-en"><summary>英文对照</summary><p>- The ID of the request to cancel</p></details>

-可被记录或显示的可选理由字符串

<details class="mcp-en"><summary>英文对照</summary><p>- An optional reason string that can be logged or displayed</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/cancelled",&#10;  "params": {&#10;    "requestId": "123",&#10;    "reason": "User requested cancellation"&#10;  }&#10;}</code></pre>

## 传输 -- -- 特定取消

客户端的信号取消如何取决于传输：

<details class="mcp-en"><summary>英文对照</summary><p>How a client signals cancellation depends on the transport:</p></details>

- Streamable HTTP :关闭SSE响应流是取消信号。 服务器 必须 将客户端断开视为取消该请求。 无 `notifications/cancelled` 信息是需要或预期的。

<details class="mcp-en"><summary>英文对照</summary><p>- Streamable HTTP: Closing the SSE response stream is the cancellation signal. The server MUST treat a client disconnect as cancellation of that request. No &#96;notifications/cancelled&#96; message is required or expected.</p></details>

- stdio :没有按要求关闭的溪流。 客户 必须 发送 `notifications/cancelled` 通知，引用请求ID.

<details class="mcp-en"><summary>英文对照</summary><p>- stdio: There is no per-request stream to close. The client MUST send a &#96;notifications/cancelled&#96; notification referencing the request ID.</p></details>

## 超时

执行 应该 为所有发送的请求设定超时，以防止挂断连接和资源耗尽。 当请求在超时期内没有收到成功或错误回复时，发送方 应该 取消请求，停止等待回复。 如《传输——特定取消》所述，这意味着：

[参考链接](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/cancellation#transport-specific-cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD establish timeouts for all sent requests, to prevent hung connections and resource exhaustion. When the request has not received a success or error response within the timeout period, the sender SHOULD cancel the request and stop waiting for a response. As described in Transport-Specific Cancellation, this means:</p></details>

- Streamable HTTP :关闭请求的响应流，构成取消。

<details class="mcp-en"><summary>英文对照</summary><p>- Streamable HTTP: closing the response stream for the request, which constitutes cancellation.</p></details>

- stdio :发送 `notifications/cancelled` 份通知，注明请求的ID。

<details class="mcp-en"><summary>英文对照</summary><p>- stdio: sending a &#96;notifications/cancelled&#96; notification referencing the request ID.</p></details>

SDKs和其他中间软件 应该 允许这些超时按请求配置。

<details class="mcp-en"><summary>英文对照</summary><p>SDKs and other middleware SHOULD allow these timeouts to be configured on a per-request basis.</p></details>

执行 可以 选择在收到与请求相应的进度通知时重置超时钟，因为这意味着工作实际上正在发生。 然而，执行 应该 总是执行一个最大超时，不管进度通知如何，以限制一个行为不当的客户端或服务器的影响。

[进度通知](/mcp/zh/specification/2026-07-28/basic/patterns/progress)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MAY choose to reset the timeout clock when receiving a progress notification corresponding to the request, as this implies that work is actually happening. However, implementations SHOULD always enforce a maximum timeout, regardless of progress notifications, to limit the impact of a misbehaving client or server.</p></details>

## 行为要求

1. 取消通知 必须 仅要求参考：

<details class="mcp-en"><summary>英文对照</summary><p>1. Cancellation notifications MUST only reference requests that:</p></details>

- 客户以前签发的

<details class="mcp-en"><summary>英文对照</summary><p>- Were previously issued by the client</p></details>

- 据信还在进行中

<details class="mcp-en"><summary>英文对照</summary><p>- Are believed to still be in-progress</p></details>

1. 服务器同意取消通知 必须 提及 `subscriptions/listen` 请求，以终止该订阅流

<details class="mcp-en"><summary>英文对照</summary><p>1. Server-sent cancellation notifications MUST reference a &#96;subscriptions/listen&#96; request, to terminate that subscription stream</p></details>

1. 接收取消通知的服务器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers receiving cancellation notifications SHOULD:</p></details>

- 停止处理已取消的请求

<details class="mcp-en"><summary>英文对照</summary><p>- Stop processing the cancelled request</p></details>

- 自由相关资源

<details class="mcp-en"><summary>英文对照</summary><p>- Free associated resources</p></details>

-不对已取消的请求发送回复

<details class="mcp-en"><summary>英文对照</summary><p>- Not send a response for the cancelled request</p></details>

1. 服务器 可以 忽略取消通知，如果：

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MAY ignore cancellation notifications if:</p></details>

- 引用请求未知

<details class="mcp-en"><summary>英文对照</summary><p>- The referenced request is unknown</p></details>

- 处理工作已经完成

<details class="mcp-en"><summary>英文对照</summary><p>- Processing has already completed</p></details>

- 请求不能取消

<details class="mcp-en"><summary>英文对照</summary><p>- The request cannot be cancelled</p></details>

1. 客户端 应该 忽略了对取消的请求的任何回应，这些请求会随后到达

<details class="mcp-en"><summary>英文对照</summary><p>1. The client SHOULD ignore any response to the cancelled request that arrives afterward</p></details>

## 时间考虑

由于网络存在，在完成处理请求后，可能还会在答复已经发出后，取消通知。

<details class="mcp-en"><summary>英文对照</summary><p>Due to network latency, cancellation notifications may arrive after request processing has completed, and potentially after a response has already been sent.</p></details>

双方 必须 均优雅地处理这些种族条件：

<details class="mcp-en"><summary>英文对照</summary><p>Both parties MUST handle these race conditions gracefully:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;   participant Client&#10;   participant Server&#10;&#10;   Client-&gt;&gt;Server: Request (ID: 123)&#10;   Note over Server: Processing starts&#10;   Client--)Server: notifications/cancelled (ID: 123)&#10;   alt&#10;      Note over Server: Processing may have&lt;br/&gt;completed before&lt;br/&gt;cancellation arrives&#10;   else If not completed&#10;      Note over Server: Stop processing&#10;   end</code></pre>

## 实现说明

- 双方 应该 取消日志的理由

<details class="mcp-en"><summary>英文对照</summary><p>- Both parties SHOULD log cancellation reasons for debugging</p></details>

- 应用程序 UI 应该 表示何时要求取消

<details class="mcp-en"><summary>英文对照</summary><p>- Application UIs SHOULD indicate when cancellation is requested</p></details>

## 错误处理

无效的取消通知 应该 被忽略：

<details class="mcp-en"><summary>英文对照</summary><p>Invalid cancellation notifications SHOULD be ignored:</p></details>

- 未知的请求ID

<details class="mcp-en"><summary>英文对照</summary><p>- Unknown request IDs</p></details>

- 已经满足的要求

<details class="mcp-en"><summary>英文对照</summary><p>- Already completed requests</p></details>

- 通知格式不当

<details class="mcp-en"><summary>英文对照</summary><p>- Malformed notifications</p></details>

这保持了通知的"火与忘"性质，同时允许在同步通信中出现种族条件。

<details class="mcp-en"><summary>英文对照</summary><p>This maintains the "fire and forget" nature of notifications while allowing for race conditions in asynchronous communication.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
