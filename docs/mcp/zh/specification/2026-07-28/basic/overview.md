---
title: "基础协议概览"
outline: 2
prev: false
next: false
editLink: false
---

# 基础协议概览

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/index.mdx)

> Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议由以下几个相互配合的部分组成。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol consists of several key components that work together:</p></details>

- 基础协议定义核心的 JSON-RPC 消息类型。

<details class="mcp-en"><summary>英文对照</summary><p>- Base Protocol: Core JSON-RPC message types</p></details>

- 版本与兼容性涵盖协议版本协商、扩展协商，以及如何与早期版本互通。

<details class="mcp-en"><summary>英文对照</summary><p>- Versioning and Compatibility: Protocol version negotiation, extension negotiation, and interoperability with earlier protocol revisions</p></details>

- 消息模式包括请求与响应、多轮往返请求（MRTR）以及订阅与通知。

<details class="mcp-en"><summary>英文对照</summary><p>- Message Patterns: Messaging patterns supported by the core protocol including request and response, multi round-trip requests (MRTR), and subscribe and notify</p></details>

- 授权部分规定了基于 HTTP 的传输所使用的身份验证和授权框架。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization: Authentication and authorization framework for HTTP-based transports</p></details>

- 服务器能力包括资源、提示模板和工具。

<details class="mcp-en"><summary>英文对照</summary><p>- Server Features: Resources, prompts, and tools exposed by servers</p></details>

- 客户端提供向用户征询输入的能力。采样和根目录列表已弃用。

