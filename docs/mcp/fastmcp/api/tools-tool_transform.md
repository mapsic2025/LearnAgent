---
title: "fastmcp.tools.tool_transform"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.tools.tool_transform

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-tools-tool_transform.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-tools-tool_transform)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于 fastmcp.tools.tool_ transform 模块的API 参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.tools.tool_transform module.</p></details>

## 函数

### `forward`

`python`

<pre v-pre><code>forward(**kwargs: Any) -&gt; ToolResult</code></pre>

<p v-pre>转发到父工具，并应用参数转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward to parent tool with argument transformation applied.</p></details>

<p v-pre>此函数只能从一个变换工具的自定义函数内调用。 它在调用母工具之前应用参数转换(重命名，验证).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function can only be called from within a transformed tool's custom function. It applies argument transformation (renaming, validation) before calling the parent tool.</p></details>

<p v-pre>例如，如果母工具有ags <code>x</code> 和 <code>y</code> ，但变换的工具有ags <code>a</code> 和 <code>b</code> ，并且提供了 <code>transform_args</code> 地图，说明 <code>x</code> 到 <code>a</code> 和 <code>y</code> 到 <code>b</code> ，那么 <code>forward(a=1, b=2)</code> 将使用 <code>x=1</code> 和 <code>y=2</code> 调用母工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, if the parent tool has args <code>x</code> and <code>y</code>, but the transformed tool has args <code>a</code> and <code>b</code>, and an <code>transform_args</code> was provided that maps <code>x</code> to <code>a</code> and <code>y</code> to <code>b</code>, then <code>forward(a=1, b=2)</code> will call the parent tool with <code>x=1</code> and <code>y=2</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>kwargs</code> :转发给母工具的参数(使用变换名称).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: Arguments to forward to the parent tool (using transformed names).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 执行父工具的“工具执行”。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The ToolResult from the parent tool execution.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在变换的工具上下文之外调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called outside a transformed tool context.</p></details>

<p v-pre>- <code>TypeError</code> :如果提供的论证与变换的策略不符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>TypeError</code>: If provided arguments don't match the transformed schema.</p></details>

### `forward_raw`

`python`

<pre v-pre><code>forward_raw(**kwargs: Any) -&gt; ToolResult</code></pre>

<p v-pre>不转换直接转发到父工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forward directly to parent tool without transformation.</p></details>

<p v-pre>此函数绕过所有参数转换和验证，直接用所提供的参数调用母工具。 当您需要使用其原始参数名称和结构来调用父名称时使用此选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function bypasses all argument transformation and validation, calling the parent tool directly with the provided arguments. Use this when you need to call the parent with its original parameter names and structure.</p></details>

<p v-pre>例如，如果母工具有 <code>x</code> 和 <code>y</code> 的参数，那么 <code>forward_raw(x=1, y=2)</code> 会用 <code>x=1</code> 和 <code>y=2</code> 调用母工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, if the parent tool has args <code>x</code> and <code>y</code>, then <code>forward_raw(x=1, y=2)</code> will call the parent tool with <code>x=1</code> and <code>y=2</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>kwargs</code> :直接传递给母工具的参数(使用原名).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: Arguments to pass directly to the parent tool (using original names).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 执行父工具的“工具执行”。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The ToolResult from the parent tool execution.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在变换的工具上下文之外调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called outside a transformed tool context.</p></details>

### `apply_transformations_to_tools`

`python`

<pre v-pre><code>apply_transformations_to_tools(tools: dict[str, Tool], transformations: dict[str, ToolTransformConfig]) -&gt; dict[str, Tool]</code></pre>

<p v-pre>将转换列表应用到工具列表中。 没有变换的工具保持不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply a list of transformations to a list of tools. Tools that do not have any transformations are left unchanged.</p></details>

