---
title: "fastmcp.utilities.openapi.schemas"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.openapi.schemas

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-openapi-schemas.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-openapi-schemas)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenAPI 业务的Schema操纵公用设施。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Schema manipulation utilities for OpenAPI operations.</p></details>

## 函数

### `clean_schema_for_display`

`python`

<pre v-pre><code>clean_schema_for_display(schema: JsonSchema | None) -&gt; JsonSchema | None</code></pre>

<p v-pre>清除内部/复合字段，清理一个用于显示的图案词典。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clean up a schema dictionary for display by removing internal/complex fields.</p></details>

### `extract_output_schema_from_responses`

`python`

<pre v-pre><code>extract_output_schema_from_responses(responses: dict[str, ResponseInfo], schema_definitions: dict[str, Any] | None = None, openapi_version: str | None = None) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>从 OpenAPI 回复中提取输出计划，用作 MCP 工具输出计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract output schema from OpenAPI responses for use as MCP tool output schema.</p></details>

<p v-pre>此函数找到第一个成功响应(200,201,202,204)，具有JSON兼容的内容类型，并提取其计划。 如果该图案不是对象类型，则包扎以遵守 MCP 要求。 如果任何成功的响应没有内容，则没有输出计划，因为操作可能没有机构就回答。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function finds the first successful response (200, 201, 202, 204) with a JSON-compatible content type and extracts its schema. If the schema is not an object type, it wraps it to comply with MCP requirements. When any successful response has no content, there is no output schema, since the operation may answer without a body.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>responses</code> :按状态代码键定的响应信息对象词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>responses</code>: Dictionary of ResponseInfo objects keyed by status code</p></details>

<p v-pre>- <code>schema_definitions</code> :可选的用于输出的图案定义</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema_definitions</code>: Optional schema definitions to include in the output schema</p></details>

<p v-pre>- <code>openapi_version</code> : OpenAPI 版本字符串，用于优化可失效的字段处理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>openapi_version</code>: OpenAPI version string, used to optimize nullable field handling</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- MCP - 符合输出计划，并有可能的包装，或者如果没有找到合适的计划，则无包装</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP-compliant output schema with potential wrapping, or None if no suitable schema found</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
