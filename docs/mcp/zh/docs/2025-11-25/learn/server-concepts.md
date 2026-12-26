---
title: "理解 MCP 服务器"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 理解 MCP 服务器

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-11-25/learn/server-concepts.mdx)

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
| 工具<br><small>Tools</small> | 您的 LLM可以积极调用的职能，并根据用户请求决定何时使用。 工具可以写入数据库，调用外部API，修改文件，或者触发其他逻辑。<br><small>Functions that your LLM can actively call, and decides when to use them based on user requests. Tools can write to databases, call external APIs, modify files, or trigger other logic.</small> | 搜索航班、发消息、创建日历事件<br><small>Search flightsSend messagesCreate calendar events</small> | 模型<br><small>Model</small> |
| 资源<br><small>Resources</small> | 以只读方式提供上下文的被动数据源，例如文件内容、数据库结构或 API 文档。<br><small>Passive data sources that provide read-only access to information for context, such as file contents, database schemas, or API documentation.</small> | 获取文档、访问知识库、读取日历<br><small>Retrieve documentsAccess knowledge basesRead calendars</small> | 应用<br><small>Application</small> |
| 提示模板<br><small>Prompts</small> | 预先写好的指令模板，引导模型配合指定的工具与资源工作。<br><small>Pre-built instruction templates that tell the model to work with specific tools and resources.</small> | 规划假期、汇总会议、起草邮件<br><small>Plan a vacationSummarize my meetingsDraft an email</small> | 用户<br><small>User</small> |

我们将利用一种假设情景来展示其中每个特征的作用，并显示它们如何能合作。

<details class="mcp-en"><summary>英文对照</summary><p>We will use a hypothetical scenario to demonstrate the role of each of these features, and show how they can work together.</p></details>

### 工具

工具让 AI 模型能够执行操作。每个工具都定义一项具体操作，并指定输入输出类型。模型根据上下文请求执行工具。

<details class="mcp-en"><summary>英文对照</summary><p>Tools enable AI models to perform actions. Each tool defines a specific operation with typed inputs and outputs. The model requests tool execution based on context.</p></details>

#### 工具如何工作

工具是LLM可以引用的自定义接口。 MCP 使用 JSON Schema 进行验证。 每个工具都进行一项单一的操作，其中有明确界定的投入和产出。 工具在执行前可能需要用户同意，有助于确保用户保持对一个模型所采取行动的控制。

<details class="mcp-en"><summary>英文对照</summary><p>Tools are schema-defined interfaces that LLMs can invoke. MCP uses JSON Schema for validation. Each tool performs a single operation with clearly defined inputs and outputs. Tools may require user consent prior to execution, helping to ensure users maintain control over actions taken by a model.</p></details>

协议业务：

<details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details>

| 方法<br><small>Method</small> | 用途<br><small>Purpose</small> | 回返情况<br><small>Returns</small> |
| --- | --- | --- |
| `tools/list` | 发现可用的工具<br><small>Discover available tools</small> | 工具定义图集<br><small>Array of tool definitions with schemas</small> |
| `tools/call` | 执行特定工具<br><small>Execute a specific tool</small> | 工具执行结果<br><small>Tool execution result</small> |

示例工具定义：

<details class="mcp-en"><summary>英文对照</summary><p>Example tool definition:</p></details>

*typescript*

