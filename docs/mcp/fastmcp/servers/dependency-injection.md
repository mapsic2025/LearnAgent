---
title: "依赖注入"
editLink: false
prev: false
next: false
outline: 2
---

# 依赖注入

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/dependency-injection.mdx) · [中文站对照](https://fastmcp.cn/servers/dependency-injection)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>输入运行时值，如 HTTP 请求，访问符，以及自定义的依赖性。 MCP 组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inject runtime values like HTTP requests, access tokens, and custom dependencies into your MCP components.</p></details>

<p v-pre>FastMCP 使用依赖性注射为您的工具，资源和提示提供运行时间值。 与其在代码的每一层上下文传递，你宣布你需要的作为参数默认的—— FastMCP 当函数运行时自动解决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP uses dependency injection to provide runtime values to your tools, resources, and prompts. Instead of passing context through every layer of your code, you declare what you need as parameter defaults—FastMCP resolves them automatically when your function runs.</p></details>

<p v-pre>依赖性注射系统由无名的，和 Docket 使用的依赖性引擎供电。 核心DI功能如 <code>Depends()</code> 和 <code>CurrentContext()</code> 在不安装 Docket 的情况下工作。 后台任务执行和任务特定依赖性如 <code>CurrentDocket()</code> 和 <code>CurrentWorker()</code> 需要 <code>fastmcp[tasks]</code> . 关于依赖模式的全面报道，见 Docket 依赖文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dependency injection system is powered by uncalled-for, the same dependency engine used by Docket. Core DI features like <code>Depends()</code> and <code>CurrentContext()</code> work without installing Docket. Background task execution and task-specific dependencies such as <code>CurrentDocket()</code> and <code>CurrentWorker()</code> require <code>fastmcp[tasks]</code>. For comprehensive coverage of dependency patterns, see the Docket dependency documentation.</p></details>

[uncalled-for](https://github.com/chrisguidry/uncalled-for) · [Docket dependency documentation](https://docket.lol/en/latest/dependency-injection/)

**说明**

<p v-pre>依赖性参数自动排除在 MCP 计划之外——客户从不认为它们为可调用参数。 此分离可以保持您的函数签名干净，同时允许您访问您需要的运行时上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency parameters are automatically excluded from the MCP schema—clients never see them as callable parameters. This separation keeps your function signatures clean while giving you access to the runtime context you need.</p></details>

## 依赖性注射如何起作用

<p v-pre>FastMCP 中的依赖性注入遵循一个简单的模式：声明一个参数，其类型具有公认的注释或依赖性默认值， FastMCP 在运行时注入解析值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection in FastMCP follows a simple pattern: declare a parameter with a recognized type annotation or a dependency default value, and FastMCP injects the resolved value at runtime.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.context import Context&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def my_tool(query: str, ctx: Context) -&gt; str:&#10;    await ctx.info(f"Processing: {query}")&#10;    return f"Results for: {query}"</code></pre>

<p v-pre>当客户端打调用 <code>my_tool</code> 时，他们只将 <code>query</code> 视为一个参数。 <code>ctx</code> 参数是自动注入的，因为它有 <code>Context</code> 类型注释—— FastMCP 承认这一点，并为请求提供活性上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client calls <code>my_tool</code>, they only see <code>query</code> as a parameter. The <code>ctx</code> parameter is injected automatically because it has a <code>Context</code> type annotation—FastMCP recognizes this and provides the active context for the request.</p></details>

<p v-pre>这在工具、资源、资源模板和提示方面都一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This works identically for tools, resources, resource templates, and prompts.</p></details>

### 具有当前背景的明确依赖

<p v-pre>对于更明确的代码，可以使用 <code>CurrentContext()</code> 作为默认值，而不是依赖类型注释：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more explicit code, you can use <code>CurrentContext()</code> as a default value instead of relying on the type annotation:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentContext&#10;from fastmcp.server.context import Context&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def my_tool(query: str, ctx: Context = CurrentContext()) -&gt; str:&#10;    await ctx.info(f"Processing: {query}")&#10;    return f"Results for: {query}"</code></pre>

<p v-pre>这两种方法都一样。 类型说明方法更为简洁;明确 <code>CurrentContext()</code> 方法使依赖性注射在签名中可见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both approaches work identically. The type-annotation approach is more concise; the explicit <code>CurrentContext()</code> approach makes the dependency injection visible in the signature.</p></details>

## 内建附属区

### MCP 上下文

<p v-pre>MCP 背景提供记录，进度报告，资源访问，以及其他请求范围的业务。 见 MCP 全文API的上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP Context provides logging, progress reporting, resource access, and other request-scoped operations. See MCP Context for the full API.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

<p v-pre>依赖性注射：使用 <code>Context</code> 型注( FastMCP 自动注射)或 <code>CurrentContext()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection: Use a <code>Context</code> type annotation (FastMCP injects automatically) or <code>CurrentContext()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.context import Context&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def process_data(data: str, ctx: Context) -&gt; str:&#10;    await ctx.info(f"Processing: {data}")&#10;    return "Done"&#10;&#10;&#10;# Or explicitly with CurrentContext()&#10;from fastmcp.dependencies import CurrentContext&#10;&#10;@mcp.tool&#10;async def process_data_explicit(data: str, ctx: Context = CurrentContext()) -&gt; str:&#10;    ...</code></pre>

<p v-pre>函数：在帮助器函数或中间软件中使用 <code>get_context()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Function: Use <code>get_context()</code> in helper functions or middleware:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.dependencies import get_context&#10;&#10;async def log_something(message: str):&#10;    ctx = get_context()&#10;    await ctx.info(message)</code></pre>

### 服务器实例

<p v-pre>2.14</p>

<p v-pre>访问 FastMCP 服务器实例进行内测或服务器级配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access the FastMCP server instance for introspection or server-level configuration.</p></details>

<p v-pre>依赖性注射：使用 <code>CurrentFastMCP()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentFastMCP()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentFastMCP&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def server_info(server: FastMCP = CurrentFastMCP()) -&gt; str:&#10;    return f"Server: {server.name}"</code></pre>

<p v-pre>函数：使用 <code>get_server()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Function: Use <code>get_server()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.dependencies import get_server&#10;&#10;def get_server_name() -&gt; str:&#10;    return get_server().name</code></pre>

### HTTP 请求

**引入版本**　2.2.11

<p v-pre>运行于 HTTP 传输时访问 Starlette 请求(SSE 或 Streamable HTTP ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access the Starlette Request when running over HTTP transports (SSE or Streamable HTTP).</p></details>

<p v-pre>依赖性注射：使用 <code>CurrentRequest()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentRequest()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentRequest&#10;from starlette.requests import Request&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def client_info(request: Request = CurrentRequest()) -&gt; dict:&#10;    return {&#10;        "user_agent": request.headers.get("user-agent", "Unknown"),&#10;        "client_ip": request.client.host if request.client else "Unknown",&#10;    }</code></pre>

<p v-pre>函数：使用 <code>get_http_request()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Function: Use <code>get_http_request()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.dependencies import get_http_request&#10;&#10;def get_client_ip() -&gt; str:&#10;    request = get_http_request()&#10;    return request.client.host if request.client else "Unknown"</code></pre>

**说明**

<p v-pre>两者均在HTTP上下文外(如STDIO传输，或后台任务内——那里没有活请求对象重建)时调高 <code>RuntimeError</code> . 如果需要优雅的倒置，包括内部后台任务，请使用 HTTP 头部下面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both raise <code>RuntimeError</code> when called outside an HTTP context (e.g., STDIO transport, or inside a background task — there is no live request object to reconstruct there). Use HTTP Headers below if you need graceful fallback, including inside background tasks.</p></details>

### HTTP 请求头

**引入版本**　2.2.11

<p v-pre>以优雅的倒置方式访问 HTTP 头部。 当一个后台任务源于HTTP请求时， FastMCP 恢复了工作进程内部的发端头。 当没有 HTTP 请求时，此返回空词典，使其安全地处理任何传输中可能运行的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access HTTP headers with graceful fallback. When a background task originates from an HTTP request, FastMCP restores the originating headers inside the worker. When no HTTP request is available, this returns an empty dictionary, making it safe for code that might run over any transport.</p></details>

<p v-pre>依赖性注射：使用 <code>CurrentHeaders()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentHeaders()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentHeaders&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def get_auth_type(headers: dict = CurrentHeaders()) -&gt; str:&#10;    auth = headers.get("authorization", "")&#10;    return "Bearer" if auth.startswith("Bearer ") else "None"</code></pre>

<p v-pre>函数：使用 <code>get_http_headers()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Function: Use <code>get_http_headers()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.dependencies import get_http_headers&#10;&#10;def get_user_agent() -&gt; str:&#10;    headers = get_http_headers()&#10;    return headers.get("user-agent", "Unknown")</code></pre>

<p v-pre>默认情况下，像 <code>host</code> 和 <code>content-length</code> 这样的问题头头被排除在外，同时排除了证书头 <code>authorization</code> 和 <code>cookie</code> . 证书被扣是因为大多数调用者都会转发他们收到的任何信息，并且一个会话饼干被放大到您的 MCP 主机不应该到达单独的后端源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, problematic headers like <code>host</code> and <code>content-length</code> are excluded, along with the credential headers <code>authorization</code> and <code>cookie</code>. Credentials are withheld because most callers forward whatever they receive, and a session cookie scoped to your MCP host should not reach a separate backend origin.</p></details>

<p v-pre>读证书头，请按名：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To read a credential header, ask for it by name:</p></details>

`python`

<pre v-pre><code>headers = get_http_headers(include={"cookie"})</code></pre>

<p v-pre><code>CurrentHeaders()</code> 已经包括了两个证书请求头，因为它向您的处理者披露了当前的请求，而不是转发。 使用 <code>get_http_headers(include_all=True)</code> 包含每个头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>CurrentHeaders()</code> already includes both credential headers, since it exposes the current request to your handler rather than forwarding it. Use <code>get_http_headers(include_all=True)</code> to include every header.</p></details>

### 访问托肯

**引入版本**　2.11.0

<p v-pre>在您的服务器使用认证时访问认证用户的代号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access the authenticated user's token when your server uses authentication.</p></details>

<p v-pre>依赖性注射：使用 <code>CurrentAccessToken()</code> (未经认证的剂量):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentAccessToken()</code> (raises if not authenticated):</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentAccessToken&#10;from fastmcp.server.auth import AccessToken&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def get_user_id(token: AccessToken = CurrentAccessToken()) -&gt; str:&#10;    return token.claims.get("sub", "unknown")</code></pre>

<p v-pre>函数：使用 <code>get_access_token()</code> (返回 <code>None</code> 如果未认证):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Function: Use <code>get_access_token()</code> (returns <code>None</code> if not authenticated):</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def get_user_info() -&gt; dict:&#10;    token = get_access_token()&#10;    if token is None:&#10;        return {"authenticated": False}&#10;    return {"authenticated": True, "user": token.claims.get("sub")}</code></pre>

<p v-pre><code>AccessToken</code> 对象提供：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>AccessToken</code> object provides:</p></details>

<p v-pre>- <code>client_id</code> : OAuth 客户端标识符</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: The OAuth client identifier</p></details>

<p v-pre>- <code>scopes</code> :准许范围清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code>: List of granted permission scopes</p></details>

<p v-pre>- <code>expires_at</code> :托肯过期时间戳(如果有的话)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expires_at</code>: Token expiration timestamp (if available)</p></details>

<p v-pre>- <code>claims</code> :所有象征性债权(JWT债权或提供商特定数据)的词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>claims</code>: Dictionary of all token claims (JWT claims or provider-specific data)</p></details>

### Token 索赔

<p v-pre>当您只需要一个特定值从符号中获取时——就像用户ID或租户标识符—— <code>TokenClaim()</code> 直接提取它而不需要完整的符号对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you need just one specific value from the token—like a user ID or tenant identifier—<code>TokenClaim()</code> extracts it directly without needing the full token object.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.dependencies import TokenClaim&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;@mcp.tool&#10;async def add_expense(&#10;    amount: float,&#10;    user_id: str = TokenClaim("oid"),  # Azure object ID&#10;) -&gt; dict:&#10;    return {"status": "created", "user_id": user_id, "amount": amount}</code></pre>

<p v-pre><code>TokenClaim()</code> 如果索赔不存在，则会提出一个 <code>RuntimeError</code> ，列出可用的索赔，以帮助调试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TokenClaim()</code> raises a <code>RuntimeError</code> if the claim doesn't exist, listing available claims to help with debugging.</p></details>

<p v-pre>常见的主张因身份提供者而异：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Common claims vary by identity provider:</p></details>

<table v-pre><tbody><tr><th>供应商</th><th>用户名声明</th><th>电子邮件索赔</th><th>名称索赔</th></tr><tr><td>Azure/Entra</td><td><code>oid</code></td><td><code>email</code></td><td><code>name</code></td></tr><tr><td>GitHub</td><td><code>sub</code></td><td><code>email</code></td><td><code>name</code></td></tr><tr><td>谷歌( G)</td><td><code>sub</code></td><td><code>email</code></td><td><code>name</code></td></tr><tr><td>自动 0</td><td><code>sub</code></td><td><code>email</code></td><td><code>name</code></td></tr></tbody></table>

### 后台任务依赖性

**引入版本**　2.14.0

<p v-pre>对于后台任务执行， FastMCP 提供了与 Docket 整合的依赖关系。 <code>CurrentDocket()</code> 和 <code>CurrentWorker()</code> 需要安装 <code>fastmcp[tasks]</code> ; <code>Progress()</code> 也使用内膜跟踪器在即时前台执行期间工作，当 Docket 工作进程环境活跃时，代表则要进行 Docket 进步。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For background task execution, FastMCP provides dependencies that integrate with Docket. <code>CurrentDocket()</code> and <code>CurrentWorker()</code> require installing <code>fastmcp[tasks]</code>; <code>Progress()</code> also works during immediate foreground execution with an in-memory tracker, and delegates to Docket progress when a Docket worker context is active.</p></details>

[Docket](https://github.com/chrisguidry/docket)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import Progress&#10;from fastmcp_tasks import TasksExtension&#10;from fastmcp_tasks.dependencies import CurrentDocket, CurrentWorker&#10;&#10;mcp = FastMCP("Task Demo")&#10;mcp.add_extension(TasksExtension())&#10;&#10;&#10;@mcp.tool(task=True)&#10;async def long_running_task(&#10;    data: str,&#10;    docket=CurrentDocket(),&#10;    worker=CurrentWorker(),&#10;    progress=Progress(),&#10;) -&gt; str:&#10;    await progress.set_total(100)&#10;&#10;    for i in range(100):&#10;        # Process chunk...&#10;        await progress.increment()&#10;        await progress.set_message(f"Processing chunk {i + 1}")&#10;&#10;    return "Complete"</code></pre>

<p v-pre>- <code>CurrentDocket()</code> :查阅 Docket 例如，用于安排额外的背景工作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>CurrentDocket()</code>: Access the Docket instance for scheduling additional background work</p></details>

<p v-pre>- <code>CurrentWorker()</code> :访问工作进程处理任务(名称、货币设置)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>CurrentWorker()</code>: Access the worker processing tasks (name, concurrency settings)</p></details>

<p v-pre>- <code>Progress()</code> : 原子更新跟踪任务进度</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Progress()</code>: Track task progress with atomic updates</p></details>

**说明**

<p v-pre><code>CurrentDocket()</code> 和 <code>CurrentWorker()</code> 要求 <code>pip install 'fastmcp[tasks]'</code> . 一旦服务器生命周期初始化 Docket ，它们就会解决，这发生在服务器已经注册 <code>TasksExtension</code> ，并且至少有一个任务启动组件——如此常规的前台工具，资源和提示也可以注入它们，而不仅仅是任务启动组件。 <code>Progress()</code> 不论何处都可以注入，尽管跨进程任务进度需要 Docket . 综合任务模式见 Docket 文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>CurrentDocket()</code> and <code>CurrentWorker()</code> require <code>pip install 'fastmcp[tasks]'</code>. They resolve once the server lifespan has initialized Docket, which happens when the server has <code>TasksExtension</code> registered and at least one task-enabled component — so regular foreground tools, resources, and prompts can inject them too, not only task-enabled components. <code>Progress()</code> can be injected anywhere regardless, though cross-process task progress requires Docket. For comprehensive task patterns, see the Docket documentation.</p></details>

[Docket documentation](https://docket.lol/en/latest/task-patterns/)

## 自定义依赖

<p v-pre>除了内建依赖性，您还可以创建自己的配置，数据库连接，API客户端，或者您需要的任何其他值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Beyond the built-in dependencies, you can create your own to inject configuration, database connections, API clients, or any other values your functions need.</p></details>

### 使用视差( )

<p v-pre><code>Depends()</code> 函数包住任何可调用，并注入其返回值。 这与同步函数，自动同步函数，以及同步上下文管理器一起工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Depends()</code> function wraps any callable and injects its return value. This works with synchronous functions, async functions, and async context managers.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Custom Deps Demo")&#10;&#10;&#10;def get_config() -&gt; dict:&#10;    return {"api_url": "https://api.example.com", "timeout": 30}&#10;&#10;&#10;async def get_user_id() -&gt; int:&#10;    # Could fetch from database, external service, etc.&#10;    return 42&#10;&#10;&#10;@mcp.tool&#10;async def fetch_data(&#10;    query: str,&#10;    config: dict = Depends(get_config),&#10;    user_id: int = Depends(get_user_id),&#10;) -&gt; str:&#10;    return f"User {user_id} fetching '{query}' from {config['api_url']}"</code></pre>

### 附加说明的依赖关系

**引入版本**　4.2.0

<p v-pre>依赖性也可以在参数的注释中去掉它的默认。 参数保留其声明的类型，因此一个类型检查器将 <code>config</code> 视为 <code>dict</code> 而非 <code>Depends</code> 对象，直接的调用则忘记了它以 <code>TypeError</code> 失败，而不是用标记运行。 一个别名将类型和依赖性一起携带，因此每个需要配置的工具都读取同样的声明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A dependency can also go in the parameter's annotation instead of its default. The parameter keeps its declared type, so a type checker sees <code>config</code> as a <code>dict</code> rather than a <code>Depends</code> object, and a direct call that forgets it fails with a <code>TypeError</code> instead of running with the marker. An alias carries the type and the dependency together, so every tool that needs the config reads the same declaration.</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Annotated Deps Demo")&#10;&#10;&#10;def get_config() -&gt; dict:&#10;    return {"api_url": "https://api.example.com", "timeout": 30}&#10;&#10;&#10;Config = Annotated[dict, Depends(get_config)]&#10;&#10;&#10;@mcp.tool&#10;async def fetch_data(query: str, config: Config) -&gt; str:&#10;    return f"Fetching '{query}' from {config['api_url']}"</code></pre>

<p v-pre>与默认一样，参数仍然不包含在工具的模式中。 每个参数使用一个表单：将附加注释的依赖性与 <code>Depends()</code> 默认加高 <code>TypeError</code> 合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>As with a default, the parameter stays out of the tool's schema. Use one form per parameter: combining an annotated dependency with a <code>Depends()</code> default raises <code>TypeError</code>.</p></details>

### 缓存

<p v-pre>依附者按请求缓存。 如果多个参数使用相同的依赖，或者如果巢的依赖性共享一个共同的依赖，则一次解决，同一实例被重新使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependencies are cached per-request. If multiple parameters use the same dependency, or if nested dependencies share a common dependency, it's resolved once and the same instance is reused.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Caching Demo")&#10;&#10;&#10;def get_db_connection():&#10;    print("Connecting to database...")  # Only printed once per request&#10;    return {"connection": "active"}&#10;&#10;&#10;def get_user_repo(db=Depends(get_db_connection)):&#10;    return {"db": db, "type": "user"}&#10;&#10;&#10;def get_order_repo(db=Depends(get_db_connection)):&#10;    return {"db": db, "type": "order"}&#10;&#10;&#10;@mcp.tool&#10;async def process_order(&#10;    order_id: str,&#10;    users=Depends(get_user_repo),&#10;    orders=Depends(get_order_repo),&#10;) -&gt; str:&#10;    # Both repos share the same db connection&#10;    return f"Processed order {order_id}"</code></pre>

### 资源管理

<p v-pre>对于需要清理的依赖性——数据库连接，文件控件，HTTP客户端——使用Async上下文管理器。 清除代码在功能完成后运行，即使出错也会出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For dependencies that need cleanup—database connections, file handles, HTTP clients—use an async context manager. The cleanup code runs after your function completes, even if an error occurs.</p></details>

`python`

<pre v-pre><code>from contextlib import asynccontextmanager&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Resource Demo")&#10;&#10;&#10;@asynccontextmanager&#10;async def get_database():&#10;    db = await connect_to_database()&#10;    try:&#10;        yield db&#10;    finally:&#10;        await db.close()&#10;&#10;&#10;@mcp.tool&#10;async def query_users(sql: str, db=Depends(get_database)) -&gt; list:&#10;    return await db.execute(sql)</code></pre>

### 巢系的依赖关系

<p v-pre>依赖性可以依赖于其他依赖性。 FastMCP 以正确的顺序解决它们，并应用缓冲跨越依赖树。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependencies can depend on other dependencies. FastMCP resolves them in the correct order and applies caching across the dependency tree.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Nested Demo")&#10;&#10;&#10;def get_base_url() -&gt; str:&#10;    return "https://api.example.com"&#10;&#10;&#10;def get_api_client(base_url: str = Depends(get_base_url)) -&gt; dict:&#10;    return {"base_url": base_url, "version": "v1"}&#10;&#10;&#10;@mcp.tool&#10;async def call_api(endpoint: str, client: dict = Depends(get_api_client)) -&gt; str:&#10;    return f"Calling {client['base_url']}/{client['version']}/{endpoint}"</code></pre>

### 调用参数

**引入版本**　4.0.0

<p v-pre>依赖工厂可以读取它所服务的功能的论据。 声明引用与 <code>CallArgument()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A dependency factory can read the arguments of the function it serves. Declare the reference with <code>CallArgument()</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CallArgument, Depends&#10;&#10;mcp = FastMCP("Call Arguments Demo")&#10;&#10;&#10;def get_account(user_id: str = CallArgument()) -&gt; dict:&#10;    return {"id": user_id, "plan": "pro"}&#10;&#10;&#10;@mcp.tool&#10;async def show_account(user_id: str, account: dict = Depends(get_account)) -&gt; str:&#10;    return f"{account['id']} is on {account['plan']}"</code></pre>

<p v-pre>当客户端打调用 <code>show_account</code> 时，工厂得到的值与工具收到的值相同 <code>user_id</code> . 赤色形式以它所声明的参数的名称为单位。 <code>CallArgument("user_id")</code> 明确命名参数。 参考文献还看到另一种依赖工具签字的价值。 <code>CallArgument("tenant", optional=True)</code> 当函数没有这样的参数时，输出 <code>None</code> . 构成循环提升的参考文献 <code>CycleError</code> ，可导入自 <code>fastmcp.dependencies</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client calls <code>show_account</code>, the factory receives the same <code>user_id</code> value the tool receives. The bare form takes the name of the parameter it is declared on. <code>CallArgument("user_id")</code> names the parameter explicitly. The reference also sees a value that another dependency on the tool's signature produced. <code>CallArgument("tenant", optional=True)</code> yields <code>None</code> when the function has no such parameter. References that form a cycle raise <code>CycleError</code>, importable from <code>fastmcp.dependencies</code>.</p></details>

<p v-pre>客户端仍然不能以此方式压倒依赖性：一个名称与依赖性参数相撞的参数在解析前被剥离，所以一个 <code>CallArgument</code> 对这个参数的引用解决了依赖性本身。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients still cannot override dependencies this way: an argument whose name collides with a dependency parameter is stripped before resolution, so a <code>CallArgument</code> reference to that parameter resolves the dependency itself.</p></details>

<p v-pre>依赖性也可以拥有它所读到的论据。 当工具不声明参数为 <code>CallArgument</code> 名称时， FastMCP 将其添加到工具的图案中，并将客户端的值只传递给依赖性，因此工具不需要未使用的参数：使用时，该参数需要使用该参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A dependency can also own the argument it reads. When the tool doesn't declare the parameter a <code>CallArgument</code> names, FastMCP adds it to the tool's schema and passes the client's value only to the dependency, so the tool needs no unused parameter:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CallArgument, Depends&#10;&#10;mcp = FastMCP("Workspaces")&#10;&#10;&#10;async def current_workspace(workspace: str | None = CallArgument(default=None)) -&gt; str:&#10;    return workspace or "default"&#10;&#10;&#10;@mcp.tool&#10;async def list_items(resolved: str = Depends(current_workspace)) -&gt; str:&#10;    return f"items in {resolved}"</code></pre>

<p v-pre><code>list_items</code> 的图案有可选 <code>workspace</code> 论证。 无需 <code>default</code> 的引用，增加了一个必要的论据。 <code>CallArgument(optional=True)</code> 从未增加一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The schema for <code>list_items</code> has an optional <code>workspace</code> argument. A reference without a <code>default</code> adds a required argument. <code>CallArgument(optional=True)</code> never adds one.</p></details>

### 约束

**引入版本**　4.0.0

<p v-pre><code>Depends()</code> 接受关键词绑定，这样就可以不修改就电线连接工厂：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Depends()</code> accepts keyword bindings, so you can wire up a factory without changing it:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CallArgument, Depends&#10;&#10;mcp = FastMCP("Bindings Demo")&#10;&#10;&#10;def get_account(user_id: str) -&gt; dict:&#10;    return {"id": user_id, "plan": "pro"}&#10;&#10;&#10;@mcp.tool&#10;async def show_account(&#10;    owner: str,&#10;    account: dict = Depends(get_account, user_id=CallArgument("owner")),&#10;) -&gt; str:&#10;    return f"{account['id']} is on {account['plan']}"</code></pre>

<p v-pre>装订为 <code>Dependency</code> ，如 <code>CallArgument(...)</code> 或另一 <code>Depends(...)</code> ，首先解决，工厂得到其价值。 任何其他价值都照原样通过。 绑定取代工厂自身参数的默认，而后永远无法解决。 同一工厂的两个依赖关系只有在其约束匹配时才共享一个缓存结果。 关于调用辩论和约束，详见 Docket 依赖文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A binding that is a <code>Dependency</code>, such as <code>CallArgument(...)</code> or another <code>Depends(...)</code>, resolves first and the factory receives its value. Any other value passes through as it is. A binding replaces the default of the factory's own parameter, which is then never resolved. Two dependencies on the same factory share one cached result only when their bindings match. See the Docket dependency documentation for more detail on call arguments and bindings.</p></details>

[Docket dependency documentation](https://docket.lol/en/latest/dependency-injection/)

<p v-pre>高级依赖模式——如 <code>TaskArgument()</code> 用于访问任务参数，或自定义 <code>Dependency</code> 子类——见 Docket 依赖文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced dependency patterns—like <code>TaskArgument()</code> for accessing task parameters, or custom <code>Dependency</code> subclasses—see the Docket dependency documentation.</p></details>

[Docket dependency documentation](https://docket.lol/en/latest/dependency-injection/)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
