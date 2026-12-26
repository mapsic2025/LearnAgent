import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"工具（Tools）","description":"","frontmatter":{"title":"工具（Tools）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-03-26/server/tools.md","filePath":"mcp/zh/specification/2025-03-26/server/tools.md"}'),l={name:"mcp/zh/specification/2025-03-26/server/tools.md"};function r(n,e,i,u,p,m){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="工具-tools" tabindex="-1">工具（Tools） <a class="header-anchor" href="#工具-tools" aria-label="Permalink to &quot;工具（Tools）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-03-26 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/server/tools.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Tools</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议允许服务器向语言模型提供工具。模型通过工具与外部系统交互，例如查询数据库、调用 API 或执行计算。每个工具都有名称和描述其结构的元数据。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows servers to expose tools that can be invoked by language models. Tools enable models to interact with external systems, such as querying databases, calling APIs, or performing computations. Each tool is uniquely identified by a name and includes metadata describing its schema.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 工具由模型控制。语言模型可以根据对上下文的理解和用户提示，自动发现并调用工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools in MCP are designed to be model-controlled, meaning that the language model can discover and invoke tools automatically based on its contextual understanding and the user&#39;s prompts.</p></details><p>各实现仍可选择适合自身的交互界面来提供工具。协议没有规定唯一的用户交互模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose tools through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><p><strong>警告</strong></p><p>出于安全和信任考虑，应该始终让人参与决策，并允许用户拒绝工具调用。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny tool invocations.</p></details><p>应用程序应该做到以下几点。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details><ul><li>明确展示哪些工具对 AI 模型可用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes clear which tools are being exposed to the AI model</p></details><ul><li>工具使用过程中提供清晰可见的提示。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Insert clear visual indicators when tools are invoked</p></details><ul><li>操作前向用户请求确认，确保用户参与决策。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Present confirmation prompts to the user for operations, to ensure a human is in the loop</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>提供工具的服务器必须声明 <code>tools</code> 能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support tools MUST declare the \`tools\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;tools&quot;: {
      &quot;listChanged&quot;: true
    }
  }
}</code></pre><p><code>listChanged</code> 表示服务器是否会在可用工具列表发生变化时发出通知。</p><details class="mcp-en"><summary>英文对照</summary><p>\`listChanged\` indicates whether the server will emit notifications when the list of available tools changes.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出工具" tabindex="-1">列出工具 <a class="header-anchor" href="#列出工具" aria-label="Permalink to &quot;列出工具&quot;">​</a></h3><p>为了发现可用的工具，客户端发送一个 <code>tools/list</code> 请求。 此操作支持 pagination.</p><p><a href="/LearnAgent/mcp/zh/specification/2025-03-26/server/utilities/pagination.html">分页</a></p><details class="mcp-en"><summary>英文对照</summary><p>To discover available tools, clients send a \`tools/list\` request. This operation supports pagination.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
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
    &quot;tools&quot;: [
      {
        &quot;name&quot;: &quot;get_weather&quot;,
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
        }
      }
    ],
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;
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
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Current weather in New York:\\nTemperature: 72°F\\nConditions: Partly cloudy&quot;
      }
    ],
    &quot;isError&quot;: false
  }
}</code></pre><h3 id="已更改的通知" tabindex="-1">已更改的通知 <a class="header-anchor" href="#已更改的通知" aria-label="Permalink to &quot;已更改的通知&quot;">​</a></h3><p>工具清单变化时，已声明 <code>listChanged</code> 能力的服务器应该发送通知。</p><details class="mcp-en"><summary>英文对照</summary><p>When the list of available tools changes, servers that declared the \`listChanged\` capability SHOULD send a notification:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/tools/list_changed&quot;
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

    Note over Client,Server: Updates
    Server--)Client: tools/list_changed
    Client-&gt;&gt;Server: tools/list
    Server--&gt;&gt;Client: Updated tools</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="工具" tabindex="-1">工具 <a class="header-anchor" href="#工具" aria-label="Permalink to &quot;工具&quot;">​</a></h3><p>工具定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A tool definition includes:</p></details><ul><li><code>name</code> :工具的独特标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: Unique identifier for the tool</p></details><ul><li><code>description</code> :功能的可人读描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Human-readable description of functionality</p></details><ul><li><code>inputSchema</code> : JSON Schema 界定预期参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`inputSchema\`: JSON Schema defining expected parameters</p></details><ul><li><code>annotations</code> :描述工具行为的可选属性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`annotations\`: optional properties describing tool behavior</p></details><p><strong>警告</strong></p><p>对于信任和安全性，客户端 必须 认为工具说明除非来自信任的服务器，否则是不信任的。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, clients MUST consider tool annotations to be untrusted unless they come from trusted servers.</p></details><h3 id="工具结果" tabindex="-1">工具结果 <a class="header-anchor" href="#工具结果" aria-label="Permalink to &quot;工具结果&quot;">​</a></h3><p>工具结果可以包含不同类型内容的多个项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Tool results can contain multiple content items of different types:</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;text&quot;,
  &quot;text&quot;: &quot;Tool result text&quot;
}</code></pre><h4 id="图像内容" tabindex="-1">图像内容 <a class="header-anchor" href="#图像内容" aria-label="Permalink to &quot;图像内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;image&quot;,
  &quot;data&quot;: &quot;base64-encoded-data&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;
}</code></pre><h4 id="音频内容" tabindex="-1">音频内容 <a class="header-anchor" href="#音频内容" aria-label="Permalink to &quot;音频内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;audio&quot;,
  &quot;data&quot;: &quot;base64-encoded-audio-data&quot;,
  &quot;mimeType&quot;: &quot;audio/wav&quot;
}</code></pre><h4 id="嵌入资源" tabindex="-1">嵌入资源 <a class="header-anchor" href="#嵌入资源" aria-label="Permalink to &quot;嵌入资源&quot;">​</a></h4><p>资源 可以 被嵌入，以提供额外上下文或数据，隐藏在客户端稍后可以订阅或再次获取的 URI 后面：</p><p><a href="/LearnAgent/mcp/zh/specification/2025-03-26/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resources MAY be embedded, to provide additional context or data, behind a URI that can be subscribed to or fetched again by the client later:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;resource&quot;,
  &quot;resource&quot;: {
    &quot;uri&quot;: &quot;resource://example&quot;,
    &quot;mimeType&quot;: &quot;text/plain&quot;,
    &quot;text&quot;: &quot;Resource content&quot;
  }
}</code></pre><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>工具使用两种错误报告机制：</p><details class="mcp-en"><summary>英文对照</summary><p>Tools use two error reporting mechanisms:</p></details><ol><li>协议错误：标准 JSON-RPC 对于诸如以下的问题错误：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors: Standard JSON-RPC errors for issues like:</p></details><ul><li>未知的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Unknown tools</p></details><ul><li>无效的参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Invalid arguments</p></details><ul><li>服务器错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Server errors</p></details><ol start="2"><li>工具执行错误：与 <code>isError: true</code> 一起在工具结果中报告：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors: Reported in tool results with \`isError: true\`:</p></details><ul><li>API失败</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- API failures</p></details><ul><li>无效的输入数据</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Invalid input data</p></details><ul><li>商业逻辑错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Business logic errors</p></details><p>协议示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example protocol error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Unknown tool: invalid_tool_name&quot;
  }
}</code></pre><p>示例工具执行错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool execution error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;result&quot;: {
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Failed to fetch weather data: API rate limit exceeded&quot;
      }
    ],
    &quot;isError&quot;: true
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>服务器 必须 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST:</p></details><ul><li>验证所有工具输入</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all tool inputs</p></details><ul><li>实施适当的出入控制</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement proper access controls</p></details><ul><li>使用限制费率的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Rate limit tool invocations</p></details><ul><li>使工具产出具有安全性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Sanitize tool outputs</p></details><ol start="2"><li>客户端 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details><ul><li>迅速要求用户确认敏感业务</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prompt for user confirmation on sensitive operations</p></details><p>-在调用服务器前向用户显示工具输入，以避免恶意或意外数据过滤</p><details class="mcp-en"><summary>英文对照</summary><p>- Show tool inputs to the user before calling the server, to avoid malicious or accidental data exfiltration</p></details><p>-在传递到 LLM 之前验证工具结果</p><details class="mcp-en"><summary>英文对照</summary><p>- Validate tool results before passing to LLM</p></details><ul><li>执行工具调用的超时程序</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement timeouts for tool calls</p></details><ul><li>用于审计目的的日志工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Log tool usage for audit purposes</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,145)])])}const q=t(l,[["render",r]]);export{d as __pageData,q as default};
