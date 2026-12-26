import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"从底层 SDK v2 迁移","description":"","frontmatter":{"title":"从底层 SDK v2 迁移","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2.md","filePath":"mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2.md"}'),r={name:"mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2.md"};function n(c,e,d,p,u,i){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="从底层-sdk-v2-迁移" tabindex="-1">从底层 SDK v2 迁移 <a class="header-anchor" href="#从底层-sdk-v2-迁移" aria-label="Permalink to &quot;从底层 SDK v2 迁移&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-low-level-sdk-v2.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/getting-started/upgrading/from-low-level-sdk-v2" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将一个基于低级的v2的服务器 Python SDK的服务器类移动到 FastMCP</p><details class="mcp-en"><summary>英文对照</summary><p>Move a server built on v2 of the low-level Python SDK&#39;s Server class to FastMCP</p></details><p>如果您的服务器基于 <code>mcp</code> 包的低级 <code>Server</code> 类，如SDK v2重建它——处理器以 <code>on_list_tools</code> , <code>on_call_tool</code> 的形式传给了构造者，而他们的兄弟姐妹，每人取 <code>(ctx, params)</code> 并返回一个包的结果对象——这个指南是给你的。 FastMCP 将机器替换为声明式API，其中你的功能*是协议表面。</p><details class="mcp-en"><summary>英文对照</summary><p>If your server builds on the <code>mcp</code> package&#39;s low-level <code>Server</code> class as SDK v2 rebuilt it — handlers passed to the constructor as <code>on_list_tools</code>, <code>on_call_tool</code>, and their siblings, each taking <code>(ctx, params)</code> and returning a wrapped result object — this guide is for you. FastMCP replaces that machinery with a declarative API where your functions *are* the protocol surface.</p></details><p>核心想法：与其向SDK描述工具，然后单独执行，不如写普通的 Python 函数，让 FastMCP 从您的代码中得出协议层。 类型提示变为 JSON Schema . Docstrings 成为描述。 返回值自动序列化。 你写给一个名字的调用的调度和手写的描述它的计划，都消失了。</p><details class="mcp-en"><summary>英文对照</summary><p>The core idea: instead of describing your tools to the SDK and then separately implementing them, you write ordinary Python functions and let FastMCP derive the protocol layer from your code. Type hints become JSON Schema. Docstrings become descriptions. Return values are serialized automatically. The dispatch you wrote to route a call by name, and the schemas you wrote by hand to describe it, both disappear.</p></details><p>从低层SDK v2中迁移比从v1中迁移更直接，因为你和 FastMCP 已经共享了协议层。 FastMCP 4 是在SDK v2上构建的，因此 <code>mcp_types</code> 进口继续工作，域名已经是蛇_case，而你得到的时代谈判就是拥有的时代谈判。 电线的变化几乎毫无意义——一个例外是论点严格，下文对此作了阐述。</p><details class="mcp-en"><summary>英文对照</summary><p>Migrating from the low-level SDK v2 is more direct than migrating from v1, because you and FastMCP already share a protocol layer. FastMCP 4 is built on SDK v2, so <code>mcp_types</code> imports keep working, field names are already snake_case, and the era negotiation you get is the one you have. Almost nothing about the wire changes — the one exception is argument strictness, covered below.</p></details><p><strong>说明</strong></p><p>在SDK v1的装饰器注册 <code>Server</code> —— <code>@server.list_tools()</code> , <code>@server.call_tool()</code> ——相反? 参见从低级SDK v1升级，其中前后代码与API匹配。</p><details class="mcp-en"><summary>英文对照</summary><p>On SDK v1&#39;s decorator-registered <code>Server</code> — <code>@server.list_tools()</code>, <code>@server.call_tool()</code> — instead? See Upgrading from the Low-Level SDK v1, where the before-and-after code matches that API.</p></details><p><a href="/LearnAgent/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v1.html">从底层 SDK v1 迁移</a></p><p>使用SDK v2的高水平 <code>MCPServer</code> 级?. 参见升级从 MCP SDK v2——迁移大多是重命名。</p><details class="mcp-en"><summary>英文对照</summary><p>Using SDK v2&#39;s high-level <code>MCPServer</code> class? See Upgrading from MCP SDK v2 — that migration is mostly renaming.</p></details><p><a href="/LearnAgent/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v2.html">从 MCP SDK v2 迁移</a></p><p><code>Prompt description=&quot;Copy this prompt into any LLM along with your server code to get automated upgrade guidance.&quot;</code></p><p>您正在重写一个 MCP 服务器，建立在 MCP Python SDK v2 的低级 <code>Server</code> 类 ( <code>mcp.server.lowlevel.server.Server</code> ，其中 <code>on_*</code> 处理器传递给构造器使用 FastMCP 4 的高级 API.</p><details class="mcp-en"><summary>英文对照</summary><p>You are rewriting an MCP server built on the MCP Python SDK v2&#39;s low-level <code>Server</code> class (<code>mcp.server.lowlevel.server.Server</code>, with <code>on_*</code> handlers passed to the constructor) using FastMCP 4&#39;s high-level API.</p></details><p>First, getting https://gofastmcp.com/getting-started/upgrading/from-low-level-sdk-v2 ——它用前后代码，对下面的每一个项目都作了全面的解释。 找 https://gofastmcp.com 指向者不覆盖的任何东西。 不可猜测 FastMCP API您在文档中还没有确认。</p><details class="mcp-en"><summary>英文对照</summary><p>FIRST, fetch https://gofastmcp.com/getting-started/upgrading/from-low-level-sdk-v2 — it explains every item below in full, with before-and-after code. Fetch https://gofastmcp.com for anything the guide doesn&#39;t cover. Do not guess at a FastMCP API you have not confirmed in the docs.</p></details><p>然后通过提供代码来查找每个代码。 指南中每个都有替换：</p><details class="mcp-en"><summary>英文对照</summary><p>Then work through the provided code looking for each of these. The guide has the replacement for every one:</p></details><p>CONSTRUCTION AND TRANSPORT</p><p>- <code>Server(name, on_list_tools=..., on_call_tool=..., ...)</code> ——整个构造器，包括每一个处理器都传递给它。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>Server(name, on_list_tools=..., on_call_tool=..., ...)</code> — the whole constructor, including every handler passed to it</p></details><p>- <code>server.run(read_stream, write_stream, server.create_initialization_options())</code> 及其 <code>stdio_server()</code> 上下文管理器</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>server.run(read_stream, write_stream, server.create_initialization_options())</code> and its <code>stdio_server()</code> context manager</p></details><p>- <code>server.streamable_http_app()</code> 和任何 Starlette 应用程序组装在周围</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>server.streamable_http_app()</code> and any Starlette app assembled around it</p></details><p>- <code>asyncio.run(main())</code> 锅炉板</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>asyncio.run(main())</code> boilerplate</p></details><p>- <code>lifespan=</code> — 直接结转：将相同的同声上下文管理器传递给 <code>FastMCP(lifespan=...)</code> ，并在任何工具中读取它从 <code>ctx.lifespan_context</code> 中产生的结果。 不要放弃它——依赖它的工具(一个DB连接，一个客户端池)如果这样做，就会默默失去他们的依赖。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>lifespan=</code> — carries over directly: pass the same async context manager to <code>FastMCP(lifespan=...)</code>, and read what it yields from <code>ctx.lifespan_context</code> in any tool. Do not drop it — the tools that depended on it (a DB connection, a client pool) lose their dependency silently if you do.</p></details><p>一人负责负责(并非简单地删除)</p><details class="mcp-en"><summary>英文对照</summary><p>HANDLERS TO DELETE, EACH REPLACED BY ONE DECORATOR (not simply removed)</p></details><p>- <code>on_list_tools</code> + <code>on_call_tool</code> → <code>if params.name == ...</code> 内各分线的调度链每个分支一个 <code>@mcp.tool</code> 功能 <code>on_call_tool</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_list_tools</code> + <code>on_call_tool</code> → one <code>@mcp.tool</code> function per branch of the <code>if params.name == ...</code> dispatch chain inside <code>on_call_tool</code></p></details><p>- <code>on_list_resources</code> + <code>on_list_resource_templates</code> + <code>on_read_resource</code> →每个资源/模板的函数 <code>@mcp.resource</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_list_resources</code> + <code>on_list_resource_templates</code> + <code>on_read_resource</code> → one <code>@mcp.resource</code> function per resource/template</p></details><p>- <code>on_list_prompts</code> + <code>on_get_prompt</code> +每秒一个 <code>@mcp.prompt</code> 函数</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_list_prompts</code> + <code>on_get_prompt</code> → one <code>@mcp.prompt</code> function per prompt</p></details><p>- <code>on_completion</code> – 1 <code>@mcp.completion</code> 函数。 这个能力很容易误掉：跳过它并不只是干净地去除自动完成，它静静地停止 FastMCP 完全停止广告完成能力，因为这个能力只有在处理器注册时才被广告公布。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_completion</code> → one <code>@mcp.completion</code> function. This one is easy to drop by mistake: skipping it does not just remove autocomplete cleanly, it silently stops FastMCP from advertising the completions capability at all, since that capability is only advertised when a handler is registered.</p></details><p>- <code>on_subscribe_resource</code> / <code>on_unsubscribe_resource</code> / <code>on_subscriptions_listen</code> — 用户的参数，无单倍数等效</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_subscribe_resource</code> / <code>on_unsubscribe_resource</code> / <code>on_subscriptions_listen</code> — flag for the user, no single-decorator equivalent</p></details><p>- <code>on_set_logging_level</code> , <code>on_progress</code> , <code>on_roots_list_changed</code> , <code>on_ping</code> ——用户旗，这些都是协议级钩子，没有直接 FastMCP 表面。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_set_logging_level</code>, <code>on_progress</code>, <code>on_roots_list_changed</code>, <code>on_ping</code> — flag for the user, these are protocol-level hooks with no direct FastMCP surface</p></details><p>TYPES THAT DISAPPEAR FROM YOUR CODE</p><p>- 手写 <code>input_schema</code> / <code>output_schema</code> JSON Schema dicts——这些来自现在的类型提示</p><details class="mcp-en"><summary>英文对照</summary><p>- Hand-written <code>input_schema</code> / <code>output_schema</code> JSON Schema dicts — these come from type hints now</p></details><p>- <code>types.ListToolsResult</code> , <code>types.CallToolResult</code> , <code>types.ListResourcesResult</code> , <code>types.ListResourceTemplatesResult</code> , <code>types.ReadResourceResult</code> , <code>types.ListPromptsResult</code> , <code>types.GetPromptResult</code> ——结果包装符 FastMCP 为您构建。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>types.ListToolsResult</code>, <code>types.CallToolResult</code>, <code>types.ListResourcesResult</code>, <code>types.ListResourceTemplatesResult</code>, <code>types.ReadResourceResult</code>, <code>types.ListPromptsResult</code>, <code>types.GetPromptResult</code> — result wrappers FastMCP builds for you</p></details><p>- <code>types.TextContent</code> , <code>types.TextResourceContents</code> , <code>types.BlobResourceContents</code> ——返回平原值 Python 代替</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>types.TextContent</code>, <code>types.TextResourceContents</code>, <code>types.BlobResourceContents</code> — return plain Python values instead</p></details><p>- <code>types.ImageContent</code> / <code>types.AudioContent</code> — <code>fastmcp.utilities.types.Image</code> / <code>Audio</code></p><p>- <code>types.Tool</code> , <code>types.Resource</code> , <code>types.ResourceTemplate</code> , <code>types.Prompt</code> , <code>types.PromptArgument</code> ——声明类型 FastMCP 来源</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>types.Tool</code>, <code>types.Resource</code>, <code>types.ResourceTemplate</code>, <code>types.Prompt</code>, <code>types.PromptArgument</code> — declaration types FastMCP derives</p></details><p>- <code>types.PromptMessage</code> — <code>fastmcp.prompts.Message</code></p><p>- 说明 <code>mcp_types</code> 进口在之后仍然需要;协议类型在 FastMCP 中保持不变，所以幸存的进口仍然保持不变。</p><details class="mcp-en"><summary>英文对照</summary><p>- Note which <code>mcp_types</code> imports are still needed afterward; protocol types are unchanged in FastMCP, so surviving imports stay as they are.</p></details><p>CONTEXT AND SIDE CHANNELS</p><p>- <code>ctx.session.send_log_message(...)</code> — <code>ctx.info()</code> / <code>ctx.debug()</code> / <code>ctx.warning()</code> / <code>ctx.error()</code> 在 <code>fastmcp.Context</code> 参数上</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>ctx.session.send_log_message(...)</code> — <code>ctx.info()</code> / <code>ctx.debug()</code> / <code>ctx.warning()</code> / <code>ctx.error()</code> on a <code>fastmcp.Context</code> parameter</p></details><p>- <code>ctx.session.report_progress(...)</code> — <code>ctx.report_progress()</code></p><p>- <code>ctx.meta</code> , <code>ctx.protocol_version</code> -这些生活 <code>ctx.request_context</code> 输入 FastMCP ( <code>ctx.request_context.meta</code> , <code>ctx.request_context.protocol_version</code> ); <code>ctx.protocol_version</code> 直接在上下文中不存在。 <code>ctx.request_id</code> 也出现在 FastMCP 的背景上，转换为 <code>str</code></p><details class="mcp-en"><summary>英文对照</summary><p>- <code>ctx.meta</code>, <code>ctx.protocol_version</code> — these live on <code>ctx.request_context</code> in FastMCP (<code>ctx.request_context.meta</code>, <code>ctx.request_context.protocol_version</code>); <code>ctx.protocol_version</code> directly on the Context does not exist. <code>ctx.request_id</code> is on FastMCP&#39;s Context as well, converted to a <code>str</code></p></details><p>- <code>ctx.params</code> ——没有等效，也不需要：原始请求参数是低级处理器如何读取工具的参数，这些是现在装饰函数的打字参数。 <code>ctx.request_context.params</code> 不存在，并会提高属性错误。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>ctx.params</code> — no equivalent, and none is needed: the raw request params were how a low-level handler read the tool&#39;s arguments, and those are now the decorated function&#39;s typed parameters. <code>ctx.request_context.params</code> does NOT exist and raises AttributeError.</p></details><p>- Direct <code>ctx.session</code> 用于其他任何用途—— <code>Context.session</code> 也存在于 FastMCP 中，并返回相同的原始 SDK会话，因此这个会话仍然有效;如果存在一种方法，则倾向于采用 <code>Context</code> 方法，并注意剩余的用途，作为 SDK 耦合</p><details class="mcp-en"><summary>英文对照</summary><p>- Direct <code>ctx.session</code> use for anything else — <code>Context.session</code> exists in FastMCP too and returns the same raw SDK session, so this still works; prefer a <code>Context</code> method where one exists, and note the remaining uses as SDK-coupled</p></details><p>ERRORS AND AUTH</p><p>- <code>raise ValueError(f&quot;Unknown tool: ...&quot;)</code> 发送回落——这些变无谓</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>raise ValueError(f&quot;Unknown tool: ...&quot;)</code> dispatch fallbacks — these become unnecessary</p></details><p>- <code>MCPError</code> 构造和任何错误代码绘图</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>MCPError</code> construction and any error-code mapping</p></details><p>- <code>auth=AuthSettings(...)</code> , <code>token_verifier=</code> , <code>auth_server_provider=</code> —— FastMCP 中一个 <code>auth=</code> 供应商。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>auth=AuthSettings(...)</code>, <code>token_verifier=</code>, <code>auth_server_provider=</code> — one <code>auth=</code> provider in FastMCP</p></details><p>- <code>TransportSecuritySettings</code></p><p>对于每个发现的项，显示原始代码，说明它做了什么，并给出等价 FastMCP . 在几个处理器崩溃成一个装饰功能的地方，显示崩溃而不是逐行映射。 点出你找不到的文档 FastMCP 替代而不是发明。</p><details class="mcp-en"><summary>英文对照</summary><p>For each item found, show the original code, say what it did, and give the FastMCP equivalent. Where several handlers collapse into one decorated function, show the collapse rather than a line-by-line mapping. Call out anything you could not find a documented FastMCP replacement for instead of inventing one.</p></details><h2 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to &quot;安装&quot;">​</a></h2><p>FastMCP 4 是一个稳定的释放：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP 4 is a stable release:</p></details><p><code>bash</code></p><pre><code>pip install &quot;fastmcp&gt;=4&quot;</code></pre><p><code>fastmcp</code> 套件依赖同版本的 <code>fastmcp-slim</code> ;两者都解决在一起，没有额外的限制。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>fastmcp</code> package depends on <code>fastmcp-slim</code> at the same version; both resolve together with no extra constraints.</p></details><p>FastMCP 4取决于您已经使用的 MCP SDK v2，因此 <code>mcp_types</code> 仍然可以导入，并且每个协议类型都保留其当前名称和字段。 这些进口品大多从你的代码中消失—— FastMCP 产生它们，但你所保存的这些不需要修改。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP 4 depends on the MCP SDK v2 you are already using, so <code>mcp_types</code> stays importable and every protocol type keeps its current name and fields. Most of those imports vanish from your code anyway — FastMCP derives them — but the ones you keep need no changes.</p></details><h2 id="服务器和传输" tabindex="-1">服务器和传输 <a class="header-anchor" href="#服务器和传输" aria-label="Permalink to &quot;服务器和传输&quot;">​</a></h2><p><code>Server</code> 类要求您打开一个传输，连接其流，构建初始化选项，并运行一个事件循环。 FastMCP 崩溃的这个成一个构造器和 <code>run()</code> 个调用。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Server</code> class asks you to open a transport, connect its streams, build initialization options, and run an event loop. FastMCP collapses that into a constructor and a <code>run()</code> call.</p></details><p><code>python Before testskip</code></p><pre><code>import asyncio

