import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"资源（Resources）","description":"","frontmatter":{"title":"资源（Resources）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/2025-11-25/server/resources.md","filePath":"mcp/zh/specification/2025-11-25/server/resources.md"}'),r={name:"mcp/zh/specification/2025-11-25/server/resources.md"};function i(u,e,n,l,c,p){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="资源-resources" tabindex="-1">资源（Resources） <a class="header-anchor" href="#资源-resources" aria-label="Permalink to &quot;资源（Resources）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-11-25 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/server/resources.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Resources</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为服务器向客户端曝光资源提供了一个标准化的方法。 资源允许服务器共享数据，提供语言模型的背景，如文件，数据库计划，或应用程序特定信息。 每个资源都由URI独占地识别。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc3986" target="_blank" rel="noreferrer">URI</a></p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to expose resources to clients. Resources allow servers to share data that provides context to language models, such as files, database schemas, or application-specific information. Each resource is uniquely identified by a URI.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>MCP 资源被设计为应用程序驱动，由宿主应用根据自身需求决定如何融入上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources in MCP are designed to be application-driven, with host applications determining how to incorporate context based on their needs.</p></details><p>例如，应用程序可以：</p><details class="mcp-en"><summary>英文对照</summary><p>For example, applications could:</p></details><p>-通过UI元素在树或列表视图中显示资源，以进行明确的选择</p><details class="mcp-en"><summary>英文对照</summary><p>- Expose resources through UI elements for explicit selection, in a tree or list view</p></details><ul><li>允许用户通过搜索和过滤现有资源</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allow the user to search through and filter available resources</p></details><p>-根据休眠术或AI模型的选择，实施自动上下文包容</p><details class="mcp-en"><summary>英文对照</summary><p>- Implement automatic context inclusion, based on heuristics or the AI model&#39;s selection</p></details><p>资源背景选择器示例</p><p><a href="https://modelcontextprotocol.io/specification/2025-11-25/server/resource-picker.png" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Example of resource context picker</p></details><p>然而，执行是自由的，可以通过任何适合其需要的接口模式来暴露资源——协议本身并没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose resources through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持资源的服务器 必须 声明 <code>resources</code> 能力：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support resources MUST declare the \`resources\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;resources&quot;: {
      &quot;subscribe&quot;: true,
      &quot;listChanged&quot;: true
    }
  }
}</code></pre><p>能力支持两个可选特征：</p><details class="mcp-en"><summary>英文对照</summary><p>The capability supports two optional features:</p></details><ul><li><code>subscribe</code> :客户端是否可以订阅，以获得个人资源变化的通知。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`subscribe\`: whether the client can subscribe to be notified of changes to individual resources.</p></details><ul><li><code>listChanged</code> :当可用的资源列表发生变化时，服务器是否会发出通知。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`listChanged\`: whether the server will emit notifications when the list of available resources changes.</p></details><p><code>subscribe</code> 和 <code>listChanged</code> 两者都是可选的——服务器都无法支持两者，两者之一，或两者兼有：</p><details class="mcp-en"><summary>英文对照</summary><p>Both \`subscribe\` and \`listChanged\` are optional—servers can support neither, either, or both:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;resources&quot;: {} // Neither feature supported
  }
}</code></pre><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;resources&quot;: {
      &quot;subscribe&quot;: true // Only subscriptions supported
    }
  }
}</code></pre><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;resources&quot;: {
      &quot;listChanged&quot;: true // Only list change notifications supported
    }
  }
}</code></pre><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="列出资源" tabindex="-1">列出资源 <a class="header-anchor" href="#列出资源" aria-label="Permalink to &quot;列出资源&quot;">​</a></h3><p>为了发现可用的资源，客户端发送一个 <code>resources/list</code> 请求。 此操作支持 pagination.</p><p><a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/utilities/pagination.html">分页</a></p><details class="mcp-en"><summary>英文对照</summary><p>To discover available resources, clients send a \`resources/list\` request. This operation supports pagination.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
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
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;
  }
}</code></pre><h3 id="读取资源" tabindex="-1">读取资源 <a class="header-anchor" href="#读取资源" aria-label="Permalink to &quot;读取资源&quot;">​</a></h3><p>要获取资源内容，客户端发送一个 <code>resources/read</code> 请求：</p><details class="mcp-en"><summary>英文对照</summary><p>To retrieve resource contents, clients send a \`resources/read\` request:</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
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
    &quot;contents&quot;: [
      {
        &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
        &quot;mimeType&quot;: &quot;text/x-rust&quot;,
        &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
      }
    ]
  }
}</code></pre><h3 id="资源模板" tabindex="-1">资源模板 <a class="header-anchor" href="#资源模板" aria-label="Permalink to &quot;资源模板&quot;">​</a></h3><p>资源模板允许服务器使用URI模板曝光参数化资源。 参数可以通过完成API自动完成。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc6570" target="_blank" rel="noreferrer">URI templates</a> · <a href="/LearnAgent/mcp/zh/specification/2025-11-25/server/utilities/completion.html">自动补全</a></p><details class="mcp-en"><summary>英文对照</summary><p>Resource templates allow servers to expose parameterized resources using URI templates. Arguments may be auto-completed through the completion API.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;resources/templates/list&quot;
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;result&quot;: {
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
    ]
  }
}</code></pre><h3 id="已更改的通知" tabindex="-1">已更改的通知 <a class="header-anchor" href="#已更改的通知" aria-label="Permalink to &quot;已更改的通知&quot;">​</a></h3><p>资源清单变化时，已声明 <code>listChanged</code> 能力的服务器应该发送通知。</p><details class="mcp-en"><summary>英文对照</summary><p>When the list of available resources changes, servers that declared the \`listChanged\` capability SHOULD send a notification:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/resources/list_changed&quot;
}</code></pre><h3 id="订阅" tabindex="-1">订阅 <a class="header-anchor" href="#订阅" aria-label="Permalink to &quot;订阅&quot;">​</a></h3><p>协议支持对资源更改的可选订阅。 客户可以订阅特定资源，并在更改时收到通知：</p><details class="mcp-en"><summary>英文对照</summary><p>The protocol supports optional subscriptions to resource changes. Clients can subscribe to specific resources and receive notifications when they change:</p></details><p>订阅请求：</p><details class="mcp-en"><summary>英文对照</summary><p>Subscribe Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;method&quot;: &quot;resources/subscribe&quot;,
  &quot;params&quot;: {
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
  }
}</code></pre><p>更新通知：</p><details class="mcp-en"><summary>英文对照</summary><p>Update Notification:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/resources/updated&quot;,
  &quot;params&quot;: {
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
  }
}</code></pre><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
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

    Note over Client,Server: Subscriptions
    Client-&gt;&gt;Server: resources/subscribe
    Server--&gt;&gt;Client: Subscription confirmed

    Note over Client,Server: Updates
    Server--)Client: notifications/resources/updated
    Client-&gt;&gt;Server: resources/read
    Server--&gt;&gt;Client: Updated contents</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="资源" tabindex="-1">资源 <a class="header-anchor" href="#资源" aria-label="Permalink to &quot;资源&quot;">​</a></h3><p>资源定义包括：</p><details class="mcp-en"><summary>英文对照</summary><p>A resource definition includes:</p></details><ul><li><code>uri</code> :资源的唯一标识符</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`uri\`: Unique identifier for the resource</p></details><ul><li><code>name</code> :资源名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: The name of the resource.</p></details><ul><li><code>title</code> :用于显示目的的资源的可选人读名称。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`title\`: Optional human-readable name of the resource for display purposes.</p></details><ul><li><code>description</code> :可选描述</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`description\`: Optional description</p></details><ul><li><code>icons</code> :在用户界面中显示的可选图标阵列</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`icons\`: Optional array of icons for display in user interfaces</p></details><ul><li><code>mimeType</code> :可选的MIME类型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`mimeType\`: Optional MIME type</p></details><ul><li><code>size</code> :可选的字节大小</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`size\`: Optional size in bytes</p></details><h3 id="资源目录" tabindex="-1">资源目录 <a class="header-anchor" href="#资源目录" aria-label="Permalink to &quot;资源目录&quot;">​</a></h3><p>资源可以包含文本或二进制数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Resources can contain either text or binary data:</p></details><h4 id="文本内容" tabindex="-1">文本内容 <a class="header-anchor" href="#文本内容" aria-label="Permalink to &quot;文本内容&quot;">​</a></h4><p><em>json</em></p><pre><code>{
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
}</code></pre><p>客户端可以使用这些注释来：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients can use these annotations to:</p></details><p>-根据预定受众过滤资源</p><details class="mcp-en"><summary>英文对照</summary><p>- Filter resources based on their intended audience</p></details><ul><li>优先安排哪些资源应纳入背景</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prioritize which resources to include in context</p></details><ul><li>以调整显示修改时间或排序</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Display modification times or sort by recency</p></details><h2 id="通用铀ri计划" tabindex="-1">通用铀RI计划 <a class="header-anchor" href="#通用铀ri计划" aria-label="Permalink to &quot;通用铀RI计划&quot;">​</a></h2><p>协议定义了几个标准的URI方案。 这份清单并非详尽无遗——执行总是可以自由使用额外的、定制的URI计划。</p><details class="mcp-en"><summary>英文对照</summary><p>The protocol defines several standard URI schemes. This list not exhaustive—implementations are always free to use additional, custom URI schemes.</p></details><h3 id="https" tabindex="-1">https:// <a class="header-anchor" href="#https" aria-label="Permalink to &quot;https://&quot;">​</a></h3><p>曾代表网上可用的资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Used to represent a resource available on the web.</p></details><p>服务器 应该 只有在客户端能够直接从网络上获取和加载资源时，才使用此方案—— 即不需要通过 MCP 服务器读取资源。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD use this scheme only when the client is able to fetch and load the resource directly from the web on its own—that is, it doesn’t need to read the resource via the MCP server.</p></details><p>对于其他用途案例，服务器 应该 更喜欢使用另一个URI方案，或者定义一个自定义方案，即使服务器本身会通过互联网下载资源内容。</p><details class="mcp-en"><summary>英文对照</summary><p>For other use cases, servers SHOULD prefer to use another URI scheme, or define a custom one, even if the server will itself be downloading resource contents over the internet.</p></details><h3 id="file" tabindex="-1">file:// <a class="header-anchor" href="#file" aria-label="Permalink to &quot;file://&quot;">​</a></h3><p>用来识别行为类似文件系统的资源。 然而，资源不需要映射到实际的物理文件系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Used to identify resources that behave like a filesystem. However, the resources do not need to map to an actual physical filesystem.</p></details><p>MCP 服务器 可以 以XDG MIME 类型识别文件：//资源，如 <code>inode/directory</code> ，以表示非常规文件(如目录)，否则没有标准MIME 类型。</p><p><a href="https://specifications.freedesktop.org/shared-mime-info-spec/0.14/ar01s02.html#id-1.3.14" target="_blank" rel="noreferrer">XDG MIME type</a></p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers MAY identify file:// resources with an XDG MIME type, like \`inode/directory\`, to represent non-regular files (such as directories) that don’t otherwise have a standard MIME type.</p></details><h3 id="git" tabindex="-1">git:// <a class="header-anchor" href="#git" aria-label="Permalink to &quot;git://&quot;">​</a></h3><p>Git版本控制集成。</p><details class="mcp-en"><summary>英文对照</summary><p>Git version control integration.</p></details><h3 id="自定义-uri-方案" tabindex="-1">自定义 URI 方案 <a class="header-anchor" href="#自定义-uri-方案" aria-label="Permalink to &quot;自定义 URI 方案&quot;">​</a></h3><p>自定义URI计划 必须 符合RFC3986，并计入上述指导。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc3986" target="_blank" rel="noreferrer">RFC3986</a></p><details class="mcp-en"><summary>英文对照</summary><p>Custom URI schemes MUST be in accordance with RFC3986, taking the above guidance in to account.</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>服务器 应该 返回常见故障的标准 JSON-RPC 错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return standard JSON-RPC errors for common failure cases:</p></details><ul><li>资源未找到： <code>-32002</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Resource not found: \`-32002\`</p></details><ul><li>内部错误： <code>-32603</code></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: \`-32603\`</p></details><p>示例错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 5,
  &quot;error&quot;: {
    &quot;code&quot;: -32002,
    &quot;message&quot;: &quot;Resource not found&quot;,
    &quot;data&quot;: {
      &quot;uri&quot;: &quot;file:///nonexistent.txt&quot;
    }
  }
}</code></pre><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><ol><li>服务器 必须 验证所有资源 URI</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST validate all resource URIs</p></details><ol start="2"><li>对敏感资源实施访问控制 应该</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Access controls SHOULD be implemented for sensitive resources</p></details><ol start="3"><li>二进制数据 必须 被正确编码</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Binary data MUST be properly encoded</p></details><ol start="4"><li>运行前检查资源权限 应该</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Resource permissions SHOULD be checked before operations</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,189)])])}const q=t(r,[["render",i]]);export{d as __pageData,q as default};