<p v-pre>注意：工具dict由前缀键键键(如"工具：my_tool")键，但变换则由工具名键键(如"my_tool")键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: tools dict is keyed by prefixed key (e.g., "tool:my_tool"), but transformations are keyed by tool name (e.g., "my_tool").</p></details>

## 类

### `ArgTransform`

<p v-pre>用于转换父工具参数的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for transforming a parent tool's argument.</p></details>

<p v-pre>这个类允许在从已有工具创建新工具时，对单个参数的转换方式进行精细化控制。 您可以重命名参数，更改其描述，添加默认值，或者在传递常数时隐藏它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class allows fine-grained control over how individual arguments are transformed when creating a new tool from an existing one. You can rename arguments, change their descriptions, add default values, or hide them from clients while passing constants.</p></details>

<p v-pre>属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes:</p></details>

<p v-pre>- <code>name</code> :辩证的新名称。 使用无保留原名，或。不更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: New name for the argument. Use None to keep original name, or ... for no change.</p></details>

<p v-pre>- <code>description</code> :对论证的新描述。 无则删除描述，或。无变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: New description for the argument. Use None to remove description, or ... for no change.</p></details>

<p v-pre>- <code>default</code> :参数的新默认值。 使用。.. 用于不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default</code>: New default value for the argument. Use ... for no change.</p></details>

<p v-pre>- <code>default_factory</code> :可调用，返回默认值。 默认无法使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>default_factory</code>: Callable that returns a default value. Cannot be used with default.</p></details>

<p v-pre>- <code>type</code> :论证的新类型。 使用。.. 用于不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>type</code>: New type for the argument. Use ... for no change.</p></details>

<p v-pre>- <code>hide</code> :如果True，向客户隐藏这个参数，但会传递一个恒值给父公司。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>hide</code>: If True, hide this argument from clients but pass a constant value to parent.</p></details>

<p v-pre>- <code>required</code> :如果True，则需要设置参数(删除默认值). 使用。.. 用于不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>required</code>: If True, make argument required (remove default). Use ... for no change.</p></details>

<p v-pre>- <code>examples</code> :论证的例子。 使用。.. 用于不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>examples</code>: Examples for the argument. Use ... for no change.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>将参数“ old_ name” 重命名为“ new_ name ”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rename argument 'old_name' to 'new_name'</p></details>

`python`

<pre v-pre><code>ArgTransform(name="new_name")</code></pre>

<p v-pre>仅更改描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Change description only</p></details>

`python`

<pre v-pre><code>ArgTransform(description="Updated description")</code></pre>

<p v-pre>添加默认值( 使参数具有可选性)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a default value (makes argument optional)</p></details>

`python`

<pre v-pre><code>ArgTransform(default=42)</code></pre>

<p v-pre>添加默认的厂房( 使参数具有可选性)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a default factory (makes argument optional)</p></details>

`python`

<pre v-pre><code>ArgTransform(default_factory=lambda: time.time())</code></pre>

<p v-pre>更改类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Change the type</p></details>

`python`

<pre v-pre><code>ArgTransform(type=str)</code></pre>

<p v-pre>完全从客户端中隐藏参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hide the argument entirely from clients</p></details>

`python`

<pre v-pre><code>ArgTransform(hide=True)</code></pre>

<p v-pre>隐藏参数，但将一个恒值传递给父目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hide argument but pass a constant value to parent</p></details>

`python`

<pre v-pre><code>ArgTransform(hide=True, default="constant_value")</code></pre>

<p v-pre>隐藏参数，但将厂牌生成的值传递给父公司</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hide argument but pass a factory-generated value to parent</p></details>

`python`

<pre v-pre><code>ArgTransform(hide=True, default_factory=lambda: uuid.uuid4().hex)</code></pre>

<p v-pre>设定一个需要的可选参数(删除任何默认值)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Make an optional parameter required (removes any default)</p></details>

`python`

<pre v-pre><code>ArgTransform(required=True)</code></pre>

