---
title: "MCP 上下文"
editLink: false
prev: false
next: false
outline: 2
---

# MCP 上下文

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/context.mdx) · [中文站对照](https://fastmcp.cn/servers/context)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>访问 MCP 功能，如日志、进度以及您内部的资源 MCP 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access MCP capabilities like logging, progress, and resources within your MCP objects.</p></details>

<p v-pre>在定义 FastMCP 工具，资源，资源模板，或提示时，您的功能可能需要与基础的 MCP 会话互动或访问高级服务器能力。 FastMCP 为此提供了 <code>Context</code> 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When defining FastMCP tools, resources, resource templates, or prompts, your functions might need to interact with the underlying MCP session or access advanced server capabilities. FastMCP provides the <code>Context</code> object for this purpose.</p></details>

[定义工具](/mcp/fastmcp/servers/tools) · [资源与资源模板](/mcp/fastmcp/servers/resources) · [提示模板](/mcp/fastmcp/servers/prompts)

**说明**

<p v-pre>您可通过 FastMCP 的依赖性注射系统访问环境。 关于其他可注入值，如HTTP请求，访问符，以及自定义的依赖性，参见依赖性注射。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You access Context through FastMCP's dependency injection system. For other injectable values like HTTP requests, access tokens, and custom dependencies, see Dependency Injection.</p></details>

[依赖注入](/mcp/fastmcp/servers/dependency-injection)

## 何为背景?

<p v-pre><code>Context</code> 对象提供了一个干净的接口，用于访问您函数中的 MCP 特性，包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>Context</code> object provides a clean interface to access MCP features within your functions, including:</p></details>

<p v-pre>- 日志：将调试、信息、警告和错误消息发回客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Logging: Send debug, info, warning, and error messages back to the client</p></details>

<p v-pre>- 进度报告：向客户提供长期业务的最新进展情况</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Progress Reporting: Update the client on the progress of long-running operations</p></details>

<p v-pre>- 资源访问：从服务器注册的资源中列出并读取数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource Access: List and read data from resources registered with the server</p></details>

<p v-pre>- 快速访问：列出并检索在服务器上注册的提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompt Access: List and retrieve prompts registered with the server</p></details>

<p v-pre>- 用户 Elilication:在工具执行期间请求用户提供结构化输入</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User Elicitation: Request structured input from users during tool execution</p></details>

<p v-pre>- 请求国：请求中中间软件和处理器之间的传递值和不可序列资源(关于请求中持续存在的状态，见Session State)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Request State: Pass values and non-serializable resources between middleware and handlers within a request (for state that persists across requests, see Session State)</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>-会话可见度：控制当前会话可见的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Session Visibility: Control which components are visible to the current session</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>- 请求信息：获取当前请求的元数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Request Information: Access metadata about the current request</p></details>

<p v-pre>- 服务器访问：需要时，访问基础 FastMCP 服务器实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Server Access: When needed, access the underlying FastMCP server instance</p></details>

## 访问背景

<p v-pre>2.14</p>

<p v-pre>首选访问上下文的方式是使用 <code>CurrentContext()</code> 依赖：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The preferred way to access context is using the <code>CurrentContext()</code> dependency:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentContext&#10;from fastmcp.server.context import Context&#10;&#10;mcp = FastMCP(name="Context Demo")&#10;&#10;@mcp.tool&#10;async def process_file(file_uri: str, ctx: Context = CurrentContext()) -&gt; str:&#10;    """Processes a file, using context for logging and resource access."""&#10;    await ctx.info(f"Processing {file_uri}")&#10;    return "Processed file"</code></pre>

<p v-pre>这项工作与工具、资源和激励有关：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This works with tools, resources, and prompts:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.dependencies import CurrentContext&#10;from fastmcp.server.context import Context&#10;&#10;mcp = FastMCP(name="Context Demo")&#10;&#10;@mcp.resource("resource://user-data")&#10;async def get_user_data(ctx: Context = CurrentContext()) -&gt; dict:&#10;    await ctx.debug("Fetching user data")&#10;    return {"user_id": "example"}&#10;&#10;@mcp.prompt&#10;async def data_analysis_request(dataset: str, ctx: Context = CurrentContext()) -&gt; str:&#10;    return f"Please analyze the following dataset: {dataset}"</code></pre>

<p v-pre>关键点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Key Points:</p></details>

<p v-pre>- 依赖性参数自动排除在 MCP 计划之外——客户从未见过它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dependency parameters are automatically excluded from the MCP schema—clients never see them.</p></details>

<p v-pre>- 上下文方法是协同的，所以你的功能通常也需要协同的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Context methods are async, so your function usually needs to be async as well.</p></details>

<p v-pre>-每一份 MCP 请求都收到一个新的上下文对象。 与 <code>ctx.set_state()</code> 设定的国家范围与该请求有关，其后的请求中则不提供。 持续处理所有请求，请使用Session State。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Each MCP request receives a new context object. State set with <code>ctx.set_state()</code> is scoped to that request and is not available in subsequent ones. To persist state across requests, use Session State.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>- 只有在请求期间才提供上下文;大多数上下文方法在请求之外引起错误。 <code>ctx.list_resources()</code> 和 <code>ctx.list_prompts()</code> 是例外：它们也从一个赤裸的 <code>Context(fastmcp=server)</code> 或直接的 <code>server.call_tool()</code> 调用中工作，它们列出了每个可见的，没有会话的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Context is only available during a request; most context methods raise errors outside a request. <code>ctx.list_resources()</code> and <code>ctx.list_prompts()</code> are the exceptions: they also work from a bare <code>Context(fastmcp=server)</code> or a direct <code>server.call_tool()</code> call, where they list every component visible without a session.</p></details>

### 遗留的字型提示注射

<p v-pre>对于向后兼容性，您仍然可以通过简单地添加一个带有 <code>Context</code> 类型提示的参数来访问上下文。 FastMCP 将自动注入上下文实例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For backwards compatibility, you can still access context by simply adding a parameter with the <code>Context</code> type hint. FastMCP will automatically inject the context instance:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP(name="Context Demo")&#10;&#10;@mcp.tool&#10;async def process_file(file_uri: str, ctx: Context) -&gt; str:&#10;    """Processes a file, using context for logging and resource access."""&#10;    # Context is injected automatically based on the type hint&#10;    return "Processed file"</code></pre>

<p v-pre>这种方法仍然有助于工具、资源和提示。 参数名称并不重要——只有 <code>Context</code> 类型提示很重要。 类型提示也可以是结合( <code>Context | None</code> )或使用 <code>Annotated[]</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach still works for tools, resources, and prompts. The parameter name doesn't matter—only the <code>Context</code> type hint is important. The type hint can also be a union (<code>Context | None</code>) or use <code>Annotated[]</code>.</p></details>

### Via `get_context()` 函数

**引入版本**　2.2.11

<p v-pre>对于您函数内嵌入深度的代码调用，用于通过上下文的参数不方便，使用 <code>get_context()</code> 从请求执行流程的任意位置检索活动上下文：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For code nested deeper within your function calls where passing context through parameters is inconvenient, use <code>get_context()</code> to retrieve the active context from anywhere within a request's execution flow:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.dependencies import get_context&#10;&#10;mcp = FastMCP(name="Dependency Demo")&#10;&#10;# Utility function that needs context but doesn't receive it as a parameter&#10;async def process_data(data: list[float]) -&gt; dict:&#10;    # Get the active context - only works when called within a request&#10;    ctx = get_context()&#10;    await ctx.info(f"Processing {len(data)} data points")&#10;    return {"count": len(data), "total": sum(data)}&#10;&#10;@mcp.tool&#10;async def analyze_dataset(data: list[float]) -&gt; dict:&#10;    # Call utility function that uses context internally&#10;    return await process_data(data)</code></pre>

<p v-pre>重要注释：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Important Notes:</p></details>

<p v-pre>- <code>get_context()</code> 函数只应在服务器请求的上下文中使用。 要求之外再叫它，会引发一个 <code>RuntimeError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The <code>get_context()</code> function should only be used within the context of a server request. Calling it outside of a request will raise a <code>RuntimeError</code>.</p></details>

<p v-pre>- <code>get_context()</code> 功能是仅服务器，不应用于客户端代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The <code>get_context()</code> function is server-only and should not be used in client code.</p></details>

## 上下文能力

<p v-pre>FastMCP 通过上下文对象提供几种高级能力。 每个能力都有专门文件，载有全面的例子和最佳做法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides several advanced capabilities through the context object. Each capability has dedicated documentation with comprehensive examples and best practices:</p></details>

### 日志

<p v-pre>将调试，信息，警告，错误消息发回客户端 MCP ，以显式为函数执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send debug, info, warning, and error messages back to the MCP client for visibility into function execution.</p></details>

`python`

<pre v-pre><code>await ctx.debug("Starting analysis")&#10;await ctx.info(f"Processing {len(data)} items") &#10;await ctx.warning("Deprecated parameter used")&#10;await ctx.error("Processing failed")</code></pre>

<p v-pre>完整的文档和示例请参见服务器日志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Server Logging for complete documentation and examples.</p></details>

[向客户端发送日志](/mcp/fastmcp/servers/logging)

### 客户端 Eliaction 语句

**引入版本**　2.10.0

<p v-pre>在工具执行期间，要求客户提供结构化输入，允许互动工作流程和渐进披露。 以利引论在6/18/2025 MCP spec.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Request structured input from clients during tool execution, enabling interactive workflows and progressive disclosure. Elicitation was introduced in the 6/18/2025 MCP spec.</p></details>

`python`

<pre v-pre><code>result = await ctx.elicit("Enter your name:", response_type=str)&#10;if result.action == "accept":&#10;    name = result.data</code></pre>

<p v-pre>详细示例和辅助响应类型见用户 Eligaration.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See User Elicitation for detailed examples and supported response types.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

### 采样和采样根

<p v-pre>两种能力都没有 <code>Context</code> 方法。 两者都曾将*push* a request 输入到一个直播客户端连接中，现代 MCP 协议没有频道可携带，因此现在一个工具通过返回请求和在下一轮阅读答案来要求它们——同样的守护模式引出现代连接的用途。 这个路线是根的自然路线;对于生成，从您的服务器直接调用 LLM。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Neither capability has a <code>Context</code> method. Both used to *push* a request into a live client connection, which the modern MCP protocol has no channel to carry, so a tool now asks for them by returning the request and reading the answer on the next round — the same guard pattern elicitation uses on modern connections. That route is the natural one for roots; for generation, call an LLM directly from your server.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation) · [采样](/mcp/fastmcp/servers/sampling)

