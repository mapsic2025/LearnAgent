import{_ as t,o as s,c as a,a2 as o}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"任务","description":"","frontmatter":{"title":"任务","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-11-25/basic/utilities/tasks.md","filePath":"mcp/zh/specification/2025-11-25/basic/utilities/tasks.md"}'),r={name:"mcp/zh/specification/2025-11-25/basic/utilities/tasks.md"};function i(l,e,n,c,u,d){return s(),a("div",null,[...e[0]||(e[0]=[o(`<h1 id="任务" tabindex="-1">任务 <a class="header-anchor" href="#任务" aria-label="Permalink to &quot;任务&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-11-25 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/utilities/tasks.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Tasks</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p><strong>说明</strong></p><p>任务在 MCP 规范版本 2025-11-25 中被引入，目前被认为是实验性的。 任务设计和行为可能在未来的协议版本中演化。</p><details class="mcp-en"><summary>英文对照</summary><p>Tasks were introduced in version 2025-11-25 of the MCP specification and are currently considered experimental. The design and behavior of tasks may evolve in future protocol versions.</p></details><p>模型上下文协议 ( MCP )允许请求者——根据通信方向，可以是客户端或服务器——以任务来增加其请求。 任务是耐久的状态机器，它携带关于它们包裹的请求的基本执行状态的信息，并用于请求者投票和推迟结果检索。 每种任务都通过接收器生成的任务ID可以独有地识别。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows requestors — which can be either clients or servers, depending on the direction of communication — to augment their requests with tasks. Tasks are durable state machines that carry information about the underlying execution state of the request they wrap, and are intended for requestor polling and deferred result retrieval. Each task is uniquely identifiable by a receiver-generated task ID.</p></details><p>任务对于代表昂贵的计算和批量处理请求很有用，并且与外部的工作API无缝地融合。</p><details class="mcp-en"><summary>英文对照</summary><p>Tasks are useful for representing expensive computations and batch processing requests, and integrate seamlessly with external job APIs.</p></details><h2 id="定义" tabindex="-1">定义 <a class="header-anchor" href="#定义" aria-label="Permalink to &quot;定义&quot;">​</a></h2><p>任务代表方为&quot;请求方&quot;或&quot;收信方&quot;，定义如下：1.</p><details class="mcp-en"><summary>英文对照</summary><p>Tasks represent parties as either &quot;requestors&quot; or &quot;receivers,&quot; defined as follows:</p></details><ul><li>请求人：任务解除请求的发送人。 这可以是客户端，也可以是服务器——也可以是创建任务。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Requestor: The sender of a task-augmented request. This can be the client or the server — either can create tasks.</p></details><ul><li>接收者：接受任务请求者，以及执行任务的实体。 这可以是客户端或服务器——要么可以接收和执行任务。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Receiver: The receiver of a task-augmented request, and the entity executing the task. This can be the client or the server — either can receive and execute tasks.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>任务的设计是按请求者驱动的，请求者负责增加请求，并负责对这些任务的结果进行投票;同时，接收者严格控制要求(如果有的话)支持基于任务的执行，并管理这些任务的生命周期。</p><details class="mcp-en"><summary>英文对照</summary><p>Tasks are designed to be requestor-driven - requestors are responsible for augmenting requests with tasks and for polling for the results of those tasks; meanwhile, receivers tightly control which requests (if any) support task-based execution and manages the lifecycles of those tasks.</p></details><p>这种由请求者驱动的方法确保了确定性的响应处理，并能够形成复杂的模式，例如发出同时提出的请求，只有请求者有充足的背景来协调。</p><details class="mcp-en"><summary>英文对照</summary><p>This requestor-driven approach ensures deterministic response handling and enables sophisticated patterns such as dispatching concurrent requests, which only the requestor has sufficient context to orchestrate.</p></details><p>执行可以自由地通过任何适合其需要的接口模式来暴露任务——协议本身并没有授权任何特定的用户交互模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose tasks through any interface pattern that suits their needs — the protocol itself does not mandate any specific user interaction model.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持任务解除请求的服务器和客户端 必须 在初始化过程中声明一个 <code>tasks</code> 能力。 <code>tasks</code> 能力按请求类别结构，布尔属性表示哪些具体请求类型支持任务增强。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers and clients that support task-augmented requests MUST declare a \`tasks\` capability during initialization. The \`tasks\` capability is structured by request category, with boolean properties indicating which specific request types support task augmentation.</p></details><h3 id="服务器能力" tabindex="-1">服务器能力 <a class="header-anchor" href="#服务器能力" aria-label="Permalink to &quot;服务器能力&quot;">​</a></h3><p>服务器声明是否支持任务，如果支持，哪些服务器端的请求可以随任务而扩充。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers declare if they support tasks, and if so, which server-side requests can be augmented with tasks.</p></details><table tabindex="0"><thead><tr><th>能力<br><small>Capability</small></th><th>说明<br><small>Description</small></th></tr></thead><tbody><tr><td><code>tasks.list</code></td><td>服务器支持 <code>tasks/list</code> 操作<br><small>Server supports the tasks/list operation</small></td></tr><tr><td><code>tasks.cancel</code></td><td>服务器支持 <code>tasks/cancel</code> 操作<br><small>Server supports the tasks/cancel operation</small></td></tr><tr><td><code>tasks.requests.tools.call</code></td><td>服务器支持任务调试 <code>tools/call</code> 请求<br><small>Server supports task-augmented tools/call requests</small></td></tr></tbody></table><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;tasks&quot;: {
      &quot;list&quot;: {},
      &quot;cancel&quot;: {},
      &quot;requests&quot;: {
        &quot;tools&quot;: {
          &quot;call&quot;: {}
        }
      }
    }
  }
}</code></pre><h3 id="客户能力" tabindex="-1">客户能力 <a class="header-anchor" href="#客户能力" aria-label="Permalink to &quot;客户能力&quot;">​</a></h3><p>客户端声明是否支持任务，如果支持，哪些客户端请求可以以任务加长。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients declare if they support tasks, and if so, which client-side requests can be augmented with tasks.</p></details><table tabindex="0"><thead><tr><th>能力<br><small>Capability</small></th><th>说明<br><small>Description</small></th></tr></thead><tbody><tr><td><code>tasks.list</code></td><td>客户端支持 <code>tasks/list</code> 操作<br><small>Client supports the tasks/list operation</small></td></tr><tr><td><code>tasks.cancel</code></td><td>客户端支持 <code>tasks/cancel</code> 操作<br><small>Client supports the tasks/cancel operation</small></td></tr><tr><td><code>tasks.requests.sampling.createMessage</code></td><td>客户端支持任务执行 <code>sampling/createMessage</code> 请求<br><small>Client supports task-augmented sampling/createMessage requests</small></td></tr><tr><td><code>tasks.requests.elicitation.create</code></td><td>客户端支持任务执行 <code>elicitation/create</code> 请求<br><small>Client supports task-augmented elicitation/create requests</small></td></tr></tbody></table><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;tasks&quot;: {
      &quot;list&quot;: {},
      &quot;cancel&quot;: {},
      &quot;requests&quot;: {
        &quot;sampling&quot;: {
          &quot;createMessage&quot;: {}
        },
        &quot;elicitation&quot;: {
          &quot;create&quot;: {}
        }
      }
    }
  }
}</code></pre><h3 id="能力谈判" tabindex="-1">能力谈判 <a class="header-anchor" href="#能力谈判" aria-label="Permalink to &quot;能力谈判&quot;">​</a></h3><p>在初始化阶段，双方交换 <code>tasks</code> 个能力，以确定哪些行动支持基于任务的执行。 请求者 应该 只有在接收者已经宣布了相应的能力时，才通过任务来增强请求。</p><details class="mcp-en"><summary>英文对照</summary><p>During the initialization phase, both parties exchange their \`tasks\` capabilities to establish which operations support task-based execution. Requestors SHOULD only augment requests with a task if the corresponding capability has been declared by the receiver.</p></details><p>例如，如果服务器的能力包括 <code>tasks.requests.tools.call: {}</code> ，那么客户端可能会通过任务来增强 <code>tools/call</code> 请求。 如果客户端的能力包括 <code>tasks.requests.sampling.createMessage: {}</code> ，那么服务器可能会通过任务来增加 <code>sampling/createMessage</code> 请求。</p><details class="mcp-en"><summary>英文对照</summary><p>For example, if a server&#39;s capabilities include \`tasks.requests.tools.call: {}\`, then clients may augment \`tools/call\` requests with a task. If a client&#39;s capabilities include \`tasks.requests.sampling.createMessage: {}\`, then servers may augment \`sampling/createMessage\` requests with a task.</p></details><p>如果 <code>capabilities.tasks</code> 没有定义，对等方 不应 试图在请求中创建任务。</p><details class="mcp-en"><summary>英文对照</summary><p>If \`capabilities.tasks\` is not defined, the peer SHOULD NOT attempt to create tasks during requests.</p></details><p><code>capabilities.tasks.requests</code> 中的一套能力是详尽无遗的。 如果请求类型不存在，则不支持任务解除。</p><details class="mcp-en"><summary>英文对照</summary><p>The set of capabilities in \`capabilities.tasks.requests\` is exhaustive. If a request type is not present, it does not support task-augmentation.</p></details><p><code>capabilities.tasks.list</code> 控制是否 <code>tasks/list</code> 操作得到党的支持。</p><details class="mcp-en"><summary>英文对照</summary><p>\`capabilities.tasks.list\` controls if the \`tasks/list\` operation is supported by the party.</p></details><p><code>capabilities.tasks.cancel</code> 控制是否 <code>tasks/cancel</code> 操作得到党的支持。</p><details class="mcp-en"><summary>英文对照</summary><p>\`capabilities.tasks.cancel\` controls if the \`tasks/cancel\` operation is supported by the party.</p></details><h3 id="工具级谈判" tabindex="-1">工具级谈判 <a class="header-anchor" href="#工具级谈判" aria-label="Permalink to &quot;工具级谈判&quot;">​</a></h3><p>为了任务强化，对工具调用给予特别考虑。 在 <code>tools/list</code> 的结果中，工具通过 <code>execution.taskSupport</code> 声明对任务的支持，如果存在，其值可以达到 <code>&quot;required&quot;</code> , <code>&quot;optional&quot;</code> ，或 <code>&quot;forbidden&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Tool calls are given special consideration for the purpose of task augmentation. In the result of \`tools/list\`, tools declare support for tasks via \`execution.taskSupport\`, which if present can have a value of \`&quot;required&quot;\`, \`&quot;optional&quot;\`, or \`&quot;forbidden&quot;\`.</p></details><p>依此规则，这应解释为除能力外还有精细的分层：</p><details class="mcp-en"><summary>英文对照</summary><p>This is to be interpreted as a fine-grained layer in addition to capabilities, following these rules:</p></details><ol><li>如果服务器的能力不包括 <code>tasks.requests.tools.call</code> ，那么客户端 不得 试图在该服务器的工具上使用任务增强，而不管 <code>execution.taskSupport</code> 值。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. If a server&#39;s capabilities do not include \`tasks.requests.tools.call\`, then clients MUST NOT attempt to use task augmentation on that server&#39;s tools, regardless of the \`execution.taskSupport\` value.</p></details><ol><li>如果服务器的能力包括 <code>tasks.requests.tools.call</code> ，那么客户端会考虑 <code>execution.taskSupport</code> 的值，并相应处理：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. If a server&#39;s capabilities include \`tasks.requests.tools.call\`, then clients consider the value of \`execution.taskSupport\`, and handle it accordingly:</p></details><ol><li>如果 <code>execution.taskSupport</code> 不存在或 <code>&quot;forbidden&quot;</code> ，客户 不得 试图将工具作为任务来引用。 服务器 应该 如果客户端试图这样做，则返回一个 <code>-32601</code> (找不到方法)错误。 这是默认行为。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. If \`execution.taskSupport\` is not present or \`&quot;forbidden&quot;\`, clients MUST NOT attempt to invoke the tool as a task. Servers SHOULD return a \`-32601\` (Method not found) error if a client attempts to do so. This is the default behavior.</p></details><ol><li>如果 <code>execution.taskSupport</code> 是 <code>&quot;optional&quot;</code> ，客户 可以 会调用工具作为任务或作为正常请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. If \`execution.taskSupport\` is \`&quot;optional&quot;\`, clients MAY invoke the tool as a task or as a normal request.</p></details><ol><li>如果 <code>execution.taskSupport</code> 是 <code>&quot;required&quot;</code> ，客户 必须 调用工具作为任务。 服务器 必须 如果客户端不尝试这样做，则返回一个 <code>-32601</code> (找不到方法)错误。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. If \`execution.taskSupport\` is \`&quot;required&quot;\`, clients MUST invoke the tool as a task. Servers MUST return a \`-32601\` (Method not found) error if a client does not attempt to do so.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="创建任务" tabindex="-1">创建任务 <a class="header-anchor" href="#创建任务" aria-label="Permalink to &quot;创建任务&quot;">​</a></h3><p>任务响应请求遵循与正常请求不同的两阶段响应模式：</p><details class="mcp-en"><summary>英文对照</summary><p>Task-augmented requests follow a two-phase response pattern that differs from normal requests:</p></details><ul><li>正常请求：服务器直接处理请求并返回实际操作结果。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Normal requests: The server processes the request and returns the actual operation result directly.</p></details><ul><li>任务响应请求：服务器接受请求并立即返回一个 <code>CreateTaskResult</code> 包含任务数据。 实际操作结果在任务完成后通过 <code>tasks/result</code> 稍后可获得。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Task-augmented requests: The server accepts the request and immediately returns a \`CreateTaskResult\` containing task data. The actual operation result becomes available later through \`tasks/result\` after the task completes.</p></details><p>要创建任务，请求者会随请求参数中包含的 <code>task</code> 字段发送请求。 请求者 可以 包括一个 <code>ttl</code> 值，表示自创建以来所期望的任务寿命(毫秒).</p><details class="mcp-en"><summary>英文对照</summary><p>To create a task, requestors send a request with the \`task\` field included in the request params. Requestors MAY include a \`ttl\` value indicating the desired task lifetime duration (in milliseconds) since its creation.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;city&quot;: &quot;New York&quot;
    },
    &quot;task&quot;: {
      &quot;ttl&quot;: 60000
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;task&quot;: {
      &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;,
      &quot;status&quot;: &quot;working&quot;,
      &quot;statusMessage&quot;: &quot;The operation is now in progress.&quot;,
      &quot;createdAt&quot;: &quot;2025-11-25T10:30:00Z&quot;,
      &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:40:00Z&quot;,
      &quot;ttl&quot;: 60000,
      &quot;pollInterval&quot;: 5000
    }
  }
}</code></pre><p>当接收者接受任务强化请求时，它返回一个 <code>CreateTaskResult</code> 包含任务数据。 答复中不包括实际操作结果。 实际结果(如工具结果 <code>tools/call</code> )在任务完成后只能通过 <code>tasks/result</code> 获得。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>When a receiver accepts a task-augmented request, it returns a \`CreateTaskResult\` containing task data. The response does not include the actual operation result. The actual result (e.g., tool result for \`tools/call\`) becomes available only through \`tasks/result\` after the task completes.</p></details><p><strong>说明</strong></p><p>当响应一个 <code>tools/call</code> 请求创建任务时，宿主应用可能希望在执行任务时将控制器返回到模型中。 这使得模型能够在等待任务完成的同时继续处理其他请求或进行额外工作。</p><details class="mcp-en"><summary>英文对照</summary><p>When a task is created in response to a \`tools/call\` request, host applications may wish to return control to the model while the task is executing. This allows the model to continue processing other requests or perform additional work while waiting for the task to complete.</p></details><p>为了支持这种模式，服务器可以在 <code>CreateTaskResult</code> 的 <code>_meta</code> 字段提供可选 <code>io.modelcontextprotocol/model-immediate-response</code> 键。 此键值应为串，意在作为即时工具传递到模型中。 如果服务器不提供此字段，宿主应用可以回落到自己的预定义消息。</p><details class="mcp-en"><summary>英文对照</summary><p>To support this pattern, servers can provide an optional \`io.modelcontextprotocol/model-immediate-response\` key in the \`_meta\` field of the \`CreateTaskResult\`. The value of this key should be a string intended to be passed as an immediate tool result to the model. If a server does not provide this field, the host application can fall back to its own predefined message.</p></details><p>这一指南不具约束力，是临时逻辑，旨在说明具体使用情况。 这种行为在未来的协议版本中可能正式化或修改为 <code>CreateTaskResult</code> 的一部分。</p><details class="mcp-en"><summary>英文对照</summary><p>This guidance is non-binding and is provisional logic intended to account for the specific use case. This behavior may be formalized or modified as part of \`CreateTaskResult\` in future protocol versions.</p></details><h3 id="获取任务" tabindex="-1">获取任务 <a class="header-anchor" href="#获取任务" aria-label="Permalink to &quot;获取任务&quot;">​</a></h3><p><strong>说明</strong></p><p>在 Streamable HTTP (SSE) 传输中，客户端 可以 与服务器随时响应 <code>tasks/get</code> 请求而打开的SSE流断开。</p><details class="mcp-en"><summary>英文对照</summary><p>In the Streamable HTTP (SSE) transport, clients MAY disconnect from an SSE stream opened by the server in response to a \`tasks/get\` request at any time.</p></details><p>虽然本说明没有规定SSE流的具体用途，但所有实施 必须 都继续遵守现有的 Streamable HTTP 传输规范。</p><details class="mcp-en"><summary>英文对照</summary><p>While this note is not prescriptive regarding the specific usage of SSE streams, all implementations MUST continue to comply with the existing Streamable HTTP transport specification.</p></details><p>请求人通过发送 <code>tasks/get</code> 请求来进行任务完成的民意调查。 应该 请求者在决定投票频率时尊重答复中提供的 <code>pollInterval</code> .</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Requestors poll for task completion by sending \`tasks/get\` requests. Requestors SHOULD respect the \`pollInterval\` provided in responses when determining polling frequency.</p></details><p>请求者 应该 继续投票，直到任务达到终端状态( <code>completed</code> , <code>failed</code> ，或 <code>cancelled</code> )，或遇到 <code>input_required</code> 状态。 请注意，引用 <code>tasks/result</code> 并不意味着请求者需要停止投票 - 请求者 应该 如果不积极等待 <code>tasks/result</code> 完成，则通过 <code>tasks/get</code> 继续投票任务状态。</p><p><a href="https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/tasks#input-required-status" target="_blank" rel="noreferrer">input_required</a></p><details class="mcp-en"><summary>英文对照</summary><p>Requestors SHOULD continue polling until the task reaches a terminal status (\`completed\`, \`failed\`, or \`cancelled\`), or until encountering the \`input_required\` status. Note that invoking \`tasks/result\` does not imply that the requestor needs to stop polling - requestors SHOULD continue polling the task status via \`tasks/get\` if they are not actively waiting for \`tasks/result\` to complete.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;tasks/get&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;result&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;,
    &quot;status&quot;: &quot;working&quot;,
    &quot;statusMessage&quot;: &quot;The operation is now in progress.&quot;,
    &quot;createdAt&quot;: &quot;2025-11-25T10:30:00Z&quot;,
    &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:40:00Z&quot;,
    &quot;ttl&quot;: 30000,
    &quot;pollInterval&quot;: 5000
  }
}</code></pre><h3 id="获取任务结果" tabindex="-1">获取任务结果 <a class="header-anchor" href="#获取任务结果" aria-label="Permalink to &quot;获取任务结果&quot;">​</a></h3><p><strong>说明</strong></p><p>在 Streamable HTTP (SSE) 传输中，客户端 可以 与服务器随时响应 <code>tasks/result</code> 请求而打开的SSE流断开。</p><details class="mcp-en"><summary>英文对照</summary><p>In the Streamable HTTP (SSE) transport, clients MAY disconnect from an SSE stream opened by the server in response to a \`tasks/result\` request at any time.</p></details><p>虽然本说明没有规定SSE流的具体用途，但所有实施 必须 都继续遵守现有的 Streamable HTTP 传输规范。</p><details class="mcp-en"><summary>英文对照</summary><p>While this note is not prescriptive regarding the specific usage of SSE streams, all implementations MUST continue to comply with the existing Streamable HTTP transport specification.</p></details><p>任务完成后，通过 <code>tasks/result</code> 检索操作结果。 这与最初 <code>CreateTaskResult</code> 的回复不同，该回复只包含任务数据。 结果结构与最初的请求类型(如 <code>CallToolResult</code> for <code>tools/call</code> )相匹配。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>After a task completes the operation result is retrieved via \`tasks/result\`. This is distinct from the initial \`CreateTaskResult\` response, which contains only task data. The result structure matches the original request type (e.g., \`CallToolResult\` for \`tools/call\`).</p></details><p>要获取完成的任务的结果，请求者可以发送 <code>tasks/result</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve the result of a completed task, requestors can send a \`tasks/result\` request:</p></details><p>虽然 <code>tasks/result</code> 在任务达到终端状态前的块块，请求者如果没有积极阻拦等待结果，比如他们先前的 <code>tasks/result</code> 请求失败或被取消，可以平行通过 <code>tasks/get</code> 继续投票。 这允许请求者在任务执行时，甚至在引用 <code>tasks/result</code> 之后，监视状态变化或显示进度更新。</p><details class="mcp-en"><summary>英文对照</summary><p>While \`tasks/result\` blocks until the task reaches a terminal status, requestors can continue polling via \`tasks/get\` in parallel if they are not actively blocked waiting for the result, such as if their previous \`tasks/result\` request failed or was cancelled. This allows requestors to monitor status changes or display progress updates while the task executes, even after invoking \`tasks/result\`.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;method&quot;: &quot;tasks/result&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;result&quot;: {
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Current weather in New York:\\nTemperature: 72°F\\nConditions: Partly cloudy&quot;
      }
    ],
    &quot;isError&quot;: false,
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/related-task&quot;: {
        &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;
      }
    }
  }
}</code></pre><h3 id="任务状态通知" tabindex="-1">任务状态通知 <a class="header-anchor" href="#任务状态通知" aria-label="Permalink to &quot;任务状态通知&quot;">​</a></h3><p>当任务状态发生变化时，接收者 可以 发出 <code>notifications/tasks/status</code> 通知，将变化通知请求者。 该通知包括全部任务状态。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>When a task status changes, receivers MAY send a \`notifications/tasks/status\` notification to inform the requestor of the change. This notification includes the full task state.</p></details><p>通知：</p><details class="mcp-en"><summary>英文对照</summary><p>Notification:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/tasks/status&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;,
    &quot;status&quot;: &quot;completed&quot;,
    &quot;createdAt&quot;: &quot;2025-11-25T10:30:00Z&quot;,
    &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:50:00Z&quot;,
    &quot;ttl&quot;: 60000,
    &quot;pollInterval&quot;: 5000
  }
}</code></pre><p>通知包括完整的 <code>Task</code> 对象，包括更新的 <code>status</code> 和 <code>statusMessage</code> (如果有的话)。 这允许请求者访问完整的任务状态，而不提出额外的 <code>tasks/get</code> 请求。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>The notification includes the full \`Task\` object, including the updated \`status\` and \`statusMessage\` (if present). This allows requestors to access the complete task state without making an additional \`tasks/get\` request.</p></details><p>请求者 不得 依赖于收到此通知，因为它是可选的。 接收者不需要发送状态通知，可能只选择发送到特定状态过渡。 请求者 应该 继续通过 <code>tasks/get</code> 进行民意调查，以确保他们收到最新状态。</p><details class="mcp-en"><summary>英文对照</summary><p>Requestors MUST NOT rely on receiving this notifications, as it is optional. Receivers are not required to send status notifications and may choose to only send them for certain status transitions. Requestors SHOULD continue to poll via \`tasks/get\` to ensure they receive status updates.</p></details><h3 id="列出任务" tabindex="-1">列出任务 <a class="header-anchor" href="#列出任务" aria-label="Permalink to &quot;列出任务&quot;">​</a></h3><p>要获取任务列表，请求者可以发送 <code>tasks/list</code> 请求。 此操作支持 pagination.</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve a list of tasks, requestors can send a \`tasks/list\` request. This operation supports pagination.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 5,
  &quot;method&quot;: &quot;tasks/list&quot;,
  &quot;params&quot;: {
    &quot;cursor&quot;: &quot;optional-cursor-value&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 5,
  &quot;result&quot;: {
    &quot;tasks&quot;: [
      {
        &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;,
        &quot;status&quot;: &quot;working&quot;,
        &quot;createdAt&quot;: &quot;2025-11-25T10:30:00Z&quot;,
        &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:40:00Z&quot;,
        &quot;ttl&quot;: 30000,
        &quot;pollInterval&quot;: 5000
      },
      {
        &quot;taskId&quot;: &quot;abc123-def456-ghi789&quot;,
        &quot;status&quot;: &quot;completed&quot;,
        &quot;createdAt&quot;: &quot;2025-11-25T09:15:00Z&quot;,
        &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:40:00Z&quot;,
        &quot;ttl&quot;: 60000
      }
    ],
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;
  }
}</code></pre><h3 id="取消任务" tabindex="-1">取消任务 <a class="header-anchor" href="#取消任务" aria-label="Permalink to &quot;取消任务&quot;">​</a></h3><p>要明确取消一项任务，请求者可以发送 <code>tasks/cancel</code> 请求。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>To explicitly cancel a task, requestors can send a \`tasks/cancel\` request.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 6,
  &quot;method&quot;: &quot;tasks/cancel&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 6,
  &quot;result&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;,
    &quot;status&quot;: &quot;cancelled&quot;,
    &quot;statusMessage&quot;: &quot;The task was cancelled by request.&quot;,
    &quot;createdAt&quot;: &quot;2025-11-25T10:30:00Z&quot;,
    &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:40:00Z&quot;,
    &quot;ttl&quot;: 30000,
    &quot;pollInterval&quot;: 5000
  }
}</code></pre><h2 id="行为要求" tabindex="-1">行为要求 <a class="header-anchor" href="#行为要求" aria-label="Permalink to &quot;行为要求&quot;">​</a></h2><p>这些要求适用于支持接受任务请求的所有各方。</p><details class="mcp-en"><summary>英文对照</summary><p>These requirements apply to all parties that support receiving task-augmented requests.</p></details><h3 id="任务支持和处理" tabindex="-1">任务支持和处理 <a class="header-anchor" href="#任务支持和处理" aria-label="Permalink to &quot;任务支持和处理&quot;">​</a></h3><ol><li>无法声明请求类型任务能力的接收器 必须 通常处理该类型的请求，如果存在的话，则忽略任何任务增强元数据。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers that do not declare the task capability for a request type MUST process requests of that type normally, ignoring any task-augmentation metadata if present.</p></details><ol><li>声明请求类型任务能力的接收者 可以 返回非任务响应请求的错误，要求请求者使用任务增强。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers that declare the task capability for a request type MAY return an error for non-task-augmented requests, requiring requestors to use task augmentation.</p></details><h3 id="任务标识要求" tabindex="-1">任务标识要求 <a class="header-anchor" href="#任务标识要求" aria-label="Permalink to &quot;任务标识要求&quot;">​</a></h3><ol><li>任务ID 必须 是一个字符串值。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Task IDs MUST be a string value.</p></details><ol><li>任务ID 必须 由接收器在创建任务时生成。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Task IDs MUST be generated by the receiver when creating a task.</p></details><ol><li>任务ID 必须 在接收器控制的所有任务中都是独一无二的。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Task IDs MUST be unique among all tasks controlled by the receiver.</p></details><h3 id="任务周期" tabindex="-1">任务周期 <a class="header-anchor" href="#任务周期" aria-label="Permalink to &quot;任务周期&quot;">​</a></h3><ol><li>任务 必须 创建时开始于 <code>working</code> 状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Tasks MUST begin in the \`working\` status when created.</p></details><ol><li>接收者 必须 仅通过下列有效路径完成过渡任务：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST only transition tasks through the following valid paths:</p></details><ol><li><code>working</code> :可以移动到 <code>input_required</code> , <code>completed</code> , <code>failed</code> ，或 <code>cancelled</code> .</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. From \`working\`: may move to \`input_required\`, \`completed\`, \`failed\`, or \`cancelled\`</p></details><ol><li><code>input_required</code> :可以移动到 <code>working</code> , <code>completed</code> , <code>failed</code> ，或 <code>cancelled</code> .</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. From \`input_required\`: may move to \`working\`, \`completed\`, \`failed\`, or \`cancelled\`</p></details><ol><li>任务带有 <code>completed</code> , <code>failed</code> ，或 <code>cancelled</code> 状态处于终端状态， 不得 向任何其他状态过渡</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Tasks with a \`completed\`, \`failed\`, or \`cancelled\` status are in a terminal state and MUST NOT transition to any other status</p></details><p>任务状态状态图：</p><details class="mcp-en"><summary>英文对照</summary><p>Task Status State Diagram:</p></details><p><em>mermaid</em></p><pre><code>stateDiagram-v2
    [*] --&gt; working

    working --&gt; input_required
    working --&gt; terminal

    input_required --&gt; working
    input_required --&gt; terminal

    terminal --&gt; [*]

    note right of terminal
        Terminal states:
        • completed
        • failed
        • cancelled
    end note</code></pre><h3 id="需要输入" tabindex="-1">需要输入 <a class="header-anchor" href="#需要输入" aria-label="Permalink to &quot;需要输入&quot;">​</a></h3><p><strong>说明</strong></p><p>随着 Streamable HTTP (SSE) 传输，服务器在发送响应消息后经常关闭SSE流，这可能导致后续任务消息所使用的流模糊。</p><details class="mcp-en"><summary>英文对照</summary><p>With the Streamable HTTP (SSE) transport, servers often close SSE streams after delivering a response message, which can lead to ambiguity regarding the stream used for subsequent task messages.</p></details><p>服务器可以通过将消息排入客户端来处理，将与任务相关的消息与其他响应一起排入侧通道。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers can handle this by enqueueing messages to the client to side-channel task-related messages alongside other responses.</p></details><p>服务器在任务投票和结果检索时可以灵活地管理SSE流，客户端 应该 期望消息会被发送到任何SSE流，包括HTTP GET流。 一种可能的办法是维持 <code>tasks/result</code> 的SSE流(见关于 <code>input_required</code> 状况的说明)。 在可能的情况下，服务器 不应 升级为SSE流，以响应 <code>tasks/get</code> 请求，因为客户端已经表示它希望对结果进行民意调查。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers have flexibility in how they manage SSE streams during task polling and result retrieval, and clients SHOULD expect messages to be delivered on any SSE stream, including the HTTP GET stream. One possible approach is maintaining an SSE stream on \`tasks/result\` (see notes on the \`input_required\` status). Where possible, servers SHOULD NOT upgrade to an SSE stream in response to a \`tasks/get\` request, as the client has indicated it wishes to poll for a result.</p></details><p>虽然本说明没有规定SSE流的具体用途，但所有实施 必须 都继续遵守现有的 Streamable HTTP 传输规范。</p><details class="mcp-en"><summary>英文对照</summary><p>While this note is not prescriptive regarding the specific usage of SSE streams, all implementations MUST continue to comply with the existing Streamable HTTP transport specification.</p></details><ol><li>当任务接收器为请求者收到完成任务所必需的消息时，接收器 应该 将任务移到 <code>input_required</code> 状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. When the task receiver has messages for the requestor that are necessary to complete the task, the receiver SHOULD move the task to the \`input_required\` status.</p></details><ol><li>接收器 必须 在请求中包括 <code>io.modelcontextprotocol/related-task</code> 元数据，将其与任务联系起来。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The receiver MUST include the \`io.modelcontextprotocol/related-task\` metadata in the request to associate it with the task.</p></details><ol><li>当请求者遇到 <code>input_required</code> 状态时，它 应该 先发制人地呼唤 <code>tasks/result</code> .</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. When the requestor encounters the \`input_required\` status, it SHOULD preemptively call \`tasks/result\`.</p></details><ol><li>当接收器收到所有需要的输入时，任务 应该 从 <code>input_required</code> 状态中过渡(通常会回到 <code>working</code> ).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. When the receiver receives all required input, the task SHOULD transition out of \`input_required\` status (typically back to \`working\`).</p></details><h3 id="ttl-和资源管理" tabindex="-1">TTL 和资源管理 <a class="header-anchor" href="#ttl-和资源管理" aria-label="Permalink to &quot;TTL 和资源管理&quot;">​</a></h3><ol><li>接收器 必须 在所有任务响应中都包含一个 <code>createdAt</code> ISO 8601格式的时间戳，以指示任务创建的时间。</li></ol><p><a href="https://datatracker.ietf.org/doc/html/rfc3339#section-5" target="_blank" rel="noreferrer">ISO 8601</a></p><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include a \`createdAt\` ISO 8601-formatted timestamp in all task responses to indicate when the task was created.</p></details><ol><li>必须 接收器在所有任务响应中包含一个 <code>lastUpdatedAt</code> ISO 8601格式的时间戳，以表示任务最后一次更新的时间。</li></ol><p><a href="https://datatracker.ietf.org/doc/html/rfc3339#section-5" target="_blank" rel="noreferrer">ISO 8601</a></p><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include a \`lastUpdatedAt\` ISO 8601-formatted timestamp in all task responses to indicate when the task was last updated.</p></details><ol><li>接收器 可以 超过请求的 <code>ttl</code> 持续时间。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY override the requested \`ttl\` duration.</p></details><ol><li>必须 接收者在 <code>tasks/get</code> 回复中包括实际 <code>ttl</code> 持续时间(或 <code>null</code> 无限制).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include the actual \`ttl\` duration (or \`null\` for unlimited) in \`tasks/get\` responses.</p></details><ol><li>在任务 <code>ttl</code> 的寿命过后，接收者 可以 删除任务及其结果，而不论任务状态如何。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. After a task&#39;s \`ttl\` lifetime has elapsed, receivers MAY delete the task and its results, regardless of the task status.</p></details><ol><li>可以 接收者在 <code>tasks/get</code> 答复中包含一个 <code>pollInterval</code> 值(毫秒)，以建议投票间隔。 请求者 应该 在提供时尊重这一值。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY include a \`pollInterval\` value (in milliseconds) in \`tasks/get\` responses to suggest polling intervals. Requestors SHOULD respect this value when provided.</p></details><h3 id="结果检索" tabindex="-1">结果检索 <a class="header-anchor" href="#结果检索" aria-label="Permalink to &quot;结果检索&quot;">​</a></h3><ol><li>接受任务强化请求的接收者 必须 返回 a <code>CreateTaskResult</code> 作为响应。 此结果 应该 在接受任务后尽快返回。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers that accept a task-augmented request MUST return a \`CreateTaskResult\` as the response. This result SHOULD be returned as soon as possible after accepting the task.</p></details><ol><li>当接收者收到 <code>tasks/result</code> 关于终端状态下的任务的请求( <code>completed</code> , <code>failed</code> ，或 <code>cancelled</code> )，它 必须 返回基础请求的最终结果，无论该结果是否成功或 JSON-RPC 错误。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. When a receiver receives a \`tasks/result\` request for a task in a terminal status (\`completed\`, \`failed\`, or \`cancelled\`), it MUST return the final result of the underlying request, whether that is a successful result or a JSON-RPC error.</p></details><ol><li>当接收者收到 <code>tasks/result</code> 关于任务处于任何其他非终端状态( <code>working</code> 或 <code>input_required</code> )的请求时，它 必须 会屏蔽响应，直到任务达到终端状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. When a receiver receives a \`tasks/result\` request for a task in any other non-terminal status (\`working\` or \`input_required\`), it MUST block the response until the task reaches a terminal status.</p></details><ol><li>对于处于终端状态的任务，接收者 必须 从 <code>tasks/result</code> 返回确切的，基础请求会返回什么，无论这是成功的结果还是 JSON-RPC 错误。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. For tasks in a terminal status, receivers MUST return from \`tasks/result\` exactly what the underlying request would have returned, whether that is a successful result or a JSON-RPC error.</p></details><h3 id="将与任务相关的消息关联起来" tabindex="-1">将与任务相关的消息关联起来 <a class="header-anchor" href="#将与任务相关的消息关联起来" aria-label="Permalink to &quot;将与任务相关的消息关联起来&quot;">​</a></h3><ol><li>所有与任务相关的请求，通知，和回复 必须 都包含在其 <code>_meta</code> 字段中的 <code>io.modelcontextprotocol/related-task</code> 密钥，对象的值设定为 <code>taskId</code> 匹配相关任务ID.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. All requests, notifications, and responses related to a task MUST include the \`io.modelcontextprotocol/related-task\` key in their \`_meta\` field, with the value set to an object with a \`taskId\` matching the associated task ID.</p></details><ol><li>例如，一个诱导说，任务强化工具调用取决于 必须 与该工具调用任务共享相同的相关任务ID.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. For example, an elicitation that a task-augmented tool call depends on MUST share the same related task ID with that tool call&#39;s task.</p></details><ol><li>对于 <code>tasks/get</code> , <code>tasks/result</code> ，以及 <code>tasks/cancel</code> 操作，请求 必须 中的 <code>taskId</code> 参数，作为确定目标任务的真理来源。 请求者 不应 在这些请求中包括 <code>io.modelcontextprotocol/related-task</code> 元数据，如果支持RPC方法参数而存在，接收者 必须 忽略了这种元数据。 同样，对于 <code>tasks/get</code> , <code>tasks/list</code> ，以及 <code>tasks/cancel</code> 操作，接收器 不应 在结果信息中包含 <code>io.modelcontextprotocol/related-task</code> 元数据，因为 <code>taskId</code> 已经存在于响应结构中。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. For the \`tasks/get\`, \`tasks/result\`, and \`tasks/cancel\` operations, the \`taskId\` parameter in the request MUST be used as the source of truth for identifying the target task. Requestors SHOULD NOT include \`io.modelcontextprotocol/related-task\` metadata in these requests, and receivers MUST ignore such metadata if present in favor of the RPC method parameter. Similarly, for the \`tasks/get\`, \`tasks/list\`, and \`tasks/cancel\` operations, receivers SHOULD NOT include \`io.modelcontextprotocol/related-task\` metadata in the result messages, as the \`taskId\` is already present in the response structure.</p></details><h3 id="任务通知" tabindex="-1">任务通知 <a class="header-anchor" href="#任务通知" aria-label="Permalink to &quot;任务通知&quot;">​</a></h3><ol><li>可以 当任务状态发生变化时，接收者发送 <code>notifications/tasks/status</code> 通知。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MAY send \`notifications/tasks/status\` notifications when a task&#39;s status changes.</p></details><ol><li>请求者 不得 依赖于收到 <code>notifications/tasks/status</code> 通知，因为它是可选的。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Requestors MUST NOT rely on receiving the \`notifications/tasks/status\` notification, as it is optional.</p></details><ol><li>由于通知参数里已有任务 ID，发出 <code>notifications/tasks/status</code> 时不应附带 <code>io.modelcontextprotocol/related-task</code> 元数据。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. When sent, the \`notifications/tasks/status\` notification SHOULD NOT include the \`io.modelcontextprotocol/related-task\` metadata, as the task ID is already present in the notification parameters.</p></details><h3 id="任务进度通知" tabindex="-1">任务进度通知 <a class="header-anchor" href="#任务进度通知" aria-label="Permalink to &quot;任务进度通知&quot;">​</a></h3><p>任务响应请求支持进度说明中定义的进度通知。 最初请求中提供的 <code>progressToken</code> 在整个任务期内仍然有效。</p><details class="mcp-en"><summary>英文对照</summary><p>Task-augmented requests support progress notifications as defined in the progress specification. The \`progressToken\` provided in the initial request remains valid throughout the task lifetime.</p></details><h3 id="任务列表" tabindex="-1">任务列表 <a class="header-anchor" href="#任务列表" aria-label="Permalink to &quot;任务列表&quot;">​</a></h3><ol><li>应该 接收者使用光标的 pagining 来限制单个响应中返回的任务数量。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers SHOULD use cursor-based pagination to limit the number of tasks returned in a single response.</p></details><ol><li>必须 如果有更多的任务，接收者在响应中包含一个 <code>nextCursor</code> .</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST include a \`nextCursor\` in the response if more tasks are available.</p></details><ol><li>请求者 必须 将光标视为不透明的符号，而不是试图对其进行剖析或修改。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Requestors MUST treat cursors as opaque tokens and not attempt to parse or modify them.</p></details><ol><li>若请求方能通过 <code>tasks/get</code> 取回某项任务，就必须也能通过 <code>tasks/list</code> 取回该任务。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. If a task is retrievable via \`tasks/get\` for a requestor, it MUST be retrievable via \`tasks/list\` for that requestor.</p></details><h3 id="任务取消" tabindex="-1">任务取消 <a class="header-anchor" href="#任务取消" aria-label="Permalink to &quot;任务取消&quot;">​</a></h3><ol><li>接收者 必须 拒绝已经处于终端状态的任务( <code>completed</code> , <code>failed</code> ，或 <code>cancelled</code> )的取消请求，错误代码 <code>-32602</code> (无效参数).</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers MUST reject cancellation requests for tasks already in a terminal status (\`completed\`, \`failed\`, or \`cancelled\`) with error code \`-32602\` (Invalid params).</p></details><ol><li>收到有效的取消请求后，接收者 应该 试图停止任务执行， 必须 在发送响应前将任务过渡为 <code>cancelled</code> 状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Upon receiving a valid cancellation request, receivers SHOULD attempt to stop the task execution and MUST transition the task to \`cancelled\` status before sending the response.</p></details><ol><li>一旦任务取消，即使执行继续完成或失败，它 必须 仍然处于 <code>cancelled</code> 状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Once a task is cancelled, it MUST remain in \`cancelled\` status even if execution continues to completion or fails.</p></details><ol><li><code>tasks/cancel</code> 操作没有定义删除行为。 然而，接收者 可以 随时斟酌删除已取消的任务，包括在取消后立即或任务 <code>ttl</code> 到期后。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The \`tasks/cancel\` operation does not define deletion behavior. However, receivers MAY delete cancelled tasks at their discretion at any time, including immediately after cancellation or after the task \`ttl\` expires.</p></details><ol><li>不应 请求者依赖于被取消的任务保留到任何特定的时间，在取消之前应当检索任何需要的信息。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Requestors SHOULD NOT rely on cancelled tasks being retained for any specific duration and should retrieve any needed information before cancelling.</p></details><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><h3 id="基本任务周期" tabindex="-1">基本任务周期 <a class="header-anchor" href="#基本任务周期" aria-label="Permalink to &quot;基本任务周期&quot;">​</a></h3><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant C as Client (Requestor)
    participant S as Server (Receiver)
    Note over C,S: 1. Task Creation
    C-&gt;&gt;S: Request with task field (ttl)
    activate S
    S-&gt;&gt;C: CreateTaskResult (taskId, status: working, ttl, pollInterval)
    deactivate S
    Note over C,S: 2. Task Polling
    C-&gt;&gt;S: tasks/get (taskId)
    activate S
    S-&gt;&gt;C: working
    deactivate S
    Note over S: Task processing continues...
    C-&gt;&gt;S: tasks/get (taskId)
    activate S
    S-&gt;&gt;C: working
    deactivate S
    Note over S: Task completes
    C-&gt;&gt;S: tasks/get (taskId)
    activate S
    S-&gt;&gt;C: completed
    deactivate S
    Note over C,S: 3. Result Retrieval
    C-&gt;&gt;S: tasks/result (taskId)
    activate S
    S-&gt;&gt;C: Result content
    deactivate S
    Note over C,S: 4. Cleanup
    Note over S: After ttl period from creation, task is cleaned up</code></pre><h3 id="任务辅助工具调用-eliaction-name" tabindex="-1">任务辅助工具调用 Eliaction Name <a class="header-anchor" href="#任务辅助工具调用-eliaction-name" aria-label="Permalink to &quot;任务辅助工具调用 Eliaction Name&quot;">​</a></h3><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant U as User
    participant LLM
    participant C as Client (Requestor)
    participant S as Server (Receiver)

    Note over LLM,C: LLM initiates request
    LLM-&gt;&gt;C: Request operation

    Note over C,S: Client augments with task
    C-&gt;&gt;S: tools/call (ttl: 3600000)
    activate S
    S-&gt;&gt;C: CreateTaskResult (task-123, status: working)
    deactivate S

    Note over LLM,C: Client continues processing other requests&lt;br/&gt;while task executes in background
    LLM-&gt;&gt;C: Request other operation
    C-&gt;&gt;LLM: Other operation result

    Note over C,S: Client polls for status
    C-&gt;&gt;S: tasks/get (task-123)
    activate S
    S-&gt;&gt;C: working
    deactivate S

    Note over S: Server needs information from client&lt;br/&gt;Task moves to input_required

    Note over C,S: Client polls and discovers input_required
    C-&gt;&gt;S: tasks/get (task-123)
    activate S
    S-&gt;&gt;C: input_required
    deactivate S

    Note over C,S: Client opens result stream
    C-&gt;&gt;S: tasks/result (task-123)
    activate S
    S-&gt;&gt;C: elicitation/create (related-task: task-123)
    activate C
    C-&gt;&gt;U: Prompt user for input
    U-&gt;&gt;C: Provide information
    C-&gt;&gt;S: elicitation response (related-task: task-123)
    deactivate C
    deactivate S

    Note over C,S: Client closes result stream and resumes polling

    Note over S: Task continues processing...&lt;br/&gt;Task moves back to working

    C-&gt;&gt;S: tasks/get (task-123)
    activate S
    S-&gt;&gt;C: working
    deactivate S

    Note over S: Task completes

    Note over C,S: Client polls and discovers completion
    C-&gt;&gt;S: tasks/get (task-123)
    activate S
    S-&gt;&gt;C: completed
    deactivate S

    Note over C,S: Client retrieves final results
    C-&gt;&gt;S: tasks/result (task-123)
    activate S
    S-&gt;&gt;C: Result content
    deactivate S
    C-&gt;&gt;LLM: Process result

    Note over S: Results retained for ttl period from creation</code></pre><h3 id="任务强化抽样请求" tabindex="-1">任务强化抽样请求 <a class="header-anchor" href="#任务强化抽样请求" aria-label="Permalink to &quot;任务强化抽样请求&quot;">​</a></h3><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant U as User
    participant LLM
    participant C as Client (Receiver)
    participant S as Server (Requestor)

    Note over S: Server decides to initiate request

    Note over S,C: Server requests client operation (task-augmented)
    S-&gt;&gt;C: sampling/createMessage (ttl: 3600000)
    activate C
    C-&gt;&gt;S: CreateTaskResult (request-789, status: working)
    deactivate C

    Note over S: Server continues processing&lt;br/&gt;while waiting for result

    Note over S,C: Server polls for result
    S-&gt;&gt;C: tasks/get (request-789)
    activate C
    C-&gt;&gt;S: working
    deactivate C

    Note over C,U: Client may present request to user
    C-&gt;&gt;U: Review request
    U-&gt;&gt;C: Approve request

    Note over C,LLM: Client may involve LLM
    C-&gt;&gt;LLM: Request completion
    LLM-&gt;&gt;C: Return completion

    Note over C,U: Client may present result to user
    C-&gt;&gt;U: Review result
    U-&gt;&gt;C: Approve result

    Note over S,C: Server polls and discovers completion
    S-&gt;&gt;C: tasks/get (request-789)
    activate C
    C-&gt;&gt;S: completed
    deactivate C

    Note over S,C: Server retrieves result
    S-&gt;&gt;C: tasks/result (request-789)
    activate C
    C-&gt;&gt;S: Result content
    deactivate C

    Note over S: Server continues processing

    Note over C: Results retained for ttl period from creation</code></pre><h3 id="任务取消流程" tabindex="-1">任务取消流程 <a class="header-anchor" href="#任务取消流程" aria-label="Permalink to &quot;任务取消流程&quot;">​</a></h3><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant C as Client (Requestor)
    participant S as Server (Receiver)

    Note over C,S: 1. Task Creation
    C-&gt;&gt;S: tools/call (request ID: 42, ttl: 60000)
    activate S
    S-&gt;&gt;C: CreateTaskResult (task-123, status: working)
    deactivate S

    Note over C,S: 2. Task Processing
    C-&gt;&gt;S: tasks/get (task-123)
    activate S
    S-&gt;&gt;C: working
    deactivate S

    Note over C,S: 3. Client Cancellation
    Note over C: User requests cancellation
    C-&gt;&gt;S: tasks/cancel (taskId: task-123)
    activate S

    Note over S: Server stops execution (best effort)
    Note over S: Task moves to cancelled status

    S-&gt;&gt;C: Task (status: cancelled)
    deactivate S

    Note over C: Client receives confirmation

    Note over S: Server may delete task at its discretion</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="任务-1" tabindex="-1">任务 <a class="header-anchor" href="#任务-1" aria-label="Permalink to &quot;任务&quot;">​</a></h3><p>任务代表请求的执行状态。 任务状态包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A task represents the execution state of a request. The task state includes:</p></details><ul><li><code>taskId</code> :任务的独特标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`taskId\`: Unique identifier for the task</p></details><ul><li><code>status</code> :任务执行的现状</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`status\`: Current state of the task execution</p></details><ul><li><code>statusMessage</code> :描述当前状态的可选的可读人类信息(可以对任何状态，包括失败任务的错误细节，都存在)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`statusMessage\`: Optional human-readable message describing the current state (can be present for any status, including error details for failed tasks)</p></details><ul><li><code>createdAt</code> :任务创建时的ISO 8601倍戳</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`createdAt\`: ISO 8601 timestamp when the task was created</p></details><ul><li><code>ttl</code> :任务可能删除前创建时以毫秒计的时间</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ttl\`: Time in milliseconds from creation before task may be deleted</p></details><ul><li><code>pollInterval</code> :状态检查之间建议的时间(以毫秒计)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`pollInterval\`: Suggested time in milliseconds between status checks</p></details><ul><li><code>lastUpdatedAt</code> :任务状态最近一次更新时的ISO 8601倍戳</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`lastUpdatedAt\`: ISO 8601 timestamp when the task status was last updated</p></details><h3 id="任务状态" tabindex="-1">任务状态 <a class="header-anchor" href="#任务状态" aria-label="Permalink to &quot;任务状态&quot;">​</a></h3><p>任务可以分为以下状态之一：</p><details class="mcp-en"><summary>英文对照</summary><p>Tasks can be in one of the following states:</p></details><ul><li><code>working</code> :请求目前正在处理中。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`working\`: The request is currently being processed.</p></details><ul><li><code>input_required</code> :接收器需要请求者输入。 请求者应拨 <code>tasks/result</code> 以接收输入请求，即使任务尚未达到终端状态。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`input_required\`: The receiver needs input from the requestor. The requestor should call \`tasks/result\` to receive input requests, even though the task has not reached a terminal state.</p></details><ul><li><code>completed</code> :请求成功完成，结果可用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`completed\`: The request completed successfully and results are available.</p></details><ul><li><code>failed</code> :相关请求未能成功完成。 对于工具调用特别，这包括工具调用结果 <code>isError</code> 设定为真实的情况。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`failed\`: The associated request did not complete successfully. For tool calls specifically, this includes cases where the tool call result has \`isError\` set to true.</p></details><ul><li><code>cancelled</code> :请求在完成前被取消。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`cancelled\`: The request was cancelled before completion.</p></details><h3 id="任务参数" tabindex="-1">任务参数 <a class="header-anchor" href="#任务参数" aria-label="Permalink to &quot;任务参数&quot;">​</a></h3><p>当以任务执行方式对请求进行扩充时， <code>task</code> 字段包含在请求参数中：</p><details class="mcp-en"><summary>英文对照</summary><p>When augmenting a request with task execution, the \`task\` field is included in the request parameters:</p></details><p><em>json</em></p><pre><code>{
  &quot;task&quot;: {
    &quot;ttl&quot;: 60000
  }
}</code></pre><p>字段：</p><details class="mcp-en"><summary>英文对照</summary><p>Fields:</p></details><ul><li><code>ttl</code> (数字，可选):要求持续时间以毫秒计，以保留创建时的任务</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ttl\` (number, optional): Requested duration in milliseconds to retain task from creation</p></details><h3 id="相关任务元数据" tabindex="-1">相关任务元数据 <a class="header-anchor" href="#相关任务元数据" aria-label="Permalink to &quot;相关任务元数据&quot;">​</a></h3><p>所有与一项任务相关的请求、答复和通知 必须 都包含 <code>_meta</code> 中的 <code>io.modelcontextprotocol/related-task</code> 个关键词：</p><details class="mcp-en"><summary>英文对照</summary><p>All requests, responses, and notifications associated with a task MUST include the \`io.modelcontextprotocol/related-task\` key in \`_meta\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;io.modelcontextprotocol/related-task&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f320fe840&quot;
  }
}</code></pre><p>这些信息与它们在整个请求生命周期中的任务相关联。</p><details class="mcp-en"><summary>英文对照</summary><p>This associates messages with their originating task across the entire request lifecycle.</p></details><p>对于 <code>tasks/get</code> , <code>tasks/list</code> ，以及 <code>tasks/cancel</code> 操作，请求者和接收器 不应 ，将这个元数据包含在他们的信息中，因为 <code>taskId</code> 已经存在于信息结构中。 <code>tasks/result</code> 操作 必须 将这个元数据纳入其响应，因为结果结构本身并不包含任务ID.</p><details class="mcp-en"><summary>英文对照</summary><p>For the \`tasks/get\`, \`tasks/list\`, and \`tasks/cancel\` operations, requestors and receivers SHOULD NOT include this metadata in their messages, as the \`taskId\` is already present in the message structure. The \`tasks/result\` operation MUST include this metadata in its response, as the result structure itself does not contain the task ID.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>任务使用两个错误报告机制：</p><details class="mcp-en"><summary>英文对照</summary><p>Tasks use two error reporting mechanisms:</p></details><ol><li>协议错误：标准 JSON-RPC 协议级别问题错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors: Standard JSON-RPC errors for protocol-level issues</p></details><ol><li>任务执行错误：基本请求执行中的错误，通过任务状态报告</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Task Execution Errors: Errors in the underlying request execution, reported through task status</p></details><h3 id="协议错误" tabindex="-1">协议错误 <a class="header-anchor" href="#协议错误" aria-label="Permalink to &quot;协议错误&quot;">​</a></h3><p>接收器 必须 返回以下协议错误的标准 JSON-RPC 错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Receivers MUST return standard JSON-RPC errors for the following protocol error cases:</p></details><ul><li><code>tasks/get</code> , <code>tasks/result</code> ，或 <code>tasks/cancel</code> : <code>-32602</code> (无效参数)中无效或不存在 <code>taskId</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Invalid or nonexistent \`taskId\` in \`tasks/get\`, \`tasks/result\`, or \`tasks/cancel\`: \`-32602\` (Invalid params)</p></details><ul><li>无效或不存在光标在 <code>tasks/list</code> 中： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Invalid or nonexistent cursor in \`tasks/list\`: \`-32602\` (Invalid params)</p></details><ul><li>试图取消一个已经处于终端状态的任务： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Attempt to cancel a task already in a terminal status: \`-32602\` (Invalid params)</p></details><ul><li>内部错误： <code>-32603</code> (内部错误)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: \`-32603\` (Internal error)</p></details><p>此外，接收器 可以 还原以下错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Additionally, receivers MAY return the following errors:</p></details><p>-当接收者需要对该请求类型进行任务扩充时，不响应的任务请求： <code>-32600</code> (无效请求)</p><details class="mcp-en"><summary>英文对照</summary><p>- Non-task-augmented request when receiver requires task augmentation for that request type: \`-32600\` (Invalid request)</p></details><p>接收者 应该 提供信息性错误消息，以描述错误的原因。</p><details class="mcp-en"><summary>英文对照</summary><p>Receivers SHOULD provide informative error messages to describe the cause of errors.</p></details><p>实例：需要增加任务</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Task augmentation required</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32600,
    &quot;message&quot;: &quot;Task augmentation required for tools/call requests&quot;
  }
}</code></pre><p>示例：未找到任务</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Task not found</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 70,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Failed to retrieve task: Task not found&quot;
  }
}</code></pre><p>示例：任务过期</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Task expired</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 71,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Failed to retrieve task: Task has expired&quot;
  }
}</code></pre><p><strong>说明</strong></p><p>接收者不需要无限期地保留任务。 接收器返回一个错误，声明任务已经清除，无法找到它，这是一种符合规定的行为。</p><details class="mcp-en"><summary>英文对照</summary><p>Receivers are not required to retain tasks indefinitely. It is compliant behavior for a receiver to return an error stating the task cannot be found if it has purged an expired task.</p></details><p>示例：任务取消被拒绝( 已关闭)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Task cancellation rejected (already terminal)</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 74,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Cannot cancel task: already in terminal status &#39;completed&#39;&quot;
  }
}</code></pre><h3 id="任务执行错误" tabindex="-1">任务执行错误 <a class="header-anchor" href="#任务执行错误" aria-label="Permalink to &quot;任务执行错误&quot;">​</a></h3><p>当基础请求无法成功完成时，任务会移动到 <code>failed</code> 状态。 这包括 JSON-RPC 请求执行时的协议错误，或者在工具结果 <code>isError</code> 设定为真实时，专门用于工具调用。 <code>tasks/get</code> 响应 应该 包括一个 <code>statusMessage</code> 字段，其中包含关于故障的诊断信息。</p><details class="mcp-en"><summary>英文对照</summary><p>When the underlying request does not complete successfully, the task moves to the \`failed\` status. This includes JSON-RPC protocol errors during request execution, or for tool calls specifically, when the tool result has \`isError\` set to true. The \`tasks/get\` response SHOULD include a \`statusMessage\` field with diagnostic information about the failure.</p></details><p>示例：执行错误的任务</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Task with execution error</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;result&quot;: {
    &quot;taskId&quot;: &quot;786512e2-9e0d-44bd-8f29-789f820fe840&quot;,
    &quot;status&quot;: &quot;failed&quot;,
    &quot;createdAt&quot;: &quot;2025-11-25T10:30:00Z&quot;,
    &quot;lastUpdatedAt&quot;: &quot;2025-11-25T10:40:00Z&quot;,
    &quot;ttl&quot;: 30000,
    &quot;statusMessage&quot;: &quot;Tool execution failed: API rate limit exceeded&quot;
  }
}</code></pre><p>对于包装工具调用请求的任务，当工具结果 <code>isError</code> 设置为 <code>true</code> 时，任务应该达到 <code>failed</code> 状态。</p><details class="mcp-en"><summary>英文对照</summary><p>For tasks that wrap tool call requests, when the tool result has \`isError\` set to \`true\`, the task should reach \`failed\` status.</p></details><p><code>tasks/result</code> 端点返回的正是基本请求会返回的：</p><details class="mcp-en"><summary>英文对照</summary><p>The \`tasks/result\` endpoint returns exactly what the underlying request would have returned:</p></details><p>-如果基础请求导致 JSON-RPC 错误， <code>tasks/result</code> 必须 返回相同的 JSON-RPC 错误。</p><details class="mcp-en"><summary>英文对照</summary><p>- If the underlying request resulted in a JSON-RPC error, \`tasks/result\` MUST return that same JSON-RPC error.</p></details><p>-如果请求以 JSON-RPC 个答复完成， <code>tasks/result</code> 必须 返回包含该结果的成功的 JSON-RPC 个答复。</p><details class="mcp-en"><summary>英文对照</summary><p>- If the request completed with a JSON-RPC response, \`tasks/result\` MUST return a successful JSON-RPC response containing that result.</p></details><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><h3 id="任务隔离和访问控制" tabindex="-1">任务隔离和访问控制 <a class="header-anchor" href="#任务隔离和访问控制" aria-label="Permalink to &quot;任务隔离和访问控制&quot;">​</a></h3><p>任务ID是访问任务状态和结果的主要机制。 没有适当的访问控制，任何能够猜测或获得任务ID的一方都有可能获取敏感信息或操纵他们没有创造的任务。</p><details class="mcp-en"><summary>英文对照</summary><p>Task IDs are the primary mechanism for accessing task state and results. Without proper access controls, any party that can guess or obtain a task ID could potentially access sensitive information or manipulate tasks they did not create.</p></details><p>当提供授权背景时，接收器 必须 将任务与所述背景相挂钩。</p><details class="mcp-en"><summary>英文对照</summary><p>When an authorization context is provided, receivers MUST bind tasks to said context.</p></details><p>对所有应用来说，对背景具有约束力并不实际。 有的 MCP 服务器在未经授权的环境中运行，如单用户工具，或使用不支持授权的传输。 在这些情景中，接收者 应该 清楚地记录了这一限制，因为任何可以猜测任务ID的请求者都可以访问任务结果。 如果无法使用上下文约束，接收器 必须 生成加密安全的任务ID，并有足够的来防止猜测，并应考虑使用较短的TTL持续时间来减少曝光窗口。 此外，无法识别请求者 不应 的接收者宣布 <code>tasks.list</code> 能力，因为列出任务会让任何请求者看到任务元数据，而不管任务ID的entropy.</p><details class="mcp-en"><summary>英文对照</summary><p>Context-binding is not practical for all applications. Some MCP servers operate in environments without authorization, such as single-user tools, or use transports that don&#39;t support authorization. In these scenarios, receivers SHOULD document this limitation clearly, as task results may be accessible to any requestor that can guess the task ID. If context-binding is unavailable, receivers MUST generate cryptographically secure task IDs with enough entropy to prevent guessing and should consider using shorter TTL durations to reduce the exposure window. Furthermore, receivers that cannot identify requestors SHOULD NOT declare the \`tasks.list\` capability, as listing tasks would expose task metadata to any requestor regardless of task ID entropy.</p></details><p>如果有上下文约束，接收器 必须 拒绝 <code>tasks/get</code> , <code>tasks/result</code> ，以及 <code>tasks/cancel</code> 对不属于与请求者相同的授权上下文的任务的请求。 对于 <code>tasks/list</code> 请求，接收者 必须 确保返回的任务列表只包括与请求者的授权上下文相关的任务。</p><details class="mcp-en"><summary>英文对照</summary><p>If context-binding is available, receivers MUST reject \`tasks/get\`, \`tasks/result\`, and \`tasks/cancel\` requests for tasks that do not belong to the same authorization context as the requestor. For \`tasks/list\` requests, receivers MUST ensure the returned task list includes only tasks associated with the requestor&#39;s authorization context.</p></details><p>此外，接收者 应该 执行限制任务操作的费率，以防止拒绝服务和点数攻击。</p><details class="mcp-en"><summary>英文对照</summary><p>Additionally, receivers SHOULD implement rate limiting on task operations to prevent denial-of-service and enumeration attacks.</p></details><h3 id="资源管理" tabindex="-1">资源管理 <a class="header-anchor" href="#资源管理" aria-label="Permalink to &quot;资源管理&quot;">​</a></h3><ol><li>接收者 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers SHOULD:</p></details><ol><li>对每个请求者同时执行的任务实行限制</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Enforce limits on concurrent tasks per requestor</p></details><ol><li>执行最长 <code>ttl</code> 期限以防止无限期的资源保留</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Enforce maximum \`ttl\` durations to prevent indefinite resource retention</p></details><ol><li>及时清理过期的任务以释放资源</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Clean up expired tasks promptly to free resources</p></details><ol><li>最长文件支持 <code>ttl</code> 期限</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Document maximum supported \`ttl\` duration</p></details><ol><li>每位请求者最大并行任务文档</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Document maximum concurrent tasks per requestor</p></details><ol><li>监测资源使用情况并发出警报</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Implement monitoring and alerting for resource usage</p></details><h3 id="审计和日志记录" tabindex="-1">审计和日志记录 <a class="header-anchor" href="#审计和日志记录" aria-label="Permalink to &quot;审计和日志记录&quot;">​</a></h3><ol><li>接收者 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Receivers SHOULD:</p></details><ol><li>为审计目的建立、完成和检索日志</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Log task creation, completion, and retrieval events for audit purposes</p></details><ol><li>可用时在日志中包含认证上下文</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Include auth context in logs when available</p></details><ol><li>监测可疑模式(例如许多任务检查失败、投票过多)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Monitor for suspicious patterns (e.g., many failed task lookups, excessive polling)</p></details><ol><li>请求者 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Requestors SHOULD:</p></details><ol><li>记录任务周期事件以调试和审计目的</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Log task lifecycle events for debugging and audit purposes</p></details><ol><li>跟踪任务标识及其相关操作</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Track task IDs and their associated operations</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,446)])])}const h=t(r,[["render",i]]);export{m as __pageData,h as default};
