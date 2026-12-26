---
title: "提示模板（Prompts）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 提示模板（Prompts）

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/server/prompts.mdx)

> Prompts
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )为服务器向客户端曝光即时模板提供了标准化的方法。 提示让服务器能够提供结构化的信息和指令，用于与语言模型的互动。 客户端可以发现可用的提示，检索其内容，并提供自定义的参数。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to expose prompt templates to clients. Prompts allow servers to provide structured messages and instructions for interacting with language models. Clients can discover available prompts, retrieve their contents, and provide arguments to customize them.</p></details>

## 用户交互模式

提示被设计成用户控制，意思是它们从服务器上暴露给客户，目的是用户能够明确选择使用。

<details class="mcp-en"><summary>英文对照</summary><p>Prompts are designed to be user-controlled, meaning they are exposed from servers to clients with the intention of the user being able to explicitly select them for use.</p></details>

通常情况下，提示会通过用户在用户界面中启动的命令触发，这使得用户可以自然发现和引用可用的提示。

<details class="mcp-en"><summary>英文对照</summary><p>Typically, prompts would be triggered through user-initiated commands in the user interface, which allows users to naturally discover and invoke available prompts.</p></details>

例如，作为斜线命令：

<details class="mcp-en"><summary>英文对照</summary><p>For example, as slash commands:</p></details>

快速曝光为斜线命令的示例