### 进度报告

<p v-pre>向客户提供长期运行的最新进展，使进度指标和用户经验得到改善。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update clients on the progress of long-running operations, enabling progress indicators and better user experience.</p></details>

`python`

<pre v-pre><code>await ctx.report_progress(progress=50, total=100)  # 50% complete</code></pre>

<p v-pre>详细模式和实例见进度报告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Progress Reporting for detailed patterns and examples.</p></details>

[报告进度](/mcp/fastmcp/servers/progress)

### 资源访问

<p v-pre>列出并读取来自您 FastMCP 服务器注册的资源的数据，允许访问文件，配置，或动态内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List and read data from resources registered with your FastMCP server, allowing access to files, configuration, or dynamic content.</p></details>

`python`

<pre v-pre><code># List available resources&#10;resources = await ctx.list_resources()&#10;&#10;# Read a specific resource&#10;resource_result = await ctx.read_resource("resource://config")&#10;content = resource_result.contents[0].content</code></pre>

<p v-pre>方法签名：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Method signatures:</p></details>

<p v-pre>- <code>ctx.list_resources() -&gt; list[mcp.types.Resource]</code> :2.13.0所有可用资源的回返清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.list_resources() -&gt; list[mcp.types.Resource]</code>: 2.13.0 Returns list of all available resources</p></details>

