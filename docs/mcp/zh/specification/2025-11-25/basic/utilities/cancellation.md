---
title: "取消请求"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 取消请求

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/utilities/cancellation.mdx)

> Cancellation
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )支持通过通知信息可选择地取消在建工程中的请求。 任何一方均可发出取消通知，以表明先前提出的一项请求应予终止。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports optional cancellation of in-progress requests through notification messages. Either side can send a cancellation notification to indicate that a previously-issued request should be terminated.</p></details>

## 取消流量

当缔约方希望取消一项在建工程请求时，它会发出一份 `notifications/cancelled` 通知，其中包含：

<details class="mcp-en"><summary>英文对照</summary><p>When a party wants to cancel an in-progress request, it sends a &#96;notifications/cancelled&#96; notification containing:</p></details>

- 取消申请的识别

<details class="mcp-en"><summary>英文对照</summary><p>- The ID of the request to cancel</p></details>

-可被记录或显示的可选理由字符串

<details class="mcp-en"><summary>英文对照</summary><p>- An optional reason string that can be logged or displayed</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/cancelled",&#10;  "params": {&#10;    "requestId": "123",&#10;    "reason": "User requested cancellation"&#10;  }&#10;}</code></pre>

## 行为要求

1. 取消通知 必须 仅要求参考：

<details class="mcp-en"><summary>英文对照</summary><p>1. Cancellation notifications MUST only reference requests that:</p></details>

-以前是朝同一方向发布的

<details class="mcp-en"><summary>英文对照</summary><p>- Were previously issued in the same direction</p></details>

- 据信还在进行中

<details class="mcp-en"><summary>英文对照</summary><p>- Are believed to still be in-progress</p></details>

1. `initialize` 请求 不得 被客户取消

<details class="mcp-en"><summary>英文对照</summary><p>1. The &#96;initialize&#96; request MUST NOT be cancelled by clients</p></details>

1. 对于任务强化的请求，使用 `tasks/cancel` 请求 必须 ，而不是 `notifications/cancelled` 通知。 任务有自己的专用取消机制，可以返回最终任务状态。

<details class="mcp-en"><summary>英文对照</summary><p>1. For task-augmented requests, the &#96;tasks/cancel&#96; request MUST be used instead of the &#96;notifications/cancelled&#96; notification. Tasks have their own dedicated cancellation mechanism that returns the final task state.</p></details>

1. 取消通知的接收者 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers of cancellation notifications SHOULD:</p></details>

- 停止处理已取消的请求

<details class="mcp-en"><summary>英文对照</summary><p>- Stop processing the cancelled request</p></details>

- 自由相关资源

<details class="mcp-en"><summary>英文对照</summary><p>- Free associated resources</p></details>

-不对已取消的请求发送回复

<details class="mcp-en"><summary>英文对照</summary><p>- Not send a response for the cancelled request</p></details>

1. 可以 在下列情况下忽略取消通知：

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY ignore cancellation notifications if:</p></details>

- 引用请求未知

<details class="mcp-en"><summary>英文对照</summary><p>- The referenced request is unknown</p></details>

- 处理工作已经完成

<details class="mcp-en"><summary>英文对照</summary><p>- Processing has already completed</p></details>

- 请求不能取消

<details class="mcp-en"><summary>英文对照</summary><p>- The request cannot be cancelled</p></details>

1. 取消通知的发送方 应该 忽略了对随后抵达的请求的任何回应

<details class="mcp-en"><summary>英文对照</summary><p>1. The sender of the cancellation notification SHOULD ignore any response to the request that arrives afterward</p></details>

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
