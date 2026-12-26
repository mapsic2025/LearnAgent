import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"工具（Tools）","description":"","frontmatter":{"title":"工具（Tools）","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/specification/2026-07-28/server/tools.md","filePath":"mcp/zh/specification/2026-07-28/server/tools.md"}'),u={name:"mcp/zh/specification/2026-07-28/server/tools.md"};function n(r,e,i,l,p,c){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="工具-tools" tabindex="-1">工具（Tools） <a class="header-anchor" href="#工具-tools" aria-label="Permalink to &quot;工具（Tools）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/tools.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Tools</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议允许服务器向语言模型提供工具。模型通过工具与外部系统交互，例如查询数据库、调用 API 或执行计算。每个工具都有名称和描述其结构的元数据。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows servers to expose tools that can be invoked by language models. Tools enable models to interact with external systems, such as querying databases, calling APIs, or performing computations. Each tool is uniquely identified by a name and includes metadata describing its schema.</p></details><p><strong>说明</strong></p><p>为便于阅读，本页的请求示例省略了 <code>_meta</code> 请求元数据（<code>io.modelcontextprotocol/protocolVersion</code>、<code>io.modelcontextprotocol/clientInfo</code> 和 <code>io.modelcontextprotocol/clientCapabilities</code>）。实际发送的每个请求都必须包含 <code>_meta</code> 中的必填字段，详见 <code>_meta</code>。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the \`_meta\` request metadata (\`io.modelcontextprotocol/protocolVersion\`, \`io.modelcontextprotocol/clientInfo\`, and \`io.modelcontextprotocol/clientCapabilities\`). Every request MUST include the required \`_meta\` fields; see \`_meta\`.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 工具由模型控制。语言模型可以根据对上下文的理解和用户提示，自动发现并调用工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools in MCP are designed to be model-controlled, meaning that the language model can discover and invoke tools automatically based on its contextual understanding and the user&#39;s prompts.</p></details><p>各实现仍可选择适合自身的交互界面来提供工具。协议没有规定唯一的用户交互模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose tools through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><p><strong>警告</strong></p><p>出于安全和信任考虑，应该始终让人参与决策，并允许用户拒绝工具调用。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny tool invocations.</p></details><p>应用程序应该做到以下几点。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details><ul><li>明确展示哪些工具对 AI 模型可用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes clear which tools are being exposed to the AI model</p></details><ul><li>工具使用过程中提供清晰可见的提示。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Insert clear visual indicators when tools are invoked</p></details><ul><li>操作前向用户请求确认，确保用户参与决策。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Present confirmation prompts to the user for operations, to ensure a human is in the loop</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>提供工具的服务器必须声明 <code>tools</code> 能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support tools MUST declare the \`tools\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;tools&quot;: {
      &quot;listChanged&quot;: true
    }
  }
}</code></pre><p><code>listChanged</code> 表示服务器是否会在可用工具列表发生变化时发出通知。</p><details class="mcp-en"><summary>英文对照</summary><p>\`listChanged\` indicates whether the server will emit notifications when the list of available tools changes.</p></details><p>声明 <code>tools</code> 能力的服务器 必须 以请求客户当前可用的一套工具响应 <code>tools/list</code> 请求。 这个集 可以 是空的， 可以 随着时间变化(参见列表更改通知)，但 不得 因每次连接而异，或作为其他请求在连接上的副作用。 可以 集因请求中提交的授权而异——例如只归还调用者所允许的范围范围的工具——因为证书是每请求输入，而不是连接状态。</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools#list-changed-notification" target="_blank" rel="noreferrer">List Changed Notification</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the \`tools\` capability MUST respond to \`tools/list\` requests with the set of tools currently available to the requesting client. This set MAY be empty and MAY change over time (see List Changed Notification), but MUST NOT vary per-connection or as a side effect of other requests on the connection. The set MAY vary by the authorization presented on the request — for example, returning only the tools the caller&#39;s granted scopes permit — since credentials are per-request input, not connection state.</p></details><p>服务器 应该 以定序返回工具(即当基本工具集没有改变时，对请求的相同排序). 定时命令使客户端能够可靠地缓存工具列表，并在工具包含在模型上下文时，改进LLM的快速缓存命中率。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return tools in a deterministic order (i.e., the same ordering across requests when the underlying set of tools has not changed). Deterministic ordering enables clients to reliably cache the tool list and improves LLM prompt cache hit rates when tools are included in model context.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出工具" tabindex="-1">列出工具 <a class="header-anchor" href="#列出工具" aria-label="Permalink to &quot;列出工具&quot;">​</a></h3><p>为了发现可用的工具，客户端发送一个 <code>tools/list</code> 请求。 这个操作支持帕吉化和缓冲。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/pagination.html">分页</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/caching.html">缓存</a></p><details class="mcp-en"><summary>英文对照</summary><p>To discover available tools, clients send a \`tools/list\` request. This operation supports pagination and caching.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/list&quot;,
  &quot;params&quot;: {
    &quot;cursor&quot;: &quot;optional-cursor-value&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;tools&quot;: [
      {
        &quot;name&quot;: &quot;get_weather&quot;,
        &quot;title&quot;: &quot;Weather Information Provider&quot;,
        &quot;description&quot;: &quot;Get current weather information for a location&quot;,
        &quot;inputSchema&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;location&quot;: {
              &quot;type&quot;: &quot;string&quot;,
              &quot;description&quot;: &quot;City name or zip code&quot;
            }
          },
          &quot;required&quot;: [&quot;location&quot;]
        },
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/weather-icon.png&quot;,
            &quot;mimeType&quot;: &quot;image/png&quot;,
            &quot;sizes&quot;: [&quot;48x48&quot;]
          }
        ]
      }
    ],
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
    &quot;ttlMs&quot;: 300000,
    &quot;cacheScope&quot;: &quot;public&quot;
  }
}</code></pre><h3 id="调用工具" tabindex="-1">调用工具 <a class="header-anchor" href="#调用工具" aria-label="Permalink to &quot;调用工具&quot;">​</a></h3><p>调用工具时，客户端发送一个 <code>tools/call</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To invoke a tool, clients send a \`tools/call\` request:</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;New York&quot;
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Current weather in New York:\\nTemperature: 72°F\\nConditions: Partly cloudy&quot;
      }
    ],
    &quot;isError&quot;: false
  }
}</code></pre><h3 id="输入所需工具结果" tabindex="-1">输入所需工具结果 <a class="header-anchor" href="#输入所需工具结果" aria-label="Permalink to &quot;输入所需工具结果&quot;">​</a></h3><p>服务器 可以 以一个 <code>InputRequiredResult</code> 回应 <code>tools/call</code> ，表示在完成工具调用之前需要额外的输入。 这遵循了多轮旅行请求机制。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/mrtr.html">多轮往返请求（MRTR）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers MAY respond to \`tools/call\` with an \`InputRequiredResult\` to indicate that additional input is needed before the tool call can be completed. This follows the multi round-trip requests mechanism.</p></details><p>在以输入回复重试请求时，客户端包括 <code>inputResponses</code> ，如果由服务器提供，则在请求参数中包括 <code>requestState</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>When retrying the request with input responses, clients include \`inputResponses\` and, if provided by the server, \`requestState\` in the request parameters:</p></details><p>所需输入回复：</p><details class="mcp-en"><summary>英文对照</summary><p>Input Required Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;github_login&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;mode&quot;: &quot;form&quot;,
          &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;name&quot;: { &quot;type&quot;: &quot;string&quot; }
            },
            &quot;required&quot;: [&quot;name&quot;]
          }
        }
      }
    },
    &quot;requestState&quot;: &quot;eyJsb2NhdGlvbiI6Ik5ldyBZb3JrIn0...&quot;
  }
}</code></pre><p>重试输入回复：</p><details class="mcp-en"><summary>英文对照</summary><p>Retry with Input Responses:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;New York&quot;
    },
    &quot;inputResponses&quot;: {
      &quot;github_login&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: {
          &quot;name&quot;: &quot;octocat&quot;
        }
      }
    },
    &quot;requestState&quot;: &quot;eyJsb2NhdGlvbiI6Ik5ldyBZb3JrIn0...&quot;
  }
}</code></pre><p>注意 JSON-RPC <code>id</code> 必须 初请与复试不同。</p><details class="mcp-en"><summary>英文对照</summary><p>Note that the JSON-RPC \`id\` MUST be different between the initial request and the retry.</p></details><h3 id="已更改的通知" tabindex="-1">已更改的通知 <a class="header-anchor" href="#已更改的通知" aria-label="Permalink to &quot;已更改的通知&quot;">​</a></h3><p>工具清单有变化时，已声明 <code>listChanged</code> 能力的服务器应该通知已打开 <code>subscriptions/listen</code> 流且指定 <code>toolsListChanged: true</code> 的客户端。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions.html">订阅</a></p><details class="mcp-en"><summary>英文对照</summary><p>When the list of available tools changes, servers that declared the \`listChanged\` capability SHOULD send a notification to clients that have opened a \`subscriptions/listen\` stream with \`toolsListChanged: true\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/tools/list_changed&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
}</code></pre><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant LLM
    participant Client
    participant Server

    Note over Client,Server: Discovery
    Client-&gt;&gt;Server: tools/list
    Server--&gt;&gt;Client: List of tools

    Note over Client,LLM: Tool Selection
    LLM-&gt;&gt;Client: Select tool to use

    Note over Client,Server: Invocation
    Client-&gt;&gt;Server: tools/call
    Server--&gt;&gt;Client: Tool result
    Client-&gt;&gt;LLM: Process result

    opt listChanged
      Client-&gt;&gt;Server: subscriptions/listen (toolsListChanged: true)
      Server--)Client: notifications/subscriptions/acknowledged
      Note over Client,Server: Updates
      Server--)Client: notifications/tools/list_changed
      Client-&gt;&gt;Server: tools/list
      Server--&gt;&gt;Client: Updated tools
    end</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="工具" tabindex="-1">工具 <a class="header-anchor" href="#工具" aria-label="Permalink to &quot;工具&quot;">​</a></h3><p>工具定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A tool definition includes:</p></details><ul><li><code>name</code> :工具的独特标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: Unique identifier for the tool</p></details><ul><li><code>title</code> :工具的可选人读名，用于展示目的。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`title\`: Optional human-readable name of the tool for display purposes.</p></details><ul><li><code>description</code> :功能的可选人可读描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Optional human-readable description of functionality</p></details><ul><li><code>icons</code> :在用户界面中显示的可选图标阵列</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`icons\`: Optional array of icons for display in user interfaces</p></details><ul><li><code>inputSchema</code> : JSON Schema 界定预期参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`inputSchema\`: JSON Schema defining expected parameters</p></details><ul><li>遵循 JSON Schema 使用准则</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details><p>-如果不存在 <code>$schema</code> 字段，默认为2020-12</p><details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no \`$schema\` field is present</p></details><ul><li>必须 是一个有效的 JSON Schema 对象(不是 <code>null</code> )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- MUST be a valid JSON Schema object (not \`null\`)</p></details><p>-对于没有参数的工具，使用其中一种有效的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>- For tools with no parameters, use one of these valid approaches:</p></details><ul><li><code>{ &quot;type&quot;: &quot;object&quot;, &quot;additionalProperties&quot;: false }</code> -建议：明确只接受空物体</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{ &quot;type&quot;: &quot;object&quot;, &quot;additionalProperties&quot;: false }\` - Recommended: explicitly accepts only empty objects</p></details><ul><li><code>{ &quot;type&quot;: &quot;object&quot; }</code> - 接受任何对象(包括带有属性)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{ &quot;type&quot;: &quot;object&quot; }\` - accepts any object (including with properties)</p></details><ul><li>属性 可以 包括一个 <code>x-mcp-header</code> 注释，以显示参数值为 HTTP 头</li></ul><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools#x-mcp-header" target="_blank" rel="noreferrer">x-mcp-header</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Properties MAY include an \`x-mcp-header\` annotation to expose parameter values as HTTP headers</p></details><ul><li><code>outputSchema</code> :可选 JSON Schema 定义预期输出结构</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`outputSchema\`: Optional JSON Schema defining expected output structure</p></details><ul><li>遵循 JSON Schema 使用准则</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details><p>-如果不存在 <code>$schema</code> 字段，默认为2020-12</p><details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no \`$schema\` field is present</p></details><ul><li><code>annotations</code> :描述工具行为的可选属性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`annotations\`: Optional properties describing tool behavior</p></details><p><strong>警告</strong></p><p>对于信任和安全性，客户端 必须 认为工具说明除非来自信任的服务器，否则是不信任的。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, clients MUST consider tool annotations to be untrusted unless they come from trusted servers.</p></details><h4 id="工具名称" tabindex="-1">工具名称 <a class="header-anchor" href="#工具名称" aria-label="Permalink to &quot;工具名称&quot;">​</a></h4><ul><li>工具名称 应该 长度在1到128个字符之间(包含).</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be between 1 and 128 characters in length (inclusive).</p></details><ul><li>工具名称 应该 被视为对案件有敏感认识。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be considered case-sensitive.</p></details><ul><li>应该 是唯一允许使用的字符：大写和小写ASCII字母(A-Z, a-z)，数字(0-9)，下划线(QQ)，连字符(-)，和点(.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The following SHOULD be the only allowed characters: uppercase and lowercase ASCII letters (A-Z, a-z), digits (0-9), underscore (\\_), hyphen (-), and dot (.)</p></details><ul><li>工具名称 不应 包含空格，逗号，或其他特殊字符。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD NOT contain spaces, commas, or other special characters.</p></details><ul><li>工具名称 应该 在服务器内是独一无二的。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be unique within a server.</p></details><ul><li>示例有效工具名称：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Example valid tool names:</p></details><ul><li><p><code>getUser</code></p></li><li><p><code>DATA_EXPORT_v2</code></p></li><li><p><code>admin.tools.list</code></p></li></ul><p><strong>说明</strong></p><p>工具名称独有性被限制在一个单一的服务器上。 客户端或代理来自多个服务器的聚合工具 可以 遇到命名碰撞(例如，两个服务器各曝光一个 <code>search</code> 工具)，以及 应该 实施一个带有服务器标识符的前缀工具名称等解析策略。</p><details class="mcp-en"><summary>英文对照</summary><p>Tool name uniqueness is scoped to a single server. Clients or proxies that aggregate tools from multiple servers MAY encounter naming collisions (for example, two servers each exposing a \`search\` tool) and SHOULD implement a disambiguation strategy such as prefixing tool names with a server identifier.</p></details><p>服务器 <code>name</code> (来自 <code>serverInfo</code> )不能保证是服务器之间独有的，并且 不应 是混淆的依赖。</p><details class="mcp-en"><summary>英文对照</summary><p>The server \`name\` (from \`serverInfo\`) is not guaranteed to be unique across servers and SHOULD NOT be relied upon for disambiguation.</p></details><h4 id="x-mcp-头" tabindex="-1">x-mcp 头 <a class="header-anchor" href="#x-mcp-头" aria-label="Permalink to &quot;x-mcp 头&quot;">​</a></h4><p><code>x-mcp-header</code> 扩展属性允许服务器在使用 Streamable HTTP 传输时指定特定工具参数，以映射到HTTP头。 这使得网络中介(负载平衡器，代理，WAFs)能够基于参数值进行路由和处理请求，而不解析请求体。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/transports/streamable-http.html">Streamable HTTP</a></p><details class="mcp-en"><summary>英文对照</summary><p>The \`x-mcp-header\` extension property allows servers to designate specific tool parameters to be mirrored into HTTP headers when using the Streamable HTTP transport. This enables network intermediaries (load balancers, proxies, WAFs) to route and process requests based on parameter values without parsing the request body.</p></details><p><code>x-mcp-header</code> 财产直接置于要映射的财产的 JSON Schema 之内。 它的值指定了结果 <code>Mcp-Param-{name}</code> HTTP 头部分的名称。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`x-mcp-header\` property is placed directly within the JSON Schema of the property to be mirrored. Its value specifies the name portion of the resulting \`Mcp-Param-{name}\` HTTP header.</p></details><p><code>x-mcp-header</code> 价值的限制：</p><details class="mcp-en"><summary>英文对照</summary><p>Constraints on \`x-mcp-header\` values:</p></details><ul><li>不得 空的 - 空的 - 不得 be empty]</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT be empty</p></details><ul><li>必须 匹配 HTTP 字段名称符号语法 ( <code>1*tchar</code> , RFC 9110 节 5.1)</li></ul><p><a href="https://datatracker.ietf.org/doc/html/rfc9110#section-5.1" target="_blank" rel="noreferrer">RFC 9110 Section 5.1</a></p><details class="mcp-en"><summary>英文对照</summary><p>- MUST match HTTP field-name token syntax (\`1*tchar\`, RFC 9110 Section 5.1)</p></details><ul><li>不得 包含控制字符，包括车厢返回(CR, <code>\\r</code> )或线路信号(LF, <code>\\n</code> )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT contain control characters, including carriage return (CR, \`\\r\`) or line feed (LF, \`\\n\`)</p></details><ul><li>必须 在 <code>inputSchema</code> 中所有 <code>x-mcp-header</code> 值中，无区分大小写的独特性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- MUST be case-insensitively unique among all \`x-mcp-header\` values in the \`inputSchema\`</p></details><ul><li>必须 仅适用于原始类型的参数(整数，字符串，布尔). 不允许有 <code>number</code> 类型的参数。 整数 必须 是在使用 IEEE754 双精度浮点数表示的整数的安全范围内(−2&lt;sup&gt;53&lt;/sup 1&gt;至2&lt;sup&gt;53&lt;/sup 1).</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- MUST only be applied to parameters with primitive types (integer, string, boolean). Parameters with type \`number\` are not permitted. Integer values MUST be within the safe range for integers represented using IEEE754 double-precision floating point numbers (−2&lt;sup&gt;53&lt;/sup&gt;+1 to 2&lt;sup&gt;53&lt;/sup&gt;−1)</p></details><ul><li>必须 仅适用于从图案根中可按自定义标题从工具参数中定义的属性_statical可达_，该参数还定义了标题值如何从调用参数中提取</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/transports/streamable-http.html">Streamable HTTP</a></p><details class="mcp-en"><summary>英文对照</summary><p>- MUST only be applied to properties that are _statically reachable_ from the schema root, as defined in Custom Headers from Tool Parameters, which also defines how header values are extracted from call arguments</p></details><p>使用 Streamable HTTP 传输 必须 的客户拒绝任何 <code>x-mcp-header</code> 值违反这些限制的工具定义。 拒绝表示客户端 必须 将无效工具排除在 <code>tools/list</code> 的结果之外。 客户端 应该 在拒绝工具定义时日志一个警告，包括工具名称和拒绝原因。 这确保了单一的不正确工具定义不会阻止其他有效工具的使用。 使用其他传输(如 stdio )的客户 可以 完全忽略了 <code>x-mcp-header</code> 说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients using the Streamable HTTP transport MUST reject tool definitions where any \`x-mcp-header\` value violates these constraints. Rejection means the client MUST exclude the invalid tool from the result of \`tools/list\`. Clients SHOULD log a warning when rejecting a tool definition, including the tool name and the reason for rejection. This ensures that a single malformed tool definition does not prevent other valid tools from being used. Clients using other transports (e.g., stdio) MAY ignore \`x-mcp-header\` annotations entirely.</p></details><p>示例工具定义，附有 <code>x-mcp-header</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool definition with \`x-mcp-header\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;execute_sql&quot;,
  &quot;description&quot;: &quot;Execute SQL on Google Cloud Spanner&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;region&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;The region to execute the query in&quot;,
        &quot;x-mcp-header&quot;: &quot;Region&quot;
      },
      &quot;query&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;The SQL query to execute&quot;
      }
    },
    &quot;required&quot;: [&quot;region&quot;, &quot;query&quot;]
  }
}</code></pre><p>在这个例子中，当工具被调用与 <code>&quot;region&quot;: &quot;us-west1&quot;</code> 时，客户端会将标题 <code>Mcp-Param-Region: us-west1</code> 添加到HTTP请求中。</p><details class="mcp-en"><summary>英文对照</summary><p>In this example, when the tool is called with \`&quot;region&quot;: &quot;us-west1&quot;\`, the client adds the header \`Mcp-Param-Region: us-west1\` to the HTTP request.</p></details><p><strong>警告</strong></p><p>服务器开发者 不应 将敏感参数(密码，API密钥，符号，PII)标记为 <code>x-mcp-header</code> ，因为请求头值可见于网络中介。</p><details class="mcp-en"><summary>英文对照</summary><p>Server developers SHOULD NOT mark sensitive parameters (passwords, API keys, tokens, PII) with \`x-mcp-header\`, as header values are visible to network intermediaries.</p></details><h3 id="工具结果" tabindex="-1">工具结果 <a class="header-anchor" href="#工具结果" aria-label="Permalink to &quot;工具结果&quot;">​</a></h3><p>工具结果可能包含结构化或非结构化的内容。</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools#structured-content" target="_blank" rel="noreferrer">structured</a></p><details class="mcp-en"><summary>英文对照</summary><p>Tool results may contain structured or unstructured content.</p></details><p>unstructive 内容在结果的 <code>content</code> 字段中返回，并可以包含不同类型多内容项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Unstructured content is returned in the \`content\` field of a result, and can contain multiple content items of different types:</p></details><p><strong>说明</strong></p><p>所有内容类型(文本，图像，音频，资源链接，以及嵌入式资源)都支持可选说明，提供关于受众，优先级，修改时间的元数据。 这是资源和提示所用的相同的注释格式。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>All content types (text, image, audio, resource links, and embedded resources) support optional annotations that provide metadata about audience, priority, and modification times. This is the same annotation format used by resources and prompts.</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;text&quot;,
  &quot;text&quot;: &quot;Tool result text&quot;
}</code></pre><h4 id="图像内容" tabindex="-1">图像内容 <a class="header-anchor" href="#图像内容" aria-label="Permalink to &quot;图像内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;image&quot;,
  &quot;data&quot;: &quot;base64-encoded-data&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;,
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;],
    &quot;priority&quot;: 0.9
  }
}</code></pre><h4 id="音频内容" tabindex="-1">音频内容 <a class="header-anchor" href="#音频内容" aria-label="Permalink to &quot;音频内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;audio&quot;,
  &quot;data&quot;: &quot;base64-encoded-audio-data&quot;,
  &quot;mimeType&quot;: &quot;audio/wav&quot;
}</code></pre><h4 id="资源链接" tabindex="-1">资源链接 <a class="header-anchor" href="#资源链接" aria-label="Permalink to &quot;资源链接&quot;">​</a></h4><p>一个工具 可以 返回到资源链接，以提供额外上下文或数据。 在这种情况下，工具会返回一个可以被客户端订阅或获取的URI:</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>A tool MAY return links to Resources, to provide additional context or data. In this case, the tool will return a URI that can be subscribed to or fetched by the client:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;resource_link&quot;,
  &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
  &quot;name&quot;: &quot;main.rs&quot;,
  &quot;description&quot;: &quot;Primary application entry point&quot;,
  &quot;mimeType&quot;: &quot;text/x-rust&quot;
}</code></pre><p>资源链接支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resource links support the same Resource annotations as regular resources to help clients understand how to use them.</p></details><p><strong>提示</strong></p><p>工具返回的资源链接不能保证在一项 <code>resources/list</code> 请求的结果中出现。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource links returned by tools are not guaranteed to appear in the results of a \`resources/list\` request.</p></details><h4 id="嵌入资源" tabindex="-1">嵌入资源 <a class="header-anchor" href="#嵌入资源" aria-label="Permalink to &quot;嵌入资源&quot;">​</a></h4><p>资源 可以 被嵌入，以使用合适的URI方案提供附加上下文或数据。 使用嵌入式资源的服务器 应该 执行 <code>resources</code> 能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resources MAY be embedded to provide additional context or data using a suitable URI scheme. Servers that use embedded resources SHOULD implement the \`resources\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;resource&quot;,
  &quot;resource&quot;: {
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
    &quot;mimeType&quot;: &quot;text/x-rust&quot;,
    &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
  },
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;, &quot;assistant&quot;],
    &quot;priority&quot;: 0.7,
    &quot;lastModified&quot;: &quot;2025-05-03T14:30:00Z&quot;
  }
}</code></pre><p>嵌入资源支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Embedded resources support the same Resource annotations as regular resources to help clients understand how to use them.</p></details><h4 id="结构化内容" tabindex="-1">结构化内容 <a class="header-anchor" href="#结构化内容" aria-label="Permalink to &quot;结构化内容&quot;">​</a></h4><p>结构化内容作为JSON值在结果的 <code>structuredContent</code> 字段返回。 它可以是任意 JSON 值（对象、数组、字符串、数字、布尔值或 null）。若工具定义了 <code>outputSchema</code>，该值必须符合相应定义。</p><details class="mcp-en"><summary>英文对照</summary><p>Structured content is returned as a JSON value in the \`structuredContent\` field of a result. This can be any JSON value (object, array, string, number, boolean, or null) that conforms to the tool&#39;s \`outputSchema\` if one is defined.</p></details><p>对于向后兼容性，一个返回结构化内容 应该 的工具，也返回一个文本连接块中序列化的JSON.</p><details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, a tool that returns structured content SHOULD also return the serialized JSON in a TextContent block.</p></details><p><strong>说明</strong></p><p><code>structuredContent</code> 是服务器生成的结果数据，与LLM&quot;结构化输出&quot;(schema-contracted model generation)无关。</p><details class="mcp-en"><summary>英文对照</summary><p>\`structuredContent\` is server-produced result data and is unrelated to LLM &quot;structured outputs&quot; (schema-constrained model generation).</p></details><h4 id="输出schema" tabindex="-1">输出Schema <a class="header-anchor" href="#输出schema" aria-label="Permalink to &quot;输出Schema&quot;">​</a></h4><p>工具还可以提供一种产出计划，用于验证结构化结果。 如果提供产出计划：</p><details class="mcp-en"><summary>英文对照</summary><p>Tools may also provide an output schema for validation of structured results. If an output schema is provided:</p></details><ul><li>服务器 必须 提供符合这个计划的结构化结果。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST provide structured results that conform to this schema.</p></details><ul><li>客户 应该 对照这一计划验证结构化结果。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Clients SHOULD validate structured results against this schema.</p></details><p>带有输出图案的示例工具：</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool with output schema:</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;get_weather_data&quot;,
  &quot;title&quot;: &quot;Weather Data Retriever&quot;,
  &quot;description&quot;: &quot;Get current weather data for a location&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;location&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;City name or zip code&quot;
      }
    },
    &quot;required&quot;: [&quot;location&quot;]
  },
  &quot;outputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;temperature&quot;: {
        &quot;type&quot;: &quot;number&quot;,
        &quot;description&quot;: &quot;Temperature in celsius&quot;
      },
      &quot;conditions&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;Weather conditions description&quot;
      },
      &quot;humidity&quot;: {
        &quot;type&quot;: &quot;number&quot;,
        &quot;description&quot;: &quot;Humidity percentage&quot;
      }
    },
    &quot;required&quot;: [&quot;temperature&quot;, &quot;conditions&quot;, &quot;humidity&quot;]
  }
}</code></pre><p>此工具的示例有效响应：</p><details class="mcp-en"><summary>英文对照</summary><p>Example valid response for this tool:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 5,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;{\\&quot;temperature\\&quot;: 22.5, \\&quot;conditions\\&quot;: \\&quot;Partly cloudy\\&quot;, \\&quot;humidity\\&quot;: 65}&quot;
      }
    ],
    &quot;structuredContent&quot;: {
      &quot;temperature&quot;: 22.5,
      &quot;conditions&quot;: &quot;Partly cloudy&quot;,
      &quot;humidity&quot;: 65
    }
  }
}</code></pre><p>带有数组输出图的示例工具：</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool with array output schema:</p></details><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;list_users&quot;,
  &quot;title&quot;: &quot;User List&quot;,
  &quot;description&quot;: &quot;Returns a list of all users&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {}
  },
  &quot;outputSchema&quot;: {
    &quot;type&quot;: &quot;array&quot;,
    &quot;items&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;id&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;name&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;email&quot;: { &quot;type&quot;: &quot;string&quot; }
      },
      &quot;required&quot;: [&quot;id&quot;, &quot;name&quot;, &quot;email&quot;]
    }
  }
}</code></pre><p>数组输出工具的示例有效响应：</p><details class="mcp-en"><summary>英文对照</summary><p>Example valid response for a tool with array output:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 6,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Found 2 users: Alice (alice@example.com) and Bob (bob@example.com).&quot;
      }
    ],
    &quot;structuredContent&quot;: [
      { &quot;id&quot;: &quot;1&quot;, &quot;name&quot;: &quot;Alice&quot;, &quot;email&quot;: &quot;alice@example.com&quot; },
      { &quot;id&quot;: &quot;2&quot;, &quot;name&quot;: &quot;Bob&quot;, &quot;email&quot;: &quot;bob@example.com&quot; }
    ]
  }
}</code></pre><p>提供产出计划有助于客户和法学硕士了解和适当处理结构化工具产出，方法是：</p><details class="mcp-en"><summary>英文对照</summary><p>Providing an output schema helps clients and LLMs understand and properly handle structured tool outputs by:</p></details><ul><li>使答复得到严格的计划验证</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enabling strict schema validation of responses</p></details><ul><li>提供类型的信息，以便更好地与编程语言相结合</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Providing type information for better integration with programming languages</p></details><ul><li>指导客户和法学硕士正确分析并使用返回的数据</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Guiding clients and LLMs to properly parse and utilize the returned data</p></details><ul><li>支持更好的文献和开发者经验</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Supporting better documentation and developer experience</p></details><h3 id="示马示例" tabindex="-1">示马示例 <a class="header-anchor" href="#示马示例" aria-label="Permalink to &quot;示马示例&quot;">​</a></h3><h4 id="默认2020-12-计划工具" tabindex="-1">默认2020-12 计划工具： <a class="header-anchor" href="#默认2020-12-计划工具" aria-label="Permalink to &quot;默认2020-12 计划工具：&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;calculate_sum&quot;,
  &quot;description&quot;: &quot;Add two numbers&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;a&quot;: { &quot;type&quot;: &quot;number&quot; },
      &quot;b&quot;: { &quot;type&quot;: &quot;number&quot; }
    },
    &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;]
  }
}</code></pre><h4 id="带有明确草案07计划的工具" tabindex="-1">带有明确草案07计划的工具： <a class="header-anchor" href="#带有明确草案07计划的工具" aria-label="Permalink to &quot;带有明确草案07计划的工具：&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;calculate_sum&quot;,
  &quot;description&quot;: &quot;Add two numbers&quot;,
  &quot;inputSchema&quot;: {
    &quot;$schema&quot;: &quot;http://json-schema.org/draft-07/schema#&quot;,
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;a&quot;: { &quot;type&quot;: &quot;number&quot; },
      &quot;b&quot;: { &quot;type&quot;: &quot;number&quot; }
    },
    &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;]
  }
}</code></pre><h4 id="无参数的工具" tabindex="-1">无参数的工具： <a class="header-anchor" href="#无参数的工具" aria-label="Permalink to &quot;无参数的工具：&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;name&quot;: &quot;get_current_time&quot;,
  &quot;description&quot;: &quot;Returns the current server time&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;additionalProperties&quot;: false
  }
}</code></pre><h2 id="状态工具" tabindex="-1">状态工具 <a class="header-anchor" href="#状态工具" aria-label="Permalink to &quot;状态工具&quot;">​</a></h2><p><strong>说明</strong></p><p>本节为工具设计非规范性指导。 协议中没有状态手柄的概念;从线条的角度来说，一个手柄是工具结果中的普通字符串，以及一个普通的参数到后续的工具调用。</p><details class="mcp-en"><summary>英文对照</summary><p>This section is non-normative guidance for tool design. The protocol has no concept of a state handle; from the wire&#39;s perspective a handle is an ordinary string in a tool result and an ordinary argument to subsequent tool calls.</p></details><p>MCP 没有协议级会话，因此服务器不能依赖默认的每连接状态将一个工具调用连接到下一个。 需要保持状态的服务器跨调用——购物车，打开浏览器上下文，数据库交易——应该通过从创建工具返回一个明确的手柄，并接受这个手柄作为后续调用的论据来完成。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP has no protocol-level session, so a server cannot rely on implicit per-connection state to relate one tool call to the next. Servers that need to maintain state across calls — a shopping cart, an open browser context, a database transaction — should do so by returning an explicit handle from a creation tool and accepting that handle as an argument on subsequent calls.</p></details><p>例如，管理购物车的服务器可能会暴露：</p><details class="mcp-en"><summary>英文对照</summary><p>For example, a server that manages a shopping cart might expose:</p></details><p><em>jsonc</em></p><pre><code>// → tools/call
{ &quot;name&quot;: &quot;create_basket&quot;, &quot;arguments&quot;: {} }

// ← result
{
  &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Created basket bsk_a1b2c3&quot; }],
  &quot;structuredContent&quot;: { &quot;basket_id&quot;: &quot;bsk_a1b2c3&quot; }
}

// → tools/call
{
  &quot;name&quot;: &quot;add_item&quot;,
  &quot;arguments&quot;: { &quot;basket_id&quot;: &quot;bsk_a1b2c3&quot;, &quot;sku&quot;: &quot;...&quot; }
}</code></pre><p>该模型负责将 <code>basket_id</code> 向前推;服务器将车厢内容存储在该键下，并在每次调用中查找。</p><details class="mcp-en"><summary>英文对照</summary><p>The model is responsible for carrying \`basket_id\` forward; the server stores the cart contents under that key and looks them up on each call.</p></details><p>服务器在设计手柄时应考虑：</p><details class="mcp-en"><summary>英文对照</summary><p>When designing handles, servers should consider:</p></details><ul><li>授权。 对于认证的服务器，一个手柄是名称，而不是能力。 服务器应当验证每个调用上对接机柄的调用者授权。 对于未经认证的服务器，在操作柄必然是无记名符号的地方，它应该用足够的 (例如UUIDv4)生成，并赋予一个有限定的寿命。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Authorization. For authenticated servers, a handle is a name, not a capability. The server should validate the caller&#39;s authorization against the handle on every call. For unauthenticated servers, where the handle is necessarily a bearer token, it should be generated with sufficient entropy (e.g., a UUIDv4) and given a bounded lifetime.</p></details><p>-不透明 处理编码内部结构邀请解析或猜测;不透明的标识符不。</p><details class="mcp-en"><summary>英文对照</summary><p>- Opacity. Handles that encode internal structure invite parsing or guessing; opaque identifiers do not.</p></details><ul><li>一辈子 因为处理比任何单一连接都活性强，所以服务器的保存政策应该在创建工具的描述中说明(例如&quot;baskets在24小时的不活动后过期&quot;)，所以模型在决定创建状态时可以看见。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Lifetime. Because handles outlive any single connection, the server&#39;s retention policy should be stated in the creation tool&#39;s description (e.g., &quot;baskets expire after 24 hours of inactivity&quot;) so the model can see it when deciding to create state.</p></details><ul><li>过期错误。 调用一个过期或未知的手柄，应该返回一个工具执行错误，这样模型就可以通过创建新的工具来恢复。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Expiry errors. A call against an expired or unknown handle should return a tool execution error that says so, so the model can recover by creating a new one.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>工具使用两种错误报告机制：</p><details class="mcp-en"><summary>英文对照</summary><p>Tools use two error reporting mechanisms:</p></details><ol><li>协议错误表明，请求结构本身存在问题，即模型不太可能能够修复：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors indicate issues with the request structure itself that models are less likely to be able to fix:</p></details><ul><li>未知工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Unknown tool</p></details><ul><li>错误的请求(不符合CallTooleresh chema的要求)</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Malformed requests (requests that fail to satisfy CallToolRequest schema)</p></details><ul><li>服务器错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Server errors</p></details><p>以标准 JSON-RPC 错误返回：</p><details class="mcp-en"><summary>英文对照</summary><p>They are returned as standard JSON-RPC errors:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Unknown tool: invalid_tool_name&quot;
  }
}</code></pre><ol start="2"><li>工具执行错误包含可操作反馈，语言模型可以用来自我更正，并使用调整参数重试：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors contain actionable feedback that language models can use to self-correct and retry with adjusted parameters:</p></details><ul><li>API失败</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- API failures</p></details><ul><li>输入验证错误(例如格式错误、值超出范围)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Input validation errors (e.g., date in wrong format, value out of range)</p></details><ul><li>商业逻辑错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Business logic errors</p></details><p>报告内容为工具结果 <code>isError: true</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>They are reported in tool results with \`isError: true\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Invalid departure date: must be in the future. Current date is 08/08/2025.&quot;
      }
    ],
    &quot;isError&quot;: true
  }
}</code></pre><p>客户端 可以 为语言模型提供协议错误，尽管这些错误不太可能导致成功恢复。 客户端 应该 为语言模型提供工具执行错误，以进行自我更正。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients MAY provide protocol errors to language models, though these are less likely to result in successful recovery. Clients SHOULD provide tool execution errors to language models to enable self-correction.</p></details><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>服务器 必须 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST:</p></details><ul><li>验证所有工具输入</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all tool inputs</p></details><ul><li>实施适当的出入控制</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement proper access controls</p></details><ul><li>使用限制费率的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Rate limit tool invocations</p></details><ul><li>使工具产出具有安全性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Sanitize tool outputs</p></details><ol start="2"><li>客户端 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details><ul><li>迅速要求用户确认敏感业务</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prompt for user confirmation on sensitive operations</p></details><p>-在调用服务器前向用户显示工具输入，以避免恶意或意外数据过滤</p><details class="mcp-en"><summary>英文对照</summary><p>- Show tool inputs to the user before calling the server, to avoid malicious or accidental data exfiltration</p></details><p>-在传递到 LLM 之前验证工具结果</p><details class="mcp-en"><summary>英文对照</summary><p>- Validate tool results before passing to LLM</p></details><p>-在验证工具输入和产出时遵守 <code>$ref</code> 号决议要求，对照 <code>inputSchema</code> 和 <code>outputSchema</code></p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Follow the \`$ref\` resolution requirements when validating tool inputs and outputs against \`inputSchema\` and \`outputSchema\`</p></details><ul><li>执行工具调用的超时程序</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement timeouts for tool calls</p></details><ul><li>用于审计目的的日志工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Log tool usage for audit purposes</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,351)])])}const q=t(u,[["render",n]]);export{d as __pageData,q as default};