<p v-pre>- <code>ctx.read_resource(uri: str | AnyUrl) -&gt; ResourceResult</code> :返回一个 <code>ResourceResult</code> ，其 <code>.contents</code> 列表包含资源内容部分</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.read_resource(uri: str | AnyUrl) -&gt; ResourceResult</code>: Returns a <code>ResourceResult</code> whose <code>.contents</code> list contains the resource content parts</p></details>

### 快速访问

**引入版本**　2.13.0

<p v-pre>列出并检索在您的 FastMCP 服务器上注册的提示，允许工具和中间软件在程序上发现并使用可用的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List and retrieve prompts registered with your FastMCP server, allowing tools and middleware to discover and use available prompts programmatically.</p></details>

`python`

<pre v-pre><code># List available prompts&#10;prompts = await ctx.list_prompts()&#10;&#10;# Get a specific prompt with arguments&#10;result = await ctx.get_prompt("analyze_data", {"dataset": "users"})&#10;messages = result.messages</code></pre>

<p v-pre>方法签名：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Method signatures:</p></details>

<p v-pre>- <code>ctx.list_prompts() -&gt; list[mcp.types.Prompt]</code> :所有可用提示的返回列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.list_prompts() -&gt; list[mcp.types.Prompt]</code>: Returns list of all available prompts</p></details>

