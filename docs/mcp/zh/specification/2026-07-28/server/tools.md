---
title: "工具（Tools）"
outline: 2
prev: false
next: false
editLink: false
---

# 工具（Tools）

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/tools.mdx)

> Tools
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议允许服务器向语言模型提供工具。模型通过工具与外部系统交互，例如查询数据库、调用 API 或执行计算。每个工具都有名称和描述其结构的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows servers to expose tools that can be invoked by language models. Tools enable models to interact with external systems, such as querying databases, calling APIs, or performing computations. Each tool is uniquely identified by a name and includes metadata describing its schema.</p></details>

**说明**

为便于阅读，本页的请求示例省略了 `_meta` 请求元数据（`io.modelcontextprotocol/protocolVersion`、`io.modelcontextprotocol/clientInfo` 和 `io.modelcontextprotocol/clientCapabilities`）。实际发送的每个请求都必须包含 `_meta` 中的必填字段，详见 `_meta`。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the &#96;_meta&#96; request metadata (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientInfo&#96;, and &#96;io.modelcontextprotocol/clientCapabilities&#96;). Every request MUST include the required &#96;_meta&#96; fields; see &#96;_meta&#96;.</p></details>

## 用户交互模式

MCP 工具由模型控制。语言模型可以根据对上下文的理解和用户提示，自动发现并调用工具。

<details class="mcp-en"><summary>英文对照</summary><p>Tools in MCP are designed to be model-controlled, meaning that the language model can discover and invoke tools automatically based on its contextual understanding and the user's prompts.</p></details>

各实现仍可选择适合自身的交互界面来提供工具。协议没有规定唯一的用户交互模式。

<details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose tools through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

**警告**

出于安全和信任考虑，应该始终让人参与决策，并允许用户拒绝工具调用。

<details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny tool invocations.</p></details>

应用程序应该做到以下几点。

<details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details>

- 明确展示哪些工具对 AI 模型可用。

<details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes clear which tools are being exposed to the AI model</p></details>

- 工具使用过程中提供清晰可见的提示。

<details class="mcp-en"><summary>英文对照</summary><p>- Insert clear visual indicators when tools are invoked</p></details>

- 操作前向用户请求确认，确保用户参与决策。

<details class="mcp-en"><summary>英文对照</summary><p>- Present confirmation prompts to the user for operations, to ensure a human is in the loop</p></details>

## 能力

提供工具的服务器必须声明 `tools` 能力。

<details class="mcp-en"><summary>英文对照</summary><p>Servers that support tools MUST declare the &#96;tools&#96; capability:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "tools": {&#10;      "listChanged": true&#10;    }&#10;  }&#10;}</code></pre>

`listChanged` 表示服务器是否会在可用工具列表发生变化时发出通知。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;listChanged&#96; indicates whether the server will emit notifications when the list of available tools changes.</p></details>

声明 `tools` 能力的服务器 必须 以请求客户当前可用的一套工具响应 `tools/list` 请求。 这个集 可以 是空的， 可以 随着时间变化(参见列表更改通知)，但 不得 因每次连接而异，或作为其他请求在连接上的副作用。 可以 集因请求中提交的授权而异——例如只归还调用者所允许的范围范围的工具——因为证书是每请求输入，而不是连接状态。

