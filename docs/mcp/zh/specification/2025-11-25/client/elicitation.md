---
title: "向用户征询信息（Elicitation）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 向用户征询信息（Elicitation）

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/client/elicitation.mdx)

> Elicitation
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )为服务器提供了一个标准化的方法，在互动过程中通过客户端向用户请求额外的信息。 这种流动使客户端能够保持对用户互动和数据共享的控制，同时使服务器能够动态地收集必要的信息。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to request additional information from users through the client during interactions. This flow allows clients to maintain control over user interactions and data sharing while enabling servers to gather necessary information dynamically.</p></details>

征询信息支持两种模式。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation supports two modes:</p></details>

- 形式模式：服务器可以要求用户提供结构化数据，并有可选的JSON计划，以验证响应

<details class="mcp-en"><summary>英文对照</summary><p>- Form mode: Servers can request structured data from users with optional JSON schemas to validate responses</p></details>

- URL模式：服务器可以引导用户到外部URL进行敏感互动，这些互动必须\_不\_通过 MCP 客户端。

<details class="mcp-en"><summary>英文对照</summary><p>- URL mode: Servers can direct users to external URLs for sensitive interactions that must _not_ pass through the MCP client</p></details>

## 用户交互模式

MCP 中的Eligaring允许服务器通过允许用户输入请求发生\_nested\_在其他 MCP 服务器特性内实现交互工作流程。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation in MCP allows servers to implement interactive workflows by enabling user input requests to occur _nested_ inside other MCP server features.</p></details>

执行可以自由地通过任何适合其需要的接口模式来暴露诱导——协议本身并没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose elicitation through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

**警告**

关于信任及安全和安保：

<details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security:</p></details>

- 服务器 不得 使用表单模式诱导，请求密码，API密钥，访问符或支付凭证等敏感信息

<details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST NOT use form mode elicitation to request sensitive information such as passwords, API keys, access tokens, or payment credentials</p></details>

- 服务器 必须 使用URL模式进行涉及此类敏感信息的交互

