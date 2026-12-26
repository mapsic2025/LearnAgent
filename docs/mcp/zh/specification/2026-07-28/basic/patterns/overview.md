---
title: "交互模式概览"
outline: 2
prev: false
next: false
editLink: false
---

# 交互模式概览

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/patterns/index.mdx)

> Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本页面定义了核心协议的信息模式：客户端和服务器如何将 JSON-RPC 请求，回复，通知写入交互。 每一种传输都带有所有这些模式;传输方式仅与信息如何设定和发送方式不同。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview) · [传输层概览](/mcp/zh/specification/2026-07-28/basic/transports/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This page defines the message patterns of the core protocol: the ways a client and server compose JSON-RPC requests, responses, and notifications into interactions. Every transport carries all of these patterns; transports differ only in how messages are framed and delivered.</p></details>

每一个交互都从客户端开始：

<details class="mcp-en"><summary>英文对照</summary><p>Every interaction begins with the client:</p></details>

-客户端发送 JSON-RPC \_请求\_和\_通知\_.

<details class="mcp-en"><summary>英文对照</summary><p>- The client sends JSON-RPC _requests_ and _notifications_.</p></details>

- 服务器以 JSON-RPC \_应答\_(结果或错误)回答每个请求，可选择在前方以\_通知\_范围针对该请求。

<details class="mcp-en"><summary>英文对照</summary><p>- The server answers each request with a JSON-RPC _response_ (a result or error), optionally preceded by _notifications_ scoped to that request.</p></details>

服务器 不得 启动 JSON-RPC 请求，客户端不发送 JSON-RPC 回复。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT initiate JSON-RPC requests, and clients do not send JSON-RPC responses.</p></details>

## 请求和答复

客户端发送请求;服务器以结果或错误来回答。 在请求正在飞行期间，服务器 可以 向它发送了范围设定的通知，如 `notifications/progress` 和 `notifications/message` .

[进度通知](/mcp/zh/specification/2026-07-28/basic/patterns/progress) · [日志](/mcp/zh/specification/2026-07-28/server/utilities/logging)

<details class="mcp-en"><summary>英文对照</summary><p>The client sends a request; the server answers it with a result or an error. While the request is in flight, the server MAY send notifications scoped to it, such as &#96;notifications/progress&#96; and &#96;notifications/message&#96;.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: request&#10;    Server--&gt;&gt;Client: notifications/progress (optional)&#10;    Server--&gt;&gt;Client: response</code></pre>

## 多轮往返请求

当服务器需要客户端输入(样本，引出，或根)以完成请求时，它会用一个 `InputRequiredResult` 回答，客户端会用匹配 `inputResponses` 来重试请求。 见多圆通三昧求。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>When a server needs client input (sampling, elicitation, or roots) to complete a request, it answers with an &#96;InputRequiredResult&#96; and the client retries the request with the matching &#96;inputResponses&#96;. See Multi Round-Trip Requests.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: request (id: 1)&#10;    Server--&gt;&gt;Client: InputRequiredResult (inputRequests)&#10;    Client-&gt;&gt;Server: request (id: 2, original params + inputResponses)&#10;    Server--&gt;&gt;Client: response</code></pre>

## 订阅和通知

要收到更改通知(列表更改，资源更新)，客户端会发送一个 `subscriptions/listen` 请求;该回复是请求通知类型的长寿命流。 流态被限定为请求：如果基础通道丢失，客户端会重新发布请求。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>To receive change notifications (list changes, resource updates), the client sends a &#96;subscriptions/listen&#96; request; the reply is a long-lived stream of the requested notification types. Stream state is scoped to the request: if the underlying channel is lost, the client re-issues the request.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: subscriptions/listen&#10;    Server--&gt;&gt;Client: notifications/subscriptions/acknowledged&#10;    note over Client,Server: Stream stays open&#10;    Server--&gt;&gt;Client: notifications/* (tagged with subscriptionId)</code></pre>

## 添加图案

所有核心协议特征都是从这些模式中构建出来的。 添加图案的协议修订在本页面中定义了它。 传输方式带有新的模式，没有变化，因为模式完全用请求、答复和通知来表达。

<details class="mcp-en"><summary>英文对照</summary><p>All core protocol features are built from these patterns. A protocol revision that adds a pattern defines it on this page. Transports carry new patterns without changes, because patterns are expressed entirely in terms of requests, responses, and notifications.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
