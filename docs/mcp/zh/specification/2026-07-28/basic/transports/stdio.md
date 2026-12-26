---
title: "标准输入输出（stdio）"
outline: 2
prev: false
next: false
editLink: false
---

# 标准输入输出（stdio）

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/transports/stdio.mdx)

> stdio
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

使用 stdio 传输时，客户端把 MCP 服务器作为子进程启动，双方通过子进程的标准流通信。

<details class="mcp-en"><summary>英文对照</summary><p>In the stdio transport, the client launches the MCP server as a subprocess. The two ends communicate over the subprocess's standard streams:</p></details>

- 服务器从 `stdin` 读取 JSON-RPC 消息，向 `stdout` 写入 JSON-RPC 消息。

<details class="mcp-en"><summary>英文对照</summary><p>- The server reads JSON-RPC messages from &#96;stdin&#96; and writes JSON-RPC messages to &#96;stdout&#96;.</p></details>

- 每条消息只能是一条 JSON-RPC 请求、通知或响应。

<details class="mcp-en"><summary>英文对照</summary><p>- Each message is a single JSON-RPC request, notification, or response.</p></details>

- 消息之间以换行符分隔，消息内部不得包含换行符。

<details class="mcp-en"><summary>英文对照</summary><p>- Messages are delimited by newlines, and MUST NOT contain embedded newlines.</p></details>

- 服务器可以把 UTF-8 字符串写入 `stderr`，用于记录信息、调试消息和错误等各类日志。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MAY write UTF-8 strings to &#96;stderr&#96; for any logging purposes including informational, debug, and error messages.</p></details>

- 客户端可以捕获、转发或忽略服务器的 `stderr` 输出，不应仅凭 `stderr` 有输出就认定发生了错误。

<details class="mcp-en"><summary>英文对照</summary><p>- The client MAY capture, forward, or ignore the server's &#96;stderr&#96; output and SHOULD NOT assume &#96;stderr&#96; output indicates error conditions.</p></details>

- 服务器不得向自己的 `stdout` 写入有效 MCP 消息以外的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>- The server MUST NOT write anything to its &#96;stdout&#96; that is not a valid MCP message.</p></details>

- 客户端不得向服务器的 `stdin` 写入有效 MCP 消息以外的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>- The client MUST NOT write anything to the server's &#96;stdin&#96; that is not a valid MCP message.</p></details>

标准流是默认通道。除了进程生命周期管理，这套传输规则不依赖标准流。在线路上，每行一条 JSON-RPC 消息，换行分隔，底层为可靠的双向字节流。同一格式也适用于 Unix 域套接字、TCP 连接等类似通道。基于这类流的自定义传输应该复用本页的消息分帧方式与处理规则，只需为启动子进程、处理 `stderr`、关闭流以停机和重启进程等操作提供对应机制。