<pre v-pre><code>{&#10;  name: "searchFlights",&#10;  description: "Search for available flights",&#10;  inputSchema: {&#10;    type: "object",&#10;    properties: {&#10;      origin: { type: "string", description: "Departure city" },&#10;      destination: { type: "string", description: "Arrival city" },&#10;      date: { type: "string", format: "date", description: "Travel date" }&#10;    },&#10;    required: ["origin", "destination", "date"]&#10;  }&#10;}</code></pre>

#### 示例：旅行订票

工具可以使AI应用程序代表用户执行动作。 在旅行规划情况下，AI应用程序可能使用几种工具帮助预订假期：

<details class="mcp-en"><summary>英文对照</summary><p>Tools enable AI applications to perform actions on behalf of users. In a travel planning scenario, the AI application might use several tools to help book a vacation:</p></details>

飞行搜索

<details class="mcp-en"><summary>英文对照</summary><p>Flight Search</p></details>

<pre v-pre><code>searchFlights(origin: "NYC", destination: "Barcelona", date: "2024-06-15")</code></pre>

查询多家航空公司，返回结构化飞行选项。

<details class="mcp-en"><summary>英文对照</summary><p>Queries multiple airlines and returns structured flight options.</p></details>

日历封隔

<details class="mcp-en"><summary>英文对照</summary><p>Calendar Blocking</p></details>

<pre v-pre><code>createCalendarEvent(title: "Barcelona Trip", startDate: "2024-06-15", endDate: "2024-06-22")</code></pre>

在用户日历中标出旅行日期。

<details class="mcp-en"><summary>英文对照</summary><p>Marks the travel dates in the user's calendar.</p></details>

电子邮件通知

<details class="mcp-en"><summary>英文对照</summary><p>Email notification</p></details>

<pre v-pre><code>sendEmail(to: "team@work.com", subject: "Out of Office", body: "...")</code></pre>

向同事发送自动外出信息。

<details class="mcp-en"><summary>英文对照</summary><p>Sends an automated out-of-office message to colleagues.</p></details>

#### 用户交互模式

工具是模型控制的，意为AI模型可以发现并自动引用。 然而， MCP 通过若干机制强调人类监督。

<details class="mcp-en"><summary>英文对照</summary><p>Tools are model-controlled, meaning AI models can discover and invoke them automatically. However, MCP emphasizes human oversight through several mechanisms.</p></details>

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

每个资源都有一个独特的URI(例如 `file:///path/to/document.md` )，并宣布其MIME类型，以便进行适当的内容处理。

<details class="mcp-en"><summary>英文对照</summary><p>Each resource has a unique URI (e.g., &#96;file:///path/to/document.md&#96;) and declares its MIME type for appropriate content handling.</p></details>

资源支持两种发现模式：

<details class="mcp-en"><summary>英文对照</summary><p>Resources support two discovery patterns:</p></details>

直接资源 -- -- 指向具体数据的固定铀RI。 示例： `calendar://events/2024` - 返回2024年日历可用性

<details class="mcp-en"><summary>英文对照</summary><p>- Direct Resources - fixed URIs that point to specific data. Example: &#96;calendar://events/2024&#96; - returns calendar availability for 2024</p></details>

- 资源模板 - 动态URI，有参数用于灵活查询。 示例

<details class="mcp-en"><summary>英文对照</summary><p>- Resource Templates - dynamic URIs with parameters for flexible queries. Example:</p></details>

`travel://activities/{city}/{category}` -按城市和类别分列的返回活动

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;travel://activities/&#123;city&#125;/&#123;category&#125;&#96; - returns activities by city and category</p></details>

- `travel://activities/barcelona/museums` - 归还巴塞罗那的所有博物馆

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;travel://activities/barcelona/museums&#96; - returns all museums in Barcelona</p></details>

资源模板包括标题，描述，以及预期的MIME类型等元数据，使其可以发现和自文件化。

<details class="mcp-en"><summary>英文对照</summary><p>Resource Templates include metadata such as title, description, and expected MIME type, making them discoverable and self-documenting.</p></details>

协议业务：

<details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details>

| 方法<br><small>Method</small> | 用途<br><small>Purpose</small> | 回返情况<br><small>Returns</small> |
| --- | --- | --- |
| `resources/list` | 列出可用的直接资源<br><small>List available direct resources</small> | 资源描述符阵列<br><small>Array of resource descriptors</small> |
| `resources/templates/list` | 发现资源模板<br><small>Discover resource templates</small> | 资源模板定义阵列<br><small>Array of resource template definitions</small> |
| `resources/read` | 获取资源内容<br><small>Retrieve resource contents</small> | 有元数据的资源数据<br><small>Resource data with metadata</small> |
| `resources/subscribe` | 监测资源变化<br><small>Monitor resource changes</small> | 订阅确认<br><small>Subscription confirmation</small> |

#### 示例：获取行程规划所需的上下文

继续以旅行规划为例，资源为AI应用程序提供获取相关信息的机会：

<details class="mcp-en"><summary>英文对照</summary><p>Continuing with the travel planning example, resources provide the AI application with access to relevant information:</p></details>

- 日历数据 ( `calendar://events/2024` ) - 检查用户可用性

<details class="mcp-en"><summary>英文对照</summary><p>- Calendar data (&#96;calendar://events/2024&#96;) - Checks user availability</p></details>

- 旅行证件( `file:///Documents/Travel/passport.pdf` ) - 查阅重要证件

<details class="mcp-en"><summary>英文对照</summary><p>- Travel documents (&#96;file:///Documents/Travel/passport.pdf&#96;) - Accesses important documents</p></details>

- 以往的行程( `trips://history/barcelona-2023` ) - 参考文献以往的旅行和偏好

<details class="mcp-en"><summary>英文对照</summary><p>- Previous itineraries (&#96;trips://history/barcelona-2023&#96;) - References past trips and preferences</p></details>

AI应用程序检索这些资源并决定如何处理这些资源，无论是使用嵌入式还是关键词搜索选择一个数据子集，还是直接将原始数据传递给模型。

<details class="mcp-en"><summary>英文对照</summary><p>The AI application retrieves these resources and decides how to process them, whether selecting a subset of data using embeddings or keyword search, or passing raw data directly to the model.</p></details>

在这种情况下，它向模型提供日历数据、天气信息和旅行偏好，使其能够检查可用性、查看天气模式并参考过去的旅行偏好。

<details class="mcp-en"><summary>英文对照</summary><p>In this case, it provides calendar data, weather information, and travel preferences to the model, enabling it to check availability, look up weather patterns, and reference past travel preferences.</p></details>

资源模板示例：

<details class="mcp-en"><summary>英文对照</summary><p>Resource Template Examples:</p></details>

*json*

<pre v-pre><code>{&#10;  "uriTemplate": "weather://forecast/{city}/{date}",&#10;  "name": "weather-forecast",&#10;  "title": "Weather Forecast",&#10;  "description": "Get weather forecast for any city and date",&#10;  "mimeType": "application/json"&#10;}&#10;&#10;{&#10;  "uriTemplate": "travel://flights/{origin}/{destination}",&#10;  "name": "flight-search",&#10;  "title": "Flight Search",&#10;  "description": "Search available flights between cities",&#10;  "mimeType": "application/json"&#10;}</code></pre>

这些模板可以进行灵活的查询。 对于天气数据，用户可以获取任何城市/日期组合的预报。 对于航班，他们可以搜索任何两个机场之间的航线。 当一个用户输入"NYC"作为 `origin` 机场，并开始输入"Bar"作为 `destination` 机场时，系统可以建议"Barcelona (BCN)"或"Bubades (BGI)".

<details class="mcp-en"><summary>英文对照</summary><p>These templates enable flexible queries. For weather data, users can access forecasts for any city/date combination. For flights, they can search routes between any two airports. When a user has input "NYC" as the &#96;origin&#96; airport and begins to input "Bar" as the &#96;destination&#96; airport, the system can suggest "Barcelona (BCN)" or "Barbados (BGI)".</p></details>

#### 参数补全

动态资源支持参数完成。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>Dynamic resources support parameter completion. For example:</p></details>

-打"Par"作为 `weather://forecast/{city}` 输入可能暗示"巴黎"或"公园城市"

<details class="mcp-en"><summary>英文对照</summary><p>- Typing "Par" as input for &#96;weather://forecast/&#123;city&#125;&#96; might suggest "Paris" or "Park City"</p></details>

-打"JFK"代表 `flights://search/{airport}` ，可能暗示"JFK——约翰·F. 肯尼迪国际协会

<details class="mcp-en"><summary>英文对照</summary><p>- Typing "JFK" for &#96;flights://search/&#123;airport&#125;&#96; might suggest "JFK - John F. Kennedy International"</p></details>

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
| `prompts/list` | 发现可用的提示<br><small>Discover available prompts</small> | 快速描述的阵列<br><small>Array of prompt descriptors</small> |
| `prompts/get` | 获取快捷细节<br><small>Retrieve prompt details</small> | 带有参数的完全快速定义<br><small>Full prompt definition with arguments</small> |

#### 示例：精简工作流程

提示为共同任务提供结构化模板。 在旅行规划方面：

<details class="mcp-en"><summary>英文对照</summary><p>Prompts provide structured templates for common tasks. In the travel planning context:</p></details>

"计划休假"的提示：

<details class="mcp-en"><summary>英文对照</summary><p>"Plan a vacation" prompt:</p></details>

*json*

<pre v-pre><code>{&#10;  "name": "plan-vacation",&#10;  "title": "Plan a vacation",&#10;  "description": "Guide through vacation planning process",&#10;  "arguments": [&#10;    { "name": "destination", "type": "string", "required": true },&#10;    { "name": "duration", "type": "number", "description": "days" },&#10;    { "name": "budget", "type": "number", "required": false },&#10;    { "name": "interests", "type": "array", "items": { "type": "string" } }&#10;  ]&#10;}</code></pre>

快速系统不是无结构的自然语言输入，而是使：

<details class="mcp-en"><summary>英文对照</summary><p>Rather than unstructured natural language input, the prompt system enables:</p></details>

1. 选择“ 计划休假” 模板

<details class="mcp-en"><summary>英文对照</summary><p>1. Selection of the "Plan a vacation" template</p></details>

2. 结构化输入：巴塞罗那，7天，3000美元 \["胡子","建筑","食物"\]

<details class="mcp-en"><summary>英文对照</summary><p>2. Structured input: Barcelona, 7 days, $3000, ["beaches", "architecture", "food"]</p></details>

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

*json*

<pre v-pre><code>{&#10;  "prompt": "plan-vacation",&#10;  "arguments": {&#10;    "destination": "Barcelona",&#10;    "departure_date": "2024-06-15",&#10;    "return_date": "2024-06-22",&#10;    "budget": 3000,&#10;    "travelers": 2&#10;  }&#10;}</code></pre>

2. 用户选择资源包含：

<details class="mcp-en"><summary>英文对照</summary><p>2. User selects resources to include:</p></details>

- `calendar://my-calendar/June-2024` (来自日历服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;calendar://my-calendar/June-2024&#96; (from Calendar Server)</p></details>

- `travel://preferences/europe` (从旅行服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;travel://preferences/europe&#96; (from Travel Server)</p></details>

- `travel://past-trips/Spain-2023` (从旅行服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;travel://past-trips/Spain-2023&#96; (from Travel Server)</p></details>

3. AI 使用工具处理请求：

<details class="mcp-en"><summary>英文对照</summary><p>3. AI processes the request using tools:</p></details>

大赦国际首先阅读了所有选定资源，以收集背景情况----从日历中找出可用的日期，从旅行偏好中学习首选航空公司和酒店类型，并从以往的旅行中发现以前享有的地点。

<details class="mcp-en"><summary>英文对照</summary><p>The AI first reads all selected resources to gather context - identifying available dates from the calendar, learning preferred airlines and hotel types from travel preferences, and discovering previously enjoyed locations from past trips.</p></details>

AI使用此语境，然后执行AI应用程序提供的提示。 以我们为例，AI应用程序将连接的 MCP 天气服务器中的气象工具暴露到模型中。 由于天气会影响旅行计划，AI在解释提示时选择拨打 `checkWeather()` .

<details class="mcp-en"><summary>英文对照</summary><p>Using this context, the AI then executes the prompt provided by the AI application. In our example, the AI application exposes the weather tools from the connected MCP weather server to the model. Because weather can affect travel plans, the AI chooses to call &#96;checkWeather()&#96; when interpreting the prompt.</p></details>

因此，AI执行了一系列工具：

<details class="mcp-en"><summary>英文对照</summary><p>As a result the AI executes a series of tools:</p></details>

- `searchFlights()` - 查询纽约市飞往巴塞罗那的航班的航空公司

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;searchFlights()&#96; - Queries airlines for NYC to Barcelona flights</p></details>

- `checkWeather()` - 获取旅行日期的气候预测

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;checkWeather()&#96; - Retrieves climate forecasts for travel dates</p></details>

AI随后利用这些信息创建预订和以下步骤，必要时请求用户批准：用户使用该信息，以获取用户使用该信息。

<details class="mcp-en"><summary>英文对照</summary><p>The AI then uses this information to create the booking and following steps, requesting approval from the user where necessary:</p></details>

`bookHotel()` -在规定的预算范围内找到酒店

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;bookHotel()&#96; - Finds hotels within the specified budget</p></details>

- `createCalendarEvent()` - 将行程添加到用户日历中

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;createCalendarEvent()&#96; - Adds the trip to the user's calendar</p></details>

`sendEmail()` - 发送带有行程细节的确认

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;sendEmail()&#96; - Sends confirmation with trip details</p></details>

结果：通过多个 MCP 服务器，用户根据自己的行程，研究并预订了巴塞罗那之旅。 “计划休假”促使AI将资源(日历的可用性和旅行历史)与工具(搜索航班、预订旅馆、更新日历)结合起来，跨越不同的服务器——收集背景和执行预订。 一项可能需要几个小时的任务在几分钟内用 MCP 完成。

<details class="mcp-en"><summary>英文对照</summary><p>The result: Through multiple MCP servers, the user researched and booked a Barcelona trip tailored to their schedule. The "Plan a Vacation" prompt guided the AI to combine Resources (calendar availability and travel history) with Tools (searching flights, booking hotels, updating calendars) across different servers—gathering context and executing the booking. A task that could have taken hours was completed in minutes using MCP.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
