import{_ as t,o,c as r,a2 as s}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"从底层 SDK v1 迁移","description":"","frontmatter":{"title":"从底层 SDK v1 迁移","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v1.md","filePath":"mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v1.md"}'),a={name:"mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v1.md"};function n(c,e,d,u,p,i){return o(),r("div",null,[...e[0]||(e[0]=[s(`<h1 id="从底层-sdk-v1-迁移" tabindex="-1">从底层 SDK v1 迁移 <a class="header-anchor" href="#从底层-sdk-v1-迁移" aria-label="Permalink to &quot;从底层 SDK v1 迁移&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-low-level-sdk-v1.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/getting-started/upgrading/from-low-level-sdk-v1" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将您的 MCP 服务器从低级的 Python SDK 服务器类的v1升级为 FastMCP</p><details class="mcp-en"><summary>英文对照</summary><p>Upgrade your MCP server from v1 of the low-level Python SDK&#39;s Server class to FastMCP</p></details><p>如果你在 <code>mcp</code> 包的 <code>Server</code> 类上直接建造 MCP 服务器——写 <code>list_tools()</code> 和 <code>call_tool()</code> 处理器，手动工艺 JSON Schema dicts，并给传输锅炉板铺线——这个指南是给你的。 FastMCP 将所有机器替换为声明式的 Pythonic API，其中你的功能*是协议表面。</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;ve been building MCP servers directly on the <code>mcp</code> package&#39;s <code>Server</code> class — writing <code>list_tools()</code> and <code>call_tool()</code> handlers, hand-crafting JSON Schema dicts, and wiring up transport boilerplate — this guide is for you. FastMCP replaces all of that machinery with a declarative, Pythonic API where your functions *are* the protocol surface.</p></details><p>核心想法：与其告诉SDK你的工具是什么样子，然后单独执行，不如写普通的 Python 函数，让 FastMCP 从你的代码中得出协议层。 类型提示变为 JSON Schema . Docstrings 成为描述。 返回值自动序列化。 你为了满足协议而写的管道消失了</p><details class="mcp-en"><summary>英文对照</summary><p>The core idea: instead of telling the SDK what your tools look like and then separately implementing them, you write ordinary Python functions and let FastMCP derive the protocol layer from your code. Type hints become JSON Schema. Docstrings become descriptions. Return values are serialized automatically. The plumbing you wrote to satisfy the protocol just disappears.</p></details><h2 id="sdk-v2-过渡" tabindex="-1">SDK v2 过渡 <a class="header-anchor" href="#sdk-v2-过渡" aria-label="Permalink to &quot;SDK v2 过渡&quot;">​</a></h2><p>MCP SDK v2是协议层的大幅度，蓄意的现代化。 协议类型被移动到一个独立的包 <code>mcp_types</code> ，电线场从骆驼Case转移到蛇_case，低层 <code>Server</code> 被重建，因此处理器被传递给构造器作为 <code>on_*</code> 调用器取 <code>(ctx, params)</code> 而不是在装饰器注册。 V1服务器会遇到，将环境决定的瞬间 <code>mcp</code> 更改为v2:</p><details class="mcp-en"><summary>英文对照</summary><p>MCP SDK v2 is a substantial, deliberate modernization of the protocol layer. Protocol types moved into a standalone <code>mcp_types</code> package, wire fields moved from camelCase to snake_case, and the low-level <code>Server</code> was rebuilt so handlers are passed to the constructor as <code>on_*</code> callables taking <code>(ctx, params)</code> rather than registered with decorators. A v1 server meets that change the moment its environment resolves <code>mcp</code> to v2:</p></details><pre><code>AttributeError: &#39;Server&#39; object has no attribute &#39;list_tools&#39;</code></pre><p>通常没人选择那个时刻。 无人标 <code>mcp</code> 依赖，新锁文件，或重建的容器可以取出新的主要版本。 代码没有问题，SDK也没有问题——主要版本正是这样的变化应该属于的地方。 你的建筑比你计划的时间要早</p><details class="mcp-en"><summary>英文对照</summary><p>Often nobody chose that moment. An unpinned <code>mcp</code> dependency, a fresh lockfile, or a rebuilt container picks up the new major version. Nothing is wrong with your code, and nothing is wrong with the SDK — major versions are exactly where a change like this belongs. Your build just crossed it earlier than you planned to.</p></details><p>将 SDK 后置固定在 API 立即恢复装饰器，并且没有代码更改，并给你时间来选择：</p><details class="mcp-en"><summary>英文对照</summary><p>Pinning the SDK back restores the decorator API immediately, with no code changes, and buys you time to choose deliberately:</p></details><p><code>bash</code></p><pre><code>pip install &quot;mcp&lt;2&quot;</code></pre><h2 id="两个升级路径" tabindex="-1">两个升级路径 <a class="header-anchor" href="#两个升级路径" aria-label="Permalink to &quot;两个升级路径&quot;">​</a></h2><p>两种方向都是合理的，选择的就是选择你宁愿维持哪个代码。</p><details class="mcp-en"><summary>英文对照</summary><p>Both directions are reasonable, and the choice is about which code you&#39;d rather maintain.</p></details><p>将低级 <code>Server</code> 移植到SDK v2，使您能够直接控制协议表面，这是低级API的点，也是一些服务器的正确调用。 工作是真实的：您的导入，每个处理器签名，每个处理器的返回类型，以及您错误构造全部移动。</p><details class="mcp-en"><summary>英文对照</summary><p>Porting the low-level <code>Server</code> to SDK v2 keeps you in direct control of the protocol surface, which is the point of the low-level API and the right call for some servers. The work is real: your imports, every handler signature, every handler&#39;s return type, and your error construction all move.</p></details><p>收养 FastMCP 是本页其他部分所经历的。 使它工作减少的不是 FastMCP 更好——就是SDK v2变化影响最大的代码恰恰是代码 FastMCP 不要求你写。 您的 <code>list_tools</code> / <code>call_tool</code> 对，手写 JSON Schema ，和内容块包装符没有移植到新的签名上;它们被删除， FastMCP 取自您的函数签名的全部内容。 FastMCP 4运行在 MCP SDK v2 下方，所以两条路径都降落在同一个现代协议层上。</p><details class="mcp-en"><summary>英文对照</summary><p>Adopting FastMCP is what the rest of this page walks through. What makes it less work is not that FastMCP is better — it&#39;s that the code most affected by the SDK v2 changes is precisely the code FastMCP doesn&#39;t ask you to write. Your <code>list_tools</code>/<code>call_tool</code> pair, hand-written JSON Schema, and content-block wrappers aren&#39;t ported to new signatures; they&#39;re deleted, and FastMCP derives all of it from your function signatures instead. FastMCP 4 runs on MCP SDK v2 underneath, so both paths land you on the same modern protocol layer.</p></details><p><strong>说明</strong></p><p>已经上SDK v2的重建 <code>Server</code> 级，有建筑师注册 <code>on_*</code> 处理器? 见从低级SDK v2的升级代替——前后代码不同，足以证明自己的指南是值得的。</p><details class="mcp-en"><summary>英文对照</summary><p>Already on SDK v2&#39;s rebuilt <code>Server</code> class, with constructor-registered <code>on_*</code> handlers? See Upgrading from the Low-Level SDK v2 instead — the before-and-after code is different enough to warrant its own guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2.html">从底层 SDK v2 迁移</a></p><p>使用 FastMCP 1.0到 <code>from mcp.server.fastmcp import FastMCP</code> ?. 您的升级是一个单一的导入——参见升级从 MCP SDK v1.</p><details class="mcp-en"><summary>英文对照</summary><p>Using FastMCP 1.0 via <code>from mcp.server.fastmcp import FastMCP</code>? Your upgrade is a single import — see Upgrading from MCP SDK v1.</p></details><p><a href="/LearnAgent/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v1.html">从 MCP SDK v1 迁移</a></p><p><code>Prompt description=&quot;Copy this prompt into any LLM along with your server code to get automated upgrade guidance.&quot;</code></p><p>您正在重写一个 MCP 服务器，其基于 <code>mcp</code> 包的低级 <code>Server</code> 类( <code>mcp.server.Server</code> 或 <code>mcp.server.lowlevel.server.Server</code> ，其中装饰器-注册处理器) 使用 FastMCP 4 的高级 API.</p><details class="mcp-en"><summary>英文对照</summary><p>You are rewriting an MCP server built on v1 of the <code>mcp</code> package&#39;s low-level <code>Server</code> class (<code>mcp.server.Server</code> or <code>mcp.server.lowlevel.server.Server</code>, with decorator-registered handlers) using FastMCP 4&#39;s high-level API.</p></details><p>First, getting https://gofastmcp.com/getting-started/upgrading/from-low-level-sdk-v1 ——它解释下面的每一个项目，每个处理器组都有前后代码。 找 https://gofastmcp.com 指向者不覆盖的任何东西。 不要发明一个 FastMCP API，你还没有在文档中确认。</p><details class="mcp-en"><summary>英文对照</summary><p>FIRST, fetch https://gofastmcp.com/getting-started/upgrading/from-low-level-sdk-v1 — it explains every item below, with before-and-after code for each handler group. Fetch https://gofastmcp.com for anything the guide doesn&#39;t cover. Do not invent a FastMCP API you have not confirmed in the docs.</p></details><p>然后通过提供代码工作。 这是重写，不是补丁：你发现的大部分内容被删除而不是被翻译。</p><details class="mcp-en"><summary>英文对照</summary><p>Then work through the provided code. This is a rewrite, not a patch: most of what you find gets deleted rather than translated.</p></details><p>CONSTRUCTION AND TRANSPORT</p><p>- <code>Server(&quot;name&quot;)</code></p><p>- <code>async with stdio_server() as (r, w): await server.run(r, w, server.create_initialization_options())</code></p><p>- <code>SseServerTransport</code> / <code>StreamableHTTPSessionManager</code> 和任何 Starlette 条线条</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>SseServerTransport</code> / <code>StreamableHTTPSessionManager</code> and any Starlette wiring around them</p></details><p>- <code>asyncio.run(main())</code> 锅炉板</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>asyncio.run(main())</code> boilerplate</p></details><p>- <code>lifespan=</code> — 直接结转：将相同的同声上下文管理器传递给 <code>FastMCP(lifespan=...)</code> ，并在任何工具中读取它从 <code>ctx.lifespan_context</code> 中产生的结果。 不要放弃它——依赖它的工具(一个DB连接，一个客户端池)如果这样做，就会默默失去他们的依赖。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>lifespan=</code> — carries over directly: pass the same async context manager to <code>FastMCP(lifespan=...)</code>, and read what it yields from <code>ctx.lifespan_context</code> in any tool. Do not drop it — the tools that depended on it (a DB connection, a client pool) lose their dependency silently if you do.</p></details><p>Handlerers to DELETE(每个都成为一个或多个装饰功能).</p><details class="mcp-en"><summary>英文对照</summary><p>HANDLERS TO DELETE (each becomes one or more decorated functions)</p></details><p>- <code>@server.list_tools()</code> + <code>@server.call_tool()</code> —注意调用工具内部的 <code>if name == ...</code> 调度链;每个分支成为自己的 <code>@mcp.tool</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>@server.list_tools()</code> + <code>@server.call_tool()</code> — note the <code>if name == ...</code> dispatch chain inside call_tool; each branch becomes its own <code>@mcp.tool</code></p></details><p>- <code>@server.list_resources()</code> + <code>@server.list_resource_templates()</code> + <code>@server.read_resource()</code> —注意到任何手动 URI 解析，该解析法 <code>{placeholder}</code> 语法取代</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>@server.list_resources()</code> + <code>@server.list_resource_templates()</code> + <code>@server.read_resource()</code> — note any manual URI parsing, which the <code>{placeholder}</code> syntax replaces</p></details><p>- <code>@server.list_prompts()</code> + <code>@server.get_prompt()</code></p><p>-文件内的任何其他 <code>@server.*()</code> 处理器——完成，资源订阅/未订阅，日志级别，进度。 查看这些在 FastMCP 文档中而不是假设一个装饰器名称地图一对一。</p><details class="mcp-en"><summary>英文对照</summary><p>- any other <code>@server.*()</code> handler in the file — completion, resource subscribe/unsubscribe, logging level, progress. Look these up in the FastMCP docs rather than assuming a decorator name maps one-to-one.</p></details><p>TYPES THAT DISAPPEAR FROM YOUR CODE</p><p>- 手写 <code>inputSchema</code> JSON Schema dicts –这些来自类型提示现在</p><details class="mcp-en"><summary>英文对照</summary><p>- hand-written <code>inputSchema</code> JSON Schema dicts — these come from type hints now</p></details><p>- <code>types.Tool</code>, <code>types.Resource</code>, <code>types.ResourceTemplate</code>, <code>types.Prompt</code>, <code>types.PromptArgument</code></p><p>- <code>types.TextContent</code> 围绕返回值的包头——返回平原 Python 值代替</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>types.TextContent</code> wrappers around return values — return plain Python values instead</p></details><p>- <code>types.ImageContent</code>, <code>types.EmbeddedResource</code></p><p>- <code>types.PromptMessage</code>, <code>types.GetPromptResult</code></p><p>- 注意在SDK v2中 FastMCP 4 的基于， <code>mcp.types</code> 替代了独立的 <code>mcp_types</code> 包;导入路径仍然有效，但字段现在是蛇_case.</p><details class="mcp-en"><summary>英文对照</summary><p>- Note that in the SDK v2 that FastMCP 4 builds on, <code>mcp.types</code> aliases the standalone <code>mcp_types</code> package; the import path still works, but the fields are snake_case now.</p></details><p>CONTEXT AND SIDE CHANNELS</p><p>- <code>server.request_context</code></p><p>- <code>session.send_log_message(...)</code>, <code>session.send_progress_notification(...)</code></p><p>- 直接会话用于其他任何用途—— a FastMCP <code>Context</code> 拥有 <code>ctx.session</code> 属性返回基本的 SDK会话，因此这仍然有效; 倾向于存在 <code>Context</code> 方法，并注意剩余用途为 SDK 相连接</p><details class="mcp-en"><summary>英文对照</summary><p>- direct session use for anything else — a FastMCP <code>Context</code> has a <code>ctx.session</code> property returning the underlying SDK session, so this still works; prefer a <code>Context</code> method where one exists, and note the remaining uses as SDK-coupled</p></details><p>ERRORS</p><p>- <code>raise ValueError(f&quot;Unknown tool: ...&quot;)</code> 和其他发送回落——这些都变得没有必要</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>raise ValueError(f&quot;Unknown tool: ...&quot;)</code> and other dispatch fallbacks — these become unnecessary</p></details><p>- <code>McpError</code> 构造和任何错误代码绘图</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>McpError</code> construction and any error-code mapping</p></details><p>对于每个发现的项，显示原始代码，说明它做了什么，并给出等价 FastMCP . 在几个处理器崩溃成一个装饰功能的地方，显示崩溃而不是逐行映射。 点出你找不到的文档 FastMCP 替代而不是发明。</p><details class="mcp-en"><summary>英文对照</summary><p>For each item found, show the original code, say what it did, and give the FastMCP equivalent. Where several handlers collapse into one decorated function, show the collapse rather than a line-by-line mapping. Call out anything you could not find a documented FastMCP replacement for instead of inventing one.</p></details><h2 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to &quot;安装&quot;">​</a></h2><p>FastMCP 4 是一个稳定的释放：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP 4 is a stable release:</p></details><p><code>bash</code></p><pre><code>pip install &quot;fastmcp&gt;=4&quot;</code></pre><p><code>fastmcp</code> 套件依赖同版本的 <code>fastmcp-slim</code> ;两者都解决在一起，没有额外的限制。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>fastmcp</code> package depends on <code>fastmcp-slim</code> at the same version; both resolve together with no extra constraints.</p></details><p>FastMCP 取决于 <code>mcp</code> 包，所以SDK仍然被安装。 FastMCP 4 建立在SDK v2上，协议类型生活在一个独立的 <code>mcp_types</code> 包中，该包仍可导入为 <code>mcp.types</code> . 您的 <code>mcp.types</code> 进口大多在下面的重写中完全消失，因为 FastMCP 协议类型来源于您的函数签名。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP depends on the <code>mcp</code> package, so the SDK stays installed. FastMCP 4 builds on SDK v2, where the protocol types live in a standalone <code>mcp_types</code> package that stays importable as <code>mcp.types</code>. Most of your <code>mcp.types</code> imports disappear entirely in the rewrite below, since FastMCP derives the protocol types from your function signatures.</p></details><h2 id="服务器和传输" tabindex="-1">服务器和传输 <a class="header-anchor" href="#服务器和传输" aria-label="Permalink to &quot;服务器和传输&quot;">​</a></h2><p><code>Server</code> 类要求您选择一个传输，连接流，构建初始化选项，并运行一个事件循环。 FastMCP 将所有这一切崩溃成一个构造器和 <code>run()</code> 个调用。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Server</code> class requires you to choose a transport, connect streams, build initialization options, and run an event loop. FastMCP collapses all of that into a constructor and a <code>run()</code> call.</p></details><p><code>python Before testskip</code></p><pre><code>import asyncio
from mcp.server import Server
from mcp.server.stdio import stdio_server