<p v-pre>- <code>ctx.get_prompt(name: str, arguments: dict[str, Any] | None = None) -&gt; GetPromptResult</code> :获得带有可选参数的特定提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.get_prompt(name: str, arguments: dict[str, Any] | None = None) -&gt; GetPromptResult</code>: Get a specific prompt with optional arguments</p></details>

### 请求国

**引入版本**　3.0.0

<p v-pre>请求状态包含着*在单个请求内*，跨中件 → 处理器管道。 请求会贯穿任何您添加的中间软件，然后处理器——不共享堆栈框架的单独函数，因此一个简单的本地变量无法在它们之间传递任何信息。 <code>ctx.set_state</code> / <code>ctx.get_state</code> 是该频道。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Request state carries values *within a single request*, across the middleware → handler pipeline. A request runs through any middleware you've added and then the handler — separate functions that don't share a stack frame, so a plain local variable can't pass anything between them. <code>ctx.set_state</code> / <code>ctx.get_state</code> is that channel.</p></details>

<p v-pre>通常的情况是，一个中间软件，它能一次性解决某个问题，每个工具都读它，而不是每个工具重译它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The common case is a middleware that resolves something once and every tool reads it, rather than each tool recomputing it:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;mcp = FastMCP("app")&#10;&#10;&#10;class Enrich(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        await context.fastmcp_context.set_state("caller", "alice", serializable=False)&#10;        return await call_next(context)&#10;&#10;&#10;mcp.add_middleware(Enrich())&#10;&#10;&#10;@mcp.tool&#10;async def whoami(ctx: Context) -&gt; str:&#10;    return await ctx.get_state("caller") or "unknown"</code></pre>

<p v-pre><code>serializable=False</code> 此示例中的值被范围化为一个请求，并在返回时被丢弃。 它由挂载的子继承，因此母中软件集的值可以在同一请求中被挂载的服务器的工具所可见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>serializable=False</code> value in this example is scoped to one request and discarded when it returns. It is inherited by mounted children, so the value the parent middleware sets is visible to a mounted server's tools within the same request.</p></details>

