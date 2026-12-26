---
title: "基础协议概览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 基础协议概览

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/basic/index.mdx)

> Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议由以下几个相互配合的部分组成。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol consists of several key components that work together:</p></details>

- 基础协议定义核心的 JSON-RPC 消息类型。

<details class="mcp-en"><summary>英文对照</summary><p>- Base Protocol: Core JSON-RPC message types</p></details>

- 生命周期管理：连接启动、能力谈判和会话控制

<details class="mcp-en"><summary>英文对照</summary><p>- Lifecycle Management: Connection initialization, capability negotiation, and session control</p></details>

- 授权部分规定了基于 HTTP 的传输所使用的身份验证和授权框架。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization: Authentication and authorization framework for HTTP-based transports</p></details>

- 服务器能力包括资源、提示模板和工具。

<details class="mcp-en"><summary>英文对照</summary><p>- Server Features: Resources, prompts, and tools exposed by servers</p></details>

- 客户端特征：客户端提供的样本和根目录列表

<details class="mcp-en"><summary>英文对照</summary><p>- Client Features: Sampling and root directory lists provided by clients</p></details>

- 通用功能：诸如日志记录和辩论完成等贯穿各领域的问题

<details class="mcp-en"><summary>英文对照</summary><p>- Utilities: Cross-cutting concerns like logging and argument completion</p></details>

所有实施 必须 支持基础协议和生命周期管理组件。 其他组件 可以 根据应用程序的具体需要予以实施。

<details class="mcp-en"><summary>英文对照</summary><p>All implementations MUST support the base protocol and lifecycle management components. Other components MAY be implemented based on the specific needs of the application.</p></details>

这些协议层划分了各自的职责，支持客户端与服务器进行丰富的交互。模块化设计让开发者可以按需选择要支持的功能。

<details class="mcp-en"><summary>英文对照</summary><p>These protocol layers establish clear separation of concerns while enabling rich interactions between clients and servers. The modular design allows implementations to support exactly the features they need.</p></details>

## 消息

MCP 客户端与服务器间的所有消息必须遵守 JSON-RPC 2.0 规范。 协议定义了这些类型的消息：

