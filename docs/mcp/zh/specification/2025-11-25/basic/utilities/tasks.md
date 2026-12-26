---
title: "任务"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 任务

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/utilities/tasks.mdx)

> Tasks
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

任务在 MCP 规范版本 2025-11-25 中被引入，目前被认为是实验性的。 任务设计和行为可能在未来的协议版本中演化。

<details class="mcp-en"><summary>英文对照</summary><p>Tasks were introduced in version 2025-11-25 of the MCP specification and are currently considered experimental. The design and behavior of tasks may evolve in future protocol versions.</p></details>

模型上下文协议 ( MCP )允许请求者——根据通信方向，可以是客户端或服务器——以任务来增加其请求。 任务是耐久的状态机器，它携带关于它们包裹的请求的基本执行状态的信息，并用于请求者投票和推迟结果检索。 每种任务都通过接收器生成的任务ID可以独有地识别。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows requestors — which can be either clients or servers, depending on the direction of communication — to augment their requests with tasks. Tasks are durable state machines that carry information about the underlying execution state of the request they wrap, and are intended for requestor polling and deferred result retrieval. Each task is uniquely identifiable by a receiver-generated task ID.</p></details>

任务对于代表昂贵的计算和批量处理请求很有用，并且与外部的工作API无缝地融合。

<details class="mcp-en"><summary>英文对照</summary><p>Tasks are useful for representing expensive computations and batch processing requests, and integrate seamlessly with external job APIs.</p></details>

## 定义

任务代表方为"请求方"或"收信方"，定义如下：1.

<details class="mcp-en"><summary>英文对照</summary><p>Tasks represent parties as either "requestors" or "receivers," defined as follows:</p></details>

- 请求人：任务解除请求的发送人。 这可以是客户端，也可以是服务器——也可以是创建任务。

<details class="mcp-en"><summary>英文对照</summary><p>- Requestor: The sender of a task-augmented request. This can be the client or the server — either can create tasks.</p></details>

- 接收者：接受任务请求者，以及执行任务的实体。 这可以是客户端或服务器——要么可以接收和执行任务。

<details class="mcp-en"><summary>英文对照</summary><p>- Receiver: The receiver of a task-augmented request, and the entity executing the task. This can be the client or the server — either can receive and execute tasks.</p></details>

## 用户交互模式

任务的设计是按请求者驱动的，请求者负责增加请求，并负责对这些任务的结果进行投票;同时，接收者严格控制要求(如果有的话)支持基于任务的执行，并管理这些任务的生命周期。

<details class="mcp-en"><summary>英文对照</summary><p>Tasks are designed to be requestor-driven - requestors are responsible for augmenting requests with tasks and for polling for the results of those tasks; meanwhile, receivers tightly control which requests (if any) support task-based execution and manages the lifecycles of those tasks.</p></details>

这种由请求者驱动的方法确保了确定性的响应处理，并能够形成复杂的模式，例如发出同时提出的请求，只有请求者有充足的背景来协调。

<details class="mcp-en"><summary>英文对照</summary><p>This requestor-driven approach ensures deterministic response handling and enables sophisticated patterns such as dispatching concurrent requests, which only the requestor has sufficient context to orchestrate.</p></details>

执行可以自由地通过任何适合其需要的接口模式来暴露任务——协议本身并没有授权任何特定的用户交互模式。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose tasks through any interface pattern that suits their needs — the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

支持任务解除请求的服务器和客户端 必须 在初始化过程中声明一个 `tasks` 能力。 `tasks` 能力按请求类别结构，布尔属性表示哪些具体请求类型支持任务增强。

<details class="mcp-en"><summary>英文对照</summary><p>Servers and clients that support task-augmented requests MUST declare a &#96;tasks&#96; capability during initialization. The &#96;tasks&#96; capability is structured by request category, with boolean properties indicating which specific request types support task augmentation.</p></details>

### 服务器能力

服务器声明是否支持任务，如果支持，哪些服务器端的请求可以随任务而扩充。

<details class="mcp-en"><summary>英文对照</summary><p>Servers declare if they support tasks, and if so, which server-side requests can be augmented with tasks.</p></details>

