---
title: "fastmcp.utilities.types"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.types

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-types.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-types)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>跨度使用的常见类型 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Common types used across FastMCP.</p></details>

## 函数

### `get_fn_name`

`python`

<pre v-pre><code>get_fn_name(fn: Callable[..., Any]) -&gt; str</code></pre>

### `get_function_type_hints`

`python`

<pre v-pre><code>get_function_type_hints(fn: Callable[..., Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>解析函数的类型提示，保存 <code>Annotated</code> 元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve a function's type hints, keeping <code>Annotated</code> metadata.</p></details>

### `get_cached_typeadapter`

`python`

<pre v-pre><code>get_cached_typeadapter(cls: T) -&gt; TypeAdapter[T]</code></pre>

<p v-pre>TypeAdapters是重物，在应用上，我们通常会在全球范围内创建一次，并尽可能频繁地重新使用它们。 然而，这对用户生成的功能来说并不可行。 相反，我们使用缓存来尽可能降低创建这些系统的成本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>TypeAdapters are heavy objects, and in an application context we'd typically create them once in a global scope and reuse them as often as possible. However, this isn't feasible for user-generated functions. Instead, we use a cache to minimize the cost of creating them as much as possible.</p></details>

### `issubclass_safe`

`python`

<pre v-pre><code>issubclass_safe(cls: type, base: type) -&gt; bool</code></pre>

<p v-pre>请检查cls是否是基数的子类，即使cls是类型变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if cls is a subclass of base, even if cls is a type variable.</p></details>

### `is_class_member_of_type`

`python`

<pre v-pre><code>is_class_member_of_type(cls: Any, base: type) -&gt; bool</code></pre>

<p v-pre>检查 cls是 base 的成员，即使 cls是 type 变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if cls is a member of base, even if cls is a type variable.</p></details>

<p v-pre>基部可以是类型，UnionType，也可以是附加说明的类型。 一般类型不被视为成员(例如： T不是列表的成员\[T].</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base can be a type, a UnionType, or an Annotated type. Generic types are not considered members (e.g. T is not a member of list\[T]).</p></details>

### `find_kwarg_by_type`

`python`

<pre v-pre><code>find_kwarg_by_type(fn: Callable, kwarg_type: type) -&gt; str | None</code></pre>

<p v-pre>查找 kwarg_ 类型中的 kwarg 名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Find the name of the kwarg that is of type kwarg_type.</p></details>

<p v-pre>包括包含 kwarg_ 类型的联盟类型，以及附加说明的类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Includes union types that contain the kwarg_type, as well as Annotated types.</p></details>

### `create_function_without_params`

`python`

<pre v-pre><code>create_function_without_params(fn: Callable[..., Any], exclude_params: list[str]) -&gt; Callable[..., Any]</code></pre>

<p v-pre>创建新的功能，代码相同，但说明中没有指定的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a new function with the same code but without the specified parameters in annotations.</p></details>

<p v-pre>这种方法用于排除参数在不能序列化时从类型适配器处理中被排除。 排除的参数从函数的 __注释_字典中删除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is used to exclude parameters from type adapter processing when they can't be serialized. The excluded parameters are removed from the function's __annotations__ dictionary.</p></details>

### `replace_type`

`python`

<pre v-pre><code>replace_type(type_, type_map: dict[type, type])</code></pre>

<p v-pre>给定一个(可能是通用的，嵌套的，或其他复杂的)类型，用其相应的值替换类型_映射中的所有按键实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Given a (possibly generic, nested, or otherwise complex) type, replaces all instances of keys in type_map with their corresponding values.</p></details>

<p v-pre>这对创建工具时转换类型很有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for transforming types when creating tools.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>type_</code> :要变换的类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>type_</code>: The type to transform.</p></details>

<p v-pre>- <code>type_map</code> :类型图以替换(键被值取代).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>type_map</code>: A mapping of types to replace (keys are replaced by values).</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

`python`

<pre v-pre><code>&gt;&gt;&gt; replace_type(list[int | bool], {int: str})&#10;list[str | bool]&#10;&#10;&gt;&gt;&gt; replace_type(list[list[int]], {int: str})&#10;list[list[str]]</code></pre>

## 类

### `FastMCPBaseModel`

<p v-pre>FastMCP 模型的基础模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base model for FastMCP models.</p></details>

### `Image`

<p v-pre>工具返回图像的帮助类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Helper class for returning images from tools.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_image_content`

`python`

<pre v-pre><code>to_image_content(self, mime_type: str | None = None, annotations: Annotations | None = None) -&gt; mcp_types.ImageContent</code></pre>

<p v-pre>转换为 MCP 图像连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert to MCP ImageContent.</p></details>

#### `to_data_uri`

`python`

<pre v-pre><code>to_data_uri(self, mime_type: str | None = None) -&gt; str</code></pre>

<p v-pre>获取图像为数据 URI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get image as a data URI.</p></details>

### `Audio`

<p v-pre>工具返回音频的帮助者课程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Helper class for returning audio from tools.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_audio_content`

`python`

<pre v-pre><code>to_audio_content(self, mime_type: str | None = None, annotations: Annotations | None = None) -&gt; mcp_types.AudioContent</code></pre>

### `File`

<p v-pre>用于从工具返回文件数据的帮助类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Helper class for returning file data from tools.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_resource_content`

`python`

<pre v-pre><code>to_resource_content(self, mime_type: str | None = None, annotations: Annotations | None = None) -&gt; mcp_types.EmbeddedResource</code></pre>

### `ContextSamplingFallbackProtocol`

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