<p v-pre>默认 <code>serializable=True</code> ，值会活在当前服务器的状态商店中。 每个挂载服务器都有自己的存储，所以这些值不会默认跨越挂载边界。 要共享序列状态，将相同的 <code>session_state_store</code> 传递给两个服务器，如升级指南所示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With the default <code>serializable=True</code>, values live in the current server's state store. Each mounted server has its own store, so those values do not cross mount boundaries by default. To share serializable state, pass the same <code>session_state_store</code> to both servers, as shown in the upgrade guide.</p></details>

[从 FastMCP 2 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-2)

<p v-pre>方法签名：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Method signatures:</p></details>

<p v-pre>- <code>await ctx.set_state(key, value, *, serializable=True)</code> — 存储一个值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>await ctx.set_state(key, value, *, serializable=True)</code> — store a value</p></details>

<p v-pre>- <code>await ctx.get_state(key)</code> —如果未设定，获取一个值( 返回 <code>None</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>await ctx.get_state(key)</code> — retrieve a value (returns <code>None</code> if not set)</p></details>

<p v-pre>- <code>await ctx.delete_state(key)</code> —删除一个值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>await ctx.delete_state(key)</code> — remove a value</p></details>

#### 不可连锁资源

<p v-pre>请求状态最有用的是对象*不能* 坚持——一个数据库连接或一个HTTP客户端，一个中间软件或生命周期打开，一个处理器使用。 传 <code>serializable=False</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most useful thing request state holds is objects you *can't* persist — a database connection or an HTTP client that a middleware or the lifespan opens and a handler uses. Pass <code>serializable=False</code>:</p></details>

[生命周期](/mcp/fastmcp/servers/lifespan)

`python`

<pre v-pre><code>import httpx&#10;from fastmcp import FastMCP, Context&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;mcp = FastMCP("app")&#10;&#10;&#10;class HTTPClientMiddleware(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        async with httpx.AsyncClient(base_url="https://api.example.com") as client:&#10;            await context.fastmcp_context.set_state("client", client, serializable=False)&#10;            return await call_next(context)&#10;&#10;&#10;mcp.add_middleware(HTTPClientMiddleware())&#10;&#10;&#10;@mcp.tool&#10;async def fetch_data(ctx: Context) -&gt; str:&#10;    client = await ctx.get_state("client")&#10;    response = await client.get("/data")&#10;    return response.text</code></pre>

<p v-pre>A <code>serializable=False</code> 值仅对当前调用请求上下文存在。 它本来就是请求范围——一个活的连接不能被序列化和存储——这正是它属于这里而不是一个持久商店的原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>serializable=False</code> value lives on the request context for the current call only. It is inherently request-scoped — a live connection can't be serialized and stored — which is exactly why it belongs here rather than in a persistent store.</p></details>

#### 坚持要求

<p v-pre>请求状态无法从一个调用到下一个调用存活。 当您需要一个手推车、一个对话，或者任何超过一个请求的状态，使用Session State——它存储服务器侧，由认证用户键入，并在每个协议时代工作。 (关于基于Session的，握手时代的连接，可序列请求状态在整个会话中也持续存在， 但会议国是经过周密的、跨时代的方法。 )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Request state does not survive from one call to the next. When you need a cart, a conversation, or any state that outlives a single request, use Session State — it stores server-side, keyed by the authenticated user, and works on every protocol era. (On session-based, handshake-era connections, serializable request state also persists across the session, but Session State is the deliberate, cross-era way to do it.)</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

### 会话可见度

**引入版本**　3.0.0

<p v-pre>工具可以使用 <code>ctx.enable_components()</code> , <code>ctx.disable_components()</code> ，和 <code>ctx.reset_visibility()</code> 来自定义哪些组件可以被当前会话所可见。 他们接受与服务器级方法相同的过滤器，因此 <code>names=&#123;"search"&#125;</code> 按名称针对一个组件， <code>tags</code> 针对一个组。 这些方法应用的能见度规则仅影响调用会话，其他会话保持不变。 完整的文档、过滤标准以及命名空间激活等模式，见每次会议可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools can customize which components are visible to their current session using <code>ctx.enable_components()</code>, <code>ctx.disable_components()</code>, and <code>ctx.reset_visibility()</code>. They accept the same filters as the server-level methods, so <code>names=&#123;"search"&#125;</code> targets a component by name and <code>tags</code> targets a group. These methods apply visibility rules that affect only the calling session, leaving other sessions unchanged. See Per-Session Visibility for complete documentation, filter criteria, and patterns like namespace activation.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

### 更改通知

**引入版本**　3.0.0

<p v-pre>会话能见度变化，使用 <code>ctx.enable_components()</code> , <code>ctx.disable_components()</code> , <code>ctx.reset_visibility()</code> 自动通知调用会话。 服务器级别和提供者级别更改(添加、删除、启用或失效组件)不会发送通知。 通知调用会议，请亲自发送通知：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session visibility changes made with <code>ctx.enable_components()</code>, <code>ctx.disable_components()</code>, and <code>ctx.reset_visibility()</code> notify the calling session automatically. Server-level and provider-level changes (adding, removing, enabling, or disabling components) send no notifications. To tell the calling session about such a change, send the notifications yourself:</p></details>

`python`

<pre v-pre><code>from mcp.types import (&#10;    PromptListChangedNotification,&#10;    ResourceListChangedNotification,&#10;    ToolListChangedNotification,&#10;)&#10;&#10;@mcp.tool&#10;async def custom_tool_management(ctx: Context) -&gt; str:&#10;    """Example of manual notification after custom tool changes."""&#10;    await ctx.send_notification(ToolListChangedNotification())&#10;    await ctx.send_notification(ResourceListChangedNotification())&#10;    await ctx.send_notification(PromptListChangedNotification())&#10;    return "Notifications sent"</code></pre>

<p v-pre>这些通知只送达提出请求的届会。 见客户通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These notifications reach only the session that made the request. See Client Notifications.</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>在 <code>2026-07-28</code> 协议上，列表更改通知在听流上行走代替。 使用 <code>ctx.fastmcp.notify_tools_changed()</code> 及其兄弟姐妹联系这些客户。 见工具通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the <code>2026-07-28</code> protocol, list change notifications travel on listen streams instead. Use <code>ctx.fastmcp.notify_tools_changed()</code> and its siblings to reach those clients. See Tool Notifications.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

### FastMCP 服务器

<p v-pre>要访问基础 FastMCP 服务器实例，您可以使用 <code>ctx.fastmcp</code> 属性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To access the underlying FastMCP server instance, you can use the <code>ctx.fastmcp</code> property:</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def my_tool(ctx: Context) -&gt; None:&#10;    # Access the FastMCP server instance&#10;    server_name = ctx.fastmcp.name&#10;    ...</code></pre>

### 传输方式

**引入版本**　3.0.0

<p v-pre><code>ctx.transport</code> 属性表示正在使用哪种传输来运行服务器。 当您的工具需要根据服务器运行于 STIO, SSE 或 Streamable HTTP 时，需要行为不同时，这样做是有用的。 例如，您可能想要返回超过 STIO 的更短的响应，或者根据传输特性调整超时行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>ctx.transport</code> property indicates which transport is being used to run the server. This is useful when your tool needs to behave differently depending on whether the server is running over STDIO, SSE, or Streamable HTTP. For example, you might want to return shorter responses over STDIO or adjust timeout behavior based on transport characteristics.</p></details>

<p v-pre>传输类型在服务器启动时设定一次，并且为服务器的生命周期保持不变。 它在服务器上下文外调时返回 <code>None</code> (例如，在单位测试中或在 MCP 请求外运行代码时).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The transport type is set once when the server starts and remains constant for the server's lifetime. It returns <code>None</code> when called outside of a server context (for example, in unit tests or when running code outside of an MCP request).</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP("example")&#10;&#10;@mcp.tool&#10;def connection_info(ctx: Context) -&gt; str:&#10;    if ctx.transport == "stdio":&#10;        return "Connected via STDIO"&#10;    elif ctx.transport == "sse":&#10;        return "Connected via SSE"&#10;    elif ctx.transport == "streamable-http":&#10;        return "Connected via Streamable HTTP"&#10;    else:&#10;        return "Transport unknown"</code></pre>

<p v-pre>属性签名： <code>ctx.transport -&gt; Literal["stdio", "sse", "streamable-http"] | None</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Property signature: <code>ctx.transport -&gt; Literal["stdio", "sse", "streamable-http"] | None</code></p></details>

### MCP 请求

<p v-pre>访问当前请求和客户端的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access metadata about the current request and client.</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def request_info(ctx: Context) -&gt; dict:&#10;    """Return information about the current request."""&#10;    return {&#10;        "request_id": ctx.request_id,&#10;        "client_id": ctx.client_id or "Unknown client"&#10;    }</code></pre>

<p v-pre>可用属性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Available Properties:</p></details>

<p v-pre>- <code>ctx.request_id -&gt; str</code> :为当前 MCP 请求获取唯一ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.request_id -&gt; str</code>: Get the unique ID for the current MCP request</p></details>

<p v-pre>- <code>ctx.client_id -&gt; str | None</code> :如果客户端发送一个，从请求的元数据中获取 <code>client_id</code> 值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.client_id -&gt; str | None</code>: Get the <code>client_id</code> value from the request's metadata, if the client sent one</p></details>

<p v-pre>- <code>ctx.session_id -&gt; str</code> :获取当前 MCP 连接的标识符。 用于握手时代连接的会话稳定，但对于每个请求 2026-07-28 连接都有新内容，所以不要用它来在通话之间共享数据;代之以使用会话状态。 如果 MCP 会话尚未建立，则加薪 <code>RuntimeError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx.session_id -&gt; str</code>: Get the identifier of the current MCP connection. It's stable for the session on handshake-era connections but new on every request on 2026-07-28 connections, so don't use it to share data between calls; use Session State instead. Raises <code>RuntimeError</code> if the MCP session is not yet established.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

#### 请求提供环境

**引入版本**　2.13.1

<p v-pre><code>ctx.request_context</code> 属性提供对基础 MCP 请求上下文的访问，但在 MCP 会话尚未建立时返回 <code>None</code> . 通常发生这种情况：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>ctx.request_context</code> property provides access to the underlying MCP request context, but returns <code>None</code> when the MCP session has not been established yet. This typically occurs:</p></details>

<p v-pre>-在 MCP 手握完成前，在 <code>on_request</code> 钩中执行中间软件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- During middleware execution in the <code>on_request</code> hook before the MCP handshake completes</p></details>

<p v-pre>-在客户连接初始阶段</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- During the initialization phase of client connections</p></details>

<p v-pre>MCP 请求上下文与HTTP请求不同。 对于HTTP传输，即使 MCP 会话尚未建立，HTTP请求的数据也可能可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP request context is distinct from the HTTP request. For HTTP transports, HTTP request data may be available even when the MCP session is not yet established.</p></details>

<p v-pre>在可能无法获取请求时安全访问：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To safely access the request context in situations where it may not be available:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;from fastmcp.server.dependencies import get_http_request&#10;&#10;mcp = FastMCP(name="Session Aware Demo")&#10;&#10;@mcp.tool&#10;async def session_info(ctx: Context) -&gt; dict:&#10;    """Return session information when available."""&#10;&#10;    # Check if MCP session is available&#10;    if ctx.request_context:&#10;        # MCP session available - can access MCP-specific attributes&#10;        return {&#10;            "session_id": ctx.session_id,&#10;            "request_id": ctx.request_id,&#10;            "has_meta": ctx.request_context.meta is not None&#10;        }&#10;    else:&#10;        # MCP session not available - use HTTP helpers for request data (if using HTTP transport)&#10;        request = get_http_request()&#10;        return {&#10;            "message": "MCP session not available",&#10;            "user_agent": request.headers.get("user-agent", "Unknown")&#10;        }</code></pre>

<p v-pre>对于HTTP请求不管 MCP 会话可用性如何都有效的访问(当使用HTTP传输时)，使用HTTP请求帮助器像 <code>get_http_request()</code> 和 <code>get_http_headers()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For HTTP request access that works regardless of MCP session availability (when using HTTP transports), use the HTTP request helpers like <code>get_http_request()</code> and <code>get_http_headers()</code>.</p></details>

[依赖注入](/mcp/fastmcp/servers/dependency-injection)

#### 客户端元数据

**引入版本**　2.13.1

<p v-pre>客户端可以使用 <code>meta</code> 参数随请求发送上下文信息。 此元数据通过 <code>ctx.request_context.meta</code> 可以访问，并可供所有 MCP 操作(工具，资源，提示)使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients can send contextual information with their requests using the <code>meta</code> parameter. This metadata is accessible through <code>ctx.request_context.meta</code> and is available for all MCP operations (tools, resources, prompts).</p></details>

<p v-pre><code>meta</code> 字段是当请求中没有元数据时的 <code>None</code> 字段。 否则它就是平原 <code>dict</code> ，所以读值为 <code>meta.get("user_id")</code> ;属性访问如 <code>meta.user_id</code> 加高 <code>AttributeError</code> . 除了客户端自己的密钥之外，词典还可以包括协议级密钥，如 <code>progressToken</code> ，在 2026-07-28 连接上， <code>io.modelcontextprotocol/</code> -前缀密钥如 <code>io.modelcontextprotocol/clientInfo</code> . 客户端元数据的结构由提出请求的客户端决定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>meta</code> field is <code>None</code> when the request carries no metadata. Otherwise it is a plain <code>dict</code>, so read values with <code>meta.get("user_id")</code>; attribute access such as <code>meta.user_id</code> raises <code>AttributeError</code>. Alongside the client's own keys, the dictionary can include protocol-level keys such as <code>progressToken</code> and, on 2026-07-28 connections, <code>io.modelcontextprotocol/</code>-prefixed keys like <code>io.modelcontextprotocol/clientInfo</code>. The structure of the client's metadata is determined by the client making the request.</p></details>

`python`

<pre v-pre><code>import logging&#10;&#10;from fastmcp import FastMCP, Context&#10;&#10;logger = logging.getLogger(__name__)&#10;mcp = FastMCP(name="Email Server")&#10;&#10;@mcp.tool&#10;def send_email(to: str, subject: str, body: str, ctx: Context) -&gt; str:&#10;    """Send an email, logging metadata about the request."""&#10;&#10;    # Access client-provided metadata&#10;    meta = ctx.request_context.meta&#10;&#10;    if meta:&#10;        # Meta is a plain dict&#10;        user_id = meta.get("user_id")&#10;        trace_id = meta.get("trace_id")&#10;&#10;        # Use metadata for logging, observability, etc.&#10;        if trace_id:&#10;            logger.info("Sending email for user %s (trace %s)", user_id, trace_id)&#10;&#10;    # Send the email...&#10;    return f"Email sent to {to}"</code></pre>

**警告**

<p v-pre>MCP 请求是低级 MCP SDK的一部分，并打算用于高级使用案例。 大多数用户不需要直接使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP request is part of the low-level MCP SDK and intended for advanced use cases. Most users will not need to use it directly.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
