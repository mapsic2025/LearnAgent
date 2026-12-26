---
title: "fastmcp.server.elicitation"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.elicitation

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-elicitation.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-elicitation)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 参考setmcp.server.eliaria module.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.elicitation module.</p></details>

## 函数

### `parse_elicit_response_type`

`python`

<pre v-pre><code>parse_elicit_response_type(response_type: Any, response_title: str | None = None, response_description: str | None = None) -&gt; ElicitConfig</code></pre>

<p v-pre>解析响应_ 类型为策略和处理配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse response_type into schema and handling configuration.</p></details>

<p v-pre>需要一种响应类型; <code>None</code> 提出 <code>TypeError</code> . 支持多个语法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A response type is required; <code>None</code> raises <code>TypeError</code>. Supports multiple syntaxes:</p></details>

<p v-pre>- dict: <code>&#123;"low": &#123;"title": "..."&#125;&#125;</code> -&gt; 单选标题为 enum 的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- dict: <code>&#123;"low": &#123;"title": "..."&#125;&#125;</code> -&gt; single-select titled enum</p></details>

<p v-pre>- 列表图案：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list patterns:</p></details>

<p v-pre>- <code>[["a", "b"]]</code> -&gt;多选择无标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>[["a", "b"]]</code> -&gt; multi-select untitled</p></details>

