import{_ as a,o as t,c as s,a2 as o}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"SEP-973 · 实现、资源、工具和提示模板的额外元数据","description":"","frontmatter":{"title":"SEP-973 · 实现、资源、工具和提示模板的额外元数据","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/sep-973.md","filePath":"mcp/zh/sep-973.md"}'),i={name:"mcp/zh/sep-973.md"};function n(r,e,l,c,m,d){return t(),s("div",null,[...e[0]||(e[0]=[o(`<h1 id="sep-973-·-实现、资源、工具和提示模板的额外元数据" tabindex="-1">SEP-973 · 实现、资源、工具和提示模板的额外元数据 <a class="header-anchor" href="#sep-973-·-实现、资源、工具和提示模板的额外元数据" aria-label="Permalink to &quot;SEP-973 · 实现、资源、工具和提示模板的额外元数据&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　规范改进提案 · 历史记录　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/seps/973-expose-additional-metadata-for-implementations-res.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>SEP-973: Expose additional metadata for Implementations, Resources, Tools and Prompts</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>显示更多执行、资源、工具和提示元数据</p><details class="mcp-en"><summary>英文对照</summary><p>Expose additional metadata for Implementations, Resources, Tools and Prompts</p></details><p>定稿</p><details class="mcp-en"><summary>英文对照</summary><p>Final</p></details><p>标准类</p><details class="mcp-en"><summary>英文对照</summary><p>Standards Track</p></details><p><strong>说明</strong></p><p>SEP 已经达到最终地位，并被保留为被接受的设计的历史记录。 议定书定稿后所作的修改不反映于此处。 参考当前规范及其更改日志，以说明权威要求。</p><p><a href="https://modelcontextprotocol.io/specification/latest" target="_blank" rel="noreferrer">current specification</a></p><details class="mcp-en"><summary>英文对照</summary><p>This SEP has reached Final status and is preserved as a historical record of the design as accepted. Changes made to the protocol after finalization are not reflected here. Refer to the current specification and its changelog for authoritative requirements.</p></details><table tabindex="0"><thead><tr><th>字段<br><small>Field</small></th><th>值<br><small>Value</small></th></tr></thead><tbody><tr><td>SEP</td><td>973</td></tr><tr><td>标题<br><small>Title</small></td><td>显示更多执行、资源、工具和提示元数据<br><small>Expose additional metadata for Implementations, Resources, Tools and Prompts</small></td></tr><tr><td>状态<br><small>Status</small></td><td>定稿<br><small>Final</small></td></tr><tr><td>类型<br><small>Type</small></td><td>标准类<br><small>Standards Track</small></td></tr><tr><td>创建日期<br><small>Created</small></td><td>2025-07-15</td></tr><tr><td>作者<br><small>Author(s)</small></td><td>@jesselumarie<br><a href="https://github.com/jesselumarie" target="_blank" rel="noreferrer">@jesselumarie</a></td></tr><tr><td>提案支持人<br><small>Sponsor</small></td><td>无<br><small>None</small></td></tr><tr><td>PR</td><td>#973<br><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/973" target="_blank" rel="noreferrer">#973</a></td></tr></tbody></table><h2 id="摘要" tabindex="-1">摘要 <a class="header-anchor" href="#摘要" aria-label="Permalink to &quot;摘要&quot;">​</a></h2><p>SEP 提议增加两个可选领域—— <code>icons</code> 和 <code>websiteUrl</code> 。 <code>icons</code> 和 <code>websiteUrl</code> 将加入 <code>Implementation</code> 计划，以便客户能够视像地识别第三方实施，并直接与其文件链接。 <code>icons</code> 参数也会加入到 <code>Tool</code> , <code>Resource</code> 和 <code>Prompt</code> 的chemas中。 虽然服务器和客户端都可以使用它来进行所有执行，但我们期望它最初用于服务器提供的执行。</p><details class="mcp-en"><summary>英文对照</summary><p>This SEP proposes adding two optional fields—\`icons\` and \`websiteUrl\`. The \`icons\` and \`websiteUrl\` would be added to the \`Implementation\` schema so that clients can visually identify third-party implementations and link directly to their documentation. The \`icons\` parameter will also be added to the \`Tool\`, \`Resource\` and \`Prompt\` schemas. While this can be used by both servers and clients for all implementations, we expect it to be used initially for server-provided implementations.</p></details><h2 id="提案动机" tabindex="-1">提案动机 <a class="header-anchor" href="#提案动机" aria-label="Permalink to &quot;提案动机&quot;">​</a></h2><h3 id="当前状态" tabindex="-1">当前状态 <a class="header-anchor" href="#当前状态" aria-label="Permalink to &quot;当前状态&quot;">​</a></h3><p>当前执行只暴露命名空间元数据，迫使客户端显示没有视觉提示的通用标签。</p><details class="mcp-en"><summary>英文对照</summary><p>Current implementations only expose namespaced metadata, forcing clients to display generic labels with no visual cues.</p></details><p>图像</p><p><a href="https://github.com/user-attachments/assets/0708a467-ed16-4654-8017-47fc30df9b23" target="_blank" rel="noreferrer">Image</a></p><details class="mcp-en"><summary>英文对照</summary><p>Image</p></details><h3 id="拟议国家" tabindex="-1">拟议国家 <a class="header-anchor" href="#拟议国家" aria-label="Permalink to &quot;拟议国家&quot;">​</a></h3><p>拟议实施将使我们能够在文件上增加可视化的承受能力和链接，从而更容易在视觉上识别哪些服务器/客户端正在提供实施，例如斜线命令界面中的工具：</p><details class="mcp-en"><summary>英文对照</summary><p>The proposed implementation would allow us to add visual affordances and links to documentation, making it easier to visually identify which servers/clients are providing an implementation e.g. a tool in a slash command interface:</p></details><p>图像</p><p><a href="https://github.com/user-attachments/assets/2989b847-8a35-4c49-bb73-d27828df4df6" target="_blank" rel="noreferrer">Image</a></p><details class="mcp-en"><summary>英文对照</summary><p>Image</p></details><ul><li>视觉承受能力：图标立即向用户说明使用哪种工具或资源源。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Visual Affordance: Icons make it immediately clear to users which tool or resource source is in use.</p></details><ul><li>发现：与文档的链接 ( <code>websiteUrl</code> ) 允许客户端通过单击指示用户获取更多信息。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Discoverability: A link to documentation (\`websiteUrl\`) allows clients to direct users to more information with a single click.</p></details><h2 id="设计依据" tabindex="-1">设计依据 <a class="header-anchor" href="#设计依据" aria-label="Permalink to &quot;设计依据&quot;">​</a></h2><p>设计基于先前在网络清单(MDN)中的工作，并整合社区反馈：</p><details class="mcp-en"><summary>英文对照</summary><p>This design builds on prior work in web manifests (MDN) and consolidates community feedback:</p></details><ul><li>合并公关：将PR#417和PR#862的修改合并为单一的，凝聚力的增强。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Consolidation of PRs: Merges the changes from PR #417 and PR #862 into a single, cohesive enhancement.</p></details><ul><li>弹性图标大小：支持多个图标大小(如 <code>48x48</code> , <code>96x96</code> ，或矢量格式的 <code>any</code> )，以适应不同的客户端UI需要。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Flexible Icon Sizes: Supports multiple icon sizes (e.g., \`48x48\`, \`96x96\`, or \`any\` for vector formats) to accommodate different client UI needs.</p></details><ul><li>任择领域：通过使两个领域都具有可选性，现有的执行仍然完全兼容。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Optional Fields: By making both fields optional, existing implementations remain fully compatible.</p></details><h2 id="规范" tabindex="-1">规范 <a class="header-anchor" href="#规范" aria-label="Permalink to &quot;规范&quot;">​</a></h2><p>扩展对象 <code>Implementation</code> 如下：</p><details class="mcp-en"><summary>英文对照</summary><p>Extend the \`Implementation\` object as follows:</p></details><p><em>typescript</em></p><pre><code>/**
 * A url pointing to an icon URL or a base64-encoded data URI
 *
 * Clients that support rendering icons MUST support at least the following MIME types:
 * - image/png - PNG images (safe, universal compatibility)
 * - image/jpeg (and image/jpg) - JPEG images (safe, universal compatibility)
 *
 * Clients that support rendering icons SHOULD also support:
 * - image/svg+xml - SVG images (scalable but requires security precautions)
 * - image/webp - WebP images (modern, efficient format)
 */
