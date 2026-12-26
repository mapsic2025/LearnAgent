---
title: "向用户征询信息（Elicitation）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 向用户征询信息（Elicitation）

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/client/elicitation.mdx)

> Elicitation
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

Eliaction是新引入到这个版本 MCP 规范中，其设计可能在未来的协议版本中不断演变。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation is newly introduced in this version of the MCP specification and its design may evolve in future protocol versions.</p></details>

模型上下文协议 ( MCP )为服务器提供了一个标准化的方法，在互动过程中通过客户端向用户请求额外的信息。 这种流动使客户端能够保持对用户互动和数据共享的控制，同时使服务器能够动态地收集必要的信息。 服务器要求用户使用JSON schemas提供结构化数据，以验证响应。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to request additional information from users through the client during interactions. This flow allows clients to maintain control over user interactions and data sharing while enabling servers to gather necessary information dynamically. Servers request structured data from users with JSON schemas to validate responses.</p></details>

## 用户交互模式

MCP 中的Eligaring允许服务器通过允许用户输入请求发生\_nested\_在其他 MCP 服务器特性内实现交互工作流程。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation in MCP allows servers to implement interactive workflows by enabling user input requests to occur _nested_ inside other MCP server features.</p></details>

执行可以自由地通过任何适合其需要的接口模式来暴露诱导——协议本身并没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose elicitation through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

**警告**

关于信任及安全和安保：

<details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security:</p></details>

- 服务器 不得 使用诱导来请求敏感信息。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST NOT use elicitation to request sensitive information.</p></details>

应用程序应该做到以下几点。

<details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details>

- 提供UI，以明确哪个服务器要求信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes it clear which server is requesting information</p></details>

- 允许用户在发送前审查和修改其答复

<details class="mcp-en"><summary>英文对照</summary><p>- Allow users to review and modify their responses before sending</p></details>

- 尊重用户隐私，提供明确的拒绝和取消选项

<details class="mcp-en"><summary>英文对照</summary><p>- Respect user privacy and provide clear decline and cancel options</p></details>

## 能力

支持引出 必须 的客户在初始化过程中声明 `elicitation` 能力：

