import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const q=JSON.parse('{"title":"发布远程服务器","description":"","frontmatter":{"title":"发布远程服务器","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/registry/remote-servers.md","filePath":"mcp/zh/registry/remote-servers.md"}'),r={name:"mcp/zh/registry/remote-servers.md"};function n(u,e,i,c,m,p){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="发布远程服务器" tabindex="-1">发布远程服务器 <a class="header-anchor" href="#发布远程服务器" aria-label="Permalink to &quot;发布远程服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　MCP 注册表　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/remote-servers.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Publishing Remote Servers</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p><strong>说明</strong></p><p>MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。</p><p><a href="https://github.com/modelcontextprotocol/registry/issues" target="_blank" rel="noreferrer">GitHub</a></p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details><p>MCP 注册处通过 <code>server.json</code> 中的 <code>remotes</code> 属性支持远程 MCP 服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry supports remote MCP servers via the \`remotes\` property in \`server.json\`:</p></details><p><em>json server.json highlight7-12</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;com.example/acme-analytics&quot;,
  &quot;title&quot;: &quot;ACME Analytics&quot;,
  &quot;description&quot;: &quot;Real-time business intelligence and reporting platform&quot;,
  &quot;version&quot;: &quot;2.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://analytics.example.com/mcp&quot;
    }
  ]
}</code></pre><p>一个远程服务器 必须 在其指定的URL上可以公开访问。</p><details class="mcp-en"><summary>英文对照</summary><p>A remote server MUST be publicly accessible at its specified URL.</p></details><p>仅拥有 <code>remotes</code> 的服务器不需要 <code>packages</code> 条目，因此软件包类型中描述的软件包所有权验证不适用。</p><details class="mcp-en"><summary>英文对照</summary><p>A server with only \`remotes\` does not need a \`packages\` entry, so the package ownership verification described in Package Types does not apply.</p></details><h2 id="所有权核查" tabindex="-1">所有权核查 <a class="header-anchor" href="#所有权核查" aria-label="Permalink to &quot;所有权核查&quot;">​</a></h2><p>当您发布时，注册处会使用您的认证方法验证您控制服务器中的命名空间 <code>name</code> 。 它不验证您是否控制远程 URL，不论认证方法如何：</p><details class="mcp-en"><summary>英文对照</summary><p>When you publish, the Registry verifies that you control the namespace in the server \`name\` using your authentication method. It does not verify that you control the remote URL, regardless of authentication method:</p></details><ul><li>有了 GitHub 认证，一个名为 <code>io.github.my-username/weather</code> 的服务器证明了对 <code>my-username</code> GitHub 账户的控制，而不是对服务远程URL的域的控制。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- With GitHub authentication, a server named \`io.github.my-username/weather\` proves control of the \`my-username\` GitHub account, not of the domain serving the remote URL.</p></details><p>-通过DNS认证或HTTP认证，一个名为 <code>com.example/weather</code> 的服务器证明了对 <code>example.com</code> 的控制，但注册处没有检查远程URL是否在 <code>example.com</code> 上。</p><details class="mcp-en"><summary>英文对照</summary><p>- With DNS authentication or HTTP authentication, a server named \`com.example/weather\` proves control of \`example.com\`, but the Registry does not check that the remote URL is on \`example.com\`.</p></details><p>如果远程 URL在您控制的域上，请考虑使用 DNS 或 HTTP 认证，服务器名称会反映该域。 这样用户就可以看到服务器名称和远程URL属于同一个出版商。</p><details class="mcp-en"><summary>英文对照</summary><p>If your remote URL is on a domain you control, consider using DNS or HTTP authentication so the server name reflects that domain. This lets users see that the server name and remote URL belong to the same publisher.</p></details><p>多个服务器名称可以引用相同的远程URL. 现有的列表并不保留该URL，也不阻止其他出版商在它们控制的命名空间下将其列出。 共享一个URL不会给予发布，编辑或改变另一个出版商上市状态的许可。</p><details class="mcp-en"><summary>英文对照</summary><p>Multiple server names can reference the same remote URL. An existing listing does not reserve that URL or prevent another publisher from listing it under a namespace they control. Sharing a URL does not grant permission to publish, edit, or change the status of another publisher&#39;s listing.</p></details><p>消费者应当通过服务器名称和版本，而不是远程URL，识别注册记录。 URL查询可能匹配多个服务器名称，每个服务器名称都有自己的元数据，头，以及模板变量。 不得合并配置或推断发布者对共享URL的所有权或认可。</p><details class="mcp-en"><summary>英文对照</summary><p>Consumers should identify registry records by server name and version, not by remote URL. A URL lookup may match multiple server names, each with its own metadata, headers, and template variables. Do not merge configurations or infer publisher ownership or endorsement from a shared URL.</p></details><h2 id="传输类型" tabindex="-1">传输类型 <a class="header-anchor" href="#传输类型" aria-label="Permalink to &quot;传输类型&quot;">​</a></h2><p>远程服务器应使用 Streamable HTTP 传输机。 SSE传输被弃用，因此发布一个 <code>&quot;sse&quot;</code> 远程只用于支持现有的客户端。 远程服务器也可以在不同URL同时支持两种传输。</p><p><a href="/LearnAgent/mcp/zh/specification/draft/deprecated.html">已弃用与已移除的功能</a></p><details class="mcp-en"><summary>英文对照</summary><p>Remote servers should use the Streamable HTTP transport. The SSE transport is deprecated, so publish an \`&quot;sse&quot;\` remote only to support existing clients. Remote servers can also support both transports simultaneously at different URLs.</p></details><p>指定传输方式，将 <code>remotes</code> 项的 <code>type</code> 属性设置为 <code>&quot;streamable-http&quot;</code> 或 <code>&quot;sse&quot;</code> 项：</p><details class="mcp-en"><summary>英文对照</summary><p>Specify the transport by setting the \`type\` property of the \`remotes\` entry to either \`&quot;streamable-http&quot;\` or \`&quot;sse&quot;\`:</p></details><p><em>json server.json highlight913</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;com.example/acme-analytics&quot;,
  &quot;title&quot;: &quot;ACME Analytics&quot;,
  &quot;description&quot;: &quot;Real-time business intelligence and reporting platform&quot;,
  &quot;version&quot;: &quot;2.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://analytics.example.com/mcp&quot;
    },
    {
      &quot;type&quot;: &quot;sse&quot;,
      &quot;url&quot;: &quot;https://analytics.example.com/sse&quot;
    }
  ]
}</code></pre><h2 id="url-模板变量" tabindex="-1">URL 模板变量 <a class="header-anchor" href="#url-模板变量" aria-label="Permalink to &quot;URL 模板变量&quot;">​</a></h2><p>远程服务器可以使用 <code>{curly_braces}</code> 注解定义URL模板变量。 这样可以进行多租户部署，在其中，单一服务器定义可以支持多个端点并具有可配置值：</p><details class="mcp-en"><summary>英文对照</summary><p>Remote servers can define URL template variables using \`{curly_braces}\` notation. This enables multi-tenant deployments where a single server definition can support multiple endpoints with configurable values:</p></details><p><em>json server.json highlight10-17</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;com.example/acme-analytics&quot;,
  &quot;title&quot;: &quot;ACME Analytics&quot;,
  &quot;description&quot;: &quot;Real-time business intelligence and reporting platform&quot;,
  &quot;version&quot;: &quot;2.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://{tenant_id}.analytics.example.com/mcp&quot;,
      &quot;variables&quot;: {
        &quot;tenant_id&quot;: {
          &quot;description&quot;: &quot;Your tenant identifier (e.g., &#39;us-cell1&#39;, &#39;emea-cell1&#39;)&quot;,
          &quot;isRequired&quot;: true
        }
      }
    }
  ]
}</code></pre><p>当配置此服务器时，用户会提供其 <code>tenant_id</code> 值，URL模板会解析到适当的端点(例如 <code>https://us-cell1.analytics.example.com/mcp</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>When configuring this server, users provide their \`tenant_id\` value, and the URL template gets resolved to the appropriate endpoint (e.g., \`https://us-cell1.analytics.example.com/mcp\`).</p></details><p>变量支持像 <code>default</code> , <code>choices</code> ，和 <code>isSecret</code> 这样的附加属性：</p><details class="mcp-en"><summary>英文对照</summary><p>Variables support additional properties like \`default\`, \`choices\`, and \`isSecret\`:</p></details><p><em>json server.json highlight12-22</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;com.example/multi-region-mcp&quot;,
  &quot;title&quot;: &quot;Multi-Region MCP&quot;,
  &quot;description&quot;: &quot;MCP server with regional endpoints&quot;,
  &quot;version&quot;: &quot;1.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://api.example.com/{region}/mcp&quot;,
      &quot;variables&quot;: {
        &quot;region&quot;: {
          &quot;description&quot;: &quot;Deployment region&quot;,
          &quot;isRequired&quot;: true,
          &quot;choices&quot;: [
            &quot;us-east-1&quot;,
            &quot;eu-west-1&quot;,
            &quot;ap-southeast-1&quot;
          ],
          &quot;default&quot;: &quot;us-east-1&quot;
        }
      }
    }
  ]
}</code></pre><h2 id="http-请求头" tabindex="-1">HTTP 请求头 <a class="header-anchor" href="#http-请求头" aria-label="Permalink to &quot;HTTP 请求头&quot;">​</a></h2><p>MCP 可以指示客户端发送特定的HTTP头，方法是在 <code>remotes</code> 条目中添加 <code>headers</code> 属性：</p><details class="mcp-en"><summary>英文对照</summary><p>MCP clients can be instructed to send specific HTTP headers by adding the \`headers\` property to the \`remotes\` entry:</p></details><p><em>json server.json highlight11-18</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;com.example/acme-analytics&quot;,
  &quot;title&quot;: &quot;ACME Analytics&quot;,
  &quot;description&quot;: &quot;Real-time business intelligence and reporting platform&quot;,
  &quot;version&quot;: &quot;2.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://analytics.example.com/mcp&quot;,
      &quot;headers&quot;: [
        {
          &quot;name&quot;: &quot;X-API-Key&quot;,
          &quot;description&quot;: &quot;API key for authentication&quot;,
          &quot;isRequired&quot;: true,
          &quot;isSecret&quot;: true
        }
      ]
    }
  ]
}</code></pre><h2 id="支持远程和非远程安装" tabindex="-1">支持远程和非远程安装 <a class="header-anchor" href="#支持远程和非远程安装" aria-label="Permalink to &quot;支持远程和非远程安装&quot;">​</a></h2><p><code>remotes</code> 属性可以与 <code>server.json</code> 中的 <code>packages</code> 属性共存，以便让 MCP 宿主应用选择首选的安装方法。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`remotes\` property can coexist with the \`packages\` property in \`server.json\` in order to allow MCP host applications to choose the preferred method of installation.</p></details><p><em>json server.json highlight7-22</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;io.github.username/email-integration-mcp&quot;,
  &quot;title&quot;: &quot;Email Integration&quot;,
  &quot;description&quot;: &quot;Send emails and manage email accounts&quot;,
  &quot;version&quot;: &quot;1.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://email.example.com/mcp&quot;
    }
  ],
  &quot;packages&quot;: [
    {
      &quot;registryType&quot;: &quot;npm&quot;,
      &quot;identifier&quot;: &quot;@example/email-integration-mcp&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      }
    }
  ]
}</code></pre><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,59)])])}const d=t(r,[["render",n]]);export{q as __pageData,d as default};
