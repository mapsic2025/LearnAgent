import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"理解 MCP 服务器","description":"","frontmatter":{"title":"理解 MCP 服务器","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/docs/2026-07-28/learn/server-concepts.md","filePath":"mcp/zh/docs/2026-07-28/learn/server-concepts.md"}'),r={name:"mcp/zh/docs/2026-07-28/learn/server-concepts.md"};function l(u,e,n,i,c,m){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="理解-mcp-服务器" tabindex="-1">理解 MCP 服务器 <a class="header-anchor" href="#理解-mcp-服务器" aria-label="Permalink to &quot;理解 MCP 服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/learn/server-concepts.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Understanding MCP servers</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>MCP 服务器通过标准协议接口向 AI 应用提供特定功能。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers are programs that expose specific capabilities to AI applications through standardized protocol interfaces.</p></details><p>常见例子包括用于读取文档的文件系统服务器、用于查询数据的数据库服务器、管理代码的 GitHub 服务器、支持团队沟通的 Slack 服务器和安排日程的日历服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Common examples include file system servers for document access, database servers for data queries, GitHub servers for code management, Slack servers for team communication, and calendar servers for scheduling.</p></details><h2 id="服务端的核心能力" tabindex="-1">服务端的核心能力 <a class="header-anchor" href="#服务端的核心能力" aria-label="Permalink to &quot;服务端的核心能力&quot;">​</a></h2><p>服务器通过三种基本构件提供功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers provide functionality through three building blocks:</p></details><table tabindex="0"><thead><tr><th>能力<br><small>Feature</small></th><th>说明<br><small>Explanation</small></th><th>示例<br><small>Examples</small></th><th>由谁控制<br><small>Who controls it</small></th></tr></thead><tbody><tr><td>工具<br><small>Tools</small></td><td>模型根据用户要求调用的函数，由服务器执行。可以写入数据库、调用外部 API、修改文件或触发其他逻辑。<br><small>Functions that the model calls, based on the user&#39;s request, and the server runs. Tools can write to databases, call external APIs, modify files, or trigger other logic.</small></td><td>搜索航班、发消息、创建日历事件<br><small>Search flightsSend messagesCreate calendar events</small></td><td>模型<br><small>Model</small></td></tr><tr><td>资源<br><small>Resources</small></td><td>以只读方式提供上下文的被动数据源，例如文件内容、数据库结构或 API 文档。<br><small>Passive data sources that provide read-only access to information for context, such as file contents, database schemas, or API documentation.</small></td><td>获取文档、访问知识库、读取日历<br><small>Retrieve documentsAccess knowledge basesRead calendars</small></td><td>应用<br><small>Application</small></td></tr><tr><td>提示模板<br><small>Prompts</small></td><td>预先写好的指令模板，引导模型配合指定的工具与资源工作。<br><small>Pre-built instruction templates that tell the model to work with specific tools and resources.</small></td><td>规划假期、汇总会议、起草邮件<br><small>Plan a vacationSummarize my meetingsDraft an email</small></td><td>用户<br><small>User</small></td></tr></tbody></table><p>下文用一个假想场景说明各项能力的作用以及如何组合使用。包含 <code>jsonrpc</code> 字段的示例是完整消息，其余为摘录。</p><details class="mcp-en"><summary>英文对照</summary><p>We will use a hypothetical scenario to demonstrate the role of each of these features, and show how they can work together. Examples with a \`jsonrpc\` field are complete messages, and the rest are excerpts.</p></details><p>每个请求的 <code>_meta</code> 都携带协议版本和客户端能力，每个结果都包含 <code>resultType</code>。</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/learn/architecture.html">MCP 架构概览</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>Every request carries the protocol version and client capabilities in \`_meta\`, and every result has a \`resultType\`.</p></details><h3 id="工具" tabindex="-1">工具 <a class="header-anchor" href="#工具" aria-label="Permalink to &quot;工具&quot;">​</a></h3><p>工具让 AI 模型能够执行操作。每个工具都定义一项具体操作，并指定输入输出类型。模型根据上下文请求执行工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools enable AI models to perform actions. Each tool defines a specific operation with typed inputs and outputs. The model requests tool execution based on context.</p></details><h4 id="工具如何工作" tabindex="-1">工具如何工作 <a class="header-anchor" href="#工具如何工作" aria-label="Permalink to &quot;工具如何工作&quot;">​</a></h4><p>工具是通过 Schema 定义的可调用接口。MCP 使用 JSON Schema 进行校验。每个工具执行一项输入输出明确的操作。工具可以要求用户在执行前同意，让用户保有对模型操作的控制权。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools are schema-defined interfaces that models can call. MCP uses JSON Schema for validation. Each tool performs a single operation with clearly defined inputs and outputs. Tools may require user consent prior to execution, helping to ensure users maintain control over actions taken by a model.</p></details><p>协议业务：</p><details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details><table tabindex="0"><thead><tr><th>方法<br><small>Method</small></th><th>用途<br><small>Purpose</small></th><th>回返情况<br><small>Returns</small></th></tr></thead><tbody><tr><td><code>tools/list</code></td><td>发现可用的工具<br><small>Discover available tools</small></td><td>工具定义图集<br><small>Array of tool definitions with schemas</small></td></tr><tr><td><code>tools/call</code></td><td>执行特定工具<br><small>Execute a specific tool</small></td><td>工具执行结果<br><small>Tool execution result</small></td></tr></tbody></table><p>示例工具定义，由 <code>tools/list</code> 返回：</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool definition, as returned by \`tools/list\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;searchFlights&quot;,
  &quot;title&quot;: &quot;Search Flights&quot;,
  &quot;description&quot;: &quot;Search for available flights&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;origin&quot;: { &quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;Departure city&quot; },
      &quot;destination&quot;: { &quot;type&quot;: &quot;string&quot;, &quot;description&quot;: &quot;Arrival city&quot; },
      &quot;date&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;format&quot;: &quot;date&quot;,
        &quot;description&quot;: &quot;Travel date&quot;
      }
    },
    &quot;required&quot;: [&quot;origin&quot;, &quot;destination&quot;, &quot;date&quot;]
  },
  &quot;outputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;flights&quot;: {
        &quot;type&quot;: &quot;array&quot;,
        &quot;items&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;flightNumber&quot;: { &quot;type&quot;: &quot;string&quot; },
            &quot;priceUsd&quot;: { &quot;type&quot;: &quot;number&quot; }
          },
          &quot;required&quot;: [&quot;flightNumber&quot;, &quot;priceUsd&quot;]
        }
      }
    },
    &quot;required&quot;: [&quot;flights&quot;]
  }
}</code></pre><h4 id="示例-旅行订票" tabindex="-1">示例：旅行订票 <a class="header-anchor" href="#示例-旅行订票" aria-label="Permalink to &quot;示例：旅行订票&quot;">​</a></h4><p>工具可以使AI应用程序代表用户执行动作。 在旅行规划情况下，AI应用程序可能使用几种工具帮助预订假期：</p><details class="mcp-en"><summary>英文对照</summary><p>Tools enable AI applications to perform actions on behalf of users. In a travel planning scenario, the AI application might use several tools to help book a vacation:</p></details><p>飞行搜索</p><details class="mcp-en"><summary>英文对照</summary><p>Flight Search</p></details><p>查询多家航空公司，返回结构化飞行选项。 <code>tools/call</code> 请求中的论点符合工具的 <code>inputSchema</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Queries multiple airlines and returns structured flight options. The arguments in the \`tools/call\` request conform to the tool&#39;s \`inputSchema\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;searchFlights&quot;,
    &quot;arguments&quot;: {
      &quot;origin&quot;: &quot;New York&quot;,
      &quot;destination&quot;: &quot;Barcelona&quot;,
      &quot;date&quot;: &quot;2027-06-15&quot;
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;example-client&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: { &quot;elicitation&quot;: {} }
    }
  }
}</code></pre><p>结果 <code>structuredContent</code> 符合工具的 <code>outputSchema</code> . 对于向后兼容性，结果还包括串行的JSON作为文本：</p><details class="mcp-en"><summary>英文对照</summary><p>The result&#39;s \`structuredContent\` conforms to the tool&#39;s \`outputSchema\`. For backwards compatibility, the result also includes the serialized JSON as text:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;{\\&quot;flights\\&quot;:[{\\&quot;flightNumber\\&quot;:\\&quot;EX101\\&quot;,\\&quot;priceUsd\\&quot;:640}]}&quot;
      }
    ],
    &quot;structuredContent&quot;: {
      &quot;flights&quot;: [{ &quot;flightNumber&quot;: &quot;EX101&quot;, &quot;priceUsd&quot;: 640 }]
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;travel-server&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    }
  }
}</code></pre><p>其他工具也称其为同一种方式，与自己的 <code>name</code> 和 <code>arguments</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The other tools are called the same way, with their own \`name\` and \`arguments\`.</p></details><p>日历封隔</p><details class="mcp-en"><summary>英文对照</summary><p>Calendar Blocking</p></details><p>在用户日历中标出旅行日期。</p><details class="mcp-en"><summary>英文对照</summary><p>Marks the travel dates in the user&#39;s calendar.</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;createCalendarEvent&quot;,
  &quot;arguments&quot;: {
    &quot;title&quot;: &quot;Barcelona Trip&quot;,
    &quot;startDate&quot;: &quot;2027-06-15&quot;,
    &quot;endDate&quot;: &quot;2027-06-22&quot;
  }
}</code></pre><p>电子邮件通知</p><details class="mcp-en"><summary>英文对照</summary><p>Email notification</p></details><p>向同事发送自动外出信息。</p><details class="mcp-en"><summary>英文对照</summary><p>Sends an automated out-of-office message to colleagues.</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;sendEmail&quot;,
  &quot;arguments&quot;: {
    &quot;to&quot;: &quot;team@example.com&quot;,
    &quot;subject&quot;: &quot;Out of Office&quot;,
    &quot;body&quot;: &quot;I am out of the office from June 15 to June 22.&quot;
  }
}</code></pre><h4 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h4><p>工具是模型控制的：模型决定何时调用。 AI应用程序将调用发送到服务器。 然而， MCP 通过若干机制强调人类监督。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools are model-controlled: the model decides when to call them. The AI application sends the calls to the server. However, MCP emphasizes human oversight through several mechanisms.</p></details><p>为了信任和安全起见，应用程序可以通过各种机制实施用户控制，例如：</p><details class="mcp-en"><summary>英文对照</summary><p>For trust and safety, applications can implement user control through various mechanisms, such as:</p></details><p>-在用户界面中显示现有工具，使用户能够确定在特定互动中是否应当提供工具</p><details class="mcp-en"><summary>英文对照</summary><p>- Displaying available tools in the UI, enabling users to define whether a tool should be made available in specific interactions</p></details><ul><li>批准个人工具处决的对话框</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Approval dialogs for individual tool executions</p></details><ul><li>许可设置，以便预先核准某些安全操作</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Permission settings for pre-approving certain safe operations</p></details><ul><li>显示所有工具执行结果的活动记录</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Activity logs that show all tool executions with their results</p></details><h3 id="资源" tabindex="-1">资源 <a class="header-anchor" href="#资源" aria-label="Permalink to &quot;资源&quot;">​</a></h3><p>资源提供有条理的获取AI应用程序可以检索的信息，并作为上下文提供给模型。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources provide structured access to information that the AI application can retrieve and provide to models as context.</p></details><h4 id="资源的工作原理" tabindex="-1">资源的工作原理 <a class="header-anchor" href="#资源的工作原理" aria-label="Permalink to &quot;资源的工作原理&quot;">​</a></h4><p>资源暴露出来自文件，API，数据库，或者AI需要了解上下文的任何其他来源的数据。 应用程序可以直接访问这些信息并决定如何使用这些信息——无论是选择相关部分，还是嵌入式搜索，还是将其全部传递到模型。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources expose data from files, APIs, databases, or any other source that an AI needs to understand context. Applications can access this information directly and decide how to use it - whether that&#39;s selecting relevant portions, searching with embeddings, or passing it all to the model.</p></details><p>每个资源都有独特的URI(如 <code>file:///path/to/document.md</code> )，并且可以声明其MIME类型，以便进行适当的内容处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Each resource has a unique URI (e.g., \`file:///path/to/document.md\`) and can declare its MIME type for appropriate content handling.</p></details><p>资源支持两种发现模式：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources support two discovery patterns:</p></details><p>直接资源 -- -- 指向具体数据的固定铀RI。 示例： <code>calendar://events/2027-06</code> - 返回2027年6月的日历可用性</p><details class="mcp-en"><summary>英文对照</summary><p>- Direct Resources - fixed URIs that point to specific data. Example: \`calendar://events/2027-06\` - returns calendar availability for June 2027</p></details><p>-资源模板 - 参数化的URI用于灵活查询。 示例： <code>travel://activities/{city}/{category}</code> -按城市和类别分列的返回活动。 例如， <code>travel://activities/Barcelona/museums</code> 返回巴塞罗那的所有博物馆</p><details class="mcp-en"><summary>英文对照</summary><p>- Resource Templates - parameterized URIs for flexible queries. Example: \`travel://activities/{city}/{category}\` - returns activities by city and category. For example, \`travel://activities/Barcelona/museums\` returns all museums in Barcelona</p></details><p>资源模板可以包括标题，描述，以及预期的MIME类型等元数据，使其可以发现和自文件化。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource Templates can include metadata such as title, description, and expected MIME type, making them discoverable and self-documenting.</p></details><p>协议业务：</p><details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details><table tabindex="0"><thead><tr><th>方法<br><small>Method</small></th><th>用途<br><small>Purpose</small></th><th>回返情况<br><small>Returns</small></th></tr></thead><tbody><tr><td><code>resources/list</code></td><td>列出可用的直接资源<br><small>List available direct resources</small></td><td>资源描述符阵列<br><small>Array of resource descriptors</small></td></tr><tr><td><code>resources/templates/list</code></td><td>发现资源模板<br><small>Discover resource templates</small></td><td>资源模板定义阵列<br><small>Array of resource template definitions</small></td></tr><tr><td><code>resources/read</code></td><td>获取资源内容<br><small>Retrieve resource contents</small></td><td>有元数据的资源数据<br><small>Resource data with metadata</small></td></tr><tr><td><code>completion/complete</code></td><td>提议参数值<br><small>Suggest parameter values</small></td><td>建议的数值矩阵<br><small>Array of suggested values</small></td></tr><tr><td><code>subscriptions/listen</code></td><td>监测资源变化<br><small>Monitor resource changes</small></td><td>更新通知的流序<br><small>Stream of update notifications</small></td></tr></tbody></table><p>要监视特定资源进行更改，客户端会用 <code>resourceSubscriptions</code> 过滤器中列出的资源URI发送一个 <code>subscriptions/listen</code> 请求。 支持更新单个资源通知的服务器以 <code>resources</code> 的能力声明 <code>&quot;subscribe&quot;: true</code> . 当被观看的资源发生变化时，服务器会在产生的流上发送 <code>notifications/resources/updated</code> .</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions.html">订阅</a></p><details class="mcp-en"><summary>英文对照</summary><p>To watch specific resources for changes, a client sends a \`subscriptions/listen\` request with the resource URIs listed in the \`resourceSubscriptions\` filter. Servers that support update notifications for individual resources declare \`&quot;subscribe&quot;: true\` in their \`resources\` capability. The server delivers \`notifications/resources/updated\` on the resulting stream whenever a watched resource changes.</p></details><h4 id="示例-获取行程规划所需的上下文" tabindex="-1">示例：获取行程规划所需的上下文 <a class="header-anchor" href="#示例-获取行程规划所需的上下文" aria-label="Permalink to &quot;示例：获取行程规划所需的上下文&quot;">​</a></h4><p>继续以旅行规划为例，资源为AI应用程序提供获取相关信息的机会：</p><details class="mcp-en"><summary>英文对照</summary><p>Continuing with the travel planning example, resources provide the AI application with access to relevant information:</p></details><ul><li>日历数据 ( <code>calendar://events/2027-06</code> ) - 检查用户可用性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Calendar data (\`calendar://events/2027-06\`) - Checks user availability</p></details><ul><li>旅行证件( <code>file:///Documents/Travel/passport.pdf</code> ) - 查阅重要证件</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Travel documents (\`file:///Documents/Travel/passport.pdf\`) - Accesses important documents</p></details><p>——旅游首选( <code>travel://preferences/europe</code> )——查查首选航空公司和酒店类型。</p><details class="mcp-en"><summary>英文对照</summary><p>- Travel preferences (\`travel://preferences/europe\`) - Looks up preferred airlines and hotel types</p></details><ul><li>以往行程( <code>travel://past-trips/spain-2023</code> ) - 参考文献以往旅行</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Previous itineraries (\`travel://past-trips/spain-2023\`) - References past trips</p></details><p>天气预报 ( <code>weather://forecast/Barcelona/2027-06-15</code> ) - 寻找天气旅行日期</p><details class="mcp-en"><summary>英文对照</summary><p>- Weather forecast (\`weather://forecast/Barcelona/2027-06-15\`) - Looks up the weather for a travel date</p></details><p>AI应用程序检索这些资源并决定如何处理这些资源，无论是使用嵌入式还是关键词搜索选择一个数据子集，还是直接将原始数据传递给模型。</p><details class="mcp-en"><summary>英文对照</summary><p>The AI application retrieves these resources and decides how to process them, whether selecting a subset of data using embeddings or keyword search, or passing raw data directly to the model.</p></details><p>在这种情况下，它提供日历数据，天气信息，旅行偏好，以及过去前往模型的旅行，使其能够检查可用性，查看天气模式，并遵循用户的偏好。</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, it provides calendar data, weather information, travel preferences, and past trips to the model, enabling it to check availability, look up weather patterns, and follow the user&#39;s preferences.</p></details><p>AI应用程序读取每个资源时都附有 <code>resources/read</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>The AI application reads each resource with a \`resources/read\` request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;resources/read&quot;,
  &quot;params&quot;: {
    &quot;uri&quot;: &quot;calendar://events/2027-06&quot;,
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;example-client&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {
        &quot;elicitation&quot;: {}
      }
    }
  }
}</code></pre><p>其结果包括资源内容和两个缓存提示。 <code>ttlMs</code> 是客户端可能认为结果新鲜的时间，以毫秒计， <code>&quot;private&quot;</code> 的 <code>cacheScope</code> 表示缓存不得在授权范围内共享：</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/caching.html">缓存</a></p><details class="mcp-en"><summary>英文对照</summary><p>The result contains the resource contents and two caching hints. \`ttlMs\` is how long the client may consider the result fresh, in milliseconds, and a \`cacheScope\` of \`&quot;private&quot;\` means that caches must not share it across authorization contexts:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;contents&quot;: [
      {
        &quot;uri&quot;: &quot;calendar://events/2027-06&quot;,
        &quot;mimeType&quot;: &quot;application/json&quot;,
        &quot;text&quot;: &quot;{\\&quot;busy\\&quot;:[{\\&quot;startDate\\&quot;:\\&quot;2027-06-03\\&quot;,\\&quot;endDate\\&quot;:\\&quot;2027-06-04\\&quot;}]}&quot;
      }
    ],
    &quot;ttlMs&quot;: 60000,
    &quot;cacheScope&quot;: &quot;private&quot;,
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;calendar-email-server&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    }
  }
}</code></pre><p>资源模板示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Resource template examples:</p></details><p>天气服务器上发来的：</p><details class="mcp-en"><summary>英文对照</summary><p>From a weather server:</p></details><p><em>json</em></p><pre><code>{
  &quot;uriTemplate&quot;: &quot;weather://forecast/{city}/{date}&quot;,
  &quot;name&quot;: &quot;weather-forecast&quot;,
  &quot;title&quot;: &quot;Weather Forecast&quot;,
  &quot;description&quot;: &quot;Get weather forecast for any city and date&quot;,
  &quot;mimeType&quot;: &quot;application/json&quot;
}</code></pre><p>从旅行服务器上获取：</p><details class="mcp-en"><summary>英文对照</summary><p>From a travel server:</p></details><p><em>json</em></p><pre><code>{
  &quot;uriTemplate&quot;: &quot;travel://flights/{origin}/{destination}&quot;,
  &quot;name&quot;: &quot;flight-search&quot;,
  &quot;title&quot;: &quot;Flight Search&quot;,
  &quot;description&quot;: &quot;Search available flights between two airports&quot;,
  &quot;mimeType&quot;: &quot;application/json&quot;
}</code></pre><p>这些模板可以进行灵活的查询。 对于天气数据，用户可以获取任何城市/日期组合的预报。 对于航班，他们可以搜索任何两个机场之间的航线。</p><details class="mcp-en"><summary>英文对照</summary><p>These templates enable flexible queries. For weather data, users can access forecasts for any city/date combination. For flights, they can search routes between any two airports.</p></details><h4 id="参数补全" tabindex="-1">参数补全 <a class="header-anchor" href="#参数补全" aria-label="Permalink to &quot;参数补全&quot;">​</a></h4><p>声明 <code>completions</code> 能力的服务器可以建议模板参数的值。 例如：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the \`completions\` capability can suggest values for template parameters. For example:</p></details><p>-打&quot;Par&quot;代表 <code>city</code> <code>weather://forecast/{city}/{date}</code> 可能暗示&quot;巴黎&quot;或&quot;帕克城&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>- Typing &quot;Par&quot; for \`city\` in \`weather://forecast/{city}/{date}\` might suggest &quot;Paris&quot; or &quot;Park City&quot;</p></details><p>-在 <code>travel://flights/{origin}/{destination}</code> 中打&quot;JF&quot;表示 <code>origin</code> ，可能暗示&quot;JFK&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>- Typing &quot;JF&quot; for \`origin\` in \`travel://flights/{origin}/{destination}\` might suggest &quot;JFK&quot;</p></details><p>当一个模板有多个参数时，客户端应当包括已经解决在 <code>context.arguments</code> 中的值，因此服务器可以缩小其建议。 在这里，用户选择了 <code>JFK</code> 作为 <code>origin</code> ，并输入了 <code>destination</code> 的&quot;Bar&quot;:</p><details class="mcp-en"><summary>英文对照</summary><p>When a template has multiple parameters, clients should include the values that are already resolved in \`context.arguments\`, so the server can narrow its suggestions. Here, the user has chosen \`JFK\` as the \`origin\` and typed &quot;Bar&quot; for the \`destination\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;completion/complete&quot;,
  &quot;params&quot;: {
    &quot;ref&quot;: {
      &quot;type&quot;: &quot;ref/resource&quot;,
      &quot;uri&quot;: &quot;travel://flights/{origin}/{destination}&quot;
    },
    &quot;argument&quot;: {
      &quot;name&quot;: &quot;destination&quot;,
      &quot;value&quot;: &quot;Bar&quot;
    },
    &quot;context&quot;: {
      &quot;arguments&quot;: {
        &quot;origin&quot;: &quot;JFK&quot;
      }
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;example-client&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: { &quot;elicitation&quot;: {} }
    }
  }
}</code></pre><p>服务机为巴塞罗那和巴巴多斯提供机场代码，</p><details class="mcp-en"><summary>英文对照</summary><p>The server suggests the airport codes for Barcelona and Barbados, which both have flights from JFK:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;completion&quot;: {
      &quot;values&quot;: [&quot;BCN&quot;, &quot;BGI&quot;],
      &quot;total&quot;: 2,
      &quot;hasMore&quot;: false
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;travel-server&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    }
  }
}</code></pre><p>该系统帮助发现有效的值，而不需要准确的格式知识。</p><details class="mcp-en"><summary>英文对照</summary><p>The system helps discover valid values without requiring exact format knowledge.</p></details><h4 id="用户交互模式-1" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式-1" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h4><p>资源是应用驱动的，在如何检索、处理和介绍现有情况方面，可以灵活地加以利用。 共同互动模式包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources are application-driven, giving them flexibility in how they retrieve, process, and present available context. Common interaction patterns include:</p></details><ul><li>用于浏览熟悉文件夹类结构中的资源的树或列表视图</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tree or list views for browsing resources in familiar folder-like structures</p></details><ul><li>搜索和过滤接口，以寻找特定资源</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Search and filter interfaces for finding specific resources</p></details><p>-根据休眠症或AI选择自动纳入上下文或智能建议</p><details class="mcp-en"><summary>英文对照</summary><p>- Automatic context inclusion or smart suggestions based on heuristics or AI selection</p></details><ul><li>包括单一或多种资源的手工或批量选择接口</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Manual or bulk selection interfaces for including single or multiple resources</p></details><p>应用程序可以通过任何适合其需要的接口模式，自由执行资源发现。 协议没有规定特定的UI模式，允许有预览能力的资源采集器，基于当前对话背景的智能建议，包含多个资源的批量选择，或者与现有的文件浏览器和数据探索器进行集成。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications are free to implement resource discovery through any interface pattern that suits their needs. The protocol doesn&#39;t mandate specific UI patterns, allowing for resource pickers with preview capabilities, smart suggestions based on current conversation context, bulk selection for including multiple resources, or integration with existing file browsers and data explorers.</p></details><h3 id="提示模板" tabindex="-1">提示模板 <a class="header-anchor" href="#提示模板" aria-label="Permalink to &quot;提示模板&quot;">​</a></h3><p>提示提供可重复使用的模板。 它们允许 MCP 服务器作者为一个域提供参数化的提示，或者展示如何最佳地使用 MCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts provide reusable templates. They allow MCP server authors to provide parameterized prompts for a domain, or showcase how to best use the MCP server.</p></details><h4 id="提示模板的工作原理" tabindex="-1">提示模板的工作原理 <a class="header-anchor" href="#提示模板的工作原理" aria-label="Permalink to &quot;提示模板的工作原理&quot;">​</a></h4><p>提示是定义预期投入和互动模式的结构化模板。 它们是用户控制的，需要明确援引，而不是自动触发。 提示可以具有上下文意识，参照现有资源和工具，创建全面的工作流程。 与资源类似，提示支持参数完成以帮助用户发现有效的参数值。</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts are structured templates that define expected inputs and interaction patterns. They are user-controlled, requiring explicit invocation rather than automatic triggering. Prompts can be context-aware, referencing available resources and tools to create comprehensive workflows. Similar to resources, prompts support parameter completion to help users discover valid argument values.</p></details><p>协议业务：</p><details class="mcp-en"><summary>英文对照</summary><p>Protocol operations:</p></details><table tabindex="0"><thead><tr><th>方法<br><small>Method</small></th><th>用途<br><small>Purpose</small></th><th>回返情况<br><small>Returns</small></th></tr></thead><tbody><tr><td><code>prompts/list</code></td><td>发现可用的提示<br><small>Discover available prompts</small></td><td>快速定义的组合，包括每个定义接受的参数<br><small>Array of prompt definitions, including the arguments each one accepts</small></td></tr><tr><td><code>prompts/get</code></td><td>获取一个提示<br><small>Retrieve a prompt</small></td><td>快速消息阵列<br><small>Array of prompt messages</small></td></tr><tr><td><code>completion/complete</code></td><td>推荐参数值<br><small>Suggest argument values</small></td><td>建议的数值矩阵<br><small>Array of suggested values</small></td></tr></tbody></table><h4 id="示例-精简工作流程" tabindex="-1">示例：精简工作流程 <a class="header-anchor" href="#示例-精简工作流程" aria-label="Permalink to &quot;示例：精简工作流程&quot;">​</a></h4><p>提示为共同任务提供结构化模板。 在旅行规划方面：</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts provide structured templates for common tasks. In the travel planning context:</p></details><p>由 <code>prompts/list</code> 返回的&quot;计划休假&quot;即时：</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;Plan a vacation&quot; prompt, as returned by \`prompts/list\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;plan-vacation&quot;,
  &quot;title&quot;: &quot;Plan a vacation&quot;,
  &quot;description&quot;: &quot;Guide through vacation planning process&quot;,
  &quot;arguments&quot;: [
    {
      &quot;name&quot;: &quot;origin&quot;,
      &quot;description&quot;: &quot;City to depart from&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;destination&quot;,
      &quot;description&quot;: &quot;City to visit&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;departureDate&quot;,
      &quot;description&quot;: &quot;First day of the trip, as YYYY-MM-DD&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;returnDate&quot;,
      &quot;description&quot;: &quot;Last day of the trip, as YYYY-MM-DD&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;budget&quot;,
      &quot;description&quot;: &quot;Total budget in USD&quot;,
      &quot;required&quot;: false
    },
    {
      &quot;name&quot;: &quot;travelers&quot;,
      &quot;description&quot;: &quot;Number of travelers&quot;,
      &quot;required&quot;: false
    },
    {
      &quot;name&quot;: &quot;interests&quot;,
      &quot;description&quot;: &quot;Comma-separated list of interests&quot;
    }
  ]
}</code></pre><p>即时辩证无种类。 每个值都作为字符串发送，因此使用 <code>description</code> 来指定预期格式。 参数是可选的，除非 <code>required</code> 是 <code>true</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Prompt arguments don&#39;t have types. Every value is sent as a string, so use \`description\` to specify the expected format. Arguments are optional unless \`required\` is \`true\`.</p></details><p>快速系统不是无结构的自然语言输入，而是使：</p><details class="mcp-en"><summary>英文对照</summary><p>Rather than unstructured natural language input, the prompt system enables:</p></details><ol><li>选择“ 计划休假” 模板</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Selection of the &quot;Plan a vacation&quot; template</p></details><ol start="2"><li>结构化投入：6月15日至22日，纽约至巴塞罗那，3 000美元，2名旅行者，对海滩、建筑和食物感兴趣</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Structured input: New York to Barcelona, June 15-22, $3000, 2 travelers, interested in beaches, architecture, and food</p></details><ol start="3"><li>基于模板的一致工作流程执行</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Consistent workflow execution based on the template</p></details><h4 id="用户交互模式-2" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式-2" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h4><p>提示是用户控制的，需要明确援引。 协议给予执行者在应用中感觉自然的接口设计的自由。 主要原则包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts are user-controlled, requiring explicit invocation. The protocol gives implementers freedom to design interfaces that feel natural within their application. Key principles include:</p></details><ul><li>容易发现可用的提示</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Easy discovery of available prompts</p></details><ul><li>清楚说明每个提示做什么</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Clear descriptions of what each prompt does</p></details><ul><li>自然论证输入与验证</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Natural argument input with validation</p></details><ul><li>提示的模板的透明显示</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Transparent display of the prompt&#39;s underlying template</p></details><p>应用通常通过各种UI模式暴露出提示，例如：</p><details class="mcp-en"><summary>英文对照</summary><p>Applications typically expose prompts through various UI patterns such as:</p></details><ul><li>斜线命令(打字 &quot;/&quot; 以看到可用的提示，如/计划空出)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Slash commands (typing &quot;/&quot; to see available prompts like /plan-vacation)</p></details><p>-可搜索访问的命令调色板</p><details class="mcp-en"><summary>英文对照</summary><p>- Command palettes for searchable access</p></details><ul><li>常用提示专用的UI按钮</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Dedicated UI buttons for frequently used prompts</p></details><ul><li>显示相关提示的上下文菜单</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Context menus that suggest relevant prompts</p></details><h2 id="服务器指令" tabindex="-1">服务器指令 <a class="header-anchor" href="#服务器指令" aria-label="Permalink to &quot;服务器指令&quot;">​</a></h2><p>服务器可以返回 <code>instructions</code> 在其 <code>server/discover</code> 中的结果，告诉模型如何使用整个服务器，例如调用其工具的顺序。 AI应用程序可以将它们添加到模型的上下文中。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/discover.html">服务发现</a></p><details class="mcp-en"><summary>英文对照</summary><p>A server can return \`instructions\` in its \`server/discover\` result to tell the model how to use the server as a whole, such as the order in which to call its tools. The AI application can add them to the model&#39;s context.</p></details><p><em>json</em></p><pre><code>{
  &quot;instructions&quot;: &quot;Call searchFlights and searchHotels before bookVacation. Search results expire after 10 minutes.&quot;
}</code></pre><p>该模型可能看不到或遵循指令，因此在服务器的代码中强制执行权限和限制。 <code>serverInfo</code> 中的 <code>description</code> 是用于展示和日志记录，而不是用于模型。</p><details class="mcp-en"><summary>英文对照</summary><p>The model might not see or follow the instructions, so enforce permissions and limits in the server&#39;s code. The \`description\` in \`serverInfo\` is for display and logging, not for the model.</p></details><h2 id="组合使用多个服务器" tabindex="-1">组合使用多个服务器 <a class="header-anchor" href="#组合使用多个服务器" aria-label="Permalink to &quot;组合使用多个服务器&quot;">​</a></h2><p>MCP 的真正力量出现于多个服务器合作时，通过统一的接口，将各自的专业能力结合起来。</p><details class="mcp-en"><summary>英文对照</summary><p>The real power of MCP emerges when multiple servers work together, combining their specialized capabilities through a unified interface.</p></details><h3 id="示例-利用多个服务器规划行程" tabindex="-1">示例：利用多个服务器规划行程 <a class="header-anchor" href="#示例-利用多个服务器规划行程" aria-label="Permalink to &quot;示例：利用多个服务器规划行程&quot;">​</a></h3><p>考虑一个个性化的AI旅行计划器应用程序，有三个连接的服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Consider a personalized AI travel planner application, with three connected servers:</p></details><ul><li>旅行服务 - 处理航班、旅馆和行程</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Travel Server - Handles flights, hotels, and itineraries</p></details><ul><li>天气服务器 - 提供气候数据和预报</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Weather Server - Provides climate data and forecasts</p></details><ul><li>日历/电子邮件服务器 - 管理调度和通信</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Calendar/Email Server - Manages schedules and communications</p></details><h4 id="完整流程" tabindex="-1">完整流程 <a class="header-anchor" href="#完整流程" aria-label="Permalink to &quot;完整流程&quot;">​</a></h4><ol><li>用户引用带有参数的提示：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. User invokes a prompt with parameters:</p></details><p>用户选择&quot;计划休假&quot;并填充其论据。 客户端向旅行服务器发送 <code>prompts/get</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>The user picks &quot;Plan a vacation&quot; and fills in its arguments. The client sends a \`prompts/get\` request to the Travel Server:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;method&quot;: &quot;prompts/get&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;plan-vacation&quot;,
    &quot;arguments&quot;: {
      &quot;origin&quot;: &quot;New York&quot;,
      &quot;destination&quot;: &quot;Barcelona&quot;,
      &quot;departureDate&quot;: &quot;2027-06-15&quot;,
      &quot;returnDate&quot;: &quot;2027-06-22&quot;,
      &quot;budget&quot;: &quot;3000&quot;,
      &quot;travelers&quot;: &quot;2&quot;,
      &quot;interests&quot;: &quot;beaches, architecture, food&quot;
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;example-client&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: { &quot;elicitation&quot;: {} }
    }
  }
}</code></pre><p>服务器返回AI应用程序添加到对话中的信息：</p><details class="mcp-en"><summary>英文对照</summary><p>The server returns messages that the AI application adds to the conversation:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;description&quot;: &quot;Guide through vacation planning process&quot;,
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;Plan a vacation from New York to Barcelona for 2 travelers, from 2027-06-15 to 2027-06-22, with a total budget of $3000. Interests: beaches, architecture, food.\\n\\nUse the calendar, travel preferences, and past trips provided as context. Search for flights and hotels within the budget, and check the weather for the travel dates. Propose one package. After the user agrees, book it, add the trip to the calendar, and email a confirmation.&quot;
        }
      }
    ],
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;travel-server&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    }
  }
}</code></pre><ol start="2"><li>用户选择资源包含：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. User selects resources to include:</p></details><ul><li><code>calendar://events/2027-06</code> (来自日历/电子邮件服务器)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`calendar://events/2027-06\` (from Calendar/Email Server)</p></details><ul><li><code>travel://preferences/europe</code> (从旅行服务器)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`travel://preferences/europe\` (from Travel Server)</p></details><ul><li><code>travel://past-trips/spain-2023</code> (从旅行服务器)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`travel://past-trips/spain-2023\` (from Travel Server)</p></details><ol start="3"><li>AI 使用工具处理请求：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. AI processes the request using tools:</p></details><p>AI应用程序首先阅读了所有选定资源，以收集模型的背景情况----从日历中找出可用的日期，从旅行偏好中学习首选航空公司和酒店类型，并从以往旅行中发现以前享有的地点。</p><details class="mcp-en"><summary>英文对照</summary><p>The AI application first reads all selected resources to gather context for the model - identifying available dates from the calendar, learning preferred airlines and hotel types from travel preferences, and discovering previously enjoyed locations from past trips.</p></details><p>使用此上下文，模型随即遵循旅行服务器提供的提示。 AI应用程序将所有三个服务器的工具都暴露在模型上，因此旅行服务器的提示可以引导模型在天气服务器上调用 <code>checkWeather</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Using this context, the model then follows the prompt provided by the Travel Server. The AI application exposes the tools from all three servers to the model, so a prompt from the Travel Server can lead the model to call \`checkWeather\` on the Weather Server.</p></details><p>因此，该模型呼唤了一系列工具：</p><details class="mcp-en"><summary>英文对照</summary><p>As a result, the model calls a series of tools:</p></details><ul><li><code>searchFlights</code> (从旅行服务器) - 查询纽约飞往巴塞罗那的航班</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`searchFlights\` (from Travel Server) - Queries airlines for New York to Barcelona flights</p></details><p><code>searchHotels</code> (从旅行服务器) -在指定预算范围内找到酒店</p><details class="mcp-en"><summary>英文对照</summary><p>- \`searchHotels\` (from Travel Server) - Finds hotels within the specified budget</p></details><ul><li><code>checkWeather</code> (来自天气服务器) - 获取旅行日期的气候预报</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`checkWeather\` (from Weather Server) - Retrieves climate forecasts for travel dates</p></details><p>该模型然后利用这些信息创建预订和以下步骤，同时AI应用程序在必要时请求用户批准：用户使用该程序，该程序将使用该程序，并使用该程序，以获取该程序所需的许可。</p><details class="mcp-en"><summary>英文对照</summary><p>The model then uses this information to create the booking and following steps, with the AI application requesting approval from the user where necessary:</p></details><p><code>bookVacation</code> (来自旅行服务器) - 预订航班和酒店。 服务器要求用户通过诱导确认预订</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/learn/client-concepts.html">理解 MCP 客户端</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`bookVacation\` (from Travel Server) - Books the flights and hotel. The server asks the user to confirm the booking through elicitation</p></details><ul><li><code>createCalendarEvent</code> (从日历/电子邮件服务器) - 将行程添加到用户日历中</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`createCalendarEvent\` (from Calendar/Email Server) - Adds the trip to the user&#39;s calendar</p></details><ul><li><code>sendEmail</code> (从日历/电子邮件服务器) - 发送带有行程细节的确认</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`sendEmail\` (from Calendar/Email Server) - Sends confirmation with trip details</p></details><p>结果：通过多个 MCP 服务器，用户根据自己的行程，研究并预订了巴塞罗那之旅。 &quot;计划度假&quot;的提示引导AI将资源(日历可用性和旅行历史)与工具(搜索航班和酒店，预订，更新日历)结合到不同的服务器上——收集背景，并进行预订。 一项可能需要几个小时的任务在几分钟内用 MCP 完成。</p><details class="mcp-en"><summary>英文对照</summary><p>The result: Through multiple MCP servers, the user researched and booked a Barcelona trip tailored to their schedule. The &quot;Plan a vacation&quot; prompt guided the AI to combine Resources (calendar availability and travel history) with Tools (searching flights and hotels, booking them, updating the calendar) across different servers—gathering context and executing the booking. A task that could have taken hours was completed in minutes using MCP.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,272)])])}const q=t(r,[["render",l]]);export{d as __pageData,q as default};
