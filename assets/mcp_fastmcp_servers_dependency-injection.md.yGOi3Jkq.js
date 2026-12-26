import{_ as t,o,c as n,a2 as a}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"依赖注入","description":"","frontmatter":{"title":"依赖注入","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/dependency-injection.md","filePath":"mcp/fastmcp/servers/dependency-injection.md"}'),r={name:"mcp/fastmcp/servers/dependency-injection.md"};function s(c,e,d,p,i,u){return o(),n("div",null,[...e[0]||(e[0]=[a(`<h1 id="依赖注入" tabindex="-1">依赖注入 <a class="header-anchor" href="#依赖注入" aria-label="Permalink to &quot;依赖注入&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/dependency-injection.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/dependency-injection" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>输入运行时值，如 HTTP 请求，访问符，以及自定义的依赖性。 MCP 组件。</p><details class="mcp-en"><summary>英文对照</summary><p>Inject runtime values like HTTP requests, access tokens, and custom dependencies into your MCP components.</p></details><p>FastMCP 使用依赖性注射为您的工具，资源和提示提供运行时间值。 与其在代码的每一层上下文传递，你宣布你需要的作为参数默认的—— FastMCP 当函数运行时自动解决。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP uses dependency injection to provide runtime values to your tools, resources, and prompts. Instead of passing context through every layer of your code, you declare what you need as parameter defaults—FastMCP resolves them automatically when your function runs.</p></details><p>依赖性注射系统由无名的，和 Docket 使用的依赖性引擎供电。 核心DI功能如 <code>Depends()</code> 和 <code>CurrentContext()</code> 在不安装 Docket 的情况下工作。 后台任务执行和任务特定依赖性如 <code>CurrentDocket()</code> 和 <code>CurrentWorker()</code> 需要 <code>fastmcp[tasks]</code> . 关于依赖模式的全面报道，见 Docket 依赖文件。</p><details class="mcp-en"><summary>英文对照</summary><p>The dependency injection system is powered by uncalled-for, the same dependency engine used by Docket. Core DI features like <code>Depends()</code> and <code>CurrentContext()</code> work without installing Docket. Background task execution and task-specific dependencies such as <code>CurrentDocket()</code> and <code>CurrentWorker()</code> require <code>fastmcp[tasks]</code>. For comprehensive coverage of dependency patterns, see the Docket dependency documentation.</p></details><p><a href="https://github.com/chrisguidry/uncalled-for" target="_blank" rel="noreferrer">uncalled-for</a> · <a href="https://docket.lol/en/latest/dependency-injection/" target="_blank" rel="noreferrer">Docket dependency documentation</a></p><p><strong>说明</strong></p><p>依赖性参数自动排除在 MCP 计划之外——客户从不认为它们为可调用参数。 此分离可以保持您的函数签名干净，同时允许您访问您需要的运行时上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency parameters are automatically excluded from the MCP schema—clients never see them as callable parameters. This separation keeps your function signatures clean while giving you access to the runtime context you need.</p></details><h2 id="依赖性注射如何起作用" tabindex="-1">依赖性注射如何起作用 <a class="header-anchor" href="#依赖性注射如何起作用" aria-label="Permalink to &quot;依赖性注射如何起作用&quot;">​</a></h2><p>FastMCP 中的依赖性注入遵循一个简单的模式：声明一个参数，其类型具有公认的注释或依赖性默认值， FastMCP 在运行时注入解析值。</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency injection in FastMCP follows a simple pattern: declare a parameter with a recognized type annotation or a dependency default value, and FastMCP injects the resolved value at runtime.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.context import Context

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def my_tool(query: str, ctx: Context) -&gt; str:
    await ctx.info(f&quot;Processing: {query}&quot;)
    return f&quot;Results for: {query}&quot;</code></pre><p>当客户端打调用 <code>my_tool</code> 时，他们只将 <code>query</code> 视为一个参数。 <code>ctx</code> 参数是自动注入的，因为它有 <code>Context</code> 类型注释—— FastMCP 承认这一点，并为请求提供活性上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>When a client calls <code>my_tool</code>, they only see <code>query</code> as a parameter. The <code>ctx</code> parameter is injected automatically because it has a <code>Context</code> type annotation—FastMCP recognizes this and provides the active context for the request.</p></details><p>这在工具、资源、资源模板和提示方面都一样。</p><details class="mcp-en"><summary>英文对照</summary><p>This works identically for tools, resources, resource templates, and prompts.</p></details><h3 id="具有当前背景的明确依赖" tabindex="-1">具有当前背景的明确依赖 <a class="header-anchor" href="#具有当前背景的明确依赖" aria-label="Permalink to &quot;具有当前背景的明确依赖&quot;">​</a></h3><p>对于更明确的代码，可以使用 <code>CurrentContext()</code> 作为默认值，而不是依赖类型注释：</p><details class="mcp-en"><summary>英文对照</summary><p>For more explicit code, you can use <code>CurrentContext()</code> as a default value instead of relying on the type annotation:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CurrentContext