server = Server(&quot;my-server&quot;)

# ... register handlers ...

async def main():
    async with stdio_server() as (read_stream, write_stream):
        await server.run(
            read_stream,
            write_stream,
            server.create_initialization_options(),
        )

asyncio.run(main())</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;my-server&quot;)

# ... register tools, resources, prompts ...

if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><p>需要HTTP代替 stdio ? 与 <code>Server</code> 级，你将会电线 Starlette 路线和 <code>SseServerTransport</code> 或 <code>StreamableHTTPSessionManager</code> . 与 FastMCP :</p><details class="mcp-en"><summary>英文对照</summary><p>Need HTTP instead of stdio? With the <code>Server</code> class, you&#39;d wire up Starlette routes and <code>SseServerTransport</code> or <code>StreamableHTTPSessionManager</code>. With FastMCP:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;my-server&quot;)

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, host=&quot;0.0.0.0&quot;, port=8000)</code></pre><h2 id="工具" tabindex="-1">工具 <a class="header-anchor" href="#工具" aria-label="Permalink to &quot;工具&quot;">​</a></h2><p>差别最显著的地方就是这里。 <code>Server</code> 类需要两个处理器——一个用来描述你的工具(用手写 JSON Schema )，另一个用来按名称发送调用。 FastMCP 既通过从函数签名中获取所有东西来消除两者。</p><details class="mcp-en"><summary>英文对照</summary><p>This is where the difference is most dramatic. The <code>Server</code> class requires two handlers — one to describe your tools (with hand-written JSON Schema) and another to dispatch calls by name. FastMCP eliminates both by deriving everything from your function signature.</p></details><p><code>python Before testskip</code></p><pre><code>import mcp.types as types
from mcp.server import Server

