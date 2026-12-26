---
title: "工具转换"
editLink: false
prev: false
next: false
outline: 2
---

# 工具转换

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/tool-transformation.mdx) · [中文站对照](https://fastmcp.cn/servers/transforms/tool-transformation)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>修改工具计划 - 重命名、 重塑参数和自定义行为</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Modify tool schemas - rename, reshape arguments, and customize behavior</p></details>

**引入版本**　3.0.0

<p v-pre>工具转换允许您修改工具的设置 - 重命名工具，更改描述，调整标记，以及重塑参数设置。 FastMCP 提供了两种机制，在时间和他们接受的选择上有所不同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool transformation lets you modify tool schemas - renaming tools, changing descriptions, adjusting tags, and reshaping argument schemas. FastMCP provides two mechanisms that differ in timing and in the options they accept.</p></details>

<p v-pre>与 <code>ToolTransform</code> 一起进行延缓转换，在工具流经变换链时适用修改。 用于来自挂载服务器，代理工具，或者其他不直接控制源源的提供者的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deferred transformation with <code>ToolTransform</code> applies modifications when tools flow through a transform chain. Use this for tools from mounted servers, proxies, or other providers where you don't control the source directly.</p></details>

<p v-pre>与 <code>Tool.from_tool()</code> 一起立即转换，立即创建了修改后的工具对象。 直接访问工具时使用此工具，并想要在注册前进行转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Immediate transformation with <code>Tool.from_tool()</code> creates a modified tool object right away. Use this when you have direct access to a tool and want to transform it before registration.</p></details>

## ToolTransform

<p v-pre><code>ToolTransform</code> 类是一种在工具流经提供者时进行修改的变换。 提供一个词典映射其变换配置的原始工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>ToolTransform</code> class is a transform that modifies tools as they flow through a provider. Provide a dictionary mapping original tool names to their transformation configuration.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import ToolTransform&#10;from fastmcp.tools.tool_transform import ToolTransformConfig&#10;&#10;mcp = FastMCP("Server")&#10;&#10;@mcp.tool&#10;def verbose_internal_data_fetcher(query: str) -&gt; str:&#10;    """Fetches data from the internal database."""&#10;    return f"Results for: {query}"&#10;&#10;# Rename the tool to something simpler&#10;mcp.add_transform(ToolTransform({&#10;    "verbose_internal_data_fetcher": ToolTransformConfig(&#10;        name="search",&#10;        description="Search the database.",&#10;    )&#10;}))&#10;&#10;# Clients see "search" with the cleaner description</code></pre>

<p v-pre><code>ToolTransform</code> 想要从挂载或代理服务器修改工具而不改变原始源时，是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ToolTransform</code> is useful when you want to modify tools from mounted or proxied servers without changing the original source.</p></details>

<p v-pre>A <code>ToolTransform</code> 工具到达时会对照每个工具检查，因为添加变换时可能还不存在挂载或代理工具。 如果一个配置不能应用到它的工具上(例如，它隐藏一个没有默认的必需的参数，或者将工具没有的参数命名), FastMCP 记录一个错误，并离开一个工具。 所有其他工具都持续工作，客户端称隐藏工具会遇到未知工具错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>ToolTransform</code> is checked against each tool when the tool reaches it, since a mounted or proxied tool may not exist yet when you add the transform. If a configuration can't apply to its tool (for example, it hides a required argument that has no default, or names an argument the tool doesn't have), FastMCP logs an error and leaves that one tool out. Every other tool keeps working, and clients calling the hidden tool get an unknown-tool error.</p></details>

## Tool.from_tool()

<p v-pre>当您拥有工具对象并想要创建一个转换的版本注册时使用 <code>Tool.from_tool()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>Tool.from_tool()</code> when you have the tool object and want to create a transformed version for registration.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.tools import Tool, tool&#10;from fastmcp.tools.tool_transform import ArgTransform&#10;&#10;# Define a tool without registering it&#10;@tool&#10;def search(q: str, limit: int = 10) -&gt; list[str]:&#10;    """Search for items."""&#10;    return [f"Result {i} for {q}" for i in range(limit)]&#10;&#10;# Transform it before registration&#10;better_search = Tool.from_tool(&#10;    search,&#10;    name="find_items",&#10;    description="Find items matching your search query.",&#10;    transform_args={&#10;        "q": ArgTransform(&#10;            name="query",&#10;            description="The search terms to look for.",&#10;        ),&#10;    },&#10;)&#10;&#10;mcp = FastMCP("Server")&#10;mcp.add_tool(better_search)</code></pre>

<p v-pre>独立 <code>@tool</code> 装饰器(来自 <code>fastmcp.tools</code> )将工具元数据附加到一个函数上，而不在任何服务器上注册; <code>Tool.from_tool()</code> 直接接受装饰功能。 这使得创作与注册分离，让您在决定工具去向之前先进行转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The standalone <code>@tool</code> decorator (from <code>fastmcp.tools</code>) attaches tool metadata to a function without registering it to any server; <code>Tool.from_tool()</code> accepts the decorated function directly. This separates creation from registration, letting you transform tools before deciding where they go.</p></details>