<p v-pre>组合多个转换</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Combine multiple transformations</p></details>

`python`

<pre v-pre><code>ArgTransform(name="new_name", description="New desc", default=None, type=int)</code></pre>

### `ArgTransformConfig`

<p v-pre>请求单一参数转换的模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A model for requesting a single argument transform.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_arg_transform`

`python`

<pre v-pre><code>to_arg_transform(self) -&gt; ArgTransform</code></pre>

<p v-pre>将参数转换为 FastMCP 参数转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert the argument transform to a FastMCP argument transform.</p></details>

### `TransformedTool`

<p v-pre>从另一个工具转换出来的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool that is transformed from another tool.</p></details>

<p v-pre>这个类代表了通过转换另一个工具而创建的工具。 它支持参数重命名，修改计划，自定义函数注入，结构化输出控制，并为前置( ) 和前置( ) 函数提供上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class represents a tool that has been created by transforming another tool. It supports argument renaming, schema modification, custom function injection, structured output control, and provides context for the forward() and forward_raw() functions.</p></details>

<p v-pre>变换可以是纯粹的基于计划(参数重命名，降等)，也可以包括一个自定义函数，它使用前置()调用带有变换参数的母工具。 输出计划和结构化输出自动继承自母工具，但可以被推翻或禁用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The transformation can be purely schema-based (argument renaming, dropping, etc.) or can include a custom function that uses forward() to call the parent tool with transformed arguments. Output schemas and structured outputs are automatically inherited from the parent tool but can be overridden or disabled.</p></details>

<p v-pre>属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes:</p></details>

<p v-pre>- <code>parent_tool</code> :这个工具被改造的原始工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>parent_tool</code>: The original tool that this tool was transformed from.</p></details>

<p v-pre>- <code>fn</code> :当调用此工具时执行的函数(纯转换的转发函数或自定义用户函数).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: The function to execute when this tool is called (either the forwarding function for pure transformations or a custom user function).</p></details>

<p v-pre>- <code>forwarding_fn</code> :在从自定义函数调用前置函数时处理参数转换和验证的内部函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>forwarding_fn</code>: Internal function that handles argument transformation and validation when forward() is called from custom functions.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, arguments: dict[str, Any]) -&gt; ToolResult</code></pre>

<p v-pre>运行工具，设置为前置( ) 函数的上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the tool with context set for forward() functions.</p></details>

<p v-pre>这种方法在设置允许前置()和前置()在自定义函数内正确工作的上下文时执行工具的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method executes the tool's function while setting up the context that allows forward() and forward_raw() to work correctly within custom functions.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>arguments</code> :要传递到工具的函数的参数词典。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Dictionary of arguments to pass to the tool's function.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 包含内容和可选结构输出的工具Result对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ToolResult object containing content and optional structured output.</p></details>

#### `from_tool`

`python`

<pre v-pre><code>from_tool(cls, tool: Tool | Callable[..., Any], name: str | None = None, version: str | NotSetT | None = NotSet, title: str | NotSetT | None = NotSet, description: str | NotSetT | None = NotSet, tags: set[str] | None = None, transform_fn: Callable[..., Any] | None = None, transform_args: dict[str, ArgTransform] | None = None, annotations: ToolAnnotations | NotSetT | None = NotSet, output_schema: dict[str, Any] | NotSetT | None = NotSet, meta: dict[str, Any] | NotSetT | None = NotSet) -&gt; TransformedTool</code></pre>

<p v-pre>从父工具创建一个已转换的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a transformed tool from a parent tool.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>tool</code> :母工具变形。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool</code>: The parent tool to transform.</p></details>

<p v-pre>- <code>transform_fn</code> :可选定制功能。 能够使用前置()和前置( ) 来调用父工具。 带有 kwargs 的函数接收已变换的参数名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transform_fn</code>: Optional custom function. Can use forward() and forward_raw() to call the parent tool. Functions with kwargs receive transformed argument names.</p></details>

<p v-pre>- <code>name</code> :工具的新名称。 默认为父工具的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: New name for the tool. Defaults to parent tool's name.</p></details>

<p v-pre>- <code>version</code> :工具的新版本。 默认为父工具的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: New version for the tool. Defaults to parent tool's version.</p></details>

<p v-pre>- <code>title</code> :工具的新标题。 默认父工具的标题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: New title for the tool. Defaults to parent tool's title.</p></details>

<p v-pre>- <code>transform_args</code> :父工具参数的可选变换。 只有指定的参数被转换，其他的通过没有改变。 使用Argtransform来重命名，描述，默认，或隐藏操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transform_args</code>: Optional transformations for parent tool arguments. Only specified arguments are transformed, others pass through unchanged. Use ArgTransform for rename, description, default, or hide operations.</p></details>

<p v-pre>- <code>description</code> :新描述。 默认为父方描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: New description. Defaults to parent's description.</p></details>

<p v-pre>- <code>tags</code> :新标签。 默认为父标记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: New tags. Defaults to parent's tags.</p></details>

<p v-pre>- <code>annotations</code> :新注解。 默认为父注释。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>annotations</code>: New annotations. Defaults to parent's annotations.</p></details>

<p v-pre>- <code>output_schema</code> :结构化产出的控制输出计划\:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_schema</code>: Control output schema for structured outputs\:</p></details>

<p v-pre>-无( 默认)\:如果可用，则继承变换_ fn 的继承，然后是父工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- None (default)\: Inherit from transform_fn if available, then parent tool</p></details>

<p v-pre>- dict\:使用自定义输出方案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- dict\: Use custom output schema</p></details>

<p v-pre>- <code>meta</code> :控制元信息\:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Control meta information\:</p></details>

<p v-pre>-不设置( 默认)\:从父工具继承</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- NotSet (default)\: Inherit from parent tool</p></details>

<p v-pre>- dict\:使用自定义元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- dict\: Use custom meta information</p></details>

<p v-pre>-无\:删除元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- None\: Remove meta information</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 带有指定转换的变形工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- TransformedTool with the specified transformations.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

`python`

<pre v-pre><code>Tool.from_tool(parent, transform_args={"old": "new"})  # Others unchanged</code></pre>

`python`

<pre v-pre><code>async def custom(x: int, y: int) -&gt; str:&#10;    result = await forward(x=x, y=y)&#10;    return f"Custom: {result}"&#10;&#10;Tool.from_tool(parent, transform_fn=custom, transform_args={"a": "x", "b": "y"})</code></pre>

`python`

<pre v-pre><code>async def flexible(**kwargs) -&gt; str:&#10;    result = await forward(**kwargs)&#10;    return f"Got: {kwargs}"&#10;&#10;Tool.from_tool(parent, transform_fn=flexible, transform_args={"a": "x"})</code></pre>

`python`

<pre v-pre><code># Custom output schema&#10;Tool.from_tool(parent, output_schema={&#10;    "type": "object",&#10;    "properties": {"status": {"type": "string"}}&#10;})&#10;&#10;# Disable structured outputs&#10;Tool.from_tool(parent, output_schema=None)&#10;&#10;# Return ToolResult for full control&#10;async def custom_output(**kwargs) -&gt; ToolResult:&#10;    result = await forward(**kwargs)&#10;    return ToolResult(&#10;        content=[TextContent(text="Summary")],&#10;        structured_content={"processed": True}&#10;    )</code></pre>

### `ToolTransformConfig`

<p v-pre>提供了一种工具转换的方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides a way to transform a tool.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `apply`

`python`

<pre v-pre><code>apply(self, tool: Tool) -&gt; TransformedTool</code></pre>

<p v-pre>从一个提供的工具和这个变换配置创建变换工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a TransformedTool from a provided tool and this transformation configuration.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
