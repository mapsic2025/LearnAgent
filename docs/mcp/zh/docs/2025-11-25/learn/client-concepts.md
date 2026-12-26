---
title: "理解 MCP 客户端"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 理解 MCP 客户端

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-11-25/learn/client-concepts.mdx)

> Understanding MCP clients
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

宿主应用创建 MCP 客户端，用于和特定的 MCP 服务器通信。Claude.ai、IDE 等宿主应用负责整体用户体验，并协调多个客户端。每个客户端负责与一台服务器直接通信。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients are instantiated by host applications to communicate with particular MCP servers. The host application, like Claude.ai or an IDE, manages the overall user experience and coordinates multiple clients. Each client handles one direct communication with one server.</p></details>

要分清两个角色。用户直接操作宿主应用，客户端则是负责连接服务器的协议组件。

<details class="mcp-en"><summary>英文对照</summary><p>Understanding the distinction is important: the _host_ is the application users interact with, while _clients_ are the protocol-level components that enable server connections.</p></details>

## 客户端的核心能力

除了利用服务器提供的上下文外，客户端还可以为服务器提供几种功能。 这些客户端特性允许服务器作者建立更丰富的交互。

<details class="mcp-en"><summary>英文对照</summary><p>In addition to making use of context provided by servers, clients may provide several features to servers. These client features allow server authors to build richer interactions.</p></details>

| 功能<br><small>Feature</small> | 解释<br><small>Explanation</small> | 示例<br><small>Example</small> |
| --- | --- | --- |
| 征询用户输入<br><small>Elicitation</small> | 以利引论使服务器能够在互动过程中请求用户提供具体信息，为服务器收集需求信息提供结构化方式。<br><small>Elicitation enables servers to request specific information from users during interactions, providing a structured way for servers to gather information on demand.</small> | 服务器预订旅行可要求用户在飞机座位，房间类型或其联系号码上选择，以最终确定预订。<br><small>A server booking travel may ask for the user&#x27;s preferences on airplane seats, room type or their contact number to finalise a booking.</small> |
| 根目录<br><small>Roots</small> | 根使客户端可以指定目录服务器应关注哪些，通过协调机制来传达预期范围。<br><small>Roots allow clients to specify which directories servers should focus on, communicating intended scope through a coordination mechanism.</small> | 用于预订旅行的服务器可以被赋予访问特定目录的权限，从中可以读取用户的日历。<br><small>A server for booking travel may be given access to a specific directory, from which it can read a user&#x27;s calendar.</small> |
| 采样<br><small>Sampling</small> | 抽样可以让服务器通过客户端请求LLM完成，从而能够实现代理工作流程。 这种方法使客户端完全控制用户权限和安全措施。<br><small>Sampling allows servers to request LLM completions through the client, enabling an agentic workflow. This approach puts the client in complete control of user permissions and security measures.</small> | 预订旅行的服务器可能会将飞行列表发送到LLM，并要求LLM为用户选择最佳飞行。<br><small>A server for booking travel may send a list of flights to an LLM and request that the LLM pick the best flight for the user.</small> |

### 征询用户输入

以利引力使服务器能够在互动过程中向用户请求特定信息，创建更动态和反应更灵敏的工作流程。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation enables servers to request specific information from users during interactions, creating more dynamic and responsive workflows.</p></details>

#### 概览

征询机制让服务器可以按需、有结构地收集必要信息。它可以在运行中暂停并请求特定输入，避免要求用户一开始就提供全部信息，或一遇到缺失数据便失败。这样，服务器就能根据用户需要调整流程。

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation provides a structured way for servers to gather necessary information on demand. Instead of requiring all information up front or failing when data is missing, servers can pause their operations to request specific inputs from users. This creates more flexible interactions where servers adapt to user needs rather than following rigid patterns.</p></details>

征询流程

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation flow:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Server,Client: Server initiates elicitation&#10;    Server-&gt;&gt;Client: elicitation/create&#10;&#10;    Note over Client,User: Human interaction&#10;    Client-&gt;&gt;User: Present elicitation UI&#10;    User--&gt;&gt;Client: Provide requested information&#10;&#10;    Note over Server,Client: Complete request&#10;    Client--&gt;&gt;Server: Return user response&#10;&#10;    Note over Server: Continue processing with new information</code></pre>

流动使得能够动态地收集信息。 服务器在需要时可以请求特定数据，用户通过适当的UI提供信息，服务器继续用新获得的上下文处理。

