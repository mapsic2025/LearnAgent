import{_ as o,o as t,c as r,a2 as s}from"./chunks/framework.B3-UceDD.js";const f=JSON.parse('{"title":"转换机制概览","description":"","frontmatter":{"title":"转换机制概览","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/transforms/transforms.md","filePath":"mcp/fastmcp/servers/transforms/transforms.md"}'),a={name:"mcp/fastmcp/servers/transforms/transforms.md"};function n(m,e,p,d,c,i){return t(),r("div",null,[...e[0]||(e[0]=[s(`<h1 id="转换机制概览" tabindex="-1">转换机制概览 <a class="header-anchor" href="#转换机制概览" aria-label="Permalink to &quot;转换机制概览&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/transforms/transforms.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/transforms/transforms" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>修改您服务器中流过的组件</p><details class="mcp-en"><summary>英文对照</summary><p>Modify components as they flow through your server</p></details><p><strong>引入版本</strong>　3.0.0</p><p>变换在从提供者流向客户端时修改组件。 当客户端问&quot;你有什么工具?&quot;时，请求会通过链条中的每个变换。 每个变换在传递之前可以修改组件。</p><details class="mcp-en"><summary>英文对照</summary><p>Transforms modify components as they flow from providers to clients. When a client asks &quot;what tools do you have?&quot;, the request passes through each transform in the chain. Each transform can modify the components before passing them along.</p></details><h2 id="心理模式" tabindex="-1">心理模式 <a class="header-anchor" href="#心理模式" aria-label="Permalink to &quot;心理模式&quot;">​</a></h2><p>想象一下在管道中变形为过滤器。 部件通过转换从提供者那里流向客户：</p><details class="mcp-en"><summary>英文对照</summary><p>Think of transforms as filters in a pipeline. Components flow from providers through transforms to reach clients:</p></details><p><code>text</code></p><pre><code>Provider → [Transform A] → [Transform B] → Client</code></pre><p>列出组件时，变换接收序列和返回变换序列——一种纯函数模式。 在按名称获取特定组件时，变换使用带有 <code>call_next</code> 的中间软件模式，反向工作：将客户端请求的名称映射回原版，然后转换结果。</p><details class="mcp-en"><summary>英文对照</summary><p>When listing components, transforms receive sequences and return transformed sequences—a pure function pattern. When getting a specific component by name, transforms use a middleware pattern with <code>call_next</code>, working in reverse: mapping the client&#39;s requested name back to the original, then transforming the result.</p></details><h2 id="内置变形器" tabindex="-1">内置变形器 <a class="header-anchor" href="#内置变形器" aria-label="Permalink to &quot;内置变形器&quot;">​</a></h2><p>FastMCP 提供了几种常见的变换：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP provides several transforms for common use cases:</p></details><p>- 命名空间 -前缀组件名称，用于在编译服务器时防止冲突</p><details class="mcp-en"><summary>英文对照</summary><p>- Namespace - Prefix component names to prevent conflicts when composing servers</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/namespace.html">命名空间转换</a></p><p>- 工具转换 - 重命名工具，修改描述，重塑参数</p><details class="mcp-en"><summary>英文对照</summary><p>- Tool Transformation - Rename tools, modify descriptions, reshape arguments</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/tool-transformation.html">工具转换</a></p><p>- 可见度 - 控制运行时可见的组件</p><details class="mcp-en"><summary>英文对照</summary><p>- Visibility - Control which components are visible at runtime</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/visibility.html">组件可见性</a></p><p>- 工具搜索 -用点播搜索取代大型工具目录</p><details class="mcp-en"><summary>英文对照</summary><p>- Tool Search - Replace large tool catalogs with on-demand search</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/tool-search.html">工具搜索</a></p><p>- 资源作为工具 - 向只使用工具的客户端展示资源</p><details class="mcp-en"><summary>英文对照</summary><p>- Resources as Tools - Expose resources to tool-only clients</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/resources-as-tools.html">将资源转为工具</a></p><p>-作为工具的提示 - 向仅使用工具的客户端展示提示</p><details class="mcp-en"><summary>英文对照</summary><p>- Prompts as Tools - Expose prompts to tool-only clients</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/prompts-as-tools.html">将提示模板转为工具</a></p><p>- 代码模式(实验) -用可编程 <code>search</code> + <code>execute</code> 替换许多工具</p><details class="mcp-en"><summary>英文对照</summary><p>- Code Mode (Experimental) - Replace many tools with programmable <code>search</code> + <code>execute</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/code-mode.html">代码模式</a></p><h2 id="服务器对提供方变换" tabindex="-1">服务器对提供方变换 <a class="header-anchor" href="#服务器对提供方变换" aria-label="Permalink to &quot;服务器对提供方变换&quot;">​</a></h2><p>变形可以分为两个级别，每个级别服务于不同的目的。</p><details class="mcp-en"><summary>英文对照</summary><p>Transforms can be added at two levels, each serving different purposes.</p></details><h3 id="提供者级变换" tabindex="-1">提供者级变换 <a class="header-anchor" href="#提供者级变换" aria-label="Permalink to &quot;提供者级变换&quot;">​</a></h3><p>供应商的转换适用于特定供应商的组件。 它们先运行，在到达服务器级别之前修改组件。</p><details class="mcp-en"><summary>英文对照</summary><p>Provider transforms apply to components from a specific provider. They run first, modifying components before they reach the server level.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import FastMCPProvider
from fastmcp.server.transforms import Namespace, ToolTransform
from fastmcp.tools.tool_transform import ToolTransformConfig

sub_server = FastMCP(&quot;Sub&quot;)

@sub_server.tool
def process(data: str) -&gt; str:
    return f&quot;Processed: {data}&quot;

# Create provider and add transforms
provider = FastMCPProvider(sub_server)
provider.add_transform(Namespace(&quot;api&quot;))
provider.add_transform(ToolTransform({
    &quot;api_process&quot;: ToolTransformConfig(description=&quot;Process data through the API&quot;),
}))

main = FastMCP(&quot;Main&quot;, providers=[provider])
# Tool is now: api_process with updated description</code></pre><p><code>mount()</code> 返回 <code>None</code> ，所以它没有给您提供商添加变换到。 当挂载服务器需要自己的变换时，请构建 <code>FastMCPProvider</code> 自己登记，并注册到 <code>add_provider()</code> ，则需要相同的 <code>namespace</code> 参数为 <code>mount()</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>mount()</code> returns <code>None</code>, so it gives you no provider to add transforms to. When a mounted server needs its own transforms, build the <code>FastMCPProvider</code> yourself and register it with <code>add_provider()</code>, which takes the same <code>namespace</code> argument as <code>mount()</code>.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import FastMCPProvider
from fastmcp.server.transforms import ToolTransform
from fastmcp.tools.tool_transform import ToolTransformConfig

sub_server = FastMCP(&quot;Sub&quot;)

@sub_server.tool
def process(data: str) -&gt; str:
    return f&quot;Processed: {data}&quot;

provider = FastMCPProvider(sub_server)
provider.add_transform(ToolTransform({
    &quot;process&quot;: ToolTransformConfig(description=&quot;Process data through the API&quot;),
}))

main = FastMCP(&quot;Main&quot;)
main.add_provider(provider, namespace=&quot;api&quot;)
# Tool is now: api_process with updated description</code></pre><h3 id="服务器级别变换" tabindex="-1">服务器级别变换 <a class="header-anchor" href="#服务器级别变换" aria-label="Permalink to &quot;服务器级别变换&quot;">​</a></h3><p>服务器变换适用于所有提供者的所有组件。 它们会跟踪提供者的变换，看到已经变换过的名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Server transforms apply to all components from all providers. They run after provider transforms, seeing the already-transformed names.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.transforms import Namespace

mcp = FastMCP(&quot;Server&quot;, transforms=[Namespace(&quot;v1&quot;)])

@mcp.tool
def greet(name: str) -&gt; str:
    return f&quot;Hello, {name}!&quot;

# All tools become v1_toolname</code></pre><p>服务器级变换对于API版本或在整个服务器中应用一致的命名是有用的。</p><details class="mcp-en"><summary>英文对照</summary><p>Server-level transforms are useful for API versioning or applying consistent naming across your entire server.</p></details><h3 id="变换顺序" tabindex="-1">变换顺序 <a class="header-anchor" href="#变换顺序" aria-label="Permalink to &quot;变换顺序&quot;">​</a></h3><p>变形堆栈按加序排列。 最早添加的变换是最内侧的(对提供方最接近)，之后的变换会将其包起来。</p><details class="mcp-en"><summary>英文对照</summary><p>Transforms stack in the order they&#39;re added. The first transform added is innermost (closest to the provider), and subsequent transforms wrap it.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import FastMCPProvider
from fastmcp.server.transforms import Namespace, ToolTransform
from fastmcp.tools.tool_transform import ToolTransformConfig

server = FastMCP(&quot;Sub&quot;)

@server.tool
def verbose_name() -&gt; str:
    return &quot;done&quot;

provider = FastMCPProvider(server)
provider.add_transform(Namespace(&quot;api&quot;))           # Applied first
provider.add_transform(ToolTransform({             # Sees namespaced names
    &quot;api_verbose_name&quot;: ToolTransformConfig(name=&quot;short&quot;),
}))

# Flow: &quot;verbose_name&quot; -&gt; &quot;api_verbose_name&quot; -&gt; &quot;short&quot;</code></pre><p>当客户端请求&quot;短&quot;时，变换会将映射：工具变形图&quot;短&quot;改为&quot;api_verbose_name&quot;，然后Namespace会将前缀条条列，以在提供者中找到&quot;动词_name&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>When a client requests &quot;short&quot;, the transforms reverse the mapping: ToolTransform maps &quot;short&quot; to &quot;api_verbose_name&quot;, then Namespace strips the prefix to find &quot;verbose_name&quot; in the provider.</p></details><h2 id="自定义变形" tabindex="-1">自定义变形 <a class="header-anchor" href="#自定义变形" aria-label="Permalink to &quot;自定义变形&quot;">​</a></h2><p>通过子分类 <code>Transform</code> 和压倒你需要的方法来创建自定义转换。</p><details class="mcp-en"><summary>英文对照</summary><p>Create custom transforms by subclassing <code>Transform</code> and overriding the methods you need.</p></details><p><code>python</code></p><pre><code>from collections.abc import Sequence
from fastmcp.server.transforms import GetToolNext, Transform, VersionSpec
from fastmcp.tools import Tool

class TagFilter(Transform):
    &quot;&quot;&quot;Filter tools to only those with specific tags.&quot;&quot;&quot;

    def __init__(self, required_tags: set[str]):
        self.required_tags = required_tags

    async def list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]:
        return [t for t in tools if t.tags &amp; self.required_tags]

    async def get_tool(
        self, name: str, call_next: GetToolNext, *, version: VersionSpec | None = None
    ) -&gt; Tool | None:
        tool = await call_next(name, version=version)
        if tool and tool.tags &amp; self.required_tags:
            return tool
        return None</code></pre><p><code>Transform</code> 基类提供默认执行，通过不变。 仅覆盖与您的变形相关的方法。 Get方法只接收关键词 <code>version</code> 参数;接受并传递给 <code>call_next</code> ，或者通过您的变换加高来查看 <code>TypeError</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Transform</code> base class provides default implementations that pass through unchanged. Override only the methods relevant to your transform. Get methods receive a keyword-only <code>version</code> argument; accept it and pass it to <code>call_next</code>, or lookups through your transform raise <code>TypeError</code>.</p></details><p>每种组件类型都有两种不同模式的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Each component type has two methods with different patterns:</p></details><table><tbody><tr><th>方法</th><th>模式</th><th>用途</th></tr><tr><td><code>list_tools(tools)</code></td><td>纯函数</td><td>转换工具的顺序</td></tr><tr><td><code>get_tool(name, call_next, *, version=None)</code></td><td>中间件</td><td>变形搜索名称</td></tr><tr><td><code>list_resources(resources)</code></td><td>纯函数</td><td>改变资源序列</td></tr><tr><td><code>get_resource(uri, call_next, *, version=None)</code></td><td>中间件</td><td>由 URI 转换搜索</td></tr><tr><td><code>list_resource_templates(templates)</code></td><td>纯函数</td><td>转换模板的顺序</td></tr><tr><td><code>get_resource_template(uri, call_next, *, version=None)</code></td><td>中间件</td><td>URI 的变形模板搜索</td></tr><tr><td><code>list_prompts(prompts)</code></td><td>纯函数</td><td>转换提示的顺序</td></tr><tr><td><code>get_prompt(name, call_next, *, version=None)</code></td><td>中间件</td><td>变形搜索名称</td></tr></tbody></table><p>列表方法直接接收序列，并返回变换序列。 获得方法 <code>call_next</code> 用于路由灵活性——当客户端请求&quot;新名&quot;时，您在拨打 <code>call_next()</code> 前将它转换回&quot;原名&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>List methods receive sequences directly and return transformed sequences. Get methods use <code>call_next</code> for routing flexibility—when a client requests &quot;new_name&quot;, your transform maps it back to &quot;original_name&quot; before calling <code>call_next()</code>.</p></details><p><code>python</code></p><pre><code>from collections.abc import Sequence
from fastmcp.server.transforms import GetToolNext, Transform, VersionSpec
from fastmcp.tools import Tool

class PrefixTransform(Transform):
    def __init__(self, prefix: str):
        self.prefix = prefix

    async def list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]:
        return [t.model_copy(update={&quot;name&quot;: f&quot;{self.prefix}_{t.name}&quot;}) for t in tools]

    async def get_tool(
        self, name: str, call_next: GetToolNext, *, version: VersionSpec | None = None
    ) -&gt; Tool | None:
        # Reverse the prefix to find the original
        if not name.startswith(f&quot;{self.prefix}_&quot;):
            return None
        original = name[len(self.prefix) + 1:]
        tool = await call_next(original, version=version)
        if tool:
            return tool.model_copy(update={&quot;name&quot;: name})
        return None</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,81)])])}const u=o(a,[["render",n]]);export{f as __pageData,u as default};
