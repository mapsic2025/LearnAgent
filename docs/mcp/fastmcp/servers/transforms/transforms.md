---
title: "转换机制概览"
editLink: false
prev: false
next: false
outline: 2
---

# 转换机制概览

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/transforms.mdx) · [中文站对照](https://fastmcp.cn/servers/transforms/transforms)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>修改您服务器中流过的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Modify components as they flow through your server</p></details>

**引入版本**　3.0.0

<p v-pre>变换在从提供者流向客户端时修改组件。 当客户端问"你有什么工具?"时，请求会通过链条中的每个变换。 每个变换在传递之前可以修改组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms modify components as they flow from providers to clients. When a client asks "what tools do you have?", the request passes through each transform in the chain. Each transform can modify the components before passing them along.</p></details>

## 心理模式

<p v-pre>想象一下在管道中变形为过滤器。 部件通过转换从提供者那里流向客户：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Think of transforms as filters in a pipeline. Components flow from providers through transforms to reach clients:</p></details>

`text`

<pre v-pre><code>Provider → [Transform A] → [Transform B] → Client</code></pre>

<p v-pre>列出组件时，变换接收序列和返回变换序列——一种纯函数模式。 在按名称获取特定组件时，变换使用带有 <code>call_next</code> 的中间软件模式，反向工作：将客户端请求的名称映射回原版，然后转换结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When listing components, transforms receive sequences and return transformed sequences—a pure function pattern. When getting a specific component by name, transforms use a middleware pattern with <code>call_next</code>, working in reverse: mapping the client's requested name back to the original, then transforming the result.</p></details>

## 内置变形器

<p v-pre>FastMCP 提供了几种常见的变换：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides several transforms for common use cases:</p></details>

<p v-pre>- 命名空间 -前缀组件名称，用于在编译服务器时防止冲突</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Namespace - Prefix component names to prevent conflicts when composing servers</p></details>

[命名空间转换](/mcp/fastmcp/servers/transforms/namespace)

<p v-pre>- 工具转换 - 重命名工具，修改描述，重塑参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool Transformation - Rename tools, modify descriptions, reshape arguments</p></details>

[工具转换](/mcp/fastmcp/servers/transforms/tool-transformation)

<p v-pre>- 可见度 - 控制运行时可见的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Visibility - Control which components are visible at runtime</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>- 工具搜索 -用点播搜索取代大型工具目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool Search - Replace large tool catalogs with on-demand search</p></details>

[工具搜索](/mcp/fastmcp/servers/transforms/tool-search)

<p v-pre>- 资源作为工具 - 向只使用工具的客户端展示资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resources as Tools - Expose resources to tool-only clients</p></details>

[将资源转为工具](/mcp/fastmcp/servers/transforms/resources-as-tools)

<p v-pre>-作为工具的提示 - 向仅使用工具的客户端展示提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompts as Tools - Expose prompts to tool-only clients</p></details>

[将提示模板转为工具](/mcp/fastmcp/servers/transforms/prompts-as-tools)

<p v-pre>- 代码模式(实验) -用可编程 <code>search</code> + <code>execute</code> 替换许多工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Code Mode (Experimental) - Replace many tools with programmable <code>search</code> + <code>execute</code></p></details>

[代码模式](/mcp/fastmcp/servers/transforms/code-mode)

## 服务器对提供方变换

<p v-pre>变形可以分为两个级别，每个级别服务于不同的目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms can be added at two levels, each serving different purposes.</p></details>

### 提供者级变换

<p v-pre>供应商的转换适用于特定供应商的组件。 它们先运行，在到达服务器级别之前修改组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider transforms apply to components from a specific provider. They run first, modifying components before they reach the server level.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import FastMCPProvider&#10;from fastmcp.server.transforms import Namespace, ToolTransform&#10;from fastmcp.tools.tool_transform import ToolTransformConfig&#10;&#10;sub_server = FastMCP("Sub")&#10;&#10;@sub_server.tool&#10;def process(data: str) -&gt; str:&#10;    return f"Processed: {data}"&#10;&#10;# Create provider and add transforms&#10;provider = FastMCPProvider(sub_server)&#10;provider.add_transform(Namespace("api"))&#10;provider.add_transform(ToolTransform({&#10;    "api_process": ToolTransformConfig(description="Process data through the API"),&#10;}))&#10;&#10;main = FastMCP("Main", providers=[provider])&#10;# Tool is now: api_process with updated description</code></pre>

<p v-pre><code>mount()</code> 返回 <code>None</code> ，所以它没有给您提供商添加变换到。 当挂载服务器需要自己的变换时，请构建 <code>FastMCPProvider</code> 自己登记，并注册到 <code>add_provider()</code> ，则需要相同的 <code>namespace</code> 参数为 <code>mount()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>mount()</code> returns <code>None</code>, so it gives you no provider to add transforms to. When a mounted server needs its own transforms, build the <code>FastMCPProvider</code> yourself and register it with <code>add_provider()</code>, which takes the same <code>namespace</code> argument as <code>mount()</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import FastMCPProvider&#10;from fastmcp.server.transforms import ToolTransform&#10;from fastmcp.tools.tool_transform import ToolTransformConfig&#10;&#10;sub_server = FastMCP("Sub")&#10;&#10;@sub_server.tool&#10;def process(data: str) -&gt; str:&#10;    return f"Processed: {data}"&#10;&#10;provider = FastMCPProvider(sub_server)&#10;provider.add_transform(ToolTransform({&#10;    "process": ToolTransformConfig(description="Process data through the API"),&#10;}))&#10;&#10;main = FastMCP("Main")&#10;main.add_provider(provider, namespace="api")&#10;# Tool is now: api_process with updated description</code></pre>

### 服务器级别变换

<p v-pre>服务器变换适用于所有提供者的所有组件。 它们会跟踪提供者的变换，看到已经变换过的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server transforms apply to all components from all providers. They run after provider transforms, seeing the already-transformed names.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import Namespace&#10;&#10;mcp = FastMCP("Server", transforms=[Namespace("v1")])&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;# All tools become v1_toolname</code></pre>

<p v-pre>服务器级变换对于API版本或在整个服务器中应用一致的命名是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-level transforms are useful for API versioning or applying consistent naming across your entire server.</p></details>

### 变换顺序

<p v-pre>变形堆栈按加序排列。 最早添加的变换是最内侧的(对提供方最接近)，之后的变换会将其包起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms stack in the order they're added. The first transform added is innermost (closest to the provider), and subsequent transforms wrap it.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import FastMCPProvider&#10;from fastmcp.server.transforms import Namespace, ToolTransform&#10;from fastmcp.tools.tool_transform import ToolTransformConfig&#10;&#10;server = FastMCP("Sub")&#10;&#10;@server.tool&#10;def verbose_name() -&gt; str:&#10;    return "done"&#10;&#10;provider = FastMCPProvider(server)&#10;provider.add_transform(Namespace("api"))           # Applied first&#10;provider.add_transform(ToolTransform({             # Sees namespaced names&#10;    "api_verbose_name": ToolTransformConfig(name="short"),&#10;}))&#10;&#10;# Flow: "verbose_name" -&gt; "api_verbose_name" -&gt; "short"</code></pre>

<p v-pre>当客户端请求"短"时，变换会将映射：工具变形图"短"改为"api_verbose_name"，然后Namespace会将前缀条条列，以在提供者中找到"动词_name".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client requests "short", the transforms reverse the mapping: ToolTransform maps "short" to "api_verbose_name", then Namespace strips the prefix to find "verbose_name" in the provider.</p></details>

## 自定义变形

<p v-pre>通过子分类 <code>Transform</code> 和压倒你需要的方法来创建自定义转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create custom transforms by subclassing <code>Transform</code> and overriding the methods you need.</p></details>

`python`

<pre v-pre><code>from collections.abc import Sequence&#10;from fastmcp.server.transforms import GetToolNext, Transform, VersionSpec&#10;from fastmcp.tools import Tool&#10;&#10;class TagFilter(Transform):&#10;    """Filter tools to only those with specific tags."""&#10;&#10;    def __init__(self, required_tags: set[str]):&#10;        self.required_tags = required_tags&#10;&#10;    async def list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]:&#10;        return [t for t in tools if t.tags &amp; self.required_tags]&#10;&#10;    async def get_tool(&#10;        self, name: str, call_next: GetToolNext, *, version: VersionSpec | None = None&#10;    ) -&gt; Tool | None:&#10;        tool = await call_next(name, version=version)&#10;        if tool and tool.tags &amp; self.required_tags:&#10;            return tool&#10;        return None</code></pre>

<p v-pre><code>Transform</code> 基类提供默认执行，通过不变。 仅覆盖与您的变形相关的方法。 Get方法只接收关键词 <code>version</code> 参数;接受并传递给 <code>call_next</code> ，或者通过您的变换加高来查看 <code>TypeError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Transform</code> base class provides default implementations that pass through unchanged. Override only the methods relevant to your transform. Get methods receive a keyword-only <code>version</code> argument; accept it and pass it to <code>call_next</code>, or lookups through your transform raise <code>TypeError</code>.</p></details>

<p v-pre>每种组件类型都有两种不同模式的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each component type has two methods with different patterns:</p></details>

<table v-pre><tbody><tr><th>方法</th><th>模式</th><th>用途</th></tr><tr><td><code>list_tools(tools)</code></td><td>纯函数</td><td>转换工具的顺序</td></tr><tr><td><code>get_tool(name, call_next, *, version=None)</code></td><td>中间件</td><td>变形搜索名称</td></tr><tr><td><code>list_resources(resources)</code></td><td>纯函数</td><td>改变资源序列</td></tr><tr><td><code>get_resource(uri, call_next, *, version=None)</code></td><td>中间件</td><td>由 URI 转换搜索</td></tr><tr><td><code>list_resource_templates(templates)</code></td><td>纯函数</td><td>转换模板的顺序</td></tr><tr><td><code>get_resource_template(uri, call_next, *, version=None)</code></td><td>中间件</td><td>URI 的变形模板搜索</td></tr><tr><td><code>list_prompts(prompts)</code></td><td>纯函数</td><td>转换提示的顺序</td></tr><tr><td><code>get_prompt(name, call_next, *, version=None)</code></td><td>中间件</td><td>变形搜索名称</td></tr></tbody></table>

<p v-pre>列表方法直接接收序列，并返回变换序列。 获得方法 <code>call_next</code> 用于路由灵活性——当客户端请求"新名"时，您在拨打 <code>call_next()</code> 前将它转换回"原名".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List methods receive sequences directly and return transformed sequences. Get methods use <code>call_next</code> for routing flexibility—when a client requests "new_name", your transform maps it back to "original_name" before calling <code>call_next()</code>.</p></details>

`python`

<pre v-pre><code>from collections.abc import Sequence&#10;from fastmcp.server.transforms import GetToolNext, Transform, VersionSpec&#10;from fastmcp.tools import Tool&#10;&#10;class PrefixTransform(Transform):&#10;    def __init__(self, prefix: str):&#10;        self.prefix = prefix&#10;&#10;    async def list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]:&#10;        return [t.model_copy(update={"name": f"{self.prefix}_{t.name}"}) for t in tools]&#10;&#10;    async def get_tool(&#10;        self, name: str, call_next: GetToolNext, *, version: VersionSpec | None = None&#10;    ) -&gt; Tool | None:&#10;        # Reverse the prefix to find the original&#10;        if not name.startswith(f"{self.prefix}_"):&#10;            return None&#10;        original = name[len(self.prefix) + 1:]&#10;        tool = await call_next(original, version=version)&#10;        if tool:&#10;            return tool.model_copy(update={"name": name})&#10;        return None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
