---
title: "从 FastMCP 2 迁移"
editLink: false
prev: false
next: false
outline: 2
---

# 从 FastMCP 2 迁移

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-fastmcp-2.mdx) · [中文站对照](https://fastmcp.cn/getting-started/upgrading/from-fastmcp-2)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 3中的变化，用于针对 FastMCP 2 的服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>What changed in FastMCP 3 for servers written against FastMCP 2</p></details>

<p v-pre>本指南涵盖断裂变化 a FastMCP 2 服务器在前往 FastMCP 3的途中相遇，最新版本先发布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide covers the breaking changes a FastMCP 2 server meets on its way to FastMCP 3, newest release first.</p></details>

**说明**

<p v-pre>一路走进 FastMCP 4? 你需要这页，升级从 FastMCP 3，按此顺序。 两者描述不同的过渡：这一段涵盖v3 API的更改，而 FastMCP 3的指南涵盖v4下方的 MCP Python SDK v2重建。 当v3弃用后来被彻底删除时，此页标记它在v4中被移除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Going all the way to FastMCP 4? You need this page and Upgrading from FastMCP 3, in that order. The two describe different transitions: this one covers the v3 API changes, while the FastMCP 3 guide covers the MCP Python SDK v2 rebuild underneath v4. Where a v3 deprecation was later removed outright, this page marks it Removed in v4.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3)

## v3.0.0

<p v-pre>对于大多数服务器来说，升级到v3是直截了当的。 下面的断裂变化影响着腐烂的构造器kwargs，同步到同步的切换，少数被重新命名的方法，以及一些不太常用的特性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For most servers, upgrading to v3 is straightforward. The breaking changes below affect deprecated constructor kwargs, sync-to-async shifts, a few renamed methods, and some less commonly used features.</p></details>

### 安装

<p v-pre>既然你已经安装了 <code>fastmcp</code> ，你需要明确要求新版本—— <code>pip install fastmcp</code> 不会升级一个现有的安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Since you already have <code>fastmcp</code> installed, you need to explicitly request the new version — <code>pip install fastmcp</code> won't upgrade an existing installation:</p></details>

`bash`

<pre v-pre><code>pip install --upgrade fastmcp&#10;# or&#10;uv add --upgrade fastmcp</code></pre>

<p v-pre>如果您在要求文件中标注版本或 <code>pyproject.toml</code> ，请将您的标注更新为 <code>fastmcp&gt;=3.0.0,&lt;4</code> . 继续 FastMCP 4是第二首跳：完成这首页，然后通过升级从 FastMCP 3工作，并在结尾处将标点移到 <code>fastmcp&gt;=4.0.0</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you pin versions in a requirements file or <code>pyproject.toml</code>, update your pin to <code>fastmcp&gt;=3.0.0,&lt;4</code>. Going on to FastMCP 4 is a second hop: finish this page, then work through Upgrading from FastMCP 3 and move the pin to <code>fastmcp&gt;=4.0.0</code> at the end of it.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3)

**提示**

<p v-pre>新建仓库之家。 作为v3发布的一部分， FastMCP 的 GitHub 寄存器已经从 <code>jlowin/fastmcp</code> 转移到 <code>PrefectHQ/fastmcp</code> 在 Prefect 的管束下。 GitHub 自动重定向现有的克隆和书签，所以没有中断——但您可以随时更新本地远程：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>New repository home. As part of the v3 release, FastMCP's GitHub repository has moved from <code>jlowin/fastmcp</code> to <code>PrefectHQ/fastmcp</code> under Prefect's stewardship. GitHub automatically redirects existing clones and bookmarks, so nothing breaks — but you can update your local remote whenever convenient:</p></details>

[PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp) · [Prefect](https://prefect.io)

`bash`

<pre v-pre><code>git remote set-url origin https://github.com/PrefectHQ/fastmcp.git</code></pre>

<p v-pre>如果您在依赖性规范(如 <code>git+https://github.com/jlowin/fastmcp.git</code> )中引用了寄存器URL，则更新这些内容到新位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you reference the repository URL in dependency specifications (e.g., <code>git+https://github.com/jlowin/fastmcp.git</code>), update those to the new location.</p></details>

<p v-pre><code>Prompt description="Copy this prompt into any LLM along with your server code to get automated upgrade guidance."</code></p>

<p v-pre>您正在升级一个 FastMCP v2 服务器到 FastMCP v3.0. 分析所提供的代码，并找出所需的所有更改。 完整升级指南在 https://gofastmcp.com/getting-started/upgrading/from-fastmcp-2 ，完整 FastMCP 文档在 https://gofastmcp.com ——取来完整上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You are upgrading a FastMCP v2 server to FastMCP v3.0. Analyze the provided code and identify every change needed. The full upgrade guide is at https://gofastmcp.com/getting-started/upgrading/from-fastmcp-2 and the complete FastMCP documentation is at https://gofastmcp.com — fetch these for complete context.</p></details>

<p v-pre>中断更改( 会在导入或运行时崩溃 ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>BREAKING CHANGES (will crash at import or runtime):</p></details>

<p v-pre>1. 建筑师 KWARGS 重置： FastMCP () 不再接受这些战列舰(提高类型):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. CONSTRUCTOR KWARGS REMOVED: FastMCP() no longer accepts these kwargs (raises TypeError):</p></details>

<p v-pre>- 传输设置：主机、端口、日志_级别、调试、sse_path、可流_http_path、json_response、无状态_http Fix:通过运行()或运行_http_async()代替，例如mcp.run(传输=“http”、主机=“0.0.0.0”、端口=8080)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transport settings: host, port, log_level, debug, sse_path, streamable_http_path, json_response, stateless_http Fix: pass to run() or run_http_async() instead, e.g. mcp.run(transport="http", host="0.0.0.0", port=8080)</p></details>

<p v-pre>- 消息_路径：通过环境变量FASTMCP_MESSAGE_PATH(不是运行() kwarg) 设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- message_path: set via environment variable FASTMCP_MESSAGE_PATH only (not a run() kwarg)</p></details>

<p v-pre>- 重复处理：在_重复_工具上，在_重复_资源上，在_重复_即时处理固定：在_重复=参数上统一使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Duplicate handling: on_duplicate_tools, on_duplicate_resources, on_duplicate_prompts Fix: use unified on_duplicate= parameter</p></details>

<p v-pre>- 工具设置：工具_序列器，包括_tag，排除_tag，工具_转换固定：使用工具Result返回，服务器。enable()/disable()，服务器。add_transform()</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool settings: tool_serializer, include_tags, exclude_tags, tool_transformations Fix: use ToolResult returns, server.enable()/disable(), server.add_transform()</p></details>

<p v-pre>2. 改变的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. COMPONENT METHODS REMOVED:</p></details>

<p v-pre>- 工具。enable()/disable() 提高非执行错误修正：服务器。disable(names_X_"tool_name"&#125;，组件_X_"tool"&#125;) 或 server.disable(tags_X_"tag"&#125;)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- tool.enable()/disable() raises NotImplementedError Fix: server.disable(names=&#123;"tool_name"&#125;, components=&#123;"tool"&#125;) or server.disable(tags=&#123;"tag"&#125;)</p></details>

<p v-pre>- 获取_tools()/get_resource()/get_promps()/get_resource_template() 已删除的固定：使用list_tools()/list_resource()/list_promps() –这些返回列表，而非 dict( )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- get_tools()/get_resources()/get_prompts()/get_resource_templates() removed Fix: use list_tools()/list_resources()/list_prompts()/list_resource_templates() — these return lists, not dicts</p></details>

<p v-pre>3. ASYNC 状态：ctx. set_state () 和 ctx. get_state ()现在为 async (必须等待)。 国家值必须是JSON-序列化的，除非可序列化=假的通过。 每个 FastMCP 实例都有自己的状态商店，因此母体中间软件设置的可序列状态默认无法被挂载工具所看到。 固定：将同一会话_state_storre传递到两个服务器，或使用sorizable=False(请求-scopedstate总是共享).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. ASYNC STATE: ctx.set_state() and ctx.get_state() are now async (must be awaited). State values must be JSON-serializable unless serializable=False is passed. Each FastMCP instance has its own state store, so serializable state set by parent middleware isn't visible to mounted tools by default. Fix: pass the same session_state_store to both servers, or use serializable=False (request-scoped state is always shared).</p></details>

<p v-pre>4. PrompTS:mcp.types.PromptMessage被快餐游戏(英语：Seatmcp.propts.Message)取代。 之前：ExpointMessage(作用="用户")，内容=Textcontent(类型="文本"，文本="你好") 之后：消息("你好")#角色默认为"用户"，接受纯字符串并且：如果提示返回像 <code>&#123;"role": "user", "content": "..."&#125;</code> 这样的原始字节，这些必须成为消息对象。v2 默默地被胁迫的字节 ; v3 需要输入消息对象或纯字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. PROMPTS: mcp.types.PromptMessage replaced by fastmcp.prompts.Message. Before: PromptMessage(role="user", content=TextContent(type="text", text="Hello")) After: Message("Hello") # role defaults to "user", accepts plain strings Also: if prompts return raw dicts like <code>&#123;"role": "user", "content": "..."&#125;</code>, these must become Message objects. v2 silently coerced dicts; v3 requires typed Message objects or plain strings.</p></details>

<p v-pre>5. 不再自动从inv vars装入。 传递客户端_id，客户端_秘密通过os.environ明确。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. AUTH PROVIDERS: No longer auto-load from env vars. Pass client_id, client_secret explicitly via os.environ.</p></details>

<p v-pre>6. 被删除了 使用可流式HttpTransport. 存档副本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. WSTRANSPORT: Removed. Use StreamableHttpTransport.</p></details>

<p v-pre>7. OPENAPI:OpenAPIProvider中移除的超时参数。 将超时设置在 httpx2. AsyncClient 上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>7. OPENAPI: timeout parameter removed from OpenAPIProvider. Set timeout on the httpx2.AsyncClient instead.</p></details>

<p v-pre>8. METADATA:在工具。meta中，命名空间从"_fastmcp"改为"fastmcp". 包含_ fastmcp_meta 参数被删除(总是包含).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>8. METADATA: Namespace changed from "_fastmcp" to "fastmcp" in tool.meta. The include_fastmcp_meta parameter is removed (always included).</p></details>

<p v-pre>9. ENV VAR: FASTMCP_SHOW_CLI_BAnner 更名为 FASTMCP_SHOW_SERVER_BAnner.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>9. ENV VAR: FASTMCP_SHOW_CLI_BANNER renamed to FASTMCP_SHOW_SERVER_BANNER.</p></details>

<p v-pre>10. DECORATORS:@mcp.tool,@mcp.resource,@mcp.prompt现在返回原始函数，而不是组件对象。 访问装饰结果上的。name,.description，或其他组件属性的代码会随AttroductionError崩溃。 固定：通过服务器访问组件对象(例如等待mcp.get_tool("name"))，而不是装饰的函数。 V3中存在的FASTMCP_DECORATOR_MODE=对象逃生舱门在 FastMCP 4.0.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>10. DECORATORS: @mcp.tool, @mcp.resource, @mcp.prompt now return the original function, not a component object. Code that accesses .name, .description, or other component attributes on the decorated result will crash with AttributeError. Fix: access component objects via the server (e.g. await mcp.get_tool("name")) instead of the decorated function. The FASTMCP_DECORATOR_MODE=object escape hatch that existed in v3 was removed in FastMCP 4.0.</p></details>

<p v-pre>11. Authorith STORAGE:默认 OAuth 客户端存储器由于磁盘切中的酸性脱网易变(CVE-2025-69872)而从DiskStore改为FileTreeStore. 使用默认存储的客户端会在第一次连接时自动重新注册。 如果明确使用DiskStore，则切换到FileTreeStore(带有密钥/收集的消毒策略)或添加 pip 安装“py-key-value-aio[disk]”.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>11. OAUTH STORAGE: Default OAuth client storage changed from DiskStore to FileTreeStore due to pickle deserialization vulnerability in diskcache (CVE-2025-69872). Clients using default storage will re-register automatically on first connection. If using DiskStore explicitly, switch to FileTreeStore (with key/collection sanitization strategies) or add pip install 'py-key-value-aio[disk]'.</p></details>

<p v-pre>12. REPO MOVE: GitHub 寄存器从jlowin/fastmcp移至PrefectHQ/fastmcp. 更新参考旧位置的 git 远程和依赖性 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>12. REPO MOVE: GitHub repository moved from jlowin/fastmcp to PrefectHQ/fastmcp. Update git remotes and dependency URLs that reference the old location.</p></details>

<p v-pre>13. 背景 TASKS: FastMCP 的后台任务系统现在是一个可选的依赖。 如果代码使用 task=True或TaskConfig，则添加 pip 安装"fastmcp[任务]".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>13. BACKGROUND TASKS: FastMCP's background task system is now an optional dependency. If the code uses task=True or TaskConfig, add pip install "fastmcp[tasks]".</p></details>

<p v-pre>警告(仍在工作，但警告),</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>DEPRECATIONS (still work but emit warnings):</p></details>

<p v-pre>- 挂载(前缀="x") -&gt; 挂载( namespace="x")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mount(prefix="x") -&gt; mount(namespace="x")</p></details>

<p v-pre>- 导入_server( sub) -&gt;mang( sub)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- import_server(sub) -&gt; mount(sub)</p></details>

<p v-pre>- FastMCP .as_proxy(url) -&gt;来自 fastmcp.server 导入创建_proxy;创建_proxy(url)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP.as_proxy(url) -&gt; from fastmcp.server import create_proxy; create_proxy(url)</p></details>

<p v-pre>-从 fastmcp.server.proxy -&gt;从 fastmcp.server.proctor.proxy 中获取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- from fastmcp.server.proxy -&gt; from fastmcp.server.providers.proxy</p></details>

<p v-pre>-从 fastmcp.server.openapi 导入 FastMCP OpenAPI -&gt;从 fastmcp.server.propers.openapi 导入 OpenAPIProvider;使用 FastMCP ("名称"，提供商= [OpenAPIProvider (...)]</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- from fastmcp.server.openapi import FastMCPOpenAPI -&gt; from fastmcp.server.providers.openapi import OpenAPIProvider; use FastMCP("name", providers=[OpenAPIProvider(...)])</p></details>

<p v-pre>-mcp.add_tool_transform(名称，cfg) -&gt;从steamcp.server.transform导入工具transform;mcp.add_transform(工具transform(...))</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp.add_tool_transformation(name, cfg) -&gt; from fastmcp.server.transforms import ToolTransform; mcp.add_transform(ToolTransform(...))</p></details>

<p v-pre>对于发现的每个问题，请显示原线，解释其破裂的原因，并提供更正后的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each issue found, show the original line, explain why it breaks, and provide the corrected code.</p></details>

### 中断更改

<p v-pre>从构建器中移除传输和服务器设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport and server settings removed from constructor</p></details>

<p v-pre>在 v2 中，您可以在 <code>FastMCP()</code> 构造器中直接配置传输设置。 在v3, <code>FastMCP()</code> 纯粹是关于你的服务器的身份和行为——传输配置发生在你实际开始服务时。 传出任何老的夸克现在提高 <code>TypeError</code> 带有迁移提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In v2, you could configure transport settings directly in the <code>FastMCP()</code> constructor. In v3, <code>FastMCP()</code> is purely about your server's identity and behavior — transport configuration happens when you actually start serving. Passing any of the old kwargs now raises <code>TypeError</code> with a migration hint.</p></details>

`python testskip`

<pre v-pre><code># Before&#10;mcp = FastMCP("server", host="0.0.0.0", port=8080)&#10;mcp.run()&#10;&#10;# After&#10;mcp = FastMCP("server")&#10;mcp.run(transport="http", host="0.0.0.0", port=8080)</code></pre>

<p v-pre>已移除的 kwarg 及其替换的完整列表：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The full list of removed kwargs and their replacements:</p></details>

<p v-pre>- <code>host</code> , <code>port</code> , <code>log_level</code> , <code>debug</code> , <code>sse_path</code> , <code>streamable_http_path</code> , <code>json_response</code> , <code>stateless_http</code> ——传到 <code>run()</code> , <code>run_http_async()</code> ，或 <code>http_app()</code> ，或通过环境变量(例如。 <code>FASTMCP_HOST</code>)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>, <code>port</code>, <code>log_level</code>, <code>debug</code>, <code>sse_path</code>, <code>streamable_http_path</code>, <code>json_response</code>, <code>stateless_http</code> — pass to <code>run()</code>, <code>run_http_async()</code>, or <code>http_app()</code>, or set via environment variables (e.g. <code>FASTMCP_HOST</code>)</p></details>

<p v-pre>- <code>message_path</code> – 仅通过环境变量 <code>FASTMCP_MESSAGE_PATH</code> 设定(不是 <code>run()</code> kwarg)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message_path</code> — set via environment variable <code>FASTMCP_MESSAGE_PATH</code> only (not a <code>run()</code> kwarg)</p></details>

<p v-pre>- <code>on_duplicate_tools</code> , <code>on_duplicate_resources</code> , <code>on_duplicate_prompts</code> ——合并为一个单 <code>on_duplicate=</code> 参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>on_duplicate_tools</code>, <code>on_duplicate_resources</code>, <code>on_duplicate_prompts</code> — consolidated into a single <code>on_duplicate=</code> parameter</p></details>

<p v-pre>- <code>tool_serializer</code> -从工具返回 <code>ToolResult</code> 代替</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool_serializer</code> — return <code>ToolResult</code> from your tools instead</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre>- <code>include_tags</code> / <code>exclude_tags</code> — 施工后使用 <code>server.enable(tags=..., only=True)</code> / <code>server.disable(tags=...)</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>include_tags</code> / <code>exclude_tags</code> — use <code>server.enable(tags=..., only=True)</code> / <code>server.disable(tags=...)</code> after construction</p></details>

<p v-pre>- <code>tool_transformations</code> — 施工后使用 <code>server.add_transform(ToolTransform(...))</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool_transformations</code> — use <code>server.add_transform(ToolTransform(...))</code> after construction</p></details>

<p v-pre>OAuth 存储后端已更改( 磁盘 CVE)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth storage backend changed (diskcache CVE)</p></details>

<p v-pre>默认 OAuth 客户端存储器从 <code>DiskStore</code> 移到 <code>FileTreeStore</code> ，以解决磁盘切中的腌制脱网脆弱性(CVE-2025-69872).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default OAuth client storage has moved from <code>DiskStore</code> to <code>FileTreeStore</code> to address a pickle deserialization vulnerability in diskcache (CVE-2025-69872).</p></details>

[CVE-2025-69872](https://github.com/PrefectHQ/fastmcp/issues/3166)

<p v-pre>如果您使用默认存储(即没有通过一个明文 <code>client_storage</code> )，客户端需要在升级后重新注册他们的第一次连接。 这自动发生——不需要用户动作，当服务器重启内存时，它已经发生相同的流量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you were using the default storage (i.e., not passing an explicit <code>client_storage</code>), clients will need to re-register on their first connection after upgrading. This happens automatically — no user action required, and it's the same flow that already occurs whenever a server restarts with in-memory storage.</p></details>

<p v-pre>如果您明确通过一个 <code>DiskStore</code> ，您可以切换到 <code>FileTreeStore</code> (建议)，或者通过自己加入依赖性来继续使用 <code>DiskStore</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you were passing a <code>DiskStore</code> explicitly, you can either switch to <code>FileTreeStore</code> (recommended) or keep using <code>DiskStore</code> by adding the dependency yourself.</p></details>

[存储后端](/mcp/fastmcp/servers/storage-backends)

**警告**

<p v-pre>切换到 <code>FileTreeStore</code> 时，必须配置密钥和收藏的消毒策略。 没有它们，包含特殊字符(如基于URL的 OAuth 客户端ID)的密钥将会导致文件系统错误。 推荐设置请参见文件存储部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When switching to <code>FileTreeStore</code>, you must configure key and collection sanitization strategies. Without them, keys containing special characters (such as URL-based OAuth client IDs) will cause filesystem errors. See the File Storage section for the recommended setup.</p></details>

[存储后端](/mcp/fastmcp/servers/storage-backends)

**警告**

<p v-pre>Keeping <code>DiskStore</code> 需要 <code>pip install 'py-key-value-aio[disk]'</code> ，它将易感性 <code>diskcache</code> 包重新引入到您的依赖树中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keeping <code>DiskStore</code> requires <code>pip install 'py-key-value-aio[disk]'</code>, which re-introduces the vulnerable <code>diskcache</code> package into your dependency tree.</p></details>

<p v-pre>组件启用( )/ 无法操作( ) 已移动到服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Component enable()/disable() moved to server</p></details>

<p v-pre>在 v2 中，您可以通过调用组件对象本身的方法来启用或禁用单个组件。 v3中，可见度通过服务器(或提供方)控制，服务器允许您通过名称，标记或类型瞄准组件，而不需要提及对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In v2, you could enable or disable individual components by calling methods on the component object itself. In v3, visibility is controlled through the server (or provider), which lets you target components by name, tag, or type without needing a reference to the object:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;tool = await server.get_tool("my_tool")&#10;tool.disable()&#10;&#10;# After&#10;server.disable(names={"my_tool"}, components={"tool"})</code></pre>

<p v-pre>正在调用 <code>.enable()</code> 或 <code>.disable()</code> 在一个组件对象上加高 <code>NotImplementedError</code> 。 参见全API的可见度，包括基于标签的过滤和每会场的可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Calling <code>.enable()</code> or <code>.disable()</code> on a component object now raises <code>NotImplementedError</code>. See Visibility for the full API, including tag-based filtering and per-session visibility.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>重新命名的列名方法和退回名单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Listing methods renamed and return lists</p></details>

<p v-pre><code>get_tools()</code> , <code>get_resources()</code> , <code>get_prompts()</code> , <code>get_resource_templates()</code> 方法被更名为 <code>list_tools()</code> , <code>list_resources()</code> , <code>list_prompts()</code> , <code>list_resource_templates()</code> . 更重要的是，现在它们返回清单而不是命令，因此，按名称索引的代码需要改变：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>get_tools()</code>, <code>get_resources()</code>, <code>get_prompts()</code>, and <code>get_resource_templates()</code> methods have been renamed to <code>list_tools()</code>, <code>list_resources()</code>, <code>list_prompts()</code>, and <code>list_resource_templates()</code>. More importantly, they now return lists instead of dicts — so code that indexes by name needs to change:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;tools = await server.get_tools()&#10;tool = tools["my_tool"]&#10;&#10;# After&#10;tools = await server.list_tools()&#10;tool = next((t for t in tools if t.name == "my_tool"), None)</code></pre>

<p v-pre>提示使用消息类</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts use Message class</p></details>

<p v-pre>即时函数现在使用 FastMCP 的 <code>Message</code> 类，而不是 <code>mcp.types.PromptMessage</code> . 新类更简单——它接受一个平面字符串和默认 <code>role="user"</code> ，所以大多数的提示成为单线：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompt functions now use FastMCP's <code>Message</code> class instead of <code>mcp.types.PromptMessage</code>. The new class is simpler — it accepts a plain string and defaults to <code>role="user"</code>, so most prompts become one-liners:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;from mcp.types import PromptMessage, TextContent&#10;&#10;@mcp.prompt&#10;def my_prompt() -&gt; PromptMessage:&#10;    return PromptMessage(role="user", content=TextContent(type="text", text="Hello"))&#10;&#10;# After&#10;from fastmcp.prompts import Message&#10;&#10;@mcp.prompt&#10;def my_prompt() -&gt; Message:&#10;    return Message("Hello")</code></pre>

<p v-pre>如果您的快速函数返回带有 <code>role</code> 和 <code>content</code> 密钥的原始 dict，这些密钥也需要更改。v2 默默地被强制 dicts 成为快速消息，但 v3 需要输入 <code>Message</code> 对象( 或单个用户消息的普通字符串 ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your prompt functions return raw dicts with <code>role</code> and <code>content</code> keys, those also need to change. v2 silently coerced dicts into prompt messages, but v3 requires typed <code>Message</code> objects (or plain strings for single user messages):</p></details>

`python testskip`

<pre v-pre><code># Before (v2 accepted this)&#10;@mcp.prompt&#10;def my_prompt():&#10;    return [&#10;        {"role": "user", "content": "Hello"},&#10;        {"role": "assistant", "content": "How can I help?"},&#10;    ]&#10;&#10;# After&#10;from fastmcp.prompts import Message&#10;&#10;@mcp.prompt&#10;def my_prompt() -&gt; list[Message]:&#10;    return [&#10;        Message("Hello"),&#10;        Message("How can I help?", role="assistant"),&#10;    ]</code></pre>

<p v-pre>上下文状态方法为 async</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Context state methods are async</p></details>

<p v-pre><code>ctx.set_state()</code> 和 <code>ctx.get_state()</code> 现在是async，因为v3中的状态是会话范围，并辅以可插件存储后端(而不是简单的dict). 这意味着在同一会话内，状态持续到多个工具调用中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.set_state()</code> and <code>ctx.get_state()</code> are now async because state in v3 is session-scoped and backed by a pluggable storage backend (rather than a simple dict). This means state persists across multiple tool calls within the same session:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;ctx.set_state("key", "value")&#10;value = ctx.get_state("key")&#10;&#10;# After&#10;await ctx.set_state("key", "value")&#10;value = await ctx.get_state("key")</code></pre>

<p v-pre>默认情况下，国家值也必须是JSON-序列可控的(注释、列表、字符串、数字等)。 如果您需要像 HTTP 客户端那样存储非串行值，传 <code>serializable=False</code> ——这些值是请求范围，并且只能在当前工具调用时可用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>State values must also be JSON-serializable by default (dicts, lists, strings, numbers, etc.). If you need to store non-serializable values like an HTTP client, pass <code>serializable=False</code> — these values are request-scoped and only available during the current tool call:</p></details>

`python testskip`

<pre v-pre><code>await ctx.set_state("client", my_http_client, serializable=False)</code></pre>

<p v-pre>挂载的服务器已隔离了国营商店</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mounted servers have isolated state stores</p></details>

<p v-pre><code>FastMCP</code> 每个案例都有自己的州立商店。 在v2中，这并不明显，因为挂载工具运行在父上下文中，但在v3的提供者架构中，每个服务器都是孤立的。 非序列态 ( <code>serializable=False</code> ) 被请求范围化，并自动跨越挂载边界共享。 对于序列状态，将相同的 <code>session_state_store</code> 传递给两个服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each <code>FastMCP</code> instance has its own state store. In v2 this wasn't noticeable because mounted tools ran in the parent's context, but in v3's provider architecture each server is isolated. Non-serializable state (<code>serializable=False</code>) is request-scoped and automatically shared across mount boundaries. For serializable state, pass the same <code>session_state_store</code> to both servers:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from key_value.aio.stores.memory import MemoryStore&#10;&#10;store = MemoryStore()&#10;parent = FastMCP("Parent", session_state_store=store)&#10;child = FastMCP("Child", session_state_store=store)&#10;parent.mount(child, namespace="child")</code></pre>

<p v-pre>已删除 uth 提供者环境变量</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth provider environment variables removed</p></details>

<p v-pre>在v2中，像 <code>GitHubProvider</code> 这样的认证提供者可以使用一个 <code>FASTMCP_SERVER_AUTH_*</code> 前缀从环境变量中自动装入配置。 这种魔法已被移除——明确传递的值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In v2, auth providers like <code>GitHubProvider</code> could auto-load configuration from environment variables with a <code>FASTMCP_SERVER_AUTH_*</code> prefix. This magic has been removed — pass values explicitly:</p></details>

`python testskip`

<pre v-pre><code># Before (v2) — client_id and client_secret loaded automatically&#10;# from FASTMCP_SERVER_AUTH_GITHUB_CLIENT_ID, etc.&#10;auth = GitHubProvider()&#10;&#10;# After (v3) — pass values explicitly&#10;import os&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;auth = GitHubProvider(&#10;    client_id=os.environ["GITHUB_CLIENT_ID"],&#10;    client_secret=os.environ["GITHUB_CLIENT_SECRET"],&#10;)</code></pre>

<p v-pre>已删除 WS 传输</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WSTransport removed</p></details>

<p v-pre>已删除已弃用的 WebSocket 客户端传输。 使用 <code>StreamableHttpTransport</code> 代替：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The deprecated WebSocket client transport has been removed. Use <code>StreamableHttpTransport</code> instead:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;from fastmcp.client.transports import WSTransport&#10;transport = WSTransport("ws://localhost:8000/ws")&#10;&#10;# After&#10;from fastmcp.client.transports import StreamableHttpTransport&#10;transport = StreamableHttpTransport("http://localhost:8000/mcp")</code></pre>

<p v-pre>OpenAPI <code>timeout</code> 参数已删除</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAPI <code>timeout</code> parameter removed</p></details>

<p v-pre><code>OpenAPIProvider</code> 不再接受 <code>timeout</code> 参数。 直接配置 httpx2 客户端的超时。 <code>client</code> 参数现在也是可选的——省略时，从 spec's <code>servers</code> URL中创建默认客户端，并有30秒的超时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OpenAPIProvider</code> no longer accepts a <code>timeout</code> parameter. Configure timeout on the httpx2 client directly. The <code>client</code> parameter is also now optional — when omitted, a default client is created from the spec's <code>servers</code> URL with a 30-second timeout:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;provider = OpenAPIProvider(spec, client, timeout=60)&#10;&#10;# After&#10;client = httpx2.AsyncClient(base_url="https://api.example.com", timeout=60)&#10;provider = OpenAPIProvider(spec, client)</code></pre>

<p v-pre>元数据命名空间已重命名</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata namespace renamed</p></details>

<p v-pre>FastMCP 组件 <code>meta</code> 中的元数据密钥从 <code>_fastmcp</code> 改为 <code>fastmcp</code> . 如果您从工具或资源对象读取元数据，请更新密钥：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP metadata key in component <code>meta</code> dicts changed from <code>_fastmcp</code> to <code>fastmcp</code>. If you read metadata from tool or resource objects, update the key:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;tags = tool.meta.get("_fastmcp", {}).get("tags", [])&#10;&#10;# After&#10;tags = tool.meta.get("fastmcp", {}).get("tags", [])</code></pre>

<p v-pre>现在元数据总是被包含—— <code>include_fastmcp_meta</code> 参数已经从 <code>FastMCP()</code> 和 <code>to_mcp_tool()</code> 中删除，因此没有办法压制它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata is now always included — the <code>include_fastmcp_meta</code> parameter has been removed from <code>FastMCP()</code> and <code>to_mcp_tool()</code>, so there is no way to suppress it.</p></details>

<p v-pre>服务器横幅环境变量已重新命名</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server banner environment variable renamed</p></details>

<p v-pre><code>FASTMCP_SHOW_CLI_BANNER</code> 现为 <code>FASTMCP_SHOW_SERVER_BANNER</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FASTMCP_SHOW_CLI_BANNER</code> is now <code>FASTMCP_SHOW_SERVER_BANNER</code>.</p></details>

<p v-pre>装饰器返回函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorators return functions</p></details>

<p v-pre>在v2, <code>@mcp.tool</code> 中，将您的函数转换为 <code>FunctionTool</code> 对象。 v3 中，装饰器返回您原有的功能，不变，这意味着装饰的功能可以保留，用于测试、 重复使用和组成：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In v2, <code>@mcp.tool</code> transformed your function into a <code>FunctionTool</code> object. In v3, decorators return your original function unchanged — which means decorated functions stay callable for testing, reuse, and composition:</p></details>

`python testskip`

<pre v-pre><code>@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;greet("World")  # Works! Returns "Hello, World!"</code></pre>

<p v-pre>如果您有代码将装饰结果作为 <code>FunctionTool</code> (例如访问 <code>.name</code> 或 <code>.description</code> )处理，则v2兼容对象返回行为在v3通过 <code>FASTMCP_DECORATOR_MODE=object</code> 中是可用的。 逃生舱门在 FastMCP 4.0中被移除——现在装饰器总是返回原来的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you have code that treats the decorated result as a <code>FunctionTool</code> (e.g., accessing <code>.name</code> or <code>.description</code>), the v2-compatible object-returning behavior was available in v3 via <code>FASTMCP_DECORATOR_MODE=object</code>. That escape hatch was removed in FastMCP 4.0 — decorators always return the original function now.</p></details>

<p v-pre>后台任务需要可选的依赖性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks require optional dependency</p></details>

<p v-pre>FastMCP 后后台任务系统现在在可选附加后。 如果服务器使用后台任务，则安装方式为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's background task system is now behind an optional extra. If your server uses background tasks, install with:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp[tasks]"</code></pre>

<p v-pre>没有额外，配置一个工具与 <code>task=True</code> 或 <code>TaskConfig</code> 会在运行时引起导入错误。 详情见后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without the extra, configuring a tool with <code>task=True</code> or <code>TaskConfig</code> will raise an import error at runtime. See Background Tasks for details.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

### 弃用的特征

<p v-pre>这些在v3中被弃用。 标有 v4 中已删除的项目已完全停止工作 —— 显示替换的更新。 其余的仍然在工作，但发出警告;方便时更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These were deprecated in v3. Items marked Removed in v4 no longer work at all — update to the replacement shown. The rest still work but emit warnings; update when convenient.</p></details>

<p v-pre>挂载( )前缀 ~ 命名空间(在 v4 中被删除)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mount() prefix → namespace (Removed in v4)</p></details>

`python testskip`

<pre v-pre><code># Removed in v4&#10;main.mount(subserver, prefix="api")&#10;&#10;# New&#10;main.mount(subserver, namespace="api")</code></pre>

<p v-pre>导入_ server () →mang () (在 v4 中删除)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>import_server() → mount() (Removed in v4)</p></details>

`python testskip`

<pre v-pre><code># Removed in v4&#10;main.import_server(subserver)&#10;&#10;# New&#10;main.mount(subserver)</code></pre>

<p v-pre>代理服务器模块导入路径和 OpenAPI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Module import paths for proxy and OpenAPI</p></details>

<p v-pre>代理和 OpenAPI 模块移到 <code>providers</code> 下，以反映v3基于提供者的架构。 旧 <code>fastmcp.server.proxy</code> 和 <code>fastmcp.server.openapi</code> 兼容 shims在 4. 0 中被移除——从 <code>providers</code> 位置导入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The proxy and OpenAPI modules moved under <code>providers</code> to reflect v3's provider-based architecture. The old <code>fastmcp.server.proxy</code> and <code>fastmcp.server.openapi</code> compatibility shims were removed in 4.0 — import from the <code>providers</code> location instead:</p></details>

`python testskip`

<pre v-pre><code># Removed in 4.0&#10;from fastmcp.server.proxy import FastMCPProxy&#10;from fastmcp.server.openapi import FastMCPOpenAPI&#10;&#10;# New&#10;from fastmcp.server.providers.proxy import FastMCPProxy&#10;from fastmcp.server.providers.openapi import OpenAPIProvider</code></pre>

<p v-pre><code>FastMCPOpenAPI</code> 在4.0中被删除——使用 <code>FastMCP</code> 并带有 <code>OpenAPIProvider</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FastMCPOpenAPI</code> was removed in 4.0 — use <code>FastMCP</code> with an <code>OpenAPIProvider</code> instead:</p></details>

`python testskip`

<pre v-pre><code># Removed in 4.0&#10;from fastmcp.server.openapi import FastMCPOpenAPI&#10;server = FastMCPOpenAPI(spec, client)&#10;&#10;# New&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import OpenAPIProvider&#10;server = FastMCP("my_api", providers=[OpenAPIProvider(spec, client)])</code></pre>

<p v-pre>添加_tool_ transform () → 添加_ transform () (在 v4 中被删除)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>add_tool_transformation() → add_transform() (Removed in v4)</p></details>

`python testskip`

<pre v-pre><code># Removed in v4&#10;mcp.add_tool_transformation("name", config)&#10;&#10;# New&#10;from fastmcp.server.transforms import ToolTransform&#10;mcp.add_transform(ToolTransform({"name": config}))</code></pre>

<p v-pre>FastMCP .as_proxy ()_创建_proxy () (在v4中删除)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP.as_proxy() → create_proxy() (Removed in v4)</p></details>

<p v-pre>代理目标在两个API中均位置通过，因此大多数的调用迁移没有改变。 如果通过关键词通过目标，请注意，该参数从 <code>backend=</code> 更名为 <code>target=</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The proxy target is passed positionally in both APIs, so most calls migrate unchanged. If you passed the target by keyword, note that the parameter was renamed from <code>backend=</code> to <code>target=</code>.</p></details>

`python testskip`

<pre v-pre><code># Removed in v4&#10;proxy = FastMCP.as_proxy("http://example.com/mcp")&#10;proxy = FastMCP.as_proxy(backend="http://example.com/mcp")  # keyword form&#10;&#10;# New&#10;from fastmcp.server import create_proxy&#10;proxy = create_proxy("http://example.com/mcp")&#10;proxy = create_proxy(target="http://example.com/mcp")  # as_proxy(backend=X) → create_proxy(target=X)</code></pre>

## v2.14.0

### OpenAPI 促销

<p v-pre>实验 OpenAPI 解析器现在已是标准。 <code>fastmcp.experimental.server.openapi</code> 和 <code>fastmcp.server.openapi</code> shims在4.0中都被移除——用 <code>FastMCP</code> 和一个 <code>OpenAPIProvider</code> 代替：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The experimental OpenAPI parser is now standard. The <code>fastmcp.experimental.server.openapi</code> and <code>fastmcp.server.openapi</code> shims were both removed in 4.0 — use <code>FastMCP</code> with an <code>OpenAPIProvider</code> instead:</p></details>

`python testskip`

<pre v-pre><code># Before&#10;from fastmcp.experimental.server.openapi import FastMCPOpenAPI&#10;&#10;# After (removed in 4.0 — use OpenAPIProvider)&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import OpenAPIProvider&#10;server = FastMCP("my_api", providers=[OpenAPIProvider(spec, client)])</code></pre>

### 删除已弃用的特征

<p v-pre>一批长期腐烂的表面在2.14中出炉。 每一个在导入或调用时间时都响亮失败，每个时间都有直接替换：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A batch of long-deprecated surfaces came out in 2.14. Each fails loudly at import or call time, and each has a direct replacement:</p></details>

<table v-pre><tbody><tr><th>已移除</th><th>替换</th></tr><tr><td><code>BearerAuthProvider</code></td><td><code>JWTVerifier</code> — JWT 的同名验证，其名称表示其所作所为。</td></tr><tr><td><code>Context.get_http_request()</code></td><td><code>get_http_request()</code> 从依赖性注射</td></tr><tr><td><code>from fastmcp import Image</code></td><td><code>from fastmcp.utilities.types import Image</code></td></tr><tr><td><code>FastMCP(dependencies=[...])</code></td><td>a <code>fastmcp.json</code> 配置文件</td></tr><tr><td><code>FastMCPProxy(client=...)</code></td><td><code>client_factory=lambda: ...</code></td></tr><tr><td><code>output_schema=False</code></td><td><code>output_schema=None</code></td></tr></tbody></table>

<p v-pre>其中两个值得理解，而不是仅仅交换。 <code>FastMCPProxy</code> 取一个工厂而不是客户，因为一个单一共享客户端不能安全地服务同时代行的会话——工厂给每个会话自己的后端连接。 而 <code>output_schema=False</code> 成为 <code>output_schema=None</code> ，因为 <code>False</code> 读作"这个工具有一套计划，是虚假的"; <code>None</code> 明确地说没有一套计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two of these are worth understanding rather than just swapping. <code>FastMCPProxy</code> takes a factory instead of a client because a single shared client cannot serve concurrent proxied sessions safely — the factory gives each session its own backend connection. And <code>output_schema=False</code> became <code>output_schema=None</code> because <code>False</code> read as "this tool has a schema, and it is false"; <code>None</code> says plainly that there is no schema.</p></details>

## v2.13.0

### OAuth 托肯密钥管理

<p v-pre>OAuth 代理现在发行自己的JWT代币。 生产时，提供明确的关键：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy now issues its own JWT tokens. For production, provide explicit keys:</p></details>

`python testskip`

<pre v-pre><code>auth = GitHubProvider(&#10;    client_id=os.environ["GITHUB_CLIENT_ID"],&#10;    client_secret=os.environ["GITHUB_CLIENT_SECRET"],&#10;    base_url="https://your-server.com",&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=RedisStore(host="redis.example.com"),&#10;)</code></pre>

<p v-pre>详情请参见 OAuth Token Security.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See OAuth Token Security for details.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