[生命周期](/mcp/zh/specification/2025-06-18/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support elicitation MUST declare the &#96;elicitation&#96; capability during initialization:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "elicitation": {}&#10;  }&#10;}</code></pre>

## 协议消息

### 创建 Eliatric 请求

要向用户请求信息，服务器发送一个 `elicitation/create` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To request information from a user, servers send an &#96;elicitation/create&#96; request:</p></details>

#### 简单文本请求

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "elicitation/create",&#10;  "params": {&#10;    "message": "Please provide your GitHub username",&#10;    "requestedSchema": {&#10;      "type": "object",&#10;      "properties": {&#10;        "name": {&#10;          "type": "string"&#10;        }&#10;      },&#10;      "required": ["name"]&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "action": "accept",&#10;    "content": {&#10;      "name": "octocat"&#10;    }&#10;  }&#10;}</code></pre>

#### 结构化数据请求

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "elicitation/create",&#10;  "params": {&#10;    "message": "Please provide your contact information",&#10;    "requestedSchema": {&#10;      "type": "object",&#10;      "properties": {&#10;        "name": {&#10;          "type": "string",&#10;          "description": "Your full name"&#10;        },&#10;        "email": {&#10;          "type": "string",&#10;          "format": "email",&#10;          "description": "Your email address"&#10;        },&#10;        "age": {&#10;          "type": "number",&#10;          "minimum": 18,&#10;          "description": "Your age"&#10;        }&#10;      },&#10;      "required": ["name", "email"]&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "action": "accept",&#10;    "content": {&#10;      "name": "Monalisa Octocat",&#10;      "email": "octocat@github.com",&#10;      "age": 30&#10;    }&#10;  }&#10;}</code></pre>

拒绝响应示例：

<details class="mcp-en"><summary>英文对照</summary><p>Reject Response Example:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "action": "decline"&#10;  }&#10;}</code></pre>

取消响应示例：

<details class="mcp-en"><summary>英文对照</summary><p>Cancel Response Example:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "action": "cancel"&#10;  }&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Server,Client: Server initiates elicitation&#10;    Server-&gt;&gt;Client: elicitation/create&#10;&#10;    Note over Client,User: Human interaction&#10;    Client-&gt;&gt;User: Present elicitation UI&#10;    User--&gt;&gt;Client: Provide requested information&#10;&#10;    Note over Server,Client: Complete request&#10;    Client--&gt;&gt;Server: Return user response&#10;&#10;    Note over Server: Continue processing with new information</code></pre>

## 请求Schema

`requestedSchema` 字段允许服务器使用 JSON Schema 的限定子集定义预期响应的结构。 为了简化客户端的实现，引出计划仅限于具有原始特性的平面对象：

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;requestedSchema&#96; field allows servers to define the structure of the expected response using a restricted subset of JSON Schema. To simplify implementation for clients, elicitation schemas are limited to flat objects with primitive properties only:</p></details>

*json*

<pre v-pre><code>"requestedSchema": {&#10;  "type": "object",&#10;  "properties": {&#10;    "propertyName": {&#10;      "type": "string",&#10;      "title": "Display Name",&#10;      "description": "Description of the property"&#10;    },&#10;    "anotherProperty": {&#10;      "type": "number",&#10;      "minimum": 0,&#10;      "maximum": 100&#10;    }&#10;  },&#10;  "required": ["propertyName"]&#10;}</code></pre>

### 支持的Schema 类型

计划仅限于这些原始类型：

<details class="mcp-en"><summary>英文对照</summary><p>The schema is restricted to these primitive types:</p></details>

1. 字符串Schema

<details class="mcp-en"><summary>英文对照</summary><p>1. String Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "minLength": 3,&#10;  "maxLength": 50,&#10;  "format": "email" // Supported: "email", "uri", "date", "date-time"&#10;}</code></pre>

支持的格式： `email` , `uri` , `date` , `date-time`

<details class="mcp-en"><summary>英文对照</summary><p>Supported formats: &#96;email&#96;, &#96;uri&#96;, &#96;date&#96;, &#96;date-time&#96;</p></details>

2. 编号Schema

<details class="mcp-en"><summary>英文对照</summary><p>2. Number Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "number", // or "integer"&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "minimum": 0,&#10;  "maximum": 100&#10;}</code></pre>

3. 布尔斯克马

<details class="mcp-en"><summary>英文对照</summary><p>3. Boolean Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "boolean",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "default": false&#10;}</code></pre>

4. 内姆Schema

<details class="mcp-en"><summary>英文对照</summary><p>4. Enum Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "enum": ["option1", "option2", "option3"],&#10;  "enumNames": ["Option 1", "Option 2", "Option 3"]&#10;}</code></pre>

客户端可以使用此方案：

<details class="mcp-en"><summary>英文对照</summary><p>Clients can use this schema to:</p></details>

1. 生成适当的输入表

<details class="mcp-en"><summary>英文对照</summary><p>1. Generate appropriate input forms</p></details>

2. 发送前验证用户输入

<details class="mcp-en"><summary>英文对照</summary><p>2. Validate user input before sending</p></details>

3. 向用户提供更好的指导

<details class="mcp-en"><summary>英文对照</summary><p>3. Provide better guidance to users</p></details>

注意复杂嵌套结构，对象阵列，以及其他高级 JSON Schema 特性被故意不支持以简化客户端执行。

<details class="mcp-en"><summary>英文对照</summary><p>Note that complex nested structures, arrays of objects, and other advanced JSON Schema features are intentionally not supported to simplify client implementation.</p></details>

## 反应行动

Eligaring响应使用三动作模型来明确区分不同的用户动作：

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation responses use a three-action model to clearly distinguish between different user actions:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "action": "accept", // or "decline" or "cancel"&#10;    "content": {&#10;      "propertyName": "value",&#10;      "anotherProperty": 42&#10;    }&#10;  }&#10;}</code></pre>

三项应对行动是：

<details class="mcp-en"><summary>英文对照</summary><p>The three response actions are:</p></details>

1. 接受 ( `action: "accept"` ):用户明确核准并随数据提交

<details class="mcp-en"><summary>英文对照</summary><p>1. Accept (&#96;action: "accept"&#96;): User explicitly approved and submitted with data</p></details>

- `content` 字段包含所提交的数据，与所请求的图案相匹配

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;content&#96; field contains the submitted data matching the requested schema</p></details>

- 示例：用户点击了"提交","OK","确认"等。

<details class="mcp-en"><summary>英文对照</summary><p>- Example: User clicked "Submit", "OK", "Confirm", etc.</p></details>

2. 拒绝 ( `action: "decline"` ):用户明确拒绝请求

<details class="mcp-en"><summary>英文对照</summary><p>2. Decline (&#96;action: "decline"&#96;): User explicitly declined the request</p></details>

- `content` 字段通常被省略

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;content&#96; field is typically omitted</p></details>

- 示例：用户点击"拒绝","拒绝","拒绝","不"等。

<details class="mcp-en"><summary>英文对照</summary><p>- Example: User clicked "Reject", "Decline", "No", etc.</p></details>

3. 取消 ( `action: "cancel"` ):用户在没有明确选择的情况下被解职

<details class="mcp-en"><summary>英文对照</summary><p>3. Cancel (&#96;action: "cancel"&#96;): User dismissed without making an explicit choice</p></details>

- `content` 字段通常被省略

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;content&#96; field is typically omitted</p></details>

- 示例：用户关闭对话框，点击外部，按下“逃逸”等。

<details class="mcp-en"><summary>英文对照</summary><p>- Example: User closed the dialog, clicked outside, pressed Escape, etc.</p></details>

服务器应适当处理每个状态：

<details class="mcp-en"><summary>英文对照</summary><p>Servers should handle each state appropriately:</p></details>

- 接受：处理提交的数据

<details class="mcp-en"><summary>英文对照</summary><p>- Accept: Process the submitted data</p></details>

- 下降：处理明显的下降(例如提供替代方案)

<details class="mcp-en"><summary>英文对照</summary><p>- Decline: Handle explicit decline (e.g., offer alternatives)</p></details>

- 取消：处理解雇(例如，以后再次及时)

<details class="mcp-en"><summary>英文对照</summary><p>- Cancel: Handle dismissal (e.g., prompt again later)</p></details>

## 安全注意事项

1. 服务器 不得 通过诱导请求敏感信息

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST NOT request sensitive information through elicitation</p></details>

2. 客户 应该 实施用户批准控制

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD implement user approval controls</p></details>

3. 双方 应该 对照所提供的计划验证引证内容

<details class="mcp-en"><summary>英文对照</summary><p>3. Both parties SHOULD validate elicitation content against the provided schema</p></details>

4. 客户端 应该 提供明确指示哪个服务器请求信息

<details class="mcp-en"><summary>英文对照</summary><p>4. Clients SHOULD provide clear indication of which server is requesting information</p></details>

5. 客户端 应该 允许用户在任何时候拒绝引出请求

<details class="mcp-en"><summary>英文对照</summary><p>5. Clients SHOULD allow users to decline elicitation requests at any time</p></details>

6. 客户 应该 执行限制费率

<details class="mcp-en"><summary>英文对照</summary><p>6. Clients SHOULD implement rate limiting</p></details>

7. 应该 客户提出征集请求的方式应表明要求的信息是什么，为什么

<details class="mcp-en"><summary>英文对照</summary><p>7. Clients SHOULD present elicitation requests in a way that makes it clear what information is being requested and why</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