<details class="mcp-en"><summary>英文对照</summary><p>The flow enables dynamic information gathering. Servers can request specific data when needed, users provide information through appropriate UI, and servers continue processing with the newly acquired context.</p></details>

以电子化为元素的例子：

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation components example:</p></details>

*typescript*

<pre v-pre><code>{&#10;  method: "elicitation/create",&#10;  params: {&#10;    message: "Please confirm your Barcelona vacation booking details:",&#10;    requestedSchema: {&#10;      type: "object",&#10;      properties: {&#10;        confirmBooking: {&#10;          type: "boolean",&#10;          description: "Confirm the booking (Flights + Hotel = $3,000)"&#10;        },&#10;        seatPreference: {&#10;          type: "string",&#10;          enum: ["window", "aisle", "no preference"],&#10;          description: "Preferred seat type for flights"&#10;        },&#10;        roomType: {&#10;          type: "string",&#10;          enum: ["sea view", "city view", "garden view"],&#10;          description: "Preferred room type at hotel"&#10;        },&#10;        travelInsurance: {&#10;          type: "boolean",&#10;          default: false,&#10;          description: "Add travel insurance ($150)"&#10;        }&#10;      },&#10;      required: ["confirmBooking"]&#10;    }&#10;  }&#10;}</code></pre>

#### 示例：确认度假预订

旅行预订服务器通过最后预订确认程序显示引领力。 当一个用户选择了他们理想的度假包到巴塞罗那时，服务器需要收集最后批准和任何缺失的细节后才能进行。

<details class="mcp-en"><summary>英文对照</summary><p>A travel booking server demonstrates elicitation's power through the final booking confirmation process. When a user has selected their ideal vacation package to Barcelona, the server needs to gather final approval and any missing details before proceeding.</p></details>

服务器通过一项结构化的请求获得预订确认，其中包括旅行摘要(6月15日至22日的巴塞罗那航班、海滨旅馆，共计3 000美元)和任何额外偏好——如座位选择、房间类型或旅行保险选择等——的场地。

<details class="mcp-en"><summary>英文对照</summary><p>The server elicits booking confirmation with a structured request that includes the trip summary (Barcelona flights June 15-22, beachfront hotel, total $3,000) and fields for any additional preferences—such as seat selection, room type, or travel insurance options.</p></details>

随着预订的进行，服务器会获取完成预订所需的联系信息。 它可能要求旅行者提供预订航班、旅馆特别申请或紧急联系信息。

<details class="mcp-en"><summary>英文对照</summary><p>As the booking progresses, the server elicits contact information needed to complete the reservation. It might ask for traveler details for flight bookings, special requests for the hotel, or emergency contact information.</p></details>

#### 用户交互模式

以利诱导方式进行互动的目的是要明确、符合具体情况和尊重用户的自主性：

<details class="mcp-en"><summary>英文对照</summary><p>Elicitation interactions are designed to be clear, contextual, and respectful of user autonomy:</p></details>

请求演示文稿：客户端显示的引出请求，其内容清晰地说明了服务器询问的哪个，为何需要信息，以及将如何使用信息。 请求消息在计划提供结构和验证的同时解释目的。

<details class="mcp-en"><summary>英文对照</summary><p>Request presentation: Clients display elicitation requests with clear context about which server is asking, why the information is needed, and how it will be used. The request message explains the purpose while the schema provides structure and validation.</p></details>

回应选项：用户可以通过适当的UI控制(文本字段，滴滴，复选框)提供所请求的信息，拒绝提供信息提供可选解释，或取消整个操作。 客户在返回服务器之前，根据所提供的计划验证答复。

<details class="mcp-en"><summary>英文对照</summary><p>Response options: Users can provide the requested information through appropriate UI controls (text fields, dropdowns, checkboxes), decline to provide information with optional explanation, or cancel the entire operation. Clients validate responses against the provided schema before returning them to servers.</p></details>

隐私考虑：Eligaration从来不会请求密码或API密钥。 客户端对可疑请求发出警告，让用户在发送前审查数据。

<details class="mcp-en"><summary>英文对照</summary><p>Privacy considerations: Elicitation never requests passwords or API keys. Clients warn about suspicious requests and let users review data before sending.</p></details>

### 根目录

根定义服务器操作的文件系统边界，允许客户端指定目录服务器应关注的哪个。

<details class="mcp-en"><summary>英文对照</summary><p>Roots define filesystem boundaries for server operations, allowing clients to specify which directories servers should focus on.</p></details>

#### 概览

Roots是客户端向服务器传递文件系统访问边界的一种机制。 它们由文件URI组成，它们指示服务器可以运行的目录，帮助服务器理解可用文件和文件夹的范围。 虽然根基可以传递预定边界，但它们并不执行安全限制。 实际安全必须在操作系统一级通过文件授权和(或)沙箱执行。

<details class="mcp-en"><summary>英文对照</summary><p>Roots are a mechanism for clients to communicate filesystem access boundaries to servers. They consist of file URIs that indicate directories where servers can operate, helping servers understand the scope of available files and folders. While roots communicate intended boundaries, they do not enforce security restrictions. Actual security must be enforced at the operating system level, via file permissions and/or sandboxing.</p></details>

根结构：

<details class="mcp-en"><summary>英文对照</summary><p>Root structure:</p></details>

*json*

<pre v-pre><code>{&#10;  "uri": "file:///Users/agent/travel-planning",&#10;  "name": "Travel Planning Workspace"&#10;}</code></pre>

Root是完全的文件系统路径，并且总是使用 `file://` URI方案。 它们帮助服务器理解项目边界，工作空间组织，以及可访问目录。 根列表可以随着用户与不同的项目或文件夹合作而动态更新，服务器通过 `roots/list_changed` 边界变化时接收通知。

<details class="mcp-en"><summary>英文对照</summary><p>Roots are exclusively filesystem paths and always use the &#96;file://&#96; URI scheme. They help servers understand project boundaries, workspace organization, and accessible directories. The roots list can be updated dynamically as users work with different projects or folders, with servers receiving notifications through &#96;roots/list_changed&#96; when boundaries change.</p></details>

#### 实例：旅行规划工作空间

一个旅行社与多个客户旅行合作，从根部受益，组织文件系统访问。 考虑为旅行规划的各个方面提供一个工作空间，并有不同的目录。

<details class="mcp-en"><summary>英文对照</summary><p>A travel agent working with multiple client trips benefits from roots to organize filesystem access. Consider a workspace with different directories for various aspects of travel planning.</p></details>

客户端向旅行规划服务器提供文件系统根：

<details class="mcp-en"><summary>英文对照</summary><p>The client provides filesystem roots to the travel planning server:</p></details>

`file:///Users/agent/travel-planning` -主工作空间包含所有旅行文件

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;file:///Users/agent/travel-planning&#96; - Main workspace containing all travel files</p></details>

`file:///Users/agent/travel-templates` -可重复使用的行程模板和资源

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;file:///Users/agent/travel-templates&#96; - Reusable itinerary templates and resources</p></details>

- `file:///Users/agent/client-documents` - 客户护照和旅行证件

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;file:///Users/agent/client-documents&#96; - Client passports and travel documents</p></details>

当代理创建巴塞罗那行程时，行为良好的服务器尊重这些界限——访问模板，保存新的行程，并在指定的根部内引用客户端文件。 服务器一般通过使用根目录的相对路径或者使用尊重根边界的文件搜索工具，访问根内部的文件。

<details class="mcp-en"><summary>英文对照</summary><p>When the agent creates a Barcelona itinerary, well-behaved servers respect these boundaries—accessing templates, saving the new itinerary, and referencing client documents within the specified roots. Servers typically access files within roots by using relative paths from the root directories or by utilizing file search tools that respect the root boundaries.</p></details>

如果代理打开像 `file:///Users/agent/archive/2023-trips` 这样的归档文件夹，客户端通过 `roots/list_changed` 更新根列表。

<details class="mcp-en"><summary>英文对照</summary><p>If the agent opens an archive folder like &#96;file:///Users/agent/archive/2023-trips&#96;, the client updates the roots list via &#96;roots/list_changed&#96;.</p></details>

要完整执行尊重根的服务器，请参见官方服务器寄存器中的文件系统服务器。

[filesystem server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)

<details class="mcp-en"><summary>英文对照</summary><p>For a complete implementation of a server that respects roots, see the filesystem server in the official servers repository.</p></details>

#### 设计哲学

根作为客户端和服务器之间的协调机制，而不是安全边界。 规范要求服务器" 应该 尊重根边界"，而不是要求它们" 必须 执行"，因为服务器运行代码，客户端无法控制。

<details class="mcp-en"><summary>英文对照</summary><p>Roots serve as a coordination mechanism between clients and servers, not a security boundary. The specification requires that servers "SHOULD respect root boundaries," and not that they "MUST enforce" them, because servers run code the client cannot control.</p></details>

根在服务器被信任或审查时最有效，用户理解其咨询性质，目标是防止事故发生而不是阻止恶意行为。 它们擅长于上下文范围界定(将服务器集中到何处)、事故预防(帮助行为良好的服务器保持界限)和工作流程组织(如自动管理项目界限)。

<details class="mcp-en"><summary>英文对照</summary><p>Roots work best when servers are trusted or vetted, users understand their advisory nature, and the goal is preventing accidents rather than stopping malicious behavior. They excel at context scoping (telling servers where to focus), accident prevention (helping well-behaved servers stay in bounds), and workflow organization (such as managing project boundaries automatically).</p></details>

#### 用户交互模式

根通常由基于用户动作的宿主应用自动管理，尽管一些应用程序可能暴露手动根管理：

<details class="mcp-en"><summary>英文对照</summary><p>Roots are typically managed automatically by host applications based on user actions, though some applications may expose manual root management:</p></details>

自动根检测：当用户打开文件夹时，客户端会自动将其暴露为根。 开放旅行工作空间，使客户端能够将目录暴露为根，帮助服务器了解当前工作的范围。

<details class="mcp-en"><summary>英文对照</summary><p>Automatic root detection: When users open folders, clients automatically expose them as roots. Opening a travel workspace allows the client to expose that directory as a root, helping servers understand which itineraries and documents are in scope for the current work.</p></details>

手动根配置：高级用户可以通过配置指定根。 例如，在不包含有财务记录的目录的同时，为可重复使用的资源添加 `/travel-templates` .

<details class="mcp-en"><summary>英文对照</summary><p>Manual root configuration: Advanced users can specify roots through configuration. For example, adding &#96;/travel-templates&#96; for reusable resources while excluding directories with financial records.</p></details>

### 采样

抽样可以让服务器通过客户端请求语言模型的完成，在维持安全和用户控制的同时，可以实现代理行为。

<details class="mcp-en"><summary>英文对照</summary><p>Sampling allows servers to request language model completions through the client, enabling agentic behaviors while maintaining security and user control.</p></details>

#### 概览

抽样可以使服务器执行AI依赖的任务，而无需直接与AI模型融合或付费。 相反，服务器可以要求客户端(已经拥有AI模型访问)代为处理这些任务。 这种方法使客户端完全控制用户权限和安全措施。 由于采样请求是在其他操作——如分析数据的工具——的背景下提出的，并作为单独的模型调用处理，因此它们在不同的背景之间保持了明确的界限，从而可以更有效地利用上下文窗口。

<details class="mcp-en"><summary>英文对照</summary><p>Sampling enables servers to perform AI-dependent tasks without directly integrating with or paying for AI models. Instead, servers can request that the client—which already has AI model access—handle these tasks on their behalf. This approach puts the client in complete control of user permissions and security measures. Because sampling requests occur within the context of other operations—like a tool analyzing data—and are processed as separate model calls, they maintain clear boundaries between different contexts, allowing for more efficient use of the context window.</p></details>

采样流量：

<details class="mcp-en"><summary>英文对照</summary><p>Sampling flow:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant LLM&#10;    participant User&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Server,Client: Server initiates sampling&#10;    Server-&gt;&gt;Client: sampling/createMessage&#10;&#10;    Note over Client,User: Human-in-the-loop review&#10;    Client-&gt;&gt;User: Present request for approval&#10;    User--&gt;&gt;Client: Review and approve/modify&#10;&#10;    Note over Client,LLM: Model interaction&#10;    Client-&gt;&gt;LLM: Forward approved request&#10;    LLM--&gt;&gt;Client: Return generation&#10;&#10;    Note over Client,User: Response review&#10;    Client-&gt;&gt;User: Present response for approval&#10;    User--&gt;&gt;Client: Review and approve/modify&#10;&#10;    Note over Server,Client: Complete request&#10;    Client--&gt;&gt;Server: Return approved response</code></pre>

流动通过多个人员进出检查站确保安全。 用户在返回服务器之前审查并可以同时修改初始请求和生成的响应。

<details class="mcp-en"><summary>英文对照</summary><p>The flow ensures security through multiple human-in-the-loop checkpoints. Users review and can modify both the initial request and the generated response before it returns to the server.</p></details>

请请求参数示例：

<details class="mcp-en"><summary>英文对照</summary><p>Request parameters example:</p></details>

*typescript*

<pre v-pre><code>{&#10;  messages: [&#10;    {&#10;      role: "user",&#10;      content: "Analyze these flight options and recommend the best choice:\n" +&#10;               "[47 flights with prices, times, airlines, and layovers]\n" +&#10;               "User preferences: morning departure, max 1 layover"&#10;    }&#10;  ],&#10;  modelPreferences: {&#10;    hints: [{&#10;      name: "claude-sonnet-4-20250514"  // Suggested model&#10;    }],&#10;    costPriority: 0.3,      // Less concerned about API cost&#10;    speedPriority: 0.2,     // Can wait for thorough analysis&#10;    intelligencePriority: 0.9  // Need complex trade-off evaluation&#10;  },&#10;  systemPrompt: "You are a travel expert helping users find the best flights based on their preferences",&#10;  maxTokens: 1500&#10;}</code></pre>

#### 示例：飞行分析工具

考虑一个旅行预订服务器，其工具名为 `findBestFlight` ，使用抽样分析可用的航班，并建议最佳选择。 当一个用户问"给我订下月去巴塞罗那的最佳航班"时，工具需要AI的帮助来评价复杂的权衡。

<details class="mcp-en"><summary>英文对照</summary><p>Consider a travel booking server with a tool called &#96;findBestFlight&#96; that uses sampling to analyze available flights and recommend the optimal choice. When a user asks "Book me the best flight to Barcelona next month," the tool needs AI assistance to evaluate complex trade-offs.</p></details>

工具查询航空公司API，并收集47个飞行选项。 并推荐最佳选择：\[47次航班价格、时间、航空公司和空闲用户偏好：早起、最多1次空闲。

<details class="mcp-en"><summary>英文对照</summary><p>The tool queries airline APIs and gathers 47 flight options. It then requests AI assistance to analyze these options: "Analyze these flight options and recommend the best choice: [47 flights with prices, times, airlines, and layovers] User preferences: morning departure, max 1 layover."</p></details>

客户提出抽样请求，允许AI评价权衡，比如更便宜的红眼航班与方便的早起航班。 该工具利用这一分析提出前三项建议。

<details class="mcp-en"><summary>英文对照</summary><p>The client initiates the sampling request, allowing the AI to evaluate trade-offs—like cheaper red-eye flights versus convenient morning departures. The tool uses this analysis to present the top three recommendations.</p></details>

#### 用户交互模式

虽然不是要求，但采样是为了允许人进行“跳跃”控制。 用户可以通过下列几个机制保持监督：

<details class="mcp-en"><summary>英文对照</summary><p>While not a requirement, sampling is designed to allow human-in-the-loop control. Users can maintain oversight through several mechanisms:</p></details>

核准控制：采样请求可能需要明确的用户同意。 客户端可以显示服务器想要分析什么以及原因。 用户可以批准，拒绝或修改请求。

<details class="mcp-en"><summary>英文对照</summary><p>Approval controls: Sampling requests may require explicit user consent. Clients can show what the server wants to analyze and why. Users can approve, deny, or modify requests.</p></details>

透明功能：客户端可以显示准确的即时，模型选择，和符号限制，允许用户在返回服务器前审查AI回复。

<details class="mcp-en"><summary>英文对照</summary><p>Transparency features: Clients can display the exact prompt, model selection, and token limits, allowing users to review AI responses before they return to the server.</p></details>

配置选项：用户可以设置模式首选项，配置可信任操作的自动核准，或要求所有事物都得到批准。 客户端可能提供编辑敏感信息的选项。

<details class="mcp-en"><summary>英文对照</summary><p>Configuration options: Users can set model preferences, configure auto-approval for trusted operations, or require approval for everything. Clients may provide options to redact sensitive information.</p></details>

安全考虑：客户和服务器在采样时都必须妥善处理敏感数据。 客户端应当执行速率限制和验证所有消息内容。 人机在运行设计确保服务器启动的AI交互，未经用户明确同意，不得损害安全或访问敏感数据。

<details class="mcp-en"><summary>英文对照</summary><p>Security considerations: Both clients and servers must handle sensitive data appropriately during sampling. Clients should implement rate limiting and validate all message content. The human-in-the-loop design ensures that server-initiated AI interactions cannot compromise security or access sensitive data without explicit user consent.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
