---
title: "工具（Tools）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 工具（Tools）

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/server/tools.mdx)

> Tools
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议允许服务器向语言模型提供工具。模型通过工具与外部系统交互，例如查询数据库、调用 API 或执行计算。每个工具都有名称和描述其结构的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows servers to expose tools that can be invoked by language models. Tools enable models to interact with external systems, such as querying databases, calling APIs, or performing computations. Each tool is uniquely identified by a name and includes metadata describing its schema.</p></details>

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

## 协议消息

### 列出工具

为了发现可用的工具，客户端发送一个 `tools/list` 请求。 此操作支持 pagination.

[分页](/mcp/zh/specification/2025-11-25/server/utilities/pagination)

<details class="mcp-en"><summary>英文对照</summary><p>To discover available tools, clients send a &#96;tools/list&#96; request. This operation supports pagination.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "tools": [&#10;      {&#10;        "name": "get_weather",&#10;        "title": "Weather Information Provider",&#10;        "description": "Get current weather information for a location",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "location": {&#10;              "type": "string",&#10;              "description": "City name or zip code"&#10;            }&#10;          },&#10;          "required": ["location"]&#10;        },&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/weather-icon.png",&#10;            "mimeType": "image/png",&#10;            "sizes": ["48x48"]&#10;          }&#10;        ],&#10;        "execution": {&#10;          "taskSupport": "optional"&#10;        }&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor"&#10;  }&#10;}</code></pre>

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

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy"&#10;      }&#10;    ],&#10;    "isError": false&#10;  }&#10;}</code></pre>

### 已更改的通知

工具清单变化时，已声明 `listChanged` 能力的服务器应该发送通知。

<details class="mcp-en"><summary>英文对照</summary><p>When the list of available tools changes, servers that declared the &#96;listChanged&#96; capability SHOULD send a notification:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/tools/list_changed"&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant LLM&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Discovery&#10;    Client-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Client: List of tools&#10;&#10;    Note over Client,LLM: Tool Selection&#10;    LLM-&gt;&gt;Client: Select tool to use&#10;&#10;    Note over Client,Server: Invocation&#10;    Client-&gt;&gt;Server: tools/call&#10;    Server--&gt;&gt;Client: Tool result&#10;    Client-&gt;&gt;LLM: Process result&#10;&#10;    Note over Client,Server: Updates&#10;    Server--)Client: tools/list_changed&#10;    Client-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Client: Updated tools</code></pre>

## 数据类型

### 工具

工具定义包括：

<details class="mcp-en"><summary>英文对照</summary><p>A tool definition includes:</p></details>

- `name` :工具的独特标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: Unique identifier for the tool</p></details>

- `title` :工具的可选人读名，用于展示目的。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;title&#96;: Optional human-readable name of the tool for display purposes.</p></details>

- `description` :功能的可人读描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Human-readable description of functionality</p></details>

- `icons` :在用户界面中显示的可选图标阵列

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;icons&#96;: Optional array of icons for display in user interfaces</p></details>

- `inputSchema` : JSON Schema 界定预期参数

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputSchema&#96;: JSON Schema defining expected parameters</p></details>

- 遵循 JSON Schema 使用准则

[基础协议概览](/mcp/zh/specification/2025-11-25/basic/overview)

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

- `outputSchema` :可选 JSON Schema 定义预期输出结构

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;outputSchema&#96;: Optional JSON Schema defining expected output structure</p></details>

- 遵循 JSON Schema 使用准则

