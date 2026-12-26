import{_ as s,o as a,c as t,a2 as r}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"消息","description":"","frontmatter":{"title":"消息","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2024-11-05/basic/messages.md","filePath":"mcp/zh/specification/2024-11-05/basic/messages.md"}'),n={name:"mcp/zh/specification/2024-11-05/basic/messages.md"};function i(l,e,o,p,c,m){return a(),t("div",null,[...e[0]||(e[0]=[r(`<h1 id="消息" tabindex="-1">消息 <a class="header-anchor" href="#消息" aria-label="Permalink to &quot;消息&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2024-11-05 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/basic/messages.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Messages</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>MCP 必须 中的所有消息都遵循 JSON-RPC 2.0 的规范。 协议定义了三种类型的消息：</p><p><a href="https://www.jsonrpc.org/specification" target="_blank" rel="noreferrer">JSON-RPC 2.0</a></p><details class="mcp-en"><summary>英文对照</summary><p>All messages in MCP MUST follow the JSON-RPC 2.0 specification. The protocol defines three types of messages:</p></details><h2 id="请求" tabindex="-1">请求 <a class="header-anchor" href="#请求" aria-label="Permalink to &quot;请求&quot;">​</a></h2><p>请求从客户端发送到服务器，或者反之亦然。</p><details class="mcp-en"><summary>英文对照</summary><p>Requests are sent from the client to the server or vice versa.</p></details><p><em>typescript</em></p><pre><code>{
  jsonrpc: &quot;2.0&quot;;
  id: string | number;
  method: string;
  params?: {
    [key: string]: unknown;
  };
}</code></pre><ul><li>请求 必须 包括字符串或整数ID.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Requests MUST include a string or integer ID.</p></details><ul><li>与基座 JSON-RPC 不同，ID 不得 是 <code>null</code> .</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Unlike base JSON-RPC, the ID MUST NOT be \`null\`.</p></details><ul><li>请求ID 不得 此前请求者在同一会话内使用过。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The request ID MUST NOT have been previously used by the requestor within the same session.</p></details><h2 id="响应" tabindex="-1">响应 <a class="header-anchor" href="#响应" aria-label="Permalink to &quot;响应&quot;">​</a></h2><p>答复是应请求发出的。</p><details class="mcp-en"><summary>英文对照</summary><p>Responses are sent in reply to requests.</p></details><p><em>typescript</em></p><pre><code>{
  jsonrpc: &quot;2.0&quot;;
  id: string | number;
  result?: {
    [key: string]: unknown;
  }
  error?: {
    code: number;
    message: string;
    data?: unknown;
  }
}</code></pre><ul><li>答复 必须 包括与其对应的请求相同的身份。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Responses MUST include the same ID as the request they correspond to.</p></details><ul><li>要么设定一个 <code>result</code> ，要么设定一个 <code>error</code> 必须 . 反应 不得 两者都设定了。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Either a \`result\` or an \`error\` MUST be set. A response MUST NOT set both.</p></details><ul><li>错误代码 必须 为整数。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Error codes MUST be integers.</p></details><h2 id="通知" tabindex="-1">通知 <a class="header-anchor" href="#通知" aria-label="Permalink to &quot;通知&quot;">​</a></h2><p>通知从客户端发送到服务器，或者反之亦然。 他们并不期待得到回应。</p><details class="mcp-en"><summary>英文对照</summary><p>Notifications are sent from the client to the server or vice versa. They do not expect a response.</p></details><p><em>typescript</em></p><pre><code>{
  jsonrpc: &quot;2.0&quot;;
  method: string;
  params?: {
    [key: string]: unknown;
  };
}</code></pre><ul><li>通知 不得 包括身份证。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Notifications MUST NOT include an ID.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,37)])])}const h=s(n,[["render",i]]);export{d as __pageData,h as default};
