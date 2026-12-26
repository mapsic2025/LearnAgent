---
title: "从 MCP SDK v2 迁移"
editLink: false
prev: false
next: false
outline: 2
---

# 从 MCP SDK v2 迁移

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-mcp-sdk-v2.mdx) · [中文站对照](https://fastmcp.cn/getting-started/upgrading/from-mcp-sdk-v2)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将基于 MCP Python SDK v2 的 MCPServer 类的服务器移动到 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Move a server built on the MCP Python SDK v2's MCPServer class to FastMCP</p></details>

<p v-pre>如果您的服务器以 <code>from mcp.server.mcpserver import MCPServer</code> 开头，则使用在 <code>mcp</code> 包的v2中引入的高端服务器API. 移到 FastMCP 是一种机械迁移：两个API共享一个血统，所以你的代码大多带有重命名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server starts with <code>from mcp.server.mcpserver import MCPServer</code>, you're using the high-level server API introduced in v2 of the <code>mcp</code> package. Moving to FastMCP is a mechanical migration: the two APIs share a lineage, so most of your code carries over with a rename.</p></details>

`python`

<pre v-pre><code># Before&#10;from mcp.server.mcpserver import MCPServer&#10;&#10;server = MCPServer("my-server")&#10;&#10;@server.tool()&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name"""&#10;    return f"Hello, {name}!"&#10;&#10;# After&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("my-server")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name"""&#10;    return f"Hello, {name}!"</code></pre>

<p v-pre>这相似性不是巧合。 <code>MCPServer</code> 是SDK的继任者 FastMCP 1.0，在SDK v1内部发货的高端服务器; FastMCP 是从同一起点发展而来的独立的框架。 两者都从您的函数签名中得出协议层——类型提示变为 JSON Schema ,docstrings变为描述，返回值被序列化为您。 将它们分开的是范围： <code>MCPServer</code> 是SDK的ergonocation表面在协议之上，而 FastMCP 则基于同样的SDK v2，并添加了服务器在生产中需要的机械——组成，中间软件，代理，认证提供商，工具转换，客户端，以及测试故事。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That resemblance is not a coincidence. <code>MCPServer</code> is the SDK's successor to FastMCP 1.0, the high-level server that shipped inside SDK v1; FastMCP is the standalone framework that grew from the same starting point. Both derive the protocol layer from your function signatures — type hints become JSON Schema, docstrings become descriptions, return values are serialized for you. What separates them is scope: <code>MCPServer</code> is the SDK's ergonomic surface over the protocol, while FastMCP builds on that same SDK v2 and adds the machinery a server needs in production — composition, middleware, proxying, authentication providers, tool transformation, a client, and a testing story.</p></details>

**说明**

<p v-pre>以低级 <code>Server</code> 级为基础? 参见从低级SDK v2升级。 还在SDK v1的 <code>mcp.server.fastmcp.FastMCP</code> 上? 您的升级是一个单一的导入——参见升级从 MCP SDK v1.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Building on the low-level <code>Server</code> class instead? See Upgrading from the Low-Level SDK v2. Still on SDK v1's <code>mcp.server.fastmcp.FastMCP</code>? Your upgrade is a single import — see Upgrading from MCP SDK v1.</p></details>

[从底层 SDK v2 迁移](/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2) · [从 MCP SDK v1 迁移](/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v1)

<p v-pre><code>Prompt description="Copy this prompt into any LLM along with your server code to get automated upgrade guidance."</code></p>

<p v-pre>您正在将一个 MCP 服务器从 MCP Python SDK v2 的高等级 <code>MCPServer</code> 类 ( <code>mcp.server.mcpserver</code> ) 迁移到 FastMCP 4. 两个API是近亲，所以大多数都是机械重命名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You are migrating an MCP server from the MCP Python SDK v2's high-level <code>MCPServer</code> class (<code>mcp.server.mcpserver</code>) to FastMCP 4. The two APIs are close relatives, so most of this is mechanical renaming.</p></details>

<p v-pre>First, getting https://gofastmcp.com/getting-started/upgrading/from-mcp-sdk-v2 ——它携带了完整的绘图表和下面所有东西的前后代码。 找 https://gofastmcp.com 指向者不覆盖的任何东西。 不要发明一个 FastMCP API，你还没有在文档中确认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FIRST, fetch https://gofastmcp.com/getting-started/upgrading/from-mcp-sdk-v2 — it carries the full mapping table and before-and-after code for everything below. Fetch https://gofastmcp.com for anything the guide doesn't cover. Do not invent a FastMCP API you have not confirmed in the docs.</p></details>

<p v-pre>然后通过提供代码来查找每个代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then work through the provided code looking for each of these.</p></details>

<p v-pre>IMPORTS AND CONSTRUCTION</p>

<p v-pre>- <code>MCPServer</code> ，以及 <code>Context</code> , <code>Image</code> , <code>Audio</code> , <code>Message</code> 从 <code>mcp.server.mcpserver</code> 进口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPServer</code>, and <code>Context</code>, <code>Image</code>, <code>Audio</code>, <code>Message</code> imported from <code>mcp.server.mcpserver</code></p></details>

<p v-pre>- <code>mcp_types</code> 进口——这些是UNCHANGED. FastMCP 4 建立在相同的SDK v2上，所以别管他们，说吧。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_types</code> imports — these are UNCHANGED. FastMCP 4 builds on the same SDK v2, so leave them alone and say so.</p></details>

<p v-pre>DECORATORS</p>

<p v-pre>- <code>@server.tool()</code> , <code>@server.prompt()</code> —— FastMCP 取赤 <code>@mcp.tool</code> / <code>@mcp.prompt</code> (仍接受所称形式).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>@server.tool()</code>, <code>@server.prompt()</code> — FastMCP takes a bare <code>@mcp.tool</code> / <code>@mcp.prompt</code> (and still accepts the called form)</p></details>

<p v-pre>- <code>@server.resource(...)</code>, <code>@server.completion()</code>, <code>@server.custom_route(...)</code></p>

<p v-pre>TRANSPORT</p>

<p v-pre>- <code>run(transport="streamable-http")</code> — FastMCP 将这种传输命名为"http"(意为"电源").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run(transport="streamable-http")</code> — FastMCP names this transport "http"</p></details>

<p v-pre>- <code>streamable_http_app()</code>, <code>sse_app()</code></p>

<p v-pre>CONSTRUCTOR ARGUMENTS THAT DO NOT CARRY OVER</p>

<p v-pre>- <code>debug=</code>, <code>log_level=</code></p>

<p v-pre>- <code>warn_on_duplicate_tools=</code> / <code>_resources=</code> / <code>_prompts=</code></p>

<p v-pre>- <code>dependencies=</code></p>

<p v-pre>- <code>title=</code>, <code>description=</code></p>

<p v-pre>- <code>token_verifier=</code> , <code>auth_server_provider=</code> , <code>auth=AuthSettings(...)</code> —— FastMCP 将所有三个合并为一个 <code>auth=</code> 提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_verifier=</code>, <code>auth_server_provider=</code>, <code>auth=AuthSettings(...)</code> — FastMCP consolidates all three into one <code>auth=</code> provider</p></details>

<p v-pre>- <code>cache_hints=</code></p>

<p v-pre>- <code>extensions=</code></p>

<p v-pre>- <code>tools=[...]</code> (稀有——SDK的 <code>Tool</code> 类型不导出): FastMCP 取纯调值，所以通过其中任何一种提升的函数通过 TypeError，除了 <code>auth=</code> :关键词存活，一个SDK <code>AuthSettings</code> 值在稍后失效，服务器构建其HTTP app时有一个 AtprojectError. 只有 <code>debug=</code> 和 <code>log_level=</code> 获得一个给替换命名的错误。 <code>name</code> , <code>version</code> , <code>instructions</code> , <code>icons</code> , <code>website_url</code> , <code>lifespan</code> , <code>resource_security</code> , <code>request_state_security</code> 结转不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tools=[...]</code> (rare — the SDK's <code>Tool</code> type is not exported): FastMCP takes plain callables, so pass the underlying functions Passing any of these raises TypeError, except <code>auth=</code>: the keyword survives, and an SDK <code>AuthSettings</code> value fails later, with an AttributeError when the server builds its HTTP app. Only <code>debug=</code> and <code>log_level=</code> get an error naming the replacement. <code>name</code>, <code>version</code>, <code>instructions</code>, <code>icons</code>, <code>website_url</code>, <code>lifespan</code>, <code>resource_security</code>, and <code>request_state_security</code> carry over unchanged.</p></details>

<p v-pre>ContexT—这十种属性在 FastMCP 上下文上并不存在，并且如果您只交换导入的话，则会提高属性错误：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CONTEXT — these ten properties do NOT exist on FastMCP's Context and raise AttributeError if you only swap the import:</p></details>

<p v-pre>- <code>ctx.mcp_server</code> → <code>ctx.fastmcp</code></p>

<p v-pre>- <code>ctx.headers</code> − <code>get_http_headers()</code> 从 <code>fastmcp.server.dependencies</code> (一种功能，而不是财产)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.headers</code> → <code>get_http_headers()</code> from <code>fastmcp.server.dependencies</code> (a function, not a property)</p></details>

<p v-pre>- <code>ctx.protocol_version</code> → <code>ctx.request_context.protocol_version</code></p>

<p v-pre>- <code>ctx.client_capabilities</code> – 读下来 <code>ctx.session</code> / <code>ctx.request_context</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.client_capabilities</code> → read it off <code>ctx.session</code> / <code>ctx.request_context</code></p></details>

<p v-pre>- <code>ctx.notify_tools_changed()</code> , <code>notify_resources_changed()</code> , <code>notify_prompts_changed()</code> , <code>notify_resource_updated()</code> + <code>ctx.send_notification(...)</code> 与匹配的 <code>mcp_types</code> 通知。 FastMCP 当组件通过 <code>ctx.enable_components</code> / <code>ctx.disable_components</code> 改变可见度时，会为您发布列表中修改的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.notify_tools_changed()</code>, <code>notify_resources_changed()</code>, <code>notify_prompts_changed()</code>, <code>notify_resource_updated()</code> → <code>ctx.send_notification(...)</code> with the matching <code>mcp_types</code> notification. FastMCP emits the list-changed ones for you when components change visibility through <code>ctx.enable_components</code> / <code>ctx.disable_components</code>.</p></details>

<p v-pre>- <code>ctx.elicit_url</code> ——与 <code>ctx.elicit</code> 不同(一种是形式诱导，具有不同的签名和电线行为). URL流在原始会话上作为 <code>ctx.session.elicit_url(...)</code> 存活下来——使用这个而不是删除一个 OAuth 或支付交接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.elicit_url</code> → not the same thing as <code>ctx.elicit</code> (that one is form elicitation, with a different signature and wire behavior). The URL flow survives on the raw session as <code>ctx.session.elicit_url(...)</code> — use that rather than deleting an OAuth or payment handoff.</p></details>

<p v-pre>- <code>ctx.close_standalone_sse_stream</code> –没有公用 FastMCP 等效，和不在 <code>ctx.request_context</code> 上。 标为用户。 这四个都存在，但有不同签名，所以一个光输入互换编译，然后在运行时失败：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.close_standalone_sse_stream</code> → no public FastMCP equivalent, and NOT on <code>ctx.request_context</code>. Flag it for the user. These four exist on both but with DIFFERENT signatures, so a bare import swap compiles and then fails at runtime:</p></details>

<p v-pre>- <code>ctx.log(level, data)</code> – <code>ctx.log(message, level=...)</code> —第一个立场论点是现在的信息，而不是级别。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.log(level, data)</code> → <code>ctx.log(message, level=...)</code> — the first positional argument is now the message, not the level</p></details>

<p v-pre>- <code>ctx.info(data)</code> / <code>debug</code> / <code>warning</code> / <code>error</code> ~这些取 <code>message</code> 作为弦，SDK接受任何JSON的可串行 <code>data</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.info(data)</code> / <code>debug</code> / <code>warning</code> / <code>error</code> → these take <code>message</code> as a string, where the SDK accepted any JSON-serializable <code>data</code></p></details>

<p v-pre>- <code>ctx.elicit(message, schema=Model)</code> – <code>ctx.elicit(message, response_type=Model)</code> — 关键词被重新命名了</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.elicit(message, schema=Model)</code> → <code>ctx.elicit(message, response_type=Model)</code> — the keyword was renamed</p></details>

<p v-pre>- <code>ctx.read_resource(uri)</code> → 仍然需要URI，但返回一个其载荷在 <code>.contents</code> 以下的 <code>ResourceResult</code> ,SDK在那里直接返回了可移动的内容对象。 需要更新的代码，用于重置或索引返回值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.read_resource(uri)</code> → still takes a URI, but returns a <code>ResourceResult</code> whose payload is under <code>.contents</code>, where the SDK returned an iterable of content objects directly. Code that iterates or indexes the return value needs updating.</p></details>

<p v-pre>真正不变的有： <code>report_progress</code> , <code>request_id</code> , <code>client_id</code> , <code>input_responses</code> , <code>request_state</code> , <code>close_sse_stream</code> , <code>session</code> , <code>request_context</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Genuinely unchanged: <code>report_progress</code>, <code>request_id</code>, <code>client_id</code>, <code>input_responses</code>, <code>request_state</code>, <code>close_sse_stream</code>, <code>session</code>, and <code>request_context</code>.</p></details>

<p v-pre>RESOLVERS——不是重命名的部分，所以先检查一下</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RESOLVERS — the one part that is not a rename, so check for it first</p></details>

<p v-pre>- 任何 <code>Annotated[T, Resolve(fn)]</code> 参数，和它的解决者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- any <code>Annotated[T, Resolve(fn)]</code> parameter, and the resolvers behind it</p></details>

<p v-pre>- 解析器返回 <code>Elicit[...]</code> , <code>Sample</code> ，或 <code>ListRoots</code> FastMCP 没有解析器注入，但基础请求以不同的形式存活：在现代连接 <code>Elicit</code> , <code>Sample</code> ，和 <code>ListRoots</code> 都骑着守备模式，工具返回一个 <code>InputRequiredResult</code> ，客户端在下一个调用中回答。 不要告诉用户这些能力完全没有。 标注每个具有向导人人均能力推理的解析器(服务器侧LLM调用通常比守路采样要好;根通常作为普通工具参数最简单)，而不是选择自己重写。 也注意到解析参数被隐藏在工具的输入子计划上，因此用普通的参数来取代它会改变子客户端所看到的子计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- resolvers returning <code>Elicit[...]</code>, <code>Sample</code>, or <code>ListRoots</code> FastMCP has no resolver injection, but the underlying requests survive in a different shape: on a modern connection <code>Elicit</code>, <code>Sample</code>, and <code>ListRoots</code> all ride the guard pattern, where the tool returns an <code>InputRequiredResult</code> and the client answers on the next call. Do not tell the user these capabilities are simply unavailable. Flag every resolver with the guide's per-capability reasoning (server-side LLM call is usually better than guard-routed sampling; roots are often simplest as ordinary tool arguments) rather than picking a rewrite yourself. Also note that a resolved parameter is hidden from the tool's input schema, so replacing it with an ordinary argument changes the schema clients see.</p></details>

<p v-pre>对于找到的每个项目，请显示原代码，名称更改，并从指南中给出等值的 FastMCP . 点出你找不到的而不是发明的有文件证明的替代品</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each item found, show the original code, name what changed, and give the FastMCP equivalent from the guide. Call out anything you could not find a documented replacement for instead of inventing one.</p></details>

## 安装

<p v-pre>FastMCP 4 是一个稳定的释放：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 is a stable release:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp&gt;=4"</code></pre>

<p v-pre><code>fastmcp</code> 套件依赖同版本的 <code>fastmcp-slim</code> ;两者都解决在一起，没有额外的限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp</code> package depends on <code>fastmcp-slim</code> at the same version; both resolve together with no extra constraints.</p></details>

<p v-pre>FastMCP 4 取决于 MCP SDK v2，所以你已经没有从 <code>mcp_types</code> 移动中导入任何内容了。 这是在这个版本中迁移的实际好处，而不是更早的版本：你和 FastMCP 处于同一个协议层，有相同的蛇_案例字段名称和相同的类型包，因此迁移只触及服务器API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 depends on the MCP SDK v2, so nothing you already import from <code>mcp_types</code> moves. That is the practical benefit of migrating at this version rather than an earlier one: you and FastMCP are on the same protocol layer, with the same snake_case field names and the same type package, so the migration touches only the server API.</p></details>

## 机械部分

<p v-pre>作品多为改名。 本表覆盖一个典型的 <code>MCPServer</code> 服务器触摸的表面：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most of the work is renaming. This table covers the surfaces a typical <code>MCPServer</code> server touches:</p></details>

<table v-pre><tbody><tr><th>MCP SDK v2 (英语).</th><th>FastMCP</th></tr><tr><td><code>from mcp.server.mcpserver import MCPServer</code></td><td><code>from fastmcp import FastMCP</code></td></tr><tr><td><code>from mcp.server.mcpserver import Context</code></td><td><code>from fastmcp import Context</code></td></tr><tr><td><code>from mcp.server.mcpserver import Image, Audio</code></td><td><code>from fastmcp.utilities.types import Image, Audio</code></td></tr><tr><td><code>from mcp.server.mcpserver.prompts.base import Message</code></td><td><code>from fastmcp.prompts import Message</code></td></tr><tr><td><code>@server.tool()</code></td><td><code>@mcp.tool</code></td></tr><tr><td><code>@server.prompt()</code></td><td><code>@mcp.prompt</code></td></tr><tr><td><code>@server.resource("uri://x")</code></td><td><code>@mcp.resource("uri://x")</code></td></tr><tr><td><code>@server.completion()</code></td><td><code>@mcp.completion</code></td></tr><tr><td><code>@server.custom_route(path, methods)</code></td><td><code>@mcp.custom_route(path, methods)</code></td></tr><tr><td><code>server.run(transport="streamable-http")</code></td><td><code>mcp.run(transport="http")</code></td></tr><tr><td><code>server.streamable_http_app()</code></td><td><code>mcp.http_app()</code></td></tr><tr><td><code>server.sse_app()</code></td><td><code>mcp.http_app(transport="sse")</code></td></tr><tr><td><code>ctx.mcp_server</code></td><td><code>ctx.fastmcp</code></td></tr><tr><td><code>ctx.headers</code></td><td><code>get_http_headers()</code> 发自 <code>fastmcp.server.dependencies</code></td></tr><tr><td><code>ctx.protocol_version</code></td><td><code>ctx.request_context.protocol_version</code></td></tr><tr><td><code>ctx.client_capabilities</code></td><td>读下来 <code>ctx.session</code></td></tr><tr><td><code>from mcp_types import X</code></td><td>不变</td></tr></tbody></table>

<p v-pre>其中两句各值一句。 装饰器失去括号： <code>MCPServer</code> 需要 <code>@server.tool()</code> ，并举起 <code>TypeError</code> ，告诉你如果写 <code>@server.tool</code> ，而 FastMCP 接受两种形式，因此 <code>@mcp.tool</code> 是平庸的拼写， <code>@mcp.tool()</code> 如果不愿触碰每行，则继续工作。 而流式HTTP传输在 FastMCP 中被命名为 <code>"http"</code> ，而不是 <code>"streamable-http"</code> ——传输方式相同， <code>mcp.run()</code> 仍然默认为 stdio .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two of these are worth a sentence each. The decorators lose their parentheses: <code>MCPServer</code> required <code>@server.tool()</code> and raised a <code>TypeError</code> telling you so if you wrote <code>@server.tool</code>, while FastMCP accepts both forms, so <code>@mcp.tool</code> is the idiomatic spelling and <code>@mcp.tool()</code> keeps working if you'd rather not touch every line. And the streamable HTTP transport is named <code>"http"</code> in FastMCP rather than <code>"streamable-http"</code> — the transport is the same, and <code>mcp.run()</code> still defaults to stdio.</p></details>

<p v-pre>这里有一个完整的服务器在前后。 逻辑中没有任何变化：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is a complete server before and after. Nothing in the logic changes:</p></details>

`python Before`

<pre v-pre><code>import json&#10;from mcp.server.mcpserver import MCPServer, Context&#10;&#10;server = MCPServer("demo")&#10;&#10;@server.tool()&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name"""&#10;    return f"Hello, {name}!"&#10;&#10;@server.tool()&#10;async def process(items: list[str], ctx: Context) -&gt; str:&#10;    """Process a batch of items"""&#10;    for i, item in enumerate(items):&#10;        await ctx.report_progress(i, len(items))&#10;    return f"Processed {len(items)} items"&#10;&#10;@server.resource("config://app", mime_type="application/json")&#10;def app_config() -&gt; str:&#10;    """Application configuration"""&#10;    return json.dumps({"debug": False})&#10;&#10;@server.resource("users://{user_id}/profile")&#10;def profile(user_id: str) -&gt; str:&#10;    """User profile by ID"""&#10;    return json.dumps({"id": user_id})&#10;&#10;@server.prompt()&#10;def summarize(text: str) -&gt; str:&#10;    """Summarize text"""&#10;    return f"Summarize:\n\n{text}"&#10;&#10;if __name__ == "__main__":&#10;    server.run(transport="streamable-http")</code></pre>

`python After`

<pre v-pre><code>import json&#10;from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP("demo")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name"""&#10;    return f"Hello, {name}!"&#10;&#10;@mcp.tool&#10;async def process(items: list[str], ctx: Context) -&gt; str:&#10;    """Process a batch of items"""&#10;    for i, item in enumerate(items):&#10;        await ctx.report_progress(i, len(items))&#10;    return f"Processed {len(items)} items"&#10;&#10;@mcp.resource("config://app", mime_type="application/json")&#10;def app_config() -&gt; str:&#10;    """Application configuration"""&#10;    return json.dumps({"debug": False})&#10;&#10;@mcp.resource("users://{user_id}/profile")&#10;def profile(user_id: str) -&gt; str:&#10;    """User profile by ID"""&#10;    return json.dumps({"id": user_id})&#10;&#10;@mcp.prompt&#10;def summarize(text: str) -&gt; str:&#10;    """Summarize text"""&#10;    return f"Summarize:\n\n{text}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http")</code></pre>

## 构造参数

<p v-pre><code>FastMCP()</code> 描述你的服务器的身份和行为;如何部署它由你服务时决定。 几个 <code>MCPServer</code> 构造者论证相应移动。 每个都提出一个 <code>TypeError</code> 而不是被默默忽略，但只有 <code>debug=</code> 和 <code>log_level=</code> 得到一个给替换命名的错误;其余的失败则有一个通用的"意外关键词参数"，所以使用下表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FastMCP()</code> describes your server's identity and behavior; how it gets deployed is decided when you serve it. Several <code>MCPServer</code> constructor arguments move accordingly. Each raises a <code>TypeError</code> rather than being silently ignored, but only <code>debug=</code> and <code>log_level=</code> get an error naming the replacement; the rest fail with a generic "unexpected keyword argument", so use the table below.</p></details>

<p v-pre><code>name</code> , <code>version</code> , <code>instructions</code> , <code>icons</code> , <code>website_url</code> , <code>lifespan</code> , <code>resource_security</code> , <code>request_state_security</code> 都是指他们以前的意思。 剩下的地图是这样的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>name</code>, <code>version</code>, <code>instructions</code>, <code>icons</code>, <code>website_url</code>, <code>lifespan</code>, <code>resource_security</code>, and <code>request_state_security</code> all mean what they meant before. The rest map like this:</p></details>

<table v-pre><tbody><tr><th><code>MCPServer(...)</code></th><th>FastMCP</th></tr><tr><td><code>debug=True</code></td><td><code>FASTMCP_DEBUG</code> 环境变量</td></tr><tr><td><code>log_level="DEBUG"</code></td><td><code>run_http_async(log_level=...)</code> 或 <code>FASTMCP_LOG_LEVEL</code></td></tr><tr><td><code>warn_on_duplicate_tools</code>, <code>_resources</code>, <code>_prompts</code></td><td>单曲 <code>on_duplicate=</code></td></tr><tr><td><code>dependencies=[...]</code></td><td>a <code>fastmcp.json</code> 配置文件</td></tr><tr><td><code>title=</code>, <code>description=</code></td><td><code>instructions=</code></td></tr><tr><td><code>tools=[Tool, ...]</code></td><td><code>tools=[callable, ...]</code> ，或 FastMCP 己方 <code>Tool</code></td></tr><tr><td><code>resources=[Resource, ...]</code></td><td>没有构造关键词——有 <code>@mcp.resource</code> 或 <code>mcp.add_resource()</code> 的注册符</td></tr><tr><td><code>subscriptions=&lt;SubscriptionBus&gt;</code></td><td>无对应内容——见下文</td></tr><tr><td><code>token_verifier=</code>, <code>auth_server_provider=</code>, <code>auth=AuthSettings(...)</code></td><td>单一 <code>auth=</code> 供应商</td></tr><tr><td><code>cache_hints=&#123;...&#125;</code></td><td><code>cache_ttl=</code>, <code>cache_scope=</code></td></tr><tr><td><code>extensions=[...]</code></td><td><code>mcp.add_extension(...)</code></td></tr><tr><td><code>middleware=[ServerMiddleware, ...]</code></td><td><code>middleware=[Middleware, ...]</code> — 相同关键词，不同类</td></tr></tbody></table>

<p v-pre><code>middleware=</code> 是最有可能被误认为重命名的行。 两种构造器都采用 <code>middleware=</code> 序列，但 <code>MCPServer</code> 想要SDK的 <code>ServerMiddleware</code> ——一个钩子包每条原始 JSON-RPC 消息——而 FastMCP 想要自己的 <code>Middleware</code> ，它在同一消息级别传球的顶端增加了打入的per-operation hooks( <code>on_call_tool</code> , <code>on_list_tools</code> ，其余). 保存关键字和交换基类是迁移;参见Middleware.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>middleware=</code> is the row most likely to be mistaken for a rename. Both constructors take a <code>middleware=</code> sequence, but an <code>MCPServer</code> wants the SDK's <code>ServerMiddleware</code> — one hook wrapping every raw JSON-RPC message — while FastMCP wants its own <code>Middleware</code>, which adds typed per-operation hooks (<code>on_call_tool</code>, <code>on_list_tools</code>, and the rest) on top of the same message-level pass. Keeping the keyword and swapping the base class is the migration; see Middleware.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre>认证是其中最大的，它巩固而不是移动。 <code>MCPServer</code> 公开SDK的原始认证管道——一个符号验证器，一个授权服务器提供商，和一个 <code>AuthSettings</code> 对象，分别配置。 FastMCP 需要1 <code>auth=</code> 装有整个配置的供应商，以及常见情况的船舶供应商： <code>JWTVerifier</code> 用于验证您已经签发的令牌， <code>RemoteAuthProvider</code> 用于授权给外部授权服务器， <code>OAuthProxy</code> 用于包装一个没有动态客户注册的供应商， 并命名为 GitHub ,Google,Auth0,Keycloak,WorkOS等供应商。 见证证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication is the largest of these, and it consolidates rather than moves. <code>MCPServer</code> exposes the SDK's raw auth plumbing — a token verifier, an authorization-server provider, and an <code>AuthSettings</code> object, configured separately. FastMCP takes one <code>auth=</code> provider that carries the whole configuration, and ships providers for the common cases: <code>JWTVerifier</code> for validating tokens you already issue, <code>RemoteAuthProvider</code> for delegating to an external authorization server, <code>OAuthProxy</code> for wrapping a provider that lacks Dynamic Client Registration, and named providers for GitHub, Google, Auth0, Keycloak, WorkOS, and others. See Authentication.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

<p v-pre>两行值得在删除辩词前阅读。 <code>resources=</code> 没有构造器等效，因此预建的 <code>Resource</code> 对象需要通过 <code>@mcp.resource</code> 或 <code>mcp.add_resource()</code> 注册，而代之以——悄悄地将关键词放下，用它来降低资源。 而 <code>subscriptions=</code> ，一个 <code>MCPServer</code> 用来插入外部的酒吧/子总线，这样资源更新通知可以到达跨复制品的客户，完全没有 FastMCP 等效。 依赖它的多replica部署应该确认它在迁移前可以没有交叉replica订阅扇形而活，因为机械重命名可以消除该行为而没有任何错误警告你。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two rows are worth reading before you delete the argument. <code>resources=</code> has no constructor equivalent, so pre-built <code>Resource</code> objects need registering through <code>@mcp.resource</code> or <code>mcp.add_resource()</code> instead — dropping the keyword silently drops the resources with it. And <code>subscriptions=</code>, which an <code>MCPServer</code> uses to plug in an external pub/sub bus so resource-update notifications reach clients across replicas, has no FastMCP equivalent at all. A multi-replica deployment that relies on it should confirm it can live without cross-replica subscription fan-out before migrating, because a mechanical rename removes that behavior without any error to warn you.</p></details>

### 服务HTTP

<p v-pre>Renamining <code>streamable_http_app()</code> 至 <code>http_app()</code> 仅是机械化的，用于无论据的调用。 关键词被重新命名并重新组合，因此一个现有的调用符参数 <code>http_app()</code> 不接受：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Renaming <code>streamable_http_app()</code> to <code>http_app()</code> is only mechanical for a call with no arguments. The keywords were renamed and regrouped, so an existing call carries arguments <code>http_app()</code> does not accept:</p></details>

<table v-pre><tbody><tr><th>SDK v2 数据</th><th>FastMCP</th></tr><tr><td><code>streamable_http_app(streamable_http_path=...)</code></td><td><code>http_app(path=...)</code></td></tr><tr><td><code>sse_app(sse_path=...)</code></td><td><code>http_app(path=..., transport="sse")</code></td></tr><tr><td><code>sse_app(message_path=...)</code></td><td>无对等</td></tr><tr><td><code>sse_app(max_request_body_size=...)</code>, <code>max_sessions=</code></td><td>无对等</td></tr><tr><td><code>transport_security=TransportSecuritySettings(...)</code></td><td><code>host_origin_protection=</code>, <code>allowed_hosts=</code>, <code>allowed_origins=</code></td></tr><tr><td><code>host=...</code></td><td>转至 <code>mcp.run(host=...)</code> 转而</td></tr></tbody></table>

<p v-pre><code>json_response</code> , <code>stateless_http</code> , <code>event_store</code> , <code>retry_interval</code> , <code>session_idle_timeout</code> , <code>max_request_body_size</code> 保留他们的名字。 参见为主机和源设置部署 HTTP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>json_response</code>, <code>stateless_http</code>, <code>event_store</code>, <code>retry_interval</code>, <code>session_idle_timeout</code>, and <code>max_request_body_size</code> keep their names. See Deploying HTTP servers for the host and origin settings.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

### 更严格的参数

<p v-pre>一种行为改变在重命名后存活下来，在迁移之前值得知道。 <code>MCPServer</code> 绑定它所识别的论据，忽略其余的，所以一个带有意外密钥的调用成功。 FastMCP 在每个生成的计数器上声明 <code>"additionalProperties": false</code> 并强制执行，所以同一调数失败：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One behavior change survives the rename and is worth knowing before you migrate. <code>MCPServer</code> binds the arguments it recognizes and ignores the rest, so a call carrying an unexpected key succeeds. FastMCP declares <code>"additionalProperties": false</code> on every generated schema and enforces it, so the same call fails:</p></details>

`python testskip`

<pre v-pre><code># Against MCPServer: succeeds, "extra" ignored.&#10;# Against FastMCP:   raises, "extra" is not a parameter of greet().&#10;await client.call_tool("greet", {"name": "World", "extra": "surprise"})</code></pre>

<p v-pre>对于大多数服务器来说，这是一个不费钱的改进——一个发送你工具从未读过过的密钥的调用者已经是一个错误。 关键是，你的机队中一个客户端会通过额外的元数据与真正的论据，因为那些调用开始失败当你迁移的时刻。 接受附加参数作为可选参数，如果需要保持它们的工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For most servers this is an improvement that costs nothing — a caller sending keys your tool never reads was already a bug. It matters if a client in your fleet passes extra metadata alongside real arguments, since those calls start failing the moment you migrate. Accept the extras explicitly as optional parameters if you need to keep them working.</p></details>

## 请求输入

<p v-pre>这是迁移中一个不是重命名的部分，所以如果工具使用解析器，请在开始前读取它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the one part of the migration that is not a rename, so read it before you start if your tools use resolvers.</p></details>

<p v-pre><code>MCPServer</code> 通过依赖注入解析器向客户端询问事物。 一个工具参数附加注释 <code>Annotated[T, Resolve(fn)]</code> 在工具体前通过运行 <code>fn</code> 来填充，解析器可以返回请求标记—— <code>Elicit[T]</code> ，要求用户， <code>Sample</code> 借客户端的模型，. <code>ListRoots</code> 获取其根基——无论在哪个协议时代，这个框架都变成了正确的线交互：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>MCPServer</code> asks the client for things through dependency-injection resolvers. A tool parameter annotated <code>Annotated[T, Resolve(fn)]</code> is filled by running <code>fn</code> before the tool body, and the resolver can return a request marker — <code>Elicit[T]</code> to ask the user, <code>Sample</code> to borrow the client's model, <code>ListRoots</code> to fetch its roots — which the framework turns into the right wire interaction for whichever protocol era the connection negotiated:</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;from pydantic import BaseModel&#10;from mcp.server.mcpserver import MCPServer, Resolve, Elicit&#10;&#10;server = MCPServer("booking")&#10;&#10;&#10;class Destination(BaseModel):&#10;    destination: str&#10;&#10;&#10;def ask_destination() -&gt; Elicit[Destination]:&#10;    return Elicit("Where would you like to fly?", Destination)&#10;&#10;&#10;@server.tool()&#10;def book_flight(dest: Annotated[Destination, Resolve(ask_destination)]) -&gt; str:&#10;    """Book a flight"""&#10;    return f"Booked to {dest.destination}"</code></pre>

<p v-pre>FastMCP 没有对应的注释，它使协议时代变得明确而非隐藏。 换什么取决于客户在哪个时代说话</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP has no equivalent annotation, and it makes the protocol era explicit instead of hiding it. Which replacement you want depends on which era your clients speak.</p></details>

<p v-pre>在握手时代连接( 2025-11-25 )上，一个运行的工具直接用 <code>ctx.elicit()</code> 询问用户，调用块直到答案到达。 解析器返回一个值或中止了调用， <code>ctx.elicit()</code> 将结果交给分支，因此拒绝和取消成为了工具本身的答案：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On handshake-era connections (≤ 2025-11-25), a running tool asks the user directly with <code>ctx.elicit()</code>, and the call blocks until the answer arrives. Where the resolver returned a value or aborted the call, <code>ctx.elicit()</code> hands you the outcome to branch on, so declining and cancelling become cases your tool answers for itself:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP("booking")&#10;&#10;&#10;@mcp.tool&#10;async def book_flight(ctx: Context) -&gt; str:&#10;    """Book a flight"""&#10;    result = await ctx.elicit("Where would you like to fly?", response_type=str)&#10;    if result.action == "accept":&#10;        return f"Booked to {result.data}"&#10;    return "Booking cancelled"</code></pre>

<p v-pre>在现代协议( 2026-07-28 )上，服务器启动的请求从线上消失，因此一个工具通过*返回*来询问需要什么描述。 客户端回答并再次用附答调用工具，工具从顶端重运行。 这也是安全模式，它读取了答案 <code>ctx.input_responses</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the modern protocol (2026-07-28), server-initiated requests are gone from the wire, so a tool asks by *returning* a description of what it needs. The client answers and calls the tool again with the answer attached, and the tool re-runs from the top. This is the guard pattern, and it reads the answers off <code>ctx.input_responses</code>.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

<p v-pre>两者在时代分双向： <code>ctx.elicit()</code> 在现代连接上提升，在握手上提升一个守护结果。 必须在 <code>ctx.request_context.protocol_version</code> 上为两分支服务的服务器。 见以利利支两形并立。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The two are era-gated in both directions: <code>ctx.elicit()</code> raises on a modern connection, and a guard result raises on a handshake one. A server that must serve both branches on <code>ctx.request_context.protocol_version</code>. See Elicitation for both shapes side by side.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

<p v-pre>返回 <code>Sample</code> 或 <code>ListRoots</code> 的解脱者没有*注入*等效—— FastMCP 没有 <code>ctx.sample()</code> 或 <code>ctx.list_roots()</code> ——但根本请求存活下来，所以这是形状的改变，而不是能力的丧失。 在现代连接上，既骑着与诱导相同的护卫模式：工具返回一个 <code>InputRequiredResult</code> 描述采样或根请求，客户端在下一个调用中回答。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolvers that return <code>Sample</code> or <code>ListRoots</code> have no *injected* equivalent — FastMCP has no <code>ctx.sample()</code> or <code>ctx.list_roots()</code> — but the underlying request survives, so this is a change of shape rather than a loss of capability. On a modern connection both ride the same guard pattern as elicitation: the tool returns an <code>InputRequiredResult</code> describing the sampling or roots request, and the client answers on the next call.</p></details>

<p v-pre>想要的形状因能力而异。 对于根，卫道是自然的替代，因为一回合买下整个答案——而把路径当作普通的工具参数，只要调用者能提供，仍然比较简单。 对于生成，更喜欢用自己的API密钥从服务器中调用 LLM:您的工具然后对每个客户端都表现相同，包括从未执行过采样的众多，并且避免每生成一步支付一个完整的请求-响应周期。 使用*caller的*型号时到达安全路线，是具体的点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Which shape you want differs by capability. For roots, the guard route is the natural replacement, since one round buys the whole answer — and taking the paths as ordinary tool arguments is simpler still whenever the caller can supply them. For generation, prefer calling an LLM from your server with your own API key: your tool then behaves identically for every client, including the many that never implemented sampling, and you avoid paying a full request-response cycle per generation step. Reach for the guard route when using the *caller's* model is specifically the point.</p></details>

[采样](/mcp/fastmcp/servers/sampling)

<p v-pre>重写时，一个计划细节很容易被错过。 解析参数从未出现在工具的输入方案—— <code>book_flight</code> 以上广告中，根本没有任何参数。 当用一个明确的工具参数替换解析器时，客户端看到的计数器会获得一个字段，这个字段通常是你想要的，但会明显改变工具的合同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One schema detail is easy to miss during the rewrite. A resolved parameter never appears in the tool's input schema — <code>book_flight</code> above advertises no arguments at all. When you replace a resolver with an explicit tool argument, the schema the client sees gains a field, which is usually what you want but is a visible change to your tool's contract.</p></details>

## 你得到的是什么? 钱?

<p v-pre>迁都为彼所坐而得功德。 FastMCP 是一个框架而不是协议表面，这些是最常激发动作的能力：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The migration is worth doing for what sits on the other side of it. FastMCP is a framework rather than a protocol surface, and these are the capabilities that most often motivate the move:</p></details>

<p v-pre>服务器组成将一个服务器挂在另一个服务器内部，因此一个大的表面分裂成独立开发和测试的模块。 中件贯穿每一份记录、限制速度、处理错误和缓存的请求，在任何特定级别都有钩子。 代理服务器将一个 FastMCP 服务器放在任何已有的 MCP 服务器前，连接传输，并在一个你无法控制的后端中添加了auth. OpenAPI 集成从现有的API规范生成一个完整的服务器。 工具转换重写服务器所暴露的工具——重命名，隐藏，重塑参数——而不触及定义它们的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server composition mounts one server inside another, so a large surface splits into modules that are developed and tested independently. Middleware runs across every request for logging, rate limiting, error handling, and caching, with hooks at whichever level of specificity you need. Proxy servers put a FastMCP server in front of any existing MCP server, bridging transports and adding auth to a backend you don't control. The OpenAPI integration generates a whole server from an existing API specification. Tool transformation rewrites the tools a server exposes — renaming, hiding, and reshaping arguments — without touching the code that defines them.</p></details>

[组合服务器](/mcp/fastmcp/servers/composition) · [中间件](/mcp/fastmcp/servers/middleware) · [MCP 代理提供方](/mcp/fastmcp/servers/providers/proxy) · [OpenAPI 集成](/mcp/fastmcp/integrations/openapi) · [转换机制概览](/mcp/fastmcp/servers/transforms/transforms)

<p v-pre>FastMCP 也载运了一个客户端， <code>MCPServer</code> 对此没有对应对象。 它能说出每一个传输，驱动两个协议时代，并连接到服务器对象在进程中——因此测试服务器意味着在同一个过程中调用其工具 Python ，没有子进程，也没有网络。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP also ships a client, which <code>MCPServer</code> has no counterpart for. It speaks every transport, drives both protocol eras, and connects to a server object in-process — so testing a server means calling its tools in the same Python process, with no subprocess and no network.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client) · [测试 FastMCP 服务器](/mcp/fastmcp/servers/testing)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
