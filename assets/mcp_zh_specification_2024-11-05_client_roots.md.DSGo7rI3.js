import{_ as t,o as a,c as o,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"根目录（Roots）","description":"","frontmatter":{"title":"根目录（Roots）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2024-11-05/client/roots.md","filePath":"mcp/zh/specification/2024-11-05/client/roots.md"}'),r={name:"mcp/zh/specification/2024-11-05/client/roots.md"};function i(l,e,n,p,m,c){return a(),o("div",null,[...e[0]||(e[0]=[s(`<h1 id="根目录-roots" tabindex="-1">根目录（Roots） <a class="header-anchor" href="#根目录-roots" aria-label="Permalink to &quot;根目录（Roots）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2024-11-05 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/client/roots.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Roots</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为客户端提供了一个标准的方法，让文件系统&quot;基础&quot;暴露在服务器上。 根定义服务器可以在文件系统内运行的边界，让他们能够了解他们可以访问的目录和文件。 服务器可以从支持客户端处请求根列表，并在该列表更改时收到通知。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for clients to expose filesystem &quot;roots&quot; to servers. Roots define the boundaries of where servers can operate within the filesystem, allowing them to understand which directories and files they have access to. Servers can request the list of roots from supporting clients and receive notifications when that list changes.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 中的根一般通过工作空间或项目配置接口曝光。</p><details class="mcp-en"><summary>英文对照</summary><p>Roots in MCP are typically exposed through workspace or project configuration interfaces.</p></details><p>例如，执行可以提供工作空间/项目拾取器，允许用户选择服务器应访问的目录和文件。 这可以与从版本控制系统或项目文件自动工作空间检测相结合。</p><details class="mcp-en"><summary>英文对照</summary><p>For example, implementations could offer a workspace/project picker that allows users to select directories and files the server should have access to. This can be combined with automatic workspace detection from version control systems or project files.</p></details><p>然而，执行是自由的，可以通过任何适合其需要的接口模式暴露根源——协议本身并没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose roots through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持根 必须 的客户端在初始化时声明 <code>roots</code> 能力：</p><p><a href="/LearnAgent/mcp/zh/specification/2024-11-05/basic/lifecycle.html">生命周期</a></p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support roots MUST declare the \`roots\` capability during initialization:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;roots&quot;: {
      &quot;listChanged&quot;: true
    }
  }
}</code></pre><p><code>listChanged</code> 表示客户端是否会在根列表变化时发出通知。</p><details class="mcp-en"><summary>英文对照</summary><p>\`listChanged\` indicates whether the client will emit notifications when the list of roots changes.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出根" tabindex="-1">列出根 <a class="header-anchor" href="#列出根" aria-label="Permalink to &quot;列出根&quot;">​</a></h3><p>要获取根，服务器发送一个 <code>roots/list</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve roots, servers send a \`roots/list\` request:</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;roots/list&quot;
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;roots&quot;: [
      {
        &quot;uri&quot;: &quot;file:///home/user/projects/myproject&quot;,
        &quot;name&quot;: &quot;My Project&quot;
      }
    ]
  }
}</code></pre><h3 id="根列表更改" tabindex="-1">根列表更改 <a class="header-anchor" href="#根列表更改" aria-label="Permalink to &quot;根列表更改&quot;">​</a></h3><p>当根位改变时，支持 <code>listChanged</code> 必须 的客户端会发送通知：</p><details class="mcp-en"><summary>英文对照</summary><p>When roots change, clients that support \`listChanged\` MUST send a notification:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/roots/list_changed&quot;
}</code></pre><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Server
    participant Client

    Note over Server,Client: Discovery
    Server-&gt;&gt;Client: roots/list
    Client--&gt;&gt;Server: Available roots

    Note over Server,Client: Changes
    Client--)Server: notifications/roots/list_changed
    Server-&gt;&gt;Client: roots/list
    Client--&gt;&gt;Server: Updated roots</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="根号" tabindex="-1">根号 <a class="header-anchor" href="#根号" aria-label="Permalink to &quot;根号&quot;">​</a></h3><p>根定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A root definition includes:</p></details><ul><li><code>uri</code> :根部唯一标识符。 这 必须 是当前规范中的 <code>file://</code> URI.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`uri\`: Unique identifier for the root. This MUST be a \`file://\` URI in the current specification.</p></details><ul><li><code>name</code> :可选的人类可读名称，用于展示目的。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: Optional human-readable name for display purposes.</p></details><p>不同用途的示例根：</p><details class="mcp-en"><summary>英文对照</summary><p>Example roots for different use cases:</p></details><h4 id="项目目录" tabindex="-1">项目目录 <a class="header-anchor" href="#项目目录" aria-label="Permalink to &quot;项目目录&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///home/user/projects/myproject&quot;,
  &quot;name&quot;: &quot;My Project&quot;
}</code></pre><h4 id="多个仓库" tabindex="-1">多个仓库 <a class="header-anchor" href="#多个仓库" aria-label="Permalink to &quot;多个仓库&quot;">​</a></h4><p><em>json</em></p><pre><code>[
  {
    &quot;uri&quot;: &quot;file:///home/user/repos/frontend&quot;,
    &quot;name&quot;: &quot;Frontend Repository&quot;
  },
  {
    &quot;uri&quot;: &quot;file:///home/user/repos/backend&quot;,
    &quot;name&quot;: &quot;Backend Repository&quot;
  }
]</code></pre><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>客户端 应该 返回标准 JSON-RPC 常见故障的误差：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD return standard JSON-RPC errors for common failure cases:</p></details><ul><li>客户端不支持根 <code>-32601</code> (找不到方法)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Client does not support roots: \`-32601\` (Method not found)</p></details><ul><li>内部错误： <code>-32603</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: \`-32603\`</p></details><p>示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32601,
    &quot;message&quot;: &quot;Roots not supported&quot;,
    &quot;data&quot;: {
      &quot;reason&quot;: &quot;Client does not have roots capability&quot;
    }
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>客户端 必须 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Clients MUST:</p></details><ul><li>只有在有适当权限的情况下才能暴露根部</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Only expose roots with appropriate permissions</p></details><ul><li>验证所有根URI，以防止路径转弯</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all root URIs to prevent path traversal</p></details><ul><li>实施适当的出入控制</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement proper access controls</p></details><ul><li>监测根的无障碍性</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Monitor root accessibility</p></details><ol start="2"><li>服务器 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Servers SHOULD:</p></details><ul><li>处理无法找到根头的案件</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle cases where roots become unavailable</p></details><p>-在行动期间尊重根边界</p><details class="mcp-en"><summary>英文对照</summary><p>- Respect root boundaries during operations</p></details><ul><li>对照所提供的根来验证所有路径</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all paths against provided roots</p></details><h2 id="实现指南" tabindex="-1">实现指南 <a class="header-anchor" href="#实现指南" aria-label="Permalink to &quot;实现指南&quot;">​</a></h2><ol><li>客户端 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD:</p></details><p>-在向服务器暴露根基之前，请用户表示同意</p><details class="mcp-en"><summary>英文对照</summary><p>- Prompt users for consent before exposing roots to servers</p></details><p>-为根管理提供明确的用户界面</p><details class="mcp-en"><summary>英文对照</summary><p>- Provide clear user interfaces for root management</p></details><p>-在曝光前验证根存取</p><details class="mcp-en"><summary>英文对照</summary><p>- Validate root accessibility before exposing</p></details><ul><li>监测根变化</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Monitor for root changes</p></details><ol start="2"><li>服务器 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Servers SHOULD:</p></details><p>-在使用前检查根部能力</p><details class="mcp-en"><summary>英文对照</summary><p>- Check for roots capability before usage</p></details><ul><li>处理根列表的优雅更改</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle root list changes gracefully</p></details><p>-在行动中尊重根界限</p><details class="mcp-en"><summary>英文对照</summary><p>- Respect root boundaries in operations</p></details><ul><li>适当的缓存根信息</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Cache root information appropriately</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,109)])])}const h=t(r,[["render",i]]);export{d as __pageData,h as default};
