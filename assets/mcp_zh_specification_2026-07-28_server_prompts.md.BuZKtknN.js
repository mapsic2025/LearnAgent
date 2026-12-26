import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"提示模板（Prompts）","description":"","frontmatter":{"title":"提示模板（Prompts）","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/specification/2026-07-28/server/prompts.md","filePath":"mcp/zh/specification/2026-07-28/server/prompts.md"}'),r={name:"mcp/zh/specification/2026-07-28/server/prompts.md"};function n(i,e,p,l,u,m){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="提示模板-prompts" tabindex="-1">提示模板（Prompts） <a class="header-anchor" href="#提示模板-prompts" aria-label="Permalink to &quot;提示模板（Prompts）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/prompts.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Prompts</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为服务器向客户端曝光即时模板提供了标准化的方法。 提示让服务器能够提供结构化的信息和指令，用于与语言模型的互动。 客户端可以发现可用的提示，检索其内容，并提供自定义的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to expose prompt templates to clients. Prompts allow servers to provide structured messages and instructions for interacting with language models. Clients can discover available prompts, retrieve their contents, and provide arguments to customize them.</p></details><p><strong>说明</strong></p><p>为便于阅读，本页的请求示例省略了 <code>_meta</code> 请求元数据（<code>io.modelcontextprotocol/protocolVersion</code>、<code>io.modelcontextprotocol/clientInfo</code> 和 <code>io.modelcontextprotocol/clientCapabilities</code>）。实际发送的每个请求都必须包含 <code>_meta</code> 中的必填字段，详见 <code>_meta</code>。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the \`_meta\` request metadata (\`io.modelcontextprotocol/protocolVersion\`, \`io.modelcontextprotocol/clientInfo\`, and \`io.modelcontextprotocol/clientCapabilities\`). Every request MUST include the required \`_meta\` fields; see \`_meta\`.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>提示被设计成用户控制，意思是它们从服务器上暴露给客户，目的是用户能够明确选择使用。 这是指谁决定何时使用提示，而不是谁提出其内容。 提示内容由服务器定义。</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts are designed to be user-controlled, meaning they are exposed from servers to clients with the intention of the user being able to explicitly select them for use. This refers to who decides when the prompt is used, not who authors its content. Prompt content is defined by the server.</p></details><p>通常情况下，提示会通过用户在用户界面中启动的命令触发，这使得用户可以自然发现和引用可用的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Typically, prompts would be triggered through user-initiated commands in the user interface, which allows users to naturally discover and invoke available prompts.</p></details><p>例如，作为斜线命令：</p><details class="mcp-en"><summary>英文对照</summary><p>For example, as slash commands:</p></details><p>快速曝光为斜线命令的示例</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/slash-command.png" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Example of prompt exposed as slash command</p></details><p>然而，执行者可以通过任何适合其需要的接口模式自由暴露提示——协议本身并没有授权任何特定的用户交互模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementors are free to expose prompts through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持 poil 必须 的服务器在其 <code>DiscoverResult</code> 中声明 <code>prompts</code> 的能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support prompts MUST declare the \`prompts\` capability in their \`DiscoverResult\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;prompts&quot;: {
      &quot;listChanged&quot;: true
    }
  }
}</code></pre><p><code>listChanged</code> 表示服务器是否会在可用提示列表更改时发出通知。</p><details class="mcp-en"><summary>英文对照</summary><p>\`listChanged\` indicates whether the server will emit notifications when the list of available prompts changes.</p></details><p>声明 <code>prompts</code> 能力的服务器 必须 用请求客户当前可用的一套提示响应 <code>prompts/list</code> 请求。 这个集 可以 是空的， 可以 随着时间变化(参见列表更改通知)，但 不得 因每次连接而异，或作为其他请求在连接上的副作用。 集 可以 因请求中提交的授权而异——例如只返回拨打者所授予的电源范围许可——因为证书是按请求输入，而不是连接状态。</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/prompts#list-changed-notification" target="_blank" rel="noreferrer">List Changed Notification</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the \`prompts\` capability MUST respond to \`prompts/list\` requests with the set of prompts currently available to the requesting client. This set MAY be empty and MAY change over time (see List Changed Notification), but MUST NOT vary per-connection or as a side effect of other requests on the connection. The set MAY vary by the authorization presented on the request — for example, returning only the prompts the caller&#39;s granted scopes permit — since credentials are per-request input, not connection state.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出提示模板" tabindex="-1">列出提示模板 <a class="header-anchor" href="#列出提示模板" aria-label="Permalink to &quot;列出提示模板&quot;">​</a></h3><p>为了检索可用的提示，客户端发送一个 <code>prompts/list</code> 请求。 这个操作支持帕吉化和缓冲。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/pagination.html">分页</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/caching.html">缓存</a></p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve available prompts, clients send a \`prompts/list\` request. This operation supports pagination and caching.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;prompts/list&quot;,
  &quot;params&quot;: {
    &quot;cursor&quot;: &quot;optional-cursor-value&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;prompts&quot;: [
      {
        &quot;name&quot;: &quot;code_review&quot;,
        &quot;title&quot;: &quot;Request Code Review&quot;,
        &quot;description&quot;: &quot;Asks the LLM to analyze code quality and suggest improvements&quot;,
        &quot;arguments&quot;: [
          {
            &quot;name&quot;: &quot;code&quot;,
            &quot;description&quot;: &quot;The code to review&quot;,
            &quot;required&quot;: true
          }
        ],
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/review-icon.svg&quot;,
            &quot;mimeType&quot;: &quot;image/svg+xml&quot;,
            &quot;sizes&quot;: [&quot;any&quot;]
          }
        ]
      }
    ],
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
    &quot;ttlMs&quot;: 600000,
    &quot;cacheScope&quot;: &quot;public&quot;
  }
}</code></pre><h3 id="获取提示模板" tabindex="-1">获取提示模板 <a class="header-anchor" href="#获取提示模板" aria-label="Permalink to &quot;获取提示模板&quot;">​</a></h3><p>要检索到一个特定的提示，客户端发送一个 <code>prompts/get</code> 请求。 参数可以通过完成API自动完成。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/completion.html">自动补全</a></p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve a specific prompt, clients send a \`prompts/get\` request. Arguments may be auto-completed through the completion API.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;prompts/get&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;code_review&quot;,
    &quot;arguments&quot;: {
      &quot;code&quot;: &quot;def hello():\\n    print(&#39;world&#39;)&quot;
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;description&quot;: &quot;Code review prompt&quot;,
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;Please review this Python code:\\ndef hello():\\n    print(&#39;world&#39;)&quot;
        }
      }
    ]
  }
}</code></pre><p>服务器 可以 也以一个 <code>InputRequiredResult</code> 回应 <code>prompts/get</code> ，表示需要额外的输入才能解决及时性。 这遵循了多轮旅行请求机制。 重试请求时，客户端包括 <code>inputResponses</code> ，如果由服务器提供，则在请求参数中包括 <code>requestState</code> .</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/mrtr.html">多轮往返请求（MRTR）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers MAY also respond to \`prompts/get\` with an \`InputRequiredResult\` to indicate that additional input is needed before the prompt can be resolved. This follows the multi round-trip requests mechanism. When retrying the request, clients include \`inputResponses\` and, if provided by the server, \`requestState\` in the request parameters.</p></details><h3 id="已更改的通知" tabindex="-1">已更改的通知 <a class="header-anchor" href="#已更改的通知" aria-label="Permalink to &quot;已更改的通知&quot;">​</a></h3><p>提示模板清单有变化时，已声明 <code>listChanged</code> 能力的服务器应该通知已打开 <code>subscriptions/listen</code> 流且指定 <code>promptsListChanged: true</code> 的客户端。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions.html">订阅</a></p><details class="mcp-en"><summary>英文对照</summary><p>When the list of available prompts changes, servers that declared the \`listChanged\` capability SHOULD send a notification to clients that have opened a \`subscriptions/listen\` stream with \`promptsListChanged: true\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/prompts/list_changed&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
}</code></pre><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Client
    participant Server

    Note over Client,Server: Discovery
    Client-&gt;&gt;Server: prompts/list
    Server--&gt;&gt;Client: List of prompts

    Note over Client,Server: Usage
    Client-&gt;&gt;Server: prompts/get
    Server--&gt;&gt;Client: Prompt content

    opt listChanged
      Client-&gt;&gt;Server: subscriptions/listen (promptsListChanged: true)
      Server--)Client: notifications/subscriptions/acknowledged
      Note over Client,Server: Changes
      Server--)Client: notifications/prompts/list_changed
      Client-&gt;&gt;Server: prompts/list
      Server--&gt;&gt;Client: Updated prompts
    end</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="提示模板" tabindex="-1">提示模板 <a class="header-anchor" href="#提示模板" aria-label="Permalink to &quot;提示模板&quot;">​</a></h3><p>及时的定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A prompt definition includes:</p></details><ul><li><code>name</code> : 提示符的唯一标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: Unique identifier for the prompt</p></details><ul><li><code>title</code> :用于显示目的的可选人类可读的提示名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`title\`: Optional human-readable name of the prompt for display purposes.</p></details><ul><li><code>description</code> :可选的可读人类描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Optional human-readable description</p></details><ul><li><code>icons</code> :在用户界面中显示的可选图标阵列</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`icons\`: Optional array of icons for display in user interfaces</p></details><ul><li><code>arguments</code> :定制参数的可选列表</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`arguments\`: Optional list of arguments for customization</p></details><h3 id="提示" tabindex="-1">提示 <a class="header-anchor" href="#提示" aria-label="Permalink to &quot;提示&quot;">​</a></h3><p>提示中的消息可以包含：</p><details class="mcp-en"><summary>英文对照</summary><p>Messages in a prompt can contain:</p></details><ul><li><code>role</code> :表示演讲者的“用户”或“助手”</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`role\`: Either &quot;user&quot; or &quot;assistant&quot; to indicate the speaker</p></details><ul><li><code>content</code> :以下内容类型之一：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`content\`: One of the following content types:</p></details><p><strong>说明</strong></p><p>快速消息中的所有内容类型都支持关于受众，优先级，修改时间的元数据的可选说明。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>All content types in prompt messages support optional annotations for metadata about audience, priority, and modification times.</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p>文本内容代表纯文本消息：</p><details class="mcp-en"><summary>英文对照</summary><p>Text content represents plain text messages:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;text&quot;,
  &quot;text&quot;: &quot;The text content of the message&quot;
}</code></pre><p>这是自然语言交互中使用的最常见内容类型。</p><details class="mcp-en"><summary>英文对照</summary><p>This is the most common content type used for natural language interactions.</p></details><h4 id="图像内容" tabindex="-1">图像内容 <a class="header-anchor" href="#图像内容" aria-label="Permalink to &quot;图像内容&quot;">​</a></h4><p>图像内容允许将视觉信息包含在消息中：</p><details class="mcp-en"><summary>英文对照</summary><p>Image content allows including visual information in messages:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;image&quot;,
  &quot;data&quot;: &quot;base64-encoded-image-data&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;
}</code></pre><p>图像数据 必须 是基数64-encode，并包含有效的MIME类型。 这使得在视觉环境很重要的地方可以进行多模式互动。</p><details class="mcp-en"><summary>英文对照</summary><p>The image data MUST be base64-encoded and include a valid MIME type. This enables multi-modal interactions where visual context is important.</p></details><h4 id="音频内容" tabindex="-1">音频内容 <a class="header-anchor" href="#音频内容" aria-label="Permalink to &quot;音频内容&quot;">​</a></h4><p>音频内容允许在消息中包含音频信息：</p><details class="mcp-en"><summary>英文对照</summary><p>Audio content allows including audio information in messages:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;audio&quot;,
  &quot;data&quot;: &quot;base64-encoded-audio-data&quot;,
  &quot;mimeType&quot;: &quot;audio/wav&quot;
}</code></pre><p>音频数据 必须 是基数64-encode，并包括有效的MIME类型。 这使得在音频环境很重要的地方可以进行多种模式的互动。</p><details class="mcp-en"><summary>英文对照</summary><p>The audio data MUST be base64-encoded and include a valid MIME type. This enables multi-modal interactions where audio context is important.</p></details><h4 id="资源链接" tabindex="-1">资源链接 <a class="header-anchor" href="#资源链接" aria-label="Permalink to &quot;资源链接&quot;">​</a></h4><p>即时消息 可以 包括了与资源的联系，以提供额外的上下文或数据，而无需直接嵌入资源内容。 在这种情况下，快速消息返回客户端可以获取的 URI:</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Prompt messages MAY include links to Resources, to provide additional context or data without embedding the resource contents directly. In this case, the prompt message returns a URI that can be fetched by the client:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;resource_link&quot;,
  &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
  &quot;name&quot;: &quot;main.rs&quot;,
  &quot;description&quot;: &quot;Primary application entry point&quot;,
  &quot;mimeType&quot;: &quot;text/x-rust&quot;
}</code></pre><p>资源链接支持与经常资源相同的资源说明，以帮助客户了解如何使用这些资源。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/resources.html">资源（Resources）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resource links support the same Resource annotations as regular resources to help clients understand how to use them.</p></details><h4 id="嵌入资源" tabindex="-1">嵌入资源 <a class="header-anchor" href="#嵌入资源" aria-label="Permalink to &quot;嵌入资源&quot;">​</a></h4><p>嵌入资源允许直接在消息中引用服务器侧资源：</p><details class="mcp-en"><summary>英文对照</summary><p>Embedded resources allow referencing server-side resources directly in messages:</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;resource&quot;,
  &quot;resource&quot;: {
    &quot;uri&quot;: &quot;resource://example&quot;,
    &quot;mimeType&quot;: &quot;text/plain&quot;,
    &quot;text&quot;: &quot;Resource content&quot;
  }
}</code></pre><p>资源可以包含文本或二进制(blob)数据， 必须 包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources can contain either text or binary (blob) data and MUST include:</p></details><ul><li>有效的资源URI</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- A valid resource URI</p></details><ul><li>适当的MIME类型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The appropriate MIME type</p></details><ul><li>文本内容或基数64编码blob数据</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Either text content or base64-encoded blob data</p></details><p>嵌入式资源使提示能够将服务器管理的内容如文档，代码样本，或其他参考材料等无缝地直接融入到对话流中。</p><details class="mcp-en"><summary>英文对照</summary><p>Embedded resources enable prompts to seamlessly incorporate server-managed content like documentation, code samples, or other reference materials directly into the conversation flow.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>服务器 应该 返回常见故障的标准 JSON-RPC 错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return standard JSON-RPC errors for common failure cases:</p></details><ul><li>无效的提示名称： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Invalid prompt name: \`-32602\` (Invalid params)</p></details><ul><li>缺少必要的论据： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Missing required arguments: \`-32602\` (Invalid params)</p></details><ul><li>内部错误： <code>-32603</code> (内部错误)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: \`-32603\` (Internal error)</p></details><h2 id="实现注意事项" tabindex="-1">实现注意事项 <a class="header-anchor" href="#实现注意事项" aria-label="Permalink to &quot;实现注意事项&quot;">​</a></h2><ol><li>服务器 应该 在处理前验证快速参数</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers SHOULD validate prompt arguments before processing</p></details><ol start="2"><li>客户端 应该 处理大快速列表的页码</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD handle pagination for large prompt lists</p></details><ol start="3"><li>双方 应该 尊重能力谈判</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Both parties SHOULD respect capability negotiation</p></details><h2 id="安全" tabindex="-1">安全 <a class="header-anchor" href="#安全" aria-label="Permalink to &quot;安全&quot;">​</a></h2><p>执行 必须 仔细验证所有及时的投入和产出，以防止注射攻击或未经授权获取资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST carefully validate all prompt inputs and outputs to prevent injection attacks or unauthorized access to resources.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,160)])])}const q=t(r,[["render",n]]);export{d as __pageData,q as default};
