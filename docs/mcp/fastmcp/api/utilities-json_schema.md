---
title: "fastmcp.utilities.json_schema"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.json_schema

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-json_schema.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-json_schema)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.utilities.json_schema 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.json_schema module.</p></details>

## 函数

### `replace_refs`

`python`

<pre v-pre><code>replace_refs(*args: Any, **kwargs: Any) -&gt; Any</code></pre>

<p v-pre>使用jsonref懒惰的调用，同时保留模块的补丁边界。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call jsonref lazily while preserving the module's patchable boundary.</p></details>

### `ref_target_name`

`python`

<pre v-pre><code>ref_target_name(ref: str, roots: Sequence[Sequence[str]] = (('$defs',),)) -&gt; str | None</code></pre>

<p v-pre>返回定义名称一个本地的JSON Pointer <code>$ref</code> 地址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the definition name a local JSON Pointer <code>$ref</code> addresses.</p></details>

<p v-pre>名称是继*根*(默认为 <code>$defs</code> , <code>components/schemas</code> 对原始 OpenAPI 文档)之一后的第一个指针段，解码了 <code>_resolve_local_ref</code> 的指针方式：碎片在被拆分之前是百分率解码的，并且 <code>~1</code> / <code>~0</code> 每 RFC 6901 个无逃逸。 一个指针可能继续将名称过后插入定义本身的内容，因此 <code>#/$defs/Container/properties/value</code> 仍然名 <code>Container</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The name is the first pointer segment after one of *roots* (<code>$defs</code> by default, <code>components/schemas</code> for raw OpenAPI documents), decoded the way <code>_resolve_local_ref</code> decodes pointers: the fragment is percent-decoded before it is split, and <code>~1</code>/<code>~0</code> are unescaped per RFC 6901. A pointer may continue past the name into the definition's own contents, so <code>#/$defs/Container/properties/value</code> still names <code>Container</code>.</p></details>

<p v-pre>返回 <code>None</code> 当指针没有在* root* 下指定定义时。 参考收藏家必须使用这个来代替读取原始指针文本：一个叫做 <code>a/b</code> 的定义被引用为 <code>a~1b</code> ，一个叫做 <code>Alias One</code> 的 <code>Alias%20One</code> ，在原始文本中既不出现解码名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns <code>None</code> when the pointer does not name a definition under one of *roots*. Reference collectors must use this instead of reading the raw pointer text: a definition called <code>a/b</code> is referenced as <code>a~1b</code>, one called <code>Alias One</code> as <code>Alias%20One</code>, and neither decoded name appears in the raw text.</p></details>

### `require_discriminator_property`

`python`