from fastmcp.server.context import Context

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def my_tool(query: str, ctx: Context = CurrentContext()) -&gt; str:
    await ctx.info(f&quot;Processing: {query}&quot;)
    return f&quot;Results for: {query}&quot;</code></pre><p>这两种方法都一样。 类型说明方法更为简洁;明确 <code>CurrentContext()</code> 方法使依赖性注射在签名中可见。</p><details class="mcp-en"><summary>英文对照</summary><p>Both approaches work identically. The type-annotation approach is more concise; the explicit <code>CurrentContext()</code> approach makes the dependency injection visible in the signature.</p></details><h2 id="内建附属区" tabindex="-1">内建附属区 <a class="header-anchor" href="#内建附属区" aria-label="Permalink to &quot;内建附属区&quot;">​</a></h2><h3 id="mcp-上下文" tabindex="-1">MCP 上下文 <a class="header-anchor" href="#mcp-上下文" aria-label="Permalink to &quot;MCP 上下文&quot;">​</a></h3><p>MCP 背景提供记录，进度报告，资源访问，以及其他请求范围的业务。 见 MCP 全文API的上下文。</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Context provides logging, progress reporting, resource access, and other request-scoped operations. See MCP Context for the full API.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/context.html">MCP 上下文</a></p><p>依赖性注射：使用 <code>Context</code> 型注( FastMCP 自动注射)或 <code>CurrentContext()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency injection: Use a <code>Context</code> type annotation (FastMCP injects automatically) or <code>CurrentContext()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.context import Context

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def process_data(data: str, ctx: Context) -&gt; str:
    await ctx.info(f&quot;Processing: {data}&quot;)
    return &quot;Done&quot;


# Or explicitly with CurrentContext()
from fastmcp.dependencies import CurrentContext

@mcp.tool
async def process_data_explicit(data: str, ctx: Context = CurrentContext()) -&gt; str:
    ...</code></pre><p>函数：在帮助器函数或中间软件中使用 <code>get_context()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Function: Use <code>get_context()</code> in helper functions or middleware:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.dependencies import get_context

async def log_something(message: str):
    ctx = get_context()
    await ctx.info(message)</code></pre><h3 id="服务器实例" tabindex="-1">服务器实例 <a class="header-anchor" href="#服务器实例" aria-label="Permalink to &quot;服务器实例&quot;">​</a></h3><p>2.14</p><p>访问 FastMCP 服务器实例进行内测或服务器级配置。</p><details class="mcp-en"><summary>英文对照</summary><p>Access the FastMCP server instance for introspection or server-level configuration.</p></details><p>依赖性注射：使用 <code>CurrentFastMCP()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentFastMCP()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CurrentFastMCP

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def server_info(server: FastMCP = CurrentFastMCP()) -&gt; str:
    return f&quot;Server: {server.name}&quot;</code></pre><p>函数：使用 <code>get_server()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Function: Use <code>get_server()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.dependencies import get_server

def get_server_name() -&gt; str:
    return get_server().name</code></pre><h3 id="http-请求" tabindex="-1">HTTP 请求 <a class="header-anchor" href="#http-请求" aria-label="Permalink to &quot;HTTP 请求&quot;">​</a></h3><p><strong>引入版本</strong>　2.2.11</p><p>运行于 HTTP 传输时访问 Starlette 请求(SSE 或 Streamable HTTP ).</p><details class="mcp-en"><summary>英文对照</summary><p>Access the Starlette Request when running over HTTP transports (SSE or Streamable HTTP).</p></details><p>依赖性注射：使用 <code>CurrentRequest()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentRequest()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CurrentRequest