server = Server(&quot;math&quot;)

@server.list_tools()
async def list_tools() -&gt; list[types.Tool]:
    return [
        types.Tool(
            name=&quot;add&quot;,
            description=&quot;Add two numbers&quot;,
            inputSchema={
                &quot;type&quot;: &quot;object&quot;,
                &quot;properties&quot;: {
                    &quot;a&quot;: {&quot;type&quot;: &quot;number&quot;},
                    &quot;b&quot;: {&quot;type&quot;: &quot;number&quot;},
                },
                &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;],
            },
        ),
        types.Tool(
            name=&quot;multiply&quot;,
            description=&quot;Multiply two numbers&quot;,
            inputSchema={
                &quot;type&quot;: &quot;object&quot;,
                &quot;properties&quot;: {
                    &quot;a&quot;: {&quot;type&quot;: &quot;number&quot;},
                    &quot;b&quot;: {&quot;type&quot;: &quot;number&quot;},
                },
                &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;],
            },
        ),
    ]

@server.call_tool()
async def call_tool(
    name: str, arguments: dict
) -&gt; list[types.TextContent]:
    if name == &quot;add&quot;:
        result = arguments[&quot;a&quot;] + arguments[&quot;b&quot;]
        return [types.TextContent(type=&quot;text&quot;, text=str(result))]
    elif name == &quot;multiply&quot;:
        result = arguments[&quot;a&quot;] * arguments[&quot;b&quot;]
        return [types.TextContent(type=&quot;text&quot;, text=str(result))]
    raise ValueError(f&quot;Unknown tool: {name}&quot;)</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;math&quot;)

