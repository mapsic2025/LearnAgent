---
title: "进度通知"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 进度通知

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/utilities/progress.mdx)

> Progress
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )支持通过通知信息对长期运行的操作进行可选进度跟踪。 任何一方均可发送进度通知，以提供运行状态的最新情况。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports optional progress tracking for long-running operations through notification messages. Either side can send progress notifications to provide updates about operation status.</p></details>

## 进展流量

当一方想要\_接收\_进程更新请求时，在请求元数据中包含一个 `progressToken` .

<details class="mcp-en"><summary>英文对照</summary><p>When a party wants to _receive_ progress updates for a request, it includes a &#96;progressToken&#96; in the request metadata.</p></details>

- 进步符 必须 是字符串或整数值

<details class="mcp-en"><summary>英文对照</summary><p>- Progress tokens MUST be a string or integer value</p></details>

- 进步符可以由发送者使用任何手段选择，但 必须 在所有活动请求中都是独一无二的。

<details class="mcp-en"><summary>英文对照</summary><p>- Progress tokens can be chosen by the sender using any means, but MUST be unique across all active requests.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "some_method",&#10;  "params": {&#10;    "_meta": {&#10;      "progressToken": "abc123"&#10;    }&#10;  }&#10;}</code></pre>

接收器 可以 然后发送进度通知，内容包括：

<details class="mcp-en"><summary>英文对照</summary><p>The receiver MAY then send progress notifications containing:</p></details>

- 原始进度标志

<details class="mcp-en"><summary>英文对照</summary><p>- The original progress token</p></details>

-目前的进展价值

<details class="mcp-en"><summary>英文对照</summary><p>- The current progress value so far</p></details>

- 选择性“总”值

<details class="mcp-en"><summary>英文对照</summary><p>- An optional "total" value</p></details>

- 一种可选的“消息”值

<details class="mcp-en"><summary>英文对照</summary><p>- An optional "message" value</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/progress",&#10;  "params": {&#10;    "progressToken": "abc123",&#10;    "progress": 50,&#10;    "total": 100,&#10;    "message": "Reticulating splines..."&#10;  }&#10;}</code></pre>

- `progress` 值 必须 随每次通知而增加，即使总数不明。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;progress&#96; value MUST increase with each notification, even if the total is unknown.</p></details>

- `progress` 和 `total` 值 可以 是浮点。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;progress&#96; and the &#96;total&#96; values MAY be floating point.</p></details>

- `message` 字段 应该 提供相关的人类可读进展信息。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;message&#96; field SHOULD provide relevant human readable progress information.</p></details>

## 行为要求

1. 进度通知 必须 仅提及：

<details class="mcp-en"><summary>英文对照</summary><p>1. Progress notifications MUST only reference tokens that:</p></details>

- 主动请求中提供

<details class="mcp-en"><summary>英文对照</summary><p>- Were provided in an active request</p></details>

- 与在建行动有关

<details class="mcp-en"><summary>英文对照</summary><p>- Are associated with an in-progress operation</p></details>

2. 进度请求接收者 可以 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Receivers of progress requests MAY:</p></details>

- 选择不发送任何进度通知

<details class="mcp-en"><summary>英文对照</summary><p>- Choose not to send any progress notifications</p></details>

- 以他们认为适当的频率发出通知

<details class="mcp-en"><summary>英文对照</summary><p>- Send notifications at whatever frequency they deem appropriate</p></details>

-如果未知，关闭总值

<details class="mcp-en"><summary>英文对照</summary><p>- Omit the total value if unknown</p></details>

3. 对于任务解除的请求，原请求 必须 中提供的 `progressToken` 在任务整个生命周期内，即使在 `CreateTaskResult` 被退回之后，仍然继续用于进度通知。 进度标志仍然有效，与任务相关，直到任务达到终端状态。

<details class="mcp-en"><summary>英文对照</summary><p>3. For task-augmented requests, the &#96;progressToken&#96; provided in the original request MUST continue to be used for progress notifications throughout the task's lifetime, even after the &#96;CreateTaskResult&#96; has been returned. The progress token remains valid and associated with the task until the task reaches a terminal status.</p></details>

- 任务进度通知 必须 使用最初任务请求中提供的相同 `progressToken`

<details class="mcp-en"><summary>英文对照</summary><p>- Progress notifications for tasks MUST use the same &#96;progressToken&#96; that was provided in the initial task-augmented request</p></details>

- 任务进度通知 必须 在任务达到终端状态后停止( `completed` 、 `failed` 或 `cancelled` )

<details class="mcp-en"><summary>英文对照</summary><p>- Progress notifications for tasks MUST stop after the task reaches a terminal status (&#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;)</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Sender&#10;    participant Receiver&#10;&#10;    Note over Sender,Receiver: Request with progress token&#10;    Sender-&gt;&gt;Receiver: Method request with progressToken&#10;&#10;    Note over Sender,Receiver: Progress updates&#10;    Receiver--&gt;&gt;Sender: Progress notification (0.2/1.0)&#10;    Receiver--&gt;&gt;Sender: Progress notification (0.6/1.0)&#10;    Receiver--&gt;&gt;Sender: Progress notification (1.0/1.0)&#10;&#10;    Note over Sender,Receiver: Operation complete&#10;    Receiver-&gt;&gt;Sender: Method response</code></pre>

## 实现说明

- 发送者和接收者 应该 跟踪活动进度符

<details class="mcp-en"><summary>英文对照</summary><p>- Senders and receivers SHOULD track active progress tokens</p></details>

- 双方 应该 执行限制速率，以防止洪灾

<details class="mcp-en"><summary>英文对照</summary><p>- Both parties SHOULD implement rate limiting to prevent flooding</p></details>

- 进度通知 必须 完成后停止

<details class="mcp-en"><summary>英文对照</summary><p>- Progress notifications MUST stop after completion</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