from mcp.server.lowlevel.server import Server
from mcp.server.stdio import stdio_server

server = Server(&quot;my-server&quot;)  # plus every on_* handler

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
    mcp.run()</code></pre><p>服务HTTP是相同的形状。 低级的班级会从 <code>server.streamable_http_app()</code> 给你一个 Starlette 应用程序，并把托管权留给你， FastMCP 直接运行：</p><details class="mcp-en"><summary>英文对照</summary><p>Serving HTTP is the same shape. Where the low-level class hands you a Starlette app from <code>server.streamable_http_app()</code> and leaves the hosting to you, FastMCP runs it directly:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;my-server&quot;)

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, host=&quot;0.0.0.0&quot;, port=8000)</code></pre><p><code>mcp.http_app()</code> 需要将服务器挂载在一个更大的应用程序中时，仍然返回一个 Starlette app.</p><details class="mcp-en"><summary>英文对照</summary><p><code>mcp.http_app()</code> still returns a Starlette app when you need to mount the server inside a larger application.</p></details><h2 id="工具" tabindex="-1">工具 <a class="header-anchor" href="#工具" aria-label="Permalink to &quot;工具&quot;">​</a></h2><p>差别最大的地方就是这里。 SDK v2需要两个处理器——一个用手写来描述工具 JSON Schema ，一个按名称发送的调用——两者都传递给构造器，因此工具的申报与执行之间的联系只存在于你的脑中。 FastMCP 两者都来源于函数。</p><details class="mcp-en"><summary>英文对照</summary><p>This is where the difference is largest. SDK v2 requires two handlers — one describing your tools with hand-written JSON Schema, one dispatching calls by name — and both are passed to the constructor, so the connection between a tool&#39;s declaration and its implementation lives only in your head. FastMCP derives both from the function.</p></details><p><code>python Before</code></p><pre><code>import mcp_types as types
from mcp.server.context import ServerRequestContext
from mcp.server.lowlevel.server import Server


