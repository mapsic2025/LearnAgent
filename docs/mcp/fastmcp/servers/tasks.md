---
title: "后台任务"
editLink: false
prev: false
next: false
outline: 2
---

# 后台任务

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/tasks.mdx) · [中文站对照](https://fastmcp.cn/servers/tasks)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>运行与进度跟踪同步的长期工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run long-running tools asynchronously with progress tracking</p></details>

**引入版本**　4.0.0

**提示**

<p v-pre>后台任务需要 <code>fastmcp-tasks</code> 包。 见下文授权后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks require the <code>fastmcp-tasks</code> package. See enabling background tasks below.</p></details>

<p v-pre>FastMCP 执行 MCP 后台任务扩展( <code>io.modelcontextprotocol/tasks</code> , SEP -2663]，使您的服务器具有一个可制作的分布式任务调度器，并有一个扩展注册和装饰器更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP implements the MCP background tasks extension (<code>io.modelcontextprotocol/tasks</code>, SEP-2663), giving your servers a production-ready distributed task scheduler with one extension registration and a decorator change.</p></details>

[io.modelcontextprotocol/tasks](https://modelcontextprotocol.io/extensions/tasks/overview)

**提示**

<p v-pre>何谓 Docket ? FastMCP 任务系统由 Docket 提供动力，最初由 Prefect 建造，以给 Prefect 云管理的任务调度和执行服务提供动力，它每天处理数百万个并行任务。 Docket 现在为社区开放源代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>What is Docket? FastMCP's task system is powered by Docket, originally built by Prefect to power Prefect Cloud's managed task scheduling and execution service, where it processes millions of concurrent tasks every day. Docket is now open-sourced for the community.</p></details>

[Docket](https://github.com/chrisguidry/docket) · [Prefect](https://prefect.io) · [Prefect Cloud](https://www.prefect.io/prefect/cloud)

## MCP 后台任务是什么?

<p v-pre>MCP 中，一个工具调用默认被屏蔽。 当客户端调用工具时，它会发出请求并等待响应。 对于需要几秒钟或几分钟的操作，这造成了用户体验不佳。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In MCP, a tool call is blocking by default. When a client calls a tool, it sends a request and waits for the response. For operations that take seconds or minutes, this creates a poor user experience.</p></details>

<p v-pre>后台任务通过让服务器告诉支持客户端来解决：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks solve this by letting a server tell a supporting client:</p></details>

<p v-pre>1. 启动工具并立即返回任务标识</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Start the tool and return a task ID immediately</p></details>

<p v-pre>2. 显示工具运行状态的 Poll</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Poll for status as the tool runs</p></details>

<p v-pre>3. 准备就绪后获取结果——或回答工具在中途提出的问题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Retrieve the result when ready — or answer a question the tool asks mid-run</p></details>

<p v-pre>FastMCP 为你处理所有这一切。 将 <code>task=True</code> 添加到工具的装饰器中并注册任务扩展，您函数通过进度报告，分布式处理和水平缩放而获得背景执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP handles all of this for you. Add <code>task=True</code> to a tool decorator and register the tasks extension, and your function gains background execution with progress reporting, distributed processing, and horizontal scaling.</p></details>

### MCP 后台任务对 Python 货币

<p v-pre>您可以在您的 FastMCP 服务器中总是使用 Python 的货币原始(asyncio, treeds, multiple procession) 或外部任务队列。 FastMCP 只是 Python ——任意运行代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can always use Python's concurrency primitives (asyncio, threads, multiprocessing) or external task queues in your FastMCP servers. FastMCP is just Python—run code however you like.</p></details>

<p v-pre>MCP 后台任务不同：它们是协议内在的。 这意味着 MCP 支持任务扩展的客户端可以启动一个调用，进行民意调查，并通过标准 MCP 接口获取结果。 协调发生在协议层面，而不是在您的应用代码中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP background tasks are different: they're protocol-native. This means MCP clients that support the tasks extension can start a call, poll it, and retrieve its result through the standard MCP interface. The coordination happens at the protocol level, not inside your application code.</p></details>

## 启用后台任务

<p v-pre>后台任务需要 <code>fastmcp-tasks</code> 包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks require the <code>fastmcp-tasks</code> package:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp[tasks]"</code></pre>

<p v-pre>注册 <code>TasksExtension</code> 在您的服务器上，然后在工具装饰器中添加 <code>task=True</code> . <code>task=True</code> 标记工具为背景执行的*能*;扩展就是它实际运行的内容——在服务器上的一个 <code>task=True</code> 工具，在服务器启动时没有任务扩展注册加高。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register <code>TasksExtension</code> on your server, then add <code>task=True</code> to a tool decorator. <code>task=True</code> marks the tool as *capable* of background execution; the extension is what actually runs it — a <code>task=True</code> tool on a server with no tasks extension registered raises at server startup.</p></details>

`python`

<pre v-pre><code>import asyncio&#10;from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;@mcp.tool(task=True)&#10;async def slow_computation(duration: int) -&gt; str:&#10;    """A long-running operation."""&#10;    for i in range(duration):&#10;        await asyncio.sleep(1)&#10;    return f"Completed in {duration} seconds"</code></pre>

<p v-pre>给定的调用是否作为任务实际运行取决于客户端：它选择在每请求中，而*server*根据工具的执行模式(以下)决定。 当它确实作为一项任务运行时，调用立即返回，并附有任务ID;工作在背景工作者中执行，以及客户投票结果。 A FastMCP 客户端透明地做这一切—— <code>client.call_tool(...)</code> 两者看起来都是一样的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether a given call actually runs as a task depends on the client: it opts in per request, and the *server* decides based on the tool's execution mode (below). When it does run as a task, the call returns immediately with a task ID; the work executes in a background worker, and the client polls for the result. A FastMCP client does all of this transparently — <code>client.call_tool(...)</code> looks the same either way.</p></details>

[客户端后台任务](/mcp/fastmcp/clients/tasks)

<p v-pre>后台任务是一个现代的protocol特征：任务能力是谈判过 <code>2026-07-28</code> 连接，所以一个被绑定在 <code>mode="legacy"</code> 上的客户端从不触发一个——工具总是为它同步运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks are a modern-protocol feature: the tasks capability is negotiated over <code>2026-07-28</code> connections, so a client pinned to <code>mode="legacy"</code> never triggers one — the tool always runs synchronously for it.</p></details>

**警告**

<p v-pre>后台任务需要同步函数。 试图使用 <code>task=True</code> 带有同步函数的在注册时间起起一个 <code>ValueError</code> . 只有工具才能被任务化;资源，资源模板，以及提示不能携带 <code>task=</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks require async functions. Attempting to use <code>task=True</code> with a sync function raises a <code>ValueError</code> at registration time. Only tools can be task-enabled; resources, resource templates, and prompts do not carry <code>task=</code>.</p></details>

## 执行模式

<p v-pre>对于任务执行行为的精细控制，使用 <code>TaskConfig</code> 而不是布尔语的短手。 任务扩展定义了三种执行模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For fine-grained control over task execution behavior, use <code>TaskConfig</code> instead of the boolean shorthand. The tasks extension defines three execution modes:</p></details>

<table v-pre><tbody><tr><th>模式</th><th>没有任务能力的客户调用</th><th>具有任务能力的客户调用</th></tr><tr><td><code>"forbidden"</code></td><td>同步执行</td><td>同步执行( 从未执行任务)</td></tr><tr><td><code>"optional"</code></td><td>同步执行</td><td>执行作为后台任务</td></tr><tr><td><code>"required"</code></td><td>错误：需要任务</td><td>执行作为后台任务</td></tr></tbody></table>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.utilities.tasks import TaskConfig&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;# Supports both sync and background execution (default when task=True)&#10;@mcp.tool(task=TaskConfig(mode="optional"))&#10;async def flexible_task() -&gt; str:&#10;    return "Works either way"&#10;&#10;# Requires background execution - errors if the client didn't opt in&#10;@mcp.tool(task=TaskConfig(mode="required"))&#10;async def must_be_background() -&gt; str:&#10;    return "Only runs as a background task"&#10;&#10;# No task support (default when task=False or omitted)&#10;@mcp.tool(task=TaskConfig(mode="forbidden"))&#10;async def sync_only() -&gt; str:&#10;    return "Never runs as background task"</code></pre>

<p v-pre>布尔快捷键将映射到这些模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The boolean shortcuts map to these modes:</p></details>

<p v-pre>- <code>task=True</code> → <code>TaskConfig(mode="optional")</code></p>

<p v-pre>- <code>task=False</code> → <code>TaskConfig(mode="forbidden")</code></p>

<p v-pre>当一个 <code>mode="required"</code> 工具被一个没有选择加入的客户端调用时， FastMCP 返回一个"缺失所需的能力"错误，而不是同步运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a <code>mode="required"</code> tool is called by a client that didn't opt in, FastMCP returns a "missing required capability" error rather than running it synchronously.</p></details>

<p v-pre>一个客户端的选择性适用于它所称之为的工具。 当一个工具，资源，或提示调用一个工具通过 <code>ctx.fastmcp.call_tool()</code> ，作为搜索变换的 <code>call_tool</code> 代理和CodeMode的 <code>execute</code> 做，内调在前台运行，这样调用者就得到结果。 A <code>"optional"</code> 工具在那里同步运行，而A <code>"required"</code> 工具则会引发工具错误，因为只有客户端才能直接调用它来启动任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A client's opt-in applies to the tool it called. When a tool, resource, or prompt calls a tool through <code>ctx.fastmcp.call_tool()</code>, as a search transform's <code>call_tool</code> proxy and CodeMode's <code>execute</code> do, the inner call runs in the foreground so the caller gets its result. An <code>"optional"</code> tool runs synchronously there, and a <code>"required"</code> tool raises a tool error, since only the client can start a task by calling it directly.</p></details>

[工具搜索](/mcp/fastmcp/servers/transforms/tool-search) · [代码模式](/mcp/fastmcp/servers/transforms/code-mode)

### 投球间隔

<p v-pre>当客户端投票确定任务状态时，服务器可以建议如何频繁回检：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client polls for task status, the server can suggest how frequently to check back:</p></details>

`python`

<pre v-pre><code>from datetime import timedelta&#10;from fastmcp import FastMCP&#10;from fastmcp.utilities.tasks import TaskConfig&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;# Poll every 2 seconds for a fast-completing task&#10;@mcp.tool(task=TaskConfig(mode="optional", poll_interval=timedelta(seconds=2)))&#10;async def quick_task() -&gt; str:&#10;    return "Done quickly"&#10;&#10;# Poll every 30 seconds for a long-running task&#10;@mcp.tool(task=TaskConfig(mode="optional", poll_interval=timedelta(seconds=30)))&#10;async def slow_task() -&gt; str:&#10;    return "Eventually done"</code></pre>

<p v-pre>间隔更短，可以更快地给客户反馈，但可以增加服务器的负荷。 间隔是一个上限，而不是一个确切的夸张—— FastMCP 客户迅速开始投票并退后，因此仍然遵守快速的任务，几乎立即完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Shorter intervals give clients faster feedback but increase server load. The interval is a ceiling, not an exact cadence — the FastMCP client starts polling quickly and backs off toward it, so a fast task is still observed as done almost immediately.</p></details>

### 服务器宽默认

<p v-pre>要默认情况下允许所有工具的后台任务支持，将 <code>tasks=True</code> 传递给构建器。 个人装饰器仍可以用 <code>task=False</code> 来覆盖此功能。 服务器仍然需要已注册的任务扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To enable background task support for all tools by default, pass <code>tasks=True</code> to the constructor. Individual decorators can still override this with <code>task=False</code>. The server still needs the tasks extension registered.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer", tasks=True)&#10;mcp.add_extension(TasksExtension())</code></pre>

**警告**

<p v-pre>如果您的服务器定义了任何同步工具，您需要明确设置 <code>task=False</code> 在其装饰器上以避免错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server defines any synchronous tools, you will need to explicitly set <code>task=False</code> on their decorators to avoid an error.</p></details>

### 配置

<p v-pre><code>TasksExtension</code> 直接取回后端配置，以 <code>FASTMCP_DOCKET_*</code> 环境变量作为默认——因此 <code>TasksExtension()</code> 在对一个内存配置的部署进行时，在框外工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TasksExtension</code> takes the backend configuration directly, with <code>FASTMCP_DOCKET_*</code> environment variables as defaults — so <code>TasksExtension()</code> works out of the box against an env-configured deployment:</p></details>

`python`

<pre v-pre><code>mcp.add_extension(TasksExtension(url="redis://localhost:6379/0", concurrency=20))</code></pre>

<table v-pre><tbody><tr><th>环境变量</th><th>默认值</th><th>描述</th></tr><tr><td><code>FASTMCP_DOCKET_URL</code></td><td><code>memory://</code></td><td>后端 URL ( <code>memory://</code> 或 <code>redis://host:port/db</code> )</td></tr><tr><td><code>FASTMCP_DOCKET_NAME</code></td><td><code>fastmcp</code></td><td>腾讯名。 服务器和工作进程共享一个名称，URL共享一个队列。</td></tr><tr><td><code>FASTMCP_DOCKET_CONCURRENCY</code></td><td><code>10</code></td><td>每位工作进程同时承担的最大任务。</td></tr><tr><td><code>FASTMCP_DOCKET_EXECUTION_TTL</code></td><td><code>PT15M</code></td><td>任务状态和结果保持多久，向客户报告为 <code>ttlMs</code> . 接受ISO 8601持续时间或秒。</td></tr><tr><td><code>FASTMCP_DOCKET_PARENT_TASK_SPANS</code></td><td><code>false</code></td><td>将每个任务的执行都放在提交请求的追踪中。 见后台任务遥测。</td></tr><tr><td><code>FASTMCP_TASKS_ENCRYPTION_KEY</code></td><td>(未设)</td><td>加密休息时的任务上下文快照。 每个服务器和工作进程共享一个队列必须设置相同的密钥。</td></tr></tbody></table>

## 后端

<p v-pre>FastMCP 支持任务执行的两个后端，每个后端都有不同的权衡。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports two backends for task execution, each with different tradeoffs.</p></details>

### 内存后端( 默认)

<p v-pre>内膜后端 ( <code>memory://</code> ) 需要零配置，并工作出箱。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The in-memory backend (<code>memory://</code>) requires zero configuration and works out of the box.</p></details>

<p v-pre>优点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Advantages:</p></details>

<p v-pre>-没有外部依赖关系</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- No external dependencies</p></details>

<p v-pre>- 简单的单一程序部署</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Simple single-process deployment</p></details>

<p v-pre>缺点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Disadvantages:</p></details>

<p v-pre>- 以弗梅利：如果服务器重新启动，所有待决任务都将丢失</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Ephemeral: If the server restarts, all pending tasks are lost</p></details>

<p v-pre>- 高空：任务接车时间~250ms 与单数毫秒 Redis</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Higher latency: ~250ms task pickup time vs single-digit milliseconds with Redis</p></details>

<p v-pre>-没有横向缩放：只使用单一程序——不能增加额外工作进程</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- No horizontal scaling: Single process only—you cannot add additional workers</p></details>

### Redis 后端

<p v-pre>对于生产部署，使用 Redis (或Valkey)作为你的后端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, use Redis (or Valkey) as your backend:</p></details>

`python`

<pre v-pre><code>mcp.add_extension(TasksExtension(url="redis://localhost:6379/0"))</code></pre>

<p v-pre>优点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Advantages:</p></details>

<p v-pre>- 持久性：任务幸存服务器重启</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Persistent: Tasks survive server restarts</p></details>

<p v-pre>-快：单位毫秒任务缓缓</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Fast: Single-digit millisecond task pickup latency</p></details>

<p v-pre>-可扩展性：增加工作进程，以在各种流程或机器之间分配负荷</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Scalable: Add workers to distribute load across processes or machines</p></details>

### Redis 全权证书

<p v-pre>对于已到期的后端证书，通过一个 redis-py <code>CredentialProvider</code> 到 <code>TasksExtension</code> . 使用没有用户名或密码的 URL。 Docket 将提供者传递至其 Redis 连接，这样重新连接就可以获得新鲜的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For backends with expiring credentials, pass a redis-py <code>CredentialProvider</code> to <code>TasksExtension</code>. Use a URL without a username or password. Docket passes the provider to its Redis connections so a reconnect can obtain fresh credentials.</p></details>

<p v-pre>此示例从每个新连接上的文件读取证书。 当密码或令牌更改时，您的部署可以替换文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This example reads credentials from a file on each new connection. Your deployment can replace the file when the password or token changes:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from redis.credentials import CredentialProvider&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;&#10;class FileCredentials(CredentialProvider):&#10;    def get_credentials(self) -&gt; tuple[str, str]:&#10;        password = Path("/run/secrets/redis-password").read_text().strip()&#10;        return "tasks-user", password&#10;&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(&#10;    TasksExtension(&#10;        url="rediss://redis.example.com:6379/0",&#10;        credential_provider=FileCredentials(),&#10;    )&#10;)&#10;&#10;&#10;@mcp.tool(task=True)&#10;async def double(value: int) -&gt; int:&#10;    return value * 2</code></pre>

<p v-pre>也可以提供执行 <code>get_credentials_async()</code> 的提供者。 FastMCP 本身不生成或刷新云令， <code>TasksExtension</code> 暂时拒绝流线提供者(如 redis-entraid's)，因为一个符号刷新可以一次将一个 Redis 连接到两个命令。 详见 Docket 认证提供者关于长寿连接和提供者所有权的细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also supply a provider that implements <code>get_credentials_async()</code>. FastMCP does not generate or refresh cloud tokens itself, and <code>TasksExtension</code> rejects streaming providers (such as redis-entraid's) for now, because a token refresh can hand one Redis connection to two commands at once. See Docket credential providers for details about long-lived connections and provider ownership.</p></details>

[Docket credential providers](https://docket.lol/en/latest/production/#credential-providers)

<p v-pre>配置服务器模块中的提供者。 额外工作进程加载同一舱并使用其注册的扩展，因此不需要单独的工作进程参数。 提供对象是运行时配置，而不是 <code>FASTMCP_DOCKET_*</code> 环境设置。 默认 <code>memory://</code> 后端忽略了它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure the provider in your server module. Additional workers load that same module and use its registered extension, so no separate worker flag is needed. Provider objects are runtime configuration, not <code>FASTMCP_DOCKET_*</code> environment settings. The default <code>memory://</code> backend ignores them.</p></details>

<p v-pre><code>TasksExtension.clone()</code> 复制解析设置，并与原始扩展共享证书提供方。 要给服务器独立认证状态，每个扩展段要用自己的提供者来构建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TasksExtension.clone()</code> copies the resolved settings and shares the credential provider with the original extension. To give servers independent authentication state, construct each extension with its own provider instead.</p></details>

### 全权证书在休息时

<p v-pre>提交请求很久之后，一项后台任务就已结束，但仍需要知道是谁要求进行这项工作的。 FastMCP 在提交时间的某个任务上下文快照中捕捉到该身份：调用者的访问符和每一个入境的HTTP头，包括 <code>Authorization</code> . 工作进程在工具体运行前恢复快照，因此 <code>get_access_token()</code> 和 <code>get_http_headers()</code> 将提交者回调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A background task runs long after the request that submitted it has ended, but it still needs to know who asked for the work. FastMCP captures that identity at submission time in a task context snapshot: the caller's access token and every inbound HTTP header, including <code>Authorization</code>. The worker restores the snapshot before the tool body runs, so <code>get_access_token()</code> and <code>get_http_headers()</code> return the submitting caller.</p></details>

<p v-pre>照片是TTL的后端 <code>memory://</code> 它永远不会离开过程。 与 Redis 或Valkey一起是一个存储值，默认情况下它被存储为Plaintext JSON. A <code>rediss://</code> URL加密连接，而不是后端持有的数据。 凡能读后端者，皆能读其符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That snapshot lives in the backend for the task's TTL. With <code>memory://</code> it never leaves the process. With Redis or Valkey it is a stored value, and by default it is stored as plaintext JSON. A <code>rediss://</code> URL encrypts the connection, not the data the backend holds. Anyone who can read the backend can read the tokens.</p></details>

<p v-pre>设定 <code>FASTMCP_TASKS_ENCRYPTION_KEY</code> 以在快照被写入前加密：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>FASTMCP_TASKS_ENCRYPTION_KEY</code> to encrypt the snapshot before it is written:</p></details>

`bash`

<pre v-pre><code>export FASTMCP_TASKS_ENCRYPTION_KEY=$(python -c "import secrets; print(secrets.token_urlsafe(32))")</code></pre>

**警告**

<p v-pre>同一队列的每个服务器和工作进程都必须设置相同的密钥。 恢复快照的过程很少是抓住快照的过程，而一个有错误的键的工作进程无法恢复调用者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every server and worker on the same queue must set the same key. The process that restores a snapshot is rarely the one that captured it, and a worker with the wrong key cannot recover the caller.</p></details>

<p v-pre>配置了密钥，恢复失败关闭：不能解密快照的工作进程会失败任务，而不是运行没有身份的工具。 这对一个行为取决于调用者的工具很重要：作为匿名用户运行比不运行更糟糕。 失败被报告给客户端为任务错误，服务器日志将密钥的错配命名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With a key configured, restore fails closed: a worker that cannot decrypt a snapshot fails the task instead of running the tool with no identity. This matters for a tool whose behavior depends on the caller: running it as an anonymous user is worse than not running it. The failure is reported to the client as a task error, and the server log names the key mismatch.</p></details>

<p v-pre>失败的两种后果值得规划。 键前提交的任务，当一个带键的工作进程捡起时，被设定失败，所以排出队列后，才推出键。 旋转一个键对旧键下飞行中的任务同样有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two consequences of failing closed are worth planning for. Tasks submitted before the key was set fail when a worker with the key picks them up, so drain the queue before you roll a key out. Rotating a key does the same to tasks in flight under the old one.</p></details>

<p v-pre>钥匙只保护快照 工具参数和通过任务中段输入收集的任何答案仍然被存储为纯文本，所以不管将后端视为敏感。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key protects the snapshot only. Tool arguments and any answers a task gathers through mid-task input are still stored as plaintext, so treat the backend as sensitive regardless.</p></details>

## 工作进程

<p v-pre>一个拥有任务扩展注册的服务器，至少一个任务启用的工具会自动启动嵌入式工作进程。 您不需要为任务启动单独的工作流程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server with the tasks extension registered and at least one task-enabled tool automatically starts an embedded worker. You do not need to start a separate worker process for tasks to execute.</p></details>

<p v-pre>横向扩大，增加工作进程：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To scale horizontally, add more workers:</p></details>

`bash`

<pre v-pre><code>python -m fastmcp_tasks.worker_cli worker server.py</code></pre>

<p v-pre>每个新增的工作进程从同一个队列中拉出任务，将负载分配到各个过程。 通过环境配置工作进程货币：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each additional worker pulls tasks from the same queue, distributing load across processes. Configure worker concurrency via environment:</p></details>

`bash`

<pre v-pre><code>export FASTMCP_DOCKET_CONCURRENCY=20&#10;python -m fastmcp_tasks.worker_cli worker server.py</code></pre>

**说明**

<p v-pre>额外的工作进程只与 Redis /Valkey后端工作。 内膜后端仅为单进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Additional workers only work with Redis/Valkey backends. The in-memory backend is single-process only.</p></details>

**警告**

<p v-pre>任务驱动工具必须在服务器启动时定义，才能向所有工作进程注册。 在服务器启动后动态添加的工具将无法用于背景执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Task-enabled tools must be defined at server startup to be registered with all workers. Tools added dynamically after the server starts will not be available for background execution.</p></details>

## 收集输入中任务

<p v-pre>一个工具可以向客户端问一个问题部分通过——在前方的调用中多回合输入所使用的同样守护模式：而不是等待回复，工具*返回* 1, FastMCP 一旦客户端回答就重新运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool can ask the client a question partway through — the same guard pattern used for multi-round-trip input on foreground calls: instead of awaiting a response, the tool *returns* one, and FastMCP re-runs it once the client answers.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

`python`

<pre v-pre><code>from fastmcp import Context, FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;from mcp.types import (&#10;    ElicitRequest,&#10;    ElicitRequestFormParams,&#10;    ElicitResult,&#10;    InputRequiredResult,&#10;)&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;@mcp.tool(task=True)&#10;async def plan_dinner(ctx: Context) -&gt; str | InputRequiredResult:&#10;    responses = ctx.input_responses&#10;    if responses is None:&#10;        # First leg: ask a question and end here.&#10;        request = ElicitRequest(&#10;            params=ElicitRequestFormParams(&#10;                message="What are you in the mood for?",&#10;                requested_schema={"type": "object", "properties": {"cuisine": {"type": "string"}}},&#10;            )&#10;        )&#10;        return InputRequiredResult(&#10;            result_type="input_required",&#10;            input_requests={"prefs": request},&#10;        )&#10;&#10;    # Re-entered leg: the client's answer is on ctx.input_responses.&#10;    answer = responses["prefs"]&#10;    assert isinstance(answer, ElicitResult)&#10;    return f"Tonight: {answer.content['cuisine']}!"</code></pre>

<p v-pre>运行为任务，这"结束"工具的第一腿，而不是完全屏蔽一个工作进程在客户端的回答：任务报告 <code>input_required</code> ，客户端回答， FastMCP 重新输入工具，并附上答案。 没有任何工作进程在往返旅行中闲坐——同一工具无论是同步还是作为后台任务，都同样有效， FastMCP 客户端通过它的引领处理器自动回答问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run as a task, this "ends" the tool's first leg entirely rather than blocking a worker on the client's answer: the task reports <code>input_required</code>, the client answers, and FastMCP re-invokes the tool with the answer attached. No worker ever sits idle waiting on a round-trip — the same tool works identically whether it's called synchronously or as a background task, and a FastMCP client answers the question automatically through its elicitation handler.</p></details>

[客户端后台任务](/mcp/fastmcp/clients/tasks)

**警告**

<p v-pre>刻板 <code>await ctx.elicit(...)</code> 不支持后台任务内部——它需要屏蔽一个工作进程，以达到客户端的往返行程长度。 使用守护模式(返回 <code>InputRequiredResult</code> )代替;从任务辅助工具调用 <code>ctx.elicit()</code> ，并用向守护模式的指引提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Imperative <code>await ctx.elicit(...)</code> is not supported inside a background task — it would require blocking a worker for the length of a client round-trip. Use the guard pattern (return <code>InputRequiredResult</code>) instead; calling <code>ctx.elicit()</code> from a task-enabled tool raises with guidance toward the guard pattern.</p></details>

## 进度报告

<p v-pre><code>Progress</code> 依赖让您向客户端报告进度。 将其作为带有默认值的参数注入， FastMCP 将提供活动进度报告器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Progress</code> dependency lets you report progress back to clients. Inject it as a parameter with a default value, and FastMCP will provide the active progress reporter.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import Progress&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;@mcp.tool(task=True)&#10;async def process_files(files: list[str], progress: Progress = Progress()) -&gt; str:&#10;    await progress.set_total(len(files))&#10;&#10;    for file in files:&#10;        await progress.set_message(f"Processing {file}")&#10;        # ... do work ...&#10;        await progress.increment()&#10;&#10;    return f"Processed {len(files)} files"</code></pre>

<p v-pre>进展 API:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The progress API:</p></details>

<p v-pre>- <code>await progress.set_total(n)</code> - 设置总步数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>await progress.set_total(n)</code> — Set the total number of steps</p></details>

<p v-pre><code>await progress.increment(amount=1)</code> — 增量进展</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>await progress.increment(amount=1)</code> — Increment progress</p></details>

<p v-pre>- <code>await progress.set_message(text)</code> — 更新状态信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>await progress.set_message(text)</code> — Update the status message</p></details>

<p v-pre>进步在即时和背景执行模式中都起作用——无论客户如何引用你的功能，你都可以使用相同的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Progress works in both immediate and background execution modes—you can use the same code regardless of how the client invokes your function.</p></details>

## Docket 依赖

<p v-pre>FastMCP 公开情况 Docket 任务驱动功能中的全依赖性注射系统。 超越 <code>Progress</code> ，你可以访问 Docket 实例，工作进程信息，并使用高级的功能，如复刻和超时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP exposes Docket's full dependency injection system within your task-enabled functions. Beyond <code>Progress</code>, you can access the Docket instance, worker information, and use advanced features like retries and timeouts.</p></details>

`python`

<pre v-pre><code>from docket import Docket, Worker&#10;from fastmcp import FastMCP&#10;from fastmcp.dependencies import Progress&#10;from fastmcp_tasks import TasksExtension&#10;from fastmcp_tasks.dependencies import CurrentDocket, CurrentWorker&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;&#10;async def send_report(user_id: str) -&gt; None:&#10;    ...&#10;&#10;&#10;@mcp.tool(task=True)&#10;async def my_task(&#10;    user_id: str,&#10;    progress: Progress = Progress(),&#10;    docket: Docket = CurrentDocket(),&#10;    worker: Worker = CurrentWorker(),&#10;) -&gt; str:&#10;    # Schedule additional background work&#10;    await docket.add(send_report)(user_id)&#10;&#10;    return f"Report scheduled by {worker.name}"</code></pre>

<p v-pre><code>docket.add()</code> 取函数并返回一个调度器;用函数的参数调用以进行排队。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>docket.add()</code> takes the function and returns a scheduler; call that with the function's arguments to enqueue it.</p></details>

<p v-pre>与 <code>CurrentDocket()</code> ，可以安排额外的后台任务，链条合作，协调复杂的工作流程。 参见完整API的 Docket 文档，包括重试策略，超时，以及自定义依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With <code>CurrentDocket()</code>, you can schedule additional background tasks, chain work together, and coordinate complex workflows. See the Docket documentation for the complete API, including retry policies, timeouts, and custom dependencies.</p></details>

[Docket documentation](https://docket.lol/)

<p v-pre>如果任务工具声明 <code>retry: Retry = Retry(attempts=2)</code> (来自 <code>docket</code> )，一个上升的工具错误给工作进程第二次尝试。 如果尝试也提出，客户端会收到通常的工具错误，并应用服务器的错误遮掩策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a task tool declares <code>retry: Retry = Retry(attempts=2)</code> (from <code>docket</code>), a raised tool error gives the worker a second attempt. If that attempt also raises, the client receives the usual tool error, with the server's error masking policy applied.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
