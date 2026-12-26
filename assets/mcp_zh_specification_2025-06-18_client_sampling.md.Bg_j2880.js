import{_ as t,o as a,c as s,a2 as o}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"采样（Sampling）","description":"","frontmatter":{"title":"采样（Sampling）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-06-18/client/sampling.md","filePath":"mcp/zh/specification/2025-06-18/client/sampling.md"}'),i={name:"mcp/zh/specification/2025-06-18/client/sampling.md"};function r(n,e,l,p,m,u){return a(),s("div",null,[...e[0]||(e[0]=[o(`<h1 id="采样-sampling" tabindex="-1">采样（Sampling） <a class="header-anchor" href="#采样-sampling" aria-label="Permalink to &quot;采样（Sampling）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-06-18 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/client/sampling.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Sampling</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为服务器提供了一个标准的方法，通过客户端从语言模型中请求LLM采样(&quot;完成&quot;或&quot;生成&quot;). 这种流使客户端能够保持对模型访问，选择和权限的控制，同时使服务器能够利用AI能力——不需要服务器API密钥。 服务器可以请求文本，音频，或基于图像的交互，并可以选择将来自 MCP 服务器的上下文包含在它们的提示中。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to request LLM sampling (&quot;completions&quot; or &quot;generations&quot;) from language models via clients. This flow allows clients to maintain control over model access, selection, and permissions while enabling servers to leverage AI capabilities—with no server API keys necessary. Servers can request text, audio, or image-based interactions and optionally include context from MCP servers in their prompts.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 中的抽样可以让服务器执行代理行为，通过让LLM调用发生_nested_在其它 MCP 服务器特性内。</p><details class="mcp-en"><summary>英文对照</summary><p>Sampling in MCP allows servers to implement agentic behaviors, by enabling LLM calls to occur _nested_ inside other MCP server features.</p></details><p>执行可以自由地通过任何适合其需要的接口模式来暴露采样——协议本身没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations are free to expose sampling through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><p><strong>警告</strong></p><p>对于信任和安全性， 应该 总是有一个人环绕着能够拒绝采样请求。</p><details class="mcp-en"><summary>英文对照</summary><p>For trust &amp; safety and security, there SHOULD always be a human in the loop with the ability to deny sampling requests.</p></details><p>应用程序应该做到以下几点。</p><details class="mcp-en"><summary>英文对照</summary><p>Applications SHOULD:</p></details><ul><li>提供UI，使审查抽样请求变得容易和直观</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Provide UI that makes it easy and intuitive to review sampling requests</p></details><ul><li>允许用户在发送前查看和编辑提示</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allow users to view and edit prompts before sending</p></details><ul><li>提交已生成的答复供交付前审查</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Present generated responses for review before delivery</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持采样的客户 必须 声明初始化期间的 <code>sampling</code> 能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2025-06-18/basic/lifecycle.html">生命周期</a></p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support sampling MUST declare the \`sampling\` capability during initialization:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;sampling&quot;: {}
  }
}</code></pre><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="创建消息" tabindex="-1">创建消息 <a class="header-anchor" href="#创建消息" aria-label="Permalink to &quot;创建消息&quot;">​</a></h3><p>要请求语言模型生成，服务器发送一个 <code>sampling/createMessage</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To request a language model generation, servers send a \`sampling/createMessage\` request:</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;sampling/createMessage&quot;,
  &quot;params&quot;: {
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;What is the capital of France?&quot;
        }
      }
    ],
    &quot;modelPreferences&quot;: {
      &quot;hints&quot;: [
        {
          &quot;name&quot;: &quot;claude-3-sonnet&quot;
        }
      ],
      &quot;intelligencePriority&quot;: 0.8,
      &quot;speedPriority&quot;: 0.5
    },
    &quot;systemPrompt&quot;: &quot;You are a helpful assistant.&quot;,
    &quot;maxTokens&quot;: 100
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;role&quot;: &quot;assistant&quot;,
    &quot;content&quot;: {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;The capital of France is Paris.&quot;
    },
    &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
    &quot;stopReason&quot;: &quot;endTurn&quot;
  }
}</code></pre><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Server
    participant Client
    participant User
    participant LLM

    Note over Server,Client: Server initiates sampling
    Server-&gt;&gt;Client: sampling/createMessage

    Note over Client,User: Human-in-the-loop review
    Client-&gt;&gt;User: Present request for approval
    User--&gt;&gt;Client: Review and approve/modify

    Note over Client,LLM: Model interaction
    Client-&gt;&gt;LLM: Forward approved request
    LLM--&gt;&gt;Client: Return generation

    Note over Client,User: Response review
    Client-&gt;&gt;User: Present response for approval
    User--&gt;&gt;Client: Review and approve/modify

    Note over Server,Client: Complete request
    Client--&gt;&gt;Server: Return approved response</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="消息" tabindex="-1">消息 <a class="header-anchor" href="#消息" aria-label="Permalink to &quot;消息&quot;">​</a></h3><p>采样信息可以包含：</p><details class="mcp-en"><summary>英文对照</summary><p>Sampling messages can contain:</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;text&quot;,
  &quot;text&quot;: &quot;The message content&quot;
}</code></pre><h4 id="图像内容" tabindex="-1">图像内容 <a class="header-anchor" href="#图像内容" aria-label="Permalink to &quot;图像内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;image&quot;,
  &quot;data&quot;: &quot;base64-encoded-image-data&quot;,
  &quot;mimeType&quot;: &quot;image/jpeg&quot;
}</code></pre><h4 id="音频内容" tabindex="-1">音频内容 <a class="header-anchor" href="#音频内容" aria-label="Permalink to &quot;音频内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;audio&quot;,
  &quot;data&quot;: &quot;base64-encoded-audio-data&quot;,
  &quot;mimeType&quot;: &quot;audio/wav&quot;
}</code></pre><h3 id="模式首选项" tabindex="-1">模式首选项 <a class="header-anchor" href="#模式首选项" aria-label="Permalink to &quot;模式首选项&quot;">​</a></h3><p>MCP 中的模型选择需要小心抽象，因为服务器和客户端可能使用不同的AI供应商，并有不同的模型提供。 服务器不能简单地按名称请求特定模型，因为客户端可能无法访问该确切模型，或者可能更喜欢使用不同的提供者的等效模型。</p><details class="mcp-en"><summary>英文对照</summary><p>Model selection in MCP requires careful abstraction since servers and clients may use different AI providers with distinct model offerings. A server cannot simply request a specific model by name since the client may not have access to that exact model or may prefer to use a different provider&#39;s equivalent model.</p></details><p>为了解决这个问题， MCP 实施一个将抽象能力优先级与可选模式提示相结合的偏好系统：</p><details class="mcp-en"><summary>英文对照</summary><p>To solve this, MCP implements a preference system that combines abstract capability priorities with optional model hints:</p></details><h4 id="能力优先事项" tabindex="-1">能力优先事项 <a class="header-anchor" href="#能力优先事项" aria-label="Permalink to &quot;能力优先事项&quot;">​</a></h4><p>服务器通过三个正常化的优先值(0-1)表达需求：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers express their needs through three normalized priority values (0-1):</p></details><ul><li><code>costPriority</code> :将成本降到最低有多重要? 更高的价值更倾向于更便宜的模型。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`costPriority\`: How important is minimizing costs? Higher values prefer cheaper models.</p></details><ul><li><code>speedPriority</code> :低潜度有多重要? 更高的值更喜欢更快的模型。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`speedPriority\`: How important is low latency? Higher values prefer faster models.</p></details><ul><li><code>intelligencePriority</code> :先进能力有多重要? 更高的价值更倾向于更有能力的模型。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`intelligencePriority\`: How important are advanced capabilities? Higher values prefer more capable models.</p></details><h4 id="模型提示" tabindex="-1">模型提示 <a class="header-anchor" href="#模型提示" aria-label="Permalink to &quot;模型提示&quot;">​</a></h4><p>优先级帮助根据特性选择模型， <code>hints</code> 允许服务器建议特定的模型或模型家族：</p><details class="mcp-en"><summary>英文对照</summary><p>While priorities help select models based on characteristics, \`hints\` allow servers to suggest specific models or model families:</p></details><ul><li>提示被视作可灵活匹配模型名称的子串</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Hints are treated as substrings that can match model names flexibly</p></details><ul><li>多个提示按偏好顺序评估</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Multiple hints are evaluated in order of preference</p></details><ul><li>客户端 可以 地图提示不同供应商的等效模型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Clients MAY map hints to equivalent models from different providers</p></details><ul><li>提示是咨询——客户最后选择模型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Hints are advisory—clients make final model selection</p></details><p>例如：</p><details class="mcp-en"><summary>英文对照</summary><p>For example:</p></details><p><em>json</em></p><pre><code>{
  &quot;hints&quot;: [
    { &quot;name&quot;: &quot;claude-3-sonnet&quot; }, // Prefer Sonnet-class models
    { &quot;name&quot;: &quot;claude&quot; } // Fall back to any Claude model
  ],
  &quot;costPriority&quot;: 0.3, // Cost is less important
  &quot;speedPriority&quot;: 0.8, // Speed is very important
  &quot;intelligencePriority&quot;: 0.5 // Moderate capability needs
}</code></pre><p>客户端处理这些偏好，从它现有的选项中选择一个合适的模型。 例如，如果客户端没有Claude模型的接入权限，而是有双子座，它可能基于类似的能力将音素提示映射到 <code>gemini-1.5-pro</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The client processes these preferences to select an appropriate model from its available options. For instance, if the client doesn&#39;t have access to Claude models but has Gemini, it might map the sonnet hint to \`gemini-1.5-pro\` based on similar capabilities.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>客户 应该 常见故障的返回错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD return errors for common failure cases:</p></details><p>示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -1,
    &quot;message&quot;: &quot;User rejected sampling request&quot;
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>客户 应该 实施用户批准控制</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD implement user approval controls</p></details><ol start="2"><li>应该 双方验证消息内容</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Both parties SHOULD validate message content</p></details><ol start="3"><li>客户 应该 尊重模式首选项提示</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Clients SHOULD respect model preference hints</p></details><ol start="4"><li>客户 应该 执行限制费率</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Clients SHOULD implement rate limiting</p></details><ol start="5"><li>必须 双方妥善处理敏感数据</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Both parties MUST handle sensitive data appropriately</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,106)])])}const q=t(i,[["render",r]]);export{d as __pageData,q as default};