export interface Icon {
  /**
   * A standard URI pointing to an icon resource.
   *
   * Consumers MUST takes steps to ensure URLs serving icons are from the
   * same domain as the client/server or a trusted domain.
   *
   * Consumers MUST take appropriate precautions when consuming SVGs as they can contain
   * executable JavaScript
   *
   * @format uri
   */
  src: string;
  /** Optional override if the server’s MIME type is missing or generic. */
  mimeType?: string;
  /** e.g. &quot;48x48&quot;, &quot;any&quot; (for SVG), or &quot;48x48 96x96&quot; */
  sizes?: string;
}

/**
 * Describes the MCP implementation
 */
export interface Implementation extends BaseMetadata {
  version: string;
  /**
   * An optional list of icons for this implementation.
   * This can be used by clients to display the implementation in a user interface.
   * Each icon should have a \`kind\` property that specifies whether it is a data representation or a URL source, a \`src\` property that points to the icon file or data representation, and may also include a \`mimeType\` and \`sizes\` property.
   * The \`mimeType\` property should be a valid MIME type for the icon file, such as &quot;image/png&quot; or &quot;image/svg+xml&quot;.
   * The \`sizes\` property should be a string that specifies one or more sizes at which the icon file can be used, such as &quot;48x48&quot; or &quot;any&quot; for scalable formats like SVG.
   * The \`sizes\` property is optional, and if not provided, the client should assume that the icon can be used at any size.
   */
  icons?: Icon[];
  /**
   * An optional URL of the website for this implementation.
   *
   * Consumers MUST takes steps to ensure URLs serving icons are from the
   * same domain as the client/server or a trusted domain.
   *
   * Consumers MUST take appropriate precautions when consuming SVGs as they can contain
   * executable JavaScript
   *
   * @format: uri
   */
  websiteUrl?: string;
}</code></pre><p>扩展 <code>Tool</code> , <code>Resource</code> 和 <code>Prompt</code> 接口，其类型如下：</p><details class="mcp-en"><summary>英文对照</summary><p>Extend the \`Tool\`, \`Resource\` and \`Prompt\` interfaces with the following type:</p></details><p><em>typescript</em></p><pre><code>/**
 * An optional list of icons for a resource.
 * This can be used by clients to display the resource&#39;s icon in a user interface.
 * Each icon should have a \`kind\` property that specifies whether it is a data representation or a URL source, a \`src\` property that points to the icon file or data representation, and may also include a \`mimeType\` and \`sizes\` property.
 * The \`mimeType\` property should be a valid MIME type for the icon file, such as &quot;image/png&quot; or &quot;image/svg+xml&quot;.
 * The \`sizes\` property should be a string that specifies one or more sizes at which the icon file can be used, such as &quot;48x48&quot; or &quot;any&quot; for scalable formats like SVG.
 * The \`sizes\` property is optional, and if not provided, the client should assume that the icon can be used at any size.
 */
icons?: Icon[];</code></pre><h2 id="向后兼容性" tabindex="-1">向后兼容性 <a class="header-anchor" href="#向后兼容性" aria-label="Permalink to &quot;向后兼容性&quot;">​</a></h2><p>图标和网站Url都是可选字段;忽略它们的客户端会回归到现有的行为。</p><details class="mcp-en"><summary>英文对照</summary><p>Both icons and websiteUrl are optional fields; clients that ignore them will fall back to existing behavior.</p></details><h2 id="安全影响" tabindex="-1">安全影响 <a class="header-anchor" href="#安全影响" aria-label="Permalink to &quot;安全影响&quot;">​</a></h2><p>这不应该带来任何新的安全影响。</p><details class="mcp-en"><summary>英文对照</summary><p>This shouldn&#39;t introduce any new security implications.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,60)])])}const h=a(i,[["render",n]]);export{u as __pageData,h as default};