[JSON-RPC 2.0](https://www.jsonrpc.org/specification)

<details class="mcp-en"><summary>英文对照</summary><p>All messages between MCP clients and servers MUST follow the JSON-RPC 2.0 specification. The protocol defines these types of messages:</p></details>

### 请求

请求从客户端发送到服务器，或者反之亦然，以启动一个操作。

<details class="mcp-en"><summary>英文对照</summary><p>Requests are sent from the client to the server or vice versa, to initiate an operation.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 请求 必须 包括字符串或整数ID.

<details class="mcp-en"><summary>英文对照</summary><p>- Requests MUST include a string or integer ID.</p></details>

- 与基座 JSON-RPC 不同，ID 不得 是 `null` .

<details class="mcp-en"><summary>英文对照</summary><p>- Unlike base JSON-RPC, the ID MUST NOT be &#96;null&#96;.</p></details>

- 请求ID 不得 此前请求者在同一会话内使用过。

<details class="mcp-en"><summary>英文对照</summary><p>- The request ID MUST NOT have been previously used by the requestor within the same session.</p></details>

### 响应

答复是针对请求发出的，其中包含行动的结果或错误。

<details class="mcp-en"><summary>英文对照</summary><p>Responses are sent in reply to requests, containing the result or error of the operation.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  result?: {&#10;    [key: string]: unknown;&#10;  }&#10;  error?: {&#10;    code: number;&#10;    message: string;&#10;    data?: unknown;&#10;  }&#10;}</code></pre>

- 答复 必须 包括与其对应的请求相同的身份。

<details class="mcp-en"><summary>英文对照</summary><p>- Responses MUST include the same ID as the request they correspond to.</p></details>

- 答复被进一步细分为成功结果或错误。 或设 `result` 或 `error` 必须 . 反应 不得 两者都设定了。

<details class="mcp-en"><summary>英文对照</summary><p>- Responses are further sub-categorized as either successful results or errors. Either a &#96;result&#96; or an &#96;error&#96; MUST be set. A response MUST NOT set both.</p></details>

- 結果 可以 遵循任何JSON对象结构，而错误 必须 至少包括一个错误代码和消息。

<details class="mcp-en"><summary>英文对照</summary><p>- Results MAY follow any JSON object structure, while errors MUST include an error code and message at minimum.</p></details>

- 错误代码 必须 为整数。

<details class="mcp-en"><summary>英文对照</summary><p>- Error codes MUST be integers.</p></details>

### 通知

通知从客户端发送到服务器，或者反之亦然，作为单向消息。 接收器 不得 发出回复。

<details class="mcp-en"><summary>英文对照</summary><p>Notifications are sent from the client to the server or vice versa, as a one-way message. The receiver MUST NOT send a response.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 通知 不得 包括身份证。

<details class="mcp-en"><summary>英文对照</summary><p>- Notifications MUST NOT include an ID.</p></details>

## 身份认证与授权

MCP 提供了授权框架，供与HTTP使用。 使用基于HTTP的传输的实现 应该 符合这一规范，而使用STDIO传输的实现 不应 则遵循这一规范，而是从环境中获取证书。

[授权](/mcp/zh/specification/2025-06-18/basic/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>MCP provides an Authorization framework for use with HTTP. Implementations using an HTTP-based transport SHOULD conform to this specification, whereas implementations using STDIO transport SHOULD NOT follow this specification, and instead retrieve credentials from the environment.</p></details>

此外，客户端和服务器 可以 还谈判了自己的自定义认证和授权策略。

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, clients and servers MAY negotiate their own custom authentication and authorization strategies.</p></details>

欢迎通过 GitHub Discussions 讨论并参与 MCP 授权机制的演进。

[GitHub Discussions](https://github.com/modelcontextprotocol/specification/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>For further discussions and contributions to the evolution of MCP’s auth mechanisms, join us in GitHub Discussions to help shape the future of the protocol!</p></details>

## Schema

协议的完整规范被定义为一个 TypeScript 计划。 这是所有协议信息和结构的真相来源。

[TypeScript schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2025-06-18/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>The full specification of the protocol is defined as a TypeScript schema. This is the source of truth for all protocol messages and structures.</p></details>

还有一个 JSON Schema ，它自动从 TypeScript 的真理源生成，用于各种自动化工具。

[JSON Schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2025-06-18/schema.json)

<details class="mcp-en"><summary>英文对照</summary><p>There is also a JSON Schema, which is automatically generated from the TypeScript source of truth, for use with various automated tooling.</p></details>

### 一般领域

#### `_meta`

`_meta` 属性/参数由 MCP 保留，允许客户端和服务器在互动中附加额外的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;_meta&#96; property/parameter is reserved by MCP to allow clients and servers to attach additional metadata to their interactions.</p></details>

某些关键名称由 MCP 保留给协议级元数据，如下文所述;执行 不得 在这些密钥上对数值作出假设。

<details class="mcp-en"><summary>英文对照</summary><p>Certain key names are reserved by MCP for protocol-level metadata, as specified below; implementations MUST NOT make assumptions about values at these keys.</p></details>

此外，如定义所宣布，计划内的定义可能为特定目的的元数据保留特定名称。

[schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2025-06-18/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, definitions in the schema may reserve particular names for purpose-specific metadata, as declared in those definitions.</p></details>

键名格式：有效 `_meta` 键名有两个部分：一个可选的前缀，和一个名称。

<details class="mcp-en"><summary>英文对照</summary><p>Key name format: valid &#96;_meta&#96; key names have two segments: an optional prefix, and a name.</p></details>

前缀：

<details class="mcp-en"><summary>英文对照</summary><p>Prefix:</p></details>

-如果指定， 必须 是一系列以点( `.` )分隔的标签，然后是斜线( `/` ).

<details class="mcp-en"><summary>英文对照</summary><p>- If specified, MUST be a series of labels separated by dots (&#96;.&#96;), followed by a slash (&#96;/&#96;).</p></details>

- 标签 必须 开头是字母，结尾是字母或数字;内部字符可以是字母，数字，或连字符( `-` ).

<details class="mcp-en"><summary>英文对照</summary><p>- Labels MUST start with a letter and end with a letter or digit; interior characters can be letters, digits, or hyphens (&#96;-&#96;).</p></details>

- 任何以零或以上有效标签开头的前缀，然后是 `modelcontextprotocol` 或 `mcp` ，然后是任何有效标签，保留用于 MCP .

<details class="mcp-en"><summary>英文对照</summary><p>- Any prefix beginning with zero or more valid labels, followed by &#96;modelcontextprotocol&#96; or &#96;mcp&#96;, followed by any valid label, is reserved for MCP use.</p></details>

-例如： `modelcontextprotocol.io/` , `mcp.dev/` , `api.modelcontextprotocol.org/` , `tools.mcp.com/` 都是保留。

<details class="mcp-en"><summary>英文对照</summary><p>- For example: &#96;modelcontextprotocol.io/&#96;, &#96;mcp.dev/&#96;, &#96;api.modelcontextprotocol.org/&#96;, and &#96;tools.mcp.com/&#96; are all reserved.</p></details>

名称：

<details class="mcp-en"><summary>英文对照</summary><p>Name:</p></details>

-除非是空的， 必须 开始和结束都是字母字符( `[a-z0-9A-Z]` ).

<details class="mcp-en"><summary>英文对照</summary><p>- Unless empty, MUST begin and end with an alphanumeric character (&#96;[a-z0-9A-Z]&#96;).</p></details>

- 可以 含有连字符( `-` )，下划线( `_` )，点数( `.` )，字母数字在两者之间。

<details class="mcp-en"><summary>英文对照</summary><p>- MAY contain hyphens (&#96;-&#96;), underscores (&#96;_&#96;), dots (&#96;.&#96;), and alphanumerics in between.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