async def list_tools(ctx: ServerRequestContext, params) -&gt; types.ListToolsResult:
    number = {&quot;type&quot;: &quot;number&quot;}
    schema = {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {&quot;a&quot;: number, &quot;b&quot;: number},
        &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;],
    }
    return types.ListToolsResult(
        tools=[
            types.Tool(name=&quot;add&quot;, description=&quot;Add two numbers&quot;, input_schema=schema),
            types.Tool(
                name=&quot;multiply&quot;, description=&quot;Multiply two numbers&quot;, input_schema=schema
            ),
        ]
    )


async def call_tool(
    ctx: ServerRequestContext, params: types.CallToolRequestParams
) -&gt; types.CallToolResult:
    arguments = params.arguments or {}
    if params.name == &quot;add&quot;:
        result = arguments[&quot;a&quot;] + arguments[&quot;b&quot;]
    elif params.name == &quot;multiply&quot;:
        result = arguments[&quot;a&quot;] * arguments[&quot;b&quot;]
    else:
        raise ValueError(f&quot;Unknown tool: {params.name}&quot;)
    return types.CallToolResult(content=[types.TextContent(type=&quot;text&quot;, text=str(result))])


server = Server(&quot;math&quot;, on_list_tools=list_tools, on_call_tool=call_tool)</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;math&quot;)