<pre v-pre><code>require_discriminator_property(schema: dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>关键词被删除后，保留 OpenAPI 歧视者的标记强制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keep an OpenAPI discriminator's tag mandatory after the keyword is dropped.</p></details>

<p v-pre>返回*schema* 的复制件，其中 <code>discriminator.propertyName</code> 添加到每个 <code>anyOf</code> / <code>oneOf</code> 变体的 <code>required</code> 列表中。 A Pydantic 歧视工会，其标签默认会省略该标签从 <code>required</code> ;没有这个，未标记的载荷会通过生成的图案，但后来在源模型中以 <code>union_tag_not_found</code> 失败。 不存在字符串的不。 <code>propertyName</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns a copy of *schema* with <code>discriminator.propertyName</code> added to each <code>anyOf</code>/<code>oneOf</code> variant's <code>required</code> list. A Pydantic discriminated union whose tag has a default omits that tag from <code>required</code>; without this, an untagged payload passes the generated schema but fails later in the source model with <code>union_tag_not_found</code>. No-op if there is no string <code>propertyName</code>.</p></details>

### `dereference_refs`

`python`

<pre v-pre><code>dereference_refs(schema: dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>通过内置定义解决 JSON 计划中所有$ref 引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve all $ref references in a JSON schema by inlining definitions.</p></details>

<p v-pre>此函数解决指向$ref的$defs的引用，在保留比方关键词(如描述，默认，例)的同时用实际定义内容取代 Pydantic 与$ref并列的$ref.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function resolves $ref references that point to $defs, replacing them with the actual definition content while preserving sibling keywords (like description, default, examples) that Pydantic places alongside $ref.</p></details>

<p v-pre>之所以有必要，是因为一些 MCP 客户端(如VS代码副驾驶)在工具输入计划中无法正确处理$ref.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is necessary because some MCP clients (e.g., VS Code Copilot) don't properly handle $ref in tool input schemas.</p></details>

<p v-pre>对于圆形的图案，以及其内嵌形式会非常大或深层巢穴的图案，这个函数回到只解决根层的$ref，同时保留$defs用于巢穴参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For circular schemas, and for schemas whose inlined form would be very large or deeply nested, this function falls back to resolving only the root-level $ref while preserving $defs for nested references.</p></details>

<p v-pre>只有本地 <code>$ref</code> 值(从 <code>#</code> 开始的值) 被解决。 远程URIs( <code>http://</code> , <code>file://</code> 等)在解析前被剥离，以防止SSRF/本地文件包含攻击代理服务器的图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only local <code>$ref</code> values (those starting with <code>#</code>) are resolved. Remote URIs (<code>http://</code>, <code>file://</code>, etc.) are stripped before resolution to prevent SSRF / local-file-inclusion attacks when proxying schemas from untrusted servers.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema</code> :可能包含$ref参考文献的JSON chema dict</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: JSON schema dict that may contain $ref references</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 一项新计划，尽可能解决美元问题，并删除美元损失。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A new schema dict with $ref resolved where possible and $defs removed</p></details>

<p v-pre>- 不再需要时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- when no longer needed</p></details>

### `resolve_root_ref`

`python`

<pre v-pre><code>resolve_root_ref(schema: dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>将 $ref 溶于根位以满足 MCP spec 要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve $ref at root level to meet MCP spec requirements.</p></details>

<p v-pre>MCP 规范要求输出Schema有"类型":"对象"在根层。 当 Pydantic 生成自特惠模型的计数时，它使用根位的$ref指向$defs. 此函数通过在嵌入引用定义时插入引用定义，同时为嵌入式引用保留$defs来解决这些引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP specification requires outputSchema to have "type": "object" at the root level. When Pydantic generates schemas for self-referential models, it uses $ref at the root level pointing to $defs. This function resolves such references by inlining the referenced definition while preserving $defs for nested references.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema</code> :JSON chema dict，其根位可能为美元</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: JSON schema dict that may have $ref at root level</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 一个新的有根级的 $ref 解析的图案，或原图案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A new schema dict with root-level $ref resolved, or the original schema</p></details>

<p v-pre>-如果不需要解决的话</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- if no resolution is needed</p></details>

### `compress_schema`

`python`

<pre v-pre><code>compress_schema(schema: dict[str, Any], prune_params: list[str] | None = None, prune_additional_properties: bool = False, prune_titles: bool = False, dereference: bool = False) -&gt; dict[str, Any]</code></pre>

<p v-pre>压缩并优化JSON的机程 MCP 兼容性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Compress and optimize a JSON schema for MCP compatibility.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema</code> :压缩的策略</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: The schema to compress</p></details>

<p v-pre>- <code>prune_params</code> :从属性中删除的参数名称列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prune_params</code>: List of parameter names to remove from properties</p></details>

<p v-pre>- <code>prune_additional_properties</code> :是否删除额外的Properties\:虚假。 默认为 False 维护 MCP 客户端兼容性，因为一些客户端(如Claude)需要额外的Properties\:虚假的，严格验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prune_additional_properties</code>: Whether to remove additionalProperties\: false. Defaults to False to maintain MCP client compatibility, as some clients (e.g., Claude) require additionalProperties\: false for strict validation.</p></details>

<p v-pre>- <code>prune_titles</code> :是否从图中删除标题字段</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prune_titles</code>: Whether to remove title fields from the schema</p></details>

<p v-pre>- <code>dereference</code> :是否通过内置定义来降低对$ref的参考。 默认为 False; 调试通常由服务时间的中件处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>dereference</code>: Whether to dereference $ref by inlining definitions. Defaults to False; dereferencing is typically handled by middleware at serve-time instead.</p></details>

### `is_object_schema`

`python`

<pre v-pre><code>is_object_schema(schema: dict[str, Any]) -&gt; bool</code></pre>

<p v-pre>检查 JSON 的图案是否代表对象类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a JSON schema represents an object type.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