<p v-pre>- <code>[&#123;"low": &#123;...&#125;&#125;]</code> -&gt; 标题为多选</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>[&#123;"low": &#123;...&#125;&#125;]</code> -&gt; multi-select titled</p></details>

<p v-pre>- <code>["a", "b"]</code> -&gt; 单选无标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>["a", "b"]</code> -&gt; single-select untitled</p></details>

<p v-pre>- <code>list\[X]</code> 类型注释：多选择类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>list\[X]</code> type annotation: multi-select with type</p></details>

<p v-pre>- 斯卡拉尔类型(醇、英特、浮、斯特、立特、埃纳姆):单值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Scalar types (bool, int, float, str, Literal, Enum): single value</p></details>

<p v-pre>-其他类型(数据类，基准模型):直接使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Other types (dataclass, BaseModel): use directly</p></details>

<p v-pre><code>response_title</code> 和 <code>response_description</code> 的参数自定义了所包的 <code>value</code> 属性的标签和描述，用于scalar/dict/list的短手形式。 只有在 FastMCP 将响应类型包起来时才有效;通过一个完整的BaseModel/data类提升 <code>TypeError</code> ，因为在这种情况下，用户已经通过 <code>Field(title=..., description=...)</code> 控制了字段元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>response_title</code> and <code>response_description</code> arguments customize the label and description of the wrapped <code>value</code> property for the scalar/dict/list shorthand forms. They are only valid when FastMCP is wrapping the response type; passing them with a full BaseModel/dataclass raises <code>TypeError</code>, because in those cases the user already controls field metadata via <code>Field(title=..., description=...)</code>.</p></details>

### `handle_elicit_accept`

`python`

<pre v-pre><code>handle_elicit_accept(config: ElicitConfig, content: Any) -&gt; AcceptedElicitation[Any]</code></pre>

<p v-pre>处理一个可接受的诱导反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle an accepted elicitation response.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>config</code> :从 parse_elegal_response_type 中诱导配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config</code>: The elicitation configuration from parse_elicit_response_type</p></details>

<p v-pre>- <code>content</code> :客户端的响应内容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>content</code>: The response content from the client</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 接受提取/核实的数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AcceptedElicitation with the extracted/validated data</p></details>

### `get_elicitation_schema`

`python`

<pre v-pre><code>get_elicitation_schema(response_type: type[T]) -&gt; dict[str, Any]</code></pre>

<p v-pre>得到计划以得到一个诱导反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the schema for an elicitation response.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>response_type</code> :反应的类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>response_type</code>: The type of the response</p></details>

### `validate_elicitation_json_schema`

`python`

<pre v-pre><code>validate_elicitation_json_schema(schema: dict[str, Any]) -&gt; None</code></pre>

<p v-pre>验证JSON计划是否遵循 MCP 引申要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate that a JSON schema follows MCP elicitation requirements.</p></details>

<p v-pre>这使得这个计划符合 MCP 引申要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This ensures the schema is compatible with MCP elicitation requirements:</p></details>

<p v-pre>- 一定是个物体模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Must be an object schema</p></details>

<p v-pre>- 只能包含原始字段类型(字符串、数字、整数、布尔)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Must only contain primitive field types (string, number, integer, boolean)</p></details>

<p v-pre>-必须平坦(没有嵌入式物体或物体阵列)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Must be flat (no nested objects or arrays of objects)</p></details>

<p v-pre>- 允许集合字段(用于字节类型)和enum字段(用于Enum类型)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Allows const fields (for Literal types) and enum fields (for Enum types)</p></details>

<p v-pre>- 仅允许原始类型及其无效的变体</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Only primitive types and their nullable variants are allowed</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema</code> :JSON验证的计策</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: The JSON schema to validate</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>TypeError</code> :如果计划不符合 MCP 引引线要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>TypeError</code>: If the schema doesn't meet MCP elicitation requirements</p></details>

## 类

### `ElicitationJsonSchema`

<p v-pre>自定义 JSON 的生成器 MCP 引出总是内含的电源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom JSON schema generator for MCP elicitation that always inlines enums.</p></details>

<p v-pre>MCP 引证需要内含的enum chemas，没有$ref/$defs的参考。 这个生成器确保了enum总是被内在生成，以兼容。 可选添加enumNames，以便在可用时更好的 UI 显示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP elicitation requires inline enum schemas without $ref/$defs references. This generator ensures enums are always generated inline for compatibility. Optionally adds enumNames for better UI display when available.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `definitions_schema`

`python`

<pre v-pre><code>definitions_schema(self, schema: core_schema.DefinitionsSchema) -&gt; JsonSchemaValue</code></pre>

<p v-pre>记录共享的enum定义，这样可以内含引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record shared enum definitions so references to them can be inlined.</p></details>

#### `definition_ref_schema`

`python`

<pre v-pre><code>definition_ref_schema(self, schema: core_schema.DefinitionReferenceSchema) -&gt; JsonSchemaValue</code></pre>

<p v-pre>内含对共享语句的引用; 语句定义永远不会被发布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inline references to shared enums; enum definitions are never emitted.</p></details>

#### `generate_inner`

`python`

<pre v-pre><code>generate_inner(self, schema: core_schema.CoreSchema) -&gt; JsonSchemaValue</code></pre>

<p v-pre>覆盖以防止对enums的反生成，并处理列表的策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to prevent ref generation for enums and handle list schemas.</p></details>

#### `list_schema`

`python`

<pre v-pre><code>list_schema(self, schema: core_schema.ListSchema) -&gt; JsonSchemaValue</code></pre>

<p v-pre>生成列表类型的计划，检测多选择的enum项目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate schema for list types, detecting enum items for multi-select.</p></details>

#### `default_schema`

`python`

<pre v-pre><code>default_schema(self, schema: core_schema.WithDefaultSchema) -&gt; JsonSchemaValue</code></pre>

<p v-pre>提供可选 <code>T | None</code> 字段作为平原 <code>T</code> 属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Offer an optional <code>T | None</code> field as a plain <code>T</code> property.</p></details>

<p v-pre>MCP 引物属性没有无效类型。 默认字段被忽略在 <code>required</code> 之外，因此客户端可以通过省略来表达"无值". A required <code>T | None</code> 字段保持其无效类型，被计划验证否决，因为将其缩小为 <code>T</code> 将改变合同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP elicitation properties have no null type. A field with a default is left out of <code>required</code>, so the client can express "no value" by omitting it. A required <code>T | None</code> field keeps its null type and is rejected by schema validation, since narrowing it to <code>T</code> would change its contract.</p></details>

#### `enum_schema`

`python`

<pre v-pre><code>enum_schema(self, schema: core_schema.EnumSchema) -&gt; JsonSchemaValue</code></pre>

<p v-pre>生成内线性素谱。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate inline enum schema.</p></details>

<p v-pre>总是生成enum图案： <code>&#123;"enum": [value, ...]&#125;</code> 标题enums通过 dict 语法在ctx.elic()中单独处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Always generates enum pattern: <code>&#123;"enum": [value, ...]&#125;</code> Titled enums are handled separately via dict-based syntax in ctx.elicit().</p></details>

### `AcceptedElicitation`

<p v-pre>用户接受引出时产生结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Result when user accepts the elicitation.</p></details>

### `ScalarElicitationType`

### `ElicitConfig`

<p v-pre>引出请求的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for an elicitation request.</p></details>

<p v-pre>属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes:</p></details>

<p v-pre>- <code>schema</code> :JSON的模式要寄给客户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: The JSON schema to send to the client</p></details>

<p v-pre>- <code>response_type</code> :用何种类型验证响应。 对于原始的计数法，它验证了提取的"值".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>response_type</code>: The type to validate responses with. For raw schemas, it validates the extracted "value".</p></details>

<p v-pre>- <code>is_raw</code> :如果直接构建了计划，则真实性(从响应中摘录"值")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>is_raw</code>: True if schema was built directly (extract "value" from response)</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