[传输层概览](/mcp/zh/specification/2026-07-28/basic/transports/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Standard streams are the canonical channel, but nothing in this binding depends on them except the process lifecycle. The wire format (one newline-delimited JSON-RPC message per line over a reliable bidirectional byte stream) works unchanged over Unix domain sockets, TCP connections, or any similar channel. Custom transports built on such streams SHOULD reuse this framing and the message rules on this page; only the subprocess-specific aspects (launch, &#96;stderr&#96;, shutdown by closing the stream, process restart) need channel-specific equivalents.</p></details>

## 发送消息

客户端向服务器的 `stdin` 写入 JSON-RPC 请求和通知，每行一条。客户端不得写入 JSON-RPC 响应。

<details class="mcp-en"><summary>英文对照</summary><p>The client sends messages by writing JSON-RPC _requests_ and _notifications_ to the server's &#96;stdin&#96;, one message per line. The client MUST NOT write JSON-RPC _responses_.</p></details>

## 接收消息

客户端从 `stdout` 逐行读取服务器消息。所有消息共用这条通道，每个请求没有单独的流。

<details class="mcp-en"><summary>英文对照</summary><p>The client reads server messages from &#96;stdout&#96;, one message per line. All messages share this single channel; there are no per-request streams.</p></details>

服务器可以写入三类消息。

<details class="mcp-en"><summary>英文对照</summary><p>The server writes three kinds of messages:</p></details>

1. 对客户端请求的响应，通过 JSON-RPC 的 `id` 关联到相应请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. _Responses_ to client requests, correlated by JSON-RPC &#96;id&#96;.</p></details>

2. 与正在处理的请求有关的通知，例如 `notifications/progress` 和 `notifications/message`。

<details class="mcp-en"><summary>英文对照</summary><p>2. _Notifications_ that relate to an in-flight request, such as &#96;notifications/progress&#96; and &#96;notifications/message&#96;.</p></details>

3. 与活动的 `subscriptions/listen` 请求有关的通知。客户端必须使用 `_meta` 中的 `io.modelcontextprotocol/subscriptionId` 字段来关联通知，详见 `SubscriptionsListenRequest`。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions) · [数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>3. _Notifications_ delivered for an active &#96;subscriptions/listen&#96; request. Clients MUST correlate these using the &#96;io.modelcontextprotocol/subscriptionId&#96; field in &#96;_meta&#96;; see &#96;SubscriptionsListenRequest&#96;.</p></details>

服务器不得向 `stdout` 写入 JSON-RPC 请求。服务器需要与客户端交互时，通过 `InputRequiredResult` 响应传达需求，详见「多轮往返请求」。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>The server MUST NOT write JSON-RPC _requests_ to &#96;stdout&#96;. Server-to-client interactions are carried in &#96;InputRequiredResult&#96; replies; see Multi Round-Trip Requests.</p></details>

## 请求元数据

stdio 传输把所有请求元数据放在 JSON-RPC 消息体内。协议版本、当前请求的能力声明和可选的客户端身份信息放入 `_meta.io.modelcontextprotocol/*`。方法名和参数仍在 JSON-RPC 规定的位置。此处没有单独的请求头。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>All request metadata for the stdio transport is carried inline in the JSON-RPC message body. The protocol version, per-request capabilities, and optional client identity live in &#96;_meta.io.modelcontextprotocol/*&#96;; the method name and arguments live where JSON-RPC puts them. There is no header layer.</p></details>

## 取消请求

要取消正在处理的请求，客户端必须发送 `notifications/cancelled` 通知，指明原请求的 ID。stdio 共用一个双向通道，无法单独关闭某个请求的流。服务器应该尽快停止处理被取消的请求，并且不得再为该请求发送任何消息。完整规则见「取消请求」。

[取消请求](/mcp/zh/specification/2026-07-28/basic/patterns/cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>To cancel an in-flight request, the client MUST send a &#96;notifications/cancelled&#96; notification referencing the request's ID. Because stdio is a single shared bidirectional channel, there is no per-request stream to close. Servers SHOULD stop work on a cancelled request as soon as practical and MUST NOT send any further messages for it. See Cancellation for the full rules.</p></details>

## 关闭

客户端应该按以下步骤发起关闭。

<details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD initiate shutdown by:</p></details>

1. 关闭通往子进程（服务器）的输入流。

<details class="mcp-en"><summary>英文对照</summary><p>1. Closing the input stream to the child process (the server).</p></details>

2. 等待服务器退出。

<details class="mcp-en"><summary>英文对照</summary><p>2. Waiting for the server to exit.</p></details>

3. 若服务器未在合理时间内退出，使用相应操作系统提供的机制强制终止进程。

<details class="mcp-en"><summary>英文对照</summary><p>3. If the server does not exit within a reasonable time, forcibly terminating the process using the mechanism appropriate for the operating system.</p></details>

在 POSIX 系统上，通常先发送 `SIGTERM`，必要时再发送 `SIGKILL`。Windows 不支持 POSIX 信号，客户端可以使用 `TerminateProcess` 或作业对象（Job Objects）。

[SIGTERM](https://pubs.opengroup.org/onlinepubs/9699919799/basedefs/signal.h.html) · [TerminateProcess](https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-terminateprocess) · [Job Objects](https://learn.microsoft.com/windows/win32/procthread/job-objects)

<details class="mcp-en"><summary>英文对照</summary><p>On POSIX systems, forced termination typically escalates from &#96;SIGTERM&#96; to &#96;SIGKILL&#96;. On Windows, where POSIX signals are not available, clients can use &#96;TerminateProcess&#96; or Job Objects.</p></details>

标准输入关闭或读取时遇到文件结束标志（EOF），服务器应该立即退出。这是正常关闭的主要信号，也是唯一可跨平台使用的信号。遵循这一约定能减少强制终止的需要。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD exit promptly when their standard input is closed or reads return end-of-file. This is the primary graceful-shutdown signal and the only portable one, so honoring it reduces the need for forced termination.</p></details>

服务器也可以主动关闭通往客户端的输出流，然后退出。

<details class="mcp-en"><summary>英文对照</summary><p>The server MAY initiate shutdown by closing its output stream to the client and exiting.</p></details>

## 意外终止

若服务器进程意外退出，客户端应该重启它。由于协议无状态，正在处理的请求会丢失，客户端可以向新进程重试。重启后还需要重新建立此前活动的 `subscriptions/listen` 流。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>If the server process exits unexpectedly, the client SHOULD restart it. Because the protocol is stateless, any in-flight requests are simply lost and the client can retry them against the fresh process. Active &#96;subscriptions/listen&#96; streams must also be re-established after restart.</p></details>

## 向后兼容

如果客户端同时支持逐请求携带元数据的新版协议和要求 `initialize` 握手的旧版协议，应该先用 `server/discover` 探测，再发送其他请求。探测时应在 `_meta` 中指定首选的新版协议。结果分为三种。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>A client that supports both modern (per-request-metadata) MCP versions and a legacy version that requires an &#96;initialize&#96; handshake SHOULD probe with &#96;server/discover&#96; before sending any other request, setting its preferred modern version in &#96;_meta&#96;. The probe has three possible outcomes:</p></details>

- 服务器返回 `DiscoverResult`，表明它支持新版协议。从 `supportedVersions` 中选出双方都支持的版本并继续。

<details class="mcp-en"><summary>英文对照</summary><p>- The server returns a &#96;DiscoverResult&#96;: the server is modern. Select a mutually supported version from &#96;supportedVersions&#96; and continue.</p></details>

- 服务器返回可识别的新版 JSON-RPC 错误，例如 `UnsupportedProtocolVersionError`，说明它支持新版机制，但不支持此次指定的版本。改用其 `supported` 列表中的某个版本。不要回退到 `initialize`。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>- The server returns a recognized modern JSON-RPC error such as &#96;UnsupportedProtocolVersionError&#96;: the server is modern but does not support the requested version. Use one of the versions in its advertised &#96;supported&#96; list. Do not fall back to &#96;initialize&#96;.</p></details>

- 服务器返回其他错误，或在合理的超时时间内没有响应。按旧版服务器处理，回退到 `initialize` 握手。

<details class="mcp-en"><summary>英文对照</summary><p>- The server returns any other error, or does not respond within a reasonable timeout: the server is legacy. Fall back to the &#96;initialize&#96; handshake.</p></details>

不得把回退条件限定为某个特定的错误码。旧版服务器在 `initialize` 之前收到未知请求时，可能返回由具体实现决定的错误（常见的有 `-32601` 和 `-32602`），也可能不响应。

<details class="mcp-en"><summary>英文对照</summary><p>The fallback MUST NOT be keyed to one specific error code: legacy servers respond to unknown pre-&#96;initialize&#96; requests with implementation-defined errors (commonly &#96;-32601&#96; or &#96;-32602&#96;) or not at all.</p></details>

只支持新版的客户端无需探测，但仍建议探测。部分旧服务器不会检查请求是否晚于 `initialize`，因此可能按旧版语义执行新旧版同名的方法（如 `tools/call`）。预先探测能让客户端在这种情况下明确报错。

<details class="mcp-en"><summary>英文对照</summary><p>A client that only supports modern versions does not need to probe, but probing is still RECOMMENDED: some legacy servers do not validate that a request arrives after &#96;initialize&#96; and would process an era-ambiguous method (such as &#96;tools/call&#96;) under legacy semantics. Probing yields a deterministic failure instead.</p></details>

新旧协议的划分方式和面向实现者的兼容性矩阵，参见「版本管理」的「向后兼容」一节。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>See Versioning: Backward Compatibility for the era model and a compatibility matrix for implementors.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