[已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>- Client Features: Elicitation provided by clients; sampling and root directory lists are deprecated</p></details>

- 通用功能包括参数补全和分页等跨模块机制。日志功能已弃用。

[已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>- Utilities: Cross-cutting concerns like argument completion and pagination; logging is deprecated</p></details>

所有实现都必须支持基础协议、版本管理和消息模式。其他组件可以根据应用的具体需要实现。

<details class="mcp-en"><summary>英文对照</summary><p>All implementations MUST support the base protocol, versioning, and the message patterns. Other components MAY be implemented based on the specific needs of the application.</p></details>

这些协议层划分了各自的职责，支持客户端与服务器进行丰富的交互。模块化设计让开发者可以按需选择要支持的功能。

<details class="mcp-en"><summary>英文对照</summary><p>These protocol layers establish clear separation of concerns while enabling rich interactions between clients and servers. The modular design allows implementations to support exactly the features they need.</p></details>

## 消息

MCP 客户端与服务器间的所有消息必须遵守 JSON-RPC 2.0 规范。 协议定义了这些类型的消息：

[JSON-RPC 2.0](https://www.jsonrpc.org/specification)

<details class="mcp-en"><summary>英文对照</summary><p>All messages between MCP clients and servers MUST follow the JSON-RPC 2.0 specification. The protocol defines these types of messages:</p></details>

### 请求

请求从客户端发送到服务器，以启动操作。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Requests are sent from the client to the server, to initiate an operation.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 请求 必须 包括字符串或整数ID.

<details class="mcp-en"><summary>英文对照</summary><p>- Requests MUST include a string or integer ID.</p></details>

- 与基座 JSON-RPC 不同，ID 不得 是 `null` .

<details class="mcp-en"><summary>英文对照</summary><p>- Unlike base JSON-RPC, the ID MUST NOT be &#96;null&#96;.</p></details>

- 请求ID 不得 匹配发送方已发出但尚未收到回复的任何其他请求的ID.

<details class="mcp-en"><summary>英文对照</summary><p>- The request ID MUST NOT match the ID of any other request the sender has issued and not yet received a response for.</p></details>

### 响应

答复是针对请求发出的，其中包含行动的结果或错误。

<details class="mcp-en"><summary>英文对照</summary><p>Responses are sent in reply to requests, containing either the result or error of the operation.</p></details>

#### 成果答复

操作成功完成后，将发送结果响应。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Result responses are sent when the operation completes successfully.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  result: {&#10;    resultType: string;&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

-结果回复 必须 包含与它们对应的请求相同的ID.

<details class="mcp-en"><summary>英文对照</summary><p>- Result responses MUST include the same ID as the request they correspond to.</p></details>

-结果反应 必须 包括一个 `result` 字段。

<details class="mcp-en"><summary>英文对照</summary><p>- Result responses MUST include a &#96;result&#96; field.</p></details>

- `result` 可以 遵循任何JSON对象结构。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;result&#96; MAY follow any JSON object structure.</p></details>

- `result` 必须 包括一个 `resultType` 字段，以表示结果的类型。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;result&#96; MUST include a &#96;resultType&#96; field to indicate the type of the result.</p></details>

##### 结果类型

`resultType` 字段在结果中表示返回结果的类型。 MCP 支持多态结果类型，允许服务器根据请求的结果返回不同的结构。 `resultType` 字段是客户端可以用来确定如何解析和处理 `result` 对象的字符串。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;resultType&#96; field in a result indicates the type of the result being returned. MCP supports polymorphic result types, allowing servers to return different structures based on the outcome of the request. The &#96;resultType&#96; field is a string that clients can use to determine how to parse and handle the &#96;result&#96; object.</p></details>

- A `resultType` of `"complete"` 表示成功完成请求，结果包含最终内容。

<details class="mcp-en"><summary>英文对照</summary><p>- A &#96;resultType&#96; of &#96;"complete"&#96; indicates the request completed successfully and the result contains the final content.</p></details>

- `"input_required"` 中的A `resultType` 表示请求不完整，需要更多信息来处理请求。 结果包含一个 `InputRequiredResult` 对象，需要额外的信息。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>- A &#96;resultType&#96; of &#96;"input_required"&#96; indicates the request is incomplete and more information is needed to process the request. The result contains an &#96;InputRequiredResult&#96; object with additional information needed.</p></details>

- 扩展 可以 添加额外的 `ResultType` 值。 被支持的 `ResultType` 值集 必须 从核心协议定义的集中创建，并包含通过能力发布支持扩展的附加值。

<details class="mcp-en"><summary>英文对照</summary><p>- Extensions MAY add additional &#96;ResultType&#96; values. The set of supported &#96;ResultType&#96; values MUST be created from the set defined in the core protocol and include any additional values of supported extensions that are advertised via capabilities.</p></details>

- 任何被客户端未识别值的A `resultType` 必须 被视为无效。

<details class="mcp-en"><summary>英文对照</summary><p>- A &#96;resultType&#96; of any value unrecognized by the client MUST be considered invalid.</p></details>

-对于与执行早期协议版本的服务器的向后兼容性，不包括 `resultType` ，客户端 必须 将缺 `resultType` 作为 `"complete"` .

<details class="mcp-en"><summary>英文对照</summary><p>- For backward compatibility with servers implementing earlier protocol versions, which do not include &#96;resultType&#96;, clients MUST treat an absent &#96;resultType&#96; as &#96;"complete"&#96;.</p></details>

#### 错误回复

当操作失败或遇到错误时，会发出错误响应。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Error responses are sent when the operation fails or encounters an error.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id?: string | number;&#10;  error: {&#10;    code: number;&#10;    message: string;&#10;    data?: unknown;&#10;  }&#10;}</code></pre>

- 错误响应 必须 包含与它们对应的请求相同的ID(由于请求不正确而无法读取ID的错误情况除外).

<details class="mcp-en"><summary>英文对照</summary><p>- Error responses MUST include the same ID as the request they correspond to (except in error cases where the ID could not be read due to a malformed request).</p></details>

- 错误反应 必须 包括一个 `error` 字段，并有一个 `code` 和 `message` .

<details class="mcp-en"><summary>英文对照</summary><p>- Error responses MUST include an &#96;error&#96; field with a &#96;code&#96; and &#96;message&#96;.</p></details>

- 错误代码 必须 为整数。

<details class="mcp-en"><summary>英文对照</summary><p>- Error codes MUST be integers.</p></details>

- 错误反应 可以 包括一个 `data` 成员，并附有任何类型的额外信息，如巢错。

<details class="mcp-en"><summary>英文对照</summary><p>- Error responses MAY include a &#96;data&#96; member with additional information of any type, such as nested errors.</p></details>

#### 错误代码

MCP 普通协议失败时使用标准 JSON-RPC 2.0 错误代码( `-32700` , `-32600` 至 `-32603` ).

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses the standard JSON-RPC 2.0 error codes (&#96;-32700&#96;, &#96;-32600&#96; to &#96;-32603&#96;) for general protocol failures.</p></details>

JSON-RPC 2.0 保留执行定义的服务器错误范围 `-32000` 至 `-32099` . MCP 此范围如下：

<details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 reserves the range &#96;-32000&#96; to &#96;-32099&#96; for implementation-defined server errors. MCP partitions this range as follows:</p></details>

- `-32000` 至 `-32019` ——传承。 这项政策出台之前，各执行部门就分配了这一亚域的守则。 新的代码 不得 在这个子域中分配，新的执行 不应 完全使用这个子域的代码。 除 `-32002` (见下文)外，接收器 不得 对这些代码具有任何具体含义。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;-32000&#96; to &#96;-32019&#96; — legacy. Codes in this sub-range were allocated by implementations before this policy was introduced. New codes MUST NOT be allocated in this sub-range, and new implementations SHOULD NOT use codes from this sub-range at all. Apart from &#96;-32002&#96; (see below), receivers MUST NOT assume any specific meaning for these codes.</p></details>

- `-32020` 至 `-32099` ——为 MCP 规范保留。 此子域中的错误代码完全由 MCP 规范定义，并记录在计划中。 执行 不得 从此子区域中发送任何未由此规范定义的代码， 必须 仅使用其指定含义的定义代码。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;-32020&#96; to &#96;-32099&#96; — reserved for the MCP specification. Error codes in this sub-range are defined exclusively by the MCP specification and recorded in the schema. Implementations MUST NOT emit any code from this sub-range that is not defined by this specification and MUST use defined codes only with their specified meanings.</p></details>

MCP 定义以下错误代码：

<details class="mcp-en"><summary>英文对照</summary><p>MCP defines the following error codes:</p></details>

| 代码<br><small>Code</small> | 名称<br><small>Name</small> |
| --- | --- |
| `-32020` | `HeaderMismatch`<br>[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) |
| `-32021` | `MissingRequiredClientCapability`<br>[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) |
| `-32022` | `UnsupportedProtocolVersion`<br>[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) |

先前协议版本定义的代码仍然保留，不会被重复使用。 执行本协议版本 不得 发布这些代码：

<details class="mcp-en"><summary>英文对照</summary><p>Codes defined by earlier protocol versions remain reserved and will not be reused. Implementations of this protocol version MUST NOT emit these codes:</p></details>

- `-32002` — 资源未找到( 2025-11-25 及更早; 替换为 `-32602` ). 客户端 应该 仍然接受执行早期版本的服务器的 `-32002` .

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;-32002&#96; — resource not found (2025-11-25 and earlier; replaced by &#96;-32602&#96;). Clients SHOULD still accept &#96;-32002&#96; from servers implementing earlier versions.</p></details>

- `-32042` 表示需要 URL 模式的用户征询，仅适用于 2025-11-25。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;-32042&#96; — URL elicitation required (2025-11-25 only).</p></details>

纯本地到一个执行的错误(例如，在SDK内提出的请求超时)目前不是通过这个规范来指定的代码。 执行在 JSON-RPC 中表面显示本地错误的 JSON-RPC - 形状结构应确保它们不会被误认为从对等方收到的错误。 未来的规范版本可能会定义保留子程中常见局部错误条件的标准代码。

<details class="mcp-en"><summary>英文对照</summary><p>Errors that are purely local to an implementation (for example, a request timeout raised inside an SDK) are not currently assigned codes by this specification. Implementations surfacing local errors in JSON-RPC-shaped structures should ensure they cannot be mistaken for errors received from the peer. Future versions of the specification may define standard codes for common local error conditions in the reserved sub-range.</p></details>

本规范未定义的用途需要新的错误码时，应该在 JSON-RPC 保留区间（`-32768` 至 `-32000`）之外分配。其余整数可用于应用自定义错误。

<details class="mcp-en"><summary>英文对照</summary><p>New error codes for purposes not defined by this specification SHOULD be allocated outside the JSON-RPC reserved range (&#96;-32768&#96; to &#96;-32000&#96;); the remainder of the integer space is available for application-defined errors.</p></details>

### 通知

通知从客户端发送到服务器，或者反之亦然，作为单向消息。 接收器 不得 发出回复。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Notifications are sent from the client to the server or vice versa, as a one-way message. The receiver MUST NOT send a response.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 通知 不得 包括身份证。

<details class="mcp-en"><summary>英文对照</summary><p>- Notifications MUST NOT include an ID.</p></details>

### 消息模式

模型上下文协议 ( MCP ) 支持多个定义客户端和服务器互动方式的信息模式：

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports several Message Patterns that define how clients and servers interact:</p></details>

1. 请求和回应：客户端向服务器发送请求，服务器以结果或错误回应。

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>1. Request and Response: A client sends a request to the server, and the server responds with a result or error.</p></details>

2. 多回合-Trip请求(MRTR):一个服务器需要额外的客户端输入(例如引出)才能完成请求。

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>2. Multi Round-Trip Requests (MRTR): A server requires additional client input (e.g. elicitation) to complete a request.</p></details>

3. 订阅和通知：客户端订阅服务器发送的一串通知，这些通知会随其发生而发出。

[交互模式概览](/mcp/zh/specification/2026-07-28/basic/patterns/overview)

<details class="mcp-en"><summary>英文对照</summary><p>3. Subscribe and Notify: A client subscribes to a stream of notifications from the server, which are sent as they occur.</p></details>

## 无状态

模型上下文协议 ( MCP )是无状态协议：处理请求所需的所有信息都包含在请求本身中。 一个服务器独立处理每个请求; 之前的请求，即使是同一连接或流的请求，都不应该推断状态。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) is a stateless protocol: all the information needed to process a request is contained in the request itself. A server processes each request independently; no state should be inferred from previous requests, even those on the same connection or stream.</p></details>

具体如下：

<details class="mcp-en"><summary>英文对照</summary><p>Specifically:</p></details>

- 服务器 不得 依赖同一连接上之前的请求来建立上下文(如能力，协议版本，客户端身份). 每个请求都在其 `_meta` 字段中提供这个元数据。

[\_meta](https://modelcontextprotocol.io/specification/2026-07-28/basic/index#_meta)

<details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST NOT rely on prior requests over the same connection to establish context (e.g., capabilities, protocol version, client identity). Every request supplies this metadata in its &#96;_meta&#96; field.</p></details>

- 服务器 应该 准备处理与多个任务，线程，或对话相关的请求。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers SHOULD be prepared to handle requests associated with multiple tasks, threads, or conversations.</p></details>

- 服务器 不应 要求客户端重复使用相同的连接或过程来进行相关的操作。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers SHOULD NOT require that a client reuse the same connection or process to perform related operations.</p></details>

- 客户端 不应 使用单个任务，线程，或对话作为 stdio 过程的寿命边界。

<details class="mcp-en"><summary>英文对照</summary><p>- Clients SHOULD NOT use an individual task, thread, or conversation as the lifetime boundary for the stdio process.</p></details>

- 需要跨多个请求(例如长期任务，应用程序级控件)的状态 必须 ，以客户端在每次请求上传递的明确标识符来引用。

<details class="mcp-en"><summary>英文对照</summary><p>- State that needs to span multiple requests (e.g., long-running tasks, application-level handles) MUST be referenced by an explicit identifier the client passes on each request.</p></details>

**说明**

这意味着开放的连接，如STDIO进程，不是对话或会话：客户端可能在同一传输上互留不相关的请求，服务器不得将连接或处理身份作为对话或会话连续性的代理。

<details class="mcp-en"><summary>英文对照</summary><p>This implies that an open connection, such as a STDIO process, is not a conversation or session: clients may interleave unrelated requests on the same transport, and a server must not treat connection or process identity as a proxy for conversation or session continuity.</p></details>

长寿请求如 `subscriptions/listen` 仍为请求/答复;答复只是一流的开放通知。 他们的状态是针对请求本身，而不是与下面的连接。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>Long-lived requests like &#96;subscriptions/listen&#96; remain request/response; the response is just an open stream of notifications. Their state is scoped to the request itself, not to the connection underneath.</p></details>

**提示**

有关每张请求模式地图如何向SDK代码进行走过，请参见建筑指南。

[MCP 架构概览](/mcp/zh/docs/2026-07-28/learn/architecture)

<details class="mcp-en"><summary>英文对照</summary><p>For a walkthrough of how the per-request model maps to SDK code, see the Architecture guide.</p></details>

## 身份认证与授权

MCP 提供了授权框架，供与HTTP使用。 使用基于HTTP的传输的实现 应该 符合这一规范，而使用STDIO传输的实现 不应 则遵循这一规范，而是从环境中获取证书。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP provides an Authorization framework for use with HTTP. Implementations using an HTTP-based transport SHOULD conform to this specification, whereas implementations using STDIO transport SHOULD NOT follow this specification, and instead retrieve credentials from the environment.</p></details>

此外，客户端和服务器 可以 还谈判了自己的自定义认证和授权策略。

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, clients and servers MAY negotiate their own custom authentication and authorization strategies.</p></details>

为了进一步讨论和推动 MCP 认证机制的发展，与我们一起讨论 GitHub ，以帮助塑造议定书的未来!

[GitHub Discussions](https://github.com/modelcontextprotocol/specification/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>For further discussions and contributions to the evolution of MCP's auth mechanisms, join us in GitHub Discussions to help shape the future of the protocol!</p></details>

## Schema

协议的完整规范被定义为一个 TypeScript 计划。 这是所有协议信息和结构的真相来源。

[TypeScript schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2026-07-28/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>The full specification of the protocol is defined as a TypeScript schema. This is the source of truth for all protocol messages and structures.</p></details>

还有一个 JSON Schema ，它自动从 TypeScript 的真理源生成，用于各种自动化工具。

[JSON Schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2026-07-28/schema.json)

<details class="mcp-en"><summary>英文对照</summary><p>There is also a JSON Schema, which is automatically generated from the TypeScript source of truth, for use with various automated tooling.</p></details>

## JSON Schema 使用法

模型上下文协议 使用 JSON Schema 在整个协议中进行验证。 本节澄清了 JSON Schema 在 MCP 条信息中应如何使用 JSON Schema .

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol uses JSON Schema for validation throughout the protocol. This section clarifies how JSON Schema should be used within MCP messages.</p></details>

### Schema 方言

MCP 支持 JSON Schema ，并有以下规则：

<details class="mcp-en"><summary>英文对照</summary><p>MCP supports JSON Schema with the following rules:</p></details>

1. 默认方言：当一个计划不包括一个 `$schema` 字段时，默认为 JSON Schema 2020-12

[JSON Schema 2020-12](https://json-schema.org/draft/2020-12/schema)

<details class="mcp-en"><summary>英文对照</summary><p>1. Default dialect: When a schema does not include a &#96;$schema&#96; field, it defaults to JSON Schema 2020-12</p></details>

1. 明确方言：Schemas 可以 包括一个 `$schema` 字段，以指定不同的方言。

<details class="mcp-en"><summary>英文对照</summary><p>1. Explicit dialect: Schemas MAY include a &#96;$schema&#96; field to specify a different dialect</p></details>

1. 支持方言：执行 必须 支持至少2020-12和 应该 支持哪些额外的方言的文件

<details class="mcp-en"><summary>英文对照</summary><p>1. Supported dialects: Implementations MUST support at least 2020-12 and SHOULD document which additional dialects they support</p></details>

1. 建议：执行者为 建议 ，用于 JSON Schema 2020-12.

<details class="mcp-en"><summary>英文对照</summary><p>1. Recommendation: Implementors are RECOMMENDED to use JSON Schema 2020-12.</p></details>

### 示例使用

#### 默认方言( 2020- 12 ):

*json*

<pre v-pre><code>{&#10;  "type": "object",&#10;  "properties": {&#10;    "name": { "type": "string" },&#10;    "age": { "type": "integer", "minimum": 0 }&#10;  },&#10;  "required": ["name"]&#10;}</code></pre>

#### 明确方言(草案-07):

*json*

<pre v-pre><code>{&#10;  "$schema": "http://json-schema.org/draft-07/schema#",&#10;  "type": "object",&#10;  "properties": {&#10;    "name": { "type": "string" },&#10;    "age": { "type": "integer", "minimum": 0 }&#10;  },&#10;  "required": ["name"]&#10;}</code></pre>

### 执行要求

-客户端和服务器 必须 支持在没有明确的 `$schema` 字段的情况下为计划设计 JSON Schema 2020-12

<details class="mcp-en"><summary>英文对照</summary><p>- Clients and servers MUST support JSON Schema 2020-12 for schemas without an explicit &#96;$schema&#96; field</p></details>

-客户端和服务器 必须 根据它们宣布或默认的方言验证计划。 他们 必须 通过返回一个适当的错误来优雅地处理不支持的方言，表示该方言不被支持。

<details class="mcp-en"><summary>英文对照</summary><p>- Clients and servers MUST validate schemas according to their declared or default dialect. They MUST handle unsupported dialects gracefully by returning an appropriate error indicating the dialect is not supported.</p></details>

- 客户端和服务器 应该 他们支持的策略方言文档

<details class="mcp-en"><summary>英文对照</summary><p>- Clients and servers SHOULD document which schema dialects they support</p></details>

### Schema 验证

- Schemas 必须 根据其宣布的或默认的方言有效

<details class="mcp-en"><summary>英文对照</summary><p>- Schemas MUST be valid according to their declared or default dialect</p></details>

### `$ref` 决议

JSON Schema 2020-12允许 `$ref` 指向绝对URI. 执行 不得 自动对解决网络URI的值进行调试 `$ref` ，包括一个亲属 `$ref` ，如 `https:` `$id` 下的 `address.json` .

<details class="mcp-en"><summary>英文对照</summary><p>JSON Schema 2020-12 permits &#96;$ref&#96; to point at an absolute URI. Implementations MUST NOT automatically dereference &#96;$ref&#96; values that resolve to a network URI, including a relative &#96;$ref&#96; such as &#96;address.json&#96; under an &#96;https:&#96; &#96;$id&#96;.</p></details>

执行 可以 提供了一个选择进入模式，它可以获取非本地 `$ref` s，但它 必须 默认被禁用， 应该 执行一个主机的允许列表，或者至少拒绝回路，链接-本地，和私人网络地址，应用超时和大小限制，以及日志调试URI.

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MAY offer an opt-in mode that fetches non-local &#96;$ref&#96;s but it MUST be disabled by default and SHOULD enforce an allowlist of hosts or at minimum reject loopback, link-local, and private network addresses, apply timeouts and size limits, and log dereferenced URIs.</p></details>

由于没有解决的外部问题而无法验证的Schemas `$ref` 应该 被否决，而不是默默地视为宽容。

<details class="mcp-en"><summary>英文对照</summary><p>Schemas that fail to validate due to an unresolved external &#96;$ref&#96; SHOULD be rejected rather than silently treated as permissive.</p></details>

### 组成 - 关键词资源使用

组成关键词( `anyOf` , `oneOf` , `allOf` , `if` / `then` / `else` )和 `$defs` 可以使表达式的策略，但可以昂贵地验证。 执行 应该 应用了合理的界限，如最大计划深度，子计划总数上限，或每一次验证时间预算，以防止恶意计划作为拒绝服务向量对验证者采取行动。

<details class="mcp-en"><summary>英文对照</summary><p>Composition keywords (&#96;anyOf&#96;, &#96;oneOf&#96;, &#96;allOf&#96;, &#96;if&#96;/&#96;then&#96;/&#96;else&#96;) and &#96;$defs&#96; enable expressive schemas but can be expensive to validate. Implementations SHOULD apply reasonable bounds, such as a maximum schema depth, a cap on the total number of subschemas, or a per-validation time budget, to prevent a malicious schema from acting as a Denial-of-Service vector against the validator.</p></details>

## 一般领域

### `_meta`

`_meta` 属性/参数被 MCP 用于允许客户端和服务器在互动中附加额外的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;_meta&#96; property/parameter is used by MCP to allow clients and servers to attach additional metadata to their interactions.</p></details>

某些关键名称由 MCP 保留给协议级元数据，如下文所述;执行 不得 在这些密钥上对数值作出假设。

<details class="mcp-en"><summary>英文对照</summary><p>Certain key names are reserved by MCP for protocol-level metadata, as specified below; implementations MUST NOT make assumptions about values at these keys.</p></details>

键名格式：有效 `_meta` 键名有两个部分：一个可选的前缀，和一个名称。

<details class="mcp-en"><summary>英文对照</summary><p>Key name format: valid &#96;_meta&#96; key names have two segments: an optional prefix, and a name.</p></details>

前缀：

<details class="mcp-en"><summary>英文对照</summary><p>Prefix:</p></details>

-如果指定， 必须 是一系列以点( `.` )分隔的标签，然后是斜线( `/` ).

<details class="mcp-en"><summary>英文对照</summary><p>- If specified, MUST be a series of labels separated by dots (&#96;.&#96;), followed by a slash (&#96;/&#96;).</p></details>

- 标签 必须 开头是字母，结尾是字母或数字;内部字符可以是字母，数字，或连字符( `-` ).

<details class="mcp-en"><summary>英文对照</summary><p>- Labels MUST start with a letter and end with a letter or digit; interior characters can be letters, digits, or hyphens (&#96;-&#96;).</p></details>

- 执行 应该 使用反向DNS注解(如 `com.example/` 而不是 `example.com/` ).

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations SHOULD use reverse DNS notation (e.g., &#96;com.example/&#96; rather than &#96;example.com/&#96;).</p></details>

- 任何保留给 MCP 使用的第二标签 `modelcontextprotocol` 或 `mcp` 的前缀。

<details class="mcp-en"><summary>英文对照</summary><p>- Any prefix where the second label is &#96;modelcontextprotocol&#96; or &#96;mcp&#96; is reserved for MCP use.</p></details>

-例如： `io.modelcontextprotocol/` , `dev.mcp/` , `org.modelcontextprotocol.api/` , `com.mcp.tools/` 都是保留。

<details class="mcp-en"><summary>英文对照</summary><p>- For example: &#96;io.modelcontextprotocol/&#96;, &#96;dev.mcp/&#96;, &#96;org.modelcontextprotocol.api/&#96;, and &#96;com.mcp.tools/&#96; are all reserved.</p></details>

-然而， `com.example.mcp/` 并不保留，因为第二个标签是 `example` .

<details class="mcp-en"><summary>英文对照</summary><p>- However, &#96;com.example.mcp/&#96; is NOT reserved, as the second label is &#96;example&#96;.</p></details>

名称：

<details class="mcp-en"><summary>英文对照</summary><p>Name:</p></details>

-除非是空的， 必须 开始和结束都是字母字符( `[a-z0-9A-Z]` ).

<details class="mcp-en"><summary>英文对照</summary><p>- Unless empty, MUST begin and end with an alphanumeric character (&#96;[a-z0-9A-Z]&#96;).</p></details>

- 可以 含有连字符( `-` )，下划线( `_` )，点数( `.` )，字母数字在两者之间。

<details class="mcp-en"><summary>英文对照</summary><p>- MAY contain hyphens (&#96;-&#96;), underscores (&#96;_&#96;), dots (&#96;.&#96;), and alphanumerics in between.</p></details>

保留密钥：

<details class="mcp-en"><summary>英文对照</summary><p>Reserved keys:</p></details>

以下 `_meta` 键由此规范保留：

<details class="mcp-en"><summary>英文对照</summary><p>The following &#96;_meta&#96; keys are reserved by this specification:</p></details>

| 密钥<br><small>Key</small> | 说明<br><small>Description</small> | 定义<br><small>Defined in</small> |
| --- | --- | --- |
| `progressToken` | 将请求输入进度通知<br><small>Opts the request into progress notifications</small> | 进度<br><small>Progress</small><br>[进度通知](/mcp/zh/specification/2026-07-28/basic/patterns/progress) |
| `io.modelcontextprotocol/protocolVersion` | 请求的协议版本<br><small>Protocol version for a request</small> | 按请求协议字段( 下)<br><small>Per-request protocol fields (below)</small> |
| `io.modelcontextprotocol/clientInfo` | 客户名和版本<br><small>Client name and version</small> | 按请求协议字段( 下)<br><small>Per-request protocol fields (below)</small> |
| `io.modelcontextprotocol/clientCapabilities` | 与请求有关的客户能力<br><small>Client capabilities relevant to a request</small> | 按请求协议字段( 下)<br><small>Per-request protocol fields (below)</small> |
| `io.modelcontextprotocol/logLevel` | 服务器应发出请求的最小日志级别<br><small>Minimum log level the server should emit for a request</small> | 日志<br><small>Logging</small><br>[日志](/mcp/zh/specification/2026-07-28/server/utilities/logging) |
| `io.modelcontextprotocol/serverInfo` | 服务器名称和版本<br><small>Server name and version</small> | 响应协议字段( 下方)<br><small>Per-response protocol fields (below)</small> |
| `io.modelcontextprotocol/subscriptionId` | 通知与原订书有关<br><small>Correlates a notification with its originating subscription</small> | 订阅<br><small>Subscriptions</small><br>[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions) |
| `traceparent`, `tracestate`, `baggage` | OpenTelemetry 微量上下文传播<br><small>OpenTelemetry trace context propagation</small> | OpenTelemetry 微量上下文(下方)<br><small>OpenTelemetry trace context (below)</small> |

官方扩展定义了 `io.modelcontextprotocol/` 前缀下的额外 `_meta` 键，第三方扩展使用自己的供应商前缀。 在这两种情况下，在扩展文档中都具体说明了密钥。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>Official extensions define additional &#96;_meta&#96; keys under the &#96;io.modelcontextprotocol/&#96; prefix, and third-party extensions use their own vendor prefix. In both cases the keys are specified in the extension's documentation.</p></details>

按请求协议字段：

<details class="mcp-en"><summary>英文对照</summary><p>Per-request protocol fields:</p></details>

客户端请求在 `_meta` 中包含以下 `io.modelcontextprotocol/*` 字段;按要求标注的字段 必须 在每一份请求中都包含。 服务器使用这些来识别协议版本和正在使用的能力，而无需依赖任何先前的连接状态。 见版本谈判规则的版本和兼容性。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>Client requests carry the following &#96;io.modelcontextprotocol/*&#96; fields in &#96;_meta&#96;; fields marked as required MUST be included on every request. Servers use these to identify the protocol version and capabilities in use without relying on any prior connection state. See Versioning and Compatibility for version negotiation rules.</p></details>

| 密钥<br><small>Key</small> | 类型<br><small>Type</small> | 必需<br><small>Required</small> | 说明<br><small>Description</small> |
| --- | --- | --- | --- |
| `io.modelcontextprotocol/protocolVersion` | `string` | 是<br><small>Yes</small> | 此项请求的协议版本(例如 `"2026-07-28"` )<br><small>Protocol version for this request (e.g., &quot;2026-07-28&quot;)</small> |
| `io.modelcontextprotocol/clientInfo` | `Implementation` | 否<br><small>No</small> | 客户名和版本<br><small>Client name and version</small> |
| `io.modelcontextprotocol/clientCapabilities` | `ClientCapabilities` | 是<br><small>Yes</small> | 与本请求相关的客户能力<br><small>Client capabilities relevant to this request</small> |
| `io.modelcontextprotocol/logLevel` | `LoggingLevel` | 否<br><small>No</small> | 服务器应发出此请求的最小日志级别<br><small>Minimum log level the server should emit for this request</small> |

缺少任何需要字段的请求是错的;服务器 必须 用 JSON-RPC 错误代码 `-32602` (无效参数)拒绝。 在HTTP上，响应状态 必须 是 `400 Bad Request` .

<details class="mcp-en"><summary>英文对照</summary><p>A request missing any required field is malformed; the server MUST reject it with JSON-RPC error code &#96;-32602&#96; (Invalid params). On HTTP, the response status MUST be &#96;400 Bad Request&#96;.</p></details>

客户端 应该 在每一份请求中都包含 `io.modelcontextprotocol/clientInfo` ，除非具体配置不这样做。

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD include &#96;io.modelcontextprotocol/clientInfo&#96; on every request unless specifically configured not to do so.</p></details>

一个服务器 不得 依赖于客户端尚未声明的能力。 如果处理请求需要能力，客户端没有包含在 `io.modelcontextprotocol/clientCapabilities` 中，服务器 必须 返回一个 `MissingRequiredClientCapabilityError` ( `-32021` \])，其 `data.requiredCapabilities` 列出了缺失的能力。 在HTTP上，响应状态 必须 是 `400 Bad Request` .

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>A server MUST NOT rely on capabilities the client has not declared. If processing a request requires a capability the client did not include in &#96;io.modelcontextprotocol/clientCapabilities&#96;, the server MUST return a &#96;MissingRequiredClientCapabilityError&#96; (&#96;-32021&#96;) whose &#96;data.requiredCapabilities&#96; lists the missing capabilities. On HTTP, the response status MUST be &#96;400 Bad Request&#96;.</p></details>

响应协议字段：

<details class="mcp-en"><summary>英文对照</summary><p>Per-response protocol fields:</p></details>

服务器 应该 在每一个结果的 `_meta` 中包含以下 `io.modelcontextprotocol/*` 字段，除非具体配置不这样做，否则无需依赖任何先前的连接状态即可识别自己：

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD include the following &#96;io.modelcontextprotocol/*&#96; field in every result's &#96;_meta&#96;, unless specifically configured not to do so, to identify themselves without relying on any prior connection state:</p></details>

| 密钥<br><small>Key</small> | 类型<br><small>Type</small> | 必需<br><small>Required</small> | 说明<br><small>Description</small> |
| --- | --- | --- | --- |
| `io.modelcontextprotocol/serverInfo` | `Implementation` | 否<br><small>No</small> | 服务器名称和版本<br><small>Server name and version</small> |

**说明**

`io.modelcontextprotocol/clientInfo` 和 `io.modelcontextprotocol/serverInfo` 由发送方自行报告，不经过协议的核实。 它们是用于展示、记录和调试的。 执行 不应 用它们来改变客户端或服务器的行为， 不应 依靠它们来做出安全决定。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;io.modelcontextprotocol/clientInfo&#96; and &#96;io.modelcontextprotocol/serverInfo&#96; are self-reported by the sender and are not verified by the protocol. They are intended for display, logging, and debugging. Implementations SHOULD NOT use them to change the behavior of the client or server, and SHOULD NOT rely on them for security decisions.</p></details>

在通过 `subscriptions/listen` 流发送的通知上，服务器 必须 在 `_meta` 中包含 `io.modelcontextprotocol/subscriptionId` ，这样客户端就可以将通知与原订阅请求联系起来。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>On notifications delivered via a &#96;subscriptions/listen&#96; stream, the server MUST include &#96;io.modelcontextprotocol/subscriptionId&#96; in &#96;_meta&#96; so the client can correlate the notification with the originating subscription request.</p></details>

OpenTelemetry 微量上下文：

<details class="mcp-en"><summary>英文对照</summary><p>OpenTelemetry trace context:</p></details>

作为上述前缀要求的例外，键 `traceparent` , `tracestate` , `baggage` 被保留给 OpenTelemetry 微量上下文传播。 现时，他们的值 必须 分别遵循W3CTrace Control和W3C Baggage格式。

[OpenTelemetry](https://opentelemetry.io/) · [W3C Trace Context](https://www.w3.org/TR/trace-context/) · [W3C Baggage](https://www.w3.org/TR/baggage/)

<details class="mcp-en"><summary>英文对照</summary><p>As an exception to the prefix requirement above, the keys &#96;traceparent&#96;, &#96;tracestate&#96;, and &#96;baggage&#96; are reserved for OpenTelemetry trace context propagation. When present, their values MUST follow W3C Trace Context and W3C Baggage formats respectively.</p></details>

这一例外的存在是为了保持与现有执行和 OpenTelemetry 语义公约的兼容性，用于 MCP .

[参考链接](https://opentelemetry.io/docs/specs/semconv/gen-ai/mcp/)

<details class="mcp-en"><summary>英文对照</summary><p>This exception exists to maintain compatibility with existing implementations and OpenTelemetry semantic conventions for MCP.</p></details>

微量上下文的非规范实例 `_meta` :

<details class="mcp-en"><summary>英文对照</summary><p>Non-normative example of trace context in &#96;_meta&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "location": "New York"&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {},&#10;      "traceparent": "00-0af7651916cd43dd8448eb211c80319c-00f067aa0ba902b7-01"&#10;    }&#10;  }&#10;}</code></pre>

### `icons`

`icons` 属性为服务器提供了一种标准的方法，以暴露其资源，工具，提示，以及执行的视觉识别符。 图标通过提供视觉上下文，提高可用功能的可发现性，增强用户界面。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;icons&#96; property provides a standardized way for servers to expose visual identifiers for their resources, tools, prompts, and implementations. Icons enhance user interfaces by providing visual context and improving the discoverability of available functionality.</p></details>

图标作为 `Icon` 个对象的数组表示，其中每个图标包括：

<details class="mcp-en"><summary>英文对照</summary><p>Icons are represented as an array of &#96;Icon&#96; objects, where each icon includes:</p></details>

- `src` :指向图标资源的URI(需要). 这可以是：

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;src&#96;: A URI pointing to the icon resource (required). This can be:</p></details>

- 指向图像文件的 HTTP/ HTTPS URL

<details class="mcp-en"><summary>英文对照</summary><p>- An HTTP/HTTPS URL pointing to an image file</p></details>

- 具有基数64编码图像数据的数据URI

<details class="mcp-en"><summary>英文对照</summary><p>- A data URI with base64-encoded image data</p></details>

- `mimeType` :如果服务器类型缺失或通用，可选择的 MIME 类型

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mimeType&#96;: Optional MIME type if the server's type is missing or generic</p></details>

- `sizes` :可选大小规范阵列(例如，SVG等可缩放格式的 `["48x48"]` , `["any"]` ，或 `["48x48", "96x96"]` 多种大小)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;sizes&#96;: Optional array of size specifications (e.g., &#96;["48x48"]&#96;, &#96;["any"]&#96; for scalable formats like SVG, or &#96;["48x48", "96x96"]&#96; for multiple sizes)</p></details>

- `theme` :图标背景的可选主题偏好( `light` 或 `dark` )

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;theme&#96;: Optional theme preference (&#96;light&#96; or &#96;dark&#96;) for the icon background</p></details>

所需的 MIME 类型支持：

<details class="mcp-en"><summary>英文对照</summary><p>Required MIME type support:</p></details>

支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details>

- `image/png` - PNG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;image/png&#96; - PNG images (safe, universal compatibility)</p></details>

- `image/jpeg` (和 `image/jpg` ) - JPEG 图像(安全，通用兼容)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;image/jpeg&#96; (and &#96;image/jpg&#96;) - JPEG images (safe, universal compatibility)</p></details>

支持渲染图标的客户端 应该 也支持：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details>

- `image/svg+xml` - SVG图像(可缩放但需要如下所述的安全防范措施)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;image/svg+xml&#96; - SVG images (scalable but requires security precautions as noted below)</p></details>

- `image/webp` - WebP 图像(现代，高效格式)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;image/webp&#96; - WebP images (modern, efficient format)</p></details>

安全考虑：

<details class="mcp-en"><summary>英文对照</summary><p>Security considerations:</p></details>

图标元数据消费者 必须 在处理图标时采取适当的安全防范措施以防止妥协：

<details class="mcp-en"><summary>英文对照</summary><p>Consumers of icon metadata MUST take appropriate security precautions when handling icons to prevent compromise:</p></details>

- 将图标元数据和图标字节视为不可信输入，并防范网络、隐私和分析风险。

<details class="mcp-en"><summary>英文对照</summary><p>- Treat icon metadata and icon bytes as untrusted inputs and defend against network, privacy, and parsing risks.</p></details>

-确保图标URI要么是HTTPS，要么是 `data:` URI. 客户端 必须 拒绝使用不安全的图案和方向调整的图案URI，例如 `javascript:` , `file:` , `ftp:` , `ws:` ，或本地应用URI方案。

<details class="mcp-en"><summary>英文对照</summary><p>- Ensure that the icon URI is either a HTTPS or &#96;data:&#96; URI. Clients MUST reject icon URIs that use unsafe schemes and redirects, such as &#96;javascript:&#96;, &#96;file:&#96;, &#96;ftp:&#96;, &#96;ws:&#96;, or local app URI schemes.</p></details>

- 改变方案并重定向到不同来源的主机。

<details class="mcp-en"><summary>英文对照</summary><p>- Disallow scheme changes and redirects to hosts on different origins.</p></details>

- 能够抵御因图像尺寸过大、尺寸大或帧过大(例如全球信息框架)而引发的资源耗竭攻击。

<details class="mcp-en"><summary>英文对照</summary><p>- Be resilient against resource exhaustion attacks stemming from oversized images, large dimensions, or excessive frames (e.g., in GIFs).</p></details>

- 消费者 可以 对图像和内容大小设定了限制。

<details class="mcp-en"><summary>英文对照</summary><p>- Consumers MAY set limits for image and content size.</p></details>

- 获取没有证书的图标。 不要发送cookie, `Authorization` 头，或客户端证书。

<details class="mcp-en"><summary>英文对照</summary><p>- Fetch icons without credentials. Do not send cookies, &#96;Authorization&#96; headers, or client credentials.</p></details>

- 验证图标URI与服务器来自同一来源。 这可以最大限度地减少向第三方披露数据或跟踪信息的风险。

<details class="mcp-en"><summary>英文对照</summary><p>- Verify that icon URIs are from the same origin as the server. This minimizes the risk of exposing data or tracking information to third-parties.</p></details>

-在获取和渲染图标时，作为载荷 可以 包含可执行内容(例如，具有嵌入式JavaScript或扩展能力的SVG)时要谨慎。

[embedded JavaScript](https://www.w3.org/TR/SVG11/script.html) · [extended capabilities](https://www.w3.org/TR/SVG11/extend.html)

<details class="mcp-en"><summary>英文对照</summary><p>- Exercise caution when fetching and rendering icons as the payload MAY contain executable content (e.g., SVG with embedded JavaScript or extended capabilities).</p></details>

- 消费者 可以 选择在渲染前拒绝特定文件类型或以其他方式对图标文件进行消毒。

<details class="mcp-en"><summary>英文对照</summary><p>- Consumers MAY choose to disallow specific file types or otherwise sanitize icon files before rendering.</p></details>

-在渲染前验证 MIME 类型和文件内容。 将MIME 类型信息视为咨询。 通过魔法字节检测内容类型; 拒绝不匹配或未知类型。

<details class="mcp-en"><summary>英文对照</summary><p>- Validate MIME types and file contents before rendering. Treat the MIME type information as advisory. Detect content type via magic bytes; reject on mismatch or unknown types.</p></details>

- 保持一个严格的图像类型授权列表。

<details class="mcp-en"><summary>英文对照</summary><p>- Maintain a strict allowlist of image types.</p></details>

用法：

<details class="mcp-en"><summary>英文对照</summary><p>Usage:</p></details>

图标可以附加在：

<details class="mcp-en"><summary>英文对照</summary><p>Icons can be attached to:</p></details>

- `Implementation` : MCP 服务器/客户端执行的视觉标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Implementation&#96;: Visual identifier for the MCP server/client implementation</p></details>

- `Tool` :工具功能的视觉表现

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Tool&#96;: Visual representation of the tool's functionality</p></details>

- `Prompt` : 与快速模板一起显示的图标

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Prompt&#96;: Icon to display alongside prompt templates</p></details>

- `Resource` :不同资源类型的视觉指标

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;Resource&#96;: Visual indicator for different resource types</p></details>

可以通过多个图标支持不同的显示背景和分辨率。 客户端应当根据自己的UI要求选择最合适的图标。

<details class="mcp-en"><summary>英文对照</summary><p>Multiple icons can be provided to support different display contexts and resolutions. Clients should select the most appropriate icon based on their UI requirements.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