## 修改选项

<p v-pre>这两种机制相互重叠，但并不相同。 仅 <code>ToolTransformConfig</code> 设置 <code>version</code> 和 <code>enabled</code> ;仅 <code>Tool.from_tool()</code> 接受说明，输出计划，以及自定义函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The two mechanisms overlap but are not identical. Only <code>ToolTransformConfig</code> sets <code>version</code> and <code>enabled</code>; only <code>Tool.from_tool()</code> accepts annotations, output schemas, and a custom function.</p></details>

<p v-pre>工具级选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool-level options:</p></details>

<table v-pre><tbody><tr><th>选项</th><th>描述</th><th><code>ToolTransformConfig</code></th><th><code>Tool.from_tool()</code></th></tr><tr><td><code>name</code></td><td>工具的新名称</td><td>是</td><td>是</td></tr><tr><td><code>description</code></td><td>新说明</td><td>是</td><td>是</td></tr><tr><td><code>title</code></td><td>人读得的标题</td><td>是</td><td>是</td></tr><tr><td><code>tags</code></td><td>分类标记集</td><td>是</td><td>是</td></tr><tr><td><code>meta</code></td><td>自定义元数据词典</td><td>是</td><td>是</td></tr><tr><td><code>version</code></td><td>工具的新版本</td><td>是</td><td>否</td></tr><tr><td><code>enabled</code></td><td>该工具是否为客户端所可见( 默认 <code>True</code> ) Name</td><td>是</td><td>否</td></tr><tr><td><code>annotations</code></td><td>MCP <code>ToolAnnotations</code></td><td>否</td><td>是</td></tr><tr><td><code>output_schema</code></td><td>结构化成果的产出计划</td><td>否</td><td>是</td></tr><tr><td><code>transform_fn</code></td><td>自定义的功能，将执行包起来( 见下文) Name</td><td>否</td><td>是</td></tr></tbody></table>