@mcp.tool
def add(a: float, b: float) -&gt; float:
    &quot;&quot;&quot;Add two numbers&quot;&quot;&quot;
    return a + b

@mcp.tool
def multiply(a: float, b: float) -&gt; float:
    &quot;&quot;&quot;Multiply two numbers&quot;&quot;&quot;
    return a * b</code></pre><p>每个 <code>@mcp.tool</code> 函数都是自成一体的：它的名字成为工具名称，它的docstring成为描述，它的类型说明成为 JSON Schema ，它的返回值自动被序列化。 无路可走。 没有计划词典。 没有内容类型的包装。</p><details class="mcp-en"><summary>英文对照</summary><p>Each <code>@mcp.tool</code> function is self-contained: its name becomes the tool name, its docstring becomes the description, its type annotations become the JSON Schema, and its return value is serialized automatically. No routing. No schema dictionaries. No content-type wrappers.</p></details><h3 id="类型映射" tabindex="-1">类型映射 <a class="header-anchor" href="#类型映射" aria-label="Permalink to &quot;类型映射&quot;">​</a></h3><p>当将您的 <code>inputSchema</code> 转换为 Python 类型提示时：</p><details class="mcp-en"><summary>英文对照</summary><p>When converting your <code>inputSchema</code> to Python type hints:</p></details><table><tbody><tr><th>JSON Schema</th><th>Python 类型</th></tr><tr><td><code>{&quot;type&quot;: &quot;string&quot;}</code></td><td><code>str</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;number&quot;}</code></td><td><code>float</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;integer&quot;}</code></td><td><code>int</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;boolean&quot;}</code></td><td><code>bool</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;array&quot;, &quot;items&quot;: {&quot;type&quot;: &quot;string&quot;}}</code></td><td><code>list[str]</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;object&quot;}</code></td><td><code>dict</code></td></tr><tr><td>可选财产(不包含在 <code>required</code> 中)</td><td><code>param: str \\| None = None</code></td></tr></tbody></table><h3 id="返回值" tabindex="-1">返回值 <a class="header-anchor" href="#返回值" aria-label="Permalink to &quot;返回值&quot;">​</a></h3><p>与 <code>Server</code> 级，工具返回 <code>list[types.TextContent | types.ImageContent | ...]</code> . 在 FastMCP 中，返回平原 Python 值——字符串，数字，dicts，列表，数据类， Pydantic 模型——和序列化都是为您处理的。</p><details class="mcp-en"><summary>英文对照</summary><p>With the <code>Server</code> class, tools return <code>list[types.TextContent | types.ImageContent | ...]</code>. In FastMCP, return plain Python values — strings, numbers, dicts, lists, dataclasses, Pydantic models — and serialization is handled for you.</p></details><p>对于图像或其他非文本内容， FastMCP 提供帮助者。 <code>Image</code> 取一个文件路径，或用 <code>data=</code> 和 <code>format=</code> 的原始字节：</p><details class="mcp-en"><summary>英文对照</summary><p>For images or other non-text content, FastMCP provides helpers. <code>Image</code> takes a file path, or raw bytes with <code>data=</code> and <code>format=</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.utilities.types import Image

