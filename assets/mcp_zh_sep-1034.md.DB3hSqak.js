import{_ as t,o as a,c as l,a2 as s}from"./chunks/framework.B3-UceDD.js";const c=JSON.parse('{"title":"SEP-1034 · 征询表单的基础类型默认值","description":"","frontmatter":{"title":"SEP-1034 · 征询表单的基础类型默认值","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/sep-1034.md","filePath":"mcp/zh/sep-1034.md"}'),i={name:"mcp/zh/sep-1034.md"};function r(n,e,o,m,p,u){return a(),l("div",null,[...e[0]||(e[0]=[s(`<h1 id="sep-1034-·-征询表单的基础类型默认值" tabindex="-1">SEP-1034 · 征询表单的基础类型默认值 <a class="header-anchor" href="#sep-1034-·-征询表单的基础类型默认值" aria-label="Permalink to &quot;SEP-1034 · 征询表单的基础类型默认值&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　规范改进提案 · 历史记录　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/seps/1034--support-default-values-for-all-primitive-types-in.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>SEP-1034: Support default values for all primitive types in elicitation schemas</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>在引申计划中支持所有原始类型的默认值</p><details class="mcp-en"><summary>英文对照</summary><p>Support default values for all primitive types in elicitation schemas</p></details><p>定稿</p><details class="mcp-en"><summary>英文对照</summary><p>Final</p></details><p>标准类</p><details class="mcp-en"><summary>英文对照</summary><p>Standards Track</p></details><p><strong>说明</strong></p><p>SEP 已经达到最终地位，并被保留为被接受的设计的历史记录。 议定书定稿后所作的修改不反映于此处。 参考当前规范及其更改日志，以说明权威要求。</p><p><a href="https://modelcontextprotocol.io/specification/latest" target="_blank" rel="noreferrer">current specification</a></p><details class="mcp-en"><summary>英文对照</summary><p>This SEP has reached Final status and is preserved as a historical record of the design as accepted. Changes made to the protocol after finalization are not reflected here. Refer to the current specification and its changelog for authoritative requirements.</p></details><table tabindex="0"><thead><tr><th>字段<br><small>Field</small></th><th>值<br><small>Value</small></th></tr></thead><tbody><tr><td>SEP</td><td>1034</td></tr><tr><td>标题<br><small>Title</small></td><td>在引申计划中支持所有原始类型的默认值<br><small>Support default values for all primitive types in elicitation schemas</small></td></tr><tr><td>状态<br><small>Status</small></td><td>定稿<br><small>Final</small></td></tr><tr><td>类型<br><small>Type</small></td><td>标准类<br><small>Standards Track</small></td></tr><tr><td>创建日期<br><small>Created</small></td><td>2025-07-22</td></tr><tr><td>作者<br><small>Author(s)</small></td><td>塔潘·楚格(chugh.tapan)@gmail.com) 互联网档案馆的存檔，存档日期2013-09-02.<br><small>Tapan Chugh (<a href="mailto:chugh.tapan@gmail.com" target="_blank" rel="noreferrer">chugh.tapan@gmail.com</a>)</small><br><a href="https://github.com/gmail" target="_blank" rel="noreferrer">@gmail</a></td></tr><tr><td>提案支持人<br><small>Sponsor</small></td><td>无<br><small>None</small></td></tr><tr><td>PR</td><td>#1034<br><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1034" target="_blank" rel="noreferrer">#1034</a></td></tr></tbody></table><h2 id="摘要" tabindex="-1">摘要 <a class="header-anchor" href="#摘要" aria-label="Permalink to &quot;摘要&quot;">​</a></h2><p>SEP 建议在 MCP 引申计划(StringSchema, NumberSchema，和 EnumSchema)中为所有原始类型添加默认值的支持，扩展仅覆盖布尔Schema的现有支持。</p><details class="mcp-en"><summary>英文对照</summary><p>This SEP recommends adding support for default values to all primitive types in the MCP elicitation schema (StringSchema, NumberSchema, and EnumSchema), extending the existing support that only covers BooleanSchema.</p></details><h2 id="提案动机" tabindex="-1">提案动机 <a class="header-anchor" href="#提案动机" aria-label="Permalink to &quot;提案动机&quot;">​</a></h2><p>MCP 中的Eliagritics提供了一种减轻复杂API设计的方法：工具可以按需请求信息，而不是诉诸于曲折的参数处理。 然而，挑战在于用户必须手动输入可以预先输入的明显信息，以便进行更多的自然互动。 目前，只有 <code>BooleanSchema</code> 在征询输入请求中支持默认值。 这种限制使服务器无法为文本输入、数字和enum选择提供合理的默认，从而导致更多的用户间接操作。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitations in MCP offer a way to mitigate complex API designs: tools can request information on-demand rather than resorting to convoluted parameter handling. The challenge however is that users must manually enter obvious information that could be pre-populated for more natural interactions. Currently, only \`BooleanSchema\` supports default values in elicitation requests. This limitation prevents servers from providing sensible defaults for text inputs, numbers, and enum selections leading to more user overhead.</p></details><h3 id="现实世界实例" tabindex="-1">现实世界实例 <a class="header-anchor" href="#现实世界实例" aria-label="Permalink to &quot;现实世界实例&quot;">​</a></h3><p>考虑执行电子邮件回复功能。 工具若不引领，便变得不易操作：</p><details class="mcp-en"><summary>英文对照</summary><p>Consider implementing an email reply function. Without elicitation, the tool becomes unwieldy:</p></details><p><em>python</em></p><pre><code>def reply_to_email_thread(
    thread_id: str,
    content: str,
    recipient_list: List[str] = [],
    cc_list: List[str] = []
) -&gt; None:
    # Ambiguity: Does empty list mean &quot;no recipients&quot; or &quot;use defaults&quot;?
    # Complex logic needed to handle different combinations</code></pre><p>有了诱导，工具签名本身就简单得多了</p><details class="mcp-en"><summary>英文对照</summary><p>With elicitation, the tool signature itself can be much simpler</p></details><p><em>python</em></p><pre><code>def reply_to_email_thread(
    thread_id: str,
    content: Optional[str] = &quot;&quot;
) -&gt; None:
    # Code can lookup the participants from the original thread
    # and prepare an elicitation request with the defaults setup</code></pre><p><em>typescript</em></p><pre><code>const response = await client.request(&quot;elicitation/create&quot;, {
  message: &quot;Configure email reply&quot;,
  requestedSchema: {
    type: &quot;object&quot;,
    properties: {
      recipients: {
        type: &quot;string&quot;,
        title: &quot;Recipients&quot;,
        default: &quot;alice@company.com, bob@company.com&quot;  // Pre-filled
      },
      cc: {
        type: &quot;string&quot;,
        title: &quot;CC&quot;,
        default: &quot;john@company.com&quot;  // Pre-filled
      },
      content: {
        type: &quot;string&quot;,
        title: &quot;Message&quot;
        default: &quot;&quot; // If provided in the tool above
      }
    }
  }
});</code></pre><h3 id="执行情况" tabindex="-1">执行情况 <a class="header-anchor" href="#执行情况" aria-label="Permalink to &quot;执行情况&quot;">​</a></h3><p>显示客户端的工作执行需要最小的修改以显示默认值( ~ 10行代码):</p><details class="mcp-en"><summary>英文对照</summary><p>A working implementation demonstrating clients require minimal changes to display defaults (~10 lines of code):</p></details><ul><li>实施PR: <a href="https://github.com/chughtapan/fast-agent/pull/2" target="_blank" rel="noreferrer">https://github.com/chughtapan/fast-agent/pull/2</a></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Implementation PR: https://github.com/chughtapan/fast-agent/pull/2</p></details><ul><li>演示上述电子邮件回复工作流程： <a href="https://asciinema.org/a/X7aQZjT2B5jVwn9dJ9sqQVkOM" target="_blank" rel="noreferrer">https://asciinema.org/a/X7aQZjT2B5jVwn9dJ9sqQVkOM</a></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- A demo with the above email reply workflow: https://asciinema.org/a/X7aQZjT2B5jVwn9dJ9sqQVkOM</p></details><h2 id="规范" tabindex="-1">规范 <a class="header-anchor" href="#规范" aria-label="Permalink to &quot;规范&quot;">​</a></h2><h3 id="形状变化" tabindex="-1">形状变化 <a class="header-anchor" href="#形状变化" aria-label="Permalink to &quot;形状变化&quot;">​</a></h3><p>扩展引线原始计划，以包括可选的默认值：</p><details class="mcp-en"><summary>英文对照</summary><p>Extend the elicitation primitive schemas to include optional default values:</p></details><p><em>typescript</em></p><pre><code>export interface StringSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  minLength?: number;
  maxLength?: number;
  format?: &quot;email&quot; | &quot;uri&quot; | &quot;date&quot; | &quot;date-time&quot;;
  default?: string; // NEW
}

export interface NumberSchema {
  type: &quot;number&quot; | &quot;integer&quot;;
  title?: string;
  description?: string;
  minimum?: number;
  maximum?: number;
  default?: number; // NEW
}

export interface EnumSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  enum: string[];
  enumNames?: string[];
  default?: string; // NEW - must be one of enum values
}

// BooleanSchema already has default?: boolean</code></pre><h3 id="行为" tabindex="-1">行为 <a class="header-anchor" href="#行为" aria-label="Permalink to &quot;行为&quot;">​</a></h3><ol><li><code>default</code> 字段是可选的，保持完全的向后兼容性</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The \`default\` field is optional, maintaining full backward compatibility</p></details><ol start="2"><li>默认值必须匹配计划类型</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Default values must match the schema type</p></details><ol start="3"><li>对于 EnumSchema，默认必须是有效的 enum 值之一</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. For EnumSchema, the default must be one of the valid enum values</p></details><ol start="4"><li>支持默认的客户端 应该 预集形式字段。 不支持默认的客户端 可以 完全忽略了字段。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Clients that support defaults SHOULD pre-populate form fields. Clients that don&#39;t support defaults MAY ignore the field entirely.</p></details><h2 id="设计依据" tabindex="-1">设计依据 <a class="header-anchor" href="#设计依据" aria-label="Permalink to &quot;设计依据&quot;">​</a></h2><ol><li>高级别的理由在于遵循布林施密尔达(BooleanSchema)开创的先例，而不是建立新的机制。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The high-level rationale is to follow the precedent set by BooleanSchema rather than creating new mechanisms.</p></details><ol start="2"><li>使默认选项确保向后兼容。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Making defaults optional ensures backward compatibility.</p></details><ol start="3"><li>这保持了高层次的直觉，即使客户执行简单。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. This maintains the high-level intuition of keeping the client implementation simple.</p></details><h3 id="考虑的替代方案" tabindex="-1">考虑的替代方案 <a class="header-anchor" href="#考虑的替代方案" aria-label="Permalink to &quot;考虑的替代方案&quot;">​</a></h3><ol><li>服务器侧模板：服务器可以单独维护模板，但这增加了复杂性</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Server-side Templates: Servers could maintain templates separately, but this adds complexity</p></details><ol start="2"><li>新建请求类型：默认格式的单独请求类型会碎片化 API</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. New Request Type: A separate request type for forms with defaults would fragment the API</p></details><ol start="3"><li>必要的默认：要求默认将打破现有执行</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Required Defaults: Making defaults required would break existing implementations</p></details><h2 id="向后兼容性" tabindex="-1">向后兼容性 <a class="header-anchor" href="#向后兼容性" aria-label="Permalink to &quot;向后兼容性&quot;">​</a></h2><p>此更改完全向后兼容，没有断开的更改。 不懂默认的客户会忽略它们，现有的引申请求继续维持不变的工作。 客户端可以按自己的进度采用默认支持</p><details class="mcp-en"><summary>英文对照</summary><p>This change is fully backward compatible with no breaking changes. Clients that don&#39;t understand defaults will ignore them, and existing elicitation requests continue to work unchanged. Clients can adopt default support at their own pace</p></details><h2 id="安全影响" tabindex="-1">安全影响 <a class="header-anchor" href="#安全影响" aria-label="Permalink to &quot;安全影响&quot;">​</a></h2><p>没有新的安全关切：</p><details class="mcp-en"><summary>英文对照</summary><p>No new security concerns:</p></details><ol><li>没有敏感数据：针对请求敏感信息的现有指南仍然适用</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. No Sensitive Data: The existing guidance against requesting sensitive information still applies</p></details><ol start="2"><li>客户端控制：客户端保留对发送到服务器的数据的全部控制。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Client Control: Clients retain full control over what data is sent to servers</p></details><ol start="3"><li>用户可见度：默认值可以被用户看到，用户可以在提交前修改这些值。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. User Visibility: Default values are visible to users who can modify them before submission</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,81)])])}const h=t(i,[["render",r]]);export{c as __pageData,h as default};
