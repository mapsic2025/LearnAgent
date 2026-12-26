---
title: "从 MCP SDK v1 迁移"
editLink: false
prev: false
next: false
outline: 2
---

# 从 MCP SDK v1 迁移

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-mcp-sdk-v1.mdx) · [中文站对照](https://fastmcp.cn/getting-started/upgrading/from-mcp-sdk-v1)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从 FastMCP 1. 0，捆绑在 MCP Python SDK的v1，升级到独立的 FastMCP 框架</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Upgrade from FastMCP 1.0, bundled in v1 of the MCP Python SDK, to the standalone FastMCP framework</p></details>

<p v-pre>如果您的服务器以 <code>from mcp.server.fastmcp import FastMCP</code> 开头，则使用 FastMCP 1.0——与 <code>mcp</code> 包的v1捆绑的版本。 升级为独立 FastMCP 框架是容易的。 对于大多数服务器来说，这是单一的导入变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server starts with <code>from mcp.server.fastmcp import FastMCP</code>, you're using FastMCP 1.0 — the version bundled with v1 of the <code>mcp</code> package. Upgrading to the standalone FastMCP framework is easy. For most servers, it's a single import change.</p></details>

`python testskip`

<pre v-pre><code># Before&#10;from mcp.server.fastmcp import FastMCP&#10;&#10;# After&#10;from fastmcp import FastMCP</code></pre>

<p v-pre>就是这样。 你的，你来 <code>@mcp.tool</code> , <code>@mcp.resource</code> ，以及 <code>@mcp.prompt</code> 装饰师们，你的 <code>mcp.run()</code> 调用，其余的服务器代码都正常工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That's it. Your <code>@mcp.tool</code>, <code>@mcp.resource</code>, and <code>@mcp.prompt</code> decorators, your <code>mcp.run()</code> call, and the rest of your server code all work as-is.</p></details>

**提示**

<p v-pre>为什么升级? FastMCP 1.0开创了Pythonic MCP 服务器体验，我们感到骄傲的是，它被捆绑在了 <code>mcp</code> 包中。 独立 FastMCP 项目从此发展成为将 MCP 服务器从原型到生产的全部框架——包含组成，中间软件，代理服务器，认证，以及更多。 升级可以让你访问所有这一切，加上不断更新和修正。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Why upgrade? FastMCP 1.0 pioneered the Pythonic MCP server experience, and we're proud it was bundled into the <code>mcp</code> package. The standalone FastMCP project has since grown into a full framework for taking MCP servers from prototype to production — with composition, middleware, proxy servers, authentication, and much more. Upgrading gives you access to all of that, plus ongoing updates and fixes.</p></details>

## SDK v2 过渡

<p v-pre>MCP SDK v2是协议层的大幅度，刻意的现代化，其中部分工作重建了高级服务器作为 <code>MCPServer</code> under <code>mcp.server.mcpserver</code> . <code>mcp.server.fastmcp</code> 不存在那里——所以一个 FastMCP 1.0 服务器在环境解决 <code>mcp</code> 到v2时满足变化：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP SDK v2 is a substantial, deliberate modernization of the protocol layer, and part of that work rebuilt the high-level server as <code>MCPServer</code> under <code>mcp.server.mcpserver</code>. <code>mcp.server.fastmcp</code> does not exist there — so a FastMCP 1.0 server meets the change the moment its environment resolves <code>mcp</code> to v2:</p></details>

<pre v-pre><code>ModuleNotFoundError: No module named 'mcp.server.fastmcp'</code></pre>

<p v-pre>通常没人选择那个时刻。 一个无标 <code>mcp</code> 依赖，一个新鲜的锁文件，或者重建的容器可以取出新的主要版本，您在一号线上服务器导入的模块已经移动。 代码没有问题，SDK也没有问题——主要版本正是这样的变化应该属于的地方。 你的建筑比你计划的时间要早</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Often nobody chose that moment. An unpinned <code>mcp</code> dependency, a fresh lockfile, or a rebuilt container picks up the new major version and the module your server imports on line one has moved. Nothing is wrong with your code, and nothing is wrong with the SDK — major versions are exactly where a change like this belongs. Your build just crossed it earlier than you planned to.</p></details>

<p v-pre>将 SDK 后置固定在立即恢复旧模块，没有代码更改，并给你时间来选择：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pinning the SDK back restores the old module immediately, with no code changes, and buys you time to choose deliberately:</p></details>

`bash`

<pre v-pre><code>pip install "mcp&lt;2"</code></pre>

## 两个升级路径

<p v-pre>从这里，双向都是合理的，工作较少取决于您已经写到的 API。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>From here, both directions are reasonable, and which is less work depends on which API you already write.</p></details>

<p v-pre><code>MCPServer</code> ,SDK的高端服务器，是一个能力强，设计良好的API，也是SDK自己线路的直接续作。 因为它被重建而不是重新命名，所以期望真正的工作：一个新的类和导入，不同的装饰器调用风格，以及从独立 <code>mcp_types</code> 导入的协议类型包带有蛇_ case 字段名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>MCPServer</code>, the SDK's high-level server, is a capable, well-designed API and the direct continuation of the SDK's own line. Because it was rebuilt rather than renamed, expect real work: a new class and import, a different decorator call style, and protocol types imported from the standalone <code>mcp_types</code> package with snake_case field names.</p></details>

<p v-pre>FastMCP 是本页顶部的导入更改。 它因一个具体的历史原因而简短： FastMCP 1.0*is* early FastMCP ——它被贡献到 <code>mcp</code> 套件中，独立的项目继续开发同样的高水平API. 你已经写对的表面是表面 FastMCP 仍然提供。 FastMCP 4本身建立在 MCP SDK v2上，所以两种路径都降落在同一个现代协议层上; FastMCP 吸收了内部的适应，而不是要求您的代码来完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP is the import change at the top of this page. It is short for a specific, historical reason: FastMCP 1.0 *is* early FastMCP — it was contributed into the <code>mcp</code> package, and the standalone project kept developing that same high-level API. The surface you already write against is the surface FastMCP still offers. FastMCP 4 is itself built on MCP SDK v2, so both paths land you on the same modern protocol layer; FastMCP absorbs the adaptation internally rather than asking your code to do it.</p></details>

<p v-pre>索赔范围比听起来要窄。 它持有 FastMCP 1.0服务器，具体原因有共享的语系——而不是因为一个库比另一个库更好。 两个项目都朝着同一个协议的方向发展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The claim is narrower than it may sound. It holds for FastMCP 1.0 servers specifically, because of shared lineage — not because one library is better than the other. Both projects are moving the same direction on the same protocol.</p></details>

<p v-pre>如果您已经移动到 SDK v2 并写对 <code>MCPServer</code> 今天，请参见 Useration from MCP SDK v2. 如果您的服务器使用低级 <code>Server</code> 级而不是高级，请参见从低级SDK v1升级。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you have already moved to SDK v2 and write against <code>MCPServer</code> today, see Upgrading from MCP SDK v2. If your server uses the low-level <code>Server</code> class rather than the high-level one, see Upgrading from the Low-Level SDK v1.</p></details>

[从 MCP SDK v2 迁移](/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v2) · [从底层 SDK v1 迁移](/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v1)

## 安装

<p v-pre>FastMCP 4 是一个稳定的释放：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 is a stable release:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp&gt;=4"</code></pre>

<p v-pre><code>fastmcp</code> 套件依赖同版本的 <code>fastmcp-slim</code> ;两者都解决在一起，没有额外的限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp</code> package depends on <code>fastmcp-slim</code> at the same version; both resolve together with no extra constraints.</p></details>

<p v-pre>FastMCP 依赖于 <code>mcp</code> 包，所以SDK仍然被安装和可导入。 变化在于你到达的哪一部分。 FastMCP 4 建立在SDK v2上，其中 <code>mcp.server.fastmcp</code> 已经消失——从它进口的任何东西都需要一个新的家，下面的章节涵盖了这一点。 <code>mcp.types</code> 仍然解决(它别名独立 <code>mcp_types</code> 包)，尽管它的字段现在是蛇_case现在。 更新您的导入，运行您的服务器，如果您的工具工作，则您就完成了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP depends on the <code>mcp</code> package, so the SDK stays installed and importable. What changes is which parts of it you reach for. FastMCP 4 builds on SDK v2, where <code>mcp.server.fastmcp</code> is gone — anything you imported from it needs a new home, and the sections below cover that. <code>mcp.types</code> still resolves (it aliases the standalone <code>mcp_types</code> package), though its fields are snake_case now. Update your import, run your server, and if your tools work, you're done.</p></details>

<p v-pre><code>Prompt description="Copy this prompt into any LLM along with your server code to get automated upgrade guidance."</code></p>

<p v-pre>您正在将一个 MCP 服务器从 FastMCP 1.0 (捆绑在 <code>mcp</code> 软件包的 v1) 升级为独立 FastMCP 4.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You are upgrading an MCP server from FastMCP 1.0 (bundled in v1 of the <code>mcp</code> package) to standalone FastMCP 4.</p></details>

<p v-pre>First, getting https://gofastmcp.com/getting-started/upgrading/from-mcp-sdk-v1 ——它解释了下面的每一个项目，并附有替换代码。 找 https://gofastmcp.com 指向者不覆盖的任何东西。 不要发明一个 FastMCP API，你还没有在文档中确认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FIRST, fetch https://gofastmcp.com/getting-started/upgrading/from-mcp-sdk-v1 — it explains every item below, with the replacement code. Fetch https://gofastmcp.com for anything the guide doesn't cover. Do not invent a FastMCP API you have not confirmed in the docs.</p></details>

<p v-pre>对大多数服务器来说，整个升级是第一个项目。 工作通过其余的寻找信号，并只报告你实际发现的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For most servers the entire upgrade is the first item. Work through the rest looking for signals, and report only what you actually find.</p></details>

<p v-pre>导入(每个服务器都需要这个)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>THE IMPORT (every server needs this)</p></details>

<p v-pre>- <code>from mcp.server.fastmcp import FastMCP</code> → <code>from fastmcp import FastMCP</code></p>

<p v-pre>- <code>from mcp.server.fastmcp import Context</code></p>

<p v-pre>- <code>from mcp.server.fastmcp import Image</code></p>

<p v-pre>移动的建筑构件(均抬起类型)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CONSTRUCTOR ARGUMENTS THAT MOVED (all raise TypeError)</p></details>

<p v-pre>- 移动到 run()/ http_ app(), FastMCP 在错误中命名它们：主机、 端口、 log_ 级别、 调试、 se_ path、 消息_ 路径、可流_ http_ path、 json_ response、 无状态_ http</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- moved to run()/http_app(), and FastMCP names them in the error: host, port, log_level, debug, sse_path, message_path, streamable_http_path, json_response, stateless_http</p></details>

<p v-pre>- 移动但被拒绝，只使用一个通用的"意外关键词参数"，所以标出这些明确： <code>event_store=</code> (~ <code>http_app(event_store=...)</code> ; 低声放弃它会使流式-HTTP的可重复性， <code>retry_interval=</code> 和 <code>session_idle_timeout=</code> (~ <code>http_app()</code> 上的相同关键词), <code>mount_path=</code> (– <code>http_app(path=...)</code> ), <code>transport=</code> (– <code>run(transport=...)</code> ), <code>transport_security=</code> (– 主办方/原产地设置在 <code>http_app()</code> , <code>warn_on_duplicate_tools/_resources/_prompts=</code> (– 1 <code>on_duplicate=</code> ), <code>dependencies=</code> (– a fastmcp.json file)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- moved but rejected with only a generic "unexpected keyword argument", so flag these explicitly: <code>event_store=</code> (→ <code>http_app(event_store=...)</code>; dropping it silently disables streamable-HTTP resumability), <code>retry_interval=</code> and <code>session_idle_timeout=</code> (→ the same keywords on <code>http_app()</code>), <code>mount_path=</code> (→ <code>http_app(path=...)</code>), <code>transport=</code> (→ <code>run(transport=...)</code>), <code>transport_security=</code> (→ host/origin settings on <code>http_app()</code>), <code>warn_on_duplicate_tools/_resources/_prompts=</code> (→ one <code>on_duplicate=</code>), <code>dependencies=</code> (→ a fastmcp.json file)</p></details>

<p v-pre>- <code>name</code> , <code>instructions</code> , <code>website_url</code> , <code>icons</code> , <code>tools</code> , <code>lifespan</code> 结转未变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>, <code>instructions</code>, <code>website_url</code>, <code>icons</code>, <code>tools</code>, <code>lifespan</code> carry over unchanged</p></details>

<p v-pre>- 报告时注意： FastMCP 将可流式HTTP传输命名为“http”，而不是“可流式-http”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- note when reporting: FastMCP names the streamable HTTP transport "http", not "streamable-http"</p></details>

<p v-pre>带有变换签名的背景方法(编目罚款，运行时失效)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CONTEXT METHODS WITH CHANGED SIGNATURES (compile fine, fail at runtime)</p></details>

<p v-pre>- <code>ctx.log(level, message)</code> – <code>ctx.log(message, level=...)</code> ，信息第一。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.log(level, message)</code> → <code>ctx.log(message, level=...)</code>, message first</p></details>

<p v-pre>- <code>ctx.elicit(..., schema=Model)</code> → <code>response_type=Model</code></p>

<p v-pre>- <code>ctx.read_resource(uri)</code> − 返回 a <code>ResourceResult</code> ; 改为 <code>.contents</code> 而不是重排返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.read_resource(uri)</code> → returns a <code>ResourceResult</code>; read <code>.contents</code> rather than iterating the return value</p></details>

<p v-pre>- <code>ctx.info</code> / <code>debug</code> / <code>warning</code> / <code>error</code> , <code>ctx.report_progress</code> , <code>ctx.request_id</code> , <code>ctx.client_id</code> 不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.info</code> / <code>debug</code> / <code>warning</code> / <code>error</code>, <code>ctx.report_progress</code>, <code>ctx.request_id</code>, <code>ctx.client_id</code> are unchanged</p></details>

<p v-pre>自动(单项进口变化是不够的)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AUTHENTICATION (the one case where the single import change is NOT enough)</p></details>

<p v-pre>- <code>token_verifier=</code> 和 <code>auth_server_provider=</code> ——在 FastMCP 上均提高类型错误 4</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_verifier=</code> and <code>auth_server_provider=</code> — both raise TypeError on FastMCP 4</p></details>

<p v-pre>- <code>auth=AuthSettings(...)</code> —关键词存活下来，但值不： FastMCP 's <code>auth=</code> 需要一个 FastMCP <code>AuthProvider</code> ，而不是 SDK 设置对象报告这些作为真实迁移，而不是重命名： FastMCP 将所有三个都合并为一个提供者，并且船舶 <code>JWTVerifier</code> 用于您已经发行的令牌， <code>RemoteAuthProvider</code> 授权给外部授权服务器， <code>OAuthProxy</code> 包装一个没有动态客户端注册的提供者，以及 GitHub ,Google,Auth0,Keycloak等的命名提供者。 查一下对的 https://gofastmcp.com/servers/auth/authentication 而不是猜测</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth=AuthSettings(...)</code> — the keyword survives but the value does not: FastMCP's <code>auth=</code> takes a FastMCP <code>AuthProvider</code>, not the SDK settings object Report these as a real migration, not a rename: FastMCP consolidates all three into one provider, and ships <code>JWTVerifier</code> for tokens you already issue, <code>RemoteAuthProvider</code> for delegating to an external authorization server, <code>OAuthProxy</code> for wrapping a provider without Dynamic Client Registration, and named providers for GitHub, Google, Auth0, Keycloak, and others. Look up the right one at https://gofastmcp.com/servers/auth/authentication rather than guessing.</p></details>

<p v-pre>PROMPT RETURN VALUES</p>

<p v-pre>- 快速函数返回 <code>PromptMessage</code> ，或 <code>TextContent</code> - 包装内容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- prompt functions returning <code>PromptMessage</code>, or <code>TextContent</code>-wrapped content</p></details>

<p v-pre>- 以“ 作用” /“ 内容” 键快速返回原始 dicts 函数—— FastMCP 1.0 强制这些沉默、 孤立 FastMCP 不</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- prompt functions returning raw dicts with "role"/"content" keys — FastMCP 1.0 coerced these silently, standalone FastMCP does not</p></details>

<p v-pre>其他mcp.* 进口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OTHER mcp.* IMPORTS</p></details>

<p v-pre>- 任何来自 <code>mcp.types</code> —— 导入路径仍然在 SDK v2 中工作 FastMCP 4 个在建，但田地从骆驼场改名为蛇案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- anything from <code>mcp.types</code> — the import path still works in the SDK v2 that FastMCP 4 builds on, but the fields were renamed from camelCase to snake_case</p></details>

<p v-pre>- <code>from mcp.server.stdio import stdio_server</code> 和周围的任何传输锅炉板</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>from mcp.server.stdio import stdio_server</code> and any transport boilerplate around it</p></details>

<p v-pre>- <code>mcp.types.TextContent</code> / <code>ImageContent</code> 用于包装工具返回值—— FastMCP 具有比较友好的等效，因此更倾向于保留原始协议类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp.types.TextContent</code> / <code>ImageContent</code> used to wrap tool return values — FastMCP has friendlier equivalents, so prefer those over keeping the raw protocol types</p></details>

<p v-pre>对于找到的每个项目，请显示原行，名称更改，并从指南中给出更正的代码。 如果只需要改变进口，那么，就说，这显然不是制造工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each item found, show the original line, name what changed, and give the corrected code from the guide. If the only change needed is the import, say so plainly rather than manufacturing work.</p></details>

## 可能需要更新的

<p v-pre>大多数服务器除了导入更改外，不需要任何东西。 将下面的章节剪下来看看是否适用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most servers need nothing beyond the import change. Skim the sections below to see if any apply.</p></details>

### 构造器设置

<p v-pre>如果您直接通过像 <code>host</code> 或 <code>port</code> 这样的传输设置到 <code>FastMCP()</code> ，这些现在属于 <code>run()</code> . 这可以使您的服务器定义独立于其部署方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you passed transport settings like <code>host</code> or <code>port</code> directly to <code>FastMCP()</code>, those now belong on <code>run()</code>. This keeps your server definition independent of how it's deployed:</p></details>

`python testskip`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;# Before&#10;mcp = FastMCP("my-server", host="0.0.0.0", port=8080)&#10;mcp.run()&#10;&#10;# After&#10;mcp = FastMCP("my-server")&#10;mcp.run(transport="http", host="0.0.0.0", port=8080)</code></pre>

<p v-pre>九条论据以此方式移动，每个论据都提出一个 <code>TypeError</code> 命名自己的替换，所以你也可以只是运行服务器，并遵循错误： <code>host</code> , <code>port</code> , <code>log_level</code> , <code>debug</code> , <code>sse_path</code> , <code>message_path</code> , <code>streamable_http_path</code> , <code>json_response</code> , <code>stateless_http</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Nine arguments move this way, and each raises a <code>TypeError</code> naming its own replacement, so you can also just run the server and follow the errors: <code>host</code>, <code>port</code>, <code>log_level</code>, <code>debug</code>, <code>sse_path</code>, <code>message_path</code>, <code>streamable_http_path</code>, <code>json_response</code>, and <code>stateless_http</code>.</p></details>

<p v-pre>拒绝第二组，只使用一般的"意外关键词参数"，没有提示，这使得这些值得提前阅读的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A second group is rejected with only a generic "unexpected keyword argument" and no hint, which makes these the ones worth reading in advance:</p></details>

<table v-pre><tbody><tr><th>SDK v1 <code>FastMCP(...)</code> (中文(简体) ).</th><th>FastMCP 4</th></tr><tr><td><code>event_store=</code></td><td><code>mcp.http_app(event_store=...)</code></td></tr><tr><td><code>retry_interval=</code>, <code>session_idle_timeout=</code></td><td>相同关键词在 <code>mcp.http_app()</code></td></tr><tr><td><code>mount_path=</code></td><td><code>mcp.http_app(path=...)</code></td></tr><tr><td><code>transport=</code></td><td><code>mcp.run(transport=...)</code></td></tr><tr><td><code>transport_security=</code></td><td><code>host_origin_protection=</code> , <code>allowed_hosts=</code> , <code>allowed_origins=</code> 在 <code>http_app()</code> 上</td></tr><tr><td><code>warn_on_duplicate_tools=</code>, <code>_resources=</code>, <code>_prompts=</code></td><td>单曲 <code>on_duplicate=</code></td></tr><tr><td><code>dependencies=[...]</code></td><td>a <code>fastmcp.json</code> 配置文件</td></tr><tr><td><code>auth_server_provider=</code>, <code>token_verifier=</code></td><td>单一 <code>auth=</code> 供应商——见下文认证</td></tr></tbody></table>

<p v-pre>滴 <code>event_store=</code> 而不是移动它，是观看的：它默默地禁用流体-HTTP的可重生性，因此重新连接的客户端会失去它错过的事件而不是重放。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dropping <code>event_store=</code> rather than moving it is the one to watch: it silently disables streamable-HTTP resumability, so a client that reconnects loses the events it missed instead of replaying them.</p></details>

<p v-pre><code>name</code> , <code>instructions</code> , <code>website_url</code> , <code>icons</code> , <code>tools</code> , <code>lifespan</code> 结转到建造者，不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>name</code>, <code>instructions</code>, <code>website_url</code>, <code>icons</code>, <code>tools</code>, and <code>lifespan</code> carry over to the constructor unchanged.</p></details>

### 身份认证

<p v-pre>单凭进口变化是不行的。 FastMCP 1.0 公开SDK的认证管道是三个独立的构造器参数—— <code>token_verifier=</code> , <code>auth_server_provider=</code> ，以及 <code>auth=AuthSettings(...)</code> . 前两款 <code>TypeError</code> 在 FastMCP 4上提升，虽然 <code>auth=</code> 作为关键词生存下来，但其价值并不： FastMCP 期望的是它自己的 <code>AuthProvider</code> 个对象之一，而不是SDK的设置对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the one case where the import change alone won't do. FastMCP 1.0 exposed the SDK's auth plumbing as three separate constructor arguments — <code>token_verifier=</code>, <code>auth_server_provider=</code>, and <code>auth=AuthSettings(...)</code>. The first two raise <code>TypeError</code> on FastMCP 4, and while <code>auth=</code> survives as a keyword, its value doesn't: FastMCP expects one of its own <code>AuthProvider</code> objects rather than the SDK's settings object.</p></details>

<p v-pre>替换者是单一的供应商，携带整个配置，选择的是你实际在做什么：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The replacement is a single provider carrying the whole configuration, chosen by what you're actually doing:</p></details>

<table v-pre><tbody><tr><th>你刚才在干嘛?</th><th>FastMCP 供应商</th></tr><tr><td>正在验证您已经发行的 JWT</td><td><code>JWTVerifier</code></td></tr><tr><td>授权给外部授权服务器</td><td><code>RemoteAuthProvider</code></td></tr><tr><td>包开一个没有动态客户端注册的提供者</td><td><code>OAuthProxy</code></td></tr><tr><td>GitHub ，谷歌，Auth0,Keycloak,WorkOS,......</td><td>匹配的命名提供者</td></tr></tbody></table>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import JWTVerifier&#10;&#10;mcp = FastMCP("my-server", auth=JWTVerifier(jwks_uri="https://example.com/.well-known/jwks.json"))</code></pre>

<p v-pre>查看完整集及其配置的认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Authentication for the full set and their configuration.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

### 方法

<p v-pre><code>from fastmcp import Context</code> 让你得到注入的上下文对象，但其三种方法在 FastMCP 1.0中呈现不同的形状，一个光导入互换的叶子调用，编译后失败：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>from fastmcp import Context</code> gets you the injected context object, but three of its methods took a different shape in FastMCP 1.0, and a bare import swap leaves calls that compile and then fail:</p></details>

<table v-pre><tbody><tr><th>SDK v1 软件</th><th>FastMCP 4</th></tr><tr><td><code>ctx.log(level, message)</code></td><td><code>ctx.log(message, level=...)</code> — 信息现在第一</td></tr><tr><td><code>ctx.elicit(message, schema=Model)</code></td><td><code>ctx.elicit(message, response_type=Model)</code></td></tr><tr><td><code>ctx.read_resource(uri)</code></td><td>返回 a <code>ResourceResult</code> ;载荷在 <code>.contents</code> 之下，而不是直接可执行</td></tr></tbody></table>

<p v-pre><code>ctx.info()</code> 及其 <code>debug</code> / <code>warning</code> / <code>error</code> 兄弟姐妹， <code>ctx.report_progress()</code> , <code>ctx.request_id</code> , <code>ctx.client_id</code> 不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.info()</code> and its <code>debug</code>/<code>warning</code>/<code>error</code> siblings, <code>ctx.report_progress()</code>, <code>ctx.request_id</code>, and <code>ctx.client_id</code> are unchanged.</p></details>

### 提示模板

<p v-pre>如果您的快速函数返回 <code>mcp.types.PromptMessage</code> 对象或带有 <code>role</code> / <code>content</code> 键的原始 dicts，则将其升级为 FastMCP 的 <code>Message</code> 类。 或者只是返回一个普通的字符串——它自动地被包成用户信息。 FastMCP 1.0 默默地被胁迫输入消息;独立 FastMCP 需要输入 <code>Message</code> 对象或字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your prompt functions return <code>mcp.types.PromptMessage</code> objects or raw dicts with <code>role</code>/<code>content</code> keys, upgrade them to FastMCP's <code>Message</code> class. Or just return a plain string — it's automatically wrapped as a user message. FastMCP 1.0 silently coerced dicts into messages; standalone FastMCP requires typed <code>Message</code> objects or strings.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("prompts")&#10;&#10;@mcp.prompt&#10;def review(code: str) -&gt; str:&#10;    """Review code for issues"""&#10;    return f"Please review this code:\n\n{code}"</code></pre>

<p v-pre>多回合提示返回消息列表。 <code>Message</code> 将文本位置取到用户角色默认，因此只有助手转弯需要一个 <code>role</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Multi-turn prompts return a list of messages. <code>Message</code> takes the text positionally and defaults to the user role, so only the assistant turns need a <code>role</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.prompts import Message&#10;&#10;mcp = FastMCP("prompts")&#10;&#10;@mcp.prompt&#10;def debug(error: str) -&gt; list[Message]:&#10;    """Start a debugging session"""&#10;    return [&#10;        Message(f"I'm seeing this error:\n\n{error}"),&#10;        Message("I'll help debug that. Can you share the relevant code?", role="assistant"),&#10;    ]</code></pre>

### 其他 `mcp.` 进口

<p v-pre>FastMCP 4 建立在 MCP SDK v2上，它将协议类型移动到一个独立的 <code>mcp_types</code> 包中，再出口为 <code>mcp.types</code> ——因此 <code>from mcp.types import X</code> 继续工作。 字段名称确实有所改变，从骆驼Case变为蛇_case( <code>inputSchema</code> → <code>input_schema</code> , <code>mimeType</code> → <code>mime_type</code> 等。 关于SDK v2其他所有变化，参见从 FastMCP 3升级，它涵盖了从 FastMCP 侧重建的同一协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 builds on MCP SDK v2, which moved the protocol types into a standalone <code>mcp_types</code> package and re-exports it as <code>mcp.types</code> — so <code>from mcp.types import X</code> keeps working. The field names did change, from camelCase to snake_case (<code>inputSchema</code> → <code>input_schema</code>, <code>mimeType</code> → <code>mime_type</code>, and so on). For everything else SDK v2 changed, see Upgrading from FastMCP 3, which covers the same protocol rebuild from the FastMCP side.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3)

<p v-pre>FastMCP 提供自己同类的API的地方，值得切换而不是导入协议类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Where FastMCP provides its own API for the same thing, it's worth switching over rather than importing the protocol type:</p></details>

<table v-pre><tbody><tr><th>MCP SDK v1 (英语).</th><th>FastMCP 等效</th></tr><tr><td><code>mcp.types.TextContent(type="text", text=str(x))</code></td><td>从工具返回 <code>x</code></td></tr><tr><td><code>mcp.types.ImageContent(...)</code></td><td><code>from fastmcp.utilities.types import Image</code></td></tr><tr><td><code>mcp.types.PromptMessage(...)</code></td><td><code>from fastmcp.prompts import Message</code></td></tr><tr><td><code>mcp.server.fastmcp.Context</code></td><td><code>from fastmcp import Context</code></td></tr><tr><td><code>from mcp.server.stdio import stdio_server</code></td><td>不需要—— <code>mcp.run()</code> 处理传输</td></tr></tbody></table>

<p v-pre>对于没有 FastMCP 等效的协议类型，直接从 <code>mcp_types</code> 导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For protocol types without a FastMCP equivalent, import them from <code>mcp_types</code> directly.</p></details>

### 装饰函数

<p v-pre>装饰器将原功能不变地还原，如在 FastMCP 1.0中所做的那样，因此装饰功能仍可调用测试，再利用，以及组成。 FastMCP 1.0 要求调用表， <code>@mcp.tool()</code> ; FastMCP 接受这个，而赤 <code>@mcp.tool</code> 相同：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorators return your original function unchanged, as they did in FastMCP 1.0, so decorated functions stay callable for testing, reuse, and composition. FastMCP 1.0 required the call form, <code>@mcp.tool()</code>; FastMCP accepts that and the bare <code>@mcp.tool</code> alike:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("greeter")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone"""&#10;    return f"Hello, {name}!"&#10;&#10;# This works now — the function is still a regular function&#10;assert greet("World") == "Hello, World!"</code></pre>

<p v-pre>当您需要组件对象本身时，通过服务器用 <code>await mcp.get_tool("greet")</code> 到达它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you need the component object itself, reach it through the server with <code>await mcp.get_tool("greet")</code>.</p></details>

## 正在验证升级

<p v-pre>运行您的服务器一如既往。 为了确认每个组件都遇到过，用 FastMCP CLI检查服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run your server the way you always have. To confirm every component came across, inspect the server with the FastMCP CLI:</p></details>

`bash`

<pre v-pre><code>fastmcp inspect my_server.py</code></pre>

<p v-pre>摘要计算工具，资源，模板，并提示您的服务器提供， <code>--format fastmcp</code> 每一个都打印完整，因此一个未能注册的组件会在这里出现，而不是在第一次客户端调用时出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The summary counts the tools, resources, templates, and prompts your server exposes, and <code>--format fastmcp</code> prints each one in full, so a component that failed to register shows up here rather than at the first client call.</p></details>

## 面向未来

<p v-pre>MCP 生态系统正在快速发展。 FastMCP 的部分工作是代表你吸收这种复杂性——随着协议及其工具的不断增长，我们做这项工作，这样你的服务器代码就不必改变。 SDK v1到 v2 的过渡是迄今为止最清楚的例子：整个协议层在下面被改写 FastMCP 4，并且本页面上的服务器用一条线来交叉。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP ecosystem is evolving fast. Part of FastMCP's job is to absorb that complexity on your behalf — as the protocol and its tooling grow, we do the work so your server code doesn't have to change. The SDK v1 to v2 transition is the clearest example so far: an entire protocol layer was rewritten underneath FastMCP 4, and the servers on this page cross it with one line.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
