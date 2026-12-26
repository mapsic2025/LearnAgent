---
title: "从 FastMCP 3 迁移"
editLink: false
prev: false
next: false
outline: 2
---

# 从 FastMCP 3 迁移

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-fastmcp-3.mdx) · [中文站对照](https://fastmcp.cn/getting-started/upgrading/from-fastmcp-3)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>升级到 FastMCP 4时有什么变化，该升级建立在 MCP Python SDK v2上</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>What changes when you upgrade to FastMCP 4, which builds on the MCP Python SDK v2</p></details>

<p v-pre>FastMCP 4 建立在 MCP Python SDK v2的基础上，这也是本指南中每个变化的来源。 SDK v2对协议层进行了两次大修改：它将协议类型移动到一个独立的协议层中 <code>mcp_types</code> 软件包(仍可导入为 <code>mcp.types</code> )，它将每个模型字段的名称从骆驼Case重命名为蛇_case in Python ( <code>inputSchema</code> → <code>input_schema</code> , <code>mimeType</code> → <code>mime_type</code> , <code>isError</code> → <code>is_error</code> ，以及其它内容). 线条格式没有改变：模型保留它们的骆驼Case别名并在它们下面序列化，因此这可以重新命名您代码读取的属性，而不是连接上的JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 builds on the MCP Python SDK v2, and that is the source of every change in this guide. The SDK v2 makes two sweeping changes to the protocol layer: it moves the protocol types into a standalone <code>mcp_types</code> package (still importable as <code>mcp.types</code>), and it renames every model field from camelCase to snake_case in Python (<code>inputSchema</code> → <code>input_schema</code>, <code>mimeType</code> → <code>mime_type</code>, <code>isError</code> → <code>is_error</code>, and so on). The wire format does not change: the models keep their camelCase aliases and serialize under them, so this renames the attributes your code reads, not the JSON on the connection.</p></details>

<p v-pre>FastMCP 4 几乎吸收了这一切为你。 现场接入被连接所以您现有的读数继续工作，和进口你被教的有一个稳定的家在 FastMCP 本身。 SDK无法隐藏的是协议本身的方向：新的无会话时代取消了服务器回调客户端中请求的能力，后台任务从核心光谱中移出到扩展。 这两种形状改变一个工作服务器最有可能感觉到。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 absorbs almost all of this for you. Field access is bridged so your existing reads keep working, and the imports you were taught have a stable home in FastMCP itself. What the SDK cannot hide is the protocol's own direction: the new sessionless era removes the server's ability to call back into a client mid-request, and background tasks moved out of the core spec into an extension. Those two shape the changes a working server is most likely to feel.</p></details>

<p v-pre>以下各节涵盖 FastMCP 为你处理的，您必须对自己代码作出的修改，4.0中直接移除的表面，编译精细但行为不同的行为转变，以及兼容shims的折射时间段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sections below cover what FastMCP handles for you, the changes you must make in your own code, the surfaces removed outright in 4.0, the behavior shifts that compile fine but act differently, and the deprecation timeline for the compatibility shims.</p></details>

**说明**

<p v-pre>如果您的服务器从 <code>mcp.server.fastmcp</code> 导入 <code>FastMCP</code> ，它正在使用 FastMCP 1.0从 MCP SDK v1，而不是单独 FastMCP 3——即使安装了 <code>fastmcp</code> 3.x 包。 跟着升级从 MCP SDK v1，它将导入更改为 <code>from fastmcp import FastMCP</code> ，并将 <code>host</code> 和 <code>port</code> 从 <code>FastMCP(...)</code> 移动到 <code>mcp.run(transport="http", ...)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server imports <code>FastMCP</code> from <code>mcp.server.fastmcp</code>, it is using FastMCP 1.0 from MCP SDK v1, not standalone FastMCP 3 — even if the <code>fastmcp</code> 3.x package is installed. Follow Upgrading from MCP SDK v1, which changes the import to <code>from fastmcp import FastMCP</code> and moves <code>host</code> and <code>port</code> from <code>FastMCP(...)</code> to <code>mcp.run(transport="http", ...)</code>.</p></details>

[从 MCP SDK v1 迁移](/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v1)

## 安装 FastMCP 4

<p v-pre>FastMCP 4 是一个稳定的释放：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 is a stable release:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp&gt;=4"</code></pre>

<p v-pre>或于 <code>pyproject.toml</code> 中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or in <code>pyproject.toml</code>:</p></details>

`toml`

<pre v-pre><code>[project]&#10;dependencies = ["fastmcp&gt;=4"]</code></pre>

<p v-pre><code>fastmcp</code> 包是薄的包装器，依赖于同版本的 <code>fastmcp-slim</code> ;两者都决心并不存在额外的限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp</code> package is a thin wrapper that depends on <code>fastmcp-slim</code> at the same version; both resolve together with no extra constraints.</p></details>

<p v-pre><code>Prompt description="Copy this prompt into any LLM along with your server code to get automated upgrade guidance."</code></p>

<p v-pre>您正在将一个 MCP 服务器或客户端从 FastMCP 3. x 升级到 FastMCP 4，其基于 MCP Python SDK v2.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You are upgrading an MCP server or client from FastMCP 3.x to FastMCP 4, which is built on the MCP Python SDK v2.</p></details>

<p v-pre>First, getting https://gofastmcp.com/getting-started/upgrading/from-fastmcp-3 ——它解释了下面的每一个项目，并附有替换代码。 找 https://gofastmcp.com 指向者不覆盖的任何东西。 不要发明一个 FastMCP API，你还没有在文档中确认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FIRST, fetch https://gofastmcp.com/getting-started/upgrading/from-fastmcp-3 — it explains every item below, with the replacement code. Fetch https://gofastmcp.com for anything the guide doesn't cover. Do not invent a FastMCP API you have not confirmed in the docs.</p></details>

<p v-pre>然后搜索下面每个信号的提供代码。 大部分 FastMCP 3服务器升级未加修改，所以只报告实际发现的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then search the provided code for each signal below. Most FastMCP 3 servers upgrade untouched, so report only what you actually find.</p></details>

<p v-pre>WRONG STARTING VERSION</p>

<p v-pre>- <code>from mcp.server.fastmcp import FastMCP</code> 指服务器使用 FastMCP 1.0从 MCP SDK v1，而不是单独 FastMCP 3. 停止并使用 https://gofastmcp.com/getting-started/upgrading/from-mcp-sdk-v1 ;该指南还涵盖 <code>host</code> 和 <code>port</code> ，并传递至 <code>FastMCP(...)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>from mcp.server.fastmcp import FastMCP</code> means the server uses FastMCP 1.0 from MCP SDK v1, not standalone FastMCP 3. Stop and use https://gofastmcp.com/getting-started/upgrading/from-mcp-sdk-v1 instead; that guide also covers <code>host</code> and <code>port</code> passed to <code>FastMCP(...)</code>.</p></details>

<p v-pre>ENVIRONMENT</p>

<p v-pre>- 双管针头在2.12以下</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a pydantic pin below 2.12</p></details>

<p v-pre>- 0.133.0以下的 FastAPI 个标针，第一次发布承认 Starlette 1.x(先封顶，例如： 0.115.12 要求 <code>starlette&lt;0.47.0</code> ，或1.0.1以下的任何直接 Starlette 针头</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a FastAPI pin below 0.133.0, the first release admitting Starlette 1.x (earlier ones cap it, e.g. 0.115.12 requires <code>starlette&lt;0.47.0</code>), or any direct Starlette pin below 1.0.1</p></details>

<p v-pre>IMPORTS THAT NO LONGER RESOLVE</p>

<p v-pre>- <code>fastmcp.server.proxy</code>, <code>fastmcp.server.openapi</code>, <code>FastMCPOpenAPI</code></p>

<p v-pre>- <code>fastmcp.experimental.server.openapi</code>, <code>fastmcp.experimental.utilities.openapi</code></p>

<p v-pre>- <code>fastmcp.experimental.sampling.handlers</code></p>

<p v-pre>- <code>fastmcp.server.apps</code>, <code>fastmcp.server.app</code></p>

<p v-pre>- <code>fastmcp.tools.tool</code>, <code>fastmcp.resources.resource</code>, <code>fastmcp.prompts.prompt</code></p>

<p v-pre>- <code>fastmcp.server.tasks</code> ( <code>TaskConfig</code> 现在从 <code>fastmcp.utilities.tasks</code> 进口), <code>fastmcp.server.sampling</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fastmcp.server.tasks</code> (<code>TaskConfig</code> now imports from <code>fastmcp.utilities.tasks</code>), <code>fastmcp.server.sampling</code></p></details>

<p v-pre>- <code>fastmcp.server.auth.authorization</code></p>

<p v-pre>- <code>CurrentDocket</code> 或 <code>CurrentWorker</code> 从 <code>fastmcp.dependencies</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>CurrentDocket</code> or <code>CurrentWorker</code> from <code>fastmcp.dependencies</code></p></details>

<p v-pre>- <code>SkillsProvider</code></p>

<p v-pre>- <code>CachableToolResult</code> , <code>CachablePromptResult</code> ，以及他们的兄弟姐妹(误打的拼写被改正，没有别名).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>CachableToolResult</code>, <code>CachablePromptResult</code>, and their siblings (the misspelling was corrected with no alias)</p></details>

<p v-pre>- <code>PromptToolMiddleware</code>, <code>ResourceToolMiddleware</code></p>

<p v-pre>REMOVED SERVER METHODS AND KEYWORDS</p>

<p v-pre>- <code>FastMCP.as_proxy(...)</code></p>

<p v-pre>- <code>import_server(...)</code> ← flag this one loudly: <code>mount()</code> is the replacement but NOT an equivalent. <code>import_server</code> 拍摄了静态快照，并跳过了孩子的生命周期和中间器皿; <code>mount</code> 是同时运行的活体组成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>import_server(...)</code> ← flag this one loudly: <code>mount()</code> is the replacement but NOT an equivalent. <code>import_server</code> took a static snapshot and skipped the child's lifespan and middleware; <code>mount</code> is a live composition that runs both.</p></details>

<p v-pre>- <code>mount(prefix=...)</code>, <code>mount(as_proxy=...)</code></p>

<p v-pre>- <code>add_tool_transformation(...)</code>, <code>remove_tool_transformation(...)</code></p>

<p v-pre>- <code>remove_tool(...)</code> 其替换会提高键 Error，因为它会提高非福德Error，所以检查周围，除了条款</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>remove_tool(...)</code> ← its replacement raises KeyError where this raised NotFoundError, so check surrounding except clauses</p></details>

<p v-pre>- 工具 <code>serializer=</code> ，工具 <code>exclude_args=</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- tool <code>serializer=</code>, tool <code>exclude_args=</code></p></details>

<p v-pre>- <code>StreamableHttpTransport(sse_read_timeout=...)</code></p>

<p v-pre>- <code>FASTMCP_DECORATOR_MODE</code> / <code>settings.decorator_mode</code></p>

<p v-pre>- <code>FastMCP(sampling_handler=...)</code>, <code>sampling_handler_behavior=</code></p>

<p v-pre>REMOVED CONTEXT METHODS</p>

<p v-pre>- <code>ctx.sample(...)</code>, <code>ctx.sample_step(...)</code>, <code>ctx.list_roots(...)</code></p>

<p v-pre>-用户注意：如果借CALLER的模型是服务器的全部点，指南的建议是留在 FastMCP 3.x上而不是迁移。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Note for the user: if borrowing the CALLER's model is the whole point of the server, the guide's recommendation is to stay on FastMCP 3.x rather than migrate.</p></details>

<p v-pre>-客户端没有受到影响—— <code>Client(sampling_handler=...)</code> 和 <code>Client(roots=...)</code> 仍然是指他们的意思。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The client side is NOT affected — <code>Client(sampling_handler=...)</code> and <code>Client(roots=...)</code> still mean what they meant.</p></details>

<p v-pre>奔跑的呼吸，仍然循环——最有可能达到生产</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RUNTIME BREAKS THAT STILL COMPILE — the ones most likely to reach production</p></details>

<p v-pre>- <code>ctx.elicit(...)</code> 随便哪里。 它在4.0中被时代化，并提升现代连接，这是 <code>Client</code> 现在默认谈判的内容。 这是唯一最有可能的运行时间失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.elicit(...)</code> anywhere. It is era-gated in 4.0 and raises on modern connections, which is what <code>Client</code> now negotiates by default. This is the single most likely runtime failure.</p></details>

<p v-pre>- <code>ctx.elicit(...)</code> 打调用没有 <code>response_type</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.elicit(...)</code> called without <code>response_type</code></p></details>

<p v-pre>- <code>except httpx.</code> 环绕任何 FastMCP 调用。 FastMCP 现在提高 httpx2 例外，但 httpx 通常仍然被过渡性安装，因此处理器导入，类型检查，默默无闻地永远不匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>except httpx.</code> around any FastMCP call. FastMCP raises httpx2 exceptions now, but httpx is usually still installed transitively, so the handler imports, type-checks, and silently never matches.</p></details>

<p v-pre>- <code>httpx.AsyncClient</code> 、 <code>httpx_client_factory=</code> 或 <code>httpx.Auth</code> 交付给 FastMCP 传输、 <code>OAuth</code> 或 <code>from_openapi</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a custom <code>httpx.AsyncClient</code>, <code>httpx_client_factory=</code>, or <code>httpx.Auth</code> handed to a FastMCP transport, <code>OAuth</code>, or <code>from_openapi</code></p></details>

<p v-pre>- <code>Middleware.on_initialize</code> 钩子， <code>ctx.set_state</code> 值在后呼中读回—— 现代连接也未能幸存</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Middleware.on_initialize</code> hooks, and <code>ctx.set_state</code> values read back in a later call — neither survives a modern connection</p></details>

<p v-pre>- 中间软件假设 <code>on_message</code> 只看到可流体请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- middleware assuming <code>on_message</code> only sees routable requests</p></details>

<p v-pre>-骆驼场读( <code>inputSchema</code> , <code>isError</code> , <code>mimeType</code> , <code>nextCursor</code> , <code>structuredContent</code> , <code>serverInfo</code> ，以及其余)——这些仍然有效，但警告，并被安排清除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- camelCase field reads (<code>inputSchema</code>, <code>isError</code>, <code>mimeType</code>, <code>nextCursor</code>, <code>structuredContent</code>, <code>serverInfo</code>, and the rest) — these still work but warn, and are scheduled for removal</p></details>

<p v-pre>- 客户端匹配资源未找到的错误代码 - 32002</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- clients matching on the resource-not-found error code -32002</p></details>

<p v-pre>- 参数合法携带 <code>..</code> 或绝对路径的模板资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- templated resources whose parameters legitimately carry <code>..</code> or absolute paths</p></details>

<p v-pre>- OAuth 服务器( <code>OAuthProxy</code> 或它上的任何内容), <code>issuer_url</code> 设定为 <code>base_url</code> 以外的东西——这迫使每个客户端一次性重新授权</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- an OAuth server (<code>OAuthProxy</code> or anything built on it) with <code>issuer_url</code> set to something other than <code>base_url</code> — this forces a one-time re-authorization of every client</p></details>

<p v-pre>- <code>Client("server.py")</code> 或任何被交给 <code>Client</code> 的赤线路径——推断出从一个串中运出 stdio 的传输被弃用，警告，并在 FastMCP 5中被移除;通过 <code>Path(...)</code> 或 <code>StdioTransport</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Client("server.py")</code> or any bare string path handed to <code>Client</code> — inferring a stdio transport from a string is deprecated, warns, and is removed in FastMCP 5; pass <code>Path(...)</code> or <code>StdioTransport</code></p></details>

<p v-pre>后台任务</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>BACKGROUND TASKS</p></details>

<p v-pre>- <code>@mcp.tool(task=True)</code> 或 <code>TaskConfig</code> 不含 <code>mcp.add_extension(TasksExtension())</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>@mcp.tool(task=True)</code> or <code>TaskConfig</code> without <code>mcp.add_extension(TasksExtension())</code></p></details>

<p v-pre>- <code>task=</code> 在 <code>@mcp.resource</code> 或 <code>@mcp.prompt</code> 装饰器(现在只有工具)上</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>task=</code> on a <code>@mcp.resource</code> or <code>@mcp.prompt</code> decorator (tools only now)</p></details>

<p v-pre>- <code>client.call_tool(..., task=True)</code>, <code>read_resource(task=True)</code>, <code>get_prompt(task=True)</code></p>

<p v-pre>ERRORS</p>

<p v-pre>- <code>McpError(ErrorData(...))</code> 位置构造。 抓和 <code>err.error.code</code> 不变;只有建筑动了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>McpError(ErrorData(...))</code> positional construction. Catching and <code>err.error.code</code> are unchanged; only construction moved.</p></details>

<p v-pre>对于找到的每个项目，请显示原行，名称更改，并从指南中给出更正的代码。 医生里找不到替代者说吧而不是猜测</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each item found, show the original line, name what changed, and give the corrected code from the guide. Where you could not confirm a replacement in the docs, say so instead of guessing.</p></details>

## 环境要求

<p v-pre>SDK v2 提高 FastMCP 的依赖层，在您代码运行之前，它很重要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The SDK v2 raises FastMCP's dependency floors, which matters before any of your code runs.</p></details>

<p v-pre>皮丹蒂奇 \ 2.12现在地板。 如果您的工程将一个较旧的 pydantic (例如 <code>pydantic==2.11.*</code> )，安装此 FastMCP 释放失败，安装器会有一个无法满足的解析错误 ——先将您的 pin 缩到 <code>&gt;=2.12</code> 。 完全不针穿的pydantic，安装者默默地将其升级为 FastMCP 升级的一部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>pydantic &gt;= 2.12 is now the floor. If your project pins an older pydantic (for example <code>pydantic==2.11.*</code>), installing this FastMCP release fails with an unsatisfiable-resolution error from your installer — bump your pin to <code>&gt;=2.12</code> first. If you don't pin pydantic at all, installers upgrade it silently as part of the FastMCP upgrade.</p></details>

<p v-pre>Pydantic AI用户需要 <code>pydantic-ai-slim</code> 2.45或更新。 在不依赖的情况下在其 MCP 模块中发布2.32至2.44导入 <code>httpx</code> . FastMCP 3安装 <code>httpx</code> ，隐藏了这个;与 FastMCP 4, <code>import pydantic_ai.mcp</code> 失败。 见 Pydantic AI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pydantic AI users need <code>pydantic-ai-slim</code> 2.45 or newer. Releases 2.32 through 2.44 import <code>httpx</code> in their MCP module without depending on it. FastMCP 3 installed <code>httpx</code>, which hid this; with FastMCP 4, <code>import pydantic_ai.mcp</code> fails. See Pydantic AI.</p></details>

[Pydantic AI 集成](/mcp/fastmcp/integrations/pydantic-ai)

<p v-pre>服务器额外楼层 Starlette QQ 1.0.1. 这是最有可能强制进行不相关的升级的要求，因为 FastAPI 被固定的 Starlette 长时间地被子1.0范围—— FastAPI 0.115.12，例如，要求 <code>starlette&lt;0.47.0</code> . FastAPI 0.133.0是第一个承认 Starlette 1.x的发布，因此一个被钉在下面的项目得到了无法满足的解析度而不是版本的凸起。 举起你的 FastAPI 针头到 <code>&gt;=0.133.0</code> 升级前 FastMCP . 将一个 FastMCP 服务器挂载在 FastAPI 个应用软件内，否则不会受到影响——与 Starlette 1.3.1.1上的 FastAPI 0.135.2进行校验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server extra floors Starlette &gt;= 1.0.1. This is the requirement most likely to force an unrelated upgrade, because FastAPI pinned Starlette to a sub-1.0 range for a long time — FastAPI 0.115.12, for example, requires <code>starlette&lt;0.47.0</code>. FastAPI 0.133.0 is the first release that admits Starlette 1.x, so a project pinned below that gets an unsatisfiable resolution rather than a version bump. Raise your FastAPI pin to <code>&gt;=0.133.0</code> before upgrading FastMCP. Mounting a FastMCP server inside a FastAPI app is otherwise unaffected — verified against FastAPI 0.135.2 on Starlette 1.3.1.</p></details>

## 什么 FastMCP 吸附剂

### 骆驼Case 字段访问

<p v-pre>将 FastMCP 手递回给您的物体—— <code>client.list_tools()</code> , <code>client.call_tool_mcp()</code> , <code>client.read_resource()</code> 的结果，以及传递给您的采样和引申处理器的参数对象——是带有蛇字段的SDK v2对象。 FastMCP 在导入时安装一个兼容桥，将旧的骆驼Case名称引导到他们的新的蛇_ case 字段，因此写作对 FastMCP 3. x 的代码仍然正确：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Objects that FastMCP hands back to you — the results of <code>client.list_tools()</code>, <code>client.call_tool_mcp()</code>, <code>client.read_resource()</code>, and the parameter objects passed to your sampling and elicitation handlers — are SDK v2 objects with snake_case fields. FastMCP installs a compatibility bridge at import time that routes the old camelCase names to their new snake_case fields, so code written against FastMCP 3.x still reads correctly:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;&#10;&#10;async def read_schema():&#10;    async with Client(Path("my_mcp_server.py")) as client:&#10;        tools = await client.list_tools()&#10;        return tools[0].inputSchema  # still works, warns once</code></pre>

<p v-pre>每个桥面都读出一个 <code>FastMCPDeprecationWarning</code> ，指向蛇的大小写名( <code>tools[0].input_schema</code> 这里). 该桥覆盖了实际读作的字段用户：工具 <code>inputSchema</code> / <code>outputSchema</code> ;工具说明 <code>readOnlyHint</code> , <code>destructiveHint</code> , <code>idempotentHint</code> , <code>openWorldHint</code> ;资源和内容 <code>mimeType</code> ;工具结果 <code>isError</code> / <code>structuredContent</code> ;标注结果 <code>nextCursor</code> ; <code>serverInfo</code> / <code>protocolVersion</code> 初始化结果; 采样参数字段( <code>systemPrompt</code> , <code>maxTokens</code> , <code>stopSequences</code> , <code>modelPreferences</code> , <code>toolChoice</code> ); <code>requestedSchema</code> 引线参数; <code>resourceTemplates</code> 资源流转列表结果; <code>hasMore</code> 完成时; 和 <code>uriTemplate</code> 资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each bridged read emits a <code>FastMCPDeprecationWarning</code> pointing you at the snake_case name (<code>tools[0].input_schema</code> here). The bridge covers the fields users actually read: <code>inputSchema</code>/<code>outputSchema</code> on tools; <code>readOnlyHint</code>, <code>destructiveHint</code>, <code>idempotentHint</code>, and <code>openWorldHint</code> on tool annotations; <code>mimeType</code> on resources and content; <code>isError</code>/<code>structuredContent</code> on tool results; <code>nextCursor</code> on paginated results; <code>serverInfo</code>/<code>protocolVersion</code> on the initialize result; the sampling parameter fields (<code>systemPrompt</code>, <code>maxTokens</code>, <code>stopSequences</code>, <code>modelPreferences</code>, <code>toolChoice</code>); <code>requestedSchema</code> on elicitation parameters; <code>resourceTemplates</code> on the resource-template list result; <code>hasMore</code> on completions; and <code>uriTemplate</code> on resource templates.</p></details>

<p v-pre>桥由 <code>mcp_camelcase_compat</code> 设置控制，默认为上。 设定为 <code>False</code> (或环境变量 <code>FASTMCP_MCP_CAMELCASE_COMPAT=false</code> ) 关闭 shims，在这种情况下只有蛇_ case names 解决：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The bridge is controlled by the <code>mcp_camelcase_compat</code> setting, which defaults to on. Set it to <code>False</code> (or the environment variable <code>FASTMCP_MCP_CAMELCASE_COMPAT=false</code>) to turn the shims off, in which case only the snake_case names resolve:</p></details>

`python`

<pre v-pre><code>import fastmcp&#10;&#10;fastmcp.settings.mcp_camelcase_compat = False</code></pre>

<p v-pre>完整参考文件请参见设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Settings for the full reference.</p></details>

[全局设置](/mcp/fastmcp/more/settings)

### 协议类型

<p v-pre>每一种协议类型—— <code>TextContent</code> , <code>ImageContent</code> , <code>Tool</code> , <code>ErrorData</code> , <code>Icon</code> , <code>PromptMessage</code> , <code>SamplingMessage</code> , <code>ToolAnnotations</code> ，通知和要求包装类型如 <code>ToolListChangedNotification</code> ，其他所有——现在都生活在一个独立的包中 <code>mcp_types</code> . SDK将包作为 <code>mcp.types</code> 再出口，因此现有的进口继续工作，并保持首选拼写：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every protocol type — <code>TextContent</code>, <code>ImageContent</code>, <code>Tool</code>, <code>ErrorData</code>, <code>Icon</code>, <code>PromptMessage</code>, <code>SamplingMessage</code>, <code>ToolAnnotations</code>, notification and request wrapper types like <code>ToolListChangedNotification</code>, and everything else — now lives in a standalone <code>mcp_types</code> package. The SDK re-exports that package as <code>mcp.types</code>, so existing imports keep working and stay the preferred spelling:</p></details>

`python`

<pre v-pre><code>from mcp.types import TextContent, Tool, ToolAnnotations</code></pre>

<p v-pre>两个名称都对同一个对象进行解析，所以 <code>from mcp_types import X</code> 同样有效——如果依赖没有SDK其余部分的种类，则有用。 改变的就是这些类型上的字段：它们现在是蛇形( <code>input_schema</code> ，而不是 <code>inputSchema</code> )，对象的兼容桥盖 FastMCP 将你交给了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both names resolve to the same objects, so <code>from mcp_types import X</code> is equally valid — useful if you depend on the types without the rest of the SDK. What did change is the fields on those types: they are snake_case now (<code>input_schema</code>, not <code>inputSchema</code>), which the compatibility bridge covers for the objects FastMCP hands you.</p></details>

<p v-pre><code>fastmcp.types</code> 仍然存在，但只持有 FastMCP 类型定义自己(目前只是 <code>Textarea</code> )，用于在基于形式的UI中使多行文本区成形——它不再出口协议类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.types</code> still exists, but holds only types FastMCP defines itself (currently just <code>Textarea</code>, used to render a multiline textarea in form-based UIs) — it does not re-export protocol types.</p></details>

### `McpError` 异形

<p v-pre><code>fastmcp.exceptions.McpError</code> 是SDK的别名 <code>MCPError</code> . 捕捉错误没有改变—— <code>except McpError</code> 仍然捕捉到SDK提出的错误，读 <code>err.error.code</code> 仍然有效：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.exceptions.McpError</code> is an alias of the SDK's <code>MCPError</code>. Catching errors is unchanged — <code>except McpError</code> still catches SDK-raised errors, and reading <code>err.error.code</code> still works:</p></details>

`python`

<pre v-pre><code>from fastmcp.exceptions import McpError&#10;&#10;try:&#10;    ...&#10;except McpError as err:&#10;    print(err.error.code)</code></pre>

### 保留的行为

<p v-pre>少数触摸SDK的客户端行为被保留，所以不需要改变任何：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A few client behaviors that touch the SDK are preserved so you don't have to change anything:</p></details>

<p v-pre>- <code>Client(timeout=...)</code> 接受一个 <code>timedelta</code> 和一个平面浮点数秒，和以前一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Client(timeout=...)</code> accepts both a <code>timedelta</code> and a plain float number of seconds, as before.</p></details>

<p v-pre>- <code>client.ping()</code> 返回一个 <code>bool</code> 在握手时代连接。 在无会话 <code>2026-07-28</code> 时代 <code>ping</code> 不是路由，并且会提高 <code>MCPError: Method not found</code> —— 针 <code>mode="legacy"</code> 如果你的健康检查依赖于它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client.ping()</code> returns a <code>bool</code> on handshake-era connections. On the sessionless <code>2026-07-28</code> era <code>ping</code> is not routed and raises <code>MCPError: Method not found</code> — pin <code>mode="legacy"</code> if your health checks depend on it.</p></details>

<p v-pre>- <code>client.transport.get_session_id()</code> 在没有会话而非升空的协议时代返回 <code>None</code> 。 (SDK v2从它可流的HTTP传输中移除了会话编号访问; FastMCP 在传输对象上重建它。)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client.transport.get_session_id()</code> returns <code>None</code> on protocol eras that have no session, rather than raising. (The SDK v2 removed session-id access from its streamable HTTP transport; FastMCP reconstructs it on the transport object.)</p></details>

## 改变你必须改变的

<p v-pre>上面的一切， FastMCP 为你处理。 剩下的什么生活在你自己的代码中，在那里 FastMCP 无法到达——你如何构造错误，你交给传输的自定义的HTTP客户端，以及你到达的 FastMCP 的表面进入原始的SDK对象的任何地方。 每个表面在导入或调用时作为明显的故障，每个表面都是机械固定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Everything above, FastMCP handled for you. What remains lives in your own code, where FastMCP can't reach it — how you construct errors, the custom HTTP clients you hand to a transport, and any place you reach past FastMCP's surfaces into the raw SDK objects. Each surfaces as a clear failure at import or call time, and each is a mechanical fix.</p></details>

<p v-pre><code>McpError</code> 建设。 V1 包装一个 <code>ErrorData</code> 并传过它的位置失败 SDK v2 下的图案为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>McpError</code> construction. The v1 pattern of wrapping an <code>ErrorData</code> and passing it positionally fails under SDK v2 with:</p></details>

<pre v-pre><code>TypeError: MCPError.__init__() missing 1 required positional argument: 'message'</code></pre>

<p v-pre>注意，消息将类打印为 <code>MCPError</code> (上)，尽管你的代码写了 <code>McpError</code> ——旧名是SDK重新命名的类的别名。 以关键词参数构建错误：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note the message prints the class as <code>MCPError</code> (uppercase) even though your code wrote <code>McpError</code> — the old name is an alias for the SDK's renamed class. Construct the error with keyword arguments instead:</p></details>

`python testskip`

<pre v-pre><code>from fastmcp.exceptions import McpError&#10;&#10;# Before (raises TypeError under SDK v2):&#10;#   raise McpError(ErrorData(code=-32000, message="Client not supported"))&#10;&#10;# After:&#10;raise McpError(code=-32000, message="Client not supported")</code></pre>

<p v-pre>抓捕和 <code>err.error.code</code> 没有改变——只有建筑被移动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Catching and <code>err.error.code</code> are unchanged — only construction moved.</p></details>

<p v-pre>Raw会话访问查看 v2 对象。 如果通过 FastMCP 客户端和服务器表面进入 <code>client.session</code> , <code>ctx.session</code> ，或进入 <code>ctx.request_context</code> 的内部，则现在持有带有蛇_case字段的原始SDK v2对象和v2方法签名。 FastMCP 不包装这些; 取决于其v1形状的代码需要更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raw session access sees v2 objects. If you reach past FastMCP's client and server surfaces into <code>client.session</code>, <code>ctx.session</code>, or the internals of <code>ctx.request_context</code>, you're now holding raw SDK v2 objects with snake_case fields and the v2 method signatures. FastMCP does not wrap these; code that depends on their v1 shape needs updating.</p></details>

<p v-pre>FastMCP 现在只使用 httpx2. FastMCP 已经用 httpx2 替换了 <code>httpx</code> ，这是下一代 httpx叉子，贯穿其整个HTTP堆栈——客户端传输和每个服务器侧路径(自动提供商， OpenAPI 集成，版本检查). <code>httpx</code> 不再是一个 FastMCP 依赖。 如果将定制客户端或工厂传入 FastMCP 客户端传输—— <code>StreamableHttpTransport(httpx_client_factory=...)</code> , <code>SSETransport(httpx_client_factory=...)</code> , <code>OAuth(httpx_client_factory=...)</code> , 或者自定义 <code>httpx.Auth</code> as <code>Client(auth=...)</code> —这些对象现在必须是 httpx2. httpx2是带有相同公共 API 的 drop-infork，所以更改是导入交换：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP now uses httpx2 exclusively. FastMCP has replaced <code>httpx</code> with httpx2, a next-generation httpx fork, across its entire HTTP stack — client transports and every server-side path (auth providers, the OpenAPI integration, the version check). <code>httpx</code> is no longer a FastMCP dependency. If you pass a custom client or factory into a FastMCP client transport — <code>StreamableHttpTransport(httpx_client_factory=...)</code>, <code>SSETransport(httpx_client_factory=...)</code>, <code>OAuth(httpx_client_factory=...)</code>, or a custom <code>httpx.Auth</code> as <code>Client(auth=...)</code> — those objects must now be httpx2. httpx2 is a drop-in fork with the same public API, so the change is an import swap:</p></details>

[httpx2](https://pypi.org/project/httpx2/)

`python testskip`

<pre v-pre><code># Before&#10;import httpx&#10;&#10;transport = StreamableHttpTransport(&#10;    "https://example.com/mcp",&#10;    httpx_client_factory=lambda **kwargs: httpx.AsyncClient(verify=False, **kwargs),&#10;)&#10;&#10;# After&#10;import httpx2&#10;&#10;transport = StreamableHttpTransport(&#10;    "https://example.com/mcp",&#10;    httpx_client_factory=lambda **kwargs: httpx2.AsyncClient(verify=False, **kwargs),&#10;)</code></pre>

<p v-pre><code>client</code> 你传给 <code>FastMCP.from_openapi(client=...)</code> (和 <code>OpenAPIProvider(client=...)</code> )的，现在应该是 <code>httpx2.AsyncClient</code> . 现有的 <code>httpx.AsyncClient</code> 例仍通过鸭打字暂时接受，但发出一个 <code>FastMCPDeprecationWarning</code> ，并将在未来发行时被拒绝。 在自己的工具内制造的HTTP完全属于你，并且不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>client</code> you pass to <code>FastMCP.from_openapi(client=...)</code> (and <code>OpenAPIProvider(client=...)</code>) should now be an <code>httpx2.AsyncClient</code>. Existing <code>httpx.AsyncClient</code> instances remain temporarily accepted via duck typing, but emit a <code>FastMCPDeprecationWarning</code> and will be rejected in a future release. HTTP made inside your own tools is entirely yours and is unaffected.</p></details>

<p v-pre>最微妙的休息是例外处理器，没有类型检查器会抓住它。 <code>httpx</code> 很可能仍然安装在您的环境中(Anthropic,OpenAI，以及Google SDKs的旧版发布都依赖于它，其他许多库也依赖它)，因此，可以捕捉到旧httpx例外的代码大约 FastMCP 仍然在调用导入，并且仍然进行类型检查——它只是永远不匹配，因为 FastMCP 现在提出了 <code>httpx2</code> 例外。 处理器静静地变成死密码：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The subtlest break is exception handlers, and no type checker will catch it. <code>httpx</code> may well remain installed in your environment (older releases of the Anthropic, OpenAI, and Google SDKs depend on it, as do many other libraries), so code that catches old-httpx exceptions around FastMCP calls still imports and still type-checks — it just never matches, because FastMCP now raises <code>httpx2</code> exceptions. The handler silently becomes dead code:</p></details>

`python`

<pre v-pre><code>import httpx  # if httpx is still installed, this import works&#10;&#10;&#10;async def fetch(client, url):&#10;    try:&#10;        return await client.call_tool("fetch", {"url": url})&#10;    except httpx.ConnectError:  # dead code: FastMCP now raises httpx2.ConnectError&#10;        return fallback()</code></pre>

<p v-pre>将您的密码库( <code>except httpx.</code> ) 打开，把这些操作器移到 <code>httpx2</code> 。 例外等级匹配名词，所以定型是导入互换——硬段记似看。 自动覆盖一个地方：例外：在您的工具和资源内提出的例外。 (例如，其旧httpx调用获得429 个命令的工具 ) 仍然被映射到 <code>ToolError</code> / <code>ResourceError</code> 由 FastMCP '错误边界，即承认两个库在过渡期间的例外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Grep your codebase for <code>except httpx.</code> and move those handlers to <code>httpx2</code>. The exception hierarchies match name-for-name, so the fix is an import swap — the hard part is remembering to look. One place you are covered automatically: exceptions raised *inside your tools and resources* (for example, a tool whose own old-httpx call gets a 429) are still mapped to <code>ToolError</code>/<code>ResourceError</code> by FastMCP's error boundary, which recognizes both libraries' exceptions during the transition.</p></details>

<p v-pre>两个运行时的行为随 httpx2 转变，由于开关现在是批发的，它们适用于所有 FastMCP HTTP——包括服务器-自动上游调用，而不仅仅是客户端路径。 TLS验证使用操作系统的信托商店(通过 <code>truststore</code> ，荣誉 <code>SSL_CERT_FILE</code> / <code>SSL_CERT_DIR</code> )代替捆绑的certifi CA套装，因此公司-CA或certifi绑定的套装可能进行不同的验证。 而 FastMCP HTTP日志器从 <code>httpx</code> / <code>httpcore.*</code> 更名为 <code>httpx2</code> / <code>httpcore2.*</code> ——更新任何通过日志器名选择HTTP堆栈的日志过滤器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two runtime behaviors shift with httpx2, and because the switch is now wholesale they apply to all FastMCP HTTP — including server-auth upstream calls, not just the client path. TLS verification uses the operating system's trust store (via <code>truststore</code>, honoring <code>SSL_CERT_FILE</code>/<code>SSL_CERT_DIR</code>) instead of the bundled certifi CA set, so corporate-CA or certifi-pinned setups may verify differently. And the FastMCP HTTP loggers are renamed from <code>httpx</code>/<code>httpcore.*</code> to <code>httpx2</code>/<code>httpcore2.*</code> — update any logging filters that select the HTTP stack by logger name.</p></details>

## 已删除 FastMCP 4

<p v-pre>警告整个3.x线的弃用在4.0中去除。 与上面的桥式变化不同，这些变化在调用站点立即失败——a <code>ModuleNotFoundError</code> , <code>ImportError</code> , <code>AttributeError</code> ，或 <code>TypeError</code> ——所以没有任何东西会默默地降解。 每架都有直接的替换装置，而固定装置是机械的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecations that warned throughout the 3.x line are removed in 4.0. Unlike the bridged changes above, these fail immediately at the call site — a <code>ModuleNotFoundError</code>, <code>ImportError</code>, <code>AttributeError</code>, or <code>TypeError</code> — so nothing degrades silently. Every one has a direct replacement, and the fix is mechanical.</p></details>

### 移动的导入

<p v-pre>代理 OpenAPI ，以及应用整合迁至永久住宅，内部组件类不再从旧的化名中再出口：.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The proxy, OpenAPI, and app integrations moved to their permanent homes, and the internal component classes are no longer re-exported from their old aliases:</p></details>

<table v-pre><tbody><tr><th>删除的导入</th><th>替换</th></tr><tr><td><code>fastmcp.server.proxy</code></td><td><code>fastmcp.server.providers.proxy</code></td></tr><tr><td><code>fastmcp.server.openapi</code> (和 <code>FastMCPOpenAPI</code> ).</td><td><code>FastMCP</code> 带有 <code>OpenAPIProvider</code> 从 <code>fastmcp.server.providers.openapi</code> 发音</td></tr><tr><td><code>fastmcp.experimental.server.openapi</code></td><td><code>fastmcp.server.providers.openapi</code></td></tr><tr><td><code>fastmcp.experimental.utilities.openapi</code></td><td><code>fastmcp.utilities.openapi</code></td></tr><tr><td><code>fastmcp.server.apps</code>, <code>fastmcp.server.app</code></td><td><code>fastmcp.apps</code> (e.g. <code>AppConfig</code> )或 <code>fastmcp</code> ( <code>FastMCPApp</code> ).</td></tr><tr><td><code>Tool</code> / <code>ToolResult</code> 从 <code>fastmcp.tools.tool</code></td><td><code>fastmcp.tools</code></td></tr><tr><td><code>Resource</code> 发自 <code>fastmcp.resources.resource</code></td><td><code>fastmcp.resources</code></td></tr><tr><td><code>Prompt</code> / <code>Message</code> 从 <code>fastmcp.prompts.prompt</code></td><td><code>fastmcp.prompts</code></td></tr><tr><td><code>FunctionTool</code> / <code>ParsedFunction</code> / <code>tool</code> 从 <code>fastmcp.tools.tool</code> 开始。</td><td><code>fastmcp.tools.function_tool</code></td></tr><tr><td><code>FunctionResource</code> / <code>resource</code> 从 <code>fastmcp.resources.resource</code></td><td><code>fastmcp.resources.function_resource</code></td></tr><tr><td><code>FunctionPrompt</code> / <code>prompt</code> 从 <code>fastmcp.prompts.prompt</code></td><td><code>fastmcp.prompts.function_prompt</code></td></tr><tr><td><code>OpenAISamplingHandler</code> 发自 <code>fastmcp.experimental.sampling.handlers</code></td><td><code>fastmcp.client.sampling.handlers.openai</code></td></tr><tr><td><code>AuthCheck</code> / <code>AuthContext</code> / <code>require_scopes</code> / <code>require_roles</code> / <code>restrict_tag</code> / <code>run_auth_checks</code> 从 <code>fastmcp.server.auth.authorization</code> .</td><td><code>fastmcp.server.auth</code></td></tr><tr><td><code>run_auth_checks_with_shortfall</code> / <code>scope_requirements</code> 从 <code>fastmcp.server.auth.authorization</code></td><td><code>fastmcp.utilities.authorization</code></td></tr><tr><td><code>SkillsProvider</code></td><td><code>SkillsDirectoryProvider</code> 发自 <code>fastmcp.skills.provider</code></td></tr><tr><td><code>TaskConfig</code> 发自 <code>fastmcp.server.tasks</code></td><td><code>fastmcp.utilities.tasks</code></td></tr><tr><td><code>CurrentDocket</code> / <code>CurrentWorker</code> 从 <code>fastmcp.dependencies</code></td><td><code>fastmcp_tasks.dependencies</code></td></tr><tr><td><code>fastmcp.server.sampling</code> (和 <code>SamplingTool</code> ).</td><td>以服务器侧采样方式删除</td></tr></tbody></table>

<p v-pre>同一个家族的两个重名之所以值得呼唤，是因为这两个名字没有兼容性化名。 反应-捕捉包装器模型丢失了拼写字型—— <code>CachableToolResult</code> , <code>CachablePromptResult</code> ，他们的兄弟姐妹成为 <code>CacheableToolResult</code> , <code>CacheablePromptResult</code> 等——所以从 <code>fastmcp.server.middleware.caching</code> 导入旧拼写法就提高了 <code>ImportError</code> . 而 <code>PromptToolMiddleware</code> / <code>ResourceToolMiddleware</code> 则被弃用，赞成 <code>PromptsAsTools</code> / <code>ResourcesAsTools</code> 变型从 <code>fastmcp.server.transforms</code> ( <code>ToolInjectionMiddleware</code> 基级保留在 <code>fastmcp.server.middleware.tool_injection</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two renames in the same family are worth calling out because they have no compatibility alias. The response-caching wrapper models lost a spelling typo — <code>CachableToolResult</code>, <code>CachablePromptResult</code>, and their siblings became <code>CacheableToolResult</code>, <code>CacheablePromptResult</code>, etc. — so an import of the old spelling from <code>fastmcp.server.middleware.caching</code> raises <code>ImportError</code>. And <code>PromptToolMiddleware</code> / <code>ResourceToolMiddleware</code> are gone in favor of the <code>PromptsAsTools</code> / <code>ResourcesAsTools</code> transforms from <code>fastmcp.server.transforms</code> (the <code>ToolInjectionMiddleware</code> base class is retained at <code>fastmcp.server.middleware.tool_injection</code>).</p></details>

### 删除服务器方法

<p v-pre><code>FastMCP</code> 这些方法和关键词自3.0起就已经警告，现在被删除：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These <code>FastMCP</code> methods and keywords have warned since 3.0 and are now removed:</p></details>

<table v-pre><tbody><tr><th>已移除</th><th>替换</th></tr><tr><td><code>FastMCP.as_proxy(sub)</code></td><td><code>create_proxy(sub)</code> (出自 <code>fastmcp.server</code> ).</td></tr><tr><td><code>mcp.import_server(sub)</code></td><td><code>mcp.mount(sub)</code></td></tr><tr><td><code>mcp.mount(sub, prefix="x")</code></td><td><code>mcp.mount(sub, namespace="x")</code></td></tr><tr><td><code>mcp.mount(sub, as_proxy=True)</code></td><td>与 <code>create_proxy(sub)</code> 相包装，然后 <code>mount</code> 代理</td></tr><tr><td><code>mcp.add_tool_transformation(name, cfg)</code></td><td><code>mcp.add_transform(ToolTransform(&#123;name: cfg&#125;))</code></td></tr><tr><td><code>mcp.remove_tool_transformation(name)</code></td><td>删除(是无操作); 隐藏工具 <code>mcp.disable(keys=&#123;...&#125;)</code></td></tr><tr><td><code>mcp.remove_tool(name)</code></td><td><code>mcp.local_provider.remove_tool(name)</code></td></tr></tbody></table>

<p v-pre>其中两个替代不是精确的行为交换。 <code>create_proxy</code> 将其目标作为第一个位置参数( <code>target</code> )，因此像 <code>as_proxy(backend=server)</code> 这样的关键词调变为 <code>create_proxy(server)</code> ，而不是重用旧关键词。 而 <code>local_provider.remove_tool</code> 在工具缺失时提出一个平面 <code>KeyError</code> ，其中 <code>FastMCP.remove_tool</code> 提出一个 <code>NotFoundError</code> ——更新任何 <code>except NotFoundError</code> 围绕清除的清理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two of these replacements are not exact behavioral swaps. <code>create_proxy</code> takes its target as the first positional argument (<code>target</code>), so a keyword call like <code>as_proxy(backend=server)</code> becomes <code>create_proxy(server)</code> rather than reusing the old keyword. And <code>local_provider.remove_tool</code> raises a plain <code>KeyError</code> when the tool is missing, where <code>FastMCP.remove_tool</code> raised a <code>NotFoundError</code> — update any <code>except NotFoundError</code> cleanup around a removal.</p></details>

<p v-pre><code>mount(as_proxy=True)</code> 用于通过代理(a) MCP -客户执行边界)来引导孩子，而不是直接将其构成。 为了保持这个界限，将孩子包在 <code>create_proxy()</code> 中，并挂载代理;一个平面 <code>mount(child)</code> 在进程中构成孩子。 无论哪种方式，孩子的生命周期和中间器皿现在都运行着——一个直接的挂载不再跳过它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>mount(as_proxy=True)</code> used to route the child through a proxy (an MCP-client execution boundary) rather than composing it directly. To keep that boundary, wrap the child in <code>create_proxy()</code> and mount the proxy; a plain <code>mount(child)</code> composes the child in-process. Either way, the child's lifespan and middleware now run — a direct mount no longer skips them.</p></details>

<p v-pre><code>import_server</code> – <code>mount</code> 是这里的一排不是机械交换，因为两者从未有过相同的语义。 <code>import_server</code> 拍摄了一次性静态快照——它在调用时复制了孩子的工具，资源，以及提示，没有活链接，没有运行孩子的生命周期或中间软件。 <code>mount</code> 是一种活体构成——它与孩子有着活体的连接，运行着孩子的生命周期和中间器皿。 切换后，后来对孩子的改变通过父母的视线变得明显，孩子的生命周期与父母的(服务器启动时进入，持有到停止时——而不是按请求)，孩子的中间器件运行在委托给它的操作上。 如果依赖于冷冻复制行为(稳定的快照，没有孩子的生命周期)，则没有滴入的替换：将孩子的组件直接登记在父母身上，而不是编组两个服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>import_server</code> → <code>mount</code> is the one row here that is not a mechanical swap, because the two never had the same semantics. <code>import_server</code> took a one-time static snapshot — it copied the child's tools, resources, and prompts at call time, with no live link, and did not run the child's lifespan or middleware. <code>mount</code> is a live composition — it holds a live link to the child and runs the child's lifespan and middleware. After switching, later changes to the child become visible through the parent, the child's lifespan runs with the parent's (entered when the server starts, held until it stops — not per request), and the child's middleware runs on the operations delegated to it. If you depended on the frozen-copy behavior (a stable snapshot, no child lifecycle), there is no drop-in replacement: register the child's components on the parent directly instead of composing the two servers.</p></details>

### 删除参数

<p v-pre>3x警告的参数和设置已消失：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Several parameters and settings that warned in 3.x are gone:</p></details>

<p v-pre>-工具 <code>serializer=</code> 从 <code>@tool</code> / <code>mcp.tool()</code> , <code>Tool.from_function</code> , <code>Tool.from_tool</code> ，以及 OpenAPI 工具中移除。 将一个 <code>ToolResult</code> 从你的工具中返回，以完全控制序列化代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool <code>serializer=</code> is removed from <code>@tool</code> / <code>mcp.tool()</code>, <code>Tool.from_function</code>, <code>Tool.from_tool</code>, and the OpenAPI tool. Return a <code>ToolResult</code> from your tool for full control over serialization instead.</p></details>

<p v-pre>- 工具 <code>exclude_args=</code> 被删除。 通过插入来隐藏工具的策略中的一个参数：给它一个 <code>Depends(factory)</code> 默认值(从 <code>fastmcp.dependencies</code> )，其中 <code>factory</code> 是一个调用返回用于载运的参数值的参数。 插入参数从未出现在工具的图案中，这就是 <code>exclude_args</code> 的目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool <code>exclude_args=</code> is removed. Hide a parameter from the tool schema by injecting it instead: give it a <code>Depends(factory)</code> default (from <code>fastmcp.dependencies</code>), where <code>factory</code> is a callable returning the value the argument used to carry. An injected parameter never appears in the tool's schema, which is what <code>exclude_args</code> was for.</p></details>

<p v-pre>- <code>decorator_mode</code> 设置 ( <code>FASTMCP_DECORATOR_MODE</code> ) 及其 <code>"object"</code> 模式被删除。 装饰器总是用元数据附加返回您的原始功能;通过服务器到达组件对象( <code>await mcp.get_tool("name")</code> )，而不是关闭装饰功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The <code>decorator_mode</code> setting (<code>FASTMCP_DECORATOR_MODE</code>) and its <code>"object"</code> mode are removed. Decorators always return your original function with metadata attached; reach the component object through the server (<code>await mcp.get_tool("name")</code>) rather than off the decorated function.</p></details>

<p v-pre>- <code>StreamableHttpTransport(sse_read_timeout=...)</code> 被移除——在SDK v2客户端下是禁行。 通过公众设定读取超时 <code>Client(transport, timeout=...)</code> (a <code>timedelta</code> 或浮点秒)，或者在需要更细的控制时到达自定义 <code>httpx_client_factory</code> . ( <code>SSETransport</code> 仍然接受 <code>sse_read_timeout</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>StreamableHttpTransport(sse_read_timeout=...)</code> is removed — it was a no-op under the SDK v2 client. Set the read timeout through the public <code>Client(transport, timeout=...)</code> (a <code>timedelta</code> or float seconds), or reach for a custom <code>httpx_client_factory</code> when you need finer control. (<code>SSETransport</code> still accepts <code>sse_read_timeout</code>.)</p></details>

<p v-pre>- <code>ctx.elicit()</code> 现在要求 <code>response_type</code> . 暗示(或通过 <code>None</code> )自3.2起就警告，现在提 <code>TypeError</code> . 它产生的空对象方案没有给客户端任何可渲染的，有些还显示出空的，不起作用的形式。 传递一个描述你期待返回的类型—— <code>bool</code> 是确认的正确答案：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.elicit()</code> now requires <code>response_type</code>. Omitting it (or passing <code>None</code>) has warned since 3.2 and now raises <code>TypeError</code>. The empty-object schema it produced gave clients nothing to render, and some showed an empty, non-functional form. Pass a type describing what you expect back — <code>bool</code> is the right answer for a confirmation:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;result = await ctx.elicit("Approve this action?")&#10;&#10;# After&#10;result = await ctx.elicit("Approve this action?", response_type=bool)</code></pre>

<p v-pre>这是服务器授权的 API。 客户端引领处理器仍然收到 <code>response_type=None</code> URL请求和其他服务器发送的空计——该合同没有变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the server-authoring API only. Client elicitation handlers still receive <code>response_type=None</code> for URL requests and for empty schemas sent by other servers — that contract is unchanged.</p></details>

### 后台任务

<p v-pre>后台任务在SDK v2重建期间留下了核心 MCP spec，并作为 <code>io.modelcontextprotocol/tasks</code> 扩展( SEP -2663)返回。 FastMCP 遵循协议：3.x中原为内置服务器的功能，现在是一个注册扩展，作者表面在连接的两侧都发生了变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks left the core MCP spec during the SDK v2 rebuild and came back as the <code>io.modelcontextprotocol/tasks</code> extension (SEP-2663). FastMCP follows the protocol: what was a built-in server feature in 3.x is now a registered extension, and the authoring surface changed on both sides of the connection.</p></details>

<p v-pre>分包的扩展船——在任何进口之前安装 <code>tasks</code> 号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The extension ships in a separate package — install the <code>tasks</code> extra before any of this imports:</p></details>

`toml`

<pre v-pre><code>[project]&#10;dependencies = ["fastmcp[tasks]&gt;=4"]</code></pre>

<p v-pre>在服务器上， <code>task=True</code> 仍然标出一个工具，可以运行在背景中，但它不再自己运行任何东西——扩展是存在的。 注册，否则服务器拒绝启动：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the server, <code>task=True</code> still marks a tool as capable of running in the background, but it no longer runs anything by itself — the extension does. Register it, or the server refuses to start:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;@mcp.tool(task=True)&#10;async def slow_computation(duration: int) -&gt; str:&#10;    """A long-running operation."""&#10;    return "done"</code></pre>

<p v-pre>没有注册，一个 <code>task=True</code> 工具在启动时而不是客户端第一次调用工具时会提高：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without the registration, a <code>task=True</code> tool raises at startup rather than the first time a client calls the tool:</p></details>

<pre v-pre><code>RuntimeError: Task-enabled tools (slow_computation) require the tasks extension,&#10;but no extension with identifier 'io.modelcontextprotocol/tasks' is registered.&#10;Install it with `pip install 'fastmcp[tasks]'` and register it via&#10;`mcp.add_extension(TasksExtension(...))`.</code></pre>

<p v-pre><code>TaskConfig</code> 从 <code>fastmcp.server.tasks</code> 移至 <code>fastmcp.utilities.tasks</code> , <code>CurrentDocket</code> 和 <code>CurrentWorker</code> 的依附关系也移至 <code>fastmcp_tasks.dependencies</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TaskConfig</code> moved from <code>fastmcp.server.tasks</code> to <code>fastmcp.utilities.tasks</code>, and the <code>CurrentDocket</code> and <code>CurrentWorker</code> dependencies moved to <code>fastmcp_tasks.dependencies</code>.</p></details>

<p v-pre><code>task=</code> 现在是一个只使用工具的关键词。 FastMCP 3 接受了资源，资源调制，以及即时的装饰器;将其传递给 <code>@mcp.resource</code> 或 <code>@mcp.prompt</code> 现在加高 <code>TypeError</code> ，没有替换——扩展任务工具只调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>task=</code> is now a tool-only keyword. FastMCP 3 accepted it on resource, resource-template, and prompt decorators as well; passing it to <code>@mcp.resource</code> or <code>@mcp.prompt</code> now raises <code>TypeError</code>, and there is no replacement — the extension tasks tool calls only.</p></details>

<p v-pre>客户端 API 完全更改了形状。 在3.x中，你选择了单调与 <code>task=True</code> 背景执行，并得到了一个把手回。 在4.0 <code>call_tool</code> 中透明地处理一个任务调用：如果服务器在背景中运行该调用，客户端会进行投票以完成，并返回一个同步调用会产生的相同结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client API changed shape entirely. In 3.x you opted a single call into background execution with <code>task=True</code> and got a handle back. In 4.0 <code>call_tool</code> handles a tasked call transparently: if the server runs the call in the background, the client polls it to completion and returns the same result a synchronous call would have produced.</p></details>

`python`

<pre v-pre><code>import fastmcp_tasks  # noqa: F401  — importing anywhere enables client task support&#10;from fastmcp import Client&#10;&#10;&#10;async def run(server):&#10;    async with Client(server) as client:&#10;        return await client.call_tool("slow_computation", {"duration": 10})</code></pre>

<p v-pre>当您想要手柄时——在任务运行时做其他工作，检查，或者取消—— <code>call_tool_task</code> 立即返回一个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you want the handle — to do other work while the task runs, check on it, or cancel it — <code>call_tool_task</code> returns one immediately:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp_tasks import call_tool_task&#10;&#10;&#10;async def run(server):&#10;    async with Client(server) as client:&#10;        task = await call_tool_task(client, "slow_computation", {"duration": 10})&#10;        return await task.result()</code></pre>

<p v-pre>三事随顺从此。 <code>client.call_tool(name, args, task=True)</code> 提高 <code>TypeError</code> ，如 <code>read_resource(task=True)</code> 和 <code>get_prompt(task=True)</code> ——最后两个没有替换。 客户任务支持需要 <code>fastmcp_tasks</code> 在过程中的某个地方被导入，因为这种导入使得 <code>Client</code> 能够发布这种能力。 而任务只谈判在现代连接上，因此一个 <code>mode="legacy"</code> 客户端从来就得不到。 完整图片请见后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Three things follow from this. <code>client.call_tool(name, args, task=True)</code> raises <code>TypeError</code>, as do <code>read_resource(task=True)</code> and <code>get_prompt(task=True)</code> — and those last two have no replacement. Client task support requires <code>fastmcp_tasks</code> to be imported somewhere in the process, since that import is what makes a <code>Client</code> advertise the capability. And tasks are negotiated only on modern connections, so a <code>mode="legacy"</code> client never gets them. See Background Tasks for the full picture.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

## 行为改变

<p v-pre>这些更改编译精细，可以在运行时浮出水面。 第一个是最有可能咬到一个工作3.x服务器的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These changes compile fine and can surface at runtime. The first is the one most likely to bite a working 3.x server.</p></details>

<p v-pre><code>ctx.elicit()</code> 不再到达默认客户端。 Eligaring在4.0中被时代化： <code>ctx.elicit()</code> 工作在握手时代连接( 2025-11-25 )，并提升现代 <code>2026-07-28</code> 协议，它没有运行工具的后通道来推倒一个请求。 因为 <code>fastmcp.Client</code> 现在默认为 <code>mode="auto"</code> ，一个普通客户端会谈判现代对抗 FastMCP 服务器——因此在3.x中欣然引出的工具现在没有发出呼吁：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.elicit()</code> no longer reaches a default client. Elicitation is era-gated in 4.0: <code>ctx.elicit()</code> works on handshake-era connections (≤ 2025-11-25) and raises on the modern <code>2026-07-28</code> protocol, which has no back-channel for a running tool to push a request down. Because <code>fastmcp.Client</code> now defaults to <code>mode="auto"</code>, an ordinary client negotiates the modern era against a FastMCP server — so a tool that elicited happily in 3.x now fails the call:</p></details>

<pre v-pre><code>ToolError: elicitation via server-initiated requests is unavailable on 2026-07-28 connections.</code></pre>

<p v-pre>门在双向上是严格的，因此它才变得可以调试：一个在握手连接上返回输入请求的守护工具，会提高镜像错误而不是悄悄的失态。 汝等有三法门。 重写工具作为守护工具，使* 返回* 描述它需要的输入，这是在现代连接上起作用的形式。 分局 <code>ctx.request_context.protocol_version</code> ，如果服务于两个时代，则保持两条道路。 或者让这个服务器的客户端在握手时代与 <code>Client(server, mode="legacy")</code> ，它留下 <code>ctx.elicit()</code> 如文一样工作。 见以利利支两形并立。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The gate is strict in both directions, which is what makes it debuggable: a guard tool that returns an input request on a handshake connection raises the mirror-image error rather than misbehaving quietly. You have three ways forward. Rewrite the tool as a guard tool that *returns* a description of the input it needs, which is the form that works on modern connections. Branch on <code>ctx.request_context.protocol_version</code> and keep both paths if you serve both eras. Or keep this server's clients on the handshake era with <code>Client(server, mode="legacy")</code>, which leaves <code>ctx.elicit()</code> working as written. See Elicitation for the two shapes side by side.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

<p v-pre><code>Client("server.py")</code> 警告。 从字符串中推断一个 stdio 传输被弃用，将在 FastMCP 5中被删除，而当一个字符串将仅指URL. 今天，一个字符串将一个已有的 <code>.py</code> 或 <code>.js</code> 文件命名，仍然启动该脚本，但会发出一个 <code>FastMCPDeprecationWarning</code> . 传递一个 <code>pathlib.Path</code> ，明确表示值是脚本，或构建一个 <code>StdioTransport</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Client("server.py")</code> warns. Inferring a stdio transport from a string is deprecated and will be removed in FastMCP 5, when a string will only ever mean a URL. Today a string that names an existing <code>.py</code> or <code>.js</code> file still starts that script, but emits a <code>FastMCPDeprecationWarning</code>. Pass a <code>pathlib.Path</code> to say explicitly that the value is a script, or build a <code>StdioTransport</code>:</p></details>

`python testskip`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;&#10;client = Client(Path("server.py"))</code></pre>

<p v-pre>中间软件看到了它从未见过的交通量。 调度现在开始在SDK的中间软件层，每个传送消息的单点通过，所以 <code>on_message</code> , <code>on_request</code> , <code>on_notification</code> 观察一个客户端发送的每一个信息——包括 <code>notifications/cancelled</code> , <code>notifications/initialized</code> ，以及 <code>notifications/progress</code> , 并且包括未到达处理器前失败的请求，例如未知的方法或 <code>tools/call</code> 其参数失败验证的请求。 3X里那些没到钩子上 中件软件假设它看到的每条消息都是一个roubable请求，或者算出消息来测量工具流量，需要守护消息类型。 操作钩( <code>on_call_tool</code> , <code>on_list_tools</code> ，以及其余)不受影响：它们仍然每个请求精确射击一次，仍然收到打字组件结果。 看中间软件看到什么</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware sees traffic it never saw before. Dispatch now begins in the SDK's middleware layer, the single point every inbound message passes through, so <code>on_message</code>, <code>on_request</code>, and <code>on_notification</code> observe *every* message a client sends — including <code>notifications/cancelled</code>, <code>notifications/initialized</code>, and <code>notifications/progress</code>, and including requests that fail before reaching a handler, such as an unknown method or a <code>tools/call</code> whose params fail validation. In 3.x those never reached your hooks. Middleware that assumed every message it saw was a routable request, or that counted messages to measure tool traffic, needs a guard on the message type. The operation hooks (<code>on_call_tool</code>, <code>on_list_tools</code>, and the rest) are unaffected: they still fire exactly once per request and still receive typed component results. See What middleware sees.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre>模板资源默认进行路径筛选。 现在每个模板资源都有其提取的参数值检查路径逆变( <code>..</code> 段)，绝对路径，以及您的处理器运行前的无效字节*，在服务器读取的阻断点。 被拒绝的读取返回一个非叶“ 资源未找到” 错误。 只有独立的 <code>..</code> 段算作曲面，因此仅包含点( <code>file.tar.gz</code> , <code>HEAD~3..HEAD</code> )和点文件( <code>.env</code> )的值仍然通过。 如果模板合法接受 <code>..</code> - 包含或绝对值，则以 <code>ResourceSecurity(exempt_params=&#123;...&#125;)</code> 免除参数，以 <code>security=None</code> 禁用每个组件的检查，或以 <code>FastMCP(resource_security=...)</code> 设置全服务器默认值。 见资源 – 路径安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Templated resources are path-screened by default. Every templated resource now has its extracted parameter values checked for path-traversal (<code>..</code> segments), absolute paths, and null bytes *before your handler runs*, at the server's read chokepoint. A rejected read returns a non-leaky "resource not found" error. Only a standalone <code>..</code> segment counts as traversal, so values that merely contain dots (<code>file.tar.gz</code>, <code>HEAD~3..HEAD</code>) and dotfiles (<code>.env</code>) still pass. If a template legitimately accepts <code>..</code>-bearing or absolute values, exempt the parameter with <code>ResourceSecurity(exempt_params=&#123;...&#125;)</code>, disable the check per-component with <code>security=None</code>, or set a server-wide default with <code>FastMCP(resource_security=...)</code>. See Resources → Path Security.</p></details>

[资源与资源模板](/mcp/fastmcp/servers/resources)

<p v-pre>资源未找到的现在返回 <code>-32602</code> . 核心中缺失资源的线条错误代码 <code>resources/read</code> 处理器更改为 <code>-32002</code> 改为 <code>-32602</code> ( <code>INVALID_PARAMS</code> 单位， SEP -2164). 人可读消息("资源未找到：......")没有改变，因此这只影响在数字代码上匹配的客户端——更新那些期待 <code>-32602</code> . (选择输入 <code>ErrorHandlingMiddleware</code> 保持自己的按方法预设代码映射; 使用 <code>transform_errors=True</code> 运行它仍然可以映射到一个没有找到的代码，所以它不受这个变化的影响。)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource-not-found now returns <code>-32602</code>. The wire error code for a missing resource from the core <code>resources/read</code> handler changed from <code>-32002</code> to <code>-32602</code> (<code>INVALID_PARAMS</code>, per SEP-2164). The human-readable message ("Resource not found: ...") is unchanged, so this only affects clients that matched on the numeric code — update those to expect <code>-32602</code>. (The opt-in <code>ErrorHandlingMiddleware</code> keeps its own per-method-prefix code mapping; if you run it with <code>transform_errors=True</code> it can still map not-found to a different code, so it is unaffected by this change.)</p></details>

<p v-pre>OAuth 其 <code>issuer_url</code> 与 <code>base_url</code> 的服务器有不同之处，可以重新授权客户端一次。 <code>issuer_url</code> 存在所以服务器的 OAuth 身份可以与URL不同，它的端点被挂载在——通常的案例是 <code>/api</code> 下的服务器，其发现生活在主机根。 它现在在授权服务器元数据中提供 <code>issuer</code> , <code>iss</code> 在每一个符号上对服务器薄荷的声称， RFC 9207 <code>iss</code> 在授权响应上提供; <code>base_url</code> 仍然提供 <code>authorization_endpoint</code> , <code>token_endpoint</code> ，其余的，因为那是路线实际挂载的地方。 这两款值之前都来自 <code>base_url</code> ，它发表了一个 <code>issuer</code> 与客户端刚刚在 RFC 8414 上完成的发现的URL相矛盾——一个文件 RFC 8414 §3.3要求严格的客户端拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An OAuth server whose <code>issuer_url</code> differs from its <code>base_url</code> re-authorizes its clients once. <code>issuer_url</code> exists so a server's OAuth identity can differ from the URL its endpoints are mounted at — the usual case being a server under <code>/api</code> whose discovery lives at the host root. It now supplies the <code>issuer</code> in the authorization server metadata, the <code>iss</code> claim on every token the server mints, and the RFC 9207 <code>iss</code> on authorization responses; <code>base_url</code> still supplies <code>authorization_endpoint</code>, <code>token_endpoint</code>, and the rest, because that is where the routes are actually mounted. Both values previously came from <code>base_url</code>, which published an <code>issuer</code> contradicting the URL the client had just performed discovery at — a document RFC 8414 §3.3 requires a strict client to reject.</p></details>

<p v-pre>更正的代价是已经存在于野外的符号上的 <code>iss</code> ，因此落在了自己铸造符号的提供商身上—— <code>OAuthProxy</code> 和所有建在它上的东西。 访问*和*刷新符载着索赔，验证者精确地比较，因此客户端无法刷新整个升级过程;这是一次性的全版重新授权。 互动客户端重新催化并自行恢复，而持有长寿刷新符的无头部署需要有人重新授权。 计划升级一个窗口，因为它是可以接受的。 如果身份提供者为这个服务器提供薄荷 SEP -990 ID-JAG断言，那么在新发行商重新点 <code>aud</code> ——除非您将预期值与 <code>IdentityAssertion(audience=...)</code> 定值，该值将覆盖发行商，并保持未变的工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The cost of the correction is the <code>iss</code> on tokens already in the wild, so it falls on the providers that mint their own tokens — <code>OAuthProxy</code> and everything built on it. Access *and* refresh tokens carry the claim, and the verifier compares it exactly, so clients cannot refresh their way across the upgrade; it is a one-time full re-authorization. Interactive clients re-prompt and recover on their own, while a headless deployment holding a long-lived refresh token needs someone to re-authorize it. Plan the upgrade for a window where that is acceptable. If an identity provider mints SEP-990 ID-JAG assertions for this server, repoint their <code>aud</code> at the new issuer too — unless you pin the expected value with <code>IdentityAssertion(audience=...)</code>, which overrides the issuer and keeps working untouched.</p></details>

<p v-pre>离开 <code>issuer_url</code> 未设置，或设置为与 <code>base_url</code> 相同值的服务器，不受影响。 它默认为 <code>base_url</code> ，元数据与铸币 <code>iss</code> 与3.x生产内容的字节一致。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Servers that leave <code>issuer_url</code> unset, or set it to the same value as <code>base_url</code>, are unaffected. It defaults to <code>base_url</code>, and the metadata and minted <code>iss</code> are byte-identical to what 3.x produced.</p></details>

## 弃用时间线

<p v-pre>骆驼Case桥是移民援助，不是永久性固定设施。 今天工作，警告每个桥面阅读，以便你找到和更新受影响的调用网站。 计划将您的读数迁移到蛇_ case:shims将在未来的发行中被移除，之后只有蛇_case names解决——今天通过设置得到的状态 <code>mcp_camelcase_compat = False</code> . 关掉引爆装置是展示你代码中显示的每件骆驼箱的好方法 <code>AttributeError</code> 在闪电消失之前</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The camelCase bridge is a migration aid, not a permanent fixture. It works today and warns on every bridged read so you can find and update the affected call sites. Plan to migrate your reads to snake_case: the shims will be removed in a future release, after which only the snake_case names resolve — the same state you get today by setting <code>mcp_camelcase_compat = False</code>. Turning the setting off is a good way to surface every remaining camelCase read in your code as a hard <code>AttributeError</code> before the shims go away.</p></details>

## SDK 弃用警告

<p v-pre><code>ctx.info</code> (客户日志) 的普通使用释放 SDK 级 <code>MCPDeprecationWarning</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ordinary use of <code>ctx.info</code> (client logging) emits an SDK-level <code>MCPDeprecationWarning</code>:</p></details>

<pre v-pre><code>The logging capability is deprecated as of 2026-07-28 (SEP-2577)</code></pre>

<p v-pre>警告来自 MCP SDK，而不是 FastMCP ，而且是良性的。 <code>ctx.info</code> ，其余的日志记录方法则持续在每个时代，包括现代的时代运作——一个日志信息是*通知*，它搭载着已经打开的调用器的响应流。 SDK是指示协议对能力声明的方向，而不是通知本身。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The warning comes from the MCP SDK, not from FastMCP, and it is benign. <code>ctx.info</code> and the rest of the logging methods keep working on every era, including the modern one — a log message is a *notification*, which rides the response stream the caller already opened. The SDK is signaling the protocol's direction for the capability declaration, not the notification itself.</p></details>

## 协议版本支持

<p v-pre>FastMCP 建立在SDK v2上的服务器服务于同一服务器的多个协议时代。 SDK商谈每个客户端所讲的时代：无会话 <code>2026-07-28</code> 时代(通过 <code>server/discover</code> 发现能力)和早期基于会话的握手版本都是同时处理的。 这正式取代了 FastMCP 早先的"仅限最晚协议"的立场——现在一个单一的服务器在协议过渡中与客户端合作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP servers built on the SDK v2 serve multiple protocol eras from the same server. The SDK negotiates the era each client speaks: the sessionless <code>2026-07-28</code> era (which discovers capabilities through <code>server/discover</code>) and earlier session-based handshake versions are all handled simultaneously. This formally supersedes FastMCP's earlier "latest protocol only" stance — a single server now works with clients across the protocol transition.</p></details>

<p v-pre><code>ctx.sample()</code> , <code>ctx.sample_step()</code> , <code>ctx.list_roots()</code> 从 <code>Context</code> ，连同 <code>sampling_handler=</code> 和 <code>sampling_handler_behavior=</code> 的论据从 <code>FastMCP()</code> . 触摸被移除的方法在每个时代都提升 <code>AttributeError</code> , <code>FastMCP(sampling_handler=...)</code> 则提升一个 <code>TypeError</code> 命名迁移，因此在升级而不是生产时，断裂面会与任何客户在现代谈判时碰巧出现的客户端相对。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.sample()</code>, <code>ctx.sample_step()</code>, and <code>ctx.list_roots()</code> are gone from <code>Context</code>, along with the <code>sampling_handler=</code> and <code>sampling_handler_behavior=</code> arguments to <code>FastMCP()</code>. Touching a removed method raises <code>AttributeError</code> on every era, and <code>FastMCP(sampling_handler=...)</code> raises a <code>TypeError</code> naming the migration, so the break surfaces when you upgrade rather than in production against whichever client happens to negotiate the modern era.</p></details>

<p v-pre>所有三个*pushed*:服务器向下发送一个活的后通道请求，并屏蔽了答案，无会话协议没有这样的通道。 由于 <code>fastmcp.Client</code> 现在默认谈判现代协议，这种方法会失败于默认客户端。 协议删除的是推，而不是要求——采样，引出，根部都仍然通过守护模式到达客户端，其中一个工具*返回*一个 <code>InputRequiredResult</code> 描述它需要什么，客户端回答，它再次呼唤时附有答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All three *pushed*: the server sent a request down a live back-channel and blocked for the answer, and the sessionless protocol has no such channel. Since <code>fastmcp.Client</code> now negotiates the modern protocol by default, a method like that would fail against a default client. What the protocol removed is the pushing, not the asking — sampling, elicitation, and roots all still reach the client through the guard pattern, where a tool *returns* an <code>InputRequiredResult</code> describing what it needs, the client answers, and it calls again with the answer attached.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

<p v-pre>迁移能力不同。 对于根来说，守护模式是直接替换：一个服务器询问一次并有它需要的东西，所以额外的圆会购买整个答案，当调用者可以仅仅提供时，将路径作为工具参数仍然比较简单。 对于采样，守护路线的工作原理相同，但世代通常属于你的服务器，因为每一回合都是一个完整的请求-响应周期，一代循环会支付这个成本的反复。 从服务器中调用您自己的 API 密钥，您的工具对每个客户端都具有相同的行为，包括从未执行过采样的众多客户端;当点是指定使用调用器的模型时，到达守护路径。 如果借用打呼机的型号*是*你的服务器——你没有自己的钥匙，而象征性的账单从来就没有你支付——留在 FastMCP 3.x上是诚实的答案，直到这个变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Migrating differs by capability. For roots, the guard pattern is the direct replacement: a server asks once and has what it needs, so the extra round buys the whole answer, and taking the paths as tool arguments is simpler still when the caller can just supply them. For sampling, the guard route works the same way, but generation usually belongs in your server, because every round is a full request-response cycle and a generation loop pays that cost repeatedly. Call an LLM from your server with your own API key and your tool behaves the same for every client, including the many that never implemented sampling; reach for the guard route when the point is specifically to use the caller's model. If borrowing the caller's model *is* your server — you hold no key of your own, and the token bill was never yours to pay — staying on FastMCP 3.x is the honest answer until that changes.</p></details>

[采样](/mcp/fastmcp/servers/sampling)

<table v-pre><tbody><tr><th>背景特征</th><th>较早的时代(按会议)</th><th><code>2026-07-28</code> (无会话)</th></tr><tr><td><code>ctx.info</code> /记录通知</td><td>支助</td><td>支助</td></tr><tr><td>工具、资源、提示、完成</td><td>支助</td><td>支助</td></tr><tr><td><code>ctx.elicit</code></td><td>支助</td><td>升起——使用护卫模式(返回 <code>InputRequiredResult</code> )</td></tr><tr><td><code>ctx.sample</code> / <code>ctx.sample_step</code></td><td>方法已删除 —— 调用 LLM 服务器侧</td><td>方法已删除 —— 调用 LLM 服务器侧，或通过守护模式询问</td></tr><tr><td><code>ctx.list_roots</code></td><td>方法已删除 —— 将路径作为工具参数</td><td>方法已删除——通过守护模式询问，或将路径作为工具参数</td></tr><tr><td><code>client.set_logging_level()</code></td><td>支助</td><td>提高- <code>logging/setLevel</code> 需要说明时代缺少的会话</td></tr><tr><td><code>Middleware.on_initialize</code></td><td>连接运行</td><td>永远不要跑——没有 <code>initialize</code> 握手。</td></tr><tr><td>会话状态 ( <code>ctx.set_state</code> 遍及调用)</td><td>届会的持久性</td><td>并不是一味坚持下去，每一个要求都是新的联系</td></tr><tr><td>后台任务 ( <code>task=True</code> ).</td><td>同步运行——从未执行任务</td><td>通过任务扩展支持</td></tr></tbody></table>

<p v-pre>现在，由于在v4中 <code>fastmcp.Client</code> 默认为 <code>mode="auto"</code> ——一个普通的 <code>Client(server)</code> 谈判双方共享的最新协议，而针对一个 FastMCP 服务器是无会话 <code>2026-07-28</code> 时代。 在这个时代没有 <code>initialize</code> 握手，所以一个 <code>Middleware.on_initialize</code> 钩永远不运行;每个请求都是新鲜的连接，所以一个调用中写有 <code>ctx.set_state</code> 的状态在下一个调用中是看不见的;一个调用 <code>ctx.elicit()</code> 升起的工具。 一个在 <code>on_initialize</code> 中打开访问的服务器，依赖于每个会话状态，或者引出中位工具的服务器必须让客户端保持基于会话的时代。 控制器为每个客户： <code>Client(server, mode="legacy")</code> . 没有任何服务器边设置可以限制服务器提供的哪个协议版本，因此，一个其行为取决于握手时代的服务器取决于其调用者选择使用它——这只有在你控制它们时才实用。 而不这样做，则将行为移植到：引出时的守护工具，显示所持有的 <code>ctx.set_state</code> 的会话状态，以及每要求验证所封的 <code>on_initialize</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Several of these bite by default now, because <code>fastmcp.Client</code> defaults to <code>mode="auto"</code> in v4 — an ordinary <code>Client(server)</code> negotiates the newest protocol both sides share, which against a FastMCP server is the sessionless <code>2026-07-28</code> era. On that era there is no <code>initialize</code> handshake, so a <code>Middleware.on_initialize</code> hook never runs; each request is a fresh connection, so state written with <code>ctx.set_state</code> in one call is not visible in the next; and a tool that calls <code>ctx.elicit()</code> raises. A server that gates access in <code>on_initialize</code>, relies on per-session state, or elicits mid-tool must keep its clients on the session-based era. The control is per-client: <code>Client(server, mode="legacy")</code>. There is no server-side setting that restricts which protocol versions a server offers, so a server whose behavior depends on the handshake era depends on its callers opting into it — which is only practical when you control them. If you don't, port the behavior instead: a guard tool for elicitation, session state for what <code>ctx.set_state</code> held, and per-request auth checks for what <code>on_initialize</code> gated.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>客户端没有受到影响。 <code>sampling_handler=</code> 和 <code>roots=</code> 指他们一贯所做的——看到客户端采样和客户端根——一个注册服务于两个路线，因为握手时代服务器的推请求和现代服务器将一个发送器退回给同一个处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client side is unaffected. <code>sampling_handler=</code> and <code>roots=</code> mean what they always did — see client sampling and client roots — and one registration serves both routes, since a handshake-era server's pushed request and a modern server's returned one dispatch to the same handler.</p></details>

[大模型采样](/mcp/fastmcp/clients/sampling) · [客户端根目录](/mcp/fastmcp/clients/roots)

## 更新核对表

<p v-pre>大多数服务器都升级了，没有被移动。 下个清单找出那些不：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most servers upgrade untouched. Work down this list to find the ones that don't:</p></details>

<p v-pre>1. 跳动你的环境。 将任何标点标点在 <code>pydantic&gt;=2.12</code> 或 <code>pydantic-ai-slim&gt;=2.45</code> 下方; 升级 FastAPI 如果解题者抱怨 Starlette <code>&lt;1.0.1</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Bump your environment. Raise any pin below <code>pydantic&gt;=2.12</code> or <code>pydantic-ai-slim&gt;=2.45</code>; upgrade FastAPI if your resolver complains about Starlette <code>&lt;1.0.1</code>.</p></details>

<p v-pre>2. 修复运出的出口。 <code>from mcp.types import X</code> 仍然有效，但更新了从已删除的模块中的任何导入( <code>fastmcp.server.proxy</code> , <code>fastmcp.server.openapi</code> , <code>fastmcp.server.apps</code> , <code>fastmcp.tools.tool</code> / <code>resources.resource</code> / <code>prompts.prompt</code> 组件shims).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Fix imports that moved out. <code>from mcp.types import X</code> still works, but update any import from the removed modules (<code>fastmcp.server.proxy</code>, <code>fastmcp.server.openapi</code>, <code>fastmcp.server.apps</code>, the <code>fastmcp.tools.tool</code> / <code>resources.resource</code> / <code>prompts.prompt</code> component shims).</p></details>

<p v-pre>3. 更新已删除的服务器 API。 交换 <code>as_proxy</code> → <code>create_proxy</code> , <code>import_server</code> → <code>mount</code> , <code>mount(prefix=)</code> → <code>mount(namespace=)</code> ，以及其它被移除的方法和关键词。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Update removed server APIs. Swap <code>as_proxy</code> → <code>create_proxy</code>, <code>import_server</code> → <code>mount</code>, <code>mount(prefix=)</code> → <code>mount(namespace=)</code>, and the other removed methods and keywords.</p></details>

<p v-pre>4. 替换 <code>ctx.sample</code> 和 <code>ctx.list_roots</code> 。 两者都从 <code>Context</code> ，如 <code>FastMCP(sampling_handler=...)</code> 和 <code>sampling_handler_behavior=</code> . 从服务器直接调用 LLM 生成;通过守护模式询问根，或者将文件路径作为工具参数。 以使用调用者模型为目的的服务器应该停留在 FastMCP 3.x上而不是迁移上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Replace <code>ctx.sample</code> and <code>ctx.list_roots</code>. Both are gone from <code>Context</code>, as are <code>FastMCP(sampling_handler=...)</code> and <code>sampling_handler_behavior=</code>. Call an LLM directly from your server for generation; ask for roots through the guard pattern, or take file paths as tool arguments. A server whose purpose is to use the caller's model should stay on FastMCP 3.x rather than migrate.</p></details>

<p v-pre>5. 找到每一个 <code>ctx.elicit()</code> 调用。 它提出了现代连接，这是默认客户端现在谈判的内容。 将工具重写为守护工具，分支在 <code>ctx.request_context.protocol_version</code> 上，或保持客户端在 <code>mode="legacy"</code> 上——参见时代门。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Find every <code>ctx.elicit()</code> call. It raises on modern connections, which is what a default client now negotiates. Rewrite the tool as a guard tool, branch on <code>ctx.request_context.protocol_version</code>, or keep its clients on <code>mode="legacy"</code> — see the era gate.</p></details>

<p v-pre>6. 注册任务扩展。 A <code>task=True</code> 工具需要 <code>mcp.add_extension(TasksExtension())</code> 否则服务器不会启动。 从资源和即时装饰器中掉 <code>task=</code> ，移动 <code>TaskConfig</code> 到 <code>fastmcp.utilities.tasks</code> ，并将客户端侧 <code>call_tool(..., task=True)</code> 替换为plain <code>call_tool</code> 或 <code>call_tool_task</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. Register the tasks extension. A <code>task=True</code> tool needs <code>mcp.add_extension(TasksExtension())</code> or the server won't start. Drop <code>task=</code> from resource and prompt decorators, move <code>TaskConfig</code> to <code>fastmcp.utilities.tasks</code>, and replace client-side <code>call_tool(..., task=True)</code> with plain <code>call_tool</code> or <code>call_tool_task</code>.</p></details>

<p v-pre>7. 更新已删除的工具参数。 替换工具 <code>serializer=</code> (返回 a <code>ToolResult</code> ), <code>exclude_args=</code> (使用 <code>Depends()</code> )，和 <code>StreamableHttpTransport(sse_read_timeout=)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>7. Update removed tool parameters. Replace tool <code>serializer=</code> (return a <code>ToolResult</code>), <code>exclude_args=</code> (use <code>Depends()</code>), and <code>StreamableHttpTransport(sse_read_timeout=)</code>.</p></details>

<p v-pre>8. 修补 <code>McpError</code> 建筑。 位置 <code>McpError(ErrorData(...))</code> 成为关键词 <code>McpError(code=..., message=...)</code> . 捕捉是不变的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>8. Fix <code>McpError</code> construction. Positional <code>McpError(ErrorData(...))</code> becomes keyword <code>McpError(code=..., message=...)</code>. Catching is unchanged.</p></details>

<p v-pre>9. 将 httpx 移动到 httpx2。 Grep for <code>except httpx.</code> and for december <code>httpx_client_factory</code> / <code>httpx.Auth</code> 对象递给 FastMCP ，然后将导入值交换为 <code>httpx2</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>9. Move httpx to httpx2. Grep for <code>except httpx.</code> and for custom <code>httpx_client_factory</code> / <code>httpx.Auth</code> objects handed to FastMCP, and swap the import to <code>httpx2</code>.</p></details>

<p v-pre>10. 决定客户时代。 <code>Client</code> 现在默认为 <code>mode="auto"</code> . 如果服务器依赖于 <code>on_initialize</code> ，每个会话状态，或 <code>ctx.elicit()</code> ，保持客户端在 <code>mode="legacy"</code> 上，或将行为移植到前方——没有服务器侧协议版本限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>10. Decide the client era. <code>Client</code> now defaults to <code>mode="auto"</code>. If a server relies on <code>on_initialize</code>, per-session state, or <code>ctx.elicit()</code>, keep its clients on <code>mode="legacy"</code>, or port the behavior forward — there is no server-side protocol-version restriction.</p></details>

<p v-pre>11. 校验行为改变。 确认合法接受 <code>..</code> 或绝对路径的模板资源被豁免，守护任何现在看到通知和无法循序请求的中间软件，更新任何符合旧 <code>-32002</code> 资源未找到代码的客户端， 并且如果您的服务器在与其 <code>base_url</code> 不同的 <code>issuer_url</code> 下将自己的 OAuth 令牌( <code>OAuthProxy</code> )和基于它的提供者建立起来，那么就安排一次性重新授权其客户端现在需要的时间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>11. Verify behavior changes. Confirm templated resources that legitimately accept <code>..</code> or absolute paths are exempted, guard any middleware that now sees notifications and unroutable requests, update any client that matched the old <code>-32002</code> resource-not-found code, and if your server mints its own OAuth tokens (<code>OAuthProxy</code> and the providers built on it) under an <code>issuer_url</code> that differs from its <code>base_url</code>, schedule the one-time re-authorization its clients now need.</p></details>

<p v-pre>12. 和骆驼场的桥一起跑 在CI中设定 <code>mcp_camelcase_compat = False</code> (或 <code>FASTMCP_MCP_CAMELCASE_COMPAT=false</code> )，在清除shims之前，将每个剩余的骆驼Case表面读作硬 <code>AttributeError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>12. Run with the camelCase bridge off. Set <code>mcp_camelcase_compat = False</code> (or <code>FASTMCP_MCP_CAMELCASE_COMPAT=false</code>) in CI to surface every remaining camelCase read as a hard <code>AttributeError</code> before the shims are removed.</p></details>

<p v-pre>此清单的可执行版本存在于 <code>tests/test_upgrade_from_v3.py</code> :它构建具有代表性的 3. x 风格服务器，并声称它们运行不变，并且将每个被移除的表面钉上它现在引起的准确错误的钉子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The executable version of this checklist lives in <code>tests/test_upgrade_from_v3.py</code>: it builds representative 3.x-style servers and asserts they run unchanged, and pins every removed surface to the exact error it now raises.</p></details>

[tests/test_upgrade_from_v3.py](https://github.com/PrefectHQ/fastmcp/blob/main/tests/test_upgrade_from_v3.py)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
