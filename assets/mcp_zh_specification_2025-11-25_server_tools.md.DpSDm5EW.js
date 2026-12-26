import{_ as e,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"工具（Tools）","description":"","frontmatter":{"title":"工具（Tools）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-11-25/server/tools.md","filePath":"mcp/zh/specification/2025-11-25/server/tools.md"}'),u={name:"mcp/zh/specification/2025-11-25/server/tools.md"};function r(n,t,l,i,p,m){return o(),a("div",null,[...t[0]||(t[0]=[s(`<h1 id="工具-tools" tabindex="-1">工具（Tools） <a class="header-anchor" href="#工具-tools" aria-label="Permalink to &quot;工具（Tools）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-11-25 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/server/tools.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Tools</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议允许服务器向语言模型提供工具。模型通过工具与外部系统交互，例如查询数据库、调用 API 或执行计算。每个工具都有名称和描述其结构的元数据。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) allows servers to expose tools that can be invoked by language models. Tools enable models to interact with external systems, such as querying databases, calling APIs, or performing computations. Each tool is uniquely identified by a name and includes metadata describing its schema.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 工具由模型控制。语言模型可以根据对上下文的理解和用户提示，自动发现并调用工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Tools in MCP are designed to be model-controlled, meaning that the language model can discover and invoke tools automatically based on its contextual understanding and the user&#39;s prompts.</p></details><p>各实现仍可选择适合自身的交互界面来提供工具。协议没有规定唯一的用户交互模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose tools through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><p><strong>警告</strong></p><p>出于安全和信任考虑，应该始终让人参与决策，并允许用户拒绝工具调用。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny tool invocations.</p></details><p>应用程序应该做到以下几点。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details><ul><li>明确展示哪些工具对 AI 模型可用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes clear which tools are being exposed to the AI model</p></details><ul><li>工具使用过程中提供清晰可见的提示。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Insert clear visual indicators when tools are invoked</p></details><ul><li>操作前向用户请求确认，确保用户参与决策。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Present confirmation prompts to the user for operations, to ensure a human is in the loop</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>提供工具的服务器必须声明 <code>tools</code> 能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support tools MUST declare the \`tools\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;tools&quot;: {
      &quot;listChanged&quot;: true
    }
  }
}</code></pre><p><code>listChanged</code> 表示服务器是否会在可用工具列表发生变化时发出通知。</p><details class="mcp-en"><summary>英文对照</summary><p>\`listChanged\` indicates whether the server will emit notifications when the list of available tools changes.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出工具" tabindex="-1">列出工具 <a class="header-anchor" href="#列出工具" aria-label="Permalink to &quot;列出工具&quot;">​</a></h3><p>为了发现可用的工具，客户端发送一个 <code>tools/list</code> 请求。 此操作支持 pagination.</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/utilities/pagination.html">分页</a></p><details class="mcp-en"><summary>英文对照</summary><p>To discover available tools, clients send a \`tools/list\` request. This operation supports pagination.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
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
        ],
        &quot;execution&quot;: {
          &quot;taskSupport&quot;: &quot;optional&quot;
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
    Server--&gt;&gt;Client: Updated tools</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="工具" tabindex="-1">工具 <a class="header-anchor" href="#工具" aria-label="Permalink to &quot;工具&quot;">​</a></h3><p>工具定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A tool definition includes:</p></details><ul><li><code>name</code> :工具的独特标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: Unique identifier for the tool</p></details><ul><li><code>title</code> :工具的可选人读名，用于展示目的。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`title\`: Optional human-readable name of the tool for display purposes.</p></details><ul><li><code>description</code> :功能的可人读描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Human-readable description of functionality</p></details><ul><li><code>icons</code> :在用户界面中显示的可选图标阵列</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`icons\`: Optional array of icons for display in user interfaces</p></details><ul><li><code>inputSchema</code> : JSON Schema 界定预期参数</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`inputSchema\`: JSON Schema defining expected parameters</p></details><ul><li>遵循 JSON Schema 使用准则</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details><p>-如果不存在 <code>$schema</code> 字段，默认为2020-12</p><details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no \`$schema\` field is present</p></details><ul><li>必须 是一个有效的 JSON Schema 对象(不是 <code>null</code> )</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- MUST be a valid JSON Schema object (not \`null\`)</p></details><p>-对于没有参数的工具，使用其中一种有效的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>- For tools with no parameters, use one of these valid approaches:</p></details><ul><li><code>{ &quot;type&quot;: &quot;object&quot;, &quot;additionalProperties&quot;: false }</code> -建议：明确只接受空物体</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{ &quot;type&quot;: &quot;object&quot;, &quot;additionalProperties&quot;: false }\` - Recommended: explicitly accepts only empty objects</p></details><ul><li><code>{ &quot;type&quot;: &quot;object&quot; }</code> - 接受任何对象(包括带有属性)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`{ &quot;type&quot;: &quot;object&quot; }\` - accepts any object (including with properties)</p></details><ul><li><code>outputSchema</code> :可选 JSON Schema 定义预期输出结构</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`outputSchema\`: Optional JSON Schema defining expected output structure</p></details><ul><li>遵循 JSON Schema 使用准则</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Follows the JSON Schema usage guidelines</p></details><p>-如果不存在 <code>$schema</code> 字段，默认为2020-12</p><details class="mcp-en"><summary>英文对照</summary><p>- Defaults to 2020-12 if no \`$schema\` field is present</p></details><ul><li><code>annotations</code> :描述工具行为的可选属性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`annotations\`: Optional properties describing tool behavior</p></details><ul><li><code>execution</code> :描述与执行相关的属性的可选对象</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`execution\`: Optional object describing execution-related properties</p></details><ul><li><code>taskSupport</code> :指出此工具是否支持任务强化执行。 值： <code>&quot;forbidden&quot;</code> (默认), <code>&quot;optional&quot;</code> ，或 <code>&quot;required&quot;</code></li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/basic/utilities/tasks.html">任务</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`taskSupport\`: Indicates whether this tool supports task-augmented execution. Values: \`&quot;forbidden&quot;\` (default), \`&quot;optional&quot;\`, or \`&quot;required&quot;\`</p></details><p><strong>警告</strong></p><p>对于信任和安全性，客户端 必须 认为工具说明除非来自信任的服务器，否则是不信任的。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, clients MUST consider tool annotations to be untrusted unless they come from trusted servers.</p></details><h4 id="工具名称" tabindex="-1">工具名称 <a class="header-anchor" href="#工具名称" aria-label="Permalink to &quot;工具名称&quot;">​</a></h4><ul><li>工具名称 应该 长度在1到128个字符之间(包含).</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be between 1 and 128 characters in length (inclusive).</p></details><ul><li>工具名称 应该 被视为对案件有敏感认识。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be considered case-sensitive.</p></details><ul><li>应该 是唯一允许使用的字符：大写和小写ASCII字母(A-Z, a-z)，数字(0-9)，下划线(QQ)，连字符(-)，和点(.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The following SHOULD be the only allowed characters: uppercase and lowercase ASCII letters (A-Z, a-z), digits (0-9), underscore (\\_), hyphen (-), and dot (.)</p></details><ul><li>工具名称 不应 包含空格，逗号，或其他特殊字符。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD NOT contain spaces, commas, or other special characters.</p></details><ul><li>工具名称 应该 在服务器内是独一无二的。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Tool names SHOULD be unique within a server.</p></details><ul><li>示例有效工具名称：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Example valid tool names:</p></details><ul><li>获取用户</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- getUser</p></details><ul><li>数据输出_v2</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- DATA_EXPORT_v2</p></details><ul><li>管理工具列表</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- admin.tools.list</p></details><h3 id="工具结果" tabindex="-1">工具结果 <a class="header-anchor" href="#工具结果" aria-label="Permalink to &quot;工具结果&quot;">​</a></h3><p>工具结果可能包含结构化或非结构化的内容。</p><p><a href="https://modelcontextprotocol.io/specification/2025-11-25/server/tools#structured-content" target="_blank" rel="noreferrer">structured</a></p><details class="mcp-en"><summary>英文对照</summary><p>Tool results may contain structured or unstructured content.</p></details><p>unstructive 内容在结果的 <code>content</code> 字段中返回，并可以包含不同类型多内容项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Unstructured content is returned in the \`content\` field of a result, and can contain multiple content items of different types:</p></details><p><strong>说明</strong></p><p>所有内容类型(文本，图像，音频，资源链接，以及嵌入式资源)都支持可选说明，提供关于受众，优先级，修改时间的元数据。 这是资源和提示所用的相同的注释格式。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>All content types (text, image, audio, resource links, and embedded resources) support optional annotations that provide metadata about audience, priority, and modification times. This is the same annotation format used by resources and prompts.</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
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
}</code></pre><h4 id="资源链接" tabindex="-1">资源链接 <a class="header-anchor" href="#资源链接" aria-label="Permalink to &quot;资源链接&quot;">​</a></h4><p>一个工具 可以 返回到资源链接，以提供额外上下文或数据。 在这种情况下，工具会返回一个可以被客户端订阅或获取的URI:</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>A tool MAY return links to Resources, to provide additional context or data. In this case, the tool will return a URI that can be subscribed to or fetched by the client:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;resource_link&quot;,
  &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
  &quot;name&quot;: &quot;main.rs&quot;,
  &quot;description&quot;: &quot;Primary application entry point&quot;,
  &quot;mimeType&quot;: &quot;text/x-rust&quot;
}</code></pre><p>资源链接支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resource links support the same Resource annotations as regular resources to help clients understand how to use them.</p></details><p><strong>提示</strong></p><p>工具返回的资源链接不能保证在一项 <code>resources/list</code> 请求的结果中出现。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource links returned by tools are not guaranteed to appear in the results of a \`resources/list\` request.</p></details><h4 id="嵌入资源" tabindex="-1">嵌入资源 <a class="header-anchor" href="#嵌入资源" aria-label="Permalink to &quot;嵌入资源&quot;">​</a></h4><p>资源 可以 被嵌入，以使用合适的URI方案提供附加上下文或数据。 使用嵌入式资源的服务器 应该 执行 <code>resources</code> 能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resources MAY be embedded to provide additional context or data using a suitable URI scheme. Servers that use embedded resources SHOULD implement the \`resources\` capability:</p></details><p><em>json</em></p><pre><code>{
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
}</code></pre><p>嵌入资源支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Embedded resources support the same Resource annotations as regular resources to help clients understand how to use them.</p></details><h4 id="结构化内容" tabindex="-1">结构化内容 <a class="header-anchor" href="#结构化内容" aria-label="Permalink to &quot;结构化内容&quot;">​</a></h4><p>结构化内容在结果的 <code>structuredContent</code> 字段作为JSON对象返回。</p><details class="mcp-en"><summary>英文对照</summary><p>Structured content is returned as a JSON object in the \`structuredContent\` field of a result.</p></details><p>对于向后兼容性，一个返回结构化内容 应该 的工具，也返回一个文本连接块中序列化的JSON.</p><details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, a tool that returns structured content SHOULD also return the serialized JSON in a TextContent block.</p></details><p><strong>说明</strong></p><p><code>structuredContent</code> 是服务器生成的结果数据，与LLM&quot;结构化输出&quot;(schema-contracted model generation)无关。</p><details class="mcp-en"><summary>英文对照</summary><p>\`structuredContent\` is server-produced result data and is unrelated to LLM &quot;structured outputs&quot; (schema-constrained model generation).</p></details><h4 id="输出schema" tabindex="-1">输出Schema <a class="header-anchor" href="#输出schema" aria-label="Permalink to &quot;输出Schema&quot;">​</a></h4><p>工具还可以提供一种产出计划，用于验证结构化结果。 如果提供产出计划：</p><details class="mcp-en"><summary>英文对照</summary><p>Tools may also provide an output schema for validation of structured results. If an output schema is provided:</p></details><ul><li>服务器 必须 提供符合这个计划的结构化结果。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST provide structured results that conform to this schema.</p></details><ul><li>客户 应该 对照这一计划验证结构化结果。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Clients SHOULD validate structured results against this schema.</p></details><p>带有输出图案的示例工具：</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool with output schema:</p></details><p><em>json</em></p><pre><code>{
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
}</code></pre><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>工具使用两种错误报告机制：</p><details class="mcp-en"><summary>英文对照</summary><p>Tools use two error reporting mechanisms:</p></details><ol><li>协议错误：标准 JSON-RPC 对于诸如以下的问题错误：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Protocol Errors: Standard JSON-RPC errors for issues like:</p></details><ul><li>未知的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Unknown tools</p></details><ul><li>错误的请求(不符合CallTooleresh chema的要求)</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Malformed requests (requests that fail to satisfy CallToolRequest schema)</p></details><ul><li>服务器错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Server errors</p></details><ol start="2"><li>工具执行错误：与 <code>isError: true</code> 一起在工具结果中报告：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors: Reported in tool results with \`isError: true\`:</p></details><ul><li>API失败</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- API failures</p></details><ul><li>输入验证错误(例如格式错误、值超出范围)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Input validation errors (e.g., date in wrong format, value out of range)</p></details><ul><li>商业逻辑错误</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Business logic errors</p></details><p>工具执行错误包含可操作反馈，语言模型可以用来自我校正，并用调整的参数重试。 协议错误表明请求结构本身存在问题，模型不太可能能够修复。 客户端 应该 为语言模型提供工具执行错误，以进行自我更正。 客户端 可以 为语言模型提供协议错误，尽管这些错误不太可能导致成功恢复。</p><details class="mcp-en"><summary>英文对照</summary><p>Tool Execution Errors contain actionable feedback that language models can use to self-correct and retry with adjusted parameters. Protocol Errors indicate issues with the request structure itself that models are less likely to be able to fix. Clients SHOULD provide tool execution errors to language models to enable self-correction. Clients MAY provide protocol errors to language models, though these are less likely to result in successful recovery.</p></details><p>协议示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example protocol error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Unknown tool: invalid_tool_name&quot;
  }
}</code></pre><p>示例工具执行错误( 输入验证):</p><details class="mcp-en"><summary>英文对照</summary><p>Example tool execution error (input validation):</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;result&quot;: {
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Invalid departure date: must be in the future. Current date is 08/08/2025.&quot;
      }
    ],
    &quot;isError&quot;: true
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>服务器 必须 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST:</p></details><ul><li>验证所有工具输入</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all tool inputs</p></details><ul><li>实施适当的出入控制</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement proper access controls</p></details><ul><li>使用限制费率的工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Rate limit tool invocations</p></details><ul><li>使工具产出具有安全性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Sanitize tool outputs</p></details><ol start="2"><li>客户端 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details><ul><li>迅速要求用户确认敏感业务</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prompt for user confirmation on sensitive operations</p></details><p>-在调用服务器前向用户显示工具输入，以避免恶意或意外数据过滤</p><details class="mcp-en"><summary>英文对照</summary><p>- Show tool inputs to the user before calling the server, to avoid malicious or accidental data exfiltration</p></details><p>-在传递到 LLM 之前验证工具结果</p><details class="mcp-en"><summary>英文对照</summary><p>- Validate tool results before passing to LLM</p></details><ul><li>执行工具调用的超时程序</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement timeouts for tool calls</p></details><ul><li>用于审计目的的日志工具</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Log tool usage for audit purposes</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,261)])])}const q=e(u,[["render",r]]);export{d as __pageData,q as default};