from starlette.requests import Request

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def client_info(request: Request = CurrentRequest()) -&gt; dict:
    return {
        &quot;user_agent&quot;: request.headers.get(&quot;user-agent&quot;, &quot;Unknown&quot;),
        &quot;client_ip&quot;: request.client.host if request.client else &quot;Unknown&quot;,
    }</code></pre><p>函数：使用 <code>get_http_request()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Function: Use <code>get_http_request()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.dependencies import get_http_request

def get_client_ip() -&gt; str:
    request = get_http_request()
    return request.client.host if request.client else &quot;Unknown&quot;</code></pre><p><strong>说明</strong></p><p>两者均在HTTP上下文外(如STDIO传输，或后台任务内——那里没有活请求对象重建)时调高 <code>RuntimeError</code> . 如果需要优雅的倒置，包括内部后台任务，请使用 HTTP 头部下面。</p><details class="mcp-en"><summary>英文对照</summary><p>Both raise <code>RuntimeError</code> when called outside an HTTP context (e.g., STDIO transport, or inside a background task — there is no live request object to reconstruct there). Use HTTP Headers below if you need graceful fallback, including inside background tasks.</p></details><h3 id="http-请求头" tabindex="-1">HTTP 请求头 <a class="header-anchor" href="#http-请求头" aria-label="Permalink to &quot;HTTP 请求头&quot;">​</a></h3><p><strong>引入版本</strong>　2.2.11</p><p>以优雅的倒置方式访问 HTTP 头部。 当一个后台任务源于HTTP请求时， FastMCP 恢复了工作进程内部的发端头。 当没有 HTTP 请求时，此返回空词典，使其安全地处理任何传输中可能运行的代码。</p><details class="mcp-en"><summary>英文对照</summary><p>Access HTTP headers with graceful fallback. When a background task originates from an HTTP request, FastMCP restores the originating headers inside the worker. When no HTTP request is available, this returns an empty dictionary, making it safe for code that might run over any transport.</p></details><p>依赖性注射：使用 <code>CurrentHeaders()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentHeaders()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CurrentHeaders

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def get_auth_type(headers: dict = CurrentHeaders()) -&gt; str:
    auth = headers.get(&quot;authorization&quot;, &quot;&quot;)
    return &quot;Bearer&quot; if auth.startswith(&quot;Bearer &quot;) else &quot;None&quot;</code></pre><p>函数：使用 <code>get_http_headers()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Function: Use <code>get_http_headers()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.dependencies import get_http_headers

def get_user_agent() -&gt; str:
    headers = get_http_headers()
    return headers.get(&quot;user-agent&quot;, &quot;Unknown&quot;)</code></pre><p>默认情况下，像 <code>host</code> 和 <code>content-length</code> 这样的问题头头被排除在外，同时排除了证书头 <code>authorization</code> 和 <code>cookie</code> . 证书被扣是因为大多数调用者都会转发他们收到的任何信息，并且一个会话饼干被放大到您的 MCP 主机不应该到达单独的后端源。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, problematic headers like <code>host</code> and <code>content-length</code> are excluded, along with the credential headers <code>authorization</code> and <code>cookie</code>. Credentials are withheld because most callers forward whatever they receive, and a session cookie scoped to your MCP host should not reach a separate backend origin.</p></details><p>读证书头，请按名：</p><details class="mcp-en"><summary>英文对照</summary><p>To read a credential header, ask for it by name:</p></details><p><code>python</code></p><pre><code>headers = get_http_headers(include={&quot;cookie&quot;})</code></pre><p><code>CurrentHeaders()</code> 已经包括了两个证书请求头，因为它向您的处理者披露了当前的请求，而不是转发。 使用 <code>get_http_headers(include_all=True)</code> 包含每个头。</p><details class="mcp-en"><summary>英文对照</summary><p><code>CurrentHeaders()</code> already includes both credential headers, since it exposes the current request to your handler rather than forwarding it. Use <code>get_http_headers(include_all=True)</code> to include every header.</p></details><h3 id="访问托肯" tabindex="-1">访问托肯 <a class="header-anchor" href="#访问托肯" aria-label="Permalink to &quot;访问托肯&quot;">​</a></h3><p><strong>引入版本</strong>　2.11.0</p><p>在您的服务器使用认证时访问认证用户的代号。</p><details class="mcp-en"><summary>英文对照</summary><p>Access the authenticated user&#39;s token when your server uses authentication.</p></details><p>依赖性注射：使用 <code>CurrentAccessToken()</code> (未经认证的剂量):</p><details class="mcp-en"><summary>英文对照</summary><p>Dependency injection: Use <code>CurrentAccessToken()</code> (raises if not authenticated):</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CurrentAccessToken
