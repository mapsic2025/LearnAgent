---
title: "任务扩展"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 任务扩展

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/tasks/overview.mdx)

> Tasks
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

长期运行同步任务执行 MCP 操作

<details class="mcp-en"><summary>英文对照</summary><p>Asynchronous task execution for long-running MCP operations</p></details>

ext-tasks仓库包含 MCP 任务的全部规范和文件。

[ext-tasks repository](https://github.com/modelcontextprotocol/ext-tasks)

<details class="mcp-en"><summary>英文对照</summary><p>The ext-tasks repository contains the full specification and documentation for MCP Tasks.</p></details>

#### modelcontextprotocol/ext-tasks

[modelcontextprotocol/ext-tasks](https://github.com/modelcontextprotocol/ext-tasks)

MCP 任务的全部规范和文件。

<details class="mcp-en"><summary>英文对照</summary><p>Full specification and documentation for MCP Tasks.</p></details>

不是每个工具都马上返回。 一些操作——CI管道，批量处理，人批准——需要数秒，几分钟，或更长的时间。 MCP 任务让服务器返回一个持久的手柄而不是屏蔽，因此客户端可以进行进度投票，在需要时提供输入，并在重新连接后检索最终结果。

<details class="mcp-en"><summary>英文对照</summary><p>Not every tool call returns instantly. Some operations — CI pipelines, batch processing, human approvals — take seconds, minutes, or longer. MCP Tasks let servers return a durable handle instead of blocking, so clients can poll for progress, provide input when needed, and retrieve the final result after reconnecting.</p></details>

## 为什么不挡住?

你可以保持连接直到工作结束 任务解决无法阻塞的问题：

<details class="mcp-en"><summary>英文对照</summary><p>You could hold the connection open until the work finishes. Tasks solve problems that blocking cannot:</p></details>

-没有长寿的连接。 封锁连接连接在行动期间。 许多客户和传输中介都规定了超时，使得这一规定在几秒钟后不切实际。

<details class="mcp-en"><summary>英文对照</summary><p>- No long-lived connections. Blocking ties up a connection for the duration of the operation. Many clients and transport intermediaries impose timeouts that make this impractical beyond a few seconds.</p></details>

- 崩溃的适应力。 任务ID是持久的手柄。 如果客户端断开或重启，可以使用同一ID恢复投票。

<details class="mcp-en"><summary>英文对照</summary><p>- Crash resilience. A task ID is a durable handle. If the client disconnects or restarts, it can resume polling with the same ID.</p></details>

- 进步的能见度。 任务携带状态元数据( `working` , `input_required` , `completed` , `failed` , `cancelled` )和可选状态信息，使客户端能见度进入进步。

<details class="mcp-en"><summary>英文对照</summary><p>- Progress visibility. Tasks carry status metadata (&#96;working&#96;, &#96;input_required&#96;, &#96;completed&#96;, &#96;failed&#96;, &#96;cancelled&#96;) and optional status messages, giving clients visibility into progress.</p></details>

- 中空互动。 当任务需要输入(例如，一个引申来获取用户确认)时，它会移动到 `input_required` ，并浮出请求。 客户端通过 `tasks/update` 进行响应——不需要第二次连接或主动服务器对客户端消息。

<details class="mcp-en"><summary>英文对照</summary><p>- Mid-flight interaction. When a task needs input (e.g., an elicitation for user confirmation), it moves to &#96;input_required&#96; and surfaces the request. The client responds via &#96;tasks/update&#96; — no second connection or unsolicited server-to-client messages required.</p></details>

- 服务器指导。 服务器决定每个请求是否创建任务。 客户通过扩展能力选择一次，处理到哪个形状的结果。 没有每只工具的热身或每要求的参数。

<details class="mcp-en"><summary>英文对照</summary><p>- Server-directed. The server decides per-request whether to create a task. Clients opt in once via the extension capability and handle whichever result shape arrives. No per-tool warmup or per-request flag.</p></details>

## 任务如何运作

任务扩展标准请求流量。 当服务器决定一个请求会长期运行时，它会返回一个任务处理而不是最终结果。 客户投票结果

<details class="mcp-en"><summary>英文对照</summary><p>Tasks extend the standard request flow. When a server decides a request will be long-running, it returns a task handle instead of the final result. The client polls for completion.</p></details>

1. 能力谈判。 客户端在每请求能力中包含 `io.modelcontextprotocol/tasks` . 服务器在自身能力上广告相同的扩展 `server/discover` .

<details class="mcp-en"><summary>英文对照</summary><p>1. Capability negotiation. The client includes &#96;io.modelcontextprotocol/tasks&#96; in its per-request capabilities. The server advertises the same extension in its own &#96;server/discover&#96; capabilities.</p></details>

2. 任务创建。 服务器响应支持的请求，返回一个 `CreateTaskResult` (由 `resultType: "task"` 识别)，包含一个 `taskId` ，初始状态，TTL，并推荐投票间隔。 任务在发送回复前是持久设定的。

<details class="mcp-en"><summary>英文对照</summary><p>2. Task creation. In response to a supported request, the server returns a &#96;CreateTaskResult&#96; (identified by &#96;resultType: "task"&#96;) containing a &#96;taskId&#96;, initial status, TTL, and suggested polling interval. The task is durably created before the response is sent.</p></details>

3. Polling. 客户端用 `taskId` 调用 `tasks/get` . 反应带有当前状态，对于终端状态，则包含最终结果或错误。

<details class="mcp-en"><summary>英文对照</summary><p>3. Polling. The client calls &#96;tasks/get&#96; with the &#96;taskId&#96;. The response carries the current status and, for terminal states, the final result or error.</p></details>

4. 中空输入。 如果任务移动到 `input_required` , `tasks/get` 响应包括一个带有引线或其他服务器请求的 `inputRequests` 映射。 客户端通过 `tasks/update` 实现这些。

<details class="mcp-en"><summary>英文对照</summary><p>4. Mid-flight input. If the task moves to &#96;input_required&#96;, the &#96;tasks/get&#96; response includes an &#96;inputRequests&#96; map with elicitations or other server requests. The client fulfills these via &#96;tasks/update&#96;.</p></details>

5. Completion. 当状态达到 `completed` 时， `result` 字段包含的是原请求会同步返回的内容。 如果状态为 `failed` ，则 `error` 字段包含 JSON-RPC 错误。

<details class="mcp-en"><summary>英文对照</summary><p>5. Completion. When the status reaches &#96;completed&#96;, the &#96;result&#96; field contains what the original request would have returned synchronously. If the status is &#96;failed&#96;, the &#96;error&#96; field contains the JSON-RPC error.</p></details>

6. Cancellation. 客户端可以随时发送 `tasks/cancel` . 取消是合作性的——服务器承认意图，但并不有义务停止工作。

<details class="mcp-en"><summary>英文对照</summary><p>6. Cancellation. The client can send &#96;tasks/cancel&#96; at any time. Cancellation is cooperative — the server acknowledges the intent but is not obligated to stop the work.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: tools/call (with tasks capability)&#10;    Server--&gt;&gt;Client: CreateTaskResult (taskId, status: working)&#10;&#10;    loop Poll until terminal&#10;        Client-&gt;&gt;Server: tasks/get (taskId)&#10;        Server--&gt;&gt;Client: Task (status: working)&#10;    end&#10;&#10;    Note over Client,Server: Server needs user input&#10;    Client-&gt;&gt;Server: tasks/get (taskId)&#10;    Server--&gt;&gt;Client: Task (status: input_required, inputRequests)&#10;    Client-&gt;&gt;Server: tasks/update (taskId, inputResponses)&#10;    Server--&gt;&gt;Client: ack&#10;&#10;    loop Poll until terminal&#10;        Client-&gt;&gt;Server: tasks/get (taskId)&#10;        Server--&gt;&gt;Client: Task (status: working)&#10;    end&#10;&#10;    Client-&gt;&gt;Server: tasks/get (taskId)&#10;    Server--&gt;&gt;Client: Task (status: completed, result)</code></pre>

## 何时使用任务

当您使用时，任务是合适的：

<details class="mcp-en"><summary>英文对照</summary><p>Tasks are a good fit when your use case involves:</p></details>

长跑运营。 CI 管道，批量数据处理，或模型化培训工作，需要几分钟或几个小时。

<details class="mcp-en"><summary>英文对照</summary><p>Long-running operations. CI pipelines, batch data processing, or model training jobs that take minutes or hours.</p></details>

人气动漫工作流程。 批准闸门，审查步骤，或任何暂停以待用户确认的操作。 任务移动到 `input_required` ，客户端会提出请求。

<details class="mcp-en"><summary>英文对照</summary><p>Human-in-the-loop workflows. Approval gates, review steps, or any operation that pauses for user confirmation. The task moves to &#96;input_required&#96; and the client presents the request.</p></details>

外部工作制度。 如果您的服务器包装了已经使用工作ID的 API( 云部署，async API，队列工作)，当您创建任务时返回任务，并在任务完成时解决它。

<details class="mcp-en"><summary>英文对照</summary><p>External job systems. If your server wraps an API that already uses job IDs (cloud deployments, async APIs, queued work), return a task when you create the job and resolve it when the job completes.</p></details>

不可信赖的连接。 移动客户端，间歇网络，或连接下降的环境。 任务ID在断开时幸存。

<details class="mcp-en"><summary>英文对照</summary><p>Unreliable connections. Mobile clients, intermittent networks, or environments where connections drop. Task IDs survive disconnects.</p></details>

批处理。 处理许多物品(批量进口、质量更新)的操作，只要部分进展是有意义的。 状态信息报告进度。

<details class="mcp-en"><summary>英文对照</summary><p>Batch processing. Operations that process many items (bulk imports, mass updates) where partial progress is meaningful. Status messages report progress.</p></details>

## 任务周期

| 状态<br><small>Status</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `working` | 行动正在进行中。<br><small>The operation is in progress.</small> |
| `input_required` | 服务器在继续前需要客户端输入。 见 `inputRequests` .<br><small>The server needs client input before continuing. See inputRequests.</small> |
| `completed` | 行动结束 `result` 字段包含最终输出。<br><small>The operation finished. The result field contains the final output.</small> |
| `failed` | A JSON-RPC 执行时发生错误。 `error` 田有细节。<br><small>A JSON-RPC error occurred during execution. The error field has details.</small> |
| `cancelled` | 手术被取消(并不总是获得荣誉).<br><small>The operation was cancelled (not always honored).</small> |

`completed` , `failed` ，和 `cancelled` 是终端——一旦到达，任务状态不会改变。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;completed&#96;, &#96;failed&#96;, and &#96;cancelled&#96; are terminal — once reached, the task's state does not change.</p></details>

## 通知

服务器可以通过 `notifications/tasks` 推动状态更新。 客户通过 `subscriptions/listen` 机制选择加入这些。 每份通知都包含全部任务状态，从而不再需要额外 `tasks/get` 往返。

<details class="mcp-en"><summary>英文对照</summary><p>Servers can push status updates via &#96;notifications/tasks&#96;. Clients opt into these through the &#96;subscriptions/listen&#96; mechanism. Each notification carries the full task state, eliminating the need for an extra &#96;tasks/get&#96; round-trip.</p></details>

投票是默认的。 如果服务器支持通知，客户端可以依赖它们而不是投票。

<details class="mcp-en"><summary>英文对照</summary><p>Polling is the default. If a server supports notifications, clients can rely on them instead of polling.</p></details>

## 执行指南

### MCP 客户

要使用任务强化的回复，客户端必须：

<details class="mcp-en"><summary>英文对照</summary><p>To consume task-augmented responses, your client must:</p></details>

#### 宣布支持

将延长列入按请求应具备的能力：

<details class="mcp-en"><summary>英文对照</summary><p>Include the extension in its per-request capabilities:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "...",&#10;  "params": {&#10;    // Other fields...&#10;    "_meta": {&#10;      // Other fields...&#10;      "io.modelcontextprotocol/clientCapabilities": {&#10;        "extensions": {&#10;          "io.modelcontextprotocol/tasks": {},&#10;        },&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

#### 处理多态结果

在发出支持的请求(如 `tools/call` )时，准备接收标准结果或附有 `resultType: "task"` 的 `CreateTaskResult` .

<details class="mcp-en"><summary>英文对照</summary><p>When issuing a supported request (e.g., &#96;tools/call&#96;), be prepared to receive either the standard result or a &#96;CreateTaskResult&#96; with &#96;resultType: "task"&#96;.</p></details>

#### 完成投票

与返回的 `taskId` 一起调用 `tasks/get` ，尊重 `pollIntervalMs` 值。 继续投票，直到任务达到终点站状态( `completed` , `failed` ，或 `cancelled` ).

<details class="mcp-en"><summary>英文对照</summary><p>Call &#96;tasks/get&#96; with the returned &#96;taskId&#96;, respecting the &#96;pollIntervalMs&#96; value. Continue polling until the task reaches a terminal status (&#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;).</p></details>

#### 处理输入请求

如果任务状态为 `input_required` ，读取 `inputRequests` 地图，向用户或模型提交请求，并通过 `tasks/update` 提交回复。

<details class="mcp-en"><summary>英文对照</summary><p>If the task status is &#96;input_required&#96;, read the &#96;inputRequests&#96; map, present the requests to the user or model, and submit responses via &#96;tasks/update&#96;.</p></details>

#### 持久性任务ID

长期存储任务ID，这样在客户崩溃或重启后，投票就可以恢复。

<details class="mcp-en"><summary>英文对照</summary><p>Store task IDs durably so polling can resume after a client crash or restart.</p></details>

### MCP 服务器

要从服务器返回任务：

<details class="mcp-en"><summary>英文对照</summary><p>To return tasks from your server:</p></details>

#### 广告支持

在您的 `server/discover` 能力中包含扩展：

<details class="mcp-en"><summary>英文对照</summary><p>Include the extension in your &#96;server/discover&#96; capabilities:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    // Other fields...&#10;    "capabilities": {&#10;      "extensions": {&#10;        "io.modelcontextprotocol/tasks": {},&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

#### 检查客户端能力

在返回 a `CreateTaskResult` 之前，验证客户端是否将扩展包含在它的每请求能力中。 永远不要将任务返回未声明支持的客户端。

<details class="mcp-en"><summary>英文对照</summary><p>Before returning a &#96;CreateTaskResult&#96;, verify that the client included the extension in its per-request capabilities. Never return a task to a client that did not declare support.</p></details>

#### 返回创建任务结果

当一个请求会长期存在时，以 `resultType: "task"` 和一个包含一个唯一 `taskId` ，初始状态， `ttlMs` , `pollIntervalMs` 的 `Task` 对象响应。 在发出答复之前，必须持久地确定这项任务。

<details class="mcp-en"><summary>英文对照</summary><p>When a request will be long-running, respond with &#96;resultType: "task"&#96; and a &#96;Task&#96; object containing a unique &#96;taskId&#96;, initial status, &#96;ttlMs&#96;, and &#96;pollIntervalMs&#96;. The task must be durably created before sending the response.</p></details>

#### 任务/任务

返回当前每个民调中的任务状态。 对于终端状态，包括 `result` (在 `completed` )或 `error` (在 `failed` )字段。

<details class="mcp-en"><summary>英文对照</summary><p>Return the current task state on each poll. For terminal states, include the &#96;result&#96; (on &#96;completed&#96;) or &#96;error&#96; (on &#96;failed&#96;) field.</p></details>

#### 处理任务/更新

接受 `inputResponses` 键为未完成 `inputRequests` 。 以空见识。 忽略未知或已经满意的密钥的响应。

<details class="mcp-en"><summary>英文对照</summary><p>Accept &#96;inputResponses&#96; keyed to outstanding &#96;inputRequests&#96;. Acknowledge with an empty result. Ignore responses for unknown or already-satisfied keys.</p></details>

#### 处理任务/取消

承认取消请求，结果是空的。 在可能的情况下，要尊重他们，但取消是合作性的——任务可能仍然达到非 `cancelled` 终端状态。

<details class="mcp-en"><summary>英文对照</summary><p>Acknowledge cancellation requests with an empty result. Honor them when possible, but cancellation is cooperative — the task may still reach a non-&#96;cancelled&#96; terminal status.</p></details>

## 客户支持

**说明**

MCP 任务是核心 MCP 规范的扩展。 主机支持因客户端而异。

[core MCP specification](https://modelcontextprotocol.io/specification/latest)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Tasks is an extension to the core MCP specification. Host support varies by client.</p></details>

跨客户扩展支持请参见客户端矩阵。 任务支持需要客户端和服务器都明确选择进入。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>See the client matrix for extension support across clients. Task support requires explicit opt-in from both client and server.</p></details>

## 规范

任务扩展名在分机任务寄存器中指定。 它使用标准 MCP 扩展谈判机制：客户端在 `io.modelcontextprotocol/clientCapabilities` 发送的每个请求的 `_meta` 中 `extensions` 字段声明支持，服务器以 `server/discover` 返回的能力发布他们的广告。

[ext-tasks repository](https://github.com/modelcontextprotocol/ext-tasks) · [扩展概览](/mcp/zh/extensions/overview) · [服务发现](/mcp/zh/specification/draft/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>The Tasks extension is specified in the ext-tasks repository. It uses the standard MCP extension negotiation mechanism: clients declare support in the &#96;extensions&#96; field of the &#96;io.modelcontextprotocol/clientCapabilities&#96; they send in each request's &#96;_meta&#96;, and servers advertise theirs in the capabilities returned by &#96;server/discover&#96;.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
