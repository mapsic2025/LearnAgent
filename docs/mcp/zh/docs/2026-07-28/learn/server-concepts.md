---
title: "理解 MCP 服务器"
outline: 2
prev: false
next: false
editLink: false
---

# 理解 MCP 服务器

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/learn/server-concepts.mdx)

> Understanding MCP servers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 服务器通过标准协议接口向 AI 应用提供特定功能。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers are programs that expose specific capabilities to AI applications through standardized protocol interfaces.</p></details>

常见例子包括用于读取文档的文件系统服务器、用于查询数据的数据库服务器、管理代码的 GitHub 服务器、支持团队沟通的 Slack 服务器和安排日程的日历服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Common examples include file system servers for document access, database servers for data queries, GitHub servers for code management, Slack servers for team communication, and calendar servers for scheduling.</p></details>

## 服务端的核心能力

服务器通过三种基本构件提供功能。

<details class="mcp-en"><summary>英文对照</summary><p>Servers provide functionality through three building blocks:</p></details>

| 能力<br><small>Feature</small> | 说明<br><small>Explanation</small> | 示例<br><small>Examples</small> | 由谁控制<br><small>Who controls it</small> |
| --- | --- | --- | --- |
| 工具<br><small>Tools</small> | 模型根据用户要求调用的函数，由服务器执行。可以写入数据库、调用外部 API、修改文件或触发其他逻辑。<br><small>Functions that the model calls, based on the user&#x27;s request, and the server runs. Tools can write to databases, call external APIs, modify files, or trigger other logic.</small> | 搜索航班、发消息、创建日历事件<br><small>Search flightsSend messagesCreate calendar events</small> | 模型<br><small>Model</small> |
| 资源<br><small>Resources</small> | 以只读方式提供上下文的被动数据源，例如文件内容、数据库结构或 API 文档。<br><small>Passive data sources that provide read-only access to information for context, such as file contents, database schemas, or API documentation.</small> | 获取文档、访问知识库、读取日历<br><small>Retrieve documentsAccess knowledge basesRead calendars</small> | 应用<br><small>Application</small> |
| 提示模板<br><small>Prompts</small> | 预先写好的指令模板，引导模型配合指定的工具与资源工作。<br><small>Pre-built instruction templates that tell the model to work with specific tools and resources.</small> | 规划假期、汇总会议、起草邮件<br><small>Plan a vacationSummarize my meetingsDraft an email</small> | 用户<br><small>User</small> |

下文用一个假想场景说明各项能力的作用以及如何组合使用。包含 `jsonrpc` 字段的示例是完整消息，其余为摘录。

<details class="mcp-en"><summary>英文对照</summary><p>We will use a hypothetical scenario to demonstrate the role of each of these features, and show how they can work together. Examples with a &#96;jsonrpc&#96; field are complete messages, and the rest are excerpts.</p></details>

每个请求的 `_meta` 都携带协议版本和客户端能力，每个结果都包含 `resultType`。

