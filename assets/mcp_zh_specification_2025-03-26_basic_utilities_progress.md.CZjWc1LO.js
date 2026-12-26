import{_ as s,o as t,c as a,a2 as o}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"进度通知","description":"","frontmatter":{"title":"进度通知","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-03-26/basic/utilities/progress.md","filePath":"mcp/zh/specification/2025-03-26/basic/utilities/progress.md"}'),r={name:"mcp/zh/specification/2025-03-26/basic/utilities/progress.md"};function i(n,e,l,p,u,m){return t(),a("div",null,[...e[0]||(e[0]=[o(`<h1 id="进度通知" tabindex="-1">进度通知 <a class="header-anchor" href="#进度通知" aria-label="Permalink to &quot;进度通知&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-03-26 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/basic/utilities/progress.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Progress</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )支持通过通知信息对长期运行的操作进行可选进度跟踪。 任何一方均可发送进度通知，以提供运行状态的最新情况。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports optional progress tracking for long-running operations through notification messages. Either side can send progress notifications to provide updates about operation status.</p></details><h2 id="进展流量" tabindex="-1">进展流量 <a class="header-anchor" href="#进展流量" aria-label="Permalink to &quot;进展流量&quot;">​</a></h2><p>当一方想要_接收_进程更新请求时，在请求元数据中包含一个 <code>progressToken</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When a party wants to _receive_ progress updates for a request, it includes a \`progressToken\` in the request metadata.</p></details><ul><li>进步符 必须 是字符串或整数值</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Progress tokens MUST be a string or integer value</p></details><ul><li>进步符可以由发送者使用任何手段选择，但 必须 在所有活动请求中都是独一无二的。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Progress tokens can be chosen by the sender using any means, but MUST be unique across all active requests.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;some_method&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;progressToken&quot;: &quot;abc123&quot;
    }
  }
}</code></pre><p>接收器 可以 然后发送进度通知，内容包括：</p><details class="mcp-en"><summary>英文对照</summary><p>The receiver MAY then send progress notifications containing:</p></details><ul><li>原始进度标志</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The original progress token</p></details><p>-目前的进展价值</p><details class="mcp-en"><summary>英文对照</summary><p>- The current progress value so far</p></details><ul><li>选择性“总”值</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- An optional &quot;total&quot; value</p></details><ul><li>一种可选的“消息”值</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- An optional &quot;message&quot; value</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/progress&quot;,
  &quot;params&quot;: {
    &quot;progressToken&quot;: &quot;abc123&quot;,
    &quot;progress&quot;: 50,
    &quot;total&quot;: 100,
    &quot;message&quot;: &quot;Reticulating splines...&quot;
  }
}</code></pre><ul><li><code>progress</code> 值 必须 随每次通知而增加，即使总数不明。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`progress\` value MUST increase with each notification, even if the total is unknown.</p></details><ul><li><code>progress</code> 和 <code>total</code> 值 可以 是浮点。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`progress\` and the \`total\` values MAY be floating point.</p></details><ul><li><code>message</code> 字段 应该 提供相关的人类可读进展信息。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`message\` field SHOULD provide relevant human readable progress information.</p></details><h2 id="行为要求" tabindex="-1">行为要求 <a class="header-anchor" href="#行为要求" aria-label="Permalink to &quot;行为要求&quot;">​</a></h2><ol><li>进度通知 必须 仅提及：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Progress notifications MUST only reference tokens that:</p></details><ul><li>主动请求中提供</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Were provided in an active request</p></details><ul><li>与在建行动有关</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Are associated with an in-progress operation</p></details><ol start="2"><li>进度请求接收者 可以 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Receivers of progress requests MAY:</p></details><ul><li>选择不发送任何进度通知</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Choose not to send any progress notifications</p></details><ul><li>以他们认为适当的频率发出通知</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Send notifications at whatever frequency they deem appropriate</p></details><p>-如果未知，关闭总值</p><details class="mcp-en"><summary>英文对照</summary><p>- Omit the total value if unknown</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Sender
    participant Receiver

    Note over Sender,Receiver: Request with progress token
    Sender-&gt;&gt;Receiver: Method request with progressToken

    Note over Sender,Receiver: Progress updates
    loop Progress Updates
        Receiver--&gt;&gt;Sender: Progress notification (0.2/1.0)
        Receiver--&gt;&gt;Sender: Progress notification (0.6/1.0)
        Receiver--&gt;&gt;Sender: Progress notification (1.0/1.0)
    end

    Note over Sender,Receiver: Operation complete
    Receiver-&gt;&gt;Sender: Method response</code></pre><h2 id="实现说明" tabindex="-1">实现说明 <a class="header-anchor" href="#实现说明" aria-label="Permalink to &quot;实现说明&quot;">​</a></h2><ul><li>发送者和接收者 应该 跟踪活动进度符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Senders and receivers SHOULD track active progress tokens</p></details><ul><li>双方 应该 执行限制速率，以防止洪灾</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Both parties SHOULD implement rate limiting to prevent flooding</p></details><ul><li>进度通知 必须 完成后停止</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Progress notifications MUST stop after completion</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,58)])])}const g=s(r,[["render",i]]);export{d as __pageData,g as default};
