---
title: "fastmcp.utilities.openapi.formatters"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.openapi.formatters

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-openapi-formatters.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-openapi-formatters)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenAPI 操作的参数格式化功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameter formatting functions for OpenAPI operations.</p></details>

## 函数

### `format_array_parameter`

`python`

<pre v-pre><code>format_array_parameter(values: list, parameter_name: str, is_query_parameter: bool = False) -&gt; str | list</code></pre>

<p v-pre>根据 OpenAPI 规范格式化一个数组参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format an array parameter according to OpenAPI specifications.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>values</code> :格式化的数值列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>values</code>: List of values to format</p></details>

<p v-pre>- <code>parameter_name</code> :参数名称(用于错误消息)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>parameter_name</code>: Name of the parameter (for error messages)</p></details>

<p v-pre>- <code>is_query_parameter</code> :如果True，可以返回爆炸列表=真实行为</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>is_query_parameter</code>: If True, can return list for explode=True behavior</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 字符串(已合并分离)或列表(用于带有爆炸的查询参数=True)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- String (comma-separated) or list (for query params with explode=True)</p></details>

### `format_deep_object_parameter`

`python`

<pre v-pre><code>format_deep_object_parameter(param_value: dict, parameter_name: str) -&gt; dict[str, str]</code></pre>

<p v-pre>格式化深对象样式序列化的字典参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format a dictionary parameter for deep-object style serialization.</p></details>

<p v-pre>根据 OpenAPI 3.0 spec，带有爆炸=real 序列化对象属性的深对象样式作为单独的查询参数，括号表示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>According to OpenAPI 3.0 spec, deepObject style with explode=true serializes object properties as separate query parameters with bracket notation.</p></details>

<p v-pre>例如， <code>&#123;"id": "123", "type": "user"&#125;</code> 成为 <code>param[id]=123¶m[type]=user</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, <code>&#123;"id": "123", "type": "user"&#125;</code> becomes <code>param[id]=123¶m[type]=user</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>param_value</code> :格式的词典值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>param_value</code>: Dictionary value to format</p></details>

<p v-pre>- <code>parameter_name</code> :参数名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>parameter_name</code>: Name of the parameter</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 以括号内参数名称为键的词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dictionary with bracketed parameter names as keys</p></details>

### `generate_example_from_schema`

`python`

<pre v-pre><code>generate_example_from_schema(schema: JsonSchema | None) -&gt; Any</code></pre>

<p v-pre>从 JSON 语法词典中生成一个简单的示例值。 注重类型的基本执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a simple example value from a JSON schema dictionary. Very basic implementation focusing on types.</p></details>

### `format_json_for_description`

`python`

<pre v-pre><code>format_json_for_description(data: Any, indent: int = 2) -&gt; str</code></pre>

<p v-pre>格式 Python 数据作为Markdown的JSON字符串块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Formats Python data as a JSON string block for Markdown.</p></details>

### `format_description_with_responses`

`python`

<pre v-pre><code>format_description_with_responses(base_description: str, responses: dict[str, Any], parameters: list[ParameterInfo] | None = None, request_body: RequestBodyInfo | None = None) -&gt; str</code></pre>

<p v-pre>以响应、参数和请求体信息格式化基准描述字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Formats the base description string with response, parameter, and request body information.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>base_description</code> :拟格式化的初始描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>base_description</code>: The initial description to be formatted.</p></details>

<p v-pre>- <code>responses</code> :反应信息词典，按状态代码键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>responses</code>: A dictionary of response information, keyed by status code.</p></details>

<p v-pre>- <code>parameters</code> :包括路径和查询参数在内的参数信息列表。 每个参数包括名称，位置，是否要求，以及描述等细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>parameters</code>: A list of parameter information, including path and query parameters. Each parameter includes details such as name, location, whether it is required, and a description.</p></details>

<p v-pre>- <code>request_body</code> :关于请求体的信息，包括其描述，是否需要，以及其内容计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>request_body</code>: Information about the request body, including its description, whether it is required, and its content schema.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 格式化描述字符串，并附有关于反应、参数、</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The formatted description string with additional details about responses, parameters,</p></details>

<p v-pre>-还有请求体</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- and the request body.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
