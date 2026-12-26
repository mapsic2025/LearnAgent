---
title: "工具（Tools）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 工具（Tools）

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/server/tools.mdx)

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

[分页](/mcp/zh/specification/2025-03-26/server/utilities/pagination)

<details class="mcp-en"><summary>英文对照</summary><p>To discover available tools, clients send a &#96;tools/list&#96; request. This operation supports pagination.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "tools": [&#10;      {&#10;        "name": "get_weather",&#10;        "description": "Get current weather information for a location",&#10;        "inputSchema": {&#10;          "type": "object",&#10;          "properties": {&#10;            "location": {&#10;              "type": "string",&#10;              "description": "City name or zip code"&#10;            }&#10;          },&#10;          "required": ["location"]&#10;        }&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor"&#10;  }&#10;}</code></pre>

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

- `description` :功能的可人读描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Human-readable description of functionality</p></details>

- `inputSchema` : JSON Schema 界定预期参数

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputSchema&#96;: JSON Schema defining expected parameters</p></details>

- `annotations` :描述工具行为的可选属性

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;annotations&#96;: optional properties describing tool behavior</p></details>

**警告**

对于信任和安全性，客户端 必须 认为工具说明除非来自信任的服务器，否则是不信任的。

<details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, clients MUST consider tool annotations to be untrusted unless they come from trusted servers.</p></details>

### 工具结果

工具结果可以包含不同类型内容的多个项目：

<details class="mcp-en"><summary>英文对照</summary><p>Tool results can contain multiple content items of different types:</p></details>

#### 文本内容

*json*

<pre v-pre><code>{&#10;  "type": "text",&#10;  "text": "Tool result text"&#10;}</code></pre>

#### 图像内容

*json*

<pre v-pre><code>{&#10;  "type": "image",&#10;  "data": "base64-encoded-data",&#10;  "mimeType": "image/png"&#10;}</code></pre>

#### 音频内容

*json*

<pre v-pre><code>{&#10;  "type": "audio",&#10;  "data": "base64-encoded-audio-data",&#10;  "mimeType": "audio/wav"&#10;}</code></pre>

#### 嵌入资源

资源 可以 被嵌入，以提供额外上下文或数据，隐藏在客户端稍后可以订阅或再次获取的 URI 后面：

[资源（Resources）](/mcp/zh/specification/2025-03-26/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>Resources MAY be embedded, to provide additional context or data, behind a URI that can be subscribed to or fetched again by the client later:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "resource",&#10;  "resource": {&#10;    "uri": "resource://example",&#10;    "mimeType": "text/plain",&#10;    "text": "Resource content"&#10;  }&#10;}</code></pre>

## 错误处理

工具使用两种错误报告机制：

<details class="mcp-en"><summary>英文对照</summary><p>Tools use two error reporting mechanisms:</p></details>

1. 协议错误：标准 JSON-RPC 对于诸如以下的问题错误：

<details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors: Standard JSON-RPC errors for issues like:</p></details>

- 未知的工具

<details class="mcp-en"><summary>英文对照</summary><p>- Unknown tools</p></details>

- 无效的参数

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid arguments</p></details>

- 服务器错误

<details class="mcp-en"><summary>英文对照</summary><p>- Server errors</p></details>

2. 工具执行错误：与 `isError: true` 一起在工具结果中报告：

<details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors: Reported in tool results with &#96;isError: true&#96;:</p></details>

- API失败

<details class="mcp-en"><summary>英文对照</summary><p>- API failures</p></details>

- 无效的输入数据

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid input data</p></details>

- 商业逻辑错误

<details class="mcp-en"><summary>英文对照</summary><p>- Business logic errors</p></details>

协议示例错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example protocol error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "error": {&#10;    "code": -32602,&#10;    "message": "Unknown tool: invalid_tool_name"&#10;  }&#10;}</code></pre>

示例工具执行错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example tool execution error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "Failed to fetch weather data: API rate limit exceeded"&#10;      }&#10;    ],&#10;    "isError": true&#10;  }&#10;}</code></pre>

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