from fastmcp.server.auth import AccessToken

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def get_user_id(token: AccessToken = CurrentAccessToken()) -&gt; str:
    return token.claims.get(&quot;sub&quot;, &quot;unknown&quot;)</code></pre><p>函数：使用 <code>get_access_token()</code> (返回 <code>None</code> 如果未认证):</p><details class="mcp-en"><summary>英文对照</summary><p>Function: Use <code>get_access_token()</code> (returns <code>None</code> if not authenticated):</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.dependencies import get_access_token

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def get_user_info() -&gt; dict:
    token = get_access_token()
    if token is None:
        return {&quot;authenticated&quot;: False}
    return {&quot;authenticated&quot;: True, &quot;user&quot;: token.claims.get(&quot;sub&quot;)}</code></pre><p><code>AccessToken</code> 对象提供：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>AccessToken</code> object provides:</p></details><p>- <code>client_id</code> : OAuth 客户端标识符</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>client_id</code>: The OAuth client identifier</p></details><p>- <code>scopes</code> :准许范围清单</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>scopes</code>: List of granted permission scopes</p></details><p>- <code>expires_at</code> :托肯过期时间戳(如果有的话)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>expires_at</code>: Token expiration timestamp (if available)</p></details><p>- <code>claims</code> :所有象征性债权(JWT债权或提供商特定数据)的词典</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>claims</code>: Dictionary of all token claims (JWT claims or provider-specific data)</p></details><h3 id="token-索赔" tabindex="-1">Token 索赔 <a class="header-anchor" href="#token-索赔" aria-label="Permalink to &quot;Token 索赔&quot;">​</a></h3><p>当您只需要一个特定值从符号中获取时——就像用户ID或租户标识符—— <code>TokenClaim()</code> 直接提取它而不需要完整的符号对象。</p><details class="mcp-en"><summary>英文对照</summary><p>When you need just one specific value from the token—like a user ID or tenant identifier—<code>TokenClaim()</code> extracts it directly without needing the full token object.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.dependencies import TokenClaim

mcp = FastMCP(&quot;Demo&quot;)


@mcp.tool
async def add_expense(
    amount: float,
    user_id: str = TokenClaim(&quot;oid&quot;),  # Azure object ID
) -&gt; dict:
    return {&quot;status&quot;: &quot;created&quot;, &quot;user_id&quot;: user_id, &quot;amount&quot;: amount}</code></pre><p><code>TokenClaim()</code> 如果索赔不存在，则会提出一个 <code>RuntimeError</code> ，列出可用的索赔，以帮助调试。</p><details class="mcp-en"><summary>英文对照</summary><p><code>TokenClaim()</code> raises a <code>RuntimeError</code> if the claim doesn&#39;t exist, listing available claims to help with debugging.</p></details><p>常见的主张因身份提供者而异：</p><details class="mcp-en"><summary>英文对照</summary><p>Common claims vary by identity provider:</p></details><table><tbody><tr><th>供应商</th><th>用户名声明</th><th>电子邮件索赔</th><th>名称索赔</th></tr><tr><td>Azure/Entra</td><td><code>oid</code></td><td><code>email</code></td><td><code>name</code></td></tr><tr><td>GitHub</td><td><code>sub</code></td><td><code>email</code></td><td><code>name</code></td></tr><tr><td>谷歌( G)</td><td><code>sub</code></td><td><code>email</code></td><td><code>name</code></td></tr><tr><td>自动 0</td><td><code>sub</code></td><td><code>email</code></td><td><code>name</code></td></tr></tbody></table><h3 id="后台任务依赖性" tabindex="-1">后台任务依赖性 <a class="header-anchor" href="#后台任务依赖性" aria-label="Permalink to &quot;后台任务依赖性&quot;">​</a></h3><p><strong>引入版本</strong>　2.14.0</p><p>对于后台任务执行， FastMCP 提供了与 Docket 整合的依赖关系。 <code>CurrentDocket()</code> 和 <code>CurrentWorker()</code> 需要安装 <code>fastmcp[tasks]</code> ; <code>Progress()</code> 也使用内膜跟踪器在即时前台执行期间工作，当 Docket 工作进程环境活跃时，代表则要进行 Docket 进步。</p><details class="mcp-en"><summary>英文对照</summary><p>For background task execution, FastMCP provides dependencies that integrate with Docket. <code>CurrentDocket()</code> and <code>CurrentWorker()</code> require installing <code>fastmcp[tasks]</code>; <code>Progress()</code> also works during immediate foreground execution with an in-memory tracker, and delegates to Docket progress when a Docket worker context is active.</p></details><p><a href="https://github.com/chrisguidry/docket" target="_blank" rel="noreferrer">Docket</a></p><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import Progress
