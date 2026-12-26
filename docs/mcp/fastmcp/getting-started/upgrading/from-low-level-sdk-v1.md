---
title: "从底层 SDK v1 迁移"
editLink: false
prev: false
next: false
outline: 2
---

# 从底层 SDK v1 迁移

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-low-level-sdk-v1.mdx) · [中文站对照](https://fastmcp.cn/getting-started/upgrading/from-low-level-sdk-v1)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将您的 MCP 服务器从低级的 Python SDK 服务器类的v1升级为 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Upgrade your MCP server from v1 of the low-level Python SDK's Server class to FastMCP</p></details>

<p v-pre>如果你在 <code>mcp</code> 包的 <code>Server</code> 类上直接建造 MCP 服务器——写 <code>list_tools()</code> 和 <code>call_tool()</code> 处理器，手动工艺 JSON Schema dicts，并给传输锅炉板铺线——这个指南是给你的。 FastMCP 将所有机器替换为声明式的 Pythonic API，其中你的功能*是协议表面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you've been building MCP servers directly on the <code>mcp</code> package's <code>Server</code> class — writing <code>list_tools()</code> and <code>call_tool()</code> handlers, hand-crafting JSON Schema dicts, and wiring up transport boilerplate — this guide is for you. FastMCP replaces all of that machinery with a declarative, Pythonic API where your functions *are* the protocol surface.</p></details>

<p v-pre>核心想法：与其告诉SDK你的工具是什么样子，然后单独执行，不如写普通的 Python 函数，让 FastMCP 从你的代码中得出协议层。 类型提示变为 JSON Schema . Docstrings 成为描述。 返回值自动序列化。 你为了满足协议而写的管道消失了</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The core idea: instead of telling the SDK what your tools look like and then separately implementing them, you write ordinary Python functions and let FastMCP derive the protocol layer from your code. Type hints become JSON Schema. Docstrings become descriptions. Return values are serialized automatically. The plumbing you wrote to satisfy the protocol just disappears.</p></details>

## SDK v2 过渡

<p v-pre>MCP SDK v2是协议层的大幅度，蓄意的现代化。 协议类型被移动到一个独立的包 <code>mcp_types</code> ，电线场从骆驼Case转移到蛇_case，低层 <code>Server</code> 被重建，因此处理器被传递给构造器作为 <code>on_*</code> 调用器取 <code>(ctx, params)</code> 而不是在装饰器注册。 V1服务器会遇到，将环境决定的瞬间 <code>mcp</code> 更改为v2:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP SDK v2 is a substantial, deliberate modernization of the protocol layer. Protocol types moved into a standalone <code>mcp_types</code> package, wire fields moved from camelCase to snake_case, and the low-level <code>Server</code> was rebuilt so handlers are passed to the constructor as <code>on_*</code> callables taking <code>(ctx, params)</code> rather than registered with decorators. A v1 server meets that change the moment its environment resolves <code>mcp</code> to v2:</p></details>

<pre v-pre><code>AttributeError: 'Server' object has no attribute 'list_tools'</code></pre>

<p v-pre>通常没人选择那个时刻。 无人标 <code>mcp</code> 依赖，新锁文件，或重建的容器可以取出新的主要版本。 代码没有问题，SDK也没有问题——主要版本正是这样的变化应该属于的地方。 你的建筑比你计划的时间要早</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Often nobody chose that moment. An unpinned <code>mcp</code> dependency, a fresh lockfile, or a rebuilt container picks up the new major version. Nothing is wrong with your code, and nothing is wrong with the SDK — major versions are exactly where a change like this belongs. Your build just crossed it earlier than you planned to.</p></details>

<p v-pre>将 SDK 后置固定在 API 立即恢复装饰器，并且没有代码更改，并给你时间来选择：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pinning the SDK back restores the decorator API immediately, with no code changes, and buys you time to choose deliberately:</p></details>

`bash`

<pre v-pre><code>pip install "mcp&lt;2"</code></pre>

## 两个升级路径

<p v-pre>两种方向都是合理的，选择的就是选择你宁愿维持哪个代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both directions are reasonable, and the choice is about which code you'd rather maintain.</p></details>

<p v-pre>将低级 <code>Server</code> 移植到SDK v2，使您能够直接控制协议表面，这是低级API的点，也是一些服务器的正确调用。 工作是真实的：您的导入，每个处理器签名，每个处理器的返回类型，以及您错误构造全部移动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Porting the low-level <code>Server</code> to SDK v2 keeps you in direct control of the protocol surface, which is the point of the low-level API and the right call for some servers. The work is real: your imports, every handler signature, every handler's return type, and your error construction all move.</p></details>

<p v-pre>收养 FastMCP 是本页其他部分所经历的。 使它工作减少的不是 FastMCP 更好——就是SDK v2变化影响最大的代码恰恰是代码 FastMCP 不要求你写。 您的 <code>list_tools</code> / <code>call_tool</code> 对，手写 JSON Schema ，和内容块包装符没有移植到新的签名上;它们被删除， FastMCP 取自您的函数签名的全部内容。 FastMCP 4运行在 MCP SDK v2 下方，所以两条路径都降落在同一个现代协议层上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adopting FastMCP is what the rest of this page walks through. What makes it less work is not that FastMCP is better — it's that the code most affected by the SDK v2 changes is precisely the code FastMCP doesn't ask you to write. Your <code>list_tools</code>/<code>call_tool</code> pair, hand-written JSON Schema, and content-block wrappers aren't ported to new signatures; they're deleted, and FastMCP derives all of it from your function signatures instead. FastMCP 4 runs on MCP SDK v2 underneath, so both paths land you on the same modern protocol layer.</p></details>

**说明**

<p v-pre>已经上SDK v2的重建 <code>Server</code> 级，有建筑师注册 <code>on_*</code> 处理器? 见从低级SDK v2的升级代替——前后代码不同，足以证明自己的指南是值得的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Already on SDK v2's rebuilt <code>Server</code> class, with constructor-registered <code>on_*</code> handlers? See Upgrading from the Low-Level SDK v2 instead — the before-and-after code is different enough to warrant its own guide.</p></details>

[从底层 SDK v2 迁移](/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2)

<p v-pre>使用 FastMCP 1.0到 <code>from mcp.server.fastmcp import FastMCP</code> ?. 您的升级是一个单一的导入——参见升级从 MCP SDK v1.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using FastMCP 1.0 via <code>from mcp.server.fastmcp import FastMCP</code>? Your upgrade is a single import — see Upgrading from MCP SDK v1.</p></details>

[从 MCP SDK v1 迁移](/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v1)

<p v-pre><code>Prompt description="Copy this prompt into any LLM along with your server code to get automated upgrade guidance."</code></p>

<p v-pre>您正在重写一个 MCP 服务器，其基于 <code>mcp</code> 包的低级 <code>Server</code> 类( <code>mcp.server.Server</code> 或 <code>mcp.server.lowlevel.server.Server</code> ，其中装饰器-注册处理器) 使用 FastMCP 4 的高级 API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You are rewriting an MCP server built on v1 of the <code>mcp</code> package's low-level <code>Server</code> class (<code>mcp.server.Server</code> or <code>mcp.server.lowlevel.server.Server</code>, with decorator-registered handlers) using FastMCP 4's high-level API.</p></details>

<p v-pre>First, getting https://gofastmcp.com/getting-started/upgrading/from-low-level-sdk-v1 ——它解释下面的每一个项目，每个处理器组都有前后代码。 找 https://gofastmcp.com 指向者不覆盖的任何东西。 不要发明一个 FastMCP API，你还没有在文档中确认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FIRST, fetch https://gofastmcp.com/getting-started/upgrading/from-low-level-sdk-v1 — it explains every item below, with before-and-after code for each handler group. Fetch https://gofastmcp.com for anything the guide doesn't cover. Do not invent a FastMCP API you have not confirmed in the docs.</p></details>

<p v-pre>然后通过提供代码工作。 这是重写，不是补丁：你发现的大部分内容被删除而不是被翻译。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then work through the provided code. This is a rewrite, not a patch: most of what you find gets deleted rather than translated.</p></details>

<p v-pre>CONSTRUCTION AND TRANSPORT</p>

<p v-pre>- <code>Server("name")</code></p>

<p v-pre>- <code>async with stdio_server() as (r, w): await server.run(r, w, server.create_initialization_options())</code></p>

<p v-pre>- <code>SseServerTransport</code> / <code>StreamableHTTPSessionManager</code> 和任何 Starlette 条线条</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>SseServerTransport</code> / <code>StreamableHTTPSessionManager</code> and any Starlette wiring around them</p></details>

<p v-pre>- <code>asyncio.run(main())</code> 锅炉板</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>asyncio.run(main())</code> boilerplate</p></details>

<p v-pre>- <code>lifespan=</code> — 直接结转：将相同的同声上下文管理器传递给 <code>FastMCP(lifespan=...)</code> ，并在任何工具中读取它从 <code>ctx.lifespan_context</code> 中产生的结果。 不要放弃它——依赖它的工具(一个DB连接，一个客户端池)如果这样做，就会默默失去他们的依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>lifespan=</code> — carries over directly: pass the same async context manager to <code>FastMCP(lifespan=...)</code>, and read what it yields from <code>ctx.lifespan_context</code> in any tool. Do not drop it — the tools that depended on it (a DB connection, a client pool) lose their dependency silently if you do.</p></details>

<p v-pre>Handlerers to DELETE(每个都成为一个或多个装饰功能).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>HANDLERS TO DELETE (each becomes one or more decorated functions)</p></details>

<p v-pre>- <code>@server.list_tools()</code> + <code>@server.call_tool()</code> —注意调用工具内部的 <code>if name == ...</code> 调度链;每个分支成为自己的 <code>@mcp.tool</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>@server.list_tools()</code> + <code>@server.call_tool()</code> — note the <code>if name == ...</code> dispatch chain inside call_tool; each branch becomes its own <code>@mcp.tool</code></p></details>

<p v-pre>- <code>@server.list_resources()</code> + <code>@server.list_resource_templates()</code> + <code>@server.read_resource()</code> —注意到任何手动 URI 解析，该解析法 <code>&#123;placeholder&#125;</code> 语法取代</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>@server.list_resources()</code> + <code>@server.list_resource_templates()</code> + <code>@server.read_resource()</code> — note any manual URI parsing, which the <code>&#123;placeholder&#125;</code> syntax replaces</p></details>

<p v-pre>- <code>@server.list_prompts()</code> + <code>@server.get_prompt()</code></p>

<p v-pre>-文件内的任何其他 <code>@server.*()</code> 处理器——完成，资源订阅/未订阅，日志级别，进度。 查看这些在 FastMCP 文档中而不是假设一个装饰器名称地图一对一。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- any other <code>@server.*()</code> handler in the file — completion, resource subscribe/unsubscribe, logging level, progress. Look these up in the FastMCP docs rather than assuming a decorator name maps one-to-one.</p></details>

<p v-pre>TYPES THAT DISAPPEAR FROM YOUR CODE</p>

<p v-pre>- 手写 <code>inputSchema</code> JSON Schema dicts –这些来自类型提示现在</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- hand-written <code>inputSchema</code> JSON Schema dicts — these come from type hints now</p></details>

<p v-pre>- <code>types.Tool</code>, <code>types.Resource</code>, <code>types.ResourceTemplate</code>, <code>types.Prompt</code>, <code>types.PromptArgument</code></p>

<p v-pre>- <code>types.TextContent</code> 围绕返回值的包头——返回平原 Python 值代替</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>types.TextContent</code> wrappers around return values — return plain Python values instead</p></details>

<p v-pre>- <code>types.ImageContent</code>, <code>types.EmbeddedResource</code></p>

<p v-pre>- <code>types.PromptMessage</code>, <code>types.GetPromptResult</code></p>

<p v-pre>- 注意在SDK v2中 FastMCP 4 的基于， <code>mcp.types</code> 替代了独立的 <code>mcp_types</code> 包;导入路径仍然有效，但字段现在是蛇_case.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Note that in the SDK v2 that FastMCP 4 builds on, <code>mcp.types</code> aliases the standalone <code>mcp_types</code> package; the import path still works, but the fields are snake_case now.</p></details>

<p v-pre>CONTEXT AND SIDE CHANNELS</p>

<p v-pre>- <code>server.request_context</code></p>

<p v-pre>- <code>session.send_log_message(...)</code>, <code>session.send_progress_notification(...)</code></p>

<p v-pre>- 直接会话用于其他任何用途—— a FastMCP <code>Context</code> 拥有 <code>ctx.session</code> 属性返回基本的 SDK会话，因此这仍然有效; 倾向于存在 <code>Context</code> 方法，并注意剩余用途为 SDK 相连接</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- direct session use for anything else — a FastMCP <code>Context</code> has a <code>ctx.session</code> property returning the underlying SDK session, so this still works; prefer a <code>Context</code> method where one exists, and note the remaining uses as SDK-coupled</p></details>

<p v-pre>ERRORS</p>

<p v-pre>- <code>raise ValueError(f"Unknown tool: ...")</code> 和其他发送回落——这些都变得没有必要</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>raise ValueError(f"Unknown tool: ...")</code> and other dispatch fallbacks — these become unnecessary</p></details>

<p v-pre>- <code>McpError</code> 构造和任何错误代码绘图</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>McpError</code> construction and any error-code mapping</p></details>

<p v-pre>对于每个发现的项，显示原始代码，说明它做了什么，并给出等价 FastMCP . 在几个处理器崩溃成一个装饰功能的地方，显示崩溃而不是逐行映射。 点出你找不到的文档 FastMCP 替代而不是发明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each item found, show the original code, say what it did, and give the FastMCP equivalent. Where several handlers collapse into one decorated function, show the collapse rather than a line-by-line mapping. Call out anything you could not find a documented FastMCP replacement for instead of inventing one.</p></details>

## 安装

<p v-pre>FastMCP 4 是一个稳定的释放：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 is a stable release:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp&gt;=4"</code></pre>

<p v-pre><code>fastmcp</code> 套件依赖同版本的 <code>fastmcp-slim</code> ;两者都解决在一起，没有额外的限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp</code> package depends on <code>fastmcp-slim</code> at the same version; both resolve together with no extra constraints.</p></details>

<p v-pre>FastMCP 取决于 <code>mcp</code> 包，所以SDK仍然被安装。 FastMCP 4 建立在SDK v2上，协议类型生活在一个独立的 <code>mcp_types</code> 包中，该包仍可导入为 <code>mcp.types</code> . 您的 <code>mcp.types</code> 进口大多在下面的重写中完全消失，因为 FastMCP 协议类型来源于您的函数签名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP depends on the <code>mcp</code> package, so the SDK stays installed. FastMCP 4 builds on SDK v2, where the protocol types live in a standalone <code>mcp_types</code> package that stays importable as <code>mcp.types</code>. Most of your <code>mcp.types</code> imports disappear entirely in the rewrite below, since FastMCP derives the protocol types from your function signatures.</p></details>

## 服务器和传输

<p v-pre><code>Server</code> 类要求您选择一个传输，连接流，构建初始化选项，并运行一个事件循环。 FastMCP 将所有这一切崩溃成一个构造器和 <code>run()</code> 个调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Server</code> class requires you to choose a transport, connect streams, build initialization options, and run an event loop. FastMCP collapses all of that into a constructor and a <code>run()</code> call.</p></details>

`python Before testskip`

<pre v-pre><code>import asyncio&#10;from mcp.server import Server&#10;from mcp.server.stdio import stdio_server&#10;&#10;server = Server("my-server")&#10;&#10;# ... register handlers ...&#10;&#10;async def main():&#10;    async with stdio_server() as (read_stream, write_stream):&#10;        await server.run(&#10;            read_stream,&#10;            write_stream,&#10;            server.create_initialization_options(),&#10;        )&#10;&#10;asyncio.run(main())</code></pre>

`python After`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;# ... register tools, resources, prompts ...&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

<p v-pre>需要HTTP代替 stdio ? 与 <code>Server</code> 级，你将会电线 Starlette 路线和 <code>SseServerTransport</code> 或 <code>StreamableHTTPSessionManager</code> . 与 FastMCP :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Need HTTP instead of stdio? With the <code>Server</code> class, you'd wire up Starlette routes and <code>SseServerTransport</code> or <code>StreamableHTTPSessionManager</code>. With FastMCP:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", host="0.0.0.0", port=8000)</code></pre>

## 工具

<p v-pre>差别最显著的地方就是这里。 <code>Server</code> 类需要两个处理器——一个用来描述你的工具(用手写 JSON Schema )，另一个用来按名称发送调用。 FastMCP 既通过从函数签名中获取所有东西来消除两者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is where the difference is most dramatic. The <code>Server</code> class requires two handlers — one to describe your tools (with hand-written JSON Schema) and another to dispatch calls by name. FastMCP eliminates both by deriving everything from your function signature.</p></details>

`python Before testskip`

<pre v-pre><code>import mcp.types as types&#10;from mcp.server import Server&#10;&#10;server = Server("math")&#10;&#10;@server.list_tools()&#10;async def list_tools() -&gt; list[types.Tool]:&#10;    return [&#10;        types.Tool(&#10;            name="add",&#10;            description="Add two numbers",&#10;            inputSchema={&#10;                "type": "object",&#10;                "properties": {&#10;                    "a": {"type": "number"},&#10;                    "b": {"type": "number"},&#10;                },&#10;                "required": ["a", "b"],&#10;            },&#10;        ),&#10;        types.Tool(&#10;            name="multiply",&#10;            description="Multiply two numbers",&#10;            inputSchema={&#10;                "type": "object",&#10;                "properties": {&#10;                    "a": {"type": "number"},&#10;                    "b": {"type": "number"},&#10;                },&#10;                "required": ["a", "b"],&#10;            },&#10;        ),&#10;    ]&#10;&#10;@server.call_tool()&#10;async def call_tool(&#10;    name: str, arguments: dict&#10;) -&gt; list[types.TextContent]:&#10;    if name == "add":&#10;        result = arguments["a"] + arguments["b"]&#10;        return [types.TextContent(type="text", text=str(result))]&#10;    elif name == "multiply":&#10;        result = arguments["a"] * arguments["b"]&#10;        return [types.TextContent(type="text", text=str(result))]&#10;    raise ValueError(f"Unknown tool: {name}")</code></pre>

`python After`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("math")&#10;&#10;@mcp.tool&#10;def add(a: float, b: float) -&gt; float:&#10;    """Add two numbers"""&#10;    return a + b&#10;&#10;@mcp.tool&#10;def multiply(a: float, b: float) -&gt; float:&#10;    """Multiply two numbers"""&#10;    return a * b</code></pre>

<p v-pre>每个 <code>@mcp.tool</code> 函数都是自成一体的：它的名字成为工具名称，它的docstring成为描述，它的类型说明成为 JSON Schema ，它的返回值自动被序列化。 无路可走。 没有计划词典。 没有内容类型的包装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each <code>@mcp.tool</code> function is self-contained: its name becomes the tool name, its docstring becomes the description, its type annotations become the JSON Schema, and its return value is serialized automatically. No routing. No schema dictionaries. No content-type wrappers.</p></details>

### 类型映射

<p v-pre>当将您的 <code>inputSchema</code> 转换为 Python 类型提示时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When converting your <code>inputSchema</code> to Python type hints:</p></details>

<table v-pre><tbody><tr><th>JSON Schema</th><th>Python 类型</th></tr><tr><td><code>&#123;"type": "string"&#125;</code></td><td><code>str</code></td></tr><tr><td><code>&#123;"type": "number"&#125;</code></td><td><code>float</code></td></tr><tr><td><code>&#123;"type": "integer"&#125;</code></td><td><code>int</code></td></tr><tr><td><code>&#123;"type": "boolean"&#125;</code></td><td><code>bool</code></td></tr><tr><td><code>&#123;"type": "array", "items": &#123;"type": "string"&#125;&#125;</code></td><td><code>list[str]</code></td></tr><tr><td><code>&#123;"type": "object"&#125;</code></td><td><code>dict</code></td></tr><tr><td>可选财产(不包含在 <code>required</code> 中)</td><td><code>param: str \| None = None</code></td></tr></tbody></table>

### 返回值

<p v-pre>与 <code>Server</code> 级，工具返回 <code>list[types.TextContent | types.ImageContent | ...]</code> . 在 FastMCP 中，返回平原 Python 值——字符串，数字，dicts，列表，数据类， Pydantic 模型——和序列化都是为您处理的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With the <code>Server</code> class, tools return <code>list[types.TextContent | types.ImageContent | ...]</code>. In FastMCP, return plain Python values — strings, numbers, dicts, lists, dataclasses, Pydantic models — and serialization is handled for you.</p></details>

<p v-pre>对于图像或其他非文本内容， FastMCP 提供帮助者。 <code>Image</code> 取一个文件路径，或用 <code>data=</code> 和 <code>format=</code> 的原始字节：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For images or other non-text content, FastMCP provides helpers. <code>Image</code> takes a file path, or raw bytes with <code>data=</code> and <code>format=</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.utilities.types import Image&#10;&#10;mcp = FastMCP("media")&#10;&#10;@mcp.tool&#10;def latest_chart() -&gt; Image:&#10;    """Return the most recent chart."""&#10;    return Image(path="chart.png")</code></pre>

## 资源

<p v-pre><code>Server</code> 类使用三个处理器来获取资源： <code>list_resources()</code> 将其列举， <code>list_resource_templates()</code> 用于URI模板， <code>read_resource()</code> 用于服务内容——所有内容都使用URI的手动路由。 FastMCP 将所有三个都替换为每个资源装饰。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Server</code> class uses three handlers for resources: <code>list_resources()</code> to enumerate them, <code>list_resource_templates()</code> for URI templates, and <code>read_resource()</code> to serve content — all with manual routing by URI. FastMCP replaces all three with per-resource decorators.</p></details>

`python Before testskip`

<pre v-pre><code>import json&#10;import mcp.types as types&#10;from mcp.server import Server&#10;from pydantic import AnyUrl&#10;&#10;server = Server("data")&#10;&#10;@server.list_resources()&#10;async def list_resources() -&gt; list[types.Resource]:&#10;    return [&#10;        types.Resource(&#10;            uri=AnyUrl("config://app"),&#10;            name="app_config",&#10;            description="Application configuration",&#10;            mimeType="application/json",&#10;        ),&#10;        types.Resource(&#10;            uri=AnyUrl("config://features"),&#10;            name="feature_flags",&#10;            description="Active feature flags",&#10;            mimeType="application/json",&#10;        ),&#10;    ]&#10;&#10;@server.list_resource_templates()&#10;async def list_resource_templates() -&gt; list[types.ResourceTemplate]:&#10;    return [&#10;        types.ResourceTemplate(&#10;            uriTemplate="users://{user_id}/profile",&#10;            name="user_profile",&#10;            description="User profile by ID",&#10;        ),&#10;        types.ResourceTemplate(&#10;            uriTemplate="projects://{project_id}/status",&#10;            name="project_status",&#10;            description="Project status by ID",&#10;        ),&#10;    ]&#10;&#10;@server.read_resource()&#10;async def read_resource(uri: AnyUrl) -&gt; str:&#10;    uri_str = str(uri)&#10;    if uri_str == "config://app":&#10;        return json.dumps({"debug": False, "version": "1.0"})&#10;    if uri_str == "config://features":&#10;        return json.dumps({"dark_mode": True, "beta": False})&#10;    if uri_str.startswith("users://"):&#10;        user_id = uri_str.split("/")[2]&#10;        return json.dumps({"id": user_id, "name": f"User {user_id}"})&#10;    if uri_str.startswith("projects://"):&#10;        project_id = uri_str.split("/")[2]&#10;        return json.dumps({"id": project_id, "status": "active"})&#10;    raise ValueError(f"Unknown resource: {uri}")</code></pre>

`python After`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("data")&#10;&#10;@mcp.resource("config://app", mime_type="application/json")&#10;def app_config() -&gt; str:&#10;    """Application configuration"""&#10;    return json.dumps({"debug": False, "version": "1.0"})&#10;&#10;@mcp.resource("config://features", mime_type="application/json")&#10;def feature_flags() -&gt; str:&#10;    """Active feature flags"""&#10;    return json.dumps({"dark_mode": True, "beta": False})&#10;&#10;@mcp.resource("users://{user_id}/profile")&#10;def user_profile(user_id: str) -&gt; str:&#10;    """User profile by ID"""&#10;    return json.dumps({"id": user_id, "name": f"User {user_id}"})&#10;&#10;@mcp.resource("projects://{project_id}/status")&#10;def project_status(project_id: str) -&gt; str:&#10;    """Project status by ID"""&#10;    return json.dumps({"id": project_id, "status": "active"})</code></pre>

<p v-pre>静态资源和URI模板使用相同的 <code>@mcp.resource</code> 装饰器—— FastMCP 在URI中检测到 <code>&#123;placeholders&#125;</code> ，并自动注册一个模板。 函数参数 <code>user_id</code> 直接映射到 <code>&#123;user_id&#125;</code> 占位符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Static resources and URI templates use the same <code>@mcp.resource</code> decorator — FastMCP detects <code>&#123;placeholders&#125;</code> in the URI and automatically registers a template. The function parameter <code>user_id</code> maps directly to the <code>&#123;user_id&#125;</code> placeholder.</p></details>

## 提示模板

<p v-pre>相同的图案： <code>Server</code> 级使用 <code>list_prompts()</code> 和 <code>get_prompt()</code> ，并带有手动路由。 FastMCP 每时每刻使用一个装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Same pattern: the <code>Server</code> class uses <code>list_prompts()</code> and <code>get_prompt()</code> with manual routing. FastMCP uses one decorator per prompt.</p></details>

`python Before testskip`

<pre v-pre><code>import mcp.types as types&#10;from mcp.server import Server&#10;&#10;server = Server("prompts")&#10;&#10;@server.list_prompts()&#10;async def list_prompts() -&gt; list[types.Prompt]:&#10;    return [&#10;        types.Prompt(&#10;            name="review_code",&#10;            description="Review code for issues",&#10;            arguments=[&#10;                types.PromptArgument(&#10;                    name="code",&#10;                    description="The code to review",&#10;                    required=True,&#10;                ),&#10;                types.PromptArgument(&#10;                    name="language",&#10;                    description="Programming language",&#10;                    required=False,&#10;                ),&#10;            ],&#10;        )&#10;    ]&#10;&#10;@server.get_prompt()&#10;async def get_prompt(&#10;    name: str, arguments: dict[str, str] | None&#10;) -&gt; types.GetPromptResult:&#10;    if name == "review_code":&#10;        code = (arguments or {}).get("code", "")&#10;        language = (arguments or {}).get("language", "")&#10;        lang_note = f" (written in {language})" if language else ""&#10;        return types.GetPromptResult(&#10;            description="Code review prompt",&#10;            messages=[&#10;                types.PromptMessage(&#10;                    role="user",&#10;                    content=types.TextContent(&#10;                        type="text",&#10;                        text=f"Please review this code{lang_note}:\n\n{code}",&#10;                    ),&#10;                )&#10;            ],&#10;        )&#10;    raise ValueError(f"Unknown prompt: {name}")</code></pre>

`python After`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("prompts")&#10;&#10;@mcp.prompt&#10;def review_code(code: str, language: str | None = None) -&gt; str:&#10;    """Review code for issues"""&#10;    lang_note = f" (written in {language})" if language else ""&#10;    return f"Please review this code{lang_note}:\n\n{code}"</code></pre>

<p v-pre>从一个快速函数返回一个 <code>str</code> ，自动将其包成用户消息。 对于多转动提示，返回 a <code>list[Message]</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returning a <code>str</code> from a prompt function automatically wraps it as a user message. For multi-turn prompts, return a <code>list[Message]</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.prompts import Message&#10;&#10;mcp = FastMCP("prompts")&#10;&#10;@mcp.prompt&#10;def debug_session(error: str) -&gt; list[Message]:&#10;    """Start a debugging conversation"""&#10;    return [&#10;        Message(f"I'm seeing this error:\n\n{error}"),&#10;        Message("I'll help you debug that. Can you share the relevant code?", role="assistant"),&#10;    ]</code></pre>

## 请求上下文

<p v-pre><code>Server</code> 类通过 <code>server.request_context</code> 暴露请求上下文，这给你发送通知的原始 <code>ServerSession</code> . FastMCP 将此替换为输入到任何函数中并宣布其为 <code>Context</code> 对象的输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Server</code> class exposes request context through <code>server.request_context</code>, which gives you the raw <code>ServerSession</code> for sending notifications. FastMCP replaces this with a typed <code>Context</code> object injected into any function that declares it.</p></details>

`python Before testskip`

<pre v-pre><code>import mcp.types as types&#10;from mcp.server import Server&#10;&#10;server = Server("worker")&#10;&#10;@server.call_tool()&#10;async def call_tool(name: str, arguments: dict):&#10;    if name == "process_data":&#10;        ctx = server.request_context&#10;        await ctx.session.send_log_message(&#10;            level="info", data="Starting processing..."&#10;        )&#10;        # ... do work ...&#10;        await ctx.session.send_log_message(&#10;            level="info", data="Done!"&#10;        )&#10;        return [types.TextContent(type="text", text="Processed")]</code></pre>

`python After`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP("worker")&#10;&#10;@mcp.tool&#10;async def process_data(ctx: Context) -&gt; str:&#10;    """Process data with progress logging"""&#10;    await ctx.info("Starting processing...")&#10;    # ... do work ...&#10;    await ctx.info("Done!")&#10;    return "Processed"</code></pre>

<p v-pre><code>Context</code> 对象提供日志( <code>ctx.debug()</code> , <code>ctx.info()</code> , <code>ctx.warning()</code> , <code>ctx.error()</code> )，进度报告( <code>ctx.report_progress()</code> )，会话状态，等等。 完整API的上下文请参见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Context</code> object provides logging (<code>ctx.debug()</code>, <code>ctx.info()</code>, <code>ctx.warning()</code>, <code>ctx.error()</code>), progress reporting (<code>ctx.report_progress()</code>), session state, and more. See Context for the full API.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

## 错误

<p v-pre>低级服务器产生的大多数错误随着升起它们的发送而消失： <code>ValueError(f"Unknown tool: &#123;name&#125;")</code> 回落一旦 FastMCP 路由调用就没有必要了，而你函数消息体的一个例外被转换成工具错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most of the errors a low-level server raises disappear with the dispatch that raised them: the <code>ValueError(f"Unknown tool: &#123;name&#125;")</code> fallback is unnecessary once FastMCP routes calls, and an exception from your function body is converted to a tool error for you.</p></details>

<p v-pre>故意协议错误是例外，它们需要小的重写。 v1图案包了一个 <code>ErrorData</code> ，并按位置通过; FastMCP 's <code>McpError</code> 直接取下字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deliberate protocol errors are the exception, and they need a small rewrite. The v1 pattern wrapped an <code>ErrorData</code> and passed it positionally; FastMCP's <code>McpError</code> takes the fields directly:</p></details>

`python testskip`

<pre v-pre><code>from fastmcp.exceptions import McpError&#10;&#10;# Before (SDK v1):&#10;#   raise McpError(ErrorData(code=-32000, message="Upstream unavailable"))&#10;&#10;# After:&#10;raise McpError(code=-32000, message="Upstream unavailable")</code></pre>

<p v-pre>备选的第三个论证 <code>data=</code> ，携带了用来持有的结构化载荷 <code>ErrorData</code> . 抓捕没有改变—— <code>except McpError</code> 仍然在工作， <code>err.error.code</code> 仍然读到代码——所以只有建筑工地需要触摸。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An optional third argument, <code>data=</code>, carries the structured payload <code>ErrorData</code> used to hold. Catching is unchanged — <code>except McpError</code> still works, and <code>err.error.code</code> still reads the code — so only construction sites need touching.</p></details>

## 完整示例

<p v-pre>服务器的完整升级，显示所有部件如何组合：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A full server upgrade, showing how all the pieces fit together:</p></details>

`python Before expandable testskip`

<pre v-pre><code>import asyncio&#10;import json&#10;import mcp.types as types&#10;from mcp.server import Server&#10;from mcp.server.stdio import stdio_server&#10;from pydantic import AnyUrl&#10;&#10;server = Server("demo")&#10;&#10;@server.list_tools()&#10;async def list_tools() -&gt; list[types.Tool]:&#10;    return [&#10;        types.Tool(&#10;            name="greet",&#10;            description="Greet someone by name",&#10;            inputSchema={&#10;                "type": "object",&#10;                "properties": {&#10;                    "name": {"type": "string"},&#10;                },&#10;                "required": ["name"],&#10;            },&#10;        )&#10;    ]&#10;&#10;@server.call_tool()&#10;async def call_tool(name: str, arguments: dict) -&gt; list[types.TextContent]:&#10;    if name == "greet":&#10;        return [types.TextContent(type="text", text=f"Hello, {arguments['name']}!")]&#10;    raise ValueError(f"Unknown tool: {name}")&#10;&#10;@server.list_resources()&#10;async def list_resources() -&gt; list[types.Resource]:&#10;    return [&#10;        types.Resource(&#10;            uri=AnyUrl("info://version"),&#10;            name="version",&#10;            description="Server version",&#10;        )&#10;    ]&#10;&#10;@server.read_resource()&#10;async def read_resource(uri: AnyUrl) -&gt; str:&#10;    if str(uri) == "info://version":&#10;        return json.dumps({"version": "1.0.0"})&#10;    raise ValueError(f"Unknown resource: {uri}")&#10;&#10;@server.list_prompts()&#10;async def list_prompts() -&gt; list[types.Prompt]:&#10;    return [&#10;        types.Prompt(&#10;            name="summarize",&#10;            description="Summarize text",&#10;            arguments=[&#10;                types.PromptArgument(name="text", required=True)&#10;            ],&#10;        )&#10;    ]&#10;&#10;@server.get_prompt()&#10;async def get_prompt(&#10;    name: str, arguments: dict[str, str] | None&#10;) -&gt; types.GetPromptResult:&#10;    if name == "summarize":&#10;        return types.GetPromptResult(&#10;            description="Summarize text",&#10;            messages=[&#10;                types.PromptMessage(&#10;                    role="user",&#10;                    content=types.TextContent(&#10;                        type="text",&#10;                        text=f"Summarize:\n\n{(arguments or {}).get('text', '')}",&#10;                    ),&#10;                )&#10;            ],&#10;        )&#10;    raise ValueError(f"Unknown prompt: {name}")&#10;&#10;async def main():&#10;    async with stdio_server() as (read_stream, write_stream):&#10;        await server.run(&#10;            read_stream, write_stream,&#10;            server.create_initialization_options(),&#10;        )&#10;&#10;asyncio.run(main())</code></pre>

`python After`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("demo")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name"""&#10;    return f"Hello, {name}!"&#10;&#10;@mcp.resource("info://version")&#10;def version() -&gt; str:&#10;    """Server version"""&#10;    return json.dumps({"version": "1.0.0"})&#10;&#10;@mcp.prompt&#10;def summarize(text: str) -&gt; str:&#10;    """Summarize text"""&#10;    return f"Summarize:\n\n{text}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 你得到的是什么? 钱?

<p v-pre>删除处理器机械是立即的回报，但进行这一动作的原因是一旦你的服务器是 FastMCP 服务器，就可以使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deleting the handler machinery is the immediate payoff, but the reason to make this move is what becomes available once your server is a FastMCP server.</p></details>

<p v-pre>服务器组成将一个服务器挂在另一个服务器内部，因此一个表面作为一个单 <code>call_tool</code> 发送器会分解成独立开发并测试的模块。 中件贯穿每一份记录，速率限制，错误处理，以及缓存的请求——交叉的担忧，在低层 <code>Server</code> ，意味着通过每个处理器来线化相同的代码。 代理服务器将一个 FastMCP 服务器置于任何已有的 MCP 服务器前，连接传输，并在你无法控制的后端添加了认证， OpenAPI 集成从一个已经拥有的API规范生成一个完整的服务器。 认证以单一 <code>auth=</code> 供应商身份到达，涵盖代号验证， OAuth ，并命名为 GitHub ,Google,Auth0等供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server composition mounts one server inside another, so a surface that grew unwieldy as a single <code>call_tool</code> dispatch splits into modules developed and tested independently. Middleware runs across every request for logging, rate limiting, error handling, and caching — the cross-cutting concerns that, on the low-level <code>Server</code>, meant threading the same code through every handler. Proxy servers put a FastMCP server in front of any existing MCP server, bridging transports and adding auth to a backend you don't control, and the OpenAPI integration generates an entire server from an API specification you already have. Authentication arrives as a single <code>auth=</code> provider covering token verification, OAuth, and named providers for GitHub, Google, Auth0, and others.</p></details>

[组合服务器](/mcp/fastmcp/servers/composition) · [中间件](/mcp/fastmcp/servers/middleware) · [MCP 代理提供方](/mcp/fastmcp/servers/providers/proxy) · [OpenAPI 集成](/mcp/fastmcp/integrations/openapi) · [身份认证](/mcp/fastmcp/servers/auth/authentication)

<p v-pre>影响您日常工作的变化最可能在于测试。 FastMCP 将一个连接到同一 Python 过程中的服务器对象的客户端船运，因此测试直接调用您的工具——没有子进程，没有 stdio 管道，没有传输站立。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The change most likely to affect your daily work is testing. FastMCP ships a client that connects to a server object in the same Python process, so a test calls your tools directly — no subprocess, no stdio pipes, no transport to stand up.</p></details>

[测试 FastMCP 服务器](/mcp/fastmcp/servers/testing)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