[基础协议概览](/mcp/zh/specification/2025-11-25/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details>

-如果不存在 `$schema` 字段，默认为2020-12

<details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no &#96;$schema&#96; field is present</p></details>

- `annotations` :描述工具行为的可选属性

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;annotations&#96;: Optional properties describing tool behavior</p></details>

- `execution` :描述与执行相关的属性的可选对象

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;execution&#96;: Optional object describing execution-related properties</p></details>

- `taskSupport` :指出此工具是否支持任务强化执行。 值： `"forbidden"` (默认), `"optional"` ，或 `"required"`

[任务](/mcp/zh/specification/2025-11-25/basic/utilities/tasks)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;taskSupport&#96;: Indicates whether this tool supports task-augmented execution. Values: &#96;"forbidden"&#96; (default), &#96;"optional"&#96;, or &#96;"required"&#96;</p></details>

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

- 获取用户

<details class="mcp-en"><summary>英文对照</summary><p>- getUser</p></details>

- 数据输出\_v2

<details class="mcp-en"><summary>英文对照</summary><p>- DATA_EXPORT_v2</p></details>

- 管理工具列表

<details class="mcp-en"><summary>英文对照</summary><p>- admin.tools.list</p></details>

### 工具结果

工具结果可能包含结构化或非结构化的内容。

[structured](https://modelcontextprotocol.io/specification/2025-11-25/server/tools#structured-content)

<details class="mcp-en"><summary>英文对照</summary><p>Tool results may contain structured or unstructured content.</p></details>

unstructive 内容在结果的 `content` 字段中返回，并可以包含不同类型多内容项目：

<details class="mcp-en"><summary>英文对照</summary><p>Unstructured content is returned in the &#96;content&#96; field of a result, and can contain multiple content items of different types:</p></details>

**说明**

所有内容类型(文本，图像，音频，资源链接，以及嵌入式资源)都支持可选说明，提供关于受众，优先级，修改时间的元数据。 这是资源和提示所用的相同的注释格式。

[资源（Resources）](/mcp/zh/specification/2025-11-25/server/resources)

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

[资源（Resources）](/mcp/zh/specification/2025-11-25/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>A tool MAY return links to Resources, to provide additional context or data. In this case, the tool will return a URI that can be subscribed to or fetched by the client:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "resource_link",&#10;  "uri": "file:///project/src/main.rs",&#10;  "name": "main.rs",&#10;  "description": "Primary application entry point",&#10;  "mimeType": "text/x-rust"&#10;}</code></pre>

资源链接支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。

[资源（Resources）](/mcp/zh/specification/2025-11-25/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Resource links support the same Resource annotations as regular resources to help clients understand how to use them.</p></details>

**提示**

工具返回的资源链接不能保证在一项 `resources/list` 请求的结果中出现。

<details class="mcp-en"><summary>英文对照</summary><p>Resource links returned by tools are not guaranteed to appear in the results of a &#96;resources/list&#96; request.</p></details>

#### 嵌入资源

资源 可以 被嵌入，以使用合适的URI方案提供附加上下文或数据。 使用嵌入式资源的服务器 应该 执行 `resources` 能力：

[资源（Resources）](/mcp/zh/specification/2025-11-25/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Resources MAY be embedded to provide additional context or data using a suitable URI scheme. Servers that use embedded resources SHOULD implement the &#96;resources&#96; capability:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "resource",&#10;  "resource": {&#10;    "uri": "file:///project/src/main.rs",&#10;    "mimeType": "text/x-rust",&#10;    "text": "fn main() {\n    println!(\"Hello world!\");\n}"&#10;  },&#10;  "annotations": {&#10;    "audience": ["user", "assistant"],&#10;    "priority": 0.7,&#10;    "lastModified": "2025-05-03T14:30:00Z"&#10;  }&#10;}</code></pre>

嵌入资源支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。

[资源（Resources）](/mcp/zh/specification/2025-11-25/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Embedded resources support the same Resource annotations as regular resources to help clients understand how to use them.</p></details>

#### 结构化内容

结构化内容在结果的 `structuredContent` 字段作为JSON对象返回。

<details class="mcp-en"><summary>英文对照</summary><p>Structured content is returned as a JSON object in the &#96;structuredContent&#96; field of a result.</p></details>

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

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 5,&#10;  "result": {&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "{\"temperature\": 22.5, \"conditions\": \"Partly cloudy\", \"humidity\": 65}"&#10;      }&#10;    ],&#10;    "structuredContent": {&#10;      "temperature": 22.5,&#10;      "conditions": "Partly cloudy",&#10;      "humidity": 65&#10;    }&#10;  }&#10;}</code></pre>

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

## 错误处理

工具使用两种错误报告机制：

<details class="mcp-en"><summary>英文对照</summary><p>Tools use two error reporting mechanisms:</p></details>

1. 协议错误：标准 JSON-RPC 对于诸如以下的问题错误：

<details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors: Standard JSON-RPC errors for issues like:</p></details>

- 未知的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Unknown tools</p></details>

- 错误的请求(不符合CallTooleresh chema的要求)

[数据结构参考（Schema）](/mcp/zh/specification/2025-11-25/schema)

<details class="mcp-en"><summary>英文对照</summary><p>- Malformed requests (requests that fail to satisfy CallToolRequest schema)</p></details>

- 服务器错误

<details class="mcp-en"><summary>英文对照</summary><p>- Server errors</p></details>

2. 工具执行错误：与 `isError: true` 一起在工具结果中报告：

<details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors: Reported in tool results with &#96;isError: true&#96;:</p></details>

- API失败

<details class="mcp-en"><summary>英文对照</summary><p>- API failures</p></details>

- 输入验证错误(例如格式错误、值超出范围)

<details class="mcp-en"><summary>英文对照</summary><p>- Input validation errors (e.g., date in wrong format, value out of range)</p></details>

- 商业逻辑错误

<details class="mcp-en"><summary>英文对照</summary><p>- Business logic errors</p></details>

工具执行错误包含可操作反馈，语言模型可以用来自我校正，并用调整的参数重试。 协议错误表明请求结构本身存在问题，模型不太可能能够修复。 客户端 应该 为语言模型提供工具执行错误，以进行自我更正。 客户端 可以 为语言模型提供协议错误，尽管这些错误不太可能导致成功恢复。

<details class="mcp-en"><summary>英文对照</summary><p>Tool Execution Errors contain actionable feedback that language models can use to self-correct and retry with adjusted parameters. Protocol Errors indicate issues with the request structure itself that models are less likely to be able to fix. Clients SHOULD provide tool execution errors to language models to enable self-correction. Clients MAY provide protocol errors to language models, though these are less likely to result in successful recovery.</p></details>

协议示例错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example protocol error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Unknown tool: invalid_tool_name"&#10;  }&#10;}</code></pre>

示例工具执行错误( 输入验证):

<details class="mcp-en"><summary>英文对照</summary><p>Example tool execution error (input validation):</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Invalid departure date: must be in the future. Current date is 08/08/2025."&#10;      }&#10;    ],&#10;    "isError": true&#10;  }&#10;}</code></pre>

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

- 执行工具调用的超时程序

<details class="mcp-en"><summary>英文对照</summary><p>- Implement timeouts for tool calls</p></details>

- 用于审计目的的日志工具

<details class="mcp-en"><summary>英文对照</summary><p>- Log tool usage for audit purposes</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