mcp = FastMCP(&quot;media&quot;)

@mcp.tool
def latest_chart() -&gt; Image:
    &quot;&quot;&quot;Return the most recent chart.&quot;&quot;&quot;
    return Image(path=&quot;chart.png&quot;)</code></pre><h2 id="资源" tabindex="-1">资源 <a class="header-anchor" href="#资源" aria-label="Permalink to &quot;资源&quot;">​</a></h2><p><code>Server</code> 类使用三个处理器来获取资源： <code>list_resources()</code> 将其列举， <code>list_resource_templates()</code> 用于URI模板， <code>read_resource()</code> 用于服务内容——所有内容都使用URI的手动路由。 FastMCP 将所有三个都替换为每个资源装饰。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Server</code> class uses three handlers for resources: <code>list_resources()</code> to enumerate them, <code>list_resource_templates()</code> for URI templates, and <code>read_resource()</code> to serve content — all with manual routing by URI. FastMCP replaces all three with per-resource decorators.</p></details><p><code>python Before testskip</code></p><pre><code>import json
import mcp.types as types
from mcp.server import Server
from pydantic import AnyUrl

server = Server(&quot;data&quot;)

@server.list_resources()
async def list_resources() -&gt; list[types.Resource]:
    return [
        types.Resource(
            uri=AnyUrl(&quot;config://app&quot;),
            name=&quot;app_config&quot;,
            description=&quot;Application configuration&quot;,
            mimeType=&quot;application/json&quot;,
        ),
        types.Resource(
            uri=AnyUrl(&quot;config://features&quot;),
            name=&quot;feature_flags&quot;,
            description=&quot;Active feature flags&quot;,
            mimeType=&quot;application/json&quot;,
        ),
    ]

@server.list_resource_templates()
async def list_resource_templates() -&gt; list[types.ResourceTemplate]:
    return [
        types.ResourceTemplate(
            uriTemplate=&quot;users://{user_id}/profile&quot;,
            name=&quot;user_profile&quot;,
            description=&quot;User profile by ID&quot;,
        ),
        types.ResourceTemplate(
            uriTemplate=&quot;projects://{project_id}/status&quot;,
            name=&quot;project_status&quot;,
            description=&quot;Project status by ID&quot;,
        ),
    ]

@server.read_resource()
async def read_resource(uri: AnyUrl) -&gt; str:
    uri_str = str(uri)
    if uri_str == &quot;config://app&quot;:
        return json.dumps({&quot;debug&quot;: False, &quot;version&quot;: &quot;1.0&quot;})
    if uri_str == &quot;config://features&quot;:
        return json.dumps({&quot;dark_mode&quot;: True, &quot;beta&quot;: False})
    if uri_str.startswith(&quot;users://&quot;):
        user_id = uri_str.split(&quot;/&quot;)[2]
        return json.dumps({&quot;id&quot;: user_id, &quot;name&quot;: f&quot;User {user_id}&quot;})
    if uri_str.startswith(&quot;projects://&quot;):
        project_id = uri_str.split(&quot;/&quot;)[2]
        return json.dumps({&quot;id&quot;: project_id, &quot;status&quot;: &quot;active&quot;})
    raise ValueError(f&quot;Unknown resource: {uri}&quot;)</code></pre><p><code>python After</code></p><pre><code>import json
from fastmcp import FastMCP

mcp = FastMCP(&quot;data&quot;)

@mcp.resource(&quot;config://app&quot;, mime_type=&quot;application/json&quot;)
def app_config() -&gt; str:
    &quot;&quot;&quot;Application configuration&quot;&quot;&quot;
    return json.dumps({&quot;debug&quot;: False, &quot;version&quot;: &quot;1.0&quot;})

@mcp.resource(&quot;config://features&quot;, mime_type=&quot;application/json&quot;)
def feature_flags() -&gt; str:
    &quot;&quot;&quot;Active feature flags&quot;&quot;&quot;
    return json.dumps({&quot;dark_mode&quot;: True, &quot;beta&quot;: False})

@mcp.resource(&quot;users://{user_id}/profile&quot;)
def user_profile(user_id: str) -&gt; str:
    &quot;&quot;&quot;User profile by ID&quot;&quot;&quot;
    return json.dumps({&quot;id&quot;: user_id, &quot;name&quot;: f&quot;User {user_id}&quot;})

@mcp.resource(&quot;projects://{project_id}/status&quot;)
def project_status(project_id: str) -&gt; str:
    &quot;&quot;&quot;Project status by ID&quot;&quot;&quot;
    return json.dumps({&quot;id&quot;: project_id, &quot;status&quot;: &quot;active&quot;})</code></pre><p>静态资源和URI模板使用相同的 <code>@mcp.resource</code> 装饰器—— FastMCP 在URI中检测到 <code>{placeholders}</code> ，并自动注册一个模板。 函数参数 <code>user_id</code> 直接映射到 <code>{user_id}</code> 占位符。</p><details class="mcp-en"><summary>英文对照</summary><p>Static resources and URI templates use the same <code>@mcp.resource</code> decorator — FastMCP detects <code>{placeholders}</code> in the URI and automatically registers a template. The function parameter <code>user_id</code> maps directly to the <code>{user_id}</code> placeholder.</p></details><h2 id="提示模板" tabindex="-1">提示模板 <a class="header-anchor" href="#提示模板" aria-label="Permalink to &quot;提示模板&quot;">​</a></h2><p>相同的图案： <code>Server</code> 级使用 <code>list_prompts()</code> 和 <code>get_prompt()</code> ，并带有手动路由。 FastMCP 每时每刻使用一个装饰器。</p><details class="mcp-en"><summary>英文对照</summary><p>Same pattern: the <code>Server</code> class uses <code>list_prompts()</code> and <code>get_prompt()</code> with manual routing. FastMCP uses one decorator per prompt.</p></details><p><code>python Before testskip</code></p><pre><code>import mcp.types as types
from mcp.server import Server

server = Server(&quot;prompts&quot;)

@server.list_prompts()
async def list_prompts() -&gt; list[types.Prompt]:
    return [
        types.Prompt(
            name=&quot;review_code&quot;,
            description=&quot;Review code for issues&quot;,
            arguments=[
                types.PromptArgument(
                    name=&quot;code&quot;,
                    description=&quot;The code to review&quot;,
                    required=True,
                ),
                types.PromptArgument(
                    name=&quot;language&quot;,
                    description=&quot;Programming language&quot;,
                    required=False,
                ),
            ],
        )
    ]

@server.get_prompt()
async def get_prompt(
    name: str, arguments: dict[str, str] | None
) -&gt; types.GetPromptResult:
    if name == &quot;review_code&quot;:
        code = (arguments or {}).get(&quot;code&quot;, &quot;&quot;)
        language = (arguments or {}).get(&quot;language&quot;, &quot;&quot;)
        lang_note = f&quot; (written in {language})&quot; if language else &quot;&quot;
        return types.GetPromptResult(
            description=&quot;Code review prompt&quot;,
            messages=[
                types.PromptMessage(
                    role=&quot;user&quot;,
                    content=types.TextContent(
                        type=&quot;text&quot;,
                        text=f&quot;Please review this code{lang_note}:\\n\\n{code}&quot;,
                    ),
                )
            ],
        )
    raise ValueError(f&quot;Unknown prompt: {name}&quot;)</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;prompts&quot;)

@mcp.prompt
def review_code(code: str, language: str | None = None) -&gt; str:
    &quot;&quot;&quot;Review code for issues&quot;&quot;&quot;
    lang_note = f&quot; (written in {language})&quot; if language else &quot;&quot;
    return f&quot;Please review this code{lang_note}:\\n\\n{code}&quot;</code></pre><p>从一个快速函数返回一个 <code>str</code> ，自动将其包成用户消息。 对于多转动提示，返回 a <code>list[Message]</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Returning a <code>str</code> from a prompt function automatically wraps it as a user message. For multi-turn prompts, return a <code>list[Message]</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.prompts import Message

mcp = FastMCP(&quot;prompts&quot;)

@mcp.prompt
def debug_session(error: str) -&gt; list[Message]:
    &quot;&quot;&quot;Start a debugging conversation&quot;&quot;&quot;
    return [
        Message(f&quot;I&#39;m seeing this error:\\n\\n{error}&quot;),
        Message(&quot;I&#39;ll help you debug that. Can you share the relevant code?&quot;, role=&quot;assistant&quot;),
    ]</code></pre><h2 id="请求上下文" tabindex="-1">请求上下文 <a class="header-anchor" href="#请求上下文" aria-label="Permalink to &quot;请求上下文&quot;">​</a></h2><p><code>Server</code> 类通过 <code>server.request_context</code> 暴露请求上下文，这给你发送通知的原始 <code>ServerSession</code> . FastMCP 将此替换为输入到任何函数中并宣布其为 <code>Context</code> 对象的输入。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Server</code> class exposes request context through <code>server.request_context</code>, which gives you the raw <code>ServerSession</code> for sending notifications. FastMCP replaces this with a typed <code>Context</code> object injected into any function that declares it.</p></details><p><code>python Before testskip</code></p><pre><code>import mcp.types as types
from mcp.server import Server

server = Server(&quot;worker&quot;)

@server.call_tool()
async def call_tool(name: str, arguments: dict):
    if name == &quot;process_data&quot;:
        ctx = server.request_context
        await ctx.session.send_log_message(
            level=&quot;info&quot;, data=&quot;Starting processing...&quot;
        )
        # ... do work ...
        await ctx.session.send_log_message(
            level=&quot;info&quot;, data=&quot;Done!&quot;
        )
        return [types.TextContent(type=&quot;text&quot;, text=&quot;Processed&quot;)]</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP, Context

mcp = FastMCP(&quot;worker&quot;)

@mcp.tool
async def process_data(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Process data with progress logging&quot;&quot;&quot;
    await ctx.info(&quot;Starting processing...&quot;)
    # ... do work ...
    await ctx.info(&quot;Done!&quot;)
    return &quot;Processed&quot;</code></pre><p><code>Context</code> 对象提供日志( <code>ctx.debug()</code> , <code>ctx.info()</code> , <code>ctx.warning()</code> , <code>ctx.error()</code> )，进度报告( <code>ctx.report_progress()</code> )，会话状态，等等。 完整API的上下文请参见。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Context</code> object provides logging (<code>ctx.debug()</code>, <code>ctx.info()</code>, <code>ctx.warning()</code>, <code>ctx.error()</code>), progress reporting (<code>ctx.report_progress()</code>), session state, and more. See Context for the full API.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><h2 id="错误" tabindex="-1">错误 <a class="header-anchor" href="#错误" aria-label="Permalink to &quot;错误&quot;">​</a></h2><p>低级服务器产生的大多数错误随着升起它们的发送而消失： <code>ValueError(f&quot;Unknown tool: {name}&quot;)</code> 回落一旦 FastMCP 路由调用就没有必要了，而你函数消息体的一个例外被转换成工具错误。</p><details class="mcp-en"><summary>英文对照</summary><p>Most of the errors a low-level server raises disappear with the dispatch that raised them: the <code>ValueError(f&quot;Unknown tool: {name}&quot;)</code> fallback is unnecessary once FastMCP routes calls, and an exception from your function body is converted to a tool error for you.</p></details><p>故意协议错误是例外，它们需要小的重写。 v1图案包了一个 <code>ErrorData</code> ，并按位置通过; FastMCP &#39;s <code>McpError</code> 直接取下字段：</p><details class="mcp-en"><summary>英文对照</summary><p>Deliberate protocol errors are the exception, and they need a small rewrite. The v1 pattern wrapped an <code>ErrorData</code> and passed it positionally; FastMCP&#39;s <code>McpError</code> takes the fields directly:</p></details><p><code>python testskip</code></p><pre><code>from fastmcp.exceptions import McpError

# Before (SDK v1):
#   raise McpError(ErrorData(code=-32000, message=&quot;Upstream unavailable&quot;))

# After:
raise McpError(code=-32000, message=&quot;Upstream unavailable&quot;)</code></pre><p>备选的第三个论证 <code>data=</code> ，携带了用来持有的结构化载荷 <code>ErrorData</code> . 抓捕没有改变—— <code>except McpError</code> 仍然在工作， <code>err.error.code</code> 仍然读到代码——所以只有建筑工地需要触摸。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional third argument, <code>data=</code>, carries the structured payload <code>ErrorData</code> used to hold. Catching is unchanged — <code>except McpError</code> still works, and <code>err.error.code</code> still reads the code — so only construction sites need touching.</p></details><h2 id="完整示例" tabindex="-1">完整示例 <a class="header-anchor" href="#完整示例" aria-label="Permalink to &quot;完整示例&quot;">​</a></h2><p>服务器的完整升级，显示所有部件如何组合：</p><details class="mcp-en"><summary>英文对照</summary><p>A full server upgrade, showing how all the pieces fit together:</p></details><p><code>python Before expandable testskip</code></p><pre><code>import asyncio
import json
import mcp.types as types
from mcp.server import Server
from mcp.server.stdio import stdio_server
from pydantic import AnyUrl

server = Server(&quot;demo&quot;)

@server.list_tools()
async def list_tools() -&gt; list[types.Tool]:
    return [
        types.Tool(
            name=&quot;greet&quot;,
            description=&quot;Greet someone by name&quot;,
            inputSchema={
                &quot;type&quot;: &quot;object&quot;,
                &quot;properties&quot;: {
                    &quot;name&quot;: {&quot;type&quot;: &quot;string&quot;},
                },
                &quot;required&quot;: [&quot;name&quot;],
            },
        )
    ]

@server.call_tool()
async def call_tool(name: str, arguments: dict) -&gt; list[types.TextContent]:
    if name == &quot;greet&quot;:
        return [types.TextContent(type=&quot;text&quot;, text=f&quot;Hello, {arguments[&#39;name&#39;]}!&quot;)]
    raise ValueError(f&quot;Unknown tool: {name}&quot;)

@server.list_resources()
async def list_resources() -&gt; list[types.Resource]:
    return [
        types.Resource(
            uri=AnyUrl(&quot;info://version&quot;),
            name=&quot;version&quot;,
            description=&quot;Server version&quot;,
        )
    ]

@server.read_resource()
async def read_resource(uri: AnyUrl) -&gt; str:
    if str(uri) == &quot;info://version&quot;:
        return json.dumps({&quot;version&quot;: &quot;1.0.0&quot;})
    raise ValueError(f&quot;Unknown resource: {uri}&quot;)

@server.list_prompts()
async def list_prompts() -&gt; list[types.Prompt]:
    return [
        types.Prompt(
            name=&quot;summarize&quot;,
            description=&quot;Summarize text&quot;,
            arguments=[
                types.PromptArgument(name=&quot;text&quot;, required=True)
            ],
        )
    ]

@server.get_prompt()
async def get_prompt(
    name: str, arguments: dict[str, str] | None
) -&gt; types.GetPromptResult:
    if name == &quot;summarize&quot;:
        return types.GetPromptResult(
            description=&quot;Summarize text&quot;,
            messages=[
                types.PromptMessage(
                    role=&quot;user&quot;,
                    content=types.TextContent(
                        type=&quot;text&quot;,
                        text=f&quot;Summarize:\\n\\n{(arguments or {}).get(&#39;text&#39;, &#39;&#39;)}&quot;,
                    ),
                )
            ],
        )
    raise ValueError(f&quot;Unknown prompt: {name}&quot;)

async def main():
    async with stdio_server() as (read_stream, write_stream):
        await server.run(
            read_stream, write_stream,
            server.create_initialization_options(),
        )

asyncio.run(main())</code></pre><p><code>python After</code></p><pre><code>import json
from fastmcp import FastMCP

mcp = FastMCP(&quot;demo&quot;)

@mcp.tool
def greet(name: str) -&gt; str:
    &quot;&quot;&quot;Greet someone by name&quot;&quot;&quot;
    return f&quot;Hello, {name}!&quot;

@mcp.resource(&quot;info://version&quot;)
def version() -&gt; str:
    &quot;&quot;&quot;Server version&quot;&quot;&quot;
    return json.dumps({&quot;version&quot;: &quot;1.0.0&quot;})

@mcp.prompt
def summarize(text: str) -&gt; str:
    &quot;&quot;&quot;Summarize text&quot;&quot;&quot;
    return f&quot;Summarize:\\n\\n{text}&quot;

if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><h2 id="你得到的是什么-钱" tabindex="-1">你得到的是什么? 钱? <a class="header-anchor" href="#你得到的是什么-钱" aria-label="Permalink to &quot;你得到的是什么? 钱?&quot;">​</a></h2><p>删除处理器机械是立即的回报，但进行这一动作的原因是一旦你的服务器是 FastMCP 服务器，就可以使用。</p><details class="mcp-en"><summary>英文对照</summary><p>Deleting the handler machinery is the immediate payoff, but the reason to make this move is what becomes available once your server is a FastMCP server.</p></details><p>服务器组成将一个服务器挂在另一个服务器内部，因此一个表面作为一个单 <code>call_tool</code> 发送器会分解成独立开发并测试的模块。 中件贯穿每一份记录，速率限制，错误处理，以及缓存的请求——交叉的担忧，在低层 <code>Server</code> ，意味着通过每个处理器来线化相同的代码。 代理服务器将一个 FastMCP 服务器置于任何已有的 MCP 服务器前，连接传输，并在你无法控制的后端添加了认证， OpenAPI 集成从一个已经拥有的API规范生成一个完整的服务器。 认证以单一 <code>auth=</code> 供应商身份到达，涵盖代号验证， OAuth ，并命名为 GitHub ,Google,Auth0等供应商。</p><details class="mcp-en"><summary>英文对照</summary><p>Server composition mounts one server inside another, so a surface that grew unwieldy as a single <code>call_tool</code> dispatch splits into modules developed and tested independently. Middleware runs across every request for logging, rate limiting, error handling, and caching — the cross-cutting concerns that, on the low-level <code>Server</code>, meant threading the same code through every handler. Proxy servers put a FastMCP server in front of any existing MCP server, bridging transports and adding auth to a backend you don&#39;t control, and the OpenAPI integration generates an entire server from an API specification you already have. Authentication arrives as a single <code>auth=</code> provider covering token verification, OAuth, and named providers for GitHub, Google, Auth0, and others.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/composition.html">组合服务器</a> · <a href="/LearnAgent/mcp/fastmcp/servers/middleware.html">中间件</a> · <a href="/LearnAgent/mcp/fastmcp/servers/providers/proxy.html">MCP 代理提供方</a> · <a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a> · <a href="/LearnAgent/mcp/fastmcp/servers/auth/authentication.html">身份认证</a></p><p>影响您日常工作的变化最可能在于测试。 FastMCP 将一个连接到同一 Python 过程中的服务器对象的客户端船运，因此测试直接调用您的工具——没有子进程，没有 stdio 管道，没有传输站立。</p><details class="mcp-en"><summary>英文对照</summary><p>The change most likely to affect your daily work is testing. FastMCP ships a client that connects to a server object in the same Python process, so a test calls your tools directly — no subprocess, no stdio pipes, no transport to stand up.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/testing.html">测试 FastMCP 服务器</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,177)])])}const q=t(a,[["render",n]]);export{l as __pageData,q as default};