from fastmcp_tasks import TasksExtension
from fastmcp_tasks.dependencies import CurrentDocket, CurrentWorker

mcp = FastMCP(&quot;Task Demo&quot;)
mcp.add_extension(TasksExtension())


@mcp.tool(task=True)
async def long_running_task(
    data: str,
    docket=CurrentDocket(),
    worker=CurrentWorker(),
    progress=Progress(),
) -&gt; str:
    await progress.set_total(100)

    for i in range(100):
        # Process chunk...
        await progress.increment()
        await progress.set_message(f&quot;Processing chunk {i + 1}&quot;)

    return &quot;Complete&quot;</code></pre><p>- <code>CurrentDocket()</code> :查阅 Docket 例如，用于安排额外的背景工作</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>CurrentDocket()</code>: Access the Docket instance for scheduling additional background work</p></details><p>- <code>CurrentWorker()</code> :访问工作进程处理任务(名称、货币设置)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>CurrentWorker()</code>: Access the worker processing tasks (name, concurrency settings)</p></details><p>- <code>Progress()</code> : 原子更新跟踪任务进度</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>Progress()</code>: Track task progress with atomic updates</p></details><p><strong>说明</strong></p><p><code>CurrentDocket()</code> 和 <code>CurrentWorker()</code> 要求 <code>pip install &#39;fastmcp[tasks]&#39;</code> . 一旦服务器生命周期初始化 Docket ，它们就会解决，这发生在服务器已经注册 <code>TasksExtension</code> ，并且至少有一个任务启动组件——如此常规的前台工具，资源和提示也可以注入它们，而不仅仅是任务启动组件。 <code>Progress()</code> 不论何处都可以注入，尽管跨进程任务进度需要 Docket . 综合任务模式见 Docket 文件。</p><details class="mcp-en"><summary>英文对照</summary><p><code>CurrentDocket()</code> and <code>CurrentWorker()</code> require <code>pip install &#39;fastmcp[tasks]&#39;</code>. They resolve once the server lifespan has initialized Docket, which happens when the server has <code>TasksExtension</code> registered and at least one task-enabled component — so regular foreground tools, resources, and prompts can inject them too, not only task-enabled components. <code>Progress()</code> can be injected anywhere regardless, though cross-process task progress requires Docket. For comprehensive task patterns, see the Docket documentation.</p></details><p><a href="https://docket.lol/en/latest/task-patterns/" target="_blank" rel="noreferrer">Docket documentation</a></p><h2 id="自定义依赖" tabindex="-1">自定义依赖 <a class="header-anchor" href="#自定义依赖" aria-label="Permalink to &quot;自定义依赖&quot;">​</a></h2><p>除了内建依赖性，您还可以创建自己的配置，数据库连接，API客户端，或者您需要的任何其他值。</p><details class="mcp-en"><summary>英文对照</summary><p>Beyond the built-in dependencies, you can create your own to inject configuration, database connections, API clients, or any other values your functions need.</p></details><h3 id="使用视差" tabindex="-1">使用视差( ) <a class="header-anchor" href="#使用视差" aria-label="Permalink to &quot;使用视差( )&quot;">​</a></h3><p><code>Depends()</code> 函数包住任何可调用，并注入其返回值。 这与同步函数，自动同步函数，以及同步上下文管理器一起工作。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>Depends()</code> function wraps any callable and injects its return value. This works with synchronous functions, async functions, and async context managers.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import Depends

