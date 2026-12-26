---
title: "基础协议概览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 基础协议概览

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/index.mdx)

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

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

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

<details class="mcp-en"><summary>英文对照</summary><p>Responses are sent in reply to requests, containing either the result or error of the operation.</p></details>

#### 成果答复

操作成功完成后，将发送结果响应。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Result responses are sent when the operation completes successfully.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id: string | number;&#10;  result: {&#10;    [key: string]: unknown;&#10;  }&#10;}</code></pre>

-结果回复 必须 包含与它们对应的请求相同的ID.

<details class="mcp-en"><summary>英文对照</summary><p>- Result responses MUST include the same ID as the request they correspond to.</p></details>

-结果反应 必须 包括一个 `result` 字段。

<details class="mcp-en"><summary>英文对照</summary><p>- Result responses MUST include a &#96;result&#96; field.</p></details>

- `result` 可以 遵循任何JSON对象结构。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;result&#96; MAY follow any JSON object structure.</p></details>

#### 错误回复

当操作失败或遇到错误时，会发出错误响应。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Error responses are sent when the operation fails or encounters an error.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  id?: string | number;&#10;  error: {&#10;    code: number;&#10;    message: string;&#10;    data?: unknown;&#10;  }&#10;}</code></pre>

- 错误响应 必须 包含与它们对应的请求相同的ID(由于请求不正确而无法读取ID的错误情况除外).

<details class="mcp-en"><summary>英文对照</summary><p>- Error responses MUST include the same ID as the request they correspond to (except in error cases where the ID could not be read due a malformed request).</p></details>

- 错误反应 必须 包括一个 `error` 字段，并有一个 `code` 和 `message` .

<details class="mcp-en"><summary>英文对照</summary><p>- Error responses MUST include an &#96;error&#96; field with a &#96;code&#96; and &#96;message&#96;.</p></details>

- 错误代码 必须 为整数。

<details class="mcp-en"><summary>英文对照</summary><p>- Error codes MUST be integers.</p></details>

### 通知

通知从客户端发送到服务器，或者反之亦然，作为单向消息。 接收器 不得 发出回复。

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>Notifications are sent from the client to the server or vice versa, as a one-way message. The receiver MUST NOT send a response.</p></details>

*typescript*

<pre v-pre><code>{&#10;  jsonrpc: "2.0";&#10;  method: string;&#10;  params?: {&#10;    [key: string]: unknown;&#10;  };&#10;}</code></pre>

- 通知 不得 包括身份证。

<details class="mcp-en"><summary>英文对照</summary><p>- Notifications MUST NOT include an ID.</p></details>

## 身份认证与授权

MCP 提供了授权框架，供与HTTP使用。 使用基于HTTP的传输的实现 应该 符合这一规范，而使用STDIO传输的实现 不应 则遵循这一规范，而是从环境中获取证书。

[授权](/mcp/zh/specification/2025-11-25/basic/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>MCP provides an Authorization framework for use with HTTP. Implementations using an HTTP-based transport SHOULD conform to this specification, whereas implementations using STDIO transport SHOULD NOT follow this specification, and instead retrieve credentials from the environment.</p></details>

此外，客户端和服务器 可以 还谈判了自己的自定义认证和授权策略。

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, clients and servers MAY negotiate their own custom authentication and authorization strategies.</p></details>

为了进一步讨论和推动 MCP 认证机制的发展，与我们一起讨论 GitHub ，以帮助塑造议定书的未来!

[GitHub Discussions](https://github.com/modelcontextprotocol/specification/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>For further discussions and contributions to the evolution of MCP's auth mechanisms, join us in GitHub Discussions to help shape the future of the protocol!</p></details>

## Schema

协议的完整规范被定义为一个 TypeScript 计划。 这是所有协议信息和结构的真相来源。

[TypeScript schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2025-11-25/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>The full specification of the protocol is defined as a TypeScript schema. This is the source of truth for all protocol messages and structures.</p></details>

还有一个 JSON Schema ，它自动从 TypeScript 的真理源生成，用于各种自动化工具。

[JSON Schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2025-11-25/schema.json)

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

## 一般领域

### `_meta`

`_meta` 属性/参数由 MCP 保留，允许客户端和服务器在互动中附加额外的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;_meta&#96; property/parameter is reserved by MCP to allow clients and servers to attach additional metadata to their interactions.</p></details>

某些关键名称由 MCP 保留给协议级元数据，如下文所述;执行 不得 在这些密钥上对数值作出假设。

<details class="mcp-en"><summary>英文对照</summary><p>Certain key names are reserved by MCP for protocol-level metadata, as specified below; implementations MUST NOT make assumptions about values at these keys.</p></details>

此外，如定义所宣布，计划内的定义可能为特定目的的元数据保留特定名称。

[schema](https://github.com/modelcontextprotocol/specification/blob/main/schema/2025-11-25/schema.ts)

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, definitions in the schema may reserve particular names for purpose-specific metadata, as declared in those definitions.</p></details>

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
