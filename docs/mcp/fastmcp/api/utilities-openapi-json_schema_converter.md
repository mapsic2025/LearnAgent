---
title: "fastmcp.utilities.openapi.json_schema_converter"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.openapi.json_schema_converter

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-openapi-json_schema_converter.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-openapi-json_schema_converter)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于实验剖面器的Clean OpenAPI 3.0到 JSON Schema 转换器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clean OpenAPI 3.0 to JSON Schema converter for the experimental parser.</p></details>

<p v-pre>本模块提供了将 OpenAPI 3.0 chemas转换为 JSON Schema 的系统方法，灵感来自py-openapi-schema-to-json-schema，但优化后用于我们具体使用的案例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a systematic approach to converting OpenAPI 3.0 schemas to JSON Schema, inspired by py-openapi-schema-to-json-schema but optimized for our specific use case.</p></details>

## 函数

### `convert_openapi_schema_to_json_schema`

`python`

<pre v-pre><code>convert_openapi_schema_to_json_schema(schema: dict[str, Any], openapi_version: str | None = None, remove_read_only: bool = False, remove_write_only: bool = False, convert_one_of_to_any_of: bool = True, definitions: dict[str, Any] | None = None) -&gt; dict[str, Any]</code></pre>

<p v-pre>将一个 OpenAPI 方案转换为 JSON Schema 格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert an OpenAPI schema to JSON Schema format.</p></details>

<p v-pre>这是一种干净、系统的方法，它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is a clean, systematic approach that:</p></details>

<p v-pre>1. 删除 OpenAPI - 特定字段</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Removes OpenAPI-specific fields</p></details>

<p v-pre>2. 将无效字段转换为类型数组(仅限 OpenAPI 3.0)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Converts nullable fields to type arrays (for OpenAPI 3.0 only)</p></details>

<p v-pre>3. 将 oneOf 转换为任何 oOF，用于重叠的工会处理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Converts oneOf to anyOf for overlapping union handling</p></details>

<p v-pre>4. 递归性处理嵌套式方案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Recursively processes nested schemas</p></details>

<p v-pre>5. 可选删除读作“只有/写为只有属性”(精确语义参见 <code>_filter_properties_by_access</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Optionally removes readOnly/writeOnly properties (see <code>_filter_properties_by_access</code> for the exact semantics)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema</code> : OpenAPI 语法词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: OpenAPI schema dictionary</p></details>

<p v-pre>- <code>openapi_version</code> : OpenAPI 优化版本</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>openapi_version</code>: OpenAPI version for optimization</p></details>

<p v-pre>- <code>remove_read_only</code> :是否删除已读属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>remove_read_only</code>: Whether to remove readOnly properties</p></details>

<p v-pre>- <code>remove_write_only</code> :是否删除写入</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>remove_write_only</code>: Whether to remove writeOnly properties</p></details>

<p v-pre>- <code>convert_one_of_to_any_of</code> :是否将 OneOf 转换为任意</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>convert_one_of_to_any_of</code>: Whether to convert oneOf to anyOf</p></details>

<p v-pre>- <code>definitions</code> : 本地 <code>#/$defs/...</code> 引用的未转换的策略在决定哪些属性要删除时会解决。 默认为计划本身 <code>$defs</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>definitions</code>: Unconverted schemas that local <code>#/$defs/...</code> references resolve against when deciding which properties to remove. Defaults to the schema's own <code>$defs</code>.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- JSON Schema - 兼容词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JSON Schema-compatible dictionary</p></details>

### `resolve_definition_pointer`

`python`

<pre v-pre><code>resolve_definition_pointer(definitions: dict[str, Any] | None, pointer: str) -&gt; Any</code></pre>

<p v-pre>查 <code>pointer</code> , <code>#/$defs/...</code> 参考 <code>#/$defs/</code> 后部分， <code>definitions</code> 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Look up <code>pointer</code>, the part of a <code>#/$defs/...</code> reference after <code>#/$defs/</code>, in <code>definitions</code>.</p></details>

<p v-pre>指针可以继续到定义中，如 <code>Pet/properties/status</code> . 缺少任何片段时返回无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The pointer can continue into a definition, as in <code>Pet/properties/status</code>. Returns None when any segment is missing.</p></details>

### `convert_schema_definitions`

`python`

<pre v-pre><code>convert_schema_definitions(schema_definitions: dict[str, Any] | None, openapi_version: str | None = None, **kwargs) -&gt; dict[str, Any]</code></pre>

<p v-pre>将 OpenAPI 的词典 OpenAPI schema定义转换为 JSON Schema .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert a dictionary of OpenAPI schema definitions to JSON Schema.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema_definitions</code> : 计划定义词典。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema_definitions</code>: Dictionary of schema definitions</p></details>

<p v-pre>- <code>openapi_version</code> : OpenAPI 优化版本</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>openapi_version</code>: OpenAPI version for optimization</p></details>

<p v-pre>- <code>kwargs</code> :通过的额外参数转换_openapi_schema_to_json_schema</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: Additional arguments passed to convert_openapi_schema_to_json_schema</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 转换式计划定义词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dictionary of converted schema definitions</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