[List Changed Notification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#list-changed-notification)

<details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the &#96;tools&#96; capability MUST respond to &#96;tools/list&#96; requests with the set of tools currently available to the requesting client. This set MAY be empty and MAY change over time (see List Changed Notification), but MUST NOT vary per-connection or as a side effect of other requests on the connection. The set MAY vary by the authorization presented on the request — for example, returning only the tools the caller's granted scopes permit — since credentials are per-request input, not connection state.</p></details>

服务器 应该 以定序返回工具(即当基本工具集没有改变时，对请求的相同排序). 定时命令使客户端能够可靠地缓存工具列表，并在工具包含在模型上下文时，改进LLM的快速缓存命中率。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return tools in a deterministic order (i.e., the same ordering across requests when the underlying set of tools has not changed). Deterministic ordering enables clients to reliably cache the tool list and improves LLM prompt cache hit rates when tools are included in model context.</p></details>

## 协议消息

### 列出工具

为了发现可用的工具，客户端发送一个 `tools/list` 请求。 这个操作支持帕吉化和缓冲。

[分页](/mcp/zh/specification/2026-07-28/server/utilities/pagination) · [缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>To discover available tools, clients send a &#96;tools/list&#96; request. This operation supports pagination and caching.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "tools": [&#10;      {&#10;        "name": "get_weather",&#10;        "title": "Weather Information Provider",&#10;        "description": "Get current weather information for a location",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "location": {&#10;              "type": "string",&#10;              "description": "City name or zip code"&#10;            }&#10;          },&#10;          "required": ["location"]&#10;        },&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/weather-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor",&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

### 调用工具

调用工具时，客户端发送一个 `tools/call` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To invoke a tool, clients send a &#96;tools/call&#96; request:</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "location": "New York"&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy"&#10;      }&#10;    ],&#10;    "isError": false&#10;  }&#10;}</code></pre>

### 输入所需工具结果

服务器 可以 以一个 `InputRequiredResult` 回应 `tools/call` ，表示在完成工具调用之前需要额外的输入。 这遵循了多轮旅行请求机制。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>Servers MAY respond to &#96;tools/call&#96; with an &#96;InputRequiredResult&#96; to indicate that additional input is needed before the tool call can be completed. This follows the multi round-trip requests mechanism.</p></details>

在以输入回复重试请求时，客户端包括 `inputResponses` ，如果由服务器提供，则在请求参数中包括 `requestState` :

<details class="mcp-en"><summary>英文对照</summary><p>When retrying the request with input responses, clients include &#96;inputResponses&#96; and, if provided by the server, &#96;requestState&#96; in the request parameters:</p></details>

所需输入回复：

<details class="mcp-en"><summary>英文对照</summary><p>Input Required Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "resultType": "input_required",&#10;    "inputRequests": {&#10;      "github_login": {&#10;        "method": "elicitation/create",&#10;        "params": {&#10;          "mode": "form",&#10;          "message": "Please provide your GitHub username",&#10;          "requestedSchema": {&#10;            "type": "object",&#10;            "properties": {&#10;              "name": { "type": "string" }&#10;            },&#10;            "required": ["name"]&#10;          }&#10;        }&#10;      }&#10;    },&#10;    "requestState": "eyJsb2NhdGlvbiI6Ik5ldyBZb3JrIn0..."&#10;  }&#10;}</code></pre>

重试输入回复：

<details class="mcp-en"><summary>英文对照</summary><p>Retry with Input Responses:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "location": "New York"&#10;    },&#10;    "inputResponses": {&#10;      "github_login": {&#10;        "action": "accept",&#10;        "content": {&#10;          "name": "octocat"&#10;        }&#10;      }&#10;    },&#10;    "requestState": "eyJsb2NhdGlvbiI6Ik5ldyBZb3JrIn0..."&#10;  }&#10;}</code></pre>

注意 JSON-RPC `id` 必须 初请与复试不同。

<details class="mcp-en"><summary>英文对照</summary><p>Note that the JSON-RPC &#96;id&#96; MUST be different between the initial request and the retry.</p></details>

### 已更改的通知

工具清单有变化时，已声明 `listChanged` 能力的服务器应该通知已打开 `subscriptions/listen` 流且指定 `toolsListChanged: true` 的客户端。

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>When the list of available tools changes, servers that declared the &#96;listChanged&#96; capability SHOULD send a notification to clients that have opened a &#96;subscriptions/listen&#96; stream with &#96;toolsListChanged: true&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/tools/list_changed",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/subscriptionId": "listen-1"&#10;    }&#10;  }&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant LLM&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Discovery&#10;    Client-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Client: List of tools&#10;&#10;    Note over Client,LLM: Tool Selection&#10;    LLM-&gt;&gt;Client: Select tool to use&#10;&#10;    Note over Client,Server: Invocation&#10;    Client-&gt;&gt;Server: tools/call&#10;    Server--&gt;&gt;Client: Tool result&#10;    Client-&gt;&gt;LLM: Process result&#10;&#10;    opt listChanged&#10;      Client-&gt;&gt;Server: subscriptions/listen (toolsListChanged: true)&#10;      Server--)Client: notifications/subscriptions/acknowledged&#10;      Note over Client,Server: Updates&#10;      Server--)Client: notifications/tools/list_changed&#10;      Client-&gt;&gt;Server: tools/list&#10;      Server--&gt;&gt;Client: Updated tools&#10;    end</code></pre>

## 数据类型

### 工具

工具定义包括：

<details class="mcp-en"><summary>英文对照</summary><p>A tool definition includes:</p></details>

- `name` :工具的独特标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: Unique identifier for the tool</p></details>

- `title` :工具的可选人读名，用于展示目的。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;title&#96;: Optional human-readable name of the tool for display purposes.</p></details>

- `description` :功能的可选人可读描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Optional human-readable description of functionality</p></details>

- `icons` :在用户界面中显示的可选图标阵列

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;icons&#96;: Optional array of icons for display in user interfaces</p></details>

- `inputSchema` : JSON Schema 界定预期参数

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputSchema&#96;: JSON Schema defining expected parameters</p></details>

- 遵循 JSON Schema 使用准则

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details>

-如果不存在 `$schema` 字段，默认为2020-12

<details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no &#96;$schema&#96; field is present</p></details>

- 必须 是一个有效的 JSON Schema 对象(不是 `null` )

<details class="mcp-en"><summary>英文对照</summary><p>- MUST be a valid JSON Schema object (not &#96;null&#96;)</p></details>

-对于没有参数的工具，使用其中一种有效的方法：

<details class="mcp-en"><summary>英文对照</summary><p>- For tools with no parameters, use one of these valid approaches:</p></details>

- `{ "type": "object", "additionalProperties": false }` -建议：明确只接受空物体

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;&#123; "type": "object", "additionalProperties": false &#125;&#96; - Recommended: explicitly accepts only empty objects</p></details>

- `{ "type": "object" }` - 接受任何对象(包括带有属性)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;&#123; "type": "object" &#125;&#96; - accepts any object (including with properties)</p></details>

- 属性 可以 包括一个 `x-mcp-header` 注释，以显示参数值为 HTTP 头

[x-mcp-header](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#x-mcp-header)

<details class="mcp-en"><summary>英文对照</summary><p>- Properties MAY include an &#96;x-mcp-header&#96; annotation to expose parameter values as HTTP headers</p></details>

- `outputSchema` :可选 JSON Schema 定义预期输出结构

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;outputSchema&#96;: Optional JSON Schema defining expected output structure</p></details>

- 遵循 JSON Schema 使用准则

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details>

-如果不存在 `$schema` 字段，默认为2020-12

<details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no &#96;$schema&#96; field is present</p></details>

- `annotations` :描述工具行为的可选属性

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;annotations&#96;: Optional properties describing tool behavior</p></details>

**警告**

对于信任和安全性，客户端 必须 认为工具说明除非来自信任的服务器，否则是不信任的。

<details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, clients MUST consider tool annotations to be untrusted unless they come from trusted servers.</p></details>

#### 工具名称

- 工具名称 应该 长度在1到128个字符之间(包含).

<details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be between 1 and 128 characters in length (inclusive).</p></details>

- 工具名称 应该 被视为对案件有敏感认识。

<details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be considered case-sensitive.</p></details>

- 应该 是唯一允许使用的字符：大写和小写ASCII字母(A-Z, a-z)，数字(0-9)，下划线(QQ)，连字符(-)，和点(.

<details class="mcp-en"><summary>英文对照</summary><p>- The following SHOULD be the only allowed characters: uppercase and lowercase ASCII letters (A-Z, a-z), digits (0-9), underscore (\_), hyphen (-), and dot (.)</p></details>

- 工具名称 不应 包含空格，逗号，或其他特殊字符。

<details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD NOT contain spaces, commas, or other special characters.</p></details>

- 工具名称 应该 在服务器内是独一无二的。

<details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be unique within a server.</p></details>

- 示例有效工具名称：

<details class="mcp-en"><summary>英文对照</summary><p>- Example valid tool names:</p></details>

- `getUser`

- `DATA_EXPORT_v2`

- `admin.tools.list`

**说明**

工具名称独有性被限制在一个单一的服务器上。 客户端或代理来自多个服务器的聚合工具 可以 遇到命名碰撞(例如，两个服务器各曝光一个 `search` 工具)，以及 应该 实施一个带有服务器标识符的前缀工具名称等解析策略。

<details class="mcp-en"><summary>英文对照</summary><p>Tool name uniqueness is scoped to a single server. Clients or proxies that aggregate tools from multiple servers MAY encounter naming collisions (for example, two servers each exposing a &#96;search&#96; tool) and SHOULD implement a disambiguation strategy such as prefixing tool names with a server identifier.</p></details>

服务器 `name` (来自 `serverInfo` )不能保证是服务器之间独有的，并且 不应 是混淆的依赖。

<details class="mcp-en"><summary>英文对照</summary><p>The server &#96;name&#96; (from &#96;serverInfo&#96;) is not guaranteed to be unique across servers and SHOULD NOT be relied upon for disambiguation.</p></details>

#### x-mcp 头

`x-mcp-header` 扩展属性允许服务器在使用 Streamable HTTP 传输时指定特定工具参数，以映射到HTTP头。 这使得网络中介(负载平衡器，代理，WAFs)能够基于参数值进行路由和处理请求，而不解析请求体。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;x-mcp-header&#96; extension property allows servers to designate specific tool parameters to be mirrored into HTTP headers when using the Streamable HTTP transport. This enables network intermediaries (load balancers, proxies, WAFs) to route and process requests based on parameter values without parsing the request body.</p></details>

`x-mcp-header` 财产直接置于要映射的财产的 JSON Schema 之内。 它的值指定了结果 `Mcp-Param-{name}` HTTP 头部分的名称。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;x-mcp-header&#96; property is placed directly within the JSON Schema of the property to be mirrored. Its value specifies the name portion of the resulting &#96;Mcp-Param-&#123;name&#125;&#96; HTTP header.</p></details>

`x-mcp-header` 价值的限制：

<details class="mcp-en"><summary>英文对照</summary><p>Constraints on &#96;x-mcp-header&#96; values:</p></details>

- 不得 空的 - 空的 - 不得 be empty\]

<details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT be empty</p></details>

- 必须 匹配 HTTP 字段名称符号语法 ( `1*tchar` , RFC 9110 节 5.1)

[RFC 9110 Section 5.1](https://datatracker.ietf.org/doc/html/rfc9110#section-5.1)

<details class="mcp-en"><summary>英文对照</summary><p>- MUST match HTTP field-name token syntax (&#96;1*tchar&#96;, RFC 9110 Section 5.1)</p></details>

- 不得 包含控制字符，包括车厢返回(CR, `\r` )或线路信号(LF, `\n` )

<details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT contain control characters, including carriage return (CR, &#96;\r&#96;) or line feed (LF, &#96;\n&#96;)</p></details>

- 必须 在 `inputSchema` 中所有 `x-mcp-header` 值中，无区分大小写的独特性

<details class="mcp-en"><summary>英文对照</summary><p>- MUST be case-insensitively unique among all &#96;x-mcp-header&#96; values in the &#96;inputSchema&#96;</p></details>

- 必须 仅适用于原始类型的参数(整数，字符串，布尔). 不允许有 `number` 类型的参数。 整数 必须 是在使用 IEEE754 双精度浮点数表示的整数的安全范围内(−2&lt;sup&gt;53&lt;/sup 1&gt;至2&lt;sup&gt;53&lt;/sup 1).

<details class="mcp-en"><summary>英文对照</summary><p>- MUST only be applied to parameters with primitive types (integer, string, boolean). Parameters with type &#96;number&#96; are not permitted. Integer values MUST be within the safe range for integers represented using IEEE754 double-precision floating point numbers (−2&lt;sup&gt;53&lt;/sup&gt;+1 to 2&lt;sup&gt;53&lt;/sup&gt;−1)</p></details>

- 必须 仅适用于从图案根中可按自定义标题从工具参数中定义的属性\_statical可达\_，该参数还定义了标题值如何从调用参数中提取

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>- MUST only be applied to properties that are _statically reachable_ from the schema root, as defined in Custom Headers from Tool Parameters, which also defines how header values are extracted from call arguments</p></details>

使用 Streamable HTTP 传输 必须 的客户拒绝任何 `x-mcp-header` 值违反这些限制的工具定义。 拒绝表示客户端 必须 将无效工具排除在 `tools/list` 的结果之外。 客户端 应该 在拒绝工具定义时日志一个警告，包括工具名称和拒绝原因。 这确保了单一的不正确工具定义不会阻止其他有效工具的使用。 使用其他传输(如 stdio )的客户 可以 完全忽略了 `x-mcp-header` 说明。

<details class="mcp-en"><summary>英文对照</summary><p>Clients using the Streamable HTTP transport MUST reject tool definitions where any &#96;x-mcp-header&#96; value violates these constraints. Rejection means the client MUST exclude the invalid tool from the result of &#96;tools/list&#96;. Clients SHOULD log a warning when rejecting a tool definition, including the tool name and the reason for rejection. This ensures that a single malformed tool definition does not prevent other valid tools from being used. Clients using other transports (e.g., stdio) MAY ignore &#96;x-mcp-header&#96; annotations entirely.</p></details>

示例工具定义，附有 `x-mcp-header` :

<details class="mcp-en"><summary>英文对照</summary><p>Example tool definition with &#96;x-mcp-header&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "execute_sql",&#10;  "description": "Execute SQL on Google Cloud Spanner",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "region": {&#10;        "type": "string",&#10;        "description": "The region to execute the query in",&#10;        "x-mcp-header": "Region"&#10;      },&#10;      "query": {&#10;        "type": "string",&#10;        "description": "The SQL query to execute"&#10;      }&#10;    },&#10;    "required": ["region", "query"]&#10;  }&#10;}</code></pre>

在这个例子中，当工具被调用与 `"region": "us-west1"` 时，客户端会将标题 `Mcp-Param-Region: us-west1` 添加到HTTP请求中。

<details class="mcp-en"><summary>英文对照</summary><p>In this example, when the tool is called with &#96;"region": "us-west1"&#96;, the client adds the header &#96;Mcp-Param-Region: us-west1&#96; to the HTTP request.</p></details>

**警告**

服务器开发者 不应 将敏感参数(密码，API密钥，符号，PII)标记为 `x-mcp-header` ，因为请求头值可见于网络中介。

<details class="mcp-en"><summary>英文对照</summary><p>Server developers SHOULD NOT mark sensitive parameters (passwords, API keys, tokens, PII) with &#96;x-mcp-header&#96;, as header values are visible to network intermediaries.</p></details>

### 工具结果

工具结果可能包含结构化或非结构化的内容。

[structured](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#structured-content)

<details class="mcp-en"><summary>英文对照</summary><p>Tool results may contain structured or unstructured content.</p></details>

unstructive 内容在结果的 `content` 字段中返回，并可以包含不同类型多内容项目：

<details class="mcp-en"><summary>英文对照</summary><p>Unstructured content is returned in the &#96;content&#96; field of a result, and can contain multiple content items of different types:</p></details>

**说明**

所有内容类型(文本，图像，音频，资源链接，以及嵌入式资源)都支持可选说明，提供关于受众，优先级，修改时间的元数据。 这是资源和提示所用的相同的注释格式。

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>All content types (text, image, audio, resource links, and embedded resources) support optional annotations that provide metadata about audience, priority, and modification times. This is the same annotation format used by resources and prompts.</p></details>

#### 文本内容

*json*

<pre v-pre><code>{&#10;  "type": "text",&#10;  "text": "Tool result text"&#10;}</code></pre>

#### 图像内容

*json*

<pre v-pre><code>{&#10;  "type": "image",&#10;  "data": "base64-encoded-data",&#10;  "mimeType": "image/png",&#10;  "annotations": {&#10;    "audience": ["user"],&#10;    "priority": 0.9&#10;  }&#10;}</code></pre>

#### 音频内容

*json*

<pre v-pre><code>{&#10;  "type": "audio",&#10;  "data": "base64-encoded-audio-data",&#10;  "mimeType": "audio/wav"&#10;}</code></pre>

#### 资源链接

一个工具 可以 返回到资源链接，以提供额外上下文或数据。 在这种情况下，工具会返回一个可以被客户端订阅或获取的URI:

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>A tool MAY return links to Resources, to provide additional context or data. In this case, the tool will return a URI that can be subscribed to or fetched by the client:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "resource_link",&#10;  "uri": "file:///project/src/main.rs",&#10;  "name": "main.rs",&#10;  "description": "Primary application entry point",&#10;  "mimeType": "text/x-rust"&#10;}</code></pre>

资源链接支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Resource links support the same Resource annotations as regular resources to help clients understand how to use them.</p></details>

**提示**

工具返回的资源链接不能保证在一项 `resources/list` 请求的结果中出现。

<details class="mcp-en"><summary>英文对照</summary><p>Resource links returned by tools are not guaranteed to appear in the results of a &#96;resources/list&#96; request.</p></details>

#### 嵌入资源

资源 可以 被嵌入，以使用合适的URI方案提供附加上下文或数据。 使用嵌入式资源的服务器 应该 执行 `resources` 能力：

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Resources MAY be embedded to provide additional context or data using a suitable URI scheme. Servers that use embedded resources SHOULD implement the &#96;resources&#96; capability:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "resource",&#10;  "resource": {&#10;    "uri": "file:///project/src/main.rs",&#10;    "mimeType": "text/x-rust",&#10;    "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;  },&#10;  "annotations": {&#10;    "audience": ["user", "assistant"],&#10;    "priority": 0.7,&#10;    "lastModified": "2025-05-03T14:30:00Z"&#10;  }&#10;}</code></pre>

嵌入资源支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Embedded resources support the same Resource annotations as regular resources to help clients understand how to use them.</p></details>

#### 结构化内容

结构化内容作为JSON值在结果的 `structuredContent` 字段返回。 它可以是任意 JSON 值（对象、数组、字符串、数字、布尔值或 null）。若工具定义了 `outputSchema`，该值必须符合相应定义。

<details class="mcp-en"><summary>英文对照</summary><p>Structured content is returned as a JSON value in the &#96;structuredContent&#96; field of a result. This can be any JSON value (object, array, string, number, boolean, or null) that conforms to the tool's &#96;outputSchema&#96; if one is defined.</p></details>

对于向后兼容性，一个返回结构化内容 应该 的工具，也返回一个文本连接块中序列化的JSON.

<details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, a tool that returns structured content SHOULD also return the serialized JSON in a TextContent block.</p></details>

**说明**

`structuredContent` 是服务器生成的结果数据，与LLM"结构化输出"(schema-contracted model generation)无关。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;structuredContent&#96; is server-produced result data and is unrelated to LLM "structured outputs" (schema-constrained model generation).</p></details>

#### 输出Schema

工具还可以提供一种产出计划，用于验证结构化结果。 如果提供产出计划：

<details class="mcp-en"><summary>英文对照</summary><p>Tools may also provide an output schema for validation of structured results. If an output schema is provided:</p></details>

- 服务器 必须 提供符合这个计划的结构化结果。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST provide structured results that conform to this schema.</p></details>

- 客户 应该 对照这一计划验证结构化结果。

<details class="mcp-en"><summary>英文对照</summary><p>- Clients SHOULD validate structured results against this schema.</p></details>

带有输出图案的示例工具：

<details class="mcp-en"><summary>英文对照</summary><p>Example tool with output schema:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "get_weather_data",&#10;  "title": "Weather Data Retriever",&#10;  "description": "Get current weather data for a location",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "location": {&#10;        "type": "string",&#10;        "description": "City name or zip code"&#10;      }&#10;    },&#10;    "required": ["location"]&#10;  },&#10;  "outputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "temperature": {&#10;        "type": "number",&#10;        "description": "Temperature in celsius"&#10;      },&#10;      "conditions": {&#10;        "type": "string",&#10;        "description": "Weather conditions description"&#10;      },&#10;      "humidity": {&#10;        "type": "number",&#10;        "description": "Humidity percentage"&#10;      }&#10;    },&#10;    "required": ["temperature", "conditions", "humidity"]&#10;  }&#10;}</code></pre>

此工具的示例有效响应：

<details class="mcp-en"><summary>英文对照</summary><p>Example valid response for this tool:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 5,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "{\"temperature\": 22.5, \"conditions\": \"Partly cloudy\", \"humidity\": 65}"&#10;      }&#10;    ],&#10;    "structuredContent": {&#10;      "temperature": 22.5,&#10;      "conditions": "Partly cloudy",&#10;      "humidity": 65&#10;    }&#10;  }&#10;}</code></pre>

带有数组输出图的示例工具：

<details class="mcp-en"><summary>英文对照</summary><p>Example tool with array output schema:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "list_users",&#10;  "title": "User List",&#10;  "description": "Returns a list of all users",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {}&#10;  },&#10;  "outputSchema": {&#10;    "type": "array",&#10;    "items": {&#10;      "type": "object",&#10;      "properties": {&#10;        "id": { "type": "string" },&#10;        "name": { "type": "string" },&#10;        "email": { "type": "string" }&#10;      },&#10;      "required": ["id", "name", "email"]&#10;    }&#10;  }&#10;}</code></pre>

数组输出工具的示例有效响应：

<details class="mcp-en"><summary>英文对照</summary><p>Example valid response for a tool with array output:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 6,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Found 2 users: Alice (alice@example.com) and Bob (bob@example.com)."&#10;      }&#10;    ],&#10;    "structuredContent": [&#10;      { "id": "1", "name": "Alice", "email": "alice@example.com" },&#10;      { "id": "2", "name": "Bob", "email": "bob@example.com" }&#10;    ]&#10;  }&#10;}</code></pre>

提供产出计划有助于客户和法学硕士了解和适当处理结构化工具产出，方法是：

<details class="mcp-en"><summary>英文对照</summary><p>Providing an output schema helps clients and LLMs understand and properly handle structured tool outputs by:</p></details>

- 使答复得到严格的计划验证

<details class="mcp-en"><summary>英文对照</summary><p>- Enabling strict schema validation of responses</p></details>

- 提供类型的信息，以便更好地与编程语言相结合

<details class="mcp-en"><summary>英文对照</summary><p>- Providing type information for better integration with programming languages</p></details>

- 指导客户和法学硕士正确分析并使用返回的数据

<details class="mcp-en"><summary>英文对照</summary><p>- Guiding clients and LLMs to properly parse and utilize the returned data</p></details>

- 支持更好的文献和开发者经验

<details class="mcp-en"><summary>英文对照</summary><p>- Supporting better documentation and developer experience</p></details>

### 示马示例

#### 默认2020-12 计划工具：

*json*

<pre v-pre><code>{&#10;  "name": "calculate_sum",&#10;  "description": "Add two numbers",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "a": { "type": "number" },&#10;      "b": { "type": "number" }&#10;    },&#10;    "required": ["a", "b"]&#10;  }&#10;}</code></pre>

#### 带有明确草案07计划的工具：

*json*

<pre v-pre><code>{&#10;  "name": "calculate_sum",&#10;  "description": "Add two numbers",&#10;  "inputSchema": {&#10;    "$schema": "http://json-schema.org/draft-07/schema#",&#10;    "type": "object",&#10;    "properties": {&#10;      "a": { "type": "number" },&#10;      "b": { "type": "number" }&#10;    },&#10;    "required": ["a", "b"]&#10;  }&#10;}</code></pre>

#### 无参数的工具：

*json*

<pre v-pre><code>{&#10;  "name": "get_current_time",&#10;  "description": "Returns the current server time",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "additionalProperties": false&#10;  }&#10;}</code></pre>

## 状态工具

**说明**

本节为工具设计非规范性指导。 协议中没有状态手柄的概念;从线条的角度来说，一个手柄是工具结果中的普通字符串，以及一个普通的参数到后续的工具调用。

<details class="mcp-en"><summary>英文对照</summary><p>This section is non-normative guidance for tool design. The protocol has no concept of a state handle; from the wire's perspective a handle is an ordinary string in a tool result and an ordinary argument to subsequent tool calls.</p></details>

MCP 没有协议级会话，因此服务器不能依赖默认的每连接状态将一个工具调用连接到下一个。 需要保持状态的服务器跨调用——购物车，打开浏览器上下文，数据库交易——应该通过从创建工具返回一个明确的手柄，并接受这个手柄作为后续调用的论据来完成。

<details class="mcp-en"><summary>英文对照</summary><p>MCP has no protocol-level session, so a server cannot rely on implicit per-connection state to relate one tool call to the next. Servers that need to maintain state across calls — a shopping cart, an open browser context, a database transaction — should do so by returning an explicit handle from a creation tool and accepting that handle as an argument on subsequent calls.</p></details>

例如，管理购物车的服务器可能会暴露：

<details class="mcp-en"><summary>英文对照</summary><p>For example, a server that manages a shopping cart might expose:</p></details>

*jsonc*

<pre v-pre><code>// → tools/call&#10;{ "name": "create_basket", "arguments": {} }&#10;&#10;// ← result&#10;{&#10;  "content": [{ "type": "text", "text": "Created basket bsk_a1b2c3" }],&#10;  "structuredContent": { "basket_id": "bsk_a1b2c3" }&#10;}&#10;&#10;// → tools/call&#10;{&#10;  "name": "add_item",&#10;  "arguments": { "basket_id": "bsk_a1b2c3", "sku": "..." }&#10;}</code></pre>

该模型负责将 `basket_id` 向前推;服务器将车厢内容存储在该键下，并在每次调用中查找。

<details class="mcp-en"><summary>英文对照</summary><p>The model is responsible for carrying &#96;basket_id&#96; forward; the server stores the cart contents under that key and looks them up on each call.</p></details>

服务器在设计手柄时应考虑：

<details class="mcp-en"><summary>英文对照</summary><p>When designing handles, servers should consider:</p></details>

- 授权。 对于认证的服务器，一个手柄是名称，而不是能力。 服务器应当验证每个调用上对接机柄的调用者授权。 对于未经认证的服务器，在操作柄必然是无记名符号的地方，它应该用足够的 (例如UUIDv4)生成，并赋予一个有限定的寿命。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization. For authenticated servers, a handle is a name, not a capability. The server should validate the caller's authorization against the handle on every call. For unauthenticated servers, where the handle is necessarily a bearer token, it should be generated with sufficient entropy (e.g., a UUIDv4) and given a bounded lifetime.</p></details>

-不透明 处理编码内部结构邀请解析或猜测;不透明的标识符不。

<details class="mcp-en"><summary>英文对照</summary><p>- Opacity. Handles that encode internal structure invite parsing or guessing; opaque identifiers do not.</p></details>

- 一辈子 因为处理比任何单一连接都活性强，所以服务器的保存政策应该在创建工具的描述中说明(例如"baskets在24小时的不活动后过期")，所以模型在决定创建状态时可以看见。

<details class="mcp-en"><summary>英文对照</summary><p>- Lifetime. Because handles outlive any single connection, the server's retention policy should be stated in the creation tool's description (e.g., "baskets expire after 24 hours of inactivity") so the model can see it when deciding to create state.</p></details>

- 过期错误。 调用一个过期或未知的手柄，应该返回一个工具执行错误，这样模型就可以通过创建新的工具来恢复。

<details class="mcp-en"><summary>英文对照</summary><p>- Expiry errors. A call against an expired or unknown handle should return a tool execution error that says so, so the model can recover by creating a new one.</p></details>

## 错误处理

工具使用两种错误报告机制：

<details class="mcp-en"><summary>英文对照</summary><p>Tools use two error reporting mechanisms:</p></details>

1. 协议错误表明，请求结构本身存在问题，即模型不太可能能够修复：

<details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors indicate issues with the request structure itself that models are less likely to be able to fix:</p></details>

- 未知工具

<details class="mcp-en"><summary>英文对照</summary><p>- Unknown tool</p></details>

- 错误的请求(不符合CallTooleresh chema的要求)

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>- Malformed requests (requests that fail to satisfy CallToolRequest schema)</p></details>

- 服务器错误

<details class="mcp-en"><summary>英文对照</summary><p>- Server errors</p></details>

以标准 JSON-RPC 错误返回：

<details class="mcp-en"><summary>英文对照</summary><p>They are returned as standard JSON-RPC errors:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Unknown tool: invalid_tool_name"&#10;  }&#10;}</code></pre>

2. 工具执行错误包含可操作反馈，语言模型可以用来自我更正，并使用调整参数重试：

<details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors contain actionable feedback that language models can use to self-correct and retry with adjusted parameters:</p></details>

- API失败

<details class="mcp-en"><summary>英文对照</summary><p>- API failures</p></details>

- 输入验证错误(例如格式错误、值超出范围)

<details class="mcp-en"><summary>英文对照</summary><p>- Input validation errors (e.g., date in wrong format, value out of range)</p></details>

- 商业逻辑错误

<details class="mcp-en"><summary>英文对照</summary><p>- Business logic errors</p></details>

报告内容为工具结果 `isError: true` :

<details class="mcp-en"><summary>英文对照</summary><p>They are reported in tool results with &#96;isError: true&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Invalid departure date: must be in the future. Current date is 08/08/2025."&#10;      }&#10;    ],&#10;    "isError": true&#10;  }&#10;}</code></pre>

客户端 可以 为语言模型提供协议错误，尽管这些错误不太可能导致成功恢复。 客户端 应该 为语言模型提供工具执行错误，以进行自我更正。

<details class="mcp-en"><summary>英文对照</summary><p>Clients MAY provide protocol errors to language models, though these are less likely to result in successful recovery. Clients SHOULD provide tool execution errors to language models to enable self-correction.</p></details>

## 安全注意事项

1. 服务器 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST:</p></details>

- 验证所有工具输入

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all tool inputs</p></details>

- 实施适当的出入控制

<details class="mcp-en"><summary>英文对照</summary><p>- Implement proper access controls</p></details>

- 使用限制费率的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Rate limit tool invocations</p></details>

- 使工具产出具有安全性

<details class="mcp-en"><summary>英文对照</summary><p>- Sanitize tool outputs</p></details>

2. 客户端 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details>

- 迅速要求用户确认敏感业务

<details class="mcp-en"><summary>英文对照</summary><p>- Prompt for user confirmation on sensitive operations</p></details>

-在调用服务器前向用户显示工具输入，以避免恶意或意外数据过滤

<details class="mcp-en"><summary>英文对照</summary><p>- Show tool inputs to the user before calling the server, to avoid malicious or accidental data exfiltration</p></details>

-在传递到 LLM 之前验证工具结果

<details class="mcp-en"><summary>英文对照</summary><p>- Validate tool results before passing to LLM</p></details>

-在验证工具输入和产出时遵守 `$ref` 号决议要求，对照 `inputSchema` 和 `outputSchema`

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Follow the &#96;$ref&#96; resolution requirements when validating tool inputs and outputs against &#96;inputSchema&#96; and &#96;outputSchema&#96;</p></details>

- 执行工具调用的超时程序

<details class="mcp-en"><summary>英文对照</summary><p>- Implement timeouts for tool calls</p></details>

- 用于审计目的的日志工具

<details class="mcp-en"><summary>英文对照</summary><p>- Log tool usage for audit purposes</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