@mcp.tool
def add(a: float, b: float) -&gt; float:
    &quot;&quot;&quot;Add two numbers&quot;&quot;&quot;
    return a + b


@mcp.tool
def multiply(a: float, b: float) -&gt; float:
    &quot;&quot;&quot;Multiply two numbers&quot;&quot;&quot;
    return a * b</code></pre><p>每个 <code>@mcp.tool</code> 功能自成一体：其名称成为工具名称，其docstring成为描述，其注释成为 JSON Schema ，其返回值为您序列。 调度链计划条 <code>CallToolResult</code> 包装条 <code>TextContent</code> 包装条，和未知工具的倒置都消失了——一个不存在的工具，现在才是框架的问题，而不是你维护的分支。</p><details class="mcp-en"><summary>英文对照</summary><p>Each <code>@mcp.tool</code> function is self-contained: its name becomes the tool name, its docstring becomes the description, its annotations become the JSON Schema, and its return value is serialized for you. The dispatch chain, the schema dicts, the <code>CallToolResult</code> wrapper, the <code>TextContent</code> wrapper, and the unknown-tool fallback all go away — a tool that doesn&#39;t exist is now the framework&#39;s problem, not a branch you maintain.</p></details><h3 id="类型映射" tabindex="-1">类型映射 <a class="header-anchor" href="#类型映射" aria-label="Permalink to &quot;类型映射&quot;">​</a></h3><p>您的手写 <code>input_schema</code> 成为函数的参数：</p><details class="mcp-en"><summary>英文对照</summary><p>Your hand-written <code>input_schema</code> becomes the function&#39;s parameters:</p></details><table><tbody><tr><th>JSON Schema</th><th>Python 类型</th></tr><tr><td><code>{&quot;type&quot;: &quot;string&quot;}</code></td><td><code>str</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;number&quot;}</code></td><td><code>float</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;integer&quot;}</code></td><td><code>int</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;boolean&quot;}</code></td><td><code>bool</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;array&quot;, &quot;items&quot;: {&quot;type&quot;: &quot;string&quot;}}</code></td><td><code>list[str]</code></td></tr><tr><td><code>{&quot;type&quot;: &quot;object&quot;}</code></td><td><code>dict</code></td></tr><tr><td>财产不存在 <code>required</code></td><td><code>param: str \\| None = None</code></td></tr></tbody></table><p>制约因素也随之而来。 与 <code>&quot;minimum&quot;</code> 和 <code>&quot;maximum&quot;</code> 一起的schema成为 Pydantic <code>Field</code> ，而一个嵌入式物体schema成为 Pydantic 模型或数据类作为注释—— FastMCP 产生同样的schema背出。</p><details class="mcp-en"><summary>英文对照</summary><p>Constraints carry over too. A schema with <code>&quot;minimum&quot;</code> and <code>&quot;maximum&quot;</code> becomes a Pydantic <code>Field</code>, and a nested object schema becomes a Pydantic model or dataclass used as the annotation — FastMCP generates the same schema back out of it.</p></details><h3 id="返回值" tabindex="-1">返回值 <a class="header-anchor" href="#返回值" aria-label="Permalink to &quot;返回值&quot;">​</a></h3><p>低级类需要工具返回一个 <code>CallToolResult</code> 包成内容块列表。 FastMCP 取值本身——字符串，数字，dicts，列表，数据类， Pydantic 模型——并处理内容块和结构输出。 对于图像和音频， FastMCP 提供了带有格式的包装器类型。 每一个都使用一个文件路径，或者用 <code>data=</code> 和 <code>format=</code> 的原始字节：</p><details class="mcp-en"><summary>英文对照</summary><p>The low-level class requires tools to return a <code>CallToolResult</code> wrapping a list of content blocks. FastMCP takes the value itself — strings, numbers, dicts, lists, dataclasses, Pydantic models — and handles both the content block and the structured output. For images and audio, FastMCP provides wrapper types that carry the format. Each takes a file path, or raw bytes with <code>data=</code> and <code>format=</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.utilities.types import Image

