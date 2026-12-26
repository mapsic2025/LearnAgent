import{_ as t,o as r,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const c=JSON.parse('{"title":"已发布服务器的版本管理","description":"","frontmatter":{"title":"已发布服务器的版本管理","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/registry/versioning.md","filePath":"mcp/zh/registry/versioning.md"}'),o={name:"mcp/zh/registry/versioning.md"};function n(l,e,i,d,m,u){return r(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="已发布服务器的版本管理" tabindex="-1">已发布服务器的版本管理 <a class="header-anchor" href="#已发布服务器的版本管理" aria-label="Permalink to &quot;已发布服务器的版本管理&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　MCP 注册表　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/versioning.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Versioning Published MCP Servers</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p><strong>说明</strong></p><p>MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。</p><p><a href="https://github.com/modelcontextprotocol/registry/issues" target="_blank" rel="noreferrer">GitHub</a></p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details><p>MCP 服务器 必须 在 <code>server.json</code> 中定义一个版本字符串。 例如：</p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST define a version string in \`server.json\`. For example:</p></details><p><em>json server.json highlight6</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;io.github.username/email-integration-mcp&quot;,
  &quot;title&quot;: &quot;Email Integration&quot;,
  &quot;description&quot;: &quot;Send emails and manage email accounts&quot;,
  &quot;version&quot;: &quot;1.0.0&quot;,
  &quot;packages&quot;: [
    {
      &quot;registryType&quot;: &quot;npm&quot;,
      &quot;identifier&quot;: &quot;@username/email-integration-mcp&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      }
    }
  ]
}</code></pre><p>版本字符串 必须 服务器的每个出版物都是独有的。 版本字符串(和其他元数据)一旦发布，就不能更改。</p><details class="mcp-en"><summary>英文对照</summary><p>The version string MUST be unique for each publication of the server. Once published, the version string (and other metadata) cannot be changed.</p></details><h2 id="版本格式" tabindex="-1">版本格式 <a class="header-anchor" href="#版本格式" aria-label="Permalink to &quot;版本格式&quot;">​</a></h2><p>MCP 注册员建议语义化版本，但支持任何版本字符串格式。 当服务器发布时， MCP 注册局将尝试将其版本解析为语义版本字符串，以进行排序，并在适当时将版本标为&quot;最晚&quot;. 如果解析失败，该版本将永远标注为&quot;最新&quot;.</p><p><a href="https://semver.org/" target="_blank" rel="noreferrer">semantic versioning</a></p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry recommends semantic versioning, but supports any version string format. When a server is published, the MCP Registry will attempt to parse its version as a semantic version string for sorting purposes, and will mark the version as &quot;latest&quot; if appropriate. If parsing fails, the version will always be marked as &quot;latest&quot;.</p></details><p><strong>警告</strong></p><p>如果服务器使用语义版本字符串但发布一个符合_not_语义版本的新版本，即使它会在其他语义版本字符串之前排序，新版本也会被标记为&quot;最晚&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>If a server uses semantic version strings but publishes a new version that does _not_ conform to semantic versioning, the new version will be marked as &quot;latest&quot; even if it would otherwise be sorted before the semantic version strings.</p></details><p>作为防止错误的机制， MCP 注册处禁止似乎指代版本范围的版本字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>As an error prevention mechanism, the MCP Registry prohibits version strings that appear to refer to ranges of versions.</p></details><table tabindex="0"><thead><tr><th>示例<br><small>Example</small></th><th>类型<br><small>Type</small></th><th>指导<br><small>Guidance</small></th></tr></thead><tbody><tr><td><code>1.0.0</code></td><td>语义版本<br><small>semantic version</small></td><td>建议<br><small>Recommended</small></td></tr><tr><td><code>2.1.3-alpha</code></td><td>语义预释<br><small>semantic prerelease</small></td><td>建议<br><small>Recommended</small></td></tr><tr><td><code>1.0.0-beta.1</code></td><td>语义预释<br><small>semantic prerelease</small></td><td>建议<br><small>Recommended</small></td></tr><tr><td><code>3.0.0-rc.2</code></td><td>语义预释<br><small>semantic prerelease</small></td><td>建议<br><small>Recommended</small></td></tr><tr><td><code>2025.11.25</code></td><td>语义日期<br><small>semantic date</small></td><td>建议<br><small>Recommended</small></td></tr><tr><td><code>2025.6.18</code></td><td>语义日期<br><small>semantic date</small></td><td>建议(QQCaution!) !<br><small>Recommended (⚠️Caution!⚠️)</small></td></tr><tr><td><code>2025.06.18</code></td><td>非语义日期<br><small>non-semantic date</small></td><td>允许( QQCaution !@%%%)<br><small>Allowed (⚠️Caution!⚠️)</small></td></tr><tr><td><code>2025-06-18</code></td><td>非语义日期<br><small>non-semantic date</small></td><td>允许<br><small>Allowed</small></td></tr><tr><td><code>v1.0</code></td><td>前缀版本<br><small>prefixed version</small></td><td>允许<br><small>Allowed</small></td></tr><tr><td><code>^1.2.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>~1.2.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>&gt;=1.2.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>&lt;=1.2.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>&gt;1.2.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>&lt;1.2.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>1.x</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>1.2.*</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>1 - 2</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr><tr><td><code>1.2 &amp;#124;&amp;#124; 1.3</code></td><td>版本范围<br><small>version range</small></td><td>禁止的<br><small>Prohibited</small></td></tr></tbody></table><h2 id="最佳实践" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h2><h3 id="使用语义版本" tabindex="-1">使用语义版本 <a class="header-anchor" href="#使用语义版本" aria-label="Permalink to &quot;使用语义版本&quot;">​</a></h3><p>使用语义化版本字符串。</p><p><a href="https://semver.org/" target="_blank" rel="noreferrer">semantic versioning</a></p><details class="mcp-en"><summary>英文对照</summary><p>Use semantic versioning for version strings.</p></details><h3 id="以软件包版本对齐服务器版本" tabindex="-1">以软件包版本对齐服务器版本 <a class="header-anchor" href="#以软件包版本对齐服务器版本" aria-label="Permalink to &quot;以软件包版本对齐服务器版本&quot;">​</a></h3><p>对于本地服务器，将服务器版本与基础软件包版本一致，以防止混淆：</p><details class="mcp-en"><summary>英文对照</summary><p>For local servers, align the server version with the underlying package version in order to prevent confusion:</p></details><p><em>json server.json highlight27</em></p><pre><code>{
  &quot;version&quot;: &quot;1.2.3&quot;,
  &quot;packages&quot;: [
    {
      &quot;registryType&quot;: &quot;npm&quot;,
      &quot;identifier&quot;: &quot;@my-username/my-server&quot;,
      &quot;version&quot;: &quot;1.2.3&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      }
    }
  ]
}</code></pre><p>如果有多个内在包，请使用服务器版本来表示总体发行版本：</p><details class="mcp-en"><summary>英文对照</summary><p>If there are multiple underlying packages, use the server version to indicate the overall release version:</p></details><p><em>json server.json highlight2715</em></p><pre><code>{
  &quot;version&quot;: &quot;1.3.0&quot;,
  &quot;packages&quot;: [
    {
      &quot;registryType&quot;: &quot;npm&quot;,
      &quot;identifier&quot;: &quot;@my-username/my-server&quot;,
      &quot;version&quot;: &quot;1.3.0&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      }
    },
    {
      &quot;registryType&quot;: &quot;nuget&quot;,
      &quot;identifier&quot;: &quot;MyUsername.MyServer&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      }
    }
  ]
}</code></pre><h3 id="用远程-api-版本对齐服务器版本" tabindex="-1">用远程 API 版本对齐服务器版本 <a class="header-anchor" href="#用远程-api-版本对齐服务器版本" aria-label="Permalink to &quot;用远程 API 版本对齐服务器版本&quot;">​</a></h3><p>对于带有API版本的远程服务器，服务器版本应当与API版本保持一致：</p><details class="mcp-en"><summary>英文对照</summary><p>For remote servers with an API version, the server version should align with the API version:</p></details><p><em>json server.json highlight26</em></p><pre><code>{
  &quot;version&quot;: &quot;2.1.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://api.myservice.com/mcp/v2.1&quot;
    }
  ]
}</code></pre><h3 id="仅用于书记官处更新的预发版本" tabindex="-1">仅用于书记官处更新的预发版本 <a class="header-anchor" href="#仅用于书记官处更新的预发版本" aria-label="Permalink to &quot;仅用于书记官处更新的预发版本&quot;">​</a></h3><p>如果您预计会多次发布服务器_不修改基础软件包或远程 URL ——例如，更新元数据的其他部分—— 使用语义预释版本：</p><details class="mcp-en"><summary>英文对照</summary><p>If you anticipate publishing a server multiple times _without_ changing the underlying package or remote URL — for example, to update other parts of the metadata — use semantic prerelease versions:</p></details><p><em>json server.json highlight2</em></p><pre><code>{
  &quot;version&quot;: &quot;1.2.3-1&quot;,
  &quot;packages&quot;: [
    {
      &quot;registryType&quot;: &quot;npm&quot;,
      &quot;identifier&quot;: &quot;@my-username/my-server&quot;,
      &quot;version&quot;: &quot;1.2.3&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      }
    }
  ]
}</code></pre><p><strong>警告</strong></p><p>根据语义版本，像 <code>1.2.3-1</code> 这样的预释版本在常规语义版本之前排序，比如 <code>1.2.3</code> . 因此，如果发布一个预释版本_after_其对应的正则版本，预释版本将不会被标记为&quot;最新&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>According to semantic versioning, prerelease versions such as \`1.2.3-1\` are sorted before regular semantic versions such as \`1.2.3\`. Therefore, if you publish a prerelease version _after_ its corresponding regular version, the prerelease version will not be marked as &quot;latest&quot;.</p></details><h2 id="建议" tabindex="-1">建议 <a class="header-anchor" href="#建议" aria-label="Permalink to &quot;建议&quot;">​</a></h2><p>MCP 登记汇总器 应该 :</p><details class="mcp-en"><summary>英文对照</summary><p>MCP Registry aggregators SHOULD:</p></details><ol><li>试图尽可能将版本解释为语义版本</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Attempt to interpret versions as semantic versions when possible</p></details><ol start="2"><li>使用以下版本的比较规则：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Use the following version comparison rules:</p></details><p>-如果一个版本被标为&quot;最晚&quot;，就当是后来</p><details class="mcp-en"><summary>英文对照</summary><p>- If one version is marked as &quot;latest&quot;, treat it as later</p></details><p>-如果两个版本都是有效的语义版本，则使用语义版本比较规则</p><details class="mcp-en"><summary>英文对照</summary><p>- If both versions are valid semantic versions, use semantic versioning comparison rules</p></details><p>-如果两个版本都不是有效的语义版本，则比较已公布的时间戳</p><details class="mcp-en"><summary>英文对照</summary><p>- If neither versions are valid semantic versions, compare published timestamp</p></details><p>-如果一个版本是有效的语义版本，而另一个版本不是，则将语义版本作为以后的处理</p><details class="mcp-en"><summary>英文对照</summary><p>- If one version is a valid semantic version and the other is not, treat the semantic version as later</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,67)])])}const q=t(o,[["render",n]]);export{c as __pageData,q as default};