| 能力<br><small>Capability</small> | 说明<br><small>Description</small> |
| --- | --- |
| `tasks.list` | 服务器支持 `tasks/list` 操作<br><small>Server supports the tasks/list operation</small> |
| `tasks.cancel` | 服务器支持 `tasks/cancel` 操作<br><small>Server supports the tasks/cancel operation</small> |
| `tasks.requests.tools.call` | 服务器支持任务调试 `tools/call` 请求<br><small>Server supports task-augmented tools/call requests</small> |

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "tasks": {&#10;      "list": {},&#10;      "cancel": {},&#10;      "requests": {&#10;        "tools": {&#10;          "call": {}&#10;        }&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 客户能力

客户端声明是否支持任务，如果支持，哪些客户端请求可以以任务加长。

<details class="mcp-en"><summary>英文对照</summary><p>Clients declare if they support tasks, and if so, which client-side requests can be augmented with tasks.</p></details>

| 能力<br><small>Capability</small> | 说明<br><small>Description</small> |
| --- | --- |
| `tasks.list` | 客户端支持 `tasks/list` 操作<br><small>Client supports the tasks/list operation</small> |
| `tasks.cancel` | 客户端支持 `tasks/cancel` 操作<br><small>Client supports the tasks/cancel operation</small> |
| `tasks.requests.sampling.createMessage` | 客户端支持任务执行 `sampling/createMessage` 请求<br><small>Client supports task-augmented sampling/createMessage requests</small> |
| `tasks.requests.elicitation.create` | 客户端支持任务执行 `elicitation/create` 请求<br><small>Client supports task-augmented elicitation/create requests</small> |

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "tasks": {&#10;      "list": {},&#10;      "cancel": {},&#10;      "requests": {&#10;        "sampling": {&#10;          "createMessage": {}&#10;        },&#10;        "elicitation": {&#10;          "create": {}&#10;        }&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 能力谈判

在初始化阶段，双方交换 `tasks` 个能力，以确定哪些行动支持基于任务的执行。 请求者 应该 只有在接收者已经宣布了相应的能力时，才通过任务来增强请求。

<details class="mcp-en"><summary>英文对照</summary><p>During the initialization phase, both parties exchange their &#96;tasks&#96; capabilities to establish which operations support task-based execution. Requestors SHOULD only augment requests with a task if the corresponding capability has been declared by the receiver.</p></details>

例如，如果服务器的能力包括 `tasks.requests.tools.call: {}` ，那么客户端可能会通过任务来增强 `tools/call` 请求。 如果客户端的能力包括 `tasks.requests.sampling.createMessage: {}` ，那么服务器可能会通过任务来增加 `sampling/createMessage` 请求。

<details class="mcp-en"><summary>英文对照</summary><p>For example, if a server's capabilities include &#96;tasks.requests.tools.call: &#123;&#125;&#96;, then clients may augment &#96;tools/call&#96; requests with a task. If a client's capabilities include &#96;tasks.requests.sampling.createMessage: &#123;&#125;&#96;, then servers may augment &#96;sampling/createMessage&#96; requests with a task.</p></details>

如果 `capabilities.tasks` 没有定义，对等方 不应 试图在请求中创建任务。

<details class="mcp-en"><summary>英文对照</summary><p>If &#96;capabilities.tasks&#96; is not defined, the peer SHOULD NOT attempt to create tasks during requests.</p></details>

`capabilities.tasks.requests` 中的一套能力是详尽无遗的。 如果请求类型不存在，则不支持任务解除。

<details class="mcp-en"><summary>英文对照</summary><p>The set of capabilities in &#96;capabilities.tasks.requests&#96; is exhaustive. If a request type is not present, it does not support task-augmentation.</p></details>

`capabilities.tasks.list` 控制是否 `tasks/list` 操作得到党的支持。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;capabilities.tasks.list&#96; controls if the &#96;tasks/list&#96; operation is supported by the party.</p></details>

`capabilities.tasks.cancel` 控制是否 `tasks/cancel` 操作得到党的支持。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;capabilities.tasks.cancel&#96; controls if the &#96;tasks/cancel&#96; operation is supported by the party.</p></details>

### 工具级谈判

为了任务强化，对工具调用给予特别考虑。 在 `tools/list` 的结果中，工具通过 `execution.taskSupport` 声明对任务的支持，如果存在，其值可以达到 `"required"` , `"optional"` ，或 `"forbidden"` .

<details class="mcp-en"><summary>英文对照</summary><p>Tool calls are given special consideration for the purpose of task augmentation. In the result of &#96;tools/list&#96;, tools declare support for tasks via &#96;execution.taskSupport&#96;, which if present can have a value of &#96;"required"&#96;, &#96;"optional"&#96;, or &#96;"forbidden"&#96;.</p></details>

依此规则，这应解释为除能力外还有精细的分层：

<details class="mcp-en"><summary>英文对照</summary><p>This is to be interpreted as a fine-grained layer in addition to capabilities, following these rules:</p></details>

1. 如果服务器的能力不包括 `tasks.requests.tools.call` ，那么客户端 不得 试图在该服务器的工具上使用任务增强，而不管 `execution.taskSupport` 值。

<details class="mcp-en"><summary>英文对照</summary><p>1. If a server's capabilities do not include &#96;tasks.requests.tools.call&#96;, then clients MUST NOT attempt to use task augmentation on that server's tools, regardless of the &#96;execution.taskSupport&#96; value.</p></details>

1. 如果服务器的能力包括 `tasks.requests.tools.call` ，那么客户端会考虑 `execution.taskSupport` 的值，并相应处理：

<details class="mcp-en"><summary>英文对照</summary><p>1. If a server's capabilities include &#96;tasks.requests.tools.call&#96;, then clients consider the value of &#96;execution.taskSupport&#96;, and handle it accordingly:</p></details>

1. 如果 `execution.taskSupport` 不存在或 `"forbidden"` ，客户 不得 试图将工具作为任务来引用。 服务器 应该 如果客户端试图这样做，则返回一个 `-32601` (找不到方法)错误。 这是默认行为。

<details class="mcp-en"><summary>英文对照</summary><p>1. If &#96;execution.taskSupport&#96; is not present or &#96;"forbidden"&#96;, clients MUST NOT attempt to invoke the tool as a task. Servers SHOULD return a &#96;-32601&#96; (Method not found) error if a client attempts to do so. This is the default behavior.</p></details>

1. 如果 `execution.taskSupport` 是 `"optional"` ，客户 可以 会调用工具作为任务或作为正常请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. If &#96;execution.taskSupport&#96; is &#96;"optional"&#96;, clients MAY invoke the tool as a task or as a normal request.</p></details>

1. 如果 `execution.taskSupport` 是 `"required"` ，客户 必须 调用工具作为任务。 服务器 必须 如果客户端不尝试这样做，则返回一个 `-32601` (找不到方法)错误。

<details class="mcp-en"><summary>英文对照</summary><p>1. If &#96;execution.taskSupport&#96; is &#96;"required"&#96;, clients MUST invoke the tool as a task. Servers MUST return a &#96;-32601&#96; (Method not found) error if a client does not attempt to do so.</p></details>

## 协议消息

### 创建任务

任务响应请求遵循与正常请求不同的两阶段响应模式：

<details class="mcp-en"><summary>英文对照</summary><p>Task-augmented requests follow a two-phase response pattern that differs from normal requests:</p></details>

- 正常请求：服务器直接处理请求并返回实际操作结果。

<details class="mcp-en"><summary>英文对照</summary><p>- Normal requests: The server processes the request and returns the actual operation result directly.</p></details>

- 任务响应请求：服务器接受请求并立即返回一个 `CreateTaskResult` 包含任务数据。 实际操作结果在任务完成后通过 `tasks/result` 稍后可获得。

<details class="mcp-en"><summary>英文对照</summary><p>- Task-augmented requests: The server accepts the request and immediately returns a &#96;CreateTaskResult&#96; containing task data. The actual operation result becomes available later through &#96;tasks/result&#96; after the task completes.</p></details>

要创建任务，请求者会随请求参数中包含的 `task` 字段发送请求。 请求者 可以 包括一个 `ttl` 值，表示自创建以来所期望的任务寿命(毫秒).

<details class="mcp-en"><summary>英文对照</summary><p>To create a task, requestors send a request with the &#96;task&#96; field included in the request params. Requestors MAY include a &#96;ttl&#96; value indicating the desired task lifetime duration (in milliseconds) since its creation.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "city": "New York"&#10;    },&#10;    "task": {&#10;      "ttl": 60000&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "task": {&#10;      "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840",&#10;      "status": "working",&#10;      "statusMessage": "The operation is now in progress.",&#10;      "createdAt": "2025-11-25T10:30:00Z",&#10;      "lastUpdatedAt": "2025-11-25T10:40:00Z",&#10;      "ttl": 60000,&#10;      "pollInterval": 5000&#10;    }&#10;  }&#10;}</code></pre>

当接收者接受任务强化请求时，它返回一个 `CreateTaskResult` 包含任务数据。 答复中不包括实际操作结果。 实际结果(如工具结果 `tools/call` )在任务完成后只能通过 `tasks/result` 获得。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>When a receiver accepts a task-augmented request, it returns a &#96;CreateTaskResult&#96; containing task data. The response does not include the actual operation result. The actual result (e.g., tool result for &#96;tools/call&#96;) becomes available only through &#96;tasks/result&#96; after the task completes.</p></details>

**说明**

当响应一个 `tools/call` 请求创建任务时，宿主应用可能希望在执行任务时将控制器返回到模型中。 这使得模型能够在等待任务完成的同时继续处理其他请求或进行额外工作。

<details class="mcp-en"><summary>英文对照</summary><p>When a task is created in response to a &#96;tools/call&#96; request, host applications may wish to return control to the model while the task is executing. This allows the model to continue processing other requests or perform additional work while waiting for the task to complete.</p></details>

为了支持这种模式，服务器可以在 `CreateTaskResult` 的 `_meta` 字段提供可选 `io.modelcontextprotocol/model-immediate-response` 键。 此键值应为串，意在作为即时工具传递到模型中。 如果服务器不提供此字段，宿主应用可以回落到自己的预定义消息。

<details class="mcp-en"><summary>英文对照</summary><p>To support this pattern, servers can provide an optional &#96;io.modelcontextprotocol/model-immediate-response&#96; key in the &#96;_meta&#96; field of the &#96;CreateTaskResult&#96;. The value of this key should be a string intended to be passed as an immediate tool result to the model. If a server does not provide this field, the host application can fall back to its own predefined message.</p></details>

这一指南不具约束力，是临时逻辑，旨在说明具体使用情况。 这种行为在未来的协议版本中可能正式化或修改为 `CreateTaskResult` 的一部分。

<details class="mcp-en"><summary>英文对照</summary><p>This guidance is non-binding and is provisional logic intended to account for the specific use case. This behavior may be formalized or modified as part of &#96;CreateTaskResult&#96; in future protocol versions.</p></details>

### 获取任务

**说明**

在 Streamable HTTP (SSE) 传输中，客户端 可以 与服务器随时响应 `tasks/get` 请求而打开的SSE流断开。

<details class="mcp-en"><summary>英文对照</summary><p>In the Streamable HTTP (SSE) transport, clients MAY disconnect from an SSE stream opened by the server in response to a &#96;tasks/get&#96; request at any time.</p></details>

虽然本说明没有规定SSE流的具体用途，但所有实施 必须 都继续遵守现有的 Streamable HTTP 传输规范。

<details class="mcp-en"><summary>英文对照</summary><p>While this note is not prescriptive regarding the specific usage of SSE streams, all implementations MUST continue to comply with the existing Streamable HTTP transport specification.</p></details>

请求人通过发送 `tasks/get` 请求来进行任务完成的民意调查。 应该 请求者在决定投票频率时尊重答复中提供的 `pollInterval` .

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Requestors poll for task completion by sending &#96;tasks/get&#96; requests. Requestors SHOULD respect the &#96;pollInterval&#96; provided in responses when determining polling frequency.</p></details>

请求者 应该 继续投票，直到任务达到终端状态( `completed` , `failed` ，或 `cancelled` )，或遇到 `input_required` 状态。 请注意，引用 `tasks/result` 并不意味着请求者需要停止投票 - 请求者 应该 如果不积极等待 `tasks/result` 完成，则通过 `tasks/get` 继续投票任务状态。

[input\_required](https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/tasks#input-required-status)

<details class="mcp-en"><summary>英文对照</summary><p>Requestors SHOULD continue polling until the task reaches a terminal status (&#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;), or until encountering the &#96;input_required&#96; status. Note that invoking &#96;tasks/result&#96; does not imply that the requestor needs to stop polling - requestors SHOULD continue polling the task status via &#96;tasks/get&#96; if they are not actively waiting for &#96;tasks/result&#96; to complete.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "tasks/get",&#10;  "params": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "result": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840",&#10;    "status": "working",&#10;    "statusMessage": "The operation is now in progress.",&#10;    "createdAt": "2025-11-25T10:30:00Z",&#10;    "lastUpdatedAt": "2025-11-25T10:40:00Z",&#10;    "ttl": 30000,&#10;    "pollInterval": 5000&#10;  }&#10;}</code></pre>

### 获取任务结果

**说明**

在 Streamable HTTP (SSE) 传输中，客户端 可以 与服务器随时响应 `tasks/result` 请求而打开的SSE流断开。

<details class="mcp-en"><summary>英文对照</summary><p>In the Streamable HTTP (SSE) transport, clients MAY disconnect from an SSE stream opened by the server in response to a &#96;tasks/result&#96; request at any time.</p></details>

虽然本说明没有规定SSE流的具体用途，但所有实施 必须 都继续遵守现有的 Streamable HTTP 传输规范。

<details class="mcp-en"><summary>英文对照</summary><p>While this note is not prescriptive regarding the specific usage of SSE streams, all implementations MUST continue to comply with the existing Streamable HTTP transport specification.</p></details>

任务完成后，通过 `tasks/result` 检索操作结果。 这与最初 `CreateTaskResult` 的回复不同，该回复只包含任务数据。 结果结构与最初的请求类型(如 `CallToolResult` for `tools/call` )相匹配。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>After a task completes the operation result is retrieved via &#96;tasks/result&#96;. This is distinct from the initial &#96;CreateTaskResult&#96; response, which contains only task data. The result structure matches the original request type (e.g., &#96;CallToolResult&#96; for &#96;tools/call&#96;).</p></details>

要获取完成的任务的结果，请求者可以发送 `tasks/result` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve the result of a completed task, requestors can send a &#96;tasks/result&#96; request:</p></details>

虽然 `tasks/result` 在任务达到终端状态前的块块，请求者如果没有积极阻拦等待结果，比如他们先前的 `tasks/result` 请求失败或被取消，可以平行通过 `tasks/get` 继续投票。 这允许请求者在任务执行时，甚至在引用 `tasks/result` 之后，监视状态变化或显示进度更新。

<details class="mcp-en"><summary>英文对照</summary><p>While &#96;tasks/result&#96; blocks until the task reaches a terminal status, requestors can continue polling via &#96;tasks/get&#96; in parallel if they are not actively blocked waiting for the result, such as if their previous &#96;tasks/result&#96; request failed or was cancelled. This allows requestors to monitor status changes or display progress updates while the task executes, even after invoking &#96;tasks/result&#96;.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "method": "tasks/result",&#10;  "params": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy"&#10;      }&#10;    ],&#10;    "isError": false,&#10;    "_meta": {&#10;      "io.modelcontextprotocol/related-task": {&#10;        "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 任务状态通知

当任务状态发生变化时，接收者 可以 发出 `notifications/tasks/status` 通知，将变化通知请求者。 该通知包括全部任务状态。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>When a task status changes, receivers MAY send a &#96;notifications/tasks/status&#96; notification to inform the requestor of the change. This notification includes the full task state.</p></details>

通知：

<details class="mcp-en"><summary>英文对照</summary><p>Notification:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/tasks/status",&#10;  "params": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840",&#10;    "status": "completed",&#10;    "createdAt": "2025-11-25T10:30:00Z",&#10;    "lastUpdatedAt": "2025-11-25T10:50:00Z",&#10;    "ttl": 60000,&#10;    "pollInterval": 5000&#10;  }&#10;}</code></pre>

通知包括完整的 `Task` 对象，包括更新的 `status` 和 `statusMessage` (如果有的话)。 这允许请求者访问完整的任务状态，而不提出额外的 `tasks/get` 请求。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>The notification includes the full &#96;Task&#96; object, including the updated &#96;status&#96; and &#96;statusMessage&#96; (if present). This allows requestors to access the complete task state without making an additional &#96;tasks/get&#96; request.</p></details>

请求者 不得 依赖于收到此通知，因为它是可选的。 接收者不需要发送状态通知，可能只选择发送到特定状态过渡。 请求者 应该 继续通过 `tasks/get` 进行民意调查，以确保他们收到最新状态。

<details class="mcp-en"><summary>英文对照</summary><p>Requestors MUST NOT rely on receiving this notifications, as it is optional. Receivers are not required to send status notifications and may choose to only send them for certain status transitions. Requestors SHOULD continue to poll via &#96;tasks/get&#96; to ensure they receive status updates.</p></details>

### 列出任务

要获取任务列表，请求者可以发送 `tasks/list` 请求。 此操作支持 pagination.

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve a list of tasks, requestors can send a &#96;tasks/list&#96; request. This operation supports pagination.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 5,&#10;  "method": "tasks/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 5,&#10;  "result": {&#10;    "tasks": [&#10;      {&#10;        "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840",&#10;        "status": "working",&#10;        "createdAt": "2025-11-25T10:30:00Z",&#10;        "lastUpdatedAt": "2025-11-25T10:40:00Z",&#10;        "ttl": 30000,&#10;        "pollInterval": 5000&#10;      },&#10;      {&#10;        "taskId": "abc123-def456-ghi789",&#10;        "status": "completed",&#10;        "createdAt": "2025-11-25T09:15:00Z",&#10;        "lastUpdatedAt": "2025-11-25T10:40:00Z",&#10;        "ttl": 60000&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor"&#10;  }&#10;}</code></pre>

### 取消任务

要明确取消一项任务，请求者可以发送 `tasks/cancel` 请求。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>To explicitly cancel a task, requestors can send a &#96;tasks/cancel&#96; request.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 6,&#10;  "method": "tasks/cancel",&#10;  "params": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 6,&#10;  "result": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840",&#10;    "status": "cancelled",&#10;    "statusMessage": "The task was cancelled by request.",&#10;    "createdAt": "2025-11-25T10:30:00Z",&#10;    "lastUpdatedAt": "2025-11-25T10:40:00Z",&#10;    "ttl": 30000,&#10;    "pollInterval": 5000&#10;  }&#10;}</code></pre>

## 行为要求

这些要求适用于支持接受任务请求的所有各方。

<details class="mcp-en"><summary>英文对照</summary><p>These requirements apply to all parties that support receiving task-augmented requests.</p></details>

### 任务支持和处理

1. 无法声明请求类型任务能力的接收器 必须 通常处理该类型的请求，如果存在的话，则忽略任何任务增强元数据。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers that do not declare the task capability for a request type MUST process requests of that type normally, ignoring any task-augmentation metadata if present.</p></details>

1. 声明请求类型任务能力的接收者 可以 返回非任务响应请求的错误，要求请求者使用任务增强。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers that declare the task capability for a request type MAY return an error for non-task-augmented requests, requiring requestors to use task augmentation.</p></details>

### 任务标识要求

1. 任务ID 必须 是一个字符串值。

<details class="mcp-en"><summary>英文对照</summary><p>1. Task IDs MUST be a string value.</p></details>

1. 任务ID 必须 由接收器在创建任务时生成。

<details class="mcp-en"><summary>英文对照</summary><p>1. Task IDs MUST be generated by the receiver when creating a task.</p></details>

1. 任务ID 必须 在接收器控制的所有任务中都是独一无二的。

<details class="mcp-en"><summary>英文对照</summary><p>1. Task IDs MUST be unique among all tasks controlled by the receiver.</p></details>

### 任务周期

1. 任务 必须 创建时开始于 `working` 状态。

<details class="mcp-en"><summary>英文对照</summary><p>1. Tasks MUST begin in the &#96;working&#96; status when created.</p></details>

1. 接收者 必须 仅通过下列有效路径完成过渡任务：

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST only transition tasks through the following valid paths:</p></details>

1. `working` :可以移动到 `input_required` , `completed` , `failed` ，或 `cancelled` .

<details class="mcp-en"><summary>英文对照</summary><p>1. From &#96;working&#96;: may move to &#96;input_required&#96;, &#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;</p></details>

1. `input_required` :可以移动到 `working` , `completed` , `failed` ，或 `cancelled` .

<details class="mcp-en"><summary>英文对照</summary><p>1. From &#96;input_required&#96;: may move to &#96;working&#96;, &#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;</p></details>

1. 任务带有 `completed` , `failed` ，或 `cancelled` 状态处于终端状态， 不得 向任何其他状态过渡

<details class="mcp-en"><summary>英文对照</summary><p>1. Tasks with a &#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96; status are in a terminal state and MUST NOT transition to any other status</p></details>

任务状态状态图：

<details class="mcp-en"><summary>英文对照</summary><p>Task Status State Diagram:</p></details>

*mermaid*

<pre v-pre><code>stateDiagram-v2&#10;    [*] --&gt; working&#10;&#10;    working --&gt; input_required&#10;    working --&gt; terminal&#10;&#10;    input_required --&gt; working&#10;    input_required --&gt; terminal&#10;&#10;    terminal --&gt; [*]&#10;&#10;    note right of terminal&#10;        Terminal states:&#10;        • completed&#10;        • failed&#10;        • cancelled&#10;    end note</code></pre>

### 需要输入

**说明**

随着 Streamable HTTP (SSE) 传输，服务器在发送响应消息后经常关闭SSE流，这可能导致后续任务消息所使用的流模糊。

<details class="mcp-en"><summary>英文对照</summary><p>With the Streamable HTTP (SSE) transport, servers often close SSE streams after delivering a response message, which can lead to ambiguity regarding the stream used for subsequent task messages.</p></details>

服务器可以通过将消息排入客户端来处理，将与任务相关的消息与其他响应一起排入侧通道。

<details class="mcp-en"><summary>英文对照</summary><p>Servers can handle this by enqueueing messages to the client to side-channel task-related messages alongside other responses.</p></details>

服务器在任务投票和结果检索时可以灵活地管理SSE流，客户端 应该 期望消息会被发送到任何SSE流，包括HTTP GET流。 一种可能的办法是维持 `tasks/result` 的SSE流(见关于 `input_required` 状况的说明)。 在可能的情况下，服务器 不应 升级为SSE流，以响应 `tasks/get` 请求，因为客户端已经表示它希望对结果进行民意调查。

<details class="mcp-en"><summary>英文对照</summary><p>Servers have flexibility in how they manage SSE streams during task polling and result retrieval, and clients SHOULD expect messages to be delivered on any SSE stream, including the HTTP GET stream. One possible approach is maintaining an SSE stream on &#96;tasks/result&#96; (see notes on the &#96;input_required&#96; status). Where possible, servers SHOULD NOT upgrade to an SSE stream in response to a &#96;tasks/get&#96; request, as the client has indicated it wishes to poll for a result.</p></details>

虽然本说明没有规定SSE流的具体用途，但所有实施 必须 都继续遵守现有的 Streamable HTTP 传输规范。

<details class="mcp-en"><summary>英文对照</summary><p>While this note is not prescriptive regarding the specific usage of SSE streams, all implementations MUST continue to comply with the existing Streamable HTTP transport specification.</p></details>

1. 当任务接收器为请求者收到完成任务所必需的消息时，接收器 应该 将任务移到 `input_required` 状态。

<details class="mcp-en"><summary>英文对照</summary><p>1. When the task receiver has messages for the requestor that are necessary to complete the task, the receiver SHOULD move the task to the &#96;input_required&#96; status.</p></details>

1. 接收器 必须 在请求中包括 `io.modelcontextprotocol/related-task` 元数据，将其与任务联系起来。

<details class="mcp-en"><summary>英文对照</summary><p>1. The receiver MUST include the &#96;io.modelcontextprotocol/related-task&#96; metadata in the request to associate it with the task.</p></details>

1. 当请求者遇到 `input_required` 状态时，它 应该 先发制人地呼唤 `tasks/result` .

<details class="mcp-en"><summary>英文对照</summary><p>1. When the requestor encounters the &#96;input_required&#96; status, it SHOULD preemptively call &#96;tasks/result&#96;.</p></details>

1. 当接收器收到所有需要的输入时，任务 应该 从 `input_required` 状态中过渡(通常会回到 `working` ).

<details class="mcp-en"><summary>英文对照</summary><p>1. When the receiver receives all required input, the task SHOULD transition out of &#96;input_required&#96; status (typically back to &#96;working&#96;).</p></details>

### TTL 和资源管理

1. 接收器 必须 在所有任务响应中都包含一个 `createdAt` ISO 8601格式的时间戳，以指示任务创建的时间。

[ISO 8601](https://datatracker.ietf.org/doc/html/rfc3339#section-5)

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include a &#96;createdAt&#96; ISO 8601-formatted timestamp in all task responses to indicate when the task was created.</p></details>

1. 必须 接收器在所有任务响应中包含一个 `lastUpdatedAt` ISO 8601格式的时间戳，以表示任务最后一次更新的时间。

[ISO 8601](https://datatracker.ietf.org/doc/html/rfc3339#section-5)

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include a &#96;lastUpdatedAt&#96; ISO 8601-formatted timestamp in all task responses to indicate when the task was last updated.</p></details>

1. 接收器 可以 超过请求的 `ttl` 持续时间。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY override the requested &#96;ttl&#96; duration.</p></details>

1. 必须 接收者在 `tasks/get` 回复中包括实际 `ttl` 持续时间(或 `null` 无限制).

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include the actual &#96;ttl&#96; duration (or &#96;null&#96; for unlimited) in &#96;tasks/get&#96; responses.</p></details>

1. 在任务 `ttl` 的寿命过后，接收者 可以 删除任务及其结果，而不论任务状态如何。

<details class="mcp-en"><summary>英文对照</summary><p>1. After a task's &#96;ttl&#96; lifetime has elapsed, receivers MAY delete the task and its results, regardless of the task status.</p></details>

1. 可以 接收者在 `tasks/get` 答复中包含一个 `pollInterval` 值(毫秒)，以建议投票间隔。 请求者 应该 在提供时尊重这一值。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY include a &#96;pollInterval&#96; value (in milliseconds) in &#96;tasks/get&#96; responses to suggest polling intervals. Requestors SHOULD respect this value when provided.</p></details>

### 结果检索

1. 接受任务强化请求的接收者 必须 返回 a `CreateTaskResult` 作为响应。 此结果 应该 在接受任务后尽快返回。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers that accept a task-augmented request MUST return a &#96;CreateTaskResult&#96; as the response. This result SHOULD be returned as soon as possible after accepting the task.</p></details>

1. 当接收者收到 `tasks/result` 关于终端状态下的任务的请求( `completed` , `failed` ，或 `cancelled` )，它 必须 返回基础请求的最终结果，无论该结果是否成功或 JSON-RPC 错误。

<details class="mcp-en"><summary>英文对照</summary><p>1. When a receiver receives a &#96;tasks/result&#96; request for a task in a terminal status (&#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;), it MUST return the final result of the underlying request, whether that is a successful result or a JSON-RPC error.</p></details>

1. 当接收者收到 `tasks/result` 关于任务处于任何其他非终端状态( `working` 或 `input_required` )的请求时，它 必须 会屏蔽响应，直到任务达到终端状态。

<details class="mcp-en"><summary>英文对照</summary><p>1. When a receiver receives a &#96;tasks/result&#96; request for a task in any other non-terminal status (&#96;working&#96; or &#96;input_required&#96;), it MUST block the response until the task reaches a terminal status.</p></details>

1. 对于处于终端状态的任务，接收者 必须 从 `tasks/result` 返回确切的，基础请求会返回什么，无论这是成功的结果还是 JSON-RPC 错误。

<details class="mcp-en"><summary>英文对照</summary><p>1. For tasks in a terminal status, receivers MUST return from &#96;tasks/result&#96; exactly what the underlying request would have returned, whether that is a successful result or a JSON-RPC error.</p></details>

### 将与任务相关的消息关联起来

1. 所有与任务相关的请求，通知，和回复 必须 都包含在其 `_meta` 字段中的 `io.modelcontextprotocol/related-task` 密钥，对象的值设定为 `taskId` 匹配相关任务ID.

<details class="mcp-en"><summary>英文对照</summary><p>1. All requests, notifications, and responses related to a task MUST include the &#96;io.modelcontextprotocol/related-task&#96; key in their &#96;_meta&#96; field, with the value set to an object with a &#96;taskId&#96; matching the associated task ID.</p></details>

1. 例如，一个诱导说，任务强化工具调用取决于 必须 与该工具调用任务共享相同的相关任务ID.

<details class="mcp-en"><summary>英文对照</summary><p>1. For example, an elicitation that a task-augmented tool call depends on MUST share the same related task ID with that tool call's task.</p></details>

1. 对于 `tasks/get` , `tasks/result` ，以及 `tasks/cancel` 操作，请求 必须 中的 `taskId` 参数，作为确定目标任务的真理来源。 请求者 不应 在这些请求中包括 `io.modelcontextprotocol/related-task` 元数据，如果支持RPC方法参数而存在，接收者 必须 忽略了这种元数据。 同样，对于 `tasks/get` , `tasks/list` ，以及 `tasks/cancel` 操作，接收器 不应 在结果信息中包含 `io.modelcontextprotocol/related-task` 元数据，因为 `taskId` 已经存在于响应结构中。

<details class="mcp-en"><summary>英文对照</summary><p>1. For the &#96;tasks/get&#96;, &#96;tasks/result&#96;, and &#96;tasks/cancel&#96; operations, the &#96;taskId&#96; parameter in the request MUST be used as the source of truth for identifying the target task. Requestors SHOULD NOT include &#96;io.modelcontextprotocol/related-task&#96; metadata in these requests, and receivers MUST ignore such metadata if present in favor of the RPC method parameter. Similarly, for the &#96;tasks/get&#96;, &#96;tasks/list&#96;, and &#96;tasks/cancel&#96; operations, receivers SHOULD NOT include &#96;io.modelcontextprotocol/related-task&#96; metadata in the result messages, as the &#96;taskId&#96; is already present in the response structure.</p></details>

### 任务通知

1. 可以 当任务状态发生变化时，接收者发送 `notifications/tasks/status` 通知。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY send &#96;notifications/tasks/status&#96; notifications when a task's status changes.</p></details>

1. 请求者 不得 依赖于收到 `notifications/tasks/status` 通知，因为它是可选的。

<details class="mcp-en"><summary>英文对照</summary><p>1. Requestors MUST NOT rely on receiving the &#96;notifications/tasks/status&#96; notification, as it is optional.</p></details>

1. 由于通知参数里已有任务 ID，发出 `notifications/tasks/status` 时不应附带 `io.modelcontextprotocol/related-task` 元数据。

<details class="mcp-en"><summary>英文对照</summary><p>1. When sent, the &#96;notifications/tasks/status&#96; notification SHOULD NOT include the &#96;io.modelcontextprotocol/related-task&#96; metadata, as the task ID is already present in the notification parameters.</p></details>

### 任务进度通知

任务响应请求支持进度说明中定义的进度通知。 最初请求中提供的 `progressToken` 在整个任务期内仍然有效。

<details class="mcp-en"><summary>英文对照</summary><p>Task-augmented requests support progress notifications as defined in the progress specification. The &#96;progressToken&#96; provided in the initial request remains valid throughout the task lifetime.</p></details>

### 任务列表

1. 应该 接收者使用光标的 pagining 来限制单个响应中返回的任务数量。

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers SHOULD use cursor-based pagination to limit the number of tasks returned in a single response.</p></details>

1. 必须 如果有更多的任务，接收者在响应中包含一个 `nextCursor` .

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include a &#96;nextCursor&#96; in the response if more tasks are available.</p></details>

1. 请求者 必须 将光标视为不透明的符号，而不是试图对其进行剖析或修改。

<details class="mcp-en"><summary>英文对照</summary><p>1. Requestors MUST treat cursors as opaque tokens and not attempt to parse or modify them.</p></details>

1. 若请求方能通过 `tasks/get` 取回某项任务，就必须也能通过 `tasks/list` 取回该任务。

<details class="mcp-en"><summary>英文对照</summary><p>1. If a task is retrievable via &#96;tasks/get&#96; for a requestor, it MUST be retrievable via &#96;tasks/list&#96; for that requestor.</p></details>

### 任务取消

1. 接收者 必须 拒绝已经处于终端状态的任务( `completed` , `failed` ，或 `cancelled` )的取消请求，错误代码 `-32602` (无效参数).

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST reject cancellation requests for tasks already in a terminal status (&#96;completed&#96;, &#96;failed&#96;, or &#96;cancelled&#96;) with error code &#96;-32602&#96; (Invalid params).</p></details>

1. 收到有效的取消请求后，接收者 应该 试图停止任务执行， 必须 在发送响应前将任务过渡为 `cancelled` 状态。

<details class="mcp-en"><summary>英文对照</summary><p>1. Upon receiving a valid cancellation request, receivers SHOULD attempt to stop the task execution and MUST transition the task to &#96;cancelled&#96; status before sending the response.</p></details>

1. 一旦任务取消，即使执行继续完成或失败，它 必须 仍然处于 `cancelled` 状态。

<details class="mcp-en"><summary>英文对照</summary><p>1. Once a task is cancelled, it MUST remain in &#96;cancelled&#96; status even if execution continues to completion or fails.</p></details>

1. `tasks/cancel` 操作没有定义删除行为。 然而，接收者 可以 随时斟酌删除已取消的任务，包括在取消后立即或任务 `ttl` 到期后。

<details class="mcp-en"><summary>英文对照</summary><p>1. The &#96;tasks/cancel&#96; operation does not define deletion behavior. However, receivers MAY delete cancelled tasks at their discretion at any time, including immediately after cancellation or after the task &#96;ttl&#96; expires.</p></details>

1. 不应 请求者依赖于被取消的任务保留到任何特定的时间，在取消之前应当检索任何需要的信息。

<details class="mcp-en"><summary>英文对照</summary><p>1. Requestors SHOULD NOT rely on cancelled tasks being retained for any specific duration and should retrieve any needed information before cancelling.</p></details>

## 消息流

### 基本任务周期

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client (Requestor)&#10;    participant S as Server (Receiver)&#10;    Note over C,S: 1. Task Creation&#10;    C-&gt;&gt;S: Request with task field (ttl)&#10;    activate S&#10;    S-&gt;&gt;C: CreateTaskResult (taskId, status: working, ttl, pollInterval)&#10;    deactivate S&#10;    Note over C,S: 2. Task Polling&#10;    C-&gt;&gt;S: tasks/get (taskId)&#10;    activate S&#10;    S-&gt;&gt;C: working&#10;    deactivate S&#10;    Note over S: Task processing continues...&#10;    C-&gt;&gt;S: tasks/get (taskId)&#10;    activate S&#10;    S-&gt;&gt;C: working&#10;    deactivate S&#10;    Note over S: Task completes&#10;    C-&gt;&gt;S: tasks/get (taskId)&#10;    activate S&#10;    S-&gt;&gt;C: completed&#10;    deactivate S&#10;    Note over C,S: 3. Result Retrieval&#10;    C-&gt;&gt;S: tasks/result (taskId)&#10;    activate S&#10;    S-&gt;&gt;C: Result content&#10;    deactivate S&#10;    Note over C,S: 4. Cleanup&#10;    Note over S: After ttl period from creation, task is cleaned up</code></pre>

### 任务辅助工具调用 Eliaction Name

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant U as User&#10;    participant LLM&#10;    participant C as Client (Requestor)&#10;    participant S as Server (Receiver)&#10;&#10;    Note over LLM,C: LLM initiates request&#10;    LLM-&gt;&gt;C: Request operation&#10;&#10;    Note over C,S: Client augments with task&#10;    C-&gt;&gt;S: tools/call (ttl: 3600000)&#10;    activate S&#10;    S-&gt;&gt;C: CreateTaskResult (task-123, status: working)&#10;    deactivate S&#10;&#10;    Note over LLM,C: Client continues processing other requests&lt;br/&gt;while task executes in background&#10;    LLM-&gt;&gt;C: Request other operation&#10;    C-&gt;&gt;LLM: Other operation result&#10;&#10;    Note over C,S: Client polls for status&#10;    C-&gt;&gt;S: tasks/get (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: working&#10;    deactivate S&#10;&#10;    Note over S: Server needs information from client&lt;br/&gt;Task moves to input_required&#10;&#10;    Note over C,S: Client polls and discovers input_required&#10;    C-&gt;&gt;S: tasks/get (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: input_required&#10;    deactivate S&#10;&#10;    Note over C,S: Client opens result stream&#10;    C-&gt;&gt;S: tasks/result (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: elicitation/create (related-task: task-123)&#10;    activate C&#10;    C-&gt;&gt;U: Prompt user for input&#10;    U-&gt;&gt;C: Provide information&#10;    C-&gt;&gt;S: elicitation response (related-task: task-123)&#10;    deactivate C&#10;    deactivate S&#10;&#10;    Note over C,S: Client closes result stream and resumes polling&#10;&#10;    Note over S: Task continues processing...&lt;br/&gt;Task moves back to working&#10;&#10;    C-&gt;&gt;S: tasks/get (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: working&#10;    deactivate S&#10;&#10;    Note over S: Task completes&#10;&#10;    Note over C,S: Client polls and discovers completion&#10;    C-&gt;&gt;S: tasks/get (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: completed&#10;    deactivate S&#10;&#10;    Note over C,S: Client retrieves final results&#10;    C-&gt;&gt;S: tasks/result (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: Result content&#10;    deactivate S&#10;    C-&gt;&gt;LLM: Process result&#10;&#10;    Note over S: Results retained for ttl period from creation</code></pre>

### 任务强化抽样请求

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant U as User&#10;    participant LLM&#10;    participant C as Client (Receiver)&#10;    participant S as Server (Requestor)&#10;&#10;    Note over S: Server decides to initiate request&#10;&#10;    Note over S,C: Server requests client operation (task-augmented)&#10;    S-&gt;&gt;C: sampling/createMessage (ttl: 3600000)&#10;    activate C&#10;    C-&gt;&gt;S: CreateTaskResult (request-789, status: working)&#10;    deactivate C&#10;&#10;    Note over S: Server continues processing&lt;br/&gt;while waiting for result&#10;&#10;    Note over S,C: Server polls for result&#10;    S-&gt;&gt;C: tasks/get (request-789)&#10;    activate C&#10;    C-&gt;&gt;S: working&#10;    deactivate C&#10;&#10;    Note over C,U: Client may present request to user&#10;    C-&gt;&gt;U: Review request&#10;    U-&gt;&gt;C: Approve request&#10;&#10;    Note over C,LLM: Client may involve LLM&#10;    C-&gt;&gt;LLM: Request completion&#10;    LLM-&gt;&gt;C: Return completion&#10;&#10;    Note over C,U: Client may present result to user&#10;    C-&gt;&gt;U: Review result&#10;    U-&gt;&gt;C: Approve result&#10;&#10;    Note over S,C: Server polls and discovers completion&#10;    S-&gt;&gt;C: tasks/get (request-789)&#10;    activate C&#10;    C-&gt;&gt;S: completed&#10;    deactivate C&#10;&#10;    Note over S,C: Server retrieves result&#10;    S-&gt;&gt;C: tasks/result (request-789)&#10;    activate C&#10;    C-&gt;&gt;S: Result content&#10;    deactivate C&#10;&#10;    Note over S: Server continues processing&#10;&#10;    Note over C: Results retained for ttl period from creation</code></pre>

### 任务取消流程

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client (Requestor)&#10;    participant S as Server (Receiver)&#10;&#10;    Note over C,S: 1. Task Creation&#10;    C-&gt;&gt;S: tools/call (request ID: 42, ttl: 60000)&#10;    activate S&#10;    S-&gt;&gt;C: CreateTaskResult (task-123, status: working)&#10;    deactivate S&#10;&#10;    Note over C,S: 2. Task Processing&#10;    C-&gt;&gt;S: tasks/get (task-123)&#10;    activate S&#10;    S-&gt;&gt;C: working&#10;    deactivate S&#10;&#10;    Note over C,S: 3. Client Cancellation&#10;    Note over C: User requests cancellation&#10;    C-&gt;&gt;S: tasks/cancel (taskId: task-123)&#10;    activate S&#10;&#10;    Note over S: Server stops execution (best effort)&#10;    Note over S: Task moves to cancelled status&#10;&#10;    S-&gt;&gt;C: Task (status: cancelled)&#10;    deactivate S&#10;&#10;    Note over C: Client receives confirmation&#10;&#10;    Note over S: Server may delete task at its discretion</code></pre>

## 数据类型

### 任务

任务代表请求的执行状态。 任务状态包括：

<details class="mcp-en"><summary>英文对照</summary><p>A task represents the execution state of a request. The task state includes:</p></details>

- `taskId` :任务的独特标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;taskId&#96;: Unique identifier for the task</p></details>

- `status` :任务执行的现状

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;status&#96;: Current state of the task execution</p></details>

- `statusMessage` :描述当前状态的可选的可读人类信息(可以对任何状态，包括失败任务的错误细节，都存在)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;statusMessage&#96;: Optional human-readable message describing the current state (can be present for any status, including error details for failed tasks)</p></details>

- `createdAt` :任务创建时的ISO 8601倍戳

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;createdAt&#96;: ISO 8601 timestamp when the task was created</p></details>

- `ttl` :任务可能删除前创建时以毫秒计的时间

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ttl&#96;: Time in milliseconds from creation before task may be deleted</p></details>

- `pollInterval` :状态检查之间建议的时间(以毫秒计)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;pollInterval&#96;: Suggested time in milliseconds between status checks</p></details>

- `lastUpdatedAt` :任务状态最近一次更新时的ISO 8601倍戳

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;lastUpdatedAt&#96;: ISO 8601 timestamp when the task status was last updated</p></details>

### 任务状态

任务可以分为以下状态之一：

<details class="mcp-en"><summary>英文对照</summary><p>Tasks can be in one of the following states:</p></details>

- `working` :请求目前正在处理中。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;working&#96;: The request is currently being processed.</p></details>

- `input_required` :接收器需要请求者输入。 请求者应拨 `tasks/result` 以接收输入请求，即使任务尚未达到终端状态。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;input_required&#96;: The receiver needs input from the requestor. The requestor should call &#96;tasks/result&#96; to receive input requests, even though the task has not reached a terminal state.</p></details>

- `completed` :请求成功完成，结果可用。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;completed&#96;: The request completed successfully and results are available.</p></details>

- `failed` :相关请求未能成功完成。 对于工具调用特别，这包括工具调用结果 `isError` 设定为真实的情况。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;failed&#96;: The associated request did not complete successfully. For tool calls specifically, this includes cases where the tool call result has &#96;isError&#96; set to true.</p></details>

- `cancelled` :请求在完成前被取消。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;cancelled&#96;: The request was cancelled before completion.</p></details>

### 任务参数

当以任务执行方式对请求进行扩充时， `task` 字段包含在请求参数中：

<details class="mcp-en"><summary>英文对照</summary><p>When augmenting a request with task execution, the &#96;task&#96; field is included in the request parameters:</p></details>

*json*

<pre v-pre><code>{&#10;  "task": {&#10;    "ttl": 60000&#10;  }&#10;}</code></pre>

字段：

<details class="mcp-en"><summary>英文对照</summary><p>Fields:</p></details>

- `ttl` (数字，可选):要求持续时间以毫秒计，以保留创建时的任务

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ttl&#96; (number, optional): Requested duration in milliseconds to retain task from creation</p></details>

### 相关任务元数据

所有与一项任务相关的请求、答复和通知 必须 都包含 `_meta` 中的 `io.modelcontextprotocol/related-task` 个关键词：

<details class="mcp-en"><summary>英文对照</summary><p>All requests, responses, and notifications associated with a task MUST include the &#96;io.modelcontextprotocol/related-task&#96; key in &#96;_meta&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "io.modelcontextprotocol/related-task": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f320fe840"&#10;  }&#10;}</code></pre>

这些信息与它们在整个请求生命周期中的任务相关联。

<details class="mcp-en"><summary>英文对照</summary><p>This associates messages with their originating task across the entire request lifecycle.</p></details>

对于 `tasks/get` , `tasks/list` ，以及 `tasks/cancel` 操作，请求者和接收器 不应 ，将这个元数据包含在他们的信息中，因为 `taskId` 已经存在于信息结构中。 `tasks/result` 操作 必须 将这个元数据纳入其响应，因为结果结构本身并不包含任务ID.

<details class="mcp-en"><summary>英文对照</summary><p>For the &#96;tasks/get&#96;, &#96;tasks/list&#96;, and &#96;tasks/cancel&#96; operations, requestors and receivers SHOULD NOT include this metadata in their messages, as the &#96;taskId&#96; is already present in the message structure. The &#96;tasks/result&#96; operation MUST include this metadata in its response, as the result structure itself does not contain the task ID.</p></details>

## 错误处理

任务使用两个错误报告机制：

<details class="mcp-en"><summary>英文对照</summary><p>Tasks use two error reporting mechanisms:</p></details>

1. 协议错误：标准 JSON-RPC 协议级别问题错误

<details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors: Standard JSON-RPC errors for protocol-level issues</p></details>

1. 任务执行错误：基本请求执行中的错误，通过任务状态报告

<details class="mcp-en"><summary>英文对照</summary><p>1. Task Execution Errors: Errors in the underlying request execution, reported through task status</p></details>

### 协议错误

接收器 必须 返回以下协议错误的标准 JSON-RPC 错误：

<details class="mcp-en"><summary>英文对照</summary><p>Receivers MUST return standard JSON-RPC errors for the following protocol error cases:</p></details>

- `tasks/get` , `tasks/result` ，或 `tasks/cancel` : `-32602` (无效参数)中无效或不存在 `taskId`

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid or nonexistent &#96;taskId&#96; in &#96;tasks/get&#96;, &#96;tasks/result&#96;, or &#96;tasks/cancel&#96;: &#96;-32602&#96; (Invalid params)</p></details>

- 无效或不存在光标在 `tasks/list` 中： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid or nonexistent cursor in &#96;tasks/list&#96;: &#96;-32602&#96; (Invalid params)</p></details>

- 试图取消一个已经处于终端状态的任务： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Attempt to cancel a task already in a terminal status: &#96;-32602&#96; (Invalid params)</p></details>

- 内部错误： `-32603` (内部错误)

<details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: &#96;-32603&#96; (Internal error)</p></details>

此外，接收器 可以 还原以下错误：

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, receivers MAY return the following errors:</p></details>

-当接收者需要对该请求类型进行任务扩充时，不响应的任务请求： `-32600` (无效请求)

<details class="mcp-en"><summary>英文对照</summary><p>- Non-task-augmented request when receiver requires task augmentation for that request type: &#96;-32600&#96; (Invalid request)</p></details>

接收者 应该 提供信息性错误消息，以描述错误的原因。

<details class="mcp-en"><summary>英文对照</summary><p>Receivers SHOULD provide informative error messages to describe the cause of errors.</p></details>

实例：需要增加任务

<details class="mcp-en"><summary>英文对照</summary><p>Example: Task augmentation required</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32600,&#10;    "message": "Task augmentation required for tools/call requests"&#10;  }&#10;}</code></pre>

示例：未找到任务

<details class="mcp-en"><summary>英文对照</summary><p>Example: Task not found</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 70,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Failed to retrieve task: Task not found"&#10;  }&#10;}</code></pre>

示例：任务过期

<details class="mcp-en"><summary>英文对照</summary><p>Example: Task expired</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 71,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Failed to retrieve task: Task has expired"&#10;  }&#10;}</code></pre>

**说明**

接收者不需要无限期地保留任务。 接收器返回一个错误，声明任务已经清除，无法找到它，这是一种符合规定的行为。

<details class="mcp-en"><summary>英文对照</summary><p>Receivers are not required to retain tasks indefinitely. It is compliant behavior for a receiver to return an error stating the task cannot be found if it has purged an expired task.</p></details>

示例：任务取消被拒绝( 已关闭)

<details class="mcp-en"><summary>英文对照</summary><p>Example: Task cancellation rejected (already terminal)</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 74,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Cannot cancel task: already in terminal status 'completed'"&#10;  }&#10;}</code></pre>

### 任务执行错误

当基础请求无法成功完成时，任务会移动到 `failed` 状态。 这包括 JSON-RPC 请求执行时的协议错误，或者在工具结果 `isError` 设定为真实时，专门用于工具调用。 `tasks/get` 响应 应该 包括一个 `statusMessage` 字段，其中包含关于故障的诊断信息。

<details class="mcp-en"><summary>英文对照</summary><p>When the underlying request does not complete successfully, the task moves to the &#96;failed&#96; status. This includes JSON-RPC protocol errors during request execution, or for tool calls specifically, when the tool result has &#96;isError&#96; set to true. The &#96;tasks/get&#96; response SHOULD include a &#96;statusMessage&#96; field with diagnostic information about the failure.</p></details>

示例：执行错误的任务

<details class="mcp-en"><summary>英文对照</summary><p>Example: Task with execution error</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "taskId": "786512e2-9e0d-44bd-8f29-789f820fe840",&#10;    "status": "failed",&#10;    "createdAt": "2025-11-25T10:30:00Z",&#10;    "lastUpdatedAt": "2025-11-25T10:40:00Z",&#10;    "ttl": 30000,&#10;    "statusMessage": "Tool execution failed: API rate limit exceeded"&#10;  }&#10;}</code></pre>

对于包装工具调用请求的任务，当工具结果 `isError` 设置为 `true` 时，任务应该达到 `failed` 状态。

<details class="mcp-en"><summary>英文对照</summary><p>For tasks that wrap tool call requests, when the tool result has &#96;isError&#96; set to &#96;true&#96;, the task should reach &#96;failed&#96; status.</p></details>

`tasks/result` 端点返回的正是基本请求会返回的：

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;tasks/result&#96; endpoint returns exactly what the underlying request would have returned:</p></details>

-如果基础请求导致 JSON-RPC 错误， `tasks/result` 必须 返回相同的 JSON-RPC 错误。

<details class="mcp-en"><summary>英文对照</summary><p>- If the underlying request resulted in a JSON-RPC error, &#96;tasks/result&#96; MUST return that same JSON-RPC error.</p></details>

-如果请求以 JSON-RPC 个答复完成， `tasks/result` 必须 返回包含该结果的成功的 JSON-RPC 个答复。

<details class="mcp-en"><summary>英文对照</summary><p>- If the request completed with a JSON-RPC response, &#96;tasks/result&#96; MUST return a successful JSON-RPC response containing that result.</p></details>

## 安全注意事项

### 任务隔离和访问控制

任务ID是访问任务状态和结果的主要机制。 没有适当的访问控制，任何能够猜测或获得任务ID的一方都有可能获取敏感信息或操纵他们没有创造的任务。

<details class="mcp-en"><summary>英文对照</summary><p>Task IDs are the primary mechanism for accessing task state and results. Without proper access controls, any party that can guess or obtain a task ID could potentially access sensitive information or manipulate tasks they did not create.</p></details>

当提供授权背景时，接收器 必须 将任务与所述背景相挂钩。

<details class="mcp-en"><summary>英文对照</summary><p>When an authorization context is provided, receivers MUST bind tasks to said context.</p></details>

对所有应用来说，对背景具有约束力并不实际。 有的 MCP 服务器在未经授权的环境中运行，如单用户工具，或使用不支持授权的传输。 在这些情景中，接收者 应该 清楚地记录了这一限制，因为任何可以猜测任务ID的请求者都可以访问任务结果。 如果无法使用上下文约束，接收器 必须 生成加密安全的任务ID，并有足够的来防止猜测，并应考虑使用较短的TTL持续时间来减少曝光窗口。 此外，无法识别请求者 不应 的接收者宣布 `tasks.list` 能力，因为列出任务会让任何请求者看到任务元数据，而不管任务ID的entropy.

<details class="mcp-en"><summary>英文对照</summary><p>Context-binding is not practical for all applications. Some MCP servers operate in environments without authorization, such as single-user tools, or use transports that don't support authorization. In these scenarios, receivers SHOULD document this limitation clearly, as task results may be accessible to any requestor that can guess the task ID. If context-binding is unavailable, receivers MUST generate cryptographically secure task IDs with enough entropy to prevent guessing and should consider using shorter TTL durations to reduce the exposure window. Furthermore, receivers that cannot identify requestors SHOULD NOT declare the &#96;tasks.list&#96; capability, as listing tasks would expose task metadata to any requestor regardless of task ID entropy.</p></details>

如果有上下文约束，接收器 必须 拒绝 `tasks/get` , `tasks/result` ，以及 `tasks/cancel` 对不属于与请求者相同的授权上下文的任务的请求。 对于 `tasks/list` 请求，接收者 必须 确保返回的任务列表只包括与请求者的授权上下文相关的任务。

<details class="mcp-en"><summary>英文对照</summary><p>If context-binding is available, receivers MUST reject &#96;tasks/get&#96;, &#96;tasks/result&#96;, and &#96;tasks/cancel&#96; requests for tasks that do not belong to the same authorization context as the requestor. For &#96;tasks/list&#96; requests, receivers MUST ensure the returned task list includes only tasks associated with the requestor's authorization context.</p></details>

此外，接收者 应该 执行限制任务操作的费率，以防止拒绝服务和点数攻击。

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, receivers SHOULD implement rate limiting on task operations to prevent denial-of-service and enumeration attacks.</p></details>

### 资源管理

1. 接收者 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers SHOULD:</p></details>

1. 对每个请求者同时执行的任务实行限制

<details class="mcp-en"><summary>英文对照</summary><p>1. Enforce limits on concurrent tasks per requestor</p></details>

1. 执行最长 `ttl` 期限以防止无限期的资源保留

<details class="mcp-en"><summary>英文对照</summary><p>1. Enforce maximum &#96;ttl&#96; durations to prevent indefinite resource retention</p></details>

1. 及时清理过期的任务以释放资源

<details class="mcp-en"><summary>英文对照</summary><p>1. Clean up expired tasks promptly to free resources</p></details>

1. 最长文件支持 `ttl` 期限

<details class="mcp-en"><summary>英文对照</summary><p>1. Document maximum supported &#96;ttl&#96; duration</p></details>

1. 每位请求者最大并行任务文档

<details class="mcp-en"><summary>英文对照</summary><p>1. Document maximum concurrent tasks per requestor</p></details>

1. 监测资源使用情况并发出警报

<details class="mcp-en"><summary>英文对照</summary><p>1. Implement monitoring and alerting for resource usage</p></details>

### 审计和日志记录

1. 接收者 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Receivers SHOULD:</p></details>

1. 为审计目的建立、完成和检索日志

<details class="mcp-en"><summary>英文对照</summary><p>1. Log task creation, completion, and retrieval events for audit purposes</p></details>

1. 可用时在日志中包含认证上下文

<details class="mcp-en"><summary>英文对照</summary><p>1. Include auth context in logs when available</p></details>

1. 监测可疑模式(例如许多任务检查失败、投票过多)

<details class="mcp-en"><summary>英文对照</summary><p>1. Monitor for suspicious patterns (e.g., many failed task lookups, excessive polling)</p></details>

1. 请求者 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Requestors SHOULD:</p></details>

1. 记录任务周期事件以调试和审计目的

<details class="mcp-en"><summary>英文对照</summary><p>1. Log task lifecycle events for debugging and audit purposes</p></details>

1. 跟踪任务标识及其相关操作

<details class="mcp-en"><summary>英文对照</summary><p>1. Track task IDs and their associated operations</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
