---
title: "fastmcp.utilities.json_schema_type"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.json_schema_type

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-json_schema_type.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-json_schema_type)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将 JSON Schema 转换为 Python 类型并进行验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert JSON Schema to Python types with validation.</p></details>

<p v-pre>json_schema_to_type函数将一个 JSON Schema 转换成 Python 类型，可用 Pydantic 进行验证。 它支持：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The json_schema_to_type function converts a JSON Schema into a Python type that can be used for validation with Pydantic. It supports:</p></details>

<p v-pre>- 基本类型(字符串、数字、整数、布尔、无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Basic types (string, number, integer, boolean, null)</p></details>

<p v-pre>- 复杂类型(阵列、物体)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Complex types (arrays, objects)</p></details>

<p v-pre>- 格式限制(日期-时间、日期、时间、期限、uid、二进制、电子邮件、uri)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Format constraints (date-time, date, time, duration, uuid, binary, email, uri)</p></details>

<p v-pre>- 数值限制(最小、最大、倍数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Numeric constraints (minimum, maximum, multipleOf)</p></details>

<p v-pre>- 弦限制(最小伦斯、最大伦斯、图案)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- String constraints (minLength, maxLength, pattern)</p></details>

<p v-pre>- 数量限制(项目数、最大项目数、独特项目数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Array constraints (minItems, maxItems, uniqueItems)</p></details>

<p v-pre>- 默认对象属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Object properties with defaults</p></details>

<p v-pre>- 参考和递归计划，包括数组参考</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- References and recursive schemas, including references into arrays</p></details>

<p v-pre>- 额和常数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enums and constants</p></details>

<p v-pre>- 工会类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Union types</p></details>

## 不支持的正则图案

<p v-pre>Pydantic 使用基于Rust的regex引擎，不支持在现实世界JSON Schemas(特别是来自AWS,Azure，以及其他大型 OpenAPI 供应商)中发现的所有regex特性。 不支持的构造包括：外观头/外观后方断言 ( <code>(?!...)</code> , <code>(?&lt;=...)</code> ), Unicode 属性逃逸 ( <code>\p&#123;Graph&#125;</code> , <code>\p&#123;Print&#125;</code> )，以及非常大的编译模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pydantic uses a Rust-based regex engine that does not support all regex features found in real-world JSON Schemas (particularly those from AWS, Azure, and other large OpenAPI providers). Unsupported constructs include lookahead/lookbehind assertions (<code>(?!...)</code>, <code>(?&lt;=...)</code>), Unicode property escapes (<code>\p&#123;Graph&#125;</code>, <code>\p&#123;Print&#125;</code>), and very large compiled patterns.</p></details>

<p v-pre>当一个 <code>pattern</code> 约束无法编译时， <code>json_schema_to_type</code> 轻轻地降解：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a <code>pattern</code> constraint cannot be compiled, <code>json_schema_to_type</code> degrades gracefully:</p></details>

<p v-pre>1. 模式从 Pydantic <code>StringConstraints</code> 中被放弃，所以该类型不会提出 <code>SchemaError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. The pattern is dropped from the Pydantic <code>StringConstraints</code> so the type will not raise a <code>SchemaError</code>.</p></details>

<p v-pre>2. A <code>UserWarning</code> 以不支持的图案释放出来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. A <code>UserWarning</code> is emitted with the unsupported pattern.</p></details>

<p v-pre>3. 原始模式在类型元数据中保存为 <code>x-unsupported-pattern</code> (通过 <code>TypeAdapter(T).json_schema()</code> 可见).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. The original pattern is preserved in the type metadata as <code>x-unsupported-pattern</code> (visible via <code>TypeAdapter(T).json_schema()</code>).</p></details>

<p v-pre>4. 其他限制( <code>minLength</code> , <code>maxLength</code> )仍在执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Other constraints (<code>minLength</code>, <code>maxLength</code>) are still enforced.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>schema = {&#10;    "type": "object",&#10;    "properties": {&#10;        "name": {"type": "string", "minLength": 1},&#10;        "age": {"type": "integer", "minimum": 0},&#10;        "email": {"type": "string", "format": "email"}&#10;    },&#10;    "required": ["name", "age"]&#10;}&#10;&#10;# Name is optional and will be inferred from schema's "title" property if not provided&#10;Person = json_schema_to_type(schema)&#10;# Creates a validated dataclass with name, age, and optional email fields</code></pre>

## 函数

### `json_schema_to_type`

`python`

<pre v-pre><code>json_schema_to_type(schema: Mapping[str, Any] | bool, name: str | None = None) -&gt; type</code></pre>

<p v-pre>将 JSON 计划转换为合适的 Python 类型并进行验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert JSON schema to appropriate Python type with validation.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>schema</code> :一个 JSON Schema 字典，定义类型结构和验证规则。 布尔式的计程器也被接受( <code>True</code> = 任意类型， <code>False</code> = 不可满足).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>schema</code>: A JSON Schema dictionary defining the type structure and validation rules. Boolean schemas are also accepted (<code>True</code> = any type, <code>False</code> = unsatisfiable).</p></details>

<p v-pre>- <code>name</code> :对象计的可选名称。 只有在“对象”是计划类型时才允许。 如果不为对象提供，则名称将从schema的"标题"属性或默认为" Root"推断出来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for object schemas. Only allowed when schema type is "object". If not provided for objects, name will be inferred from schema's "title" property or default to "Root".</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- A Python 类型(通常为对象的数据类)，并附有 Pydantic 验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Python type (typically a dataclass for objects) with Pydantic validation</p></details>

<p v-pre>- 明确 <code>additionalProperties: true</code> 或计划保留额外</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Explicit <code>additionalProperties: true</code> or a schema preserves extra</p></details>

<p v-pre>- 对象字段。 包括对象上的 <code>additionalProperties: &#123;&#125;</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- object fields. This includes <code>additionalProperties: &#123;&#125;</code> on objects</p></details>

<p v-pre>- 略去 <code>type</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- that omit <code>type</code>.</p></details>

<p v-pre>- 定位阵列验证每个现 <code>prefixItems</code> 位置和</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Positional arrays validate each present <code>prefixItems</code> position and</p></details>

<p v-pre>- 仅仅适用于尾部 <code>items</code> . 钉在前缀长度上的阵列</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- apply <code>items</code> only to the tail. Arrays pinned to the prefix length</p></details>

<p v-pre>- 水合物作为拖曳物;其他阵列仍为列表。 保留无限制尾巴</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- hydrate as tuples; other arrays remain lists. Unrestricted tails preserve</p></details>

<p v-pre>- 兼容性前缀值; 受限尾部水合每个位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- prefix values for compatibility; constrained tails hydrate each position.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果为非对象的计程器提供名称，或者计程器的巢穴太深或太大，无法转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If a name is provided for a non-object schema, or if the schema is too deeply nested or too large to convert.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>从对象计划创建数据类：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a dataclass from an object schema:</p></details>

`python`

<pre v-pre><code>schema = {&#10;    "type": "object",&#10;    "title": "Person",&#10;    "properties": {&#10;        "name": {"type": "string", "minLength": 1},&#10;        "age": {"type": "integer", "minimum": 0},&#10;        "email": {"type": "string", "format": "email"}&#10;    },&#10;    "required": ["name", "age"]&#10;}&#10;&#10;Person = json_schema_to_type(schema)&#10;# Creates a dataclass with name, age, and optional email fields:&#10;# @dataclass&#10;# class Person:&#10;#     name: str&#10;#     age: int&#10;#     email: str | None = None</code></pre>

<p v-pre>人物( 姓名=“ John ”)，年龄=30</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Person(name="John", age=30)</p></details>

<p v-pre>创建有限制的scalar 类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a scalar type with constraints:</p></details>

`python`

<pre v-pre><code>schema = {&#10;    "type": "string",&#10;    "minLength": 3,&#10;    "pattern": "^[A-Z][a-z]+$"&#10;}&#10;&#10;NameType = json_schema_to_type(schema)&#10;# Creates Annotated[str, StringConstraints(min_length=3, pattern="^[A-Z][a-z]+$")]&#10;&#10;@dataclass&#10;class Name:&#10;    name: NameType</code></pre>

### `json_schema_to_type_adapter`

`python`

<pre v-pre><code>json_schema_to_type_adapter(schema: Mapping[str, Any] | bool) -&gt; TypeAdapter[Any]</code></pre>

<p v-pre>返回一个缓存 <code>TypeAdapter</code> for <code>json_schema_to_type(schema)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return a cached <code>TypeAdapter</code> for <code>json_schema_to_type(schema)</code>.</p></details>

<p v-pre>适配器被设定为边框缓存的图案内容缓存，因此其持有的类在被拆迁时被放出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adapters are cached by schema content in a bounded cache, so the classes they hold are released when they are evicted.</p></details>

### `safe_create_model`

`python`

<pre v-pre><code>safe_create_model(name: str, field_definitions: Mapping[str, tuple[Any, Any]]) -&gt; type[BaseModel]</code></pre>

<p v-pre>创建 Pydantic 模型，其字段名称来自不可信输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a Pydantic model whose field names come from untrusted input.</p></details>

<p v-pre>每个财产名称都只能变成一个字段。 保留名称保存在生成的字段名称下，原名作为它的别名，因此它以原名验证和堆放(与 <code>by_alias=True</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each property name only ever becomes a field. A reserved name is stored under a generated field name with the original name as its alias, so it validates and dumps (with <code>by_alias=True</code>) under its original name.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :模范类名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The model class name.</p></details>

<p v-pre>- <code>field_definitions</code> :将每个属性名称映射到 <code>(annotation, default)</code> ，其中 <code>default</code> 可能是 <code>FieldInfo</code> 或 <code>...</code> 需要的字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>field_definitions</code>: Maps each property name to <code>(annotation, default)</code>, where <code>default</code> may be a <code>FieldInfo</code> or <code>...</code> for required fields.</p></details>

<p v-pre>- <code>config</code> :可选模型配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config</code>: Optional model configuration.</p></details>

<p v-pre>- <code>extra_value_type</code> :附加属性值的可选注释。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>extra_value_type</code>: Optional annotation for values of additional properties.</p></details>

## 类

### `JSONSchema`

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
