import{_ as t,o as a,c as o,a2 as s}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"自动补全","description":"","frontmatter":{"title":"自动补全","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/specification/2026-07-28/server/utilities/completion.md","filePath":"mcp/zh/specification/2026-07-28/server/utilities/completion.md"}'),l={name:"mcp/zh/specification/2026-07-28/server/utilities/completion.md"};function r(i,e,m,n,u,p){return a(),o("div",null,[...e[0]||(e[0]=[s(`<h1 id="自动补全" tabindex="-1">自动补全 <a class="header-anchor" href="#自动补全" aria-label="Permalink to &quot;自动补全&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/utilities/completion.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Completion</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>模型上下文协议 ( MCP )为服务器提供了一种标准的方法，为提示和资源模板的参数提供自动补全建议。 当用户为特定提示(以名称识别)或资源模板(以URI识别)填充参数值时，服务器可以提供上下文建议。</p><details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to offer autocompletion suggestions for the arguments of prompts and resource templates. When users are filling in argument values for a specific prompt (identified by name) or resource template (identified by URI), servers can provide contextual suggestions.</p></details><p><strong>说明</strong></p><p>为便于阅读，本页的请求示例省略了 <code>_meta</code> 请求元数据（<code>io.modelcontextprotocol/protocolVersion</code>、<code>io.modelcontextprotocol/clientInfo</code> 和 <code>io.modelcontextprotocol/clientCapabilities</code>）。实际发送的每个请求都必须包含 <code>_meta</code> 中的必填字段，详见 <code>_meta</code>。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/overview.html">基础协议概览</a></p><details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the \`_meta\` request metadata (\`io.modelcontextprotocol/protocolVersion\`, \`io.modelcontextprotocol/clientInfo\`, and \`io.modelcontextprotocol/clientCapabilities\`). Every request MUST include the required \`_meta\` fields; see \`_meta\`.</p></details><h2 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h2><p>在 MCP 中完成，旨在支持类似于IDE代码完成的交互式用户体验。</p><details class="mcp-en"><summary>英文对照</summary><p>Completion in MCP is designed to support interactive user experiences similar to IDE code completion.</p></details><p>例如，应用程序可能在下拉或弹出菜单中显示完成建议作为用户类型，能够从可用的选项中过滤和选择。</p><details class="mcp-en"><summary>英文对照</summary><p>For example, applications may show completion suggestions in a dropdown or popup menu as users type, with the ability to filter and select from available options.</p></details><p>然而，执行是自由的，可以通过任何适合其需要的接口模式来显示完成情况——协议本身没有规定任何具体的用户互动模式。</p><details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose completion through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>支持完成的服务器 必须 声明 <code>completions</code> 能力：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers that support completions MUST declare the \`completions\` capability:</p></details><p><em>json</em></p><pre><code>{
  &quot;capabilities&quot;: {
    &quot;completions&quot;: {}
  }
}</code></pre><h2 id="协议消息" tabindex="-1">协议消息 <a class="header-anchor" href="#协议消息" aria-label="Permalink to &quot;协议消息&quot;">​</a></h2><h3 id="请求完成" tabindex="-1">请求完成 <a class="header-anchor" href="#请求完成" aria-label="Permalink to &quot;请求完成&quot;">​</a></h3><p>为了获得完成建议，客户端发送一个 <code>completion/complete</code> 请求，具体说明正在通过一个参考类型完成哪些内容：</p><details class="mcp-en"><summary>英文对照</summary><p>To get completion suggestions, clients send a \`completion/complete\` request specifying what is being completed through a reference type:</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;completion/complete&quot;,
  &quot;params&quot;: {
    &quot;ref&quot;: {
      &quot;type&quot;: &quot;ref/prompt&quot;,
      &quot;name&quot;: &quot;code_review&quot;
    },
    &quot;argument&quot;: {
      &quot;name&quot;: &quot;language&quot;,
      &quot;value&quot;: &quot;py&quot;
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;completion&quot;: {
      &quot;values&quot;: [&quot;python&quot;, &quot;pytorch&quot;, &quot;pyside&quot;],
      &quot;total&quot;: 10,
      &quot;hasMore&quot;: true
    }
  }
}</code></pre><p>对于具有多个参数的提示或URI模板，客户端应当将之前的完成内容包含在 <code>context.arguments</code> 对象中，以便为后续请求提供上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>For prompts or URI templates with multiple arguments, clients should include previous completions in the \`context.arguments\` object to provide context for subsequent requests.</p></details><p>请：</p><details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;completion/complete&quot;,
  &quot;params&quot;: {
    &quot;ref&quot;: {
      &quot;type&quot;: &quot;ref/prompt&quot;,
      &quot;name&quot;: &quot;code_review&quot;
    },
    &quot;argument&quot;: {
      &quot;name&quot;: &quot;framework&quot;,
      &quot;value&quot;: &quot;fla&quot;
    },
    &quot;context&quot;: {
      &quot;arguments&quot;: {
        &quot;language&quot;: &quot;python&quot;
      }
    }
  }
}</code></pre><p>答复：</p><details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;completion&quot;: {
      &quot;values&quot;: [&quot;flask&quot;],
      &quot;total&quot;: 1,
      &quot;hasMore&quot;: false
    }
  }
}</code></pre><h3 id="参考类型" tabindex="-1">参考类型 <a class="header-anchor" href="#参考类型" aria-label="Permalink to &quot;参考类型&quot;">​</a></h3><p>协议支持两种类型的完成引用：</p><details class="mcp-en"><summary>英文对照</summary><p>The protocol supports two types of completion references:</p></details><table tabindex="0"><thead><tr><th>类型<br><small>Type</small></th><th>说明<br><small>Description</small></th><th>示例<br><small>Example</small></th></tr></thead><tbody><tr><td><code>ref/prompt</code></td><td>引用一个名词提示<br><small>References a prompt by name</small></td><td><code>{&quot;type&quot;: &quot;ref/prompt&quot;, &quot;name&quot;: &quot;code_review&quot;}</code></td></tr><tr><td><code>ref/resource</code></td><td>引用资源 URI 或 URI 模板<br><small>References a resource URI or URI template</small></td><td><code>{&quot;type&quot;: &quot;ref/resource&quot;, &quot;uri&quot;: &quot;file:///{path}&quot;}</code></td></tr></tbody></table><h3 id="完成结果" tabindex="-1">完成结果 <a class="header-anchor" href="#完成结果" aria-label="Permalink to &quot;完成结果&quot;">​</a></h3><p>服务器返回一系列按相关性排序的完成值，其内容为：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers return an array of completion values ranked by relevance, with:</p></details><p>-每份答复最多100件</p><details class="mcp-en"><summary>英文对照</summary><p>- Maximum 100 items per response</p></details><p>-可选的可选匹配总数</p><details class="mcp-en"><summary>英文对照</summary><p>- Optional total number of available matches</p></details><ul><li>布尔表示是否还有其他结果</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Boolean indicating if additional results exist</p></details><h2 id="消息流" tabindex="-1">消息流 <a class="header-anchor" href="#消息流" aria-label="Permalink to &quot;消息流&quot;">​</a></h2><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Client
    participant Server

    Note over Client: User types argument
    Client-&gt;&gt;Server: completion/complete
    Server--&gt;&gt;Client: Completion suggestions

    Note over Client: User continues typing
    Client-&gt;&gt;Server: completion/complete
    Server--&gt;&gt;Client: Refined suggestions</code></pre><h2 id="数据类型" tabindex="-1">数据类型 <a class="header-anchor" href="#数据类型" aria-label="Permalink to &quot;数据类型&quot;">​</a></h2><h3 id="请求完成-1" tabindex="-1">请求完成 <a class="header-anchor" href="#请求完成-1" aria-label="Permalink to &quot;请求完成&quot;">​</a></h3><ul><li><code>ref</code> : A <code>PromptReference</code> 或 <code>ResourceTemplateReference</code> . 对于 <code>ResourceTemplateReference</code> , <code>uri</code> 是一个URI或URI模板。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`ref\`: A \`PromptReference\` or \`ResourceTemplateReference\`. For \`ResourceTemplateReference\`, \`uri\` is a URI or URI template.</p></details><ul><li><code>argument</code> :包含：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`argument\`: Object containing:</p></details><ul><li><code>name</code> :参数名称</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`name\`: Argument name</p></details><ul><li><code>value</code> :当前值</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`value\`: Current value</p></details><ul><li><code>context</code> :包含：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`context\`: Optional object containing:</p></details><ul><li><code>arguments</code> :可选的将已经解析的参数名称映射到它们的值。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`arguments\`: Optional mapping of already-resolved argument names to their values.</p></details><h3 id="完整结果" tabindex="-1">完整结果 <a class="header-anchor" href="#完整结果" aria-label="Permalink to &quot;完整结果&quot;">​</a></h3><ul><li><code>completion</code> :包含：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`completion\`: Object containing:</p></details><ul><li><code>values</code> :建议组合(最多100个)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`values\`: Array of suggestions (max 100)</p></details><ul><li><code>total</code> :可选总匹配</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`total\`: Optional total matches</p></details><ul><li><code>hasMore</code> :可选附加结果旗</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`hasMore\`: Optional additional results flag</p></details><h2 id="错误处理" tabindex="-1">错误处理 <a class="header-anchor" href="#错误处理" aria-label="Permalink to &quot;错误处理&quot;">​</a></h2><p>服务器 应该 返回常见故障的标准 JSON-RPC 错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return standard JSON-RPC errors for common failure cases:</p></details><ul><li>找不到方法： <code>-32601</code> (不支持能力)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Method not found: \`-32601\` (Capability not supported)</p></details><ul><li>无效的提示名称： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Invalid prompt name: \`-32602\` (Invalid params)</p></details><ul><li>缺少必要的论据： <code>-32602</code> (无效参数)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Missing required arguments: \`-32602\` (Invalid params)</p></details><ul><li>内部错误： <code>-32603</code> (内部错误)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: \`-32603\` (Internal error)</p></details><h2 id="实现注意事项" tabindex="-1">实现注意事项 <a class="header-anchor" href="#实现注意事项" aria-label="Permalink to &quot;实现注意事项&quot;">​</a></h2><ol><li>服务器 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Servers SHOULD:</p></details><p>-按相关性排序的返回建议</p><details class="mcp-en"><summary>英文对照</summary><p>- Return suggestions sorted by relevance</p></details><ul><li>酌情实施模糊的匹配</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement fuzzy matching where appropriate</p></details><ul><li>要求完成的费率限制</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Rate limit completion requests</p></details><ul><li>验证所有输入</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all inputs</p></details><ol start="2"><li>客户端 应该 :</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details><ul><li>取消快速完成请求</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Debounce rapid completion requests</p></details><ul><li>酌情取得缓存完成结果</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Cache completion results where appropriate</p></details><ul><li>处理缺失或部分结果优雅</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Handle missing or partial results gracefully</p></details><h2 id="安全" tabindex="-1">安全 <a class="header-anchor" href="#安全" aria-label="Permalink to &quot;安全&quot;">​</a></h2><p>执行 必须 :</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST:</p></details><ul><li>验证所有完成投入</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Validate all completion inputs</p></details><ul><li>执行适当的限制费率措施</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implement appropriate rate limiting</p></details><ul><li>控制敏感建议的访问</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Control access to sensitive suggestions</p></details><ul><li>防止基于完成的信息披露</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prevent completion-based information disclosure</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,125)])])}const q=t(l,[["render",r]]);export{d as __pageData,q as default};