mcp = FastMCP(&quot;media&quot;)


@mcp.tool
def latest_chart() -&gt; Image:
    &quot;&quot;&quot;Return the most recent chart.&quot;&quot;&quot;
    return Image(path=&quot;chart.png&quot;)</code></pre><p>当需要完全控制线的结果时——多个内容块，或者结构化的内容与内容块不同——返回一个 <code>ToolResult</code> ，取而代之的是 <code>fastmcp.tools</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When you need full control over the wire result — multiple content blocks, or structured content that differs from the content blocks — return a <code>ToolResult</code> from <code>fastmcp.tools</code> instead.</p></details><h3 id="更严格的参数" tabindex="-1">更严格的参数 <a class="header-anchor" href="#更严格的参数" aria-label="Permalink to &quot;更严格的参数&quot;">​</a></h3><p>由你的签名衍生出这个计划也收紧了调用者可能发送的信息而这是改变迁移行为的行为 <code>on_call_tool</code> 处理器读作 <code>params.arguments</code> 是一个普通的字典，从来不看它不需要的键，所以一个带一个意外键的调用成功。 FastMCP 在生成的图案上声明 <code>&quot;additionalProperties&quot;: false</code> 并强制执行，所以同一调用失败：</p><details class="mcp-en"><summary>英文对照</summary><p>Deriving the schema from your signature also tightens what callers may send, and this is the one behavior change the migration introduces. Your <code>on_call_tool</code> handler reads <code>params.arguments</code> as a plain dict and never looks at keys it doesn&#39;t need, so a call carrying an unexpected key succeeds. FastMCP declares <code>&quot;additionalProperties&quot;: false</code> on the generated schema and enforces it, so the same call fails:</p></details><p><code>python testskip</code></p><pre><code># Against the low-level handler: succeeds, &quot;extra&quot; never read.
# Against FastMCP:               raises, &quot;extra&quot; is not a parameter of greet().
await client.call_tool(&quot;greet&quot;, {&quot;name&quot;: &quot;World&quot;, &quot;extra&quot;: &quot;surprise&quot;})</code></pre><p>对于大多数服务器来说，这是一个不费任何代价的改进——一个发送你从未读过操作器的密钥的调用器已经是一个错误，手写计划从来没有广告说这些密钥是被允许的。 如果一个客户端在你的机队中附上元数据并附上真实的参数，那很重要，因为那些调用开始失败当你迁移的时刻。 明确接受它们作为可选参数，如果需要保持它们的工作。</p><details class="mcp-en"><summary>英文对照</summary><p>For most servers this is an improvement that costs nothing — a caller sending keys your handler never read was already a bug, and the hand-written schema never advertised that they were allowed. It matters if a client in your fleet attaches metadata alongside real arguments, since those calls start failing the moment you migrate. Accept them explicitly as optional parameters if you need to keep them working.</p></details><h2 id="资源" tabindex="-1">资源 <a class="header-anchor" href="#资源" aria-label="Permalink to &quot;资源&quot;">​</a></h2><p>资源在低级类需要3名处理者：1名列出静态资源，1名列出URI模板，1名阅读URI到达的任意一个，并有你手写的方式。 FastMCP 将所有三个都替换为每个资源的一个装饰器，并检测URI本身的模板。</p><details class="mcp-en"><summary>英文对照</summary><p>Resources take three handlers on the low-level class: one to list static resources, one to list URI templates, and one to read whichever URI arrives, with routing you write by hand. FastMCP replaces all three with a decorator per resource, and detects templates from the URI itself.</p></details><p><code>python Before</code></p><pre><code>import json

import mcp_types as types
from mcp.server.context import ServerRequestContext
from mcp.server.lowlevel.server import Server


async def list_resources(ctx: ServerRequestContext, params) -&gt; types.ListResourcesResult:
    return types.ListResourcesResult(
        resources=[
            types.Resource(
                uri=&quot;config://app&quot;,
                name=&quot;app_config&quot;,
                description=&quot;Application configuration&quot;,
                mime_type=&quot;application/json&quot;,
            )
        ]
    )


async def list_resource_templates(
    ctx: ServerRequestContext, params
) -&gt; types.ListResourceTemplatesResult:
    return types.ListResourceTemplatesResult(
        resource_templates=[
            types.ResourceTemplate(
                uri_template=&quot;users://{user_id}/profile&quot;,
                name=&quot;user_profile&quot;,
                description=&quot;User profile by ID&quot;,
            )
        ]
    )