mcp = FastMCP(&quot;Custom Deps Demo&quot;)


def get_config() -&gt; dict:
    return {&quot;api_url&quot;: &quot;https://api.example.com&quot;, &quot;timeout&quot;: 30}


async def get_user_id() -&gt; int:
    # Could fetch from database, external service, etc.
    return 42


@mcp.tool
async def fetch_data(
    query: str,
    config: dict = Depends(get_config),
    user_id: int = Depends(get_user_id),
) -&gt; str:
    return f&quot;User {user_id} fetching &#39;{query}&#39; from {config[&#39;api_url&#39;]}&quot;</code></pre><h3 id="附加说明的依赖关系" tabindex="-1">附加说明的依赖关系 <a class="header-anchor" href="#附加说明的依赖关系" aria-label="Permalink to &quot;附加说明的依赖关系&quot;">​</a></h3><p><strong>引入版本</strong>　4.2.0</p><p>依赖性也可以在参数的注释中去掉它的默认。 参数保留其声明的类型，因此一个类型检查器将 <code>config</code> 视为 <code>dict</code> 而非 <code>Depends</code> 对象，直接的调用则忘记了它以 <code>TypeError</code> 失败，而不是用标记运行。 一个别名将类型和依赖性一起携带，因此每个需要配置的工具都读取同样的声明。</p><details class="mcp-en"><summary>英文对照</summary><p>A dependency can also go in the parameter&#39;s annotation instead of its default. The parameter keeps its declared type, so a type checker sees <code>config</code> as a <code>dict</code> rather than a <code>Depends</code> object, and a direct call that forgets it fails with a <code>TypeError</code> instead of running with the marker. An alias carries the type and the dependency together, so every tool that needs the config reads the same declaration.</p></details><p><code>python</code></p><pre><code>from typing import Annotated

from fastmcp import FastMCP
from fastmcp.dependencies import Depends

mcp = FastMCP(&quot;Annotated Deps Demo&quot;)


def get_config() -&gt; dict:
    return {&quot;api_url&quot;: &quot;https://api.example.com&quot;, &quot;timeout&quot;: 30}


Config = Annotated[dict, Depends(get_config)]


@mcp.tool
async def fetch_data(query: str, config: Config) -&gt; str:
    return f&quot;Fetching &#39;{query}&#39; from {config[&#39;api_url&#39;]}&quot;</code></pre><p>与默认一样，参数仍然不包含在工具的模式中。 每个参数使用一个表单：将附加注释的依赖性与 <code>Depends()</code> 默认加高 <code>TypeError</code> 合并。</p><details class="mcp-en"><summary>英文对照</summary><p>As with a default, the parameter stays out of the tool&#39;s schema. Use one form per parameter: combining an annotated dependency with a <code>Depends()</code> default raises <code>TypeError</code>.</p></details><h3 id="缓存" tabindex="-1">缓存 <a class="header-anchor" href="#缓存" aria-label="Permalink to &quot;缓存&quot;">​</a></h3><p>依附者按请求缓存。 如果多个参数使用相同的依赖，或者如果巢的依赖性共享一个共同的依赖，则一次解决，同一实例被重新使用。</p><details class="mcp-en"><summary>英文对照</summary><p>Dependencies are cached per-request. If multiple parameters use the same dependency, or if nested dependencies share a common dependency, it&#39;s resolved once and the same instance is reused.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import Depends

mcp = FastMCP(&quot;Caching Demo&quot;)


def get_db_connection():
    print(&quot;Connecting to database...&quot;)  # Only printed once per request
    return {&quot;connection&quot;: &quot;active&quot;}


def get_user_repo(db=Depends(get_db_connection)):
    return {&quot;db&quot;: db, &quot;type&quot;: &quot;user&quot;}


def get_order_repo(db=Depends(get_db_connection)):
    return {&quot;db&quot;: db, &quot;type&quot;: &quot;order&quot;}


@mcp.tool
async def process_order(
    order_id: str,
    users=Depends(get_user_repo),
    orders=Depends(get_order_repo),
) -&gt; str:
    # Both repos share the same db connection
    return f&quot;Processed order {order_id}&quot;</code></pre><h3 id="资源管理" tabindex="-1">资源管理 <a class="header-anchor" href="#资源管理" aria-label="Permalink to &quot;资源管理&quot;">​</a></h3><p>对于需要清理的依赖性——数据库连接，文件控件，HTTP客户端——使用Async上下文管理器。 清除代码在功能完成后运行，即使出错也会出现。</p><details class="mcp-en"><summary>英文对照</summary><p>For dependencies that need cleanup—database connections, file handles, HTTP clients—use an async context manager. The cleanup code runs after your function completes, even if an error occurs.</p></details><p><code>python</code></p><pre><code>from contextlib import asynccontextmanager

from fastmcp import FastMCP
from fastmcp.dependencies import Depends

mcp = FastMCP(&quot;Resource Demo&quot;)


@asynccontextmanager
async def get_database():
    db = await connect_to_database()
    try:
        yield db
    finally:
        await db.close()


@mcp.tool
async def query_users(sql: str, db=Depends(get_database)) -&gt; list:
    return await db.execute(sql)</code></pre><h3 id="巢系的依赖关系" tabindex="-1">巢系的依赖关系 <a class="header-anchor" href="#巢系的依赖关系" aria-label="Permalink to &quot;巢系的依赖关系&quot;">​</a></h3><p>依赖性可以依赖于其他依赖性。 FastMCP 以正确的顺序解决它们，并应用缓冲跨越依赖树。</p><details class="mcp-en"><summary>英文对照</summary><p>Dependencies can depend on other dependencies. FastMCP resolves them in the correct order and applies caching across the dependency tree.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import Depends

mcp = FastMCP(&quot;Nested Demo&quot;)


def get_base_url() -&gt; str:
    return &quot;https://api.example.com&quot;


def get_api_client(base_url: str = Depends(get_base_url)) -&gt; dict:
    return {&quot;base_url&quot;: base_url, &quot;version&quot;: &quot;v1&quot;}


@mcp.tool
async def call_api(endpoint: str, client: dict = Depends(get_api_client)) -&gt; str:
    return f&quot;Calling {client[&#39;base_url&#39;]}/{client[&#39;version&#39;]}/{endpoint}&quot;</code></pre><h3 id="调用参数" tabindex="-1">调用参数 <a class="header-anchor" href="#调用参数" aria-label="Permalink to &quot;调用参数&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p>依赖工厂可以读取它所服务的功能的论据。 声明引用与 <code>CallArgument()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>A dependency factory can read the arguments of the function it serves. Declare the reference with <code>CallArgument()</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CallArgument, Depends

mcp = FastMCP(&quot;Call Arguments Demo&quot;)


def get_account(user_id: str = CallArgument()) -&gt; dict:
    return {&quot;id&quot;: user_id, &quot;plan&quot;: &quot;pro&quot;}


@mcp.tool
async def show_account(user_id: str, account: dict = Depends(get_account)) -&gt; str:
    return f&quot;{account[&#39;id&#39;]} is on {account[&#39;plan&#39;]}&quot;</code></pre><p>当客户端打调用 <code>show_account</code> 时，工厂得到的值与工具收到的值相同 <code>user_id</code> . 赤色形式以它所声明的参数的名称为单位。 <code>CallArgument(&quot;user_id&quot;)</code> 明确命名参数。 参考文献还看到另一种依赖工具签字的价值。 <code>CallArgument(&quot;tenant&quot;, optional=True)</code> 当函数没有这样的参数时，输出 <code>None</code> . 构成循环提升的参考文献 <code>CycleError</code> ，可导入自 <code>fastmcp.dependencies</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When a client calls <code>show_account</code>, the factory receives the same <code>user_id</code> value the tool receives. The bare form takes the name of the parameter it is declared on. <code>CallArgument(&quot;user_id&quot;)</code> names the parameter explicitly. The reference also sees a value that another dependency on the tool&#39;s signature produced. <code>CallArgument(&quot;tenant&quot;, optional=True)</code> yields <code>None</code> when the function has no such parameter. References that form a cycle raise <code>CycleError</code>, importable from <code>fastmcp.dependencies</code>.</p></details><p>客户端仍然不能以此方式压倒依赖性：一个名称与依赖性参数相撞的参数在解析前被剥离，所以一个 <code>CallArgument</code> 对这个参数的引用解决了依赖性本身。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients still cannot override dependencies this way: an argument whose name collides with a dependency parameter is stripped before resolution, so a <code>CallArgument</code> reference to that parameter resolves the dependency itself.</p></details><p>依赖性也可以拥有它所读到的论据。 当工具不声明参数为 <code>CallArgument</code> 名称时， FastMCP 将其添加到工具的图案中，并将客户端的值只传递给依赖性，因此工具不需要未使用的参数：使用时，该参数需要使用该参数。</p><details class="mcp-en"><summary>英文对照</summary><p>A dependency can also own the argument it reads. When the tool doesn&#39;t declare the parameter a <code>CallArgument</code> names, FastMCP adds it to the tool&#39;s schema and passes the client&#39;s value only to the dependency, so the tool needs no unused parameter:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CallArgument, Depends

mcp = FastMCP(&quot;Workspaces&quot;)


async def current_workspace(workspace: str | None = CallArgument(default=None)) -&gt; str:
    return workspace or &quot;default&quot;


@mcp.tool
async def list_items(resolved: str = Depends(current_workspace)) -&gt; str:
    return f&quot;items in {resolved}&quot;</code></pre><p><code>list_items</code> 的图案有可选 <code>workspace</code> 论证。 无需 <code>default</code> 的引用，增加了一个必要的论据。 <code>CallArgument(optional=True)</code> 从未增加一个。</p><details class="mcp-en"><summary>英文对照</summary><p>The schema for <code>list_items</code> has an optional <code>workspace</code> argument. A reference without a <code>default</code> adds a required argument. <code>CallArgument(optional=True)</code> never adds one.</p></details><h3 id="约束" tabindex="-1">约束 <a class="header-anchor" href="#约束" aria-label="Permalink to &quot;约束&quot;">​</a></h3><p><strong>引入版本</strong>　4.0.0</p><p><code>Depends()</code> 接受关键词绑定，这样就可以不修改就电线连接工厂：</p><details class="mcp-en"><summary>英文对照</summary><p><code>Depends()</code> accepts keyword bindings, so you can wire up a factory without changing it:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.dependencies import CallArgument, Depends

mcp = FastMCP(&quot;Bindings Demo&quot;)


def get_account(user_id: str) -&gt; dict:
    return {&quot;id&quot;: user_id, &quot;plan&quot;: &quot;pro&quot;}


@mcp.tool
async def show_account(
    owner: str,
    account: dict = Depends(get_account, user_id=CallArgument(&quot;owner&quot;)),
) -&gt; str:
    return f&quot;{account[&#39;id&#39;]} is on {account[&#39;plan&#39;]}&quot;</code></pre><p>装订为 <code>Dependency</code> ，如 <code>CallArgument(...)</code> 或另一 <code>Depends(...)</code> ，首先解决，工厂得到其价值。 任何其他价值都照原样通过。 绑定取代工厂自身参数的默认，而后永远无法解决。 同一工厂的两个依赖关系只有在其约束匹配时才共享一个缓存结果。 关于调用辩论和约束，详见 Docket 依赖文件。</p><details class="mcp-en"><summary>英文对照</summary><p>A binding that is a <code>Dependency</code>, such as <code>CallArgument(...)</code> or another <code>Depends(...)</code>, resolves first and the factory receives its value. Any other value passes through as it is. A binding replaces the default of the factory&#39;s own parameter, which is then never resolved. Two dependencies on the same factory share one cached result only when their bindings match. See the Docket dependency documentation for more detail on call arguments and bindings.</p></details><p><a href="https://docket.lol/en/latest/dependency-injection/" target="_blank" rel="noreferrer">Docket dependency documentation</a></p><p>高级依赖模式——如 <code>TaskArgument()</code> 用于访问任务参数，或自定义 <code>Dependency</code> 子类——见 Docket 依赖文件。</p><details class="mcp-en"><summary>英文对照</summary><p>For advanced dependency patterns—like <code>TaskArgument()</code> for accessing task parameters, or custom <code>Dependency</code> subclasses—see the Docket dependency documentation.</p></details><p><a href="https://docket.lol/en/latest/dependency-injection/" target="_blank" rel="noreferrer">Docket dependency documentation</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,199)])])}const h=t(r,[["render",s]]);export{l as __pageData,h as default};