<p v-pre>参数转换进入 <code>arguments</code> 打开 <code>ToolTransformConfig</code> (截至 <code>ArgTransformConfig</code> )和在 <code>transform_args</code> 打开 <code>Tool.from_tool()</code> (截至 <code>ArgTransform</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Argument transforms go in <code>arguments</code> on <code>ToolTransformConfig</code> (as <code>ArgTransformConfig</code>) and in <code>transform_args</code> on <code>Tool.from_tool()</code> (as <code>ArgTransform</code>).</p></details>

<p v-pre>参数级别选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Argument-level options:</p></details>

<table v-pre><tbody><tr><th>选项</th><th>描述</th><th><code>ArgTransformConfig</code></th><th><code>ArgTransform</code></th></tr><tr><td><code>name</code></td><td>重命名参数</td><td>是</td><td>是</td></tr><tr><td><code>description</code></td><td>参数的新描述</td><td>是</td><td>是</td></tr><tr><td><code>default</code></td><td>新的默认值 ( <code>ArgTransformConfig</code> 只接受字符串，数字，布尔，和 <code>None</code> )</td><td>是</td><td>是</td></tr><tr><td><code>hide</code></td><td>从客户端可见的模式中删除</td><td>是</td><td>是</td></tr><tr><td><code>required</code></td><td>需要选择性参数( 仅接受 <code>True</code> )</td><td>是</td><td>是</td></tr><tr><td><code>examples</code></td><td>参数的示例值</td><td>是</td><td>是</td></tr><tr><td><code>default_factory</code></td><td>生成默认的调用( 需要 <code>hide=True</code> )</td><td>否</td><td>是</td></tr><tr><td><code>type</code></td><td>更改参数的类型</td><td>否</td><td>是</td></tr></tbody></table>

## 隐藏参数

<p v-pre>隐藏参数以简化接口或注入客户端不应控制的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hide arguments to simplify the interface or inject values the client shouldn't control.</p></details>

`python`

<pre v-pre><code>from fastmcp.tools.tool_transform import ArgTransform&#10;&#10;# Hide with a constant value&#10;transform_args = {&#10;    "api_key": ArgTransform(hide=True, default="secret-key"),&#10;}&#10;&#10;# Hide with a dynamic value&#10;import uuid&#10;transform_args = {&#10;    "request_id": ArgTransform(hide=True, default_factory=lambda: str(uuid.uuid4())),&#10;}</code></pre>

<p v-pre>隐藏的参数从工具的模式中消失。 客户端从未看到它们，但基础函数得到配置值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hidden arguments disappear from the tool's schema. The client never sees them, but the underlying function receives the configured value.</p></details>

**警告**

<p v-pre><code>default_factory</code> 要求 <code>hide=True</code> . 可见的参数需要能够被表示为 JSON Schema 的静态默认。 隐藏的参数也不可能是 <code>required</code> , <code>required=True</code> 不能与默认合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>default_factory</code> requires <code>hide=True</code>. Visible arguments need static defaults that can be represented in JSON Schema. A hidden argument also cannot be <code>required</code>, and <code>required=True</code> cannot be combined with a default.</p></details>

## 重命名参数

<p v-pre>重命名参数，使其更直观地用于 LLMs 或匹配您的 API 常规。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rename arguments to make them more intuitive for LLMs or match your API conventions.</p></details>

`python`

<pre v-pre><code>from fastmcp.tools import Tool, tool&#10;from fastmcp.tools.tool_transform import ArgTransform&#10;&#10;@tool&#10;def search(q: str, n: int = 10) -&gt; list[str]:&#10;    """Search for items."""&#10;    return []&#10;&#10;better_search = Tool.from_tool(&#10;    search,&#10;    transform_args={&#10;        "q": ArgTransform(name="query", description="Search terms"),&#10;        "n": ArgTransform(name="max_results", description="Maximum results to return"),&#10;    },&#10;)</code></pre>

## 自定义变形函数

<p v-pre>对于高级情景，提供一种 <code>transform_fn</code> ，拦截工具执行。 该功能可以在仍然通过 <code>forward()</code> 调用原始工具的同时验证输入，修改输出，或添加自定义逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced scenarios, provide a <code>transform_fn</code> that intercepts tool execution. The function can validate inputs, modify outputs, or add custom logic while still calling the original tool via <code>forward()</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.tools import Tool, tool&#10;from fastmcp.tools.tool_transform import forward, ArgTransform&#10;&#10;@tool&#10;def divide(a: float, b: float) -&gt; float:&#10;    """Divide a by b."""&#10;    return a / b&#10;&#10;async def safe_divide(numerator: float, denominator: float) -&gt; float:&#10;    if denominator == 0:&#10;        raise ValueError("Cannot divide by zero")&#10;    return await forward(numerator=numerator, denominator=denominator)&#10;&#10;safe_division = Tool.from_tool(&#10;    divide,&#10;    name="safe_divide",&#10;    transform_fn=safe_divide,&#10;    transform_args={&#10;        "a": ArgTransform(name="numerator"),&#10;        "b": ArgTransform(name="denominator"),&#10;    },&#10;)&#10;&#10;mcp = FastMCP("Server")&#10;mcp.add_tool(safe_division)</code></pre>

<p v-pre><code>forward()</code> 函数自动处理参数映射。 用变换的参数名称称呼它，它将它们映射回原函数的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>forward()</code> function handles argument mapping automatically. Call it with the transformed argument names, and it maps them back to the original function's parameters.</p></details>

<p v-pre>对于不进行映射直接访问原始函数，使用 <code>forward_raw()</code> 与原始参数名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For direct access to the original function without mapping, use <code>forward_raw()</code> with the original parameter names.</p></details>

## 上下文辅助工具厂

<p v-pre>您可以写出作为“ 要素” 的函数，生成不同背景的工具的专门版本。 例如，通过隐藏 <code>user_id</code> 参数并自动提供，为当前用户创建一个 <code>get_my_data</code> 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can write functions that act as "factories," generating specialized versions of a tool for different contexts. For example, create a <code>get_my_data</code> tool for the current user by hiding the <code>user_id</code> parameter and providing it automatically.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.tools import Tool, tool&#10;from fastmcp.tools.tool_transform import ArgTransform&#10;&#10;# A generic tool that requires a user_id&#10;@tool&#10;def get_user_data(user_id: str, query: str) -&gt; str:&#10;    """Fetch data for a specific user."""&#10;    return f"Data for user {user_id}: {query}"&#10;&#10;&#10;def create_user_tool(user_id: str) -&gt; Tool:&#10;    """Factory that creates a user-specific version of get_user_data."""&#10;    return Tool.from_tool(&#10;        get_user_data,&#10;        name="get_my_data",&#10;        description="Fetch your data. No need to specify a user ID.",&#10;        transform_args={&#10;            "user_id": ArgTransform(hide=True, default=user_id),&#10;        },&#10;    )&#10;&#10;&#10;# Create a server with a tool customized for the current user&#10;mcp = FastMCP("User Server")&#10;current_user_id = "user-123"  # e.g., from auth context&#10;mcp.add_tool(create_user_tool(current_user_id))&#10;&#10;# Clients see "get_my_data(query: str)" — user_id is injected automatically</code></pre>

<p v-pre>这种模式对于多租户服务器有用，因为每个连接都得到预先配置了自身身份的工具，或者用于用环境特异性默认来包装通用工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern is useful for multi-tenant servers where each connection gets tools pre-configured with their identity, or for wrapping generic tools with environment-specific defaults.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