[URL mode](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation#url-mode-elicitation-requests)

<details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST use URL mode for interactions involving such sensitive information</p></details>

此处的"敏感信息"是指允许查阅或授权交易的秘密和证书。 一般的联络或配置信息(如姓名，电子邮件地址，或用户名)没有被明文禁止;是否通过形式模式请求这些数据，由服务器自行决定，并取决于用户的审查和拒绝能力。

<details class="mcp-en"><summary>英文对照</summary><p>"Sensitive information" in this context refers to secrets and credentials that grant access or authorize transactions. General contact or profile information (such as a name, email address, or username) is not categorically prohibited; whether to request such data via form mode is at the discretion of the server and subject to the user's ability to review and decline.</p></details>

MCP 客户 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST:</p></details>

- 提供UI，以明确哪个服务器要求信息

<details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes it clear which server is requesting information</p></details>

- 尊重用户隐私，提供明确的拒绝和取消选项

<details class="mcp-en"><summary>英文对照</summary><p>- Respect user privacy and provide clear decline and cancel options</p></details>

-对于形式模式，允许用户在发送前审查和修改其回复

<details class="mcp-en"><summary>英文对照</summary><p>- For form mode, allow users to review and modify their responses before sending</p></details>

-对于 URL 模式，在导航到目标 URL 之前，明确显示目标域/主机并获得用户同意

<details class="mcp-en"><summary>英文对照</summary><p>- For URL mode, clearly display the target domain/host and gather user consent before navigation to the target URL</p></details>

## 能力

支持引出 必须 的客户在初始化过程中声明 `elicitation` 能力：

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support elicitation MUST declare the &#96;elicitation&#96; capability during initialization:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "elicitation": {&#10;      "form": {},&#10;      "url": {}&#10;    }&#10;  }&#10;}</code></pre>

对于向后兼容，空能力对象相当于只声明支持 `form` 模式：

<details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, an empty capabilities object is equivalent to declaring support for &#96;form&#96; mode only:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "elicitation": {}, // Equivalent to { "form": {} }&#10;  },&#10;}</code></pre>

客户端声明 `elicitation` 能力 必须 支持至少一种模式( `form` 或 `url` ).

<details class="mcp-en"><summary>英文对照</summary><p>Clients declaring the &#96;elicitation&#96; capability MUST support at least one mode (&#96;form&#96; or &#96;url&#96;).</p></details>

服务器 不得 发送引出请求，其模式不为客户端所支持。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT send elicitation requests with modes that are not supported by the client.</p></details>

## 协议消息

### 以词请求

要向用户请求信息，服务器发送一个 `elicitation/create` 请求。

<details class="mcp-en"><summary>英文对照</summary><p>To request information from a user, servers send an &#96;elicitation/create&#96; request.</p></details>

必须 所有征询输入请求都包括以下参数：

<details class="mcp-en"><summary>英文对照</summary><p>All elicitation requests MUST include the following parameters:</p></details>

| 名称<br><small>Name</small> | 类型<br><small>Type</small> | 选项<br><small>Options</small> | 说明<br><small>Description</small> |
| --- | --- | --- | --- |
| `mode` | 字符串<br><small>string</small> | `form`, `url` | 引经之模式。 可选的形式模式(如果省略，默认为 `"form"` )。<br><small>The mode of the elicitation. Optional for form mode (defaults to &quot;form&quot; if omitted).</small> |
| `message` | 字符串<br><small>string</small> |  | 人能读到的信息，解释为什么需要互动。<br><small>A human-readable message explaining why the interaction is needed.</small> |

`mode` 参数指定了引出的类型：

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;mode&#96; parameter specifies the type of elicitation:</p></details>

- `"form"` :带内结构化数据收集，可选的schema验证。 数据被曝光给客户端。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"form"&#96;: In-band structured data collection with optional schema validation. Data is exposed to the client.</p></details>

- `"url"` :通过URL导航进行波段外相互作用。 数据(除URL本身)不暴露于客户端。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"url"&#96;: Out-of-band interaction via URL navigation. Data (other than the URL itself) is not exposed to the client.</p></details>

对于向后兼容，服务器 可以 省略了 `mode` 字段，用于形式模式引出请求。 客户端 必须 将没有 `mode` 字段的请求作为表单模式处理。

<details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, servers MAY omit the &#96;mode&#96; field for form mode elicitation requests. Clients MUST treat requests without a &#96;mode&#96; field as form mode.</p></details>

### 窗体模式以示信息请求

Form 模式诱导允许服务器直接通过 MCP 客户端收集结构化数据。

<details class="mcp-en"><summary>英文对照</summary><p>Form mode elicitation allows servers to collect structured data directly through the MCP client.</p></details>

Form 模式引出请求 必须 或指定 `mode: "form"` 或省略 `mode` 字段，并包括这些附加参数：

<details class="mcp-en"><summary>英文对照</summary><p>Form mode elicitation requests MUST either specify &#96;mode: "form"&#96; or omit the &#96;mode&#96; field, and include these additional parameters:</p></details>

| 名称<br><small>Name</small> | 类型<br><small>Type</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| `requestedSchema` | 对象<br><small>object</small> | A JSON Schema 定义预期反应的结构。<br><small>A JSON Schema defining the structure of the expected response.</small> |

#### 请求的 Schema

`requestedSchema` 参数允许服务器使用 JSON Schema 的限定子集定义预期响应的结构。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;requestedSchema&#96; parameter allows servers to define the structure of the expected response using a restricted subset of JSON Schema.</p></details>

为了简化客户用户体验，形式模式诱导计划仅限于只有原始属性的平面对象。

<details class="mcp-en"><summary>英文对照</summary><p>To simplify client user experience, form mode elicitation schemas are limited to flat objects with primitive properties only.</p></details>

计划仅限于这些原始类型：

<details class="mcp-en"><summary>英文对照</summary><p>The schema is restricted to these primitive types:</p></details>

1. 字符串Schema

<details class="mcp-en"><summary>英文对照</summary><p>1. String Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "minLength": 3,&#10;  "maxLength": 50,&#10;  "pattern": "^[A-Za-z]+$",&#10;  "format": "email",&#10;  "default": "user@example.com"&#10;}</code></pre>

支持的格式： `email` , `uri` , `date` , `date-time`

<details class="mcp-en"><summary>英文对照</summary><p>Supported formats: &#96;email&#96;, &#96;uri&#96;, &#96;date&#96;, &#96;date-time&#96;</p></details>

2. 编号Schema

<details class="mcp-en"><summary>英文对照</summary><p>2. Number Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "number", // or "integer"&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "minimum": 0,&#10;  "maximum": 100,&#10;  "default": 50&#10;}</code></pre>

3. 布尔斯克马

<details class="mcp-en"><summary>英文对照</summary><p>3. Boolean Schema</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "boolean",&#10;  "title": "Display Name",&#10;  "description": "Description text",&#10;  "default": false&#10;}</code></pre>

4. 内姆Schema

<details class="mcp-en"><summary>英文对照</summary><p>4. Enum Schema</p></details>

单选语句(没有标题 ):

<details class="mcp-en"><summary>英文对照</summary><p>Single-select enum (without titles):</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite color",&#10;  "enum": ["Red", "Green", "Blue"],&#10;  "default": "Red"&#10;}</code></pre>

单选语句(有标题):

<details class="mcp-en"><summary>英文对照</summary><p>Single-select enum (with titles):</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "string",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite color",&#10;  "oneOf": [&#10;    { "const": "#FF0000", "title": "Red" },&#10;    { "const": "#00FF00", "title": "Green" },&#10;    { "const": "#0000FF", "title": "Blue" }&#10;  ],&#10;  "default": "#FF0000"&#10;}</code></pre>

多选择的 enum(没有标题 ):

<details class="mcp-en"><summary>英文对照</summary><p>Multi-select enum (without titles):</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "array",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite colors",&#10;  "minItems": 1,&#10;  "maxItems": 2,&#10;  "items": {&#10;    "type": "string",&#10;    "enum": ["Red", "Green", "Blue"]&#10;  },&#10;  "default": ["Red", "Green"]&#10;}</code></pre>

多选择语句(有标题):

<details class="mcp-en"><summary>英文对照</summary><p>Multi-select enum (with titles):</p></details>

*json*

<pre v-pre><code>{&#10;  "type": "array",&#10;  "title": "Color Selection",&#10;  "description": "Choose your favorite colors",&#10;  "minItems": 1,&#10;  "maxItems": 2,&#10;  "items": {&#10;    "anyOf": [&#10;      { "const": "#FF0000", "title": "Red" },&#10;      { "const": "#00FF00", "title": "Green" },&#10;      { "const": "#0000FF", "title": "Blue" }&#10;    ]&#10;  },&#10;  "default": ["#FF0000", "#00FF00"]&#10;}</code></pre>

客户端可以使用此方案：

<details class="mcp-en"><summary>英文对照</summary><p>Clients can use this schema to:</p></details>

1. 生成适当的输入表

<details class="mcp-en"><summary>英文对照</summary><p>1. Generate appropriate input forms</p></details>

2. 发送前验证用户输入

<details class="mcp-en"><summary>英文对照</summary><p>2. Validate user input before sending</p></details>

3. 向用户提供更好的指导

<details class="mcp-en"><summary>英文对照</summary><p>3. Provide better guidance to users</p></details>

所有原始类型都支持可选的默认值，以提供合理的起点。 支持默认的客户端 应该 预集形成字段，带有这些值。

<details class="mcp-en"><summary>英文对照</summary><p>All primitive types support optional default values to provide sensible starting points. Clients that support defaults SHOULD pre-populate form fields with these values.</p></details>

注意：复杂的嵌套结构，对象阵列(超越enums)，以及其他高级 JSON Schema 特性，故意不支持简化客户用户体验。

<details class="mcp-en"><summary>英文对照</summary><p>Note that complex nested structures, arrays of objects (beyond enums), and other advanced JSON Schema features are intentionally not supported to simplify client user experience.</p></details>

#### 示例：简单文本请求

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "elicitation/create",&#10;  "params": {&#10;    "mode": "form",&#10;    "message": "Please provide your GitHub username",&#10;    "requestedSchema": {&#10;      "type": "object",&#10;      "properties": {&#10;        "name": {&#10;          "type": "string"&#10;        }&#10;      },&#10;      "required": ["name"]&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "action": "accept",&#10;    "content": {&#10;      "name": "octocat"&#10;    }&#10;  }&#10;}</code></pre>

#### 示例：结构数据请求

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "elicitation/create",&#10;  "params": {&#10;    "mode": "form",&#10;    "message": "Please provide your contact information",&#10;    "requestedSchema": {&#10;      "type": "object",&#10;      "properties": {&#10;        "name": {&#10;          "type": "string",&#10;          "description": "Your full name"&#10;        },&#10;        "email": {&#10;          "type": "string",&#10;          "format": "email",&#10;          "description": "Your email address"&#10;        },&#10;        "age": {&#10;          "type": "number",&#10;          "minimum": 18,&#10;          "description": "Your age"&#10;        }&#10;      },&#10;      "required": ["name", "email"]&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "action": "accept",&#10;    "content": {&#10;      "name": "Monalisa Octocat",&#10;      "email": "octocat@github.com",&#10;      "age": 30&#10;    }&#10;  }&#10;}</code></pre>

### URL 模式以示信息请求

**说明**

新功能：在 MCP 规范的 `2025-11-25` 版本中引入了URL模式引申。 其设计和执行在未来议定书修订中可能会发生变化。

<details class="mcp-en"><summary>英文对照</summary><p>New feature: URL mode elicitation is introduced in the &#96;2025-11-25&#96; version of the MCP specification. Its design and implementation may change in future protocol revisions.</p></details>

URL模式引出使服务器能够引导用户到外部URL进行波段外互动，这些互动不能通过客户端 MCP . 这对于认证流动、付款处理和其他敏感或安全业务至关重要。

<details class="mcp-en"><summary>英文对照</summary><p>URL mode elicitation enables servers to direct users to external URLs for out-of-band interactions that must not pass through the MCP client. This is essential for auth flows, payment processing, and other sensitive or secure operations.</p></details>

URL模式引出请求 必须 指定 `mode: "url"` , a `message` ，并包括这些附加参数：

<details class="mcp-en"><summary>英文对照</summary><p>URL mode elicitation requests MUST specify &#96;mode: "url"&#96;, a &#96;message&#96;, and include these additional parameters:</p></details>

| 名称<br><small>Name</small> | 类型<br><small>Type</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| `url` | 字符串<br><small>string</small> | 用户应该导航的 URL。<br><small>The URL that the user should navigate to.</small> |
| `elicitationId` | 字符串<br><small>string</small> | 引领的独有识别器<br><small>A unique identifier for the elicitation.</small> |

`url` 参数 必须 包含一个有效的URL.

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;url&#96; parameter MUST contain a valid URL.</p></details>

**说明**

重要：URL模式引申是\* not\* 用于授权 MCP 客户端访问 MCP 服务器(由 MCP 授权处理). 相反，当 MCP 服务器需要代表用户获取敏感信息或第三方授权时，它被使用。 MCP 客户的无记名符号保持不变。 客户端的唯一责任是向用户提供服务器希望打开的引出URL的背景。

<details class="mcp-en"><summary>英文对照</summary><p>Important: URL mode elicitation is *not* for authorizing the MCP client's access to the MCP server (that's handled by MCP authorization). Instead, it's used when the MCP server needs to obtain sensitive information or third-party authorization on behalf of the user. The MCP client's bearer token remains unchanged. The client's only responsibility is to provide the user with context about the elicitation URL the server wants them to open.</p></details>

#### 示例：请求敏感数据

这个例子显示一个URL模式引出请求，引导用户到安全URL，在那里他们可以提供敏感信息(例如API密钥). 同样的请求可以引导用户进入 OAuth 授权流，或支付流。 唯一的区别是URL和消息。

<details class="mcp-en"><summary>英文对照</summary><p>This example shows a URL mode elicitation request directing the user to a secure URL where they can provide sensitive information (an API key, for example). The same request could direct the user into an OAuth authorization flow, or a payment flow. The only difference is the URL and the message.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "elicitation/create",&#10;  "params": {&#10;    "mode": "url",&#10;    "elicitationId": "550e8400-e29b-41d4-a716-446655440000",&#10;    "url": "https://mcp.example.com/ui/set_api_key",&#10;    "message": "Please provide your API key to continue."&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "result": {&#10;    "action": "accept"&#10;  }&#10;}</code></pre>

与 `action: "accept"` 的回复表明用户已同意互动。 这并不意味着互动已经完成。 交互发生在波段外，客户端在服务器发送通知表示完成之前和之前都不了解结果。

<details class="mcp-en"><summary>英文对照</summary><p>The response with &#96;action: "accept"&#96; indicates that the user has consented to the interaction. It does not mean that the interaction is complete. The interaction occurs out of band and the client is not aware of the outcome until and unless the server sends a notification indicating completion.</p></details>

### URL 模式 Eliaction 的补全通知

服务器 可以 当完成由 URL 模式引出开始的波段外交互时，发送一个 `notifications/elicitation/complete` 通知。 这使客户能够酌情作出方案反应。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MAY send a &#96;notifications/elicitation/complete&#96; notification when an out-of-band interaction started by URL mode elicitation is completed. This allows clients to react programmatically if appropriate.</p></details>

发送通知的服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Servers sending notifications:</p></details>

- 必须 只向提出引荐请求的客户发出通知。

<details class="mcp-en"><summary>英文对照</summary><p>- MUST only send the notification to the client that initiated the elicitation request.</p></details>

- 必须 包括原 `elicitation/create` 请求中确立的 `elicitationId` .

<details class="mcp-en"><summary>英文对照</summary><p>- MUST include the &#96;elicitationId&#96; established in the original &#96;elicitation/create&#96; request.</p></details>

客户端：

<details class="mcp-en"><summary>英文对照</summary><p>Clients:</p></details>

- 必须 忽略引用未知或已填好身份的通知书。

<details class="mcp-en"><summary>英文对照</summary><p>- MUST ignore notifications referencing unknown or already-completed IDs.</p></details>

- 可以 等待此通知自动重试收到URLElicationRequiredError的请求，更新用户界面，或者以其他方式继续交互。

[URLElicitationRequiredError](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation#error-handling)

<details class="mcp-en"><summary>英文对照</summary><p>- MAY wait for this notification to automatically retry requests that received a URLElicitationRequiredError, update the user interface, or otherwise continue an interaction.</p></details>

- 应该 仍然提供人工控制，如果通知从未到来，用户可以重新尝试或取消原始请求(或恢复与客户的互动).

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD still provide manual controls that let the user retry or cancel the original request (or otherwise resume interacting with the client) if the notification never arrives.</p></details>

#### 示例

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/elicitation/complete",&#10;  "params": {&#10;    "elicitationId": "550e8400-e29b-41d4-a716-446655440000"&#10;  }&#10;}</code></pre>

### URL 需要以电子语言引用错误

当一个请求在一个引出完成之前无法处理时，服务器 可以 返回一个 `URLElicitationRequiredError` (代码 `-32042` )，以向客户端表明需要一个URL模式引出。 服务器 不得 返回此错误，除非需要 URL 模式引出。

[URLElicitationRequiredError](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation#error-handling)

<details class="mcp-en"><summary>英文对照</summary><p>When a request cannot be processed until an elicitation is completed, the server MAY return a &#96;URLElicitationRequiredError&#96; (code &#96;-32042&#96;) to indicate to the client that a URL mode elicitation is required. The server MUST NOT return this error except when URL mode elicitation is required.</p></details>

错误 必须 包括一份在原作可以重审之前需要完成的引证清单。

<details class="mcp-en"><summary>英文对照</summary><p>The error MUST include a list of elicitations that are required to complete before the original can be retried.</p></details>

错误中返回的任何引出 必须 都是URL模式引出，并有 `elicitationId` 个属性。

<details class="mcp-en"><summary>英文对照</summary><p>Any elicitations returned in the error MUST be URL mode elicitations and have an &#96;elicitationId&#96; property.</p></details>

错误响应：

<details class="mcp-en"><summary>英文对照</summary><p>Error Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "error": {&#10;    "code": -32042, // URL_ELICITATION_REQUIRED&#10;    "message": "This request requires more information.",&#10;    "data": {&#10;      "elicitations": [&#10;        {&#10;          "mode": "url",&#10;          "elicitationId": "550e8400-e29b-41d4-a716-446655440000",&#10;          "url": "https://mcp.example.com/connect?elicitationId=550e8400-e29b-41d4-a716-446655440000",&#10;          "message": "Authorization is required to access your Example Co files."&#10;        }&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

## 消息流

### 窗体模式流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Server: Server initiates elicitation&#10;    Server-&gt;&gt;Client: elicitation/create (mode: form)&#10;&#10;    Note over User,Client: Present elicitation UI&#10;    User--&gt;&gt;Client: Provide requested information&#10;&#10;    Note over Server,Client: Complete request&#10;    Client-&gt;&gt;Server: Return user response&#10;&#10;    Note over Server: Continue processing with new information</code></pre>

### URL 模式流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant UserAgent as User Agent (Browser)&#10;    participant User&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Server: Server initiates elicitation&#10;    Server-&gt;&gt;Client: elicitation/create (mode: url)&#10;&#10;    Client-&gt;&gt;User: Present consent to open URL&#10;    User--&gt;&gt;Client: Provide consent&#10;&#10;    Client-&gt;&gt;UserAgent: Open URL&#10;    Client-&gt;&gt;Server: Accept response&#10;&#10;    Note over User,UserAgent: User interaction&#10;    UserAgent--&gt;&gt;Server: Interaction complete&#10;    Server--&gt;&gt;Client: notifications/elicitation/complete (optional)&#10;&#10;    Note over Server: Continue processing with new information</code></pre>

### URL 模式，带有需要引用的错误流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant UserAgent as User Agent (Browser)&#10;    participant User&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: tools/call&#10;&#10;    Note over Server: Server needs authorization&#10;    Server-&gt;&gt;Client: URLElicitationRequiredError&#10;    Note over Client: Client notes the original request can be retried after elicitation&#10;&#10;    Client-&gt;&gt;User: Present consent to open URL&#10;    User--&gt;&gt;Client: Provide consent&#10;&#10;    Client-&gt;&gt;UserAgent: Open URL&#10;&#10;    Note over User,UserAgent: User interaction&#10;&#10;    UserAgent--&gt;&gt;Server: Interaction complete&#10;    Server--&gt;&gt;Client: notifications/elicitation/complete (optional)&#10;&#10;    Client-&gt;&gt;Server: Retry tools/call (optional)</code></pre>

## 反应行动

以利引策反应使用三行动模式，明确区分不同的用户动作。 这些行动既适用于形式模式，也适用于URL引出模式。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation responses use a three-action model to clearly distinguish between different user actions. These actions apply to both form and URL elicitation modes.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "action": "accept", // or "decline" or "cancel"&#10;    "content": {&#10;      "propertyName": "value",&#10;      "anotherProperty": 42&#10;    }&#10;  }&#10;}</code></pre>

三项应对行动是：

<details class="mcp-en"><summary>英文对照</summary><p>The three response actions are:</p></details>

1. 接受 ( `action: "accept"` ):用户明确核准并随数据提交

<details class="mcp-en"><summary>英文对照</summary><p>1. Accept (&#96;action: "accept"&#96;): User explicitly approved and submitted with data</p></details>

-对于形式模式： `content` 字段包含所提交的数据，与所要求的计划相匹配

<details class="mcp-en"><summary>英文对照</summary><p>- For form mode: The &#96;content&#96; field contains the submitted data matching the requested schema</p></details>

-对于 URL 模式：省略 `content` 字段

<details class="mcp-en"><summary>英文对照</summary><p>- For URL mode: The &#96;content&#96; field is omitted</p></details>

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

- 示例：用户关闭对话框，点击外部，按下 Escape，浏览器无法加载等。

<details class="mcp-en"><summary>英文对照</summary><p>- Example: User closed the dialog, clicked outside, pressed Escape, browser failed to load, etc.</p></details>

服务器应适当处理每个状态：

<details class="mcp-en"><summary>英文对照</summary><p>Servers should handle each state appropriately:</p></details>

- 接受：处理提交的数据

<details class="mcp-en"><summary>英文对照</summary><p>- Accept: Process the submitted data</p></details>

- 下降：处理明显的下降(例如提供替代方案)

<details class="mcp-en"><summary>英文对照</summary><p>- Decline: Handle explicit decline (e.g., offer alternatives)</p></details>

- 取消：处理解雇(例如，以后再次及时)

<details class="mcp-en"><summary>英文对照</summary><p>- Cancel: Handle dismissal (e.g., prompt again later)</p></details>

## 实现注意事项

### 状态

引引法的最实际用途要求服务器保持用户状态：

<details class="mcp-en"><summary>英文对照</summary><p>Most practical uses of elicitation require that the server maintain state about users:</p></details>

- 是否收集了所需信息(例如用户通过形式模式引出显示名称)

<details class="mcp-en"><summary>英文对照</summary><p>- Whether required information has been collected (e.g., the user's display name via form mode elicitation)</p></details>

- 资源存取状况(例如API密钥或通过URL模式引出付款流)

<details class="mcp-en"><summary>英文对照</summary><p>- Status of resource access (e.g., API keys or a payment flow via URL mode elicitation)</p></details>

服务器执行引证 必须 将这一状态与个别用户安全地联系起来，遵循安全最佳做法文件的准则。 具体如下：

<details class="mcp-en"><summary>英文对照</summary><p>Servers implementing elicitation MUST securely associate this state with individual users following the guidelines in the security best practices document. Specifically:</p></details>

- 州 不得 仅与会话身份证有关

<details class="mcp-en"><summary>英文对照</summary><p>- State MUST NOT be associated with session IDs alone</p></details>

- 国家储存 必须 不得擅自进入

<details class="mcp-en"><summary>英文对照</summary><p>- State storage MUST be protected against unauthorized access</p></details>

-对于远程 MCP 服务器，用户身份 必须 尽可能通过 MCP 授权获得的证书(例如。 `sub` 索赔

<details class="mcp-en"><summary>英文对照</summary><p>- For remote MCP servers, user identification MUST be derived from credentials acquired via MCP authorization when possible (e.g. &#96;sub&#96; claim)</p></details>

**说明**

本节中的例子非规范性，说明了诱导的潜在用途。 实施者应使这些模式适应其具体要求，同时维持安全最佳做法。

<details class="mcp-en"><summary>英文对照</summary><p>The examples in this section are non-normative and illustrate potential uses of elicitation. Implementers should adapt these patterns to their specific requirements while maintaining security best practices.</p></details>

### URL 敏感数据模式说明

对于与外部API互动，需要敏感信息的服务器(如证书，支付信息),URL模式引出为用户提供了一个安全机制，在不向客户端披露的情况下提供这些信息。 MCP

<details class="mcp-en"><summary>英文对照</summary><p>For servers that interact with external APIs requiring sensitive information (e.g., credentials, payment information), URL mode elicitation provides a secure mechanism for users to provide this information without exposing it to the MCP client.</p></details>

以这种模式：

<details class="mcp-en"><summary>英文对照</summary><p>In this pattern:</p></details>

1. 服务器引导用户访问安全的网页( 服务于 HTTPS)

<details class="mcp-en"><summary>英文对照</summary><p>1. The server directs users to a secure web page (served over HTTPS)</p></details>

2. 该页面在用户信任的域上呈现一个品牌格式UI

<details class="mcp-en"><summary>英文对照</summary><p>2. The page presents a branded form UI on a domain the user trusts</p></details>

3. 用户直接将敏感证书输入安全表单

<details class="mcp-en"><summary>英文对照</summary><p>3. Users enter sensitive credentials directly into the secure form</p></details>

4. 服务器安全存储证书，绑定在用户身份上

<details class="mcp-en"><summary>英文对照</summary><p>4. The server stores credentials securely, bound to the user's identity</p></details>

5. 随后 MCP 请求使用这些存储的证书进行API访问

<details class="mcp-en"><summary>英文对照</summary><p>5. Subsequent MCP requests use these stored credentials for API access</p></details>

这种方法确保敏感证书永远不会通过LLM上下文， MCP 客户端或任何中间 MCP 服务器，通过客户端的日志或其他攻击矢量降低曝光风险。

<details class="mcp-en"><summary>英文对照</summary><p>This approach ensures that sensitive credentials never pass through the LLM context, MCP client or any intermediate MCP servers, reducing the risk of exposure through client-side logging or other attack vectors.</p></details>

### OAuth 流的 URL 模式

URL模式引出可以使 MCP 服务器作为第三方资源服务器的 OAuth 客户端发挥作用的模式。 URL 模式征询所支持的外部 API 授权与 MCP 自身的授权是两个独立流程。 MCP 服务器 不得 依赖URL模式引申，为自己授权用户。

<details class="mcp-en"><summary>英文对照</summary><p>URL mode elicitation enables a pattern where MCP servers act as OAuth clients to third-party resource servers. Authorization with external APIs enabled by URL mode elicitation is separate from MCP authorization. MCP servers MUST NOT rely on URL mode elicitation to authorize users for themselves.</p></details>

#### 理解区别

- MCP 授权： MCP 客户端和 MCP 服务器之间必须的 OAuth 流动(包含在授权规范中)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Authorization: Required OAuth flow between the MCP client and MCP server (covered in the authorization specification)</p></details>

- 外部(第三方)授权：在 MCP 服务器和第三方资源服务器之间可选授权，通过URL模式引申启动

<details class="mcp-en"><summary>英文对照</summary><p>- External (third-party) Authorization: Optional authorization between the MCP server and a third-party resource server, initiated via URL mode elicitation</p></details>

在外部授权中，服务器同时作为：

<details class="mcp-en"><summary>英文对照</summary><p>In external authorization, the server acts as both:</p></details>

- An OAuth 资源服务器(给 MCP 客户端)

<details class="mcp-en"><summary>英文对照</summary><p>- An OAuth resource server (to the MCP client)</p></details>

- An OAuth 客户端(到第三方资源服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- An OAuth client (to the third-party resource server)</p></details>

示例情景：

<details class="mcp-en"><summary>英文对照</summary><p>Example scenario:</p></details>

-一个 MCP 客户端连接到一个 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>- An MCP client connects to an MCP server</p></details>

- MCP 服务器与各种第三方服务集成

<details class="mcp-en"><summary>英文对照</summary><p>- The MCP server integrates with various different third-party services</p></details>

-当 MCP 客户端调用需要访问第三方服务的工具时， MCP 服务器需要该服务的资格证明

<details class="mcp-en"><summary>英文对照</summary><p>- When the MCP client calls a tool that requires access to a third-party service, the MCP server needs credentials for that service</p></details>

关键安保要求如下：

<details class="mcp-en"><summary>英文对照</summary><p>The critical security requirements are:</p></details>

1. 第三方证书 不得 通过 MCP 客户端过境：客户端永远不能看到第三方证书以保护安全边界

<details class="mcp-en"><summary>英文对照</summary><p>1. The third-party credentials MUST NOT transit through the MCP client: The client must never see third-party credentials to protect the security boundary</p></details>

2. MCP 服务器 不得 使用客户端的证书进行第三方服务：这将是象征性的通过，这是被禁止的

<details class="mcp-en"><summary>英文对照</summary><p>2. The MCP server MUST NOT use the client's credentials for the third-party service: That would be token passthrough, which is forbidden</p></details>

3. 用户 必须 直接授权 MCP 服务器：交互发生在 MCP 协议之外，不涉及 MCP 客户端

<details class="mcp-en"><summary>英文对照</summary><p>3. The user MUST authorize the MCP server directly: The interaction happens outside the MCP protocol, without involving the MCP client</p></details>

4. MCP 服务器负责符号： MCP 服务器负责存储和管理通过URL模式引申获得的第三方符号(即 MCP 服务器必须状态化).

<details class="mcp-en"><summary>英文对照</summary><p>4. The MCP server is responsible for tokens: The MCP server is responsible for storing and managing the third-party tokens obtained through the URL mode elicitation (in other words, the MCP server must be stateful).</p></details>

通过URL模式引申获得的证书与 MCP 客户端使用的 MCP 服务器证书不同。 MCP 服务器 不得 将通过URL模式引申获得的资质传递给 MCP 客户端。

<details class="mcp-en"><summary>英文对照</summary><p>Credentials obtained via URL mode elicitation are distinct from the MCP server credentials used by the MCP client. The MCP server MUST NOT transmit credentials obtained through URL mode elicitation to the MCP client.</p></details>

**说明**

附加背景，请参考安全最佳做法文件的标志性传递部分，以了解为何 MCP 服务器不能作为传递代理。

<details class="mcp-en"><summary>英文对照</summary><p>For additional background, refer to the token passthrough section of the Security Best Practices document to understand why MCP servers cannot act as pass-through proxies.</p></details>

#### 执行模式

在通过 URL 模式执行外部授权时，引出：

<details class="mcp-en"><summary>英文对照</summary><p>When implementing external authorization via URL mode elicitation:</p></details>

1. MCP 服务器生成一个授权 URL，充当第三方服务的 OAuth 客户端

<details class="mcp-en"><summary>英文对照</summary><p>1. The MCP server generates an authorization URL, acting as an OAuth client to the third-party service</p></details>

2. MCP 服务器存储内部声明，关联(binds)以用户身份的引出请求。

<details class="mcp-en"><summary>英文对照</summary><p>2. The MCP server stores internal state that associates (binds) the elicitation request with the user's identity.</p></details>

3. MCP 服务器向客户端发送一个URL模式的引出请求，并带有一个可以启动授权流的URL.

<details class="mcp-en"><summary>英文对照</summary><p>3. The MCP server sends a URL mode elicitation request to the client with a URL that can start the authorization flow.</p></details>

4. 用户直接完成 OAuth 与第三方授权服务器的流量

<details class="mcp-en"><summary>英文对照</summary><p>4. The user completes the OAuth flow directly with the third-party authorization server</p></details>

5. 第三方授权服务器重定向回 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>5. The third-party authorization server redirects back to the MCP server</p></details>

6. MCP 服务器安全存储第三方的符号，绑定在用户的身份上

<details class="mcp-en"><summary>英文对照</summary><p>6. The MCP server securely stores the third-party tokens, bound to the user's identity</p></details>

7. MCP 未来请求可以对这些存储的令牌进行杠杆作用，用于API访问第三方资源服务器

<details class="mcp-en"><summary>英文对照</summary><p>7. Future MCP requests can leverage these stored tokens for API access to the third-party resource server</p></details>

以下是如何实施这一模式的非规范性实例：

<details class="mcp-en"><summary>英文对照</summary><p>The following is a non-normative example of how this pattern could be implemented:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant UserAgent as User Agent (Browser)&#10;    participant 3AS as 3rd Party AS&#10;    participant 3RS as 3rd Party RS&#10;    participant Client as MCP Client&#10;    participant Server as MCP Server&#10;&#10;    Client-&gt;&gt;Server: tools/call&#10;    Note over Server: Needs 3rd-party authorization for user&#10;    Note over Server: Store state (bind the elicitation request to the user)&#10;    Server-&gt;&gt;Client: URLElicitationRequiredError&lt;br&gt; (mode: "url", url: "https://mcp.example.com/connect?...")&#10;    Note over Client: Client notes the tools/call request can be retried later&#10;    Client-&gt;&gt;User: Present consent to open URL&#10;    User-&gt;&gt;Client: Provide consent&#10;    Client-&gt;&gt;UserAgent: Open URL&#10;    Client-&gt;&gt;Server: Accept response&#10;    UserAgent-&gt;&gt;Server: Load connect route&#10;    Note over Server: Confirm: user is logged into MCP Server or MCP AS&lt;br&gt;Confirm: elicitation user matches session user&#10;    Server-&gt;&gt;UserAgent: Redirect to third-party authorization endpoint&#10;    UserAgent-&gt;&gt;3AS: Load authorize route&#10;    Note over 3AS,User: User interaction (OAuth flow):&lt;br&gt;User consents to scoped MCP Server access&#10;    3AS-&gt;&gt;UserAgent: redirect to MCP Server's redirect_uri&#10;    UserAgent-&gt;&gt;Server: load redirect_uri page&#10;    Note over Server: Confirm: redirect_uri belongs to MCP Server&#10;    Server-&gt;&gt;3AS: Exchange authorization code for  OAuth tokens&#10;    3AS-&gt;&gt;Server: Grants tokens&#10;    Note over Server: Bind tokens to MCP user identity&#10;    Server--&gt;&gt;Client: notifications/elicitation/complete (optional)&#10;    Client-&gt;&gt;Server: Retry tools/call&#10;    Note over Server: Retrieve token bound to user identity&#10;    Server-&gt;&gt;3RS: Call 3rd-party API</code></pre>

这种模式保持了明确的安全界限，同时能够与需要用户授权的第三方服务进行丰富的整合。

<details class="mcp-en"><summary>英文对照</summary><p>This pattern maintains clear security boundaries while enabling rich integrations with third-party services that require user authorization.</p></details>

## 错误处理

服务器 必须 返回常见故障的标准 JSON-RPC 错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST return standard JSON-RPC errors for common failure cases:</p></details>

-在一项请求完成前不能处理时： `-32042` ( `URLElicitationRequiredError` )

<details class="mcp-en"><summary>英文对照</summary><p>- When a request cannot be processed until an elicitation is completed: &#96;-32042&#96; (&#96;URLElicitationRequiredError&#96;)</p></details>

客户端 必须 返回标准 JSON-RPC 常见故障的误差：

<details class="mcp-en"><summary>英文对照</summary><p>Clients MUST return standard JSON-RPC errors for common failure cases:</p></details>

- 服务器发送一个 `elicitation/create` 请求，其模式在客户端能力中未声明： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Server sends an &#96;elicitation/create&#96; request with a mode not declared in client capabilities: &#96;-32602&#96; (Invalid params)</p></details>

## 安全注意事项

1. 服务器 必须 将引出请求绑定到客户端和用户身份

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST bind elicitation requests to the client and user identity</p></details>

1. 客户端 必须 提供明确指示哪个服务器请求信息

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients MUST provide clear indication of which server is requesting information</p></details>

1. 客户 应该 实施用户批准控制

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD implement user approval controls</p></details>

1. 客户端 应该 允许用户在任何时候拒绝引出请求

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD allow users to decline elicitation requests at any time</p></details>

1. 客户 应该 执行限制费率

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD implement rate limiting</p></details>

1. 应该 客户提出征集请求的方式应表明要求的信息是什么，为什么

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD present elicitation requests in a way that makes it clear what information is being requested and why</p></details>

### 安全 URL 处理

MCP 服务器请求引出：

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers requesting elicitation:</p></details>

1. 不得 在URL引申请求中发送给客户端的URL中，包括了最终用户的敏感信息，包括证书，个人可识别信息等。

<details class="mcp-en"><summary>英文对照</summary><p>1. MUST NOT include sensitive information about the end-user, including credentials, personal identifiable information, etc., in the URL sent to the client in a URL elicitation request.</p></details>

2. 不得 提供访问受保护资源的预认证的URL，因为URL可能被恶意客户端用来冒充用户。

<details class="mcp-en"><summary>英文对照</summary><p>2. MUST NOT provide a URL which is pre-authenticated to access a protected resource, as the URL could be used to impersonate the user by a malicious client.</p></details>

3. 不应 包括任何形式模式引出请求的字段中打算可以点击的URL.

<details class="mcp-en"><summary>英文对照</summary><p>3. SHOULD NOT include URLs intended to be clickable in any field of a form mode elicitation request.</p></details>

4. 应该 对非开发环境使用HTTPS URL.

<details class="mcp-en"><summary>英文对照</summary><p>4. SHOULD use HTTPS URLs for non-development environments.</p></details>

这些服务器要求确保客户端执行有明确的规则，规定何时向用户呈现一个URL，这样客户端规则(以下)就可以一致地应用。

<details class="mcp-en"><summary>英文对照</summary><p>These server requirements ensure that client implementations have clear rules about when to present a URL to the user, so that the client-side rules (below) can be consistently applied.</p></details>

实施URL模式的客户端引出 必须 小心处理URL，以防止用户在不知情的情况下点击恶意链接。

<details class="mcp-en"><summary>英文对照</summary><p>Clients implementing URL mode elicitation MUST handle URLs carefully to prevent users from unknowingly clicking malicious links.</p></details>

当处理 URL 模式引出请求时， MCP 客户端：

<details class="mcp-en"><summary>英文对照</summary><p>When handling URL mode elicitation requests, MCP clients:</p></details>

1. 不得 自动预选URL或它的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>1. MUST NOT automatically pre-fetch the URL or any of its metadata.</p></details>

2. 不得 在未经用户明确同意的情况下打开URL.

<details class="mcp-en"><summary>英文对照</summary><p>2. MUST NOT open the URL without explicit consent from the user.</p></details>

3. 必须 在同意前向用户显示完整的URL，以供检查。

<details class="mcp-en"><summary>英文对照</summary><p>3. MUST show the full URL to the user for examination before consent.</p></details>

4. 必须 以安全的方式打开服务器提供的URL，使客户端或LLM无法检查内容或用户输入。 例如，在iOS上，SFSafariView Captain是好的，但WkWebView不是。

[SFSafariViewController](https://developer.apple.com/documentation/safariservices/sfsafariviewcontroller) · [WkWebView](https://developer.apple.com/documentation/webkit/wkwebview)

<details class="mcp-en"><summary>英文对照</summary><p>4. MUST open the URL provided by the server in a secure manner that does not enable the client or LLM to inspect the content or user inputs. For example, on iOS, SFSafariViewController is good, but WkWebView is not.</p></details>

5. 应该 突出URL域以缓解子域的漏洞。

<details class="mcp-en"><summary>英文对照</summary><p>5. SHOULD highlight the domain of the URL to mitigate subdomain spoofing.</p></details>

6. 应该 含有对模棱两可/可疑URI的警告(即包含Punycode).

<details class="mcp-en"><summary>英文对照</summary><p>6. SHOULD have warnings for ambiguous/suspicious URIs (i.e., containing Punycode).</p></details>

7. 不应 使URL成为任何引出请求领域的可点击的，但URL引出请求中的 `url` 字段除外(上面详述的限制).

<details class="mcp-en"><summary>英文对照</summary><p>7. SHOULD NOT render URLs as clickable in any field of an elicitation request, except for the &#96;url&#96; field in a URL elicitation request (with the restrictions detailed above).</p></details>

### 识别用户

服务器 不得 依赖客户端提供的用户身份，无需服务器验证，因为这可以伪造。 相反，服务器 应该 遵循安全最佳做法。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT rely on client-provided user identification without server verification, as this can be forged. Instead, servers SHOULD follow security best practices.</p></details>

非规范性实例：

<details class="mcp-en"><summary>英文对照</summary><p>Non-normative examples:</p></details>

-不正确：将用户输入像“我是joe@example.com”视为权威

<details class="mcp-en"><summary>英文对照</summary><p>- Incorrect: Treat user input like "I am joe@example.com" as authoritative</p></details>

- 正确：根据授权确定用户

<details class="mcp-en"><summary>英文对照</summary><p>- Correct: Rely on authorization to identify the user</p></details>

### 窗体模式安全

1. 服务器 不得 通过形式模式请求敏感信息(密码、 API 密钥等)

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST NOT request sensitive information (passwords, API keys, etc.) via form mode</p></details>

2. 客户 应该 验证所有针对所提供的计划的答复

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD validate all responses against the provided schema</p></details>

3. 服务器 应该 验证收到的数据与请求的策略匹配

<details class="mcp-en"><summary>英文对照</summary><p>3. Servers SHOULD validate received data matches the requested schema</p></details>

#### 钩

URL模式引出返回攻击者可以用来发送给受害者的URL. MCP 服务器 必须 验证在接受信息前打开URL的用户身份。

<details class="mcp-en"><summary>英文对照</summary><p>URL mode elicitation returns a URL that an attacker can use to send to a victim. The MCP Server MUST verify the identity of the user who opens the URL before accepting information.</p></details>

典型的身份验证是通过借助 MCP 授权服务器识别用户，通过一个会话饼干或等效的浏览器进行。

<details class="mcp-en"><summary>英文对照</summary><p>Typically identity verification is done by leveraging the MCP authorization server to identify the user, through a session cookie or equivalent in the browser.</p></details>

例如，URL模式引出可能被用于执行 OAuth 流，服务器作为另一个资源服务器的 OAuth 客户端。 如果没有适当的缓解，下列钓鱼攻击是可能的：

<details class="mcp-en"><summary>英文对照</summary><p>For example, URL mode elicitation may be used to perform OAuth flows where the server acts as an OAuth client of another resource server. Without proper mitigation, the following phishing attack is possible:</p></details>

1. 连接到良性服务器的恶意用户( ALIC) 触发了引出请求

<details class="mcp-en"><summary>英文对照</summary><p>1. A malicious user (Alice) connected to a benign server triggers an elicitation request</p></details>

2. 良性服务器生成授权 URL，作为第三方授权服务器的客户端 OAuth

<details class="mcp-en"><summary>英文对照</summary><p>2. The benign server generates an authorization URL, acting as an OAuth client of a third-party authorization server</p></details>

3. 爱丽丝的客户端显示 URL 并请求同意

<details class="mcp-en"><summary>英文对照</summary><p>3. Alice's client displays the URL and asks for consent</p></details>

4. 爱丽丝没有点击链接，而是用同一个良性服务器的受害者用户(Bob)来欺骗它

<details class="mcp-en"><summary>英文对照</summary><p>4. Instead of clicking on the link, Alice tricks a victim user (Bob) of the same benign server into clicking it</p></details>

5. 鲍勃打开链接并完成授权，认为他们正在授权自己连接到良性服务器

<details class="mcp-en"><summary>英文对照</summary><p>5. Bob opens the link and completes the authorization, thinking they are authorizing their own connection to the benign server</p></details>

6. 良性服务器收到一个回调/直接形式第三方授权服务器，并假定这是爱丽丝的要求

<details class="mcp-en"><summary>英文对照</summary><p>6. The benign server receives a callback/redirect form the third-party authorization server, and assumes it's Alice's request</p></details>

7. 第三方服务器的代币绑定在爱丽丝的会话和身份上而不是鲍勃的导致账户被接管

<details class="mcp-en"><summary>英文对照</summary><p>7. The tokens for the third-party server are bound to Alice's session and identity, instead of Bob's, resulting in an account takeover</p></details>

为了防止这次攻击，服务器 必须 确保启动引出请求的用户(正在通过 MCP 客户端访问服务器的最终用户)是完成授权流的同一用户。

<details class="mcp-en"><summary>英文对照</summary><p>To prevent this attack, the server MUST ensure that the user who started the elicitation request (the end-user who is accessing the server via the MCP client) is the same user who completes the authorization flow.</p></details>

实现这一点有许多途径，最佳途径将取决于具体执行。

<details class="mcp-en"><summary>英文对照</summary><p>There are many ways to achieve this and the best way will depend on the specific implementation.</p></details>

作为一个常见的非规范性例子，考虑一个案例，即 MCP 服务器可以通过网络访问，并想要实现第三方授权码流。 为防止网游攻击，服务器将创建URL模式引申到 `https://mcp.example.com/connect?elicitationId=...` ，而不是第三方授权的终点。 这个"连接URL"必须确保打开页面的用户是该引证生成的同一个用户。 例如，它会检查用户是否有有效的会话 cookie，并且会话 cookie是针对正在使用 MCP 客户端生成URL模式引出引申的同一用户。 可以通过将 MCP 服务器的授权服务器中的权威主体( `sub` 主张)与会话饼干中的主题进行比较来完成这项工作。 该页面一旦确保同一用户，就可以将用户发送到第三方授权服务器 `https://example.com/authorize?...` ，在那里可以完成正常的 OAuth 流量。

<details class="mcp-en"><summary>英文对照</summary><p>As a common, non-normative example, consider a case where the MCP server is accessible via the web and desires to perform a third-party authorization code flow. To prevent the phishing attack, the server would create a URL mode elicitation to &#96;https://mcp.example.com/connect?elicitationId=...&#96; rather than the third-party authorization endpoint. This "connect URL" must ensure the user who opened the page is the same user who the elicitation was generated for. It would, for example, check that the user has a valid session cookie and that the session cookie is for the same user who was using the MCP client to generate the URL mode elicitation. This could be done by comparing the authoritative subject (&#96;sub&#96; claim) from the MCP server's authorization server to the subject from the session cookie. Once that page ensures the same user, it can send the user to the third-party authorization server at &#96;https://example.com/authorize?...&#96; where a normal OAuth flow can be completed.</p></details>

在其他情况下，服务器可能无法通过网络访问，可能无法使用会话饼干来识别用户。 在这种情况下，服务器必须使用不同的机制来识别打开引出物URL的用户是生成引出物的同一个用户。

<details class="mcp-en"><summary>英文对照</summary><p>In other cases, the server may not be accessible via the web and may not be able to use a session cookie to identify the user. In this case, the server must use a different mechanism to identify the user who opens the elicitation URL is the same user who the elicitation was generated for.</p></details>

在所有执行中，服务器 必须 确保确定用户身份的机制能够抵御攻击，攻击者可以修改引出URL.

<details class="mcp-en"><summary>英文对照</summary><p>In all implementations, the server MUST ensure that the mechanism to determine the user's identity is resilient to attacks where an attacker can modify the elicitation URL.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
