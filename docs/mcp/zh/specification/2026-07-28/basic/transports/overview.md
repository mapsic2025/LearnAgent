---
title: "传输层概览"
outline: 2
prev: false
next: false
editLink: false
---

# 传输层概览

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/transports/index.mdx)

> Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本页定义了传输必须提供什么来携带 MCP 信息，标准传输约束，以及定义新信息的要求。

<details class="mcp-en"><summary>英文对照</summary><p>This page defines what a transport must provide to carry MCP messages, the standard transport bindings, and the requirements for defining new ones.</p></details>

协议语义在每次传输中都是相同的。 传输是一种约束：它定义了信息如何设置和发送，如何携带请求元数据，以及如何发出取消和终止信号。 它没有定义消息的含义：消息模式是核心协议的一部分，在每个约束上都是相同的。 绑定页指定标准传输方式：

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Protocol semantics are identical on every transport. A transport is a binding: it defines how messages are framed and delivered, how request metadata is carried, and how cancellation and termination are signaled. It does not define what the messages mean: the message patterns are part of the core protocol and are the same on every binding. The binding pages specify the standard transports:</p></details>

1. stdio :在客户端启动的子进程的标准流上新建线性限定消息。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>1. stdio: newline-delimited messages over the standard streams of a client-launched subprocess.</p></details>

2. Streamable HTTP :每个消息都是HTTP POST到一个单 MCP 的终点;答复作为JSON对象或请求范围SSE流到达。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>2. Streamable HTTP: each message is an HTTP POST to a single MCP endpoint; replies arrive as a JSON object or a request-scoped SSE stream.</p></details>

客户端和服务器也可以实施自定义传输。

[custom transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/index#custom-transports)

<details class="mcp-en"><summary>英文对照</summary><p>It is also possible for clients and servers to implement custom transports.</p></details>

## 消息

MCP 使用 JSON-RPC 编码消息。 JSON-RPC 消息 必须 被UTF-8编码。

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses JSON-RPC to encode messages. JSON-RPC messages MUST be UTF-8 encoded.</p></details>

绑定 必须 向服务器发送客户端同意\_请求\_和\_通知\_，向客户端发送服务器同意\_答复\_和\_通知\_. 不存在其他消息方向：按照消息模式，服务器不启动 JSON-RPC 请求，客户端不发送 JSON-RPC 回复。

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>A binding MUST deliver client-sent _requests_ and _notifications_ to the server, and server-sent _responses_ and _notifications_ to the client. No other message direction exists: per the message patterns, servers do not initiate JSON-RPC requests and clients do not send JSON-RPC responses.</p></details>

## 请求元数据

所有协议元数据在消息体中行驶：每个请求都带有协议版本和客户端在 `_meta.io.modelcontextprotocol/*` 字段的能力。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>All protocol metadata travels in the message body: every request carries its protocol version and client capabilities in &#96;_meta.io.modelcontextprotocol/*&#96; fields.</p></details>

a binding 可以 附加将选定的体字段映射为信封元数据。 Streamable HTTP 传输将它们映射到HTTP头部，这样中介可以不分析身体而进行路径和检查请求。 实体仍然是真理的来源; 包含元数据来定义如何拒绝不匹配的绑定。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>A binding MAY additionally mirror selected body fields into envelope metadata. The Streamable HTTP transport mirrors them into HTTP headers so that intermediaries can route and inspect requests without parsing the body. The body remains the source of truth; bindings that mirror metadata define how mismatches are rejected.</p></details>

## 取消请求

每个绑定定义了客户端如何放弃飞行中请求：在 stdio 上，客户端发送 `notifications/cancelled` 个通知;在 Streamable HTTP 上，关闭请求的响应流。 协议级别规则在任何地方都是一样的;参见Cancellation.

[取消请求](/mcp/zh/specification/2026-07-28/basic/patterns/cancellation)

<details class="mcp-en"><summary>英文对照</summary><p>Each binding defines how a client abandons an in-flight request: on stdio the client sends a &#96;notifications/cancelled&#96; notification; on Streamable HTTP it closes the request's response stream. The protocol-level rules are the same everywhere; see Cancellation.</p></details>

## 自定义传输

客户端和服务器 可以 实施额外的定制传输机制，以适应其具体需求。 协议是可忽略的传输，可以在任何支持双向消息交换的通信通道上执行。

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers MAY implement additional custom transport mechanisms to suit their specific needs. The protocol is transport-agnostic and can be implemented over any communication channel that supports bidirectional message exchange.</p></details>

选择支持自定义传输的实现者 必须 保留了 JSON-RPC 消息格式，消息模式，以及每请求元数据模型。 自定义传输 应该 记录他们的连接建立，消息框架，以及取消模式，以协助互操作性。

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Implementers who choose to support custom transports MUST preserve the JSON-RPC message format, the message patterns, and the per-request metadata model. Custom transports SHOULD document their connection establishment, message framing, and cancellation patterns to aid interoperability.</p></details>

自定义传输在可靠的双向字节流上运行(例如Unix域套接字或TCP) 应该 重新使用 stdio 框架而不是定义新的： stdio 绑定只是通过一个字节流来限制换行符 JSON-RPC ，只有它的流程-生命周期规则是标准流所特有的。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>Custom transports that run over a reliable bidirectional byte stream (e.g., Unix domain sockets or TCP) SHOULD reuse the stdio framing rather than defining a new one: the stdio binding is just newline-delimited JSON-RPC over a byte stream, and only its process-lifecycle rules are specific to standard streams.</p></details>

## 向后兼容

早期的协议修改建立了一个连接范围会话，并有一个 `initialize` 握手，允许服务器启动 JSON-RPC 请求。 与这些修改操作的客户端和服务器检测对应方的时代，并按版本：向后兼容性(英语：Vorageing: backward Compatibility)所述回落，其中包括一个执行者的兼容矩阵。 每个装订页都描述了其传输专用的检测力学。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>Earlier protocol revisions established a connection-scoped session with an &#96;initialize&#96; handshake and allowed servers to initiate JSON-RPC requests. Clients and servers that interoperate with those revisions detect the counterpart's era and fall back as described in Versioning: Backward Compatibility, which includes a compatibility matrix for implementors. Each binding page describes its transport-specific detection mechanics.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
