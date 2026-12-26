import{_ as e,o,c as a,a2 as n}from"./chunks/framework.B3-UceDD.js";const q=JSON.parse('{"title":"SEP-1330 · 改进枚举输入及标准兼容性","description":"","frontmatter":{"title":"SEP-1330 · 改进枚举输入及标准兼容性","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/sep-1330.md","filePath":"mcp/zh/sep-1330.md"}'),s={name:"mcp/zh/sep-1330.md"};function u(l,t,i,r,m,c){return o(),a("div",null,[...t[0]||(t[0]=[n(`<h1 id="sep-1330-·-改进枚举输入及标准兼容性" tabindex="-1">SEP-1330 · 改进枚举输入及标准兼容性 <a class="header-anchor" href="#sep-1330-·-改进枚举输入及标准兼容性" aria-label="Permalink to &quot;SEP-1330 · 改进枚举输入及标准兼容性&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　规范改进提案 · 历史记录　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/seps/1330-elicitation-enum-schema-improvements-and-standards.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>SEP-1330: Elicitation Enum Schema Improvements and Standards Compliance</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>Eliatrique Enum Schema 改进和标准合规性</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation Enum Schema Improvements and Standards Compliance</p></details><p>定稿</p><details class="mcp-en"><summary>英文对照</summary><p>Final</p></details><p>标准类</p><details class="mcp-en"><summary>英文对照</summary><p>Standards Track</p></details><p><strong>说明</strong></p><p>SEP 已经达到最终地位，并被保留为被接受的设计的历史记录。 议定书定稿后所作的修改不反映于此处。 参考当前规范及其更改日志，以说明权威要求。</p><p><a href="https://modelcontextprotocol.io/specification/latest" target="_blank" rel="noreferrer">current specification</a></p><details class="mcp-en"><summary>英文对照</summary><p>This SEP has reached Final status and is preserved as a historical record of the design as accepted. Changes made to the protocol after finalization are not reflected here. Refer to the current specification and its changelog for authoritative requirements.</p></details><table tabindex="0"><thead><tr><th>字段<br><small>Field</small></th><th>值<br><small>Value</small></th></tr></thead><tbody><tr><td>SEP</td><td>1330</td></tr><tr><td>标题<br><small>Title</small></td><td>Eliatrique Enum Schema 改进和标准合规性<br><small>Elicitation Enum Schema Improvements and Standards Compliance</small></td></tr><tr><td>状态<br><small>Status</small></td><td>定稿<br><small>Final</small></td></tr><tr><td>类型<br><small>Type</small></td><td>标准类<br><small>Standards Track</small></td></tr><tr><td>创建日期<br><small>Created</small></td><td>2025-08-11</td></tr><tr><td>作者<br><small>Author(s)</small></td><td>chughtapan</td></tr><tr><td>提案支持人<br><small>Sponsor</small></td><td>无<br><small>None</small></td></tr><tr><td>PR</td><td>#1330<br><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1330" target="_blank" rel="noreferrer">#1330</a></td></tr></tbody></table><h2 id="摘要" tabindex="-1">摘要 <a class="header-anchor" href="#摘要" aria-label="Permalink to &quot;摘要&quot;">​</a></h2><p>SEP 提出了对 MCP 中enum schema定义的改进，对非标准 <code>enumNames</code> 属性进行弃用，以有利于 JSON Schema - 符合模式，除了单选的chemas外，对多选用enum schemas引入额外的支持。 新的计划已经根据JSON的规范得到验证。</p><details class="mcp-en"><summary>英文对照</summary><p>This SEP proposes improvements to enum schema definitions in MCP, deprecating the non-standard \`enumNames\` property in favor of JSON Schema-compliant patterns, and introducing additional support for multi-select enum schemas in addition to single choice schemas. The new schemas have been validated against the JSON specification.</p></details><p>Schema 更改： <a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1148" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1148</a> Typescript SDK 更改： <a href="https://github.com/modelcontextprotocol/typescript-sdk/pull/1077" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/typescript-sdk/pull/1077</a> Python SDK 更改： <a href="https://github.com/modelcontextprotocol/python-sdk/pull/1246" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/python-sdk/pull/1246</a> 客户端执行： <a href="https://github.com/evalstate/fast-agent/pull/324/files" target="_blank" rel="noreferrer">https://github.com/evalstate/fast-agent/pull/324/files</a> 工作演示： <a href="https://asciinema.org/a/anBvJdqEmTjw0JkKYOooQa5Ta" target="_blank" rel="noreferrer">https://asciinema.org/a/anBvJdqEmTjw0JkKYOooQa5Ta</a></p><details class="mcp-en"><summary>英文对照</summary><p>Schema Changes: https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1148 Typescript SDK Changes: https://github.com/modelcontextprotocol/typescript-sdk/pull/1077 Python SDK Changes: https://github.com/modelcontextprotocol/python-sdk/pull/1246 Client Implementation: https://github.com/evalstate/fast-agent/pull/324/files Working Demo: https://asciinema.org/a/anBvJdqEmTjw0JkKYOooQa5Ta</p></details><h2 id="提案动机" tabindex="-1">提案动机 <a class="header-anchor" href="#提案动机" aria-label="Permalink to &quot;提案动机&quot;">​</a></h2><p>现有的enums计划采用非标准方法，在列举的数值中添加标题。 它还将enums在Eligaration(以及今后应该采用 <code>EnumSchema</code> 的任何其他schema对象)中的使用限制在一个单一的选取模型中。 要求用户选择多个条目是常见的模式。 在UI中，这相当于使用复选框或无线电按钮之间的差数。</p><details class="mcp-en"><summary>英文对照</summary><p>The existing schema for enums uses a non-standard approach to adding titles to enumerated values. It also limits use of enums in Elicitation (and any other schema object that should adopt \`EnumSchema\` in the future) to a single selection model. It is a common pattern to ask the user to select multiple entries. In the UI, this amounts to the difference between using checkboxes or radio buttons.</p></details><p>基于这些原因，我们提议对 <code>EnumSchema</code> 进行以下没有突破的微小改进，以改善用户和开发者的经验。</p><details class="mcp-en"><summary>英文对照</summary><p>For these reasons, we propose the following non-breaking minor improvements to the \`EnumSchema\` for improving user and developer experience.</p></details><ul><li>保持现有的 <code>EnumSchema</code> 作为&quot;Legacy&quot;</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Keep the existing \`EnumSchema\` as &quot;Legacy&quot;</p></details><ul><li>采用非标准方法在列举的价值观中添加标题</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- It uses a non-standard approach for adding titles to enumerated values</p></details><ul><li>标为遗产，但现在仍然支持它。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Mark it as Legacy but still support it for now.</p></details><p>-根据@dsp -ant，当我们有一个适当的弃用策略，我们将标记它弃用</p><details class="mcp-en"><summary>英文对照</summary><p>- As per @dsp-ant When we have a proper deprecation strategy, we&#39;ll mark it deprecated</p></details><ul><li>区分无标题和标题海内。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Introduce the distinction between Untitled and Titled enums.</p></details><p>-如果所列举的数值足够，则无需为每个数值指定单独的标题。</p><details class="mcp-en"><summary>英文对照</summary><p>- If the enumerated values are sufficient, no separate title need be specified for each value.</p></details><p>-如果所列出的数值不适于显示，则可以为每个数值指定一个标题。</p><details class="mcp-en"><summary>英文对照</summary><p>- If the enumerated values are not optimal for display, a title may be specified for each value.</p></details><ul><li>区分单一和多选择的词组。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Introduce the distinction between Single and Multi-select enums.</p></details><p>-如果只能选择一个值，则可以使用一个单一的选定方案</p><details class="mcp-en"><summary>英文对照</summary><p>- If only one value can be selected, a Single select schema can be used</p></details><p>-如果可以选择一个以上的值，则可以使用一个多选择的策略</p><details class="mcp-en"><summary>英文对照</summary><p>- If more than one value can be selected, a Multi-select schema can be used</p></details><p>-在 <code>ElicitResponse</code> 中，将数组添加为 <code>additionalProperty</code> 类型</p><details class="mcp-en"><summary>英文对照</summary><p>- In \`ElicitResponse\`, add array as an \`additionalProperty\` type</p></details><ul><li>允许将多个所列举的数值选择返回服务器</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Allows multiple selection of enumerated values to be returned to the server</p></details><h2 id="规范" tabindex="-1">规范 <a class="header-anchor" href="#规范" aria-label="Permalink to &quot;规范&quot;">​</a></h2><h3 id="_1-标记当前-enumschema-非标准-enumnames-属性为-列格西" tabindex="-1">1. 标记当前 <code>EnumSchema</code> ，非标准 <code>enumNames</code> 属性为“ 列格西 ” <a class="header-anchor" href="#_1-标记当前-enumschema-非标准-enumnames-属性为-列格西" aria-label="Permalink to &quot;1. 标记当前 \`EnumSchema\` ，非标准 \`enumNames\` 属性为“ 列格西 ”&quot;">​</a></h3><p>当前 MCP 规范使用非标准 <code>enumNames</code> 属性为enum值提供显示名称。 我们提议将 <code>enumNames</code> 财产标为遗产，建议使用 <code>TitledSingleSelectEnum</code> ，这是下文定义的符合标准的一种。</p><details class="mcp-en"><summary>英文对照</summary><p>The current MCP specification uses a non-standard \`enumNames\` property for providing display names for enum values. We propose to mark \`enumNames\` property as legacy, suggest using \`TitledSingleSelectEnum\`, a standards compliant enum type we define below.</p></details><p><em>typescript</em></p><pre><code>// Continue to support the current EnumSchema as Legacy

/**
 * Legacy: Use TitledSingleSelectEnumSchema instead.
 * This interface will be removed in a future version.
 */
export interface LegacyEnumSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  enum: string[];
  enumNames?: string[]; // Titles for enum values (non-standard, legacy)
}</code></pre><h3 id="_2-定义单选-enums-带有标题和无标题的品种" tabindex="-1">2. 定义单选 Enums( 带有标题和无标题的品种) <a class="header-anchor" href="#_2-定义单选-enums-带有标题和无标题的品种" aria-label="Permalink to &quot;2. 定义单选 Enums( 带有标题和无标题的品种)&quot;">​</a></h3><p>Enums 可能或不需要标题。 所列举的数值可能是人可读的，并且是可供展示的精细。 在这种情况下，使用 JSON Schema 关键词 <code>enum</code> 的无标题执行就简单了。 添加标题需要用使用 <code>const</code> 和 <code>title</code> 的数组对象替换 <code>enum</code> 数组。</p><details class="mcp-en"><summary>英文对照</summary><p>Enums may or may not need titles. The enumerated values may be human readable and fine for display. In which case an untitled implementation using the JSON Schema keyword \`enum\` is simpler. Adding titles requires the \`enum\` array to be replaced with an array of objects using \`const\` and \`title\`.</p></details><p><em>typescript</em></p><pre><code>// Single select enum without titles
export type UntitledSingleSelectEnumSchema = {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  enum: string[]; // Plain enum without titles
};

// Single select enum with titles
export type TitledSingleSelectEnumSchema = {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  oneOf: Array&lt;{
    const: string; // Enum value
    title: string; // Display name for enum value
  }&gt;;
};

// Combined single selection enumeration
export type SingleSelectEnumSchema =
  UntitledSingleSelectEnumSchema | TitledSingleSelectEnumSchema;</code></pre><h3 id="_3-引入多选择-enums-带有标题和无标题的品种" tabindex="-1">3. 引入多选择 Enums( 带有标题和无标题的品种) <a class="header-anchor" href="#_3-引入多选择-enums-带有标题和无标题的品种" aria-label="Permalink to &quot;3. 引入多选择 Enums( 带有标题和无标题的品种)&quot;">​</a></h3><p>虽然引证不支持任意的JSON类型，如数组和对象，因此客户端可以轻松显示选择，但多个选择的点点可以轻松执行。</p><details class="mcp-en"><summary>英文对照</summary><p>While elicitation does not support arbitrary JSON types like arrays and objects so clients can display the selection choice easily, multiple selection enumerations can be easily implemented.</p></details><p><em>typescript</em></p><pre><code>// Multiple select enums without titles
export type UntitledMultiSelectEnumSchema = {
  type: &quot;array&quot;;
  title?: string;
  description?: string;
  minItems?: number; // Minimum number of items to choose
  maxItems?: number; // Maximum number of items to choose
  items: {
    type: &quot;string&quot;;
    enum: string[]; // Plain enum without titles
  };
};

// Multiple select enums with titles
export type TitledMultiSelectEnumSchema = {
  type: &quot;array&quot;;
  title?: string;
  description?: string;
  minItems?: number; // Minimum number of items to choose
  maxItems?: number; // Maximum number of items to choose
  items: {
    oneOf: Array&lt;{
      const: string; // Enum value
      title: string; // Display name for enum value
    }&gt;;
  };
};

// Combined Multiple select enumeration
export type MultiSelectEnumSchema =
  UntitledMultiSelectEnumSchema | TitledMultiSelectEnumSchema;</code></pre><h3 id="_4-将所有品种合并为-enumschema" tabindex="-1">4. 将所有品种合并为 <code>EnumSchema</code> <a class="header-anchor" href="#_4-将所有品种合并为-enumschema" aria-label="Permalink to &quot;4. 将所有品种合并为 \`EnumSchema\`&quot;">​</a></h3><p><code>EnumSchema</code> 最终卷起遗志，多选题，单选题计为一体，定义为：</p><details class="mcp-en"><summary>英文对照</summary><p>The final \`EnumSchema\` rolls up the legacy, multi-select, and single-select schemas as one, defined as:</p></details><p><em>typescript</em></p><pre><code>// Combined legacy, multiple, and single select enumeration
export type EnumSchema =
  SingleSelectEnumSchema | MultiSelectEnumSchema | LegacyEnumSchema;</code></pre><h3 id="_5-扩展合法结果" tabindex="-1">5. 扩展合法结果 <a class="header-anchor" href="#_5-扩展合法结果" aria-label="Permalink to &quot;5. 扩展合法结果&quot;">​</a></h3><p>目前引出的结果方案只允许返回原始类型。 我们扩展此范围，包括多选Enums的字符串数组：</p><details class="mcp-en"><summary>英文对照</summary><p>The current elicitation result schema only allows returning primitive types. We extend this to include string arrays for MultiSelectEnums:</p></details><p><em>typescript</em></p><pre><code>export interface ElicitResult extends Result {
  action: &quot;accept&quot; | &quot;decline&quot; | &quot;cancel&quot;;
  content?: { [key: string]: string | number | boolean | string[] }; // string[] is new
}</code></pre><h2 id="实例" tabindex="-1">实例 <a class="header-anchor" href="#实例" aria-label="Permalink to &quot;实例&quot;">​</a></h2><h3 id="单项无标题选择-无更改" tabindex="-1">单项无标题选择(无更改) <a class="header-anchor" href="#单项无标题选择-无更改" aria-label="Permalink to &quot;单项无标题选择(无更改)&quot;">​</a></h3><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite color&quot;,
  &quot;enum&quot;: [&quot;Red&quot;, &quot;Green&quot;, &quot;Blue&quot;],
  &quot;default&quot;: &quot;Green&quot;
}</code></pre><h3 id="带有标题的遗产单项选择" tabindex="-1">带有标题的遗产单项选择 <a class="header-anchor" href="#带有标题的遗产单项选择" aria-label="Permalink to &quot;带有标题的遗产单项选择&quot;">​</a></h3><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite color&quot;,
  &quot;enum&quot;: [&quot;#FF0000&quot;, &quot;#00FF00&quot;, &quot;#0000FF&quot;],
  &quot;enumNames&quot;: [&quot;Red&quot;, &quot;Green&quot;, &quot;Blue&quot;],
  &quot;default&quot;: &quot;#00FF00&quot;
}</code></pre><h3 id="单选标题" tabindex="-1">单选标题 <a class="header-anchor" href="#单选标题" aria-label="Permalink to &quot;单选标题&quot;">​</a></h3><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite color&quot;,
  &quot;oneOf&quot;: [
    { &quot;const&quot;: &quot;#FF0000&quot;, &quot;title&quot;: &quot;Red&quot; },
    { &quot;const&quot;: &quot;#00FF00&quot;, &quot;title&quot;: &quot;Green&quot; },
    { &quot;const&quot;: &quot;#0000FF&quot;, &quot;title&quot;: &quot;Blue&quot; }
  ],
  &quot;default&quot;: &quot;#00FF00&quot;
}</code></pre><h3 id="多选择无标题" tabindex="-1">多选择无标题 <a class="header-anchor" href="#多选择无标题" aria-label="Permalink to &quot;多选择无标题&quot;">​</a></h3><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;array&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite colors&quot;,
  &quot;minItems&quot;: 1,
  &quot;maxItems&quot;: 3,
  &quot;items&quot;: {
    &quot;type&quot;: &quot;string&quot;,
    &quot;enum&quot;: [&quot;Red&quot;, &quot;Green&quot;, &quot;Blue&quot;]
  },
  &quot;default&quot;: [&quot;Green&quot;]
}</code></pre><h3 id="多选择标题" tabindex="-1">多选择标题 <a class="header-anchor" href="#多选择标题" aria-label="Permalink to &quot;多选择标题&quot;">​</a></h3><p><em>json</em></p><pre><code>{
  &quot;type&quot;: &quot;array&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite colors&quot;,
  &quot;minItems&quot;: 1,
  &quot;maxItems&quot;: 3,
  &quot;items&quot;: {
    &quot;anyOf&quot;: [
      { &quot;const&quot;: &quot;#FF0000&quot;, &quot;title&quot;: &quot;Red&quot; },
      { &quot;const&quot;: &quot;#00FF00&quot;, &quot;title&quot;: &quot;Green&quot; },
      { &quot;const&quot;: &quot;#0000FF&quot;, &quot;title&quot;: &quot;Blue&quot; }
    ]
  },
  &quot;default&quot;: [&quot;Green&quot;]
}</code></pre><h2 id="设计依据" tabindex="-1">设计依据 <a class="header-anchor" href="#设计依据" aria-label="Permalink to &quot;设计依据&quot;">​</a></h2><ol><li>标准合规：与官方 JSON Schema 规范一致。 标准模式与现有 JSON Schema 验证器配合</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Standards Compliance: Aligns with official JSON Schema specification. Standard patterns work with existing JSON Schema validators</p></details><ol start="2"><li>灵活性：支持平原义和</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Flexibility: Supports both plain enums and enums with display names for single and multiple choice enums.</p></details><ol start="3"><li>客户端执行：显示执行一组复选框 v/s 单个复选框的额外间接费用为最小： <a href="https://github.com/evalstate/fast-agent/pull/324/files" target="_blank" rel="noreferrer">https://github.com/evalstate/fast-agent/pull/324/files</a></li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client Implementation: shows that the additional overhead of implementing a group of checkboxes v/s a single checkbox is minimal: https://github.com/evalstate/fast-agent/pull/324/files</p></details><h2 id="向后兼容性" tabindex="-1">向后兼容性 <a class="header-anchor" href="#向后兼容性" aria-label="Permalink to &quot;向后兼容性&quot;">​</a></h2><p><code>LegacyEnumSchema</code> 类型在迁移期间保持向后兼容。 使用 <code>enumNames</code> 的现有实施将继续工作，直到实施全协议的弃用战略，并取消这一计划。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`LegacyEnumSchema\` type maintains backwards compatible during the migration period. Existing implementations using \`enumNames\` will continue to work until a protocol-wide deprecation strategy is implemented, and this schema is removed.</p></details><h2 id="参考实现" tabindex="-1">参考实现 <a class="header-anchor" href="#参考实现" aria-label="Permalink to &quot;参考实现&quot;">​</a></h2><p>Schema 更改： <a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1148" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1148</a> Typescript SDK 更改： <a href="https://github.com/modelcontextprotocol/typescript-sdk/pull/1077" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/typescript-sdk/pull/1077</a> Python SDK 更改： <a href="https://github.com/modelcontextprotocol/python-sdk/pull/1246" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/python-sdk/pull/1246</a> 客户端执行： <a href="https://github.com/evalstate/fast-agent/pull/324/files" target="_blank" rel="noreferrer">https://github.com/evalstate/fast-agent/pull/324/files</a> 工作演示： <a href="https://asciinema.org/a/anBvJdqEmTjw0JkKYOooQa5Ta" target="_blank" rel="noreferrer">https://asciinema.org/a/anBvJdqEmTjw0JkKYOooQa5Ta</a></p><details class="mcp-en"><summary>英文对照</summary><p>Schema Changes: https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1148 Typescript SDK Changes: https://github.com/modelcontextprotocol/typescript-sdk/pull/1077 Python SDK Changes: https://github.com/modelcontextprotocol/python-sdk/pull/1246 Client Implementation: https://github.com/evalstate/fast-agent/pull/324/files Working Demo: https://asciinema.org/a/anBvJdqEmTjw0JkKYOooQa5Ta</p></details><h2 id="安全注意事项" tabindex="-1">安全注意事项 <a class="header-anchor" href="#安全注意事项" aria-label="Permalink to &quot;安全注意事项&quot;">​</a></h2><p>未发现安全隐患。 这一变化纯粹是针对计划结构和标准遵守情况。</p><details class="mcp-en"><summary>英文对照</summary><p>No security implications identified. This change is purely about schema structure and standards compliance.</p></details><h2 id="附录" tabindex="-1">附录 <a class="header-anchor" href="#附录" aria-label="Permalink to &quot;附录&quot;">​</a></h2><h3 id="验证" tabindex="-1">验证 <a class="header-anchor" href="#验证" aria-label="Permalink to &quot;验证&quot;">​</a></h3><p>使用 <a href="https://www.jsonschemavalidator.net/" target="_blank" rel="noreferrer">https://www.jsonschemavalidator.net/</a> 上 JSON Schema Validator 保存的验证规则来验证以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>Using stored validations in the JSON Schema Validator at https://www.jsonschemavalidator.net/ we validate:</p></details><ul><li>本文中所有实例的图谋，反对下一节中提议的JSON meta-schema <code>EnumSchema</code> 。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- All of the example instance schemas from this document against the proposed JSON meta-schema \`EnumSchema\` in the next section.</p></details><ul><li>对照文档中的示例计划，有效且无效的值。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Valid and invalid values against the example instance schemas from this document.</p></details><h4 id="遗产单选" tabindex="-1">遗产单选 <a class="header-anchor" href="#遗产单选" aria-label="Permalink to &quot;遗产单选&quot;">​</a></h4><ul><li><code>EnumSchema</code> 验证带有标题的遗留单个实例计划</li></ul><p><a href="https://www.jsonschemavalidator.net/s/lsK7Bn0C" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`EnumSchema\` validating a legacy single select instance schema with titles</p></details><ul><li>题为“单一选择实例”的遗产计划，验证一个正确的单一选择</li></ul><p><a href="https://www.jsonschemavalidator.net/s/GSk7rnRe" target="_blank" rel="noreferrer">a correct single selection</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The legacy titled single select instance schema validating a correct single selection</p></details><ul><li>题为“单一选择实例”的遗产计划验证一个错误的单一选择</li></ul><p><a href="https://www.jsonschemavalidator.net/s/3kYvxsVP" target="_blank" rel="noreferrer">an incorrect single selection</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The legacy titled single select instance schema validating an incorrect single selection</p></details><h4 id="单项选择" tabindex="-1">单项选择 <a class="header-anchor" href="#单项选择" aria-label="Permalink to &quot;单项选择&quot;">​</a></h4><ul><li><code>EnumSchema</code> 验证一个没有标题的单一选定实例计划</li></ul><p><a href="https://www.jsonschemavalidator.net/s/MBlHW5IQ" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`EnumSchema\` validating a single select instance schema without titles</p></details><ul><li><code>EnumSchema</code> 验证一个带有标题的单一选定实例计划</li></ul><p><a href="https://www.jsonschemavalidator.net/s/s38xt4JV" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`EnumSchema\` validating a single select instance schema with titles</p></details><p>-无标题的单一选择实例计划验证一个正确的单一选择</p><p><a href="https://www.jsonschemavalidator.net/s/M0hkYoeG" target="_blank" rel="noreferrer">a correct single selection</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The untitled single select instance schema validating a correct single selection</p></details><p>-无标题的单项选择实例方案使一个错误的单项选择无效</p><p><a href="https://www.jsonschemavalidator.net/s/3Try4BCt" target="_blank" rel="noreferrer">an incorrect single selection</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The untitled single select instance schema invalidating an incorrect single selection</p></details><ul><li>名为“单一选择”的示例计划，验证正确的单一选择</li></ul><p><a href="https://www.jsonschemavalidator.net/s/4oDbv9yt" target="_blank" rel="noreferrer">a correct single selection</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The titled single select instance schema validating a correct single selection</p></details><ul><li>标题为“单一选择”的示例计划，使一个错误的单一选择无效</li></ul><p><a href="https://www.jsonschemavalidator.net/s/A2KlNzLH" target="_blank" rel="noreferrer">an incorrect single selection</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The titled single select instance schema invalidating an incorrect single selection</p></details><h4 id="多个选择" tabindex="-1">多个选择 <a class="header-anchor" href="#多个选择" aria-label="Permalink to &quot;多个选择&quot;">​</a></h4><ul><li><code>EnumSchema</code> 验证无标题的多选择实例方案</li></ul><p><a href="https://www.jsonschemavalidator.net/s/4uc3Ndsq" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`EnumSchema\` validating the multi-select instance schema without titles</p></details><ul><li><code>EnumSchema</code> 验证带有标题的多选择实例方案</li></ul><p><a href="https://www.jsonschemavalidator.net/s/TmkIqqXI" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`EnumSchema\` validating the multi-select instance schema with titles</p></details><p>无标题多选择实例方案验证正确的多选择方案無标题多选择实例方案验证错误的多选择方案标题多选择实例方案验证正确的多选择方案标题多选择方案 计划验证一个错误的多个选择</p><p><a href="https://www.jsonschemavalidator.net/s/IE8Bkvtg" target="_blank" rel="noreferrer">a correct multiple selection</a> · <a href="https://www.jsonschemavalidator.net/s/8tlqjUgW" target="_blank" rel="noreferrer">参考链接</a> · <a href="https://www.jsonschemavalidator.net/s/Nb1Rw1qa" target="_blank" rel="noreferrer">a correct multiple selection</a> · <a href="https://www.jsonschemavalidator.net/s/MRfyqrVC" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- The untitled multi-select instance schema validating a correct multiple selection The untitled multi-select instance schema validating invalidating an incorrect multiple selection The titled multi-select instance schema validating a correct multiple selection The titled multi-select instance schema validating invalidating an incorrect multiple selection</p></details><h3 id="json-元数据" tabindex="-1">JSON 元数据 <a class="header-anchor" href="#json-元数据" aria-label="Permalink to &quot;JSON 元数据&quot;">​</a></h3><p>这是我们在规范 <code>schema.json</code> 中取代当前 <code>EnumSchema</code> 的建议。</p><details class="mcp-en"><summary>英文对照</summary><p>This is our proposal for the replacement of the current \`EnumSchema\` in the specification’s \`schema.json\`.</p></details><p><em>json</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://json-schema.org/draft-07/schema&quot;,
  &quot;definitions&quot;: {
    // New Definitions Follow
    &quot;UntitledSingleSelectEnumSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;type&quot;: { &quot;const&quot;: &quot;string&quot; },
        &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;description&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;enum&quot;: {
          &quot;type&quot;: &quot;array&quot;,
          &quot;items&quot;: { &quot;type&quot;: &quot;string&quot; },
          &quot;minItems&quot;: 1
        }
      },
      &quot;required&quot;: [&quot;type&quot;, &quot;enum&quot;],
      &quot;additionalProperties&quot;: false
    },

    &quot;UntitledMultiSelectEnumSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;type&quot;: { &quot;const&quot;: &quot;array&quot; },
        &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;description&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;minItems&quot;: {
          &quot;type&quot;: &quot;number&quot;,
          &quot;minimum&quot;: 0
        },
        &quot;maxItems&quot;: {
          &quot;type&quot;: &quot;number&quot;,
          &quot;minimum&quot;: 0
        },
        &quot;items&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;type&quot;: { &quot;const&quot;: &quot;string&quot; },
            &quot;enum&quot;: {
              &quot;type&quot;: &quot;array&quot;,
              &quot;items&quot;: { &quot;type&quot;: &quot;string&quot; },
              &quot;minItems&quot;: 1
            }
          },
          &quot;required&quot;: [&quot;type&quot;, &quot;enum&quot;],
          &quot;additionalProperties&quot;: false
        }
      },
      &quot;required&quot;: [&quot;type&quot;, &quot;items&quot;],
      &quot;additionalProperties&quot;: false
    },

    &quot;TitledSingleSelectEnumSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;required&quot;: [&quot;type&quot;, &quot;anyOf&quot;],
      &quot;properties&quot;: {
        &quot;type&quot;: { &quot;const&quot;: &quot;string&quot; },
        &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;description&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;anyOf&quot;: {
          &quot;type&quot;: &quot;array&quot;,
          &quot;items&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;required&quot;: [&quot;const&quot;, &quot;title&quot;],
            &quot;properties&quot;: {
              &quot;const&quot;: { &quot;type&quot;: &quot;string&quot; },
              &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; }
            },
            &quot;additionalProperties&quot;: false
          }
        }
      },
      &quot;additionalProperties&quot;: false
    },

    &quot;TitledMultiSelectEnumSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;required&quot;: [&quot;type&quot;, &quot;anyOf&quot;],
      &quot;properties&quot;: {
        &quot;type&quot;: { &quot;const&quot;: &quot;array&quot; },
        &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;description&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;anyOf&quot;: {
          &quot;type&quot;: &quot;array&quot;,
          &quot;items&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;required&quot;: [&quot;const&quot;, &quot;title&quot;],
            &quot;properties&quot;: {
              &quot;const&quot;: { &quot;type&quot;: &quot;string&quot; },
              &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; }
            },
            &quot;additionalProperties&quot;: false
          }
        }
      },
      &quot;additionalProperties&quot;: false
    },

    &quot;LegacyEnumSchema&quot;: {
      &quot;properties&quot;: {
        &quot;type&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;const&quot;: &quot;string&quot;
        },
        &quot;title&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;description&quot;: { &quot;type&quot;: &quot;string&quot; },
        &quot;enum&quot;: {
          &quot;type&quot;: &quot;array&quot;,
          &quot;items&quot;: { &quot;type&quot;: &quot;string&quot; }
        },
        &quot;enumNames&quot;: {
          &quot;type&quot;: &quot;array&quot;,
          &quot;items&quot;: { &quot;type&quot;: &quot;string&quot; }
        }
      },
      &quot;required&quot;: [&quot;enum&quot;, &quot;type&quot;],
      &quot;type&quot;: &quot;object&quot;
    },

    &quot;EnumSchema&quot;: {
      &quot;oneOf&quot;: [
        { &quot;$ref&quot;: &quot;#/definitions/UntitledSingleSelectEnumSchema&quot; },
        { &quot;$ref&quot;: &quot;#/definitions/UntitledMultiSelectEnumSchema&quot; },
        { &quot;$ref&quot;: &quot;#/definitions/TitledSingleSelectEnumSchema&quot; },
        { &quot;$ref&quot;: &quot;#/definitions/TitledMultiSelectEnumSchema&quot; },
        { &quot;$ref&quot;: &quot;#/definitions/LegacyEnumSchema&quot; }
      ]
    }
  }
}</code></pre><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,160)])])}const d=e(s,[["render",u]]);export{q as __pageData,d as default};
