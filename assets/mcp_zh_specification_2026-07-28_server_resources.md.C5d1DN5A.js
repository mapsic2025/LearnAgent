import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"资源（Resources）","description":"","frontmatter":{"title":"资源（Resources）","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/specification/2026-07-28/server/resources.md","filePath":"mcp/zh/specification/2026-07-28/server/resources.md"}'),r={name:"mcp/zh/specification/2026-07-28/server/resources.md"};function i(n,e,u,c,l,p){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="资源-resources" tabindex="-1">资源（Resources） <a class="header-anchor" href="#资源-resources" aria-label="Permalink to &quot;资源（Resources）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/resources.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Resources</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为服务器向客户端曝光资源提供了一个标准化的方法。 资源允许服务器共享数据，提供语言模型的背景，如文件，数据库计划，或应用程序特定信息。 每个资源都由URI独占地识别。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc3986" target="_blank" rel="noreferrer">URI</a></p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to expose resources to clients. Resources allow servers to share data that provides context to language models, such as files, database schemas, or application-specific information. Each resource is uniquely identified by a URI.</p></details><p><strong>说明</strong></p><p>为便于阅读，本页的请求示例省略了 <code>_meta</code> 请求元数据（<code>io.modelcontextprotocol/protocolVersion</code>、<code>io.modelcontextprotocol/clientInfo</code> 和 <code>io.modelcontextprotocol/clientCapabilities</code>）。实际发送的每个请求都必须包含 <code>_meta</code> 中的必填字段，详见 <code>_meta</code>。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the \`_meta\` request metadata (\`io.modelcontextprotocol/protocolVersion\`, \`io.modelcontextprotocol/clientInfo\`, and \`io.modelcontextprotocol/clientCapabilities\`). Every request MUST include the required \`_meta\` fields; see \`_meta\`.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 资源被设计为应用程序驱动，由宿主应用根据自身需求决定如何融入上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources in MCP are designed to be application-driven, with host applications determining how to incorporate context based on their needs.</p></details><p>例如，应用程序可以：</p><details class="mcp-en"><summary>英文对照</summary><p>For example, applications could:</p></details><p>-通过UI元素在树或列表视图中显示资源，以进行明确的选择</p><details class="mcp-en"><summary>英文对照</summary><p>- Expose resources through UI elements for explicit selection, in a tree or list view</p></details><ul><li>允许用户通过搜索和过滤现有资源</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allow the user to search through and filter available resources</p></details><p>-根据休眠术或AI模型的选择，实施自动上下文包容</p><details class="mcp-en"><summary>英文对照</summary><p>- Implement automatic context inclusion, based on heuristics or the AI model&#39;s selection</p></details><p>资源背景选择器示例</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/resource-picker.png" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Example of resource context picker</p></details><p>然而，执行是自由的，可以通过任何适合其需要的接口模式来暴露资源——协议本身并没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose resources through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持资源的服务器 必须 声明 <code>resources</code> 能力：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support resources MUST declare the \`resources\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;resources&quot;: {
      &quot;listChanged&quot;: true,
      &quot;subscribe&quot;: true
    }
  }
}</code></pre><p>能力支持两个可选特征：</p><details class="mcp-en"><summary>英文对照</summary><p>The capability supports two optional features:</p></details><ul><li><code>listChanged</code> :当可用的资源列表发生变化时，服务器是否会发出通知。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`listChanged\`: whether the server will emit notifications when the list of available resources changes.</p></details><ul><li><code>subscribe</code> :服务器是否支持通过 <code>subscriptions/listen</code> 请求的资源的针对特定资源的更新通知，使用 <code>resourceSubscriptions</code> 过滤器。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`subscribe\`: whether the server supports resource-specific update notifications for resources requested through \`subscriptions/listen\` using the \`resourceSubscriptions\` filter.</p></details><p>服务器可以独立地、一起或不单独发布广告。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers may advertise either feature independently, together or neither.</p></details><p>既不支持 <code>listChanged</code> 又不支持 <code>subscribe</code> 的服务器可以省略两个字段：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support neither \`listChanged\` nor \`subscribe\` may omit both fields:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;resources&quot;: {}
  }
}</code></pre><p>声明 <code>resources</code> 能力的服务器 必须 用请求客户当前可用的一组资源响应 <code>resources/list</code> 请求。 这个集 可以 是空的， 可以 随着时间变化(参见列表更改通知)，但 不得 因每次连接而异，或作为其他请求在连接上的副作用。 集 可以 因请求中提交的授权而异——例如只归还调用者所授予的范围许可的资源——因为证书是每请求输入，而不是连接状态。</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/resources#list-changed-notification" target="_blank" rel="noreferrer">List Changed Notification</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers that declare the \`resources\` capability MUST respond to \`resources/list\` requests with the set of resources currently available to the requesting client. This set MAY be empty and MAY change over time (see List Changed Notification), but MUST NOT vary per-connection or as a side effect of other requests on the connection. The set MAY vary by the authorization presented on the request — for example, returning only the resources the caller&#39;s granted scopes permit — since credentials are per-request input, not connection state.</p></details><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出资源" tabindex="-1">列出资源 <a class="header-anchor" href="#列出资源" aria-label="Permalink to &quot;列出资源&quot;">​</a></h3><p>为了发现可用的资源，客户端发送一个 <code>resources/list</code> 请求。 这个操作支持帕吉化和缓冲。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/pagination.html">分页</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/caching.html">缓存</a></p><details class="mcp-en"><summary>英文对照</summary><p>To discover available resources, clients send a \`resources/list\` request. This operation supports pagination and caching.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;resources/list&quot;,
  &quot;params&quot;: {
    &quot;cursor&quot;: &quot;optional-cursor-value&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;resources&quot;: [
      {
        &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
        &quot;name&quot;: &quot;main.rs&quot;,
        &quot;title&quot;: &quot;Rust Software Application Main File&quot;,
        &quot;description&quot;: &quot;Primary application entry point&quot;,
        &quot;mimeType&quot;: &quot;text/x-rust&quot;,
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/rust-file-icon.png&quot;,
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
}</code></pre><h3 id="读取资源" tabindex="-1">读取资源 <a class="header-anchor" href="#读取资源" aria-label="Permalink to &quot;读取资源&quot;">​</a></h3><p>要检索资源内容，客户端发送一个 <code>resources/read</code> 请求。 这个操作支持缓存。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/caching.html">缓存</a></p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve resource contents, clients send a \`resources/read\` request. This operation supports caching.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;resources/read&quot;,
  &quot;params&quot;: {
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;contents&quot;: [
      {
        &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
        &quot;mimeType&quot;: &quot;text/x-rust&quot;,
        &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
      }
    ],
    &quot;ttlMs&quot;: 60000,
    &quot;cacheScope&quot;: &quot;private&quot;
  }
}</code></pre><p>服务器 可以 响应单一的 <code>resources/read</code> 请求返回多个资源内容。 例如，当读取目录资源时，服务器可以返回多个文件的内容。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers MAY return multiple resource contents in response to a single \`resources/read\` request. For example, a server could return the contents of several files when a directory resource is read.</p></details><p>服务器 可以 还用一个 <code>InputRequiredResult</code> 来回应 <code>resources/read</code> ，表示在读取资源之前需要额外的输入。 这遵循了多轮旅行请求机制。 重试请求时，客户端包括 <code>inputResponses</code> ，如果由服务器提供，则在请求参数中包括 <code>requestState</code> .</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/mrtr.html">多轮往返请求（MRTR）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers MAY also respond to \`resources/read\` with an \`InputRequiredResult\` to indicate that additional input is needed before the resource can be read. This follows the multi round-trip requests mechanism. When retrying the request, clients include \`inputResponses\` and, if provided by the server, \`requestState\` in the request parameters.</p></details><p>或者，如果 <code>uri</code> 的计策是 <code>https://</code> ，客户端可以直接从网络获取资源。 更多信息请参见URI共同计划部分。</p><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/resources#https//" target="_blank" rel="noreferrer">Common URI Schemes section</a></p><details class="mcp-en"><summary>英文对照</summary><p>Alternatively, if the scheme of \`uri\` is \`https://\`, clients may fetch the resource directly from the web. See the Common URI Schemes section for more information.</p></details><h3 id="资源模板" tabindex="-1">资源模板 <a class="header-anchor" href="#资源模板" aria-label="Permalink to &quot;资源模板&quot;">​</a></h3><p>资源模板允许服务器使用URI模板曝光参数化资源。 参数可以通过完成API自动完成。 这个操作支持帕吉化和缓冲。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc6570" target="_blank" rel="noreferrer">URI templates</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/completion.html">自动补全</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/pagination.html">分页</a> · <a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/utilities/caching.html">缓存</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resource templates allow servers to expose parameterized resources using URI templates. Arguments may be auto-completed through the completion API. This operation supports pagination and caching.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;resources/templates/list&quot;,
  &quot;params&quot;: {
    &quot;cursor&quot;: &quot;optional-cursor-value&quot;
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;resourceTemplates&quot;: [
      {
        &quot;uriTemplate&quot;: &quot;file:///{path}&quot;,
        &quot;name&quot;: &quot;Project Files&quot;,
        &quot;title&quot;: &quot;📁 Project Files&quot;,
        &quot;description&quot;: &quot;Access files in the project directory&quot;,
        &quot;mimeType&quot;: &quot;application/octet-stream&quot;,
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/folder-icon.png&quot;,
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
}</code></pre><h3 id="已更改的通知" tabindex="-1">已更改的通知 <a class="header-anchor" href="#已更改的通知" aria-label="Permalink to &quot;已更改的通知&quot;">​</a></h3><p>资源清单有变化时，已声明 <code>listChanged</code> 能力的服务器应该通知已打开 <code>subscriptions/listen</code> 流且指定 <code>resourcesListChanged: true</code> 的客户端。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions.html">订阅</a></p><details class="mcp-en"><summary>英文对照</summary><p>When the list of available resources changes, servers that declared the \`listChanged\` capability SHOULD send a notification to clients that have opened a \`subscriptions/listen\` stream with \`resourcesListChanged: true\`:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/resources/list_changed&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
}</code></pre><h3 id="订阅" tabindex="-1">订阅 <a class="header-anchor" href="#订阅" aria-label="Permalink to &quot;订阅&quot;">​</a></h3><p>客户端订阅更改特定资源通知，方法是与 <code>notifications.resourceSubscriptions</code> 列出的资源URI一起发送 <code>subscriptions/listen</code> 请求。 当被观看的资源发生变化时，服务器会在产生的流上发送 <code>notifications/resources/updated</code> .</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Clients subscribe to change notifications for specific resources by sending a \`subscriptions/listen\` request with the resource URIs listed in \`notifications.resourceSubscriptions\`. The server delivers \`notifications/resources/updated\` on the resulting stream whenever a watched resource changes.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/resources/updated&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: { &quot;io.modelcontextprotocol/subscriptionId&quot;: 4 },
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
  }
}</code></pre><p>见全程协议力学的订阅(承认， <code>subscriptionId</code> 关联，和取消).</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/subscriptions.html">订阅</a></p><details class="mcp-en"><summary>英文对照</summary><p>See Subscriptions for the full protocol mechanics (acknowledgment, \`subscriptionId\` correlation, and cancellation).</p></details><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Client
    participant Server

    Note over Client,Server: Resource Discovery
    Client-&gt;&gt;Server: resources/list
    Server--&gt;&gt;Client: List of resources

    Note over Client,Server: Resource Template Discovery
    Client-&gt;&gt;Server: resources/templates/list
    Server--&gt;&gt;Client: List of resource templates

    Note over Client,Server: Resource Access
    Client-&gt;&gt;Server: resources/read
    Server--&gt;&gt;Client: Resource contents

    Note over Client,Server: Subscribe to changes
    Client-&gt;&gt;Server: subscriptions/listen (resourceSubscriptions)
    Server--)Client: notifications/subscriptions/acknowledged

    Note over Client,Server: Resource updated
    Server--)Client: notifications/resources/updated
    Client-&gt;&gt;Server: resources/read
    Server--&gt;&gt;Client: Updated contents</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="资源" tabindex="-1">资源 <a class="header-anchor" href="#资源" aria-label="Permalink to &quot;资源&quot;">​</a></h3><p>资源定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A resource definition includes:</p></details><ul><li><code>uri</code> :资源的唯一标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`uri\`: Unique identifier for the resource</p></details><ul><li><code>name</code> :资源名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: The name of the resource.</p></details><ul><li><code>title</code> :用于显示目的的资源的可选人读名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`title\`: Optional human-readable name of the resource for display purposes.</p></details><ul><li><code>description</code> :可选描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Optional description</p></details><ul><li><code>icons</code> :在用户界面中显示的可选图标阵列</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`icons\`: Optional array of icons for display in user interfaces</p></details><ul><li><code>mimeType</code> :可选的MIME类型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`mimeType\`: Optional MIME type</p></details><ul><li><code>annotations</code> :可选说明</li></ul><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/resources#annotations" target="_blank" rel="noreferrer">annotations</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`annotations\`: Optional annotations</p></details><ul><li><code>size</code> :可选的字节大小</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`size\`: Optional size in bytes</p></details><h3 id="资源模板-1" tabindex="-1">资源模板 <a class="header-anchor" href="#资源模板-1" aria-label="Permalink to &quot;资源模板&quot;">​</a></h3><p>资源模板定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A resource template definition includes:</p></details><ul><li><code>uriTemplate</code> :用于构建资源URI的URI模板</li></ul><p><a href="https://datatracker.ietf.org/doc/html/rfc6570" target="_blank" rel="noreferrer">URI template</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`uriTemplate\`: URI template for constructing resource URIs</p></details><ul><li><code>name</code> :资源模板的名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: The name of the resource template.</p></details><ul><li><code>title</code> :用于显示目的的资源模板的可选人读名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`title\`: Optional human-readable name of the resource template for display purposes.</p></details><ul><li><code>description</code> :可选描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Optional description</p></details><ul><li><code>icons</code> :在用户界面中显示的可选图标阵列</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`icons\`: Optional array of icons for display in user interfaces</p></details><ul><li><code>mimeType</code> :可选的MIME类型，只有在匹配模板的所有资源具有相同类型时才包含</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`mimeType\`: Optional MIME type, only included if all resources that match the template have the same type</p></details><ul><li><code>annotations</code> :可选说明</li></ul><p><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/resources#annotations" target="_blank" rel="noreferrer">annotations</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`annotations\`: Optional annotations</p></details><h3 id="资源目录" tabindex="-1">资源目录 <a class="header-anchor" href="#资源目录" aria-label="Permalink to &quot;资源目录&quot;">​</a></h3><p>资源可以包含文本或二进制数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources can contain either text or binary data:</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///example.txt&quot;,
  &quot;mimeType&quot;: &quot;text/plain&quot;,
  &quot;text&quot;: &quot;Resource content&quot;
}</code></pre><h4 id="二进制内容" tabindex="-1">二进制内容 <a class="header-anchor" href="#二进制内容" aria-label="Permalink to &quot;二进制内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///example.png&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;,
  &quot;blob&quot;: &quot;base64-encoded-data&quot;
}</code></pre><h3 id="说明" tabindex="-1">说明 <a class="header-anchor" href="#说明" aria-label="Permalink to &quot;说明&quot;">​</a></h3><p>资源、资源模板和内容块支持可选说明，这些说明向客户提供如何使用或显示资源的提示：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources, resource templates and content blocks support optional annotations that provide hints to clients about how to use or display the resource:</p></details><ul><li><code>audience</code> :表示此资源预期对象的阵列。 有效值为 <code>&quot;user&quot;</code> 和 <code>&quot;assistant&quot;</code> . 例如， <code>[&quot;user&quot;, &quot;assistant&quot;]</code> 表示内容对两者都有用。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`audience\`: An array indicating the intended audience(s) for this resource. Valid values are \`&quot;user&quot;\` and \`&quot;assistant&quot;\`. For example, \`[&quot;user&quot;, &quot;assistant&quot;]\` indicates content useful for both.</p></details><ul><li><code>priority</code> :从0.0到1.0的编号，表示这一资源的重要性。 1的值表示&quot;最重要的&quot;(有效要求)，而0表示&quot;最不重要&quot;(完全可选).</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`priority\`: A number from 0.0 to 1.0 indicating the importance of this resource. A value of 1 means &quot;most important&quot; (effectively required), while 0 means &quot;least important&quot; (entirely optional).</p></details><ul><li><code>lastModified</code> :一个ISO 8601格式化的时间戳，表示资源最后一次修改的时间(例如 <code>&quot;2025-01-12T15:00:58Z&quot;</code> ).</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`lastModified\`: An ISO 8601 formatted timestamp indicating when the resource was last modified (e.g., \`&quot;2025-01-12T15:00:58Z&quot;\`).</p></details><p>带有说明的示例资源：</p><details class="mcp-en"><summary>英文对照</summary><p>Example resource with annotations:</p></details><p><em>json</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///project/README.md&quot;,
  &quot;name&quot;: &quot;README.md&quot;,
  &quot;title&quot;: &quot;Project Documentation&quot;,
  &quot;mimeType&quot;: &quot;text/markdown&quot;,
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;],
    &quot;priority&quot;: 0.8,
    &quot;lastModified&quot;: &quot;2025-01-12T15:00:58Z&quot;
  }
}</code></pre><p>客户端可以使用这些注释来：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients can use these annotations to:</p></details><p>-根据预定受众过滤资源</p><details class="mcp-en"><summary>英文对照</summary><p>- Filter resources based on their intended audience</p></details><ul><li>优先安排哪些资源应纳入背景</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prioritize which resources to include in context</p></details><ul><li>以调整显示修改时间或排序</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Display modification times or sort by recency</p></details><h2 id="通用铀ri计划" tabindex="-1">通用铀RI计划 <a class="header-anchor" href="#通用铀ri计划" aria-label="Permalink to &quot;通用铀RI计划&quot;">​</a></h2><p>协议定义了几个标准的URI方案。 这份清单并非详尽无遗——执行总是可以自由使用额外的、定制的URI计划。</p><details class="mcp-en"><summary>英文对照</summary><p>The protocol defines several standard URI schemes. This list is not exhaustive—implementations are always free to use additional, custom URI schemes.</p></details><h3 id="https" tabindex="-1">https:// <a class="header-anchor" href="#https" aria-label="Permalink to &quot;https://&quot;">​</a></h3><p>曾代表网上可用的资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Used to represent a resource available on the web.</p></details><p>服务器 应该 只有在客户端能够直接从网络上获取和加载资源时，才使用此方案—— 即不需要通过 MCP 服务器读取资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD use this scheme only when the client is able to fetch and load the resource directly from the web on its own—that is, it doesn’t need to read the resource via the MCP server.</p></details><p>对于其他用途案例，服务器 应该 更喜欢使用另一个URI方案，或者定义一个自定义方案，即使服务器本身会通过互联网下载资源内容。</p><details class="mcp-en"><summary>英文对照</summary><p>For other use cases, servers SHOULD prefer to use another URI scheme, or define a custom one, even if the server will itself be downloading resource contents over the internet.</p></details><h3 id="file" tabindex="-1">file:// <a class="header-anchor" href="#file" aria-label="Permalink to &quot;file://&quot;">​</a></h3><p>用来识别行为类似文件系统的资源。 然而，资源不需要映射到实际的物理文件系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Used to identify resources that behave like a filesystem. However, the resources do not need to map to an actual physical filesystem.</p></details><p>MCP 服务器 可以 以XDG MIME 类型识别文件：//资源，如 <code>inode/directory</code> ，以表示非常规文件(如目录)，否则没有标准MIME 类型。</p><p><a href="https://specifications.freedesktop.org/shared-mime-info-spec/0.14/ar01s02.html#id-1.3.14" target="_blank" rel="noreferrer">XDG MIME type</a></p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers MAY identify file:// resources with an XDG MIME type, like \`inode/directory\`, to represent non-regular files (such as directories) that don’t otherwise have a standard MIME type.</p></details><h3 id="git" tabindex="-1">git:// <a class="header-anchor" href="#git" aria-label="Permalink to &quot;git://&quot;">​</a></h3><p>Git版本控制集成。</p><details class="mcp-en"><summary>英文对照</summary><p>Git version control integration.</p></details><h3 id="自定义-uri-方案" tabindex="-1">自定义 URI 方案 <a class="header-anchor" href="#自定义-uri-方案" aria-label="Permalink to &quot;自定义 URI 方案&quot;">​</a></h3><p>自定义URI计划 必须 符合RFC3986，同时考虑到上述指导。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc3986" target="_blank" rel="noreferrer">RFC3986</a></p><details class="mcp-en"><summary>英文对照</summary><p>Custom URI schemes MUST be in accordance with RFC3986, taking the above guidance into account.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>如果请求的资源不存在，服务器 必须 返回一个 JSON-RPC 错误，并带有代码 <code>-32602</code> (Invalid Params). 服务器 应该 返回 <code>-32603</code> 用于内部错误。</p><details class="mcp-en"><summary>英文对照</summary><p>If the requested resource does not exist, servers MUST return a JSON-RPC error with code \`-32602\` (Invalid Params). Servers SHOULD return \`-32603\` for internal errors.</p></details><p>对于倒置兼容性，客户端 应该 也接受 <code>-32002</code> 作为未发现错误的资源，因为先前的协议版本使用了这个代码。</p><details class="mcp-en"><summary>英文对照</summary><p>For backwards compatibility, clients SHOULD also accept \`-32002\` as a resource not found error, as earlier protocol versions used this code.</p></details><p>服务器 不得 返回一个不存在资源的空 <code>contents</code> 数组。 空数组是模糊的——它可能意味着资源存在，但没有内容，或者它根本不存在。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT return an empty \`contents\` array for a non-existent resource. An empty array is ambiguous—it could mean the resource exists but has no content, or that it doesn&#39;t exist at all.</p></details><p>示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 5,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Resource not found&quot;,
    &quot;data&quot;: {
      &quot;uri&quot;: &quot;file:///nonexistent.txt&quot;
    }
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>服务器 必须 验证所有资源 URI</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST validate all resource URIs</p></details><ol start="2"><li>对敏感资源实施访问控制 应该</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Access controls SHOULD be implemented for sensitive resources</p></details><ol start="3"><li>二进制数据 必须 被正确编码</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Binary data MUST be properly encoded</p></details><ol start="4"><li>运行前检查资源权限 应该</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Resource permissions SHOULD be checked before operations</p></details><ol start="5"><li>服务器 必须 将文件路径进行消毒，以防止目录在服务 <code>file://</code> 资源时发生 traversal attacks</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Servers MUST sanitize file paths to prevent directory traversal attacks when serving \`file://\` resources</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,226)])])}const q=t(r,[["render",i]]);export{d as __pageData,q as default};