[参考链接](https://modelcontextprotocol.io/specification/2025-11-25/server/slash-command.png)

<details class="mcp-en"><summary>英文对照</summary><p>Example of prompt exposed as slash command</p></details>

然而，执行者可以通过任何适合其需要的接口模式自由暴露提示——协议本身并没有授权任何特定的用户交互模式。

<details class="mcp-en"><summary>英文对照</summary><p>However, implementors are free to expose prompts through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

支持 poil 必须 的服务器在初始化时声明 `prompts` 能力：

[生命周期](/mcp/zh/specification/2025-11-25/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Servers that support prompts MUST declare the &#96;prompts&#96; capability during initialization:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "prompts": {&#10;      "listChanged": true&#10;    }&#10;  }&#10;}</code></pre>

`listChanged` 表示服务器是否会在可用提示列表更改时发出通知。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;listChanged&#96; indicates whether the server will emit notifications when the list of available prompts changes.</p></details>

## 协议消息

### 列出提示模板

为了检索可用的提示，客户端发送一个 `prompts/list` 请求。 此操作支持 pagination.

[分页](/mcp/zh/specification/2025-11-25/server/utilities/pagination)

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve available prompts, clients send a &#96;prompts/list&#96; request. This operation supports pagination.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "prompts/list",&#10;  "params": {&#10;    "cursor": "optional-cursor-value"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "prompts": [&#10;      {&#10;        "name": "code_review",&#10;        "title": "Request Code Review",&#10;        "description": "Asks the LLM to analyze code quality and suggest improvements",&#10;        "arguments": [&#10;          {&#10;            "name": "code",&#10;            "description": "The code to review",&#10;            "required": true&#10;          }&#10;        ],&#10;        "icons": [&#10;          {&#10;            "src": "https://example.com/review-icon.svg",&#10;            "mimeType": "image/svg+xml",&#10;            "sizes": ["any"]&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "nextCursor": "next-page-cursor"&#10;  }&#10;}</code></pre>

### 获取提示模板

要检索到一个特定的提示，客户端发送一个 `prompts/get` 请求。 参数可以通过完成API自动完成。

[自动补全](/mcp/zh/specification/2025-11-25/server/utilities/completion)

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve a specific prompt, clients send a &#96;prompts/get&#96; request. Arguments may be auto-completed through the completion API.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "prompts/get",&#10;  "params": {&#10;    "name": "code_review",&#10;    "arguments": {&#10;      "code": "def hello():\n    print('world')"&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "description": "Code review prompt",&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "Please review this Python code:\ndef hello():\n    print('world')"&#10;        }&#10;      }&#10;    ]&#10;  }&#10;}</code></pre>

### 已更改的通知

提示模板清单变化时，已声明 `listChanged` 能力的服务器应该发送通知。

<details class="mcp-en"><summary>英文对照</summary><p>When the list of available prompts changes, servers that declared the &#96;listChanged&#96; capability SHOULD send a notification:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/prompts/list_changed"&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client,Server: Discovery&#10;    Client-&gt;&gt;Server: prompts/list&#10;    Server--&gt;&gt;Client: List of prompts&#10;&#10;    Note over Client,Server: Usage&#10;    Client-&gt;&gt;Server: prompts/get&#10;    Server--&gt;&gt;Client: Prompt content&#10;&#10;    opt listChanged&#10;      Note over Client,Server: Changes&#10;      Server--)Client: prompts/list_changed&#10;      Client-&gt;&gt;Server: prompts/list&#10;      Server--&gt;&gt;Client: Updated prompts&#10;    end</code></pre>

## 数据类型

### 提示模板

及时的定义包括：

<details class="mcp-en"><summary>英文对照</summary><p>A prompt definition includes:</p></details>

- `name` : 提示符的唯一标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: Unique identifier for the prompt</p></details>

- `title` :用于显示目的的可选人类可读的提示名称。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;title&#96;: Optional human-readable name of the prompt for display purposes.</p></details>

- `description` :可选的可读人类描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;description&#96;: Optional human-readable description</p></details>

- `icons` :在用户界面中显示的可选图标阵列

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;icons&#96;: Optional array of icons for display in user interfaces</p></details>

- `arguments` :定制参数的可选列表

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;arguments&#96;: Optional list of arguments for customization</p></details>

### 提示

提示中的消息可以包含：

<details class="mcp-en"><summary>英文对照</summary><p>Messages in a prompt can contain:</p></details>

- `role` :表示演讲者的“用户”或“助手”

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;role&#96;: Either "user" or "assistant" to indicate the speaker</p></details>

- `content` :以下内容类型之一：

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;content&#96;: One of the following content types:</p></details>

**说明**

快速消息中的所有内容类型都支持关于受众，优先级，修改时间的元数据的可选说明。

<details class="mcp-en"><summary>英文对照</summary><p>All content types in prompt messages support optional annotations for metadata about audience, priority, and modification times.</p></details>

#### 文本内容

文本内容代表纯文本消息：

<details class="mcp-en"><summary>英文对照</summary><p>Text content represents plain text messages:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "text",&#10;  "text": "The text content of the message"&#10;}</code></pre>

这是自然语言交互中使用的最常见内容类型。

<details class="mcp-en"><summary>英文对照</summary><p>This is the most common content type used for natural language interactions.</p></details>

#### 图像内容

图像内容允许将视觉信息包含在消息中：

<details class="mcp-en"><summary>英文对照</summary><p>Image content allows including visual information in messages:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "image",&#10;  "data": "base64-encoded-image-data",&#10;  "mimeType": "image/png"&#10;}</code></pre>

图像数据 必须 是基数64-encode，并包含有效的MIME类型。 这使得在视觉环境很重要的地方可以进行多模式互动。

<details class="mcp-en"><summary>英文对照</summary><p>The image data MUST be base64-encoded and include a valid MIME type. This enables multi-modal interactions where visual context is important.</p></details>

#### 音频内容

音频内容允许在消息中包含音频信息：

<details class="mcp-en"><summary>英文对照</summary><p>Audio content allows including audio information in messages:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "audio",&#10;  "data": "base64-encoded-audio-data",&#10;  "mimeType": "audio/wav"&#10;}</code></pre>

音频数据 必须 是基数64-encode，并包括有效的MIME类型。 这使得在音频环境很重要的地方可以进行多种模式的互动。

<details class="mcp-en"><summary>英文对照</summary><p>The audio data MUST be base64-encoded and include a valid MIME type. This enables multi-modal interactions where audio context is important.</p></details>

#### 嵌入资源

嵌入资源允许直接在消息中引用服务器侧资源：

<details class="mcp-en"><summary>英文对照</summary><p>Embedded resources allow referencing server-side resources directly in messages:</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "resource",&#10;  "resource": {&#10;    "uri": "resource://example",&#10;    "mimeType": "text/plain",&#10;    "text": "Resource content"&#10;  }&#10;}</code></pre>

资源可以包含文本或二进制(blob)数据， 必须 包括：

<details class="mcp-en"><summary>英文对照</summary><p>Resources can contain either text or binary (blob) data and MUST include:</p></details>

- 有效的资源URI

<details class="mcp-en"><summary>英文对照</summary><p>- A valid resource URI</p></details>

- 适当的MIME类型

<details class="mcp-en"><summary>英文对照</summary><p>- The appropriate MIME type</p></details>

- 文本内容或基数64编码blob数据

<details class="mcp-en"><summary>英文对照</summary><p>- Either text content or base64-encoded blob data</p></details>

嵌入式资源使提示能够将服务器管理的内容如文档，代码样本，或其他参考材料等无缝地直接融入到对话流中。

<details class="mcp-en"><summary>英文对照</summary><p>Embedded resources enable prompts to seamlessly incorporate server-managed content like documentation, code samples, or other reference materials directly into the conversation flow.</p></details>

## 错误处理

服务器 应该 返回常见故障的标准 JSON-RPC 错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return standard JSON-RPC errors for common failure cases:</p></details>

- 无效的提示名称： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid prompt name: &#96;-32602&#96; (Invalid params)</p></details>

- 缺少必要的论据： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Missing required arguments: &#96;-32602&#96; (Invalid params)</p></details>

- 内部错误： `-32603` (内部错误)

<details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: &#96;-32603&#96; (Internal error)</p></details>

## 实现注意事项

1. 服务器 应该 在处理前验证快速参数

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers SHOULD validate prompt arguments before processing</p></details>

2. 客户端 应该 处理大快速列表的页码

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD handle pagination for large prompt lists</p></details>

3. 双方 应该 尊重能力谈判

<details class="mcp-en"><summary>英文对照</summary><p>3. Both parties SHOULD respect capability negotiation</p></details>

## 安全

执行 必须 仔细验证所有及时的投入和产出，以防止注射攻击或未经授权获取资源。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST carefully validate all prompt inputs and outputs to prevent injection attacks or unauthorized access to resources.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