async def read_resource(
    ctx: ServerRequestContext, params: types.ReadResourceRequestParams
) -&gt; types.ReadResourceResult:
    uri = str(params.uri)
    if uri == &quot;config://app&quot;:
        text = json.dumps({&quot;debug&quot;: False, &quot;version&quot;: &quot;1.0&quot;})
    elif uri.startswith(&quot;users://&quot;):
        user_id = uri.split(&quot;/&quot;)[2]
        text = json.dumps({&quot;id&quot;: user_id, &quot;name&quot;: f&quot;User {user_id}&quot;})
    else:
        raise ValueError(f&quot;Unknown resource: {uri}&quot;)
    return types.ReadResourceResult(
        contents=[
            types.TextResourceContents(
                uri=params.uri, mime_type=&quot;application/json&quot;, text=text
            )
        ]
    )


server = Server(
    &quot;data&quot;,
    on_list_resources=list_resources,
    on_list_resource_templates=list_resource_templates,
    on_read_resource=read_resource,
)</code></pre><p><code>python After</code></p><pre><code>import json

from fastmcp import FastMCP

mcp = FastMCP(&quot;data&quot;)


@mcp.resource(&quot;config://app&quot;, mime_type=&quot;application/json&quot;)
def app_config() -&gt; str:
    &quot;&quot;&quot;Application configuration&quot;&quot;&quot;
    return json.dumps({&quot;debug&quot;: False, &quot;version&quot;: &quot;1.0&quot;})


@mcp.resource(&quot;users://{user_id}/profile&quot;, mime_type=&quot;application/json&quot;)
def user_profile(user_id: str) -&gt; str:
    &quot;&quot;&quot;User profile by ID&quot;&quot;&quot;
    return json.dumps({&quot;id&quot;: user_id, &quot;name&quot;: f&quot;User {user_id}&quot;})</code></pre><p>核电联负责线路 URI中的A <code>{placeholder}</code> 使资源成为模板， FastMCP 参数与同名的函数参数相匹配——因此 <code>uri.split(&quot;/&quot;)[2]</code> 解析与持有它的处理器一起消失。 返回 a <code>str</code> 表示文本内容， <code>bytes</code> 表示二进制; FastMCP 建立 <code>TextResourceContents</code> 或 <code>BlobResourceContents</code> 包装。</p><details class="mcp-en"><summary>英文对照</summary><p>The URI does the routing. A <code>{placeholder}</code> in the URI makes the resource a template, and FastMCP matches the parameter to the function argument of the same name — so the <code>uri.split(&quot;/&quot;)[2]</code> parsing goes away along with the handler that held it. Return a <code>str</code> for text content and <code>bytes</code> for binary; FastMCP builds the <code>TextResourceContents</code> or <code>BlobResourceContents</code> wrapper.</p></details><p>模板资源还获得了留给你的低级版本的保护： FastMCP 屏幕提取路径traversal，绝对路径的参数值，以及功能运行前的无效字节。 如果模板合法接受这些值，请查看路径安全。</p><details class="mcp-en"><summary>英文对照</summary><p>Templated resources also gain a protection the low-level version left to you: FastMCP screens extracted parameter values for path traversal, absolute paths, and null bytes before your function runs. See Path Security if a template legitimately accepts those values.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/resources.html">资源与资源模板</a></p><h2 id="提示模板" tabindex="-1">提示模板 <a class="header-anchor" href="#提示模板" aria-label="Permalink to &quot;提示模板&quot;">​</a></h2><p>同样的崩溃，再一次： <code>on_list_prompts</code> 宣布参数为 <code>PromptArgument</code> 对象， <code>on_get_prompt</code> 路线按名称，集合 <code>GetPromptResult</code> 个 <code>PromptMessage</code> 对象。 FastMCP 取一个参数为参数的函数。</p><details class="mcp-en"><summary>英文对照</summary><p>The same collapse, one more time: <code>on_list_prompts</code> declares arguments as <code>PromptArgument</code> objects, <code>on_get_prompt</code> routes by name and assembles a <code>GetPromptResult</code> of <code>PromptMessage</code> objects. FastMCP takes a function whose parameters are the arguments.</p></details><p><code>python Before</code></p><pre><code>import mcp_types as types
from mcp.server.context import ServerRequestContext
from mcp.server.lowlevel.server import Server


async def list_prompts(ctx: ServerRequestContext, params) -&gt; types.ListPromptsResult:
    return types.ListPromptsResult(
        prompts=[
            types.Prompt(
                name=&quot;review_code&quot;,
                description=&quot;Review code for issues&quot;,
                arguments=[
                    types.PromptArgument(
                        name=&quot;code&quot;, description=&quot;The code to review&quot;, required=True
                    ),
                    types.PromptArgument(
                        name=&quot;language&quot;, description=&quot;Programming language&quot;, required=False
                    ),
                ],
            )
        ]
    )


async def get_prompt(
    ctx: ServerRequestContext, params: types.GetPromptRequestParams
) -&gt; types.GetPromptResult:
    if params.name != &quot;review_code&quot;:
        raise ValueError(f&quot;Unknown prompt: {params.name}&quot;)
    arguments = params.arguments or {}
    language = arguments.get(&quot;language&quot;, &quot;&quot;)
    note = f&quot; (written in {language})&quot; if language else &quot;&quot;
    text = f&quot;Please review this code{note}:\\n\\n{arguments.get(&#39;code&#39;, &#39;&#39;)}&quot;
    return types.GetPromptResult(
        description=&quot;Code review prompt&quot;,
        messages=[
            types.PromptMessage(
                role=&quot;user&quot;, content=types.TextContent(type=&quot;text&quot;, text=text)
            )
        ],
    )


server = Server(&quot;prompts&quot;, on_list_prompts=list_prompts, on_get_prompt=get_prompt)</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;prompts&quot;)


@mcp.prompt
def review_code(code: str, language: str | None = None) -&gt; str:
    &quot;&quot;&quot;Review code for issues&quot;&quot;&quot;
    note = f&quot; (written in {language})&quot; if language else &quot;&quot;
    return f&quot;Please review this code{note}:\\n\\n{code}&quot;</code></pre><p>返回一个 <code>str</code> 将其包装为单一用户信息。 是否需要一个参数从签名读取： <code>code</code> 没有默认，所以需要; <code>language</code> 默认为 <code>None</code> ，所以不是。 多回合提示返回列表 <code>Message</code> 对象，它们以文字定位，默认为用户角色：</p><details class="mcp-en"><summary>英文对照</summary><p>Returning a <code>str</code> wraps it as a single user message. Whether an argument is required is read from the signature: <code>code</code> has no default, so it&#39;s required; <code>language</code> defaults to <code>None</code>, so it isn&#39;t. Multi-turn prompts return a list of <code>Message</code> objects, which take their text positionally and default to the user role:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.prompts import Message

mcp = FastMCP(&quot;prompts&quot;)


@mcp.prompt
def debug_session(error: str) -&gt; list[Message]:
    &quot;&quot;&quot;Start a debugging conversation&quot;&quot;&quot;
    return [
        Message(f&quot;I&#39;m seeing this error:\\n\\n{error}&quot;),
        Message(&quot;I&#39;ll help you debug that. Can you share the relevant code?&quot;, role=&quot;assistant&quot;),
    ]</code></pre><h2 id="请求上下文" tabindex="-1">请求上下文 <a class="header-anchor" href="#请求上下文" aria-label="Permalink to &quot;请求上下文&quot;">​</a></h2><p>低级班手每个接头手手一个 <code>ServerRequestContext</code> 携带生 <code>ServerSession</code> ，你通过它到达发送通知。 FastMCP 将一个打入 <code>Context</code> 的函数输入任何一个宣告的函数，并将您实际想要的操作直接放在它上。</p><details class="mcp-en"><summary>英文对照</summary><p>The low-level class hands each handler a <code>ServerRequestContext</code> carrying the raw <code>ServerSession</code>, and you reach through it to send notifications. FastMCP injects a typed <code>Context</code> into any function that declares one, and puts the operations you actually want on it directly.</p></details><p><code>python Before</code></p><pre><code>import mcp_types as types
from mcp.server.context import ServerRequestContext
from mcp.server.lowlevel.server import Server


async def call_tool(
    ctx: ServerRequestContext, params: types.CallToolRequestParams
) -&gt; types.CallToolResult:
    if params.name == &quot;process_data&quot;:
        await ctx.session.send_log_message(level=&quot;info&quot;, data=&quot;Starting processing...&quot;)
        await ctx.session.report_progress(1, 2)
        # ... do work ...
        await ctx.session.send_log_message(level=&quot;info&quot;, data=&quot;Done!&quot;)
        return types.CallToolResult(
            content=[types.TextContent(type=&quot;text&quot;, text=&quot;Processed&quot;)]
        )
    raise ValueError(f&quot;Unknown tool: {params.name}&quot;)


server = Server(&quot;worker&quot;, on_call_tool=call_tool)</code></pre><p><code>python After</code></p><pre><code>from fastmcp import FastMCP, Context

mcp = FastMCP(&quot;worker&quot;)


@mcp.tool
async def process_data(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Process data with progress logging&quot;&quot;&quot;
    await ctx.info(&quot;Starting processing...&quot;)
    await ctx.report_progress(1, 2)
    # ... do work ...
    await ctx.info(&quot;Done!&quot;)
    return &quot;Processed&quot;</code></pre><p><code>Context</code> 参数通过类型注释注入，从未出现在工具的图案中，因此客户端认为 <code>process_data</code> 是不采参量的。 除了记录和进展外，它还载有读取资源、会话状态、引领和组件可见度——见全表面背景。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Context</code> parameter is injected by type annotation and never appears in the tool&#39;s schema, so clients see <code>process_data</code> as taking no arguments. Beyond logging and progress, it carries resource reads, session state, elicitation, and component visibility — see Context for the full surface.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/sessions.html">会话状态</a> · <a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><p>迁移时需要检查的一件事： <code>ctx.session</code> 仍然存在于一个 FastMCP <code>Context</code> 作为逃生舱门上，它把今天操作者使用的同样的原始SDK会话还给它。 这使得它成为了没有 <code>Context</code> 等效的任何东西的工效翻译——但这也是你服务器中保持SDK内部结合的部分，因此首先可以达到 <code>Context</code> 方法，并且保留逃生舱门，以达到真正没有等效的。</p><details class="mcp-en"><summary>英文对照</summary><p>One thing to check as you migrate: <code>ctx.session</code> still exists on a FastMCP <code>Context</code> as an escape hatch, and it hands back the same raw SDK session your handlers use today. That makes it a working translation for anything with no <code>Context</code> equivalent — but it&#39;s also the one part of your server that stays coupled to SDK internals, so reach for the <code>Context</code> method first and keep the escape hatch for what genuinely has no equivalent.</p></details><h2 id="完整示例" tabindex="-1">完整示例 <a class="header-anchor" href="#完整示例" aria-label="Permalink to &quot;完整示例&quot;">​</a></h2><p>上面所有的东西，立即应用：</p><details class="mcp-en"><summary>英文对照</summary><p>Everything above, applied at once:</p></details><p><code>python Before expandable</code></p><pre><code>import json

import mcp_types as types
from mcp.server.context import ServerRequestContext
from mcp.server.lowlevel.server import Server


async def list_tools(ctx: ServerRequestContext, params) -&gt; types.ListToolsResult:
    return types.ListToolsResult(
        tools=[
            types.Tool(
                name=&quot;greet&quot;,
                description=&quot;Greet someone by name&quot;,
                input_schema={
                    &quot;type&quot;: &quot;object&quot;,
                    &quot;properties&quot;: {&quot;name&quot;: {&quot;type&quot;: &quot;string&quot;}},
                    &quot;required&quot;: [&quot;name&quot;],
                },
            )
        ]
    )


async def call_tool(
    ctx: ServerRequestContext, params: types.CallToolRequestParams
) -&gt; types.CallToolResult:
    if params.name == &quot;greet&quot;:
        name = (params.arguments or {})[&quot;name&quot;]
        return types.CallToolResult(
            content=[types.TextContent(type=&quot;text&quot;, text=f&quot;Hello, {name}!&quot;)]
        )
    raise ValueError(f&quot;Unknown tool: {params.name}&quot;)


async def list_resources(ctx: ServerRequestContext, params) -&gt; types.ListResourcesResult:
    return types.ListResourcesResult(
        resources=[
            types.Resource(
                uri=&quot;info://version&quot;, name=&quot;version&quot;, description=&quot;Server version&quot;
            )
        ]
    )


async def read_resource(
    ctx: ServerRequestContext, params: types.ReadResourceRequestParams
) -&gt; types.ReadResourceResult:
    if str(params.uri) != &quot;info://version&quot;:
        raise ValueError(f&quot;Unknown resource: {params.uri}&quot;)
    return types.ReadResourceResult(
        contents=[
            types.TextResourceContents(
                uri=params.uri, text=json.dumps({&quot;version&quot;: &quot;1.0.0&quot;})
            )
        ]
    )


async def list_prompts(ctx: ServerRequestContext, params) -&gt; types.ListPromptsResult:
    return types.ListPromptsResult(
        prompts=[
            types.Prompt(
                name=&quot;summarize&quot;,
                description=&quot;Summarize text&quot;,
                arguments=[types.PromptArgument(name=&quot;text&quot;, required=True)],
            )
        ]
    )


async def get_prompt(
    ctx: ServerRequestContext, params: types.GetPromptRequestParams
) -&gt; types.GetPromptResult:
    if params.name != &quot;summarize&quot;:
        raise ValueError(f&quot;Unknown prompt: {params.name}&quot;)
    text = (params.arguments or {}).get(&quot;text&quot;, &quot;&quot;)
    return types.GetPromptResult(
        description=&quot;Summarize text&quot;,
        messages=[
            types.PromptMessage(
                role=&quot;user&quot;,
                content=types.TextContent(type=&quot;text&quot;, text=f&quot;Summarize:\\n\\n{text}&quot;),
            )
        ],
    )


server = Server(
    &quot;demo&quot;,
    on_list_tools=list_tools,
    on_call_tool=call_tool,
    on_list_resources=list_resources,
    on_read_resource=read_resource,
    on_list_prompts=list_prompts,
    on_get_prompt=get_prompt,
)</code></pre><p><code>python After</code></p><pre><code>import json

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
    mcp.run()</code></pre><h2 id="你得到的是什么-钱" tabindex="-1">你得到的是什么? 钱? <a class="header-anchor" href="#你得到的是什么-钱" aria-label="Permalink to &quot;你得到的是什么? 钱?&quot;">​</a></h2><p>删除处理器机械是立即的回报，但进行这一动作的原因是一旦你的服务器是 FastMCP 服务器，就可以使用。</p><details class="mcp-en"><summary>英文对照</summary><p>Deleting the handler machinery is the immediate payoff, but the reason to make this move is what becomes available once your server is a FastMCP server.</p></details><p>服务器组成将一个服务器挂在另一个服务器内部，因此一个表面由于单个发送链而变得不易操作，分裂成独立开发并测试的模块。 中件贯穿了每一个记录，限制速率，错误处理和缓存的请求，钩子在任何你需要的特异性级别上—— 交叉的担忧，在低级类，意味着通过每个处理器来线化相同的代码。 代理服务器将一个 FastMCP 服务器置于任何已有的 MCP 服务器前，连接传输，并在你无法控制的后端添加了认证， OpenAPI 集成从一个已经拥有的API规范生成一个完整的服务器。 认证将SDK的单独标志验证器，授权服务器提供商，和 <code>AuthSettings</code> 合并为一个单一的 <code>auth=</code> 提供商，其命名提供者为 GitHub ,Google,Auth0,Keycloak等。</p><details class="mcp-en"><summary>英文对照</summary><p>Server composition mounts one server inside another, so a surface that grew unwieldy as a single dispatch chain splits into modules developed and tested independently. Middleware runs across every request for logging, rate limiting, error handling, and caching, with hooks at whichever level of specificity you need — the cross-cutting concerns that, on the low-level class, meant threading the same code through every handler. Proxy servers put a FastMCP server in front of any existing MCP server, bridging transports and adding auth to a backend you don&#39;t control, and the OpenAPI integration generates an entire server from an API specification you already have. Authentication consolidates the SDK&#39;s separate token verifier, authorization-server provider, and <code>AuthSettings</code> into a single <code>auth=</code> provider, with named providers for GitHub, Google, Auth0, Keycloak, and others.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/composition.html">组合服务器</a> · <a href="/LearnAgent/mcp/fastmcp/servers/middleware.html">中间件</a> · <a href="/LearnAgent/mcp/fastmcp/servers/providers/proxy.html">MCP 代理提供方</a> · <a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a> · <a href="/LearnAgent/mcp/fastmcp/servers/auth/authentication.html">身份认证</a></p><p>影响您日常工作的变化最可能在于测试。 FastMCP 将一个连接到同一 Python 过程中的服务器对象的客户端船运，因此测试直接调用您的工具——没有子进程，没有 stdio 管道，没有传输站立。</p><details class="mcp-en"><summary>英文对照</summary><p>The change most likely to affect your daily work is testing. FastMCP ships a client that connects to a server object in the same Python process, so a test calls your tools directly — no subprocess, no stdio pipes, no transport to stand up.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/testing.html">测试 FastMCP 服务器</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,187)])])}const h=t(r,[["render",n]]);export{m as __pageData,h as default};
