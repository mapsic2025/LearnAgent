import{_ as e,o,c as a,a2 as i}from"./chunks/framework.B3-UceDD.js";const q=JSON.parse('{"title":"向用户征询信息（Elicitation）","description":"","frontmatter":{"title":"向用户征询信息（Elicitation）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-06-18/client/elicitation.md","filePath":"mcp/zh/specification/2025-06-18/client/elicitation.md"}'),s={name:"mcp/zh/specification/2025-06-18/client/elicitation.md"};function u(n,t,l,r,m,c){return o(),a("div",null,[...t[0]||(t[0]=[i(`<h1 id="向用户征询信息-elicitation" tabindex="-1">向用户征询信息（Elicitation） <a class="header-anchor" href="#向用户征询信息-elicitation" aria-label="Permalink to &quot;向用户征询信息（Elicitation）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-06-18 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/client/elicitation.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Elicitation</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p><strong>说明</strong></p><p>Eliaction是新引入到这个版本 MCP 规范中，其设计可能在未来的协议版本中不断演变。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation is newly introduced in this version of the MCP specification and its design may evolve in future protocol versions.</p></details><p>模型上下文协议 ( MCP )为服务器提供了一个标准化的方法，在互动过程中通过客户端向用户请求额外的信息。 这种流动使客户端能够保持对用户互动和数据共享的控制，同时使服务器能够动态地收集必要的信息。 服务器要求用户使用JSON schemas提供结构化数据，以验证响应。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to request additional information from users through the client during interactions. This flow allows clients to maintain control over user interactions and data sharing while enabling servers to gather necessary information dynamically. Servers request structured data from users with JSON schemas to validate responses.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 中的Eligaring允许服务器通过允许用户输入请求发生_nested_在其他 MCP 服务器特性内实现交互工作流程。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation in MCP allows servers to implement interactive workflows by enabling user input requests to occur _nested_ inside other MCP server features.</p></details><p>执行可以自由地通过任何适合其需要的接口模式来暴露诱导——协议本身并没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose elicitation through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><p><strong>警告</strong></p><p>关于信任及安全和安保：</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security:</p></details><ul><li>服务器 不得 使用诱导来请求敏感信息。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST NOT use elicitation to request sensitive information.</p></details><p>应用程序应该做到以下几点。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details><ul><li>提供UI，以明确哪个服务器要求信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes it clear which server is requesting information</p></details><ul><li>允许用户在发送前审查和修改其答复</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allow users to review and modify their responses before sending</p></details><ul><li>尊重用户隐私，提供明确的拒绝和取消选项</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Respect user privacy and provide clear decline and cancel options</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持引出 必须 的客户在初始化过程中声明 <code>elicitation</code> 能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2025-06-18/basic/lifecycle.html">生命周期</a></p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support elicitation MUST declare the \`elicitation\` capability during initialization:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;elicitation&quot;: {}
  }
}</code></pre><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="创建-eliatric-请求" tabindex="-1">创建 Eliatric 请求 <a class="header-anchor" href="#创建-eliatric-请求" aria-label="Permalink to &quot;创建 Eliatric 请求&quot;">​</a></h3><p>要向用户请求信息，服务器发送一个 <code>elicitation/create</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To request information from a user, servers send an \`elicitation/create\` request:</p></details><h4 id="简单文本请求" tabindex="-1">简单文本请求 <a class="header-anchor" href="#简单文本请求" aria-label="Permalink to &quot;简单文本请求&quot;">​</a></h4><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;elicitation/create&quot;,
  &quot;params&quot;: {
    &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
    &quot;requestedSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;name&quot;: {
          &quot;type&quot;: &quot;string&quot;
        }
      },
      &quot;required&quot;: [&quot;name&quot;]
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;action&quot;: &quot;accept&quot;,
    &quot;content&quot;: {
      &quot;name&quot;: &quot;octocat&quot;
    }
  }
}</code></pre><h4 id="结构化数据请求" tabindex="-1">结构化数据请求 <a class="header-anchor" href="#结构化数据请求" aria-label="Permalink to &quot;结构化数据请求&quot;">​</a></h4><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;elicitation/create&quot;,
  &quot;params&quot;: {
    &quot;message&quot;: &quot;Please provide your contact information&quot;,
    &quot;requestedSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;name&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;description&quot;: &quot;Your full name&quot;
        },
        &quot;email&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;format&quot;: &quot;email&quot;,
          &quot;description&quot;: &quot;Your email address&quot;
        },
        &quot;age&quot;: {
          &quot;type&quot;: &quot;number&quot;,
          &quot;minimum&quot;: 18,
          &quot;description&quot;: &quot;Your age&quot;
        }
      },
      &quot;required&quot;: [&quot;name&quot;, &quot;email&quot;]
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;action&quot;: &quot;accept&quot;,
    &quot;content&quot;: {
      &quot;name&quot;: &quot;Monalisa Octocat&quot;,
      &quot;email&quot;: &quot;octocat@github.com&quot;,
      &quot;age&quot;: 30
    }
  }
}</code></pre><p>拒绝响应示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Reject Response Example:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;action&quot;: &quot;decline&quot;
  }
}</code></pre><p>取消响应示例：</p><details class="mcp-en"><summary>英文对照</summary><p>Cancel Response Example:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;action&quot;: &quot;cancel&quot;
  }
}</code></pre><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant User
    participant Client
    participant Server

    Note over Server,Client: Server initiates elicitation
    Server-&gt;&gt;Client: elicitation/create

    Note over Client,User: Human interaction
    Client-&gt;&gt;User: Present elicitation UI
    User--&gt;&gt;Client: Provide requested information

    Note over Server,Client: Complete request
    Client--&gt;&gt;Server: Return user response

    Note over Server: Continue processing with new information</code></pre><h2 id="请求schema" tabindex="-1">请求Schema <a class="header-anchor" href="#请求schema" aria-label="Permalink to &quot;请求Schema&quot;">​</a></h2><p><code>requestedSchema</code> 字段允许服务器使用 JSON Schema 的限定子集定义预期响应的结构。 为了简化客户端的实现，引出计划仅限于具有原始特性的平面对象：</p><details class="mcp-en"><summary>英文对照</summary><p>The \`requestedSchema\` field allows servers to define the structure of the expected response using a restricted subset of JSON Schema. To simplify implementation for clients, elicitation schemas are limited to flat objects with primitive properties only:</p></details><p><em>json</em></p><pre><code>&quot;requestedSchema&quot;: {
  &quot;type&quot;: &quot;object&quot;,
  &quot;properties&quot;: {
    &quot;propertyName&quot;: {
      &quot;type&quot;: &quot;string&quot;,
      &quot;title&quot;: &quot;Display Name&quot;,
      &quot;description&quot;: &quot;Description of the property&quot;
    },
    &quot;anotherProperty&quot;: {
      &quot;type&quot;: &quot;number&quot;,
      &quot;minimum&quot;: 0,
      &quot;maximum&quot;: 100
    }
  },
  &quot;required&quot;: [&quot;propertyName&quot;]
}</code></pre><h3 id="支持的schema-类型" tabindex="-1">支持的Schema 类型 <a class="header-anchor" href="#支持的schema-类型" aria-label="Permalink to &quot;支持的Schema 类型&quot;">​</a></h3><p>计划仅限于这些原始类型：</p><details class="mcp-en"><summary>英文对照</summary><p>The schema is restricted to these primitive types:</p></details><ol><li>字符串Schema</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. String Schema</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;minLength&quot;: 3,
  &quot;maxLength&quot;: 50,
  &quot;format&quot;: &quot;email&quot; // Supported: &quot;email&quot;, &quot;uri&quot;, &quot;date&quot;, &quot;date-time&quot;
}</code></pre><p>支持的格式： <code>email</code> , <code>uri</code> , <code>date</code> , <code>date-time</code></p><details class="mcp-en"><summary>英文对照</summary><p>Supported formats: \`email\`, \`uri\`, \`date\`, \`date-time\`</p></details><ol start="2"><li>编号Schema</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Number Schema</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;number&quot;, // or &quot;integer&quot;
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;minimum&quot;: 0,
  &quot;maximum&quot;: 100
}</code></pre><ol start="3"><li>布尔斯克马</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Boolean Schema</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;boolean&quot;,
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;default&quot;: false
}</code></pre><ol start="4"><li>内姆Schema</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Enum Schema</p></details><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;enum&quot;: [&quot;option1&quot;, &quot;option2&quot;, &quot;option3&quot;],
  &quot;enumNames&quot;: [&quot;Option 1&quot;, &quot;Option 2&quot;, &quot;Option 3&quot;]
}</code></pre><p>客户端可以使用此方案：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients can use this schema to:</p></details><ol><li>生成适当的输入表</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Generate appropriate input forms</p></details><ol start="2"><li>发送前验证用户输入</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Validate user input before sending</p></details><ol start="3"><li>向用户提供更好的指导</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Provide better guidance to users</p></details><p>注意复杂嵌套结构，对象阵列，以及其他高级 JSON Schema 特性被故意不支持以简化客户端执行。</p><details class="mcp-en"><summary>英文对照</summary><p>Note that complex nested structures, arrays of objects, and other advanced JSON Schema features are intentionally not supported to simplify client implementation.</p></details><h2 id="反应行动" tabindex="-1">反应行动 <a class="header-anchor" href="#反应行动" aria-label="Permalink to &quot;反应行动&quot;">​</a></h2><p>Eligaring响应使用三动作模型来明确区分不同的用户动作：</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation responses use a three-action model to clearly distinguish between different user actions:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;action&quot;: &quot;accept&quot;, // or &quot;decline&quot; or &quot;cancel&quot;
    &quot;content&quot;: {
      &quot;propertyName&quot;: &quot;value&quot;,
      &quot;anotherProperty&quot;: 42
    }
  }
}</code></pre><p>三项应对行动是：</p><details class="mcp-en"><summary>英文对照</summary><p>The three response actions are:</p></details><ol><li>接受 ( <code>action: &quot;accept&quot;</code> ):用户明确核准并随数据提交</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Accept (\`action: &quot;accept&quot;\`): User explicitly approved and submitted with data</p></details><ul><li><code>content</code> 字段包含所提交的数据，与所请求的图案相匹配</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`content\` field contains the submitted data matching the requested schema</p></details><ul><li>示例：用户点击了&quot;提交&quot;,&quot;OK&quot;,&quot;确认&quot;等。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Example: User clicked &quot;Submit&quot;, &quot;OK&quot;, &quot;Confirm&quot;, etc.</p></details><ol start="2"><li>拒绝 ( <code>action: &quot;decline&quot;</code> ):用户明确拒绝请求</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Decline (\`action: &quot;decline&quot;\`): User explicitly declined the request</p></details><ul><li><code>content</code> 字段通常被省略</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`content\` field is typically omitted</p></details><ul><li>示例：用户点击&quot;拒绝&quot;,&quot;拒绝&quot;,&quot;拒绝&quot;,&quot;不&quot;等。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Example: User clicked &quot;Reject&quot;, &quot;Decline&quot;, &quot;No&quot;, etc.</p></details><ol start="3"><li>取消 ( <code>action: &quot;cancel&quot;</code> ):用户在没有明确选择的情况下被解职</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Cancel (\`action: &quot;cancel&quot;\`): User dismissed without making an explicit choice</p></details><ul><li><code>content</code> 字段通常被省略</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`content\` field is typically omitted</p></details><ul><li>示例：用户关闭对话框，点击外部，按下“逃逸”等。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Example: User closed the dialog, clicked outside, pressed Escape, etc.</p></details><p>服务器应适当处理每个状态：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers should handle each state appropriately:</p></details><ul><li>接受：处理提交的数据</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Accept: Process the submitted data</p></details><ul><li>下降：处理明显的下降(例如提供替代方案)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Decline: Handle explicit decline (e.g., offer alternatives)</p></details><ul><li>取消：处理解雇(例如，以后再次及时)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Cancel: Handle dismissal (e.g., prompt again later)</p></details><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>服务器 不得 通过诱导请求敏感信息</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST NOT request sensitive information through elicitation</p></details><ol start="2"><li>客户 应该 实施用户批准控制</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD implement user approval controls</p></details><ol start="3"><li>双方 应该 对照所提供的计划验证引证内容</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Both parties SHOULD validate elicitation content against the provided schema</p></details><ol start="4"><li>客户端 应该 提供明确指示哪个服务器请求信息</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Clients SHOULD provide clear indication of which server is requesting information</p></details><ol start="5"><li>客户端 应该 允许用户在任何时候拒绝引出请求</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Clients SHOULD allow users to decline elicitation requests at any time</p></details><ol start="6"><li>客户 应该 执行限制费率</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Clients SHOULD implement rate limiting</p></details><ol start="7"><li>应该 客户提出征集请求的方式应表明要求的信息是什么，为什么</li></ol><details class="mcp-en"><summary>英文对照</summary><p>7. Clients SHOULD present elicitation requests in a way that makes it clear what information is being requested and why</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,151)])])}const d=e(s,[["render",u]]);export{q as __pageData,d as default};