[MCP 架构概览](/mcp/zh/docs/2026-07-28/learn/architecture) · [基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Every request carries the protocol version and client capabilities in &#96;_meta&#96;, and every result has a &#96;resultType&#96;.</p></details>

### 工具

工具让 AI 模型能够执行操作。每个工具都定义一项具体操作，并指定输入输出类型。模型根据上下文请求执行工具。

<details class="mcp-en"><summary>英文对照</summary><p>Tools enable AI models to perform actions. Each tool defines a specific operation with typed inputs and outputs. The model requests tool execution based on context.</p></details>

#### 工具如何工作

工具是通过 Schema 定义的可调用接口。MCP 使用 JSON Schema 进行校验。每个工具执行一项输入输出明确的操作。工具可以要求用户在执行前同意，让用户保有对模型操作的控制权。

<details class="mcp-en"><summary>英文对照</summary><p>Tools are schema-defined interfaces that models can call. MCP uses JSON Schema for validation. Each tool performs a single operation with clearly defined inputs and outputs. Tools may require user consent prior to execution, helping to ensure users maintain control over actions taken by a model.</p></details>

协议业务：

<details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details>

| 方法<br><small>Method</small> | 用途<br><small>Purpose</small> | 回返情况<br><small>Returns</small> |
| --- | --- | --- |
| `tools/list` | 发现可用的工具<br><small>Discover available tools</small> | 工具定义图集<br><small>Array of tool definitions with schemas</small> |
| `tools/call` | 执行特定工具<br><small>Execute a specific tool</small> | 工具执行结果<br><small>Tool execution result</small> |

示例工具定义，由 `tools/list` 返回：

<details class="mcp-en"><summary>英文对照</summary><p>Example tool definition, as returned by &#96;tools/list&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "searchFlights",&#10;  "title": "Search Flights",&#10;  "description": "Search for available flights",&#10;  "inputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "origin": { "type": "string", "description": "Departure city" },&#10;      "destination": { "type": "string", "description": "Arrival city" },&#10;      "date": {&#10;        "type": "string",&#10;        "format": "date",&#10;        "description": "Travel date"&#10;      }&#10;    },&#10;    "required": ["origin", "destination", "date"]&#10;  },&#10;  "outputSchema": {&#10;    "type": "object",&#10;    "properties": {&#10;      "flights": {&#10;        "type": "array",&#10;        "items": {&#10;          "type": "object",&#10;          "properties": {&#10;            "flightNumber": { "type": "string" },&#10;            "priceUsd": { "type": "number" }&#10;          },&#10;          "required": ["flightNumber", "priceUsd"]&#10;        }&#10;      }&#10;    },&#10;    "required": ["flights"]&#10;  }&#10;}</code></pre>

#### 示例：旅行订票

工具可以使AI应用程序代表用户执行动作。 在旅行规划情况下，AI应用程序可能使用几种工具帮助预订假期：

<details class="mcp-en"><summary>英文对照</summary><p>Tools enable AI applications to perform actions on behalf of users. In a travel planning scenario, the AI application might use several tools to help book a vacation:</p></details>

飞行搜索

<details class="mcp-en"><summary>英文对照</summary><p>Flight Search</p></details>

查询多家航空公司，返回结构化飞行选项。 `tools/call` 请求中的论点符合工具的 `inputSchema` :

<details class="mcp-en"><summary>英文对照</summary><p>Queries multiple airlines and returns structured flight options. The arguments in the &#96;tools/call&#96; request conform to the tool's &#96;inputSchema&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "searchFlights",&#10;    "arguments": {&#10;      "origin": "New York",&#10;      "destination": "Barcelona",&#10;      "date": "2027-06-15"&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "example-client",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": { "elicitation": {} }&#10;    }&#10;  }&#10;}</code></pre>

结果 `structuredContent` 符合工具的 `outputSchema` . 对于向后兼容性，结果还包括串行的JSON作为文本：

<details class="mcp-en"><summary>英文对照</summary><p>The result's &#96;structuredContent&#96; conforms to the tool's &#96;outputSchema&#96;. For backwards compatibility, the result also includes the serialized JSON as text:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "content": [&#10;      {&#10;        "type": "text",&#10;        "text": "{\"flights\":[{\"flightNumber\":\"EX101\",\"priceUsd\":640}]}"&#10;      }&#10;    ],&#10;    "structuredContent": {&#10;      "flights": [{ "flightNumber": "EX101", "priceUsd": 640 }]&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "travel-server",&#10;        "version": "1.0.0"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

其他工具也称其为同一种方式，与自己的 `name` 和 `arguments` .

<details class="mcp-en"><summary>英文对照</summary><p>The other tools are called the same way, with their own &#96;name&#96; and &#96;arguments&#96;.</p></details>

日历封隔

<details class="mcp-en"><summary>英文对照</summary><p>Calendar Blocking</p></details>

在用户日历中标出旅行日期。

<details class="mcp-en"><summary>英文对照</summary><p>Marks the travel dates in the user's calendar.</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "createCalendarEvent",&#10;  "arguments": {&#10;    "title": "Barcelona Trip",&#10;    "startDate": "2027-06-15",&#10;    "endDate": "2027-06-22"&#10;  }&#10;}</code></pre>

电子邮件通知

<details class="mcp-en"><summary>英文对照</summary><p>Email notification</p></details>

向同事发送自动外出信息。

<details class="mcp-en"><summary>英文对照</summary><p>Sends an automated out-of-office message to colleagues.</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "sendEmail",&#10;  "arguments": {&#10;    "to": "team@example.com",&#10;    "subject": "Out of Office",&#10;    "body": "I am out of the office from June 15 to June 22."&#10;  }&#10;}</code></pre>

#### 用户交互模式

工具是模型控制的：模型决定何时调用。 AI应用程序将调用发送到服务器。 然而， MCP 通过若干机制强调人类监督。

<details class="mcp-en"><summary>英文对照</summary><p>Tools are model-controlled: the model decides when to call them. The AI application sends the calls to the server. However, MCP emphasizes human oversight through several mechanisms.</p></details>

为了信任和安全起见，应用程序可以通过各种机制实施用户控制，例如：

<details class="mcp-en"><summary>英文对照</summary><p>For trust and safety, applications can implement user control through various mechanisms, such as:</p></details>

-在用户界面中显示现有工具，使用户能够确定在特定互动中是否应当提供工具

<details class="mcp-en"><summary>英文对照</summary><p>- Displaying available tools in the UI, enabling users to define whether a tool should be made available in specific interactions</p></details>

- 批准个人工具处决的对话框

<details class="mcp-en"><summary>英文对照</summary><p>- Approval dialogs for individual tool executions</p></details>

- 许可设置，以便预先核准某些安全操作

<details class="mcp-en"><summary>英文对照</summary><p>- Permission settings for pre-approving certain safe operations</p></details>

- 显示所有工具执行结果的活动记录

<details class="mcp-en"><summary>英文对照</summary><p>- Activity logs that show all tool executions with their results</p></details>

### 资源

资源提供有条理的获取AI应用程序可以检索的信息，并作为上下文提供给模型。

<details class="mcp-en"><summary>英文对照</summary><p>Resources provide structured access to information that the AI application can retrieve and provide to models as context.</p></details>

#### 资源的工作原理

资源暴露出来自文件，API，数据库，或者AI需要了解上下文的任何其他来源的数据。 应用程序可以直接访问这些信息并决定如何使用这些信息——无论是选择相关部分，还是嵌入式搜索，还是将其全部传递到模型。

<details class="mcp-en"><summary>英文对照</summary><p>Resources expose data from files, APIs, databases, or any other source that an AI needs to understand context. Applications can access this information directly and decide how to use it - whether that's selecting relevant portions, searching with embeddings, or passing it all to the model.</p></details>

每个资源都有独特的URI(如 `file:///path/to/document.md` )，并且可以声明其MIME类型，以便进行适当的内容处理。

<details class="mcp-en"><summary>英文对照</summary><p>Each resource has a unique URI (e.g., &#96;file:///path/to/document.md&#96;) and can declare its MIME type for appropriate content handling.</p></details>

资源支持两种发现模式：

<details class="mcp-en"><summary>英文对照</summary><p>Resources support two discovery patterns:</p></details>

直接资源 -- -- 指向具体数据的固定铀RI。 示例： `calendar://events/2027-06` - 返回2027年6月的日历可用性

<details class="mcp-en"><summary>英文对照</summary><p>- Direct Resources - fixed URIs that point to specific data. Example: &#96;calendar://events/2027-06&#96; - returns calendar availability for June 2027</p></details>

-资源模板 - 参数化的URI用于灵活查询。 示例： `travel://activities/{city}/{category}` -按城市和类别分列的返回活动。 例如， `travel://activities/Barcelona/museums` 返回巴塞罗那的所有博物馆

<details class="mcp-en"><summary>英文对照</summary><p>- Resource Templates - parameterized URIs for flexible queries. Example: &#96;travel://activities/&#123;city&#125;/&#123;category&#125;&#96; - returns activities by city and category. For example, &#96;travel://activities/Barcelona/museums&#96; returns all museums in Barcelona</p></details>

资源模板可以包括标题，描述，以及预期的MIME类型等元数据，使其可以发现和自文件化。

<details class="mcp-en"><summary>英文对照</summary><p>Resource Templates can include metadata such as title, description, and expected MIME type, making them discoverable and self-documenting.</p></details>

协议业务：

<details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details>

| 方法<br><small>Method</small> | 用途<br><small>Purpose</small> | 回返情况<br><small>Returns</small> |
| --- | --- | --- |
| `resources/list` | 列出可用的直接资源<br><small>List available direct resources</small> | 资源描述符阵列<br><small>Array of resource descriptors</small> |
| `resources/templates/list` | 发现资源模板<br><small>Discover resource templates</small> | 资源模板定义阵列<br><small>Array of resource template definitions</small> |
| `resources/read` | 获取资源内容<br><small>Retrieve resource contents</small> | 有元数据的资源数据<br><small>Resource data with metadata</small> |
| `completion/complete` | 提议参数值<br><small>Suggest parameter values</small> | 建议的数值矩阵<br><small>Array of suggested values</small> |
| `subscriptions/listen` | 监测资源变化<br><small>Monitor resource changes</small> | 更新通知的流序<br><small>Stream of update notifications</small> |

要监视特定资源进行更改，客户端会用 `resourceSubscriptions` 过滤器中列出的资源URI发送一个 `subscriptions/listen` 请求。 支持更新单个资源通知的服务器以 `resources` 的能力声明 `"subscribe": true` . 当被观看的资源发生变化时，服务器会在产生的流上发送 `notifications/resources/updated` .

[订阅](/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions)

<details class="mcp-en"><summary>英文对照</summary><p>To watch specific resources for changes, a client sends a &#96;subscriptions/listen&#96; request with the resource URIs listed in the &#96;resourceSubscriptions&#96; filter. Servers that support update notifications for individual resources declare &#96;"subscribe": true&#96; in their &#96;resources&#96; capability. The server delivers &#96;notifications/resources/updated&#96; on the resulting stream whenever a watched resource changes.</p></details>

#### 示例：获取行程规划所需的上下文

继续以旅行规划为例，资源为AI应用程序提供获取相关信息的机会：

<details class="mcp-en"><summary>英文对照</summary><p>Continuing with the travel planning example, resources provide the AI application with access to relevant information:</p></details>

- 日历数据 ( `calendar://events/2027-06` ) - 检查用户可用性

<details class="mcp-en"><summary>英文对照</summary><p>- Calendar data (&#96;calendar://events/2027-06&#96;) - Checks user availability</p></details>

- 旅行证件( `file:///Documents/Travel/passport.pdf` ) - 查阅重要证件

<details class="mcp-en"><summary>英文对照</summary><p>- Travel documents (&#96;file:///Documents/Travel/passport.pdf&#96;) - Accesses important documents</p></details>

——旅游首选( `travel://preferences/europe` )——查查首选航空公司和酒店类型。

<details class="mcp-en"><summary>英文对照</summary><p>- Travel preferences (&#96;travel://preferences/europe&#96;) - Looks up preferred airlines and hotel types</p></details>

- 以往行程( `travel://past-trips/spain-2023` ) - 参考文献以往旅行

<details class="mcp-en"><summary>英文对照</summary><p>- Previous itineraries (&#96;travel://past-trips/spain-2023&#96;) - References past trips</p></details>

天气预报 ( `weather://forecast/Barcelona/2027-06-15` ) - 寻找天气旅行日期

<details class="mcp-en"><summary>英文对照</summary><p>- Weather forecast (&#96;weather://forecast/Barcelona/2027-06-15&#96;) - Looks up the weather for a travel date</p></details>

AI应用程序检索这些资源并决定如何处理这些资源，无论是使用嵌入式还是关键词搜索选择一个数据子集，还是直接将原始数据传递给模型。

<details class="mcp-en"><summary>英文对照</summary><p>The AI application retrieves these resources and decides how to process them, whether selecting a subset of data using embeddings or keyword search, or passing raw data directly to the model.</p></details>

在这种情况下，它提供日历数据，天气信息，旅行偏好，以及过去前往模型的旅行，使其能够检查可用性，查看天气模式，并遵循用户的偏好。

<details class="mcp-en"><summary>英文对照</summary><p>In this case, it provides calendar data, weather information, travel preferences, and past trips to the model, enabling it to check availability, look up weather patterns, and follow the user's preferences.</p></details>

AI应用程序读取每个资源时都附有 `resources/read` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>The AI application reads each resource with a &#96;resources/read&#96; request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "resources/read",&#10;  "params": {&#10;    "uri": "calendar://events/2027-06",&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "example-client",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {&#10;        "elicitation": {}&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

其结果包括资源内容和两个缓存提示。 `ttlMs` 是客户端可能认为结果新鲜的时间，以毫秒计， `"private"` 的 `cacheScope` 表示缓存不得在授权范围内共享：

[缓存](/mcp/zh/specification/2026-07-28/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>The result contains the resource contents and two caching hints. &#96;ttlMs&#96; is how long the client may consider the result fresh, in milliseconds, and a &#96;cacheScope&#96; of &#96;"private"&#96; means that caches must not share it across authorization contexts:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "contents": [&#10;      {&#10;        "uri": "calendar://events/2027-06",&#10;        "mimeType": "application/json",&#10;        "text": "{\"busy\":[{\"startDate\":\"2027-06-03\",\"endDate\":\"2027-06-04\"}]}"&#10;      }&#10;    ],&#10;    "ttlMs": 60000,&#10;    "cacheScope": "private",&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "calendar-email-server",&#10;        "version": "1.0.0"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

资源模板示例：

<details class="mcp-en"><summary>英文对照</summary><p>Resource template examples:</p></details>

天气服务器上发来的：

<details class="mcp-en"><summary>英文对照</summary><p>From a weather server:</p></details>

*json*

<pre v-pre><code>{&#10;  "uriTemplate": "weather://forecast/{city}/{date}",&#10;  "name": "weather-forecast",&#10;  "title": "Weather Forecast",&#10;  "description": "Get weather forecast for any city and date",&#10;  "mimeType": "application/json"&#10;}</code></pre>

从旅行服务器上获取：

<details class="mcp-en"><summary>英文对照</summary><p>From a travel server:</p></details>

*json*

<pre v-pre><code>{&#10;  "uriTemplate": "travel://flights/{origin}/{destination}",&#10;  "name": "flight-search",&#10;  "title": "Flight Search",&#10;  "description": "Search available flights between two airports",&#10;  "mimeType": "application/json"&#10;}</code></pre>

这些模板可以进行灵活的查询。 对于天气数据，用户可以获取任何城市/日期组合的预报。 对于航班，他们可以搜索任何两个机场之间的航线。

<details class="mcp-en"><summary>英文对照</summary><p>These templates enable flexible queries. For weather data, users can access forecasts for any city/date combination. For flights, they can search routes between any two airports.</p></details>

#### 参数补全

声明 `completions` 能力的服务器可以建议模板参数的值。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the &#96;completions&#96; capability can suggest values for template parameters. For example:</p></details>

-打"Par"代表 `city` `weather://forecast/{city}/{date}` 可能暗示"巴黎"或"帕克城"

<details class="mcp-en"><summary>英文对照</summary><p>- Typing "Par" for &#96;city&#96; in &#96;weather://forecast/&#123;city&#125;/&#123;date&#125;&#96; might suggest "Paris" or "Park City"</p></details>

-在 `travel://flights/{origin}/{destination}` 中打"JF"表示 `origin` ，可能暗示"JFK"

<details class="mcp-en"><summary>英文对照</summary><p>- Typing "JF" for &#96;origin&#96; in &#96;travel://flights/&#123;origin&#125;/&#123;destination&#125;&#96; might suggest "JFK"</p></details>

当一个模板有多个参数时，客户端应当包括已经解决在 `context.arguments` 中的值，因此服务器可以缩小其建议。 在这里，用户选择了 `JFK` 作为 `origin` ，并输入了 `destination` 的"Bar":

<details class="mcp-en"><summary>英文对照</summary><p>When a template has multiple parameters, clients should include the values that are already resolved in &#96;context.arguments&#96;, so the server can narrow its suggestions. Here, the user has chosen &#96;JFK&#96; as the &#96;origin&#96; and typed "Bar" for the &#96;destination&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "completion/complete",&#10;  "params": {&#10;    "ref": {&#10;      "type": "ref/resource",&#10;      "uri": "travel://flights/{origin}/{destination}"&#10;    },&#10;    "argument": {&#10;      "name": "destination",&#10;      "value": "Bar"&#10;    },&#10;    "context": {&#10;      "arguments": {&#10;        "origin": "JFK"&#10;      }&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "example-client",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": { "elicitation": {} }&#10;    }&#10;  }&#10;}</code></pre>

服务机为巴塞罗那和巴巴多斯提供机场代码，

<details class="mcp-en"><summary>英文对照</summary><p>The server suggests the airport codes for Barcelona and Barbados, which both have flights from JFK:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "completion": {&#10;      "values": ["BCN", "BGI"],&#10;      "total": 2,&#10;      "hasMore": false&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "travel-server",&#10;        "version": "1.0.0"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

该系统帮助发现有效的值，而不需要准确的格式知识。

<details class="mcp-en"><summary>英文对照</summary><p>The system helps discover valid values without requiring exact format knowledge.</p></details>

#### 用户交互模式

资源是应用驱动的，在如何检索、处理和介绍现有情况方面，可以灵活地加以利用。 共同互动模式包括：

<details class="mcp-en"><summary>英文对照</summary><p>Resources are application-driven, giving them flexibility in how they retrieve, process, and present available context. Common interaction patterns include:</p></details>

- 用于浏览熟悉文件夹类结构中的资源的树或列表视图

<details class="mcp-en"><summary>英文对照</summary><p>- Tree or list views for browsing resources in familiar folder-like structures</p></details>

- 搜索和过滤接口，以寻找特定资源

<details class="mcp-en"><summary>英文对照</summary><p>- Search and filter interfaces for finding specific resources</p></details>

-根据休眠症或AI选择自动纳入上下文或智能建议

<details class="mcp-en"><summary>英文对照</summary><p>- Automatic context inclusion or smart suggestions based on heuristics or AI selection</p></details>

- 包括单一或多种资源的手工或批量选择接口

<details class="mcp-en"><summary>英文对照</summary><p>- Manual or bulk selection interfaces for including single or multiple resources</p></details>

应用程序可以通过任何适合其需要的接口模式，自由执行资源发现。 协议没有规定特定的UI模式，允许有预览能力的资源采集器，基于当前对话背景的智能建议，包含多个资源的批量选择，或者与现有的文件浏览器和数据探索器进行集成。

<details class="mcp-en"><summary>英文对照</summary><p>Applications are free to implement resource discovery through any interface pattern that suits their needs. The protocol doesn't mandate specific UI patterns, allowing for resource pickers with preview capabilities, smart suggestions based on current conversation context, bulk selection for including multiple resources, or integration with existing file browsers and data explorers.</p></details>

### 提示模板

提示提供可重复使用的模板。 它们允许 MCP 服务器作者为一个域提供参数化的提示，或者展示如何最佳地使用 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Prompts provide reusable templates. They allow MCP server authors to provide parameterized prompts for a domain, or showcase how to best use the MCP server.</p></details>

#### 提示模板的工作原理

提示是定义预期投入和互动模式的结构化模板。 它们是用户控制的，需要明确援引，而不是自动触发。 提示可以具有上下文意识，参照现有资源和工具，创建全面的工作流程。 与资源类似，提示支持参数完成以帮助用户发现有效的参数值。

<details class="mcp-en"><summary>英文对照</summary><p>Prompts are structured templates that define expected inputs and interaction patterns. They are user-controlled, requiring explicit invocation rather than automatic triggering. Prompts can be context-aware, referencing available resources and tools to create comprehensive workflows. Similar to resources, prompts support parameter completion to help users discover valid argument values.</p></details>

协议业务：

<details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details>

| 方法<br><small>Method</small> | 用途<br><small>Purpose</small> | 回返情况<br><small>Returns</small> |
| --- | --- | --- |
| `prompts/list` | 发现可用的提示<br><small>Discover available prompts</small> | 快速定义的组合，包括每个定义接受的参数<br><small>Array of prompt definitions, including the arguments each one accepts</small> |
| `prompts/get` | 获取一个提示<br><small>Retrieve a prompt</small> | 快速消息阵列<br><small>Array of prompt messages</small> |
| `completion/complete` | 推荐参数值<br><small>Suggest argument values</small> | 建议的数值矩阵<br><small>Array of suggested values</small> |

#### 示例：精简工作流程

提示为共同任务提供结构化模板。 在旅行规划方面：

<details class="mcp-en"><summary>英文对照</summary><p>Prompts provide structured templates for common tasks. In the travel planning context:</p></details>

由 `prompts/list` 返回的"计划休假"即时：

<details class="mcp-en"><summary>英文对照</summary><p>"Plan a vacation" prompt, as returned by &#96;prompts/list&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "plan-vacation",&#10;  "title": "Plan a vacation",&#10;  "description": "Guide through vacation planning process",&#10;  "arguments": [&#10;    {&#10;      "name": "origin",&#10;      "description": "City to depart from",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "destination",&#10;      "description": "City to visit",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "departureDate",&#10;      "description": "First day of the trip, as YYYY-MM-DD",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "returnDate",&#10;      "description": "Last day of the trip, as YYYY-MM-DD",&#10;      "required": true&#10;    },&#10;    {&#10;      "name": "budget",&#10;      "description": "Total budget in USD",&#10;      "required": false&#10;    },&#10;    {&#10;      "name": "travelers",&#10;      "description": "Number of travelers",&#10;      "required": false&#10;    },&#10;    {&#10;      "name": "interests",&#10;      "description": "Comma-separated list of interests"&#10;    }&#10;  ]&#10;}</code></pre>

即时辩证无种类。 每个值都作为字符串发送，因此使用 `description` 来指定预期格式。 参数是可选的，除非 `required` 是 `true` .

<details class="mcp-en"><summary>英文对照</summary><p>Prompt arguments don't have types. Every value is sent as a string, so use &#96;description&#96; to specify the expected format. Arguments are optional unless &#96;required&#96; is &#96;true&#96;.</p></details>

快速系统不是无结构的自然语言输入，而是使：

<details class="mcp-en"><summary>英文对照</summary><p>Rather than unstructured natural language input, the prompt system enables:</p></details>

1. 选择“ 计划休假” 模板

<details class="mcp-en"><summary>英文对照</summary><p>1. Selection of the "Plan a vacation" template</p></details>

2. 结构化投入：6月15日至22日，纽约至巴塞罗那，3 000美元，2名旅行者，对海滩、建筑和食物感兴趣

<details class="mcp-en"><summary>英文对照</summary><p>2. Structured input: New York to Barcelona, June 15-22, $3000, 2 travelers, interested in beaches, architecture, and food</p></details>

3. 基于模板的一致工作流程执行

<details class="mcp-en"><summary>英文对照</summary><p>3. Consistent workflow execution based on the template</p></details>

#### 用户交互模式

提示是用户控制的，需要明确援引。 协议给予执行者在应用中感觉自然的接口设计的自由。 主要原则包括：

<details class="mcp-en"><summary>英文对照</summary><p>Prompts are user-controlled, requiring explicit invocation. The protocol gives implementers freedom to design interfaces that feel natural within their application. Key principles include:</p></details>

- 容易发现可用的提示

<details class="mcp-en"><summary>英文对照</summary><p>- Easy discovery of available prompts</p></details>

- 清楚说明每个提示做什么

<details class="mcp-en"><summary>英文对照</summary><p>- Clear descriptions of what each prompt does</p></details>

- 自然论证输入与验证

<details class="mcp-en"><summary>英文对照</summary><p>- Natural argument input with validation</p></details>

- 提示的模板的透明显示

<details class="mcp-en"><summary>英文对照</summary><p>- Transparent display of the prompt's underlying template</p></details>

应用通常通过各种UI模式暴露出提示，例如：

<details class="mcp-en"><summary>英文对照</summary><p>Applications typically expose prompts through various UI patterns such as:</p></details>

- 斜线命令(打字 "/" 以看到可用的提示，如/计划空出)

<details class="mcp-en"><summary>英文对照</summary><p>- Slash commands (typing "/" to see available prompts like /plan-vacation)</p></details>

-可搜索访问的命令调色板

<details class="mcp-en"><summary>英文对照</summary><p>- Command palettes for searchable access</p></details>

- 常用提示专用的UI按钮

<details class="mcp-en"><summary>英文对照</summary><p>- Dedicated UI buttons for frequently used prompts</p></details>

- 显示相关提示的上下文菜单

<details class="mcp-en"><summary>英文对照</summary><p>- Context menus that suggest relevant prompts</p></details>

## 服务器指令

服务器可以返回 `instructions` 在其 `server/discover` 中的结果，告诉模型如何使用整个服务器，例如调用其工具的顺序。 AI应用程序可以将它们添加到模型的上下文中。

[服务发现](/mcp/zh/specification/2026-07-28/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>A server can return &#96;instructions&#96; in its &#96;server/discover&#96; result to tell the model how to use the server as a whole, such as the order in which to call its tools. The AI application can add them to the model's context.</p></details>

*json*

<pre v-pre><code>{&#10;  "instructions": "Call searchFlights and searchHotels before bookVacation. Search results expire after 10 minutes."&#10;}</code></pre>

该模型可能看不到或遵循指令，因此在服务器的代码中强制执行权限和限制。 `serverInfo` 中的 `description` 是用于展示和日志记录，而不是用于模型。

<details class="mcp-en"><summary>英文对照</summary><p>The model might not see or follow the instructions, so enforce permissions and limits in the server's code. The &#96;description&#96; in &#96;serverInfo&#96; is for display and logging, not for the model.</p></details>

## 组合使用多个服务器

MCP 的真正力量出现于多个服务器合作时，通过统一的接口，将各自的专业能力结合起来。

<details class="mcp-en"><summary>英文对照</summary><p>The real power of MCP emerges when multiple servers work together, combining their specialized capabilities through a unified interface.</p></details>

### 示例：利用多个服务器规划行程

考虑一个个性化的AI旅行计划器应用程序，有三个连接的服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Consider a personalized AI travel planner application, with three connected servers:</p></details>

- 旅行服务 - 处理航班、旅馆和行程

<details class="mcp-en"><summary>英文对照</summary><p>- Travel Server - Handles flights, hotels, and itineraries</p></details>

- 天气服务器 - 提供气候数据和预报

<details class="mcp-en"><summary>英文对照</summary><p>- Weather Server - Provides climate data and forecasts</p></details>

- 日历/电子邮件服务器 - 管理调度和通信

<details class="mcp-en"><summary>英文对照</summary><p>- Calendar/Email Server - Manages schedules and communications</p></details>

#### 完整流程

1. 用户引用带有参数的提示：

<details class="mcp-en"><summary>英文对照</summary><p>1. User invokes a prompt with parameters:</p></details>

用户选择"计划休假"并填充其论据。 客户端向旅行服务器发送 `prompts/get` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>The user picks "Plan a vacation" and fills in its arguments. The client sends a &#96;prompts/get&#96; request to the Travel Server:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "method": "prompts/get",&#10;  "params": {&#10;    "name": "plan-vacation",&#10;    "arguments": {&#10;      "origin": "New York",&#10;      "destination": "Barcelona",&#10;      "departureDate": "2027-06-15",&#10;      "returnDate": "2027-06-22",&#10;      "budget": "3000",&#10;      "travelers": "2",&#10;      "interests": "beaches, architecture, food"&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "example-client",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": { "elicitation": {} }&#10;    }&#10;  }&#10;}</code></pre>

服务器返回AI应用程序添加到对话中的信息：

<details class="mcp-en"><summary>英文对照</summary><p>The server returns messages that the AI application adds to the conversation:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "description": "Guide through vacation planning process",&#10;    "messages": [&#10;      {&#10;        "role": "user",&#10;        "content": {&#10;          "type": "text",&#10;          "text": "Plan a vacation from New York to Barcelona for 2 travelers, from 2027-06-15 to 2027-06-22, with a total budget of $3000. Interests: beaches, architecture, food.\n\nUse the calendar, travel preferences, and past trips provided as context. Search for flights and hotels within the budget, and check the weather for the travel dates. Propose one package. After the user agrees, book it, add the trip to the calendar, and email a confirmation."&#10;        }&#10;      }&#10;    ],&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "travel-server",&#10;        "version": "1.0.0"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

2. 用户选择资源包含：

<details class="mcp-en"><summary>英文对照</summary><p>2. User selects resources to include:</p></details>

- `calendar://events/2027-06` (来自日历/电子邮件服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;calendar://events/2027-06&#96; (from Calendar/Email Server)</p></details>

- `travel://preferences/europe` (从旅行服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;travel://preferences/europe&#96; (from Travel Server)</p></details>

- `travel://past-trips/spain-2023` (从旅行服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;travel://past-trips/spain-2023&#96; (from Travel Server)</p></details>

3. AI 使用工具处理请求：

<details class="mcp-en"><summary>英文对照</summary><p>3. AI processes the request using tools:</p></details>

AI应用程序首先阅读了所有选定资源，以收集模型的背景情况----从日历中找出可用的日期，从旅行偏好中学习首选航空公司和酒店类型，并从以往旅行中发现以前享有的地点。

<details class="mcp-en"><summary>英文对照</summary><p>The AI application first reads all selected resources to gather context for the model - identifying available dates from the calendar, learning preferred airlines and hotel types from travel preferences, and discovering previously enjoyed locations from past trips.</p></details>

使用此上下文，模型随即遵循旅行服务器提供的提示。 AI应用程序将所有三个服务器的工具都暴露在模型上，因此旅行服务器的提示可以引导模型在天气服务器上调用 `checkWeather` .

<details class="mcp-en"><summary>英文对照</summary><p>Using this context, the model then follows the prompt provided by the Travel Server. The AI application exposes the tools from all three servers to the model, so a prompt from the Travel Server can lead the model to call &#96;checkWeather&#96; on the Weather Server.</p></details>

因此，该模型呼唤了一系列工具：

<details class="mcp-en"><summary>英文对照</summary><p>As a result, the model calls a series of tools:</p></details>

- `searchFlights` (从旅行服务器) - 查询纽约飞往巴塞罗那的航班

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;searchFlights&#96; (from Travel Server) - Queries airlines for New York to Barcelona flights</p></details>

`searchHotels` (从旅行服务器) -在指定预算范围内找到酒店

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;searchHotels&#96; (from Travel Server) - Finds hotels within the specified budget</p></details>

- `checkWeather` (来自天气服务器) - 获取旅行日期的气候预报

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;checkWeather&#96; (from Weather Server) - Retrieves climate forecasts for travel dates</p></details>

该模型然后利用这些信息创建预订和以下步骤，同时AI应用程序在必要时请求用户批准：用户使用该程序，该程序将使用该程序，并使用该程序，以获取该程序所需的许可。

<details class="mcp-en"><summary>英文对照</summary><p>The model then uses this information to create the booking and following steps, with the AI application requesting approval from the user where necessary:</p></details>

`bookVacation` (来自旅行服务器) - 预订航班和酒店。 服务器要求用户通过诱导确认预订

[理解 MCP 客户端](/mcp/zh/docs/2026-07-28/learn/client-concepts)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;bookVacation&#96; (from Travel Server) - Books the flights and hotel. The server asks the user to confirm the booking through elicitation</p></details>

- `createCalendarEvent` (从日历/电子邮件服务器) - 将行程添加到用户日历中

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;createCalendarEvent&#96; (from Calendar/Email Server) - Adds the trip to the user's calendar</p></details>

- `sendEmail` (从日历/电子邮件服务器) - 发送带有行程细节的确认

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;sendEmail&#96; (from Calendar/Email Server) - Sends confirmation with trip details</p></details>

结果：通过多个 MCP 服务器，用户根据自己的行程，研究并预订了巴塞罗那之旅。 "计划度假"的提示引导AI将资源(日历可用性和旅行历史)与工具(搜索航班和酒店，预订，更新日历)结合到不同的服务器上——收集背景，并进行预订。 一项可能需要几个小时的任务在几分钟内用 MCP 完成。

<details class="mcp-en"><summary>英文对照</summary><p>The result: Through multiple MCP servers, the user researched and booked a Barcelona trip tailored to their schedule. The "Plan a vacation" prompt guided the AI to combine Resources (calendar availability and travel history) with Tools (searching flights and hotels, booking them, updating the calendar) across different servers—gathering context and executing the booking. A task that could have taken hours was completed in minutes using MCP.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
