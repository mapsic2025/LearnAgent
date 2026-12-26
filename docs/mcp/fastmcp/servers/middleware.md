---
title: "中间件"
editLink: false
prev: false
next: false
outline: 2
---

# 中间件

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/middleware.mdx) · [中文站对照](https://fastmcp.cn/servers/middleware)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在您的 MCP 服务器中添加交叉功能，并带有截取和修改请求和响应的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add cross-cutting functionality to your MCP server with middleware that intercepts and modifies requests and responses.</p></details>

**引入版本**　2.9.0

<p v-pre>Middleware添加了适用于多个操作的行为——认证，记录，限制速率，或请求转换——而不修改单个工具或资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware adds behavior that applies across multiple operations—authentication, logging, rate limiting, or request transformation—without modifying individual tools or resources.</p></details>

**提示**

<p v-pre>MCP 中间软件是一个 FastMCP - 特定的概念，不属于官方 MCP 协议规范的一部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP middleware is a FastMCP-specific concept and is not part of the official MCP protocol specification.</p></details>

## 概览

<p v-pre>MCP 中间软件在您的服务器操作周围形成一条管道。 当一个请求到达时，它会按顺序通过每个中间软件——在传递之前，每个中间软件都可以检查、修改或拒绝请求。 操作完成后，反应会以反向顺序通过同一个中间软件回流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP middleware forms a pipeline around your server's operations. When a request arrives, it flows through each middleware in order—each can inspect, modify, or reject the request before passing it along. After the operation completes, the response flows back through the same middleware in reverse order.</p></details>

<pre v-pre><code>Request → Middleware A → Middleware B → Handler → Middleware B → Middleware A → Response</code></pre>

<p v-pre>这种双向流意味着中间软件可以：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This bidirectional flow means middleware can:</p></details>

<p v-pre>- 预处理：验证认证、登录收到的请求、检查费率限制</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Pre-process: Validate authentication, log incoming requests, check rate limits</p></details>

<p v-pre>- 后流程：变换回复、记录计时标准、始终处理错误</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Post-process: Transform responses, record timing metrics, handle errors consistently</p></details>

<p v-pre>关键决定点是 <code>call_next(context)</code> . 称它继续连锁，而不是完全停止处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key decision point is <code>call_next(context)</code>. Calling it continues the chain; not calling it stops processing entirely.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class LoggingMiddleware(Middleware):&#10;    async def on_message(self, context: MiddlewareContext, call_next):&#10;        print(f"→ {context.method}")&#10;        result = await call_next(context)&#10;        print(f"← {context.method}")&#10;        return result&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(LoggingMiddleware())</code></pre>

### 执行令

<p v-pre>Middleware执行的顺序是添加到服务器的顺序。 第一个中间软件在进场途中先运行，最后在出场途中运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware executes in the order added to the server. The first middleware runs first on the way in and last on the way out:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.error_handling import ErrorHandlingMiddleware&#10;from fastmcp.server.middleware.rate_limiting import RateLimitingMiddleware&#10;from fastmcp.server.middleware.logging import LoggingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(ErrorHandlingMiddleware())   # 1st in, last out&#10;mcp.add_middleware(RateLimitingMiddleware())    # 2nd in, 2nd out&#10;mcp.add_middleware(LoggingMiddleware())         # 3rd in, first out</code></pre>

<p v-pre>订单很重要 位置错误处理时间提前，从而捕获所有中件的例外。 晚点登录，以便记录其他中间软件处理请求后的实际执行情况。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This ordering matters. Place error handling early so it catches exceptions from all subsequent middleware. Place logging late so it records the actual execution after other middleware has processed the request.</p></details>

### 服务器组成

<p v-pre>在使用挂载服务器时，中间软件行为遵循明确的层次：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using mounted servers, middleware behavior follows a clear hierarchy:</p></details>

[组合服务器](/mcp/fastmcp/servers/composition)

<p v-pre>- 对所有请求，包括那些被传送到挂载服务器的请求，执行父中件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Parent middleware runs for all requests, including those routed to mounted servers</p></details>

<p v-pre>- 挂载服务器中间软件只运行于该特定服务器处理的请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Mounted server middleware only runs for requests handled by that specific server</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes&#10;from fastmcp.server.middleware import AuthMiddleware&#10;from fastmcp.server.middleware.logging import LoggingMiddleware&#10;&#10;parent = FastMCP("Parent")&#10;parent.add_middleware(AuthMiddleware(auth=require_scopes("api")))  # Runs for ALL requests&#10;&#10;child = FastMCP("Child")&#10;child.add_middleware(LoggingMiddleware())  # Only runs for child's tools&#10;&#10;parent.mount(child, namespace="child")</code></pre>

<p v-pre>请求 <code>child_tool</code> 先通过父母的 <code>AuthMiddleware</code> ，再通过孩子的 <code>LoggingMiddleware</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requests to <code>child_tool</code> flow through the parent's <code>AuthMiddleware</code> first, then through the child's <code>LoggingMiddleware</code>.</p></details>

<p v-pre>中件存储状态不会自动跨越挂载边界。 如果在父母的中间软件上调用 <code>ctx.set_state("user_id", ...)</code> ，一个在孩子服务器上调用 <code>ctx.get_state("user_id")</code> 的工具将获得 <code>None</code> ——每个 <code>FastMCP</code> 个实例拥有自己的州立商店。 要共享整个挂载状态，要么将相同的 <code>session_state_store</code> 传递给两个服务器，要么使用 <code>serializable=False</code> 来请求范围值。 详情请见请求国。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware-stored state does not automatically cross mount boundaries. If middleware on the parent calls <code>ctx.set_state("user_id", ...)</code>, a tool on the child server calling <code>ctx.get_state("user_id")</code> will get <code>None</code> — each <code>FastMCP</code> instance owns its own state store. To share state across the mount, either pass the same <code>session_state_store</code> to both servers or use <code>serializable=False</code> for request-scoped values. See Request State for details.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

## 钩子

<p v-pre>与其以相同方式处理每条消息， FastMCP 提供不同层次的特异性的特殊钩。 单项请求的多钩火，从一般到特定：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rather than processing every message identically, FastMCP provides specialized hooks at different levels of specificity. Multiple hooks fire for a single request, going from general to specific:</p></details>

<table v-pre><tbody><tr><th>职等</th><th>钩子</th><th>用途</th></tr><tr><td>消息</td><td><code>on_message</code></td><td>MCP 全部流量(请求和通知)</td></tr><tr><td>类型</td><td><code>on_request</code>, <code>on_notification</code></td><td>要求作出响应与火灾和遗忘</td></tr><tr><td>运行</td><td><code>on_call_tool</code> , <code>on_read_resource</code> , <code>on_get_prompt</code> 等。</td><td>具体 MCP 业务</td></tr></tbody></table>

<p v-pre>当客户端调用工具时，中间软件链会先处理 <code>on_message</code> ，然后 <code>on_request</code> ，然后 <code>on_call_tool</code> . 这种等级让您精确地瞄准正确的范围——用于记录所有文件 <code>on_message</code> ，用于认证 <code>on_request</code> ，以及用于特定工具行为的 <code>on_call_tool</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client calls a tool, the middleware chain processes <code>on_message</code> first, then <code>on_request</code>, then <code>on_call_tool</code>. This hierarchy lets you target exactly the right scope—use <code>on_message</code> for logging everything, <code>on_request</code> for authentication, and <code>on_call_tool</code> for tool-specific behavior.</p></details>

### 中间软件所看到的

**引入版本**　4.0.0

<p v-pre>调度开始于SDK的中件层——每个进货消息的单点通过。 因此， <code>on_message</code> , <code>on_request</code> , <code>on_notification</code> 观察客户端发送的每条信息，包括从未到达工具，资源，或即时处理器的信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dispatch begins in the SDK's middleware layer — the single point every inbound message passes through. As a result, <code>on_message</code>, <code>on_request</code>, and <code>on_notification</code> observe every message a client sends, including the ones that never reach a tool, resource, or prompt handler:</p></details>

<p v-pre>- 诸如 <code>notifications/cancelled</code> 、 <code>notifications/initialized</code> 和 <code>notifications/progress</code> 等通知达到 <code>on_message</code> 和 <code>on_notification</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Notifications such as <code>notifications/cancelled</code>, <code>notifications/initialized</code>, and <code>notifications/progress</code> reach <code>on_message</code> and <code>on_notification</code>.</p></details>

<p v-pre>- 取消被观测到为 <code>notifications/cancelled</code> 信息。 连接应用了取消本身，然后将通知交给您的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cancellations are observed as a <code>notifications/cancelled</code> message. The connection applies the cancellation itself and then hands the notification to your middleware.</p></details>

<p v-pre>- 格式不整或无法循序的请求——一种未知的方法，或 <code>tools/call</code> ，其参数在工具运行前未能验证——达到 <code>on_message</code> 和 <code>on_request</code> ，作为通过 <code>call_next</code> 传播的上升错误，因此记录和错误处理中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Malformed or unroutable requests—an unknown method, or a <code>tools/call</code> whose params fail validation before the tool runs—reach <code>on_message</code> and <code>on_request</code> as a raised error propagating through <code>call_next</code>, so logging and error-handling middleware record them.</p></details>

<p v-pre>操作钩( <code>on_call_tool</code> , <code>on_list_tools</code> ，其余) 火准确一次每个请求，他们的 <code>call_next</code> 仍然返回打字的组件结果——a <code>ToolResult</code> ,a <code>list[Tool]</code> ，等等——所以工具例外通过 <code>on_call_tool</code> , <code>on_request</code> , <code>on_message</code> 传播到错误，记录， 和计时器中间期待它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The operation hooks (<code>on_call_tool</code>, <code>on_list_tools</code>, and the rest) fire exactly once per request, and their <code>call_next</code> still returns the typed component result—a <code>ToolResult</code>, a <code>list[Tool]</code>, and so on—so a tool exception propagates through <code>on_call_tool</code>, <code>on_request</code>, and <code>on_message</code> exactly where error, logging, and timing middleware expect it.</p></details>

#### 多轮工具调用

<p v-pre>一个守护工具通过返回一个 <code>InputRequiredResult</code> (见现代协议上的征询输入)来向客户端请求输入。 每回合多回合的调用是运行全中软件链的完整请求~响应周期： <code>on_call_tool</code> 每回合一次火，在一次问回的回合 <code>call_next</code> 上，作为该回合的普通结果值——a <code>InputRequiredToolResult</code> ,a <code>ToolResult</code> 子类返回请求。 无物被提起，也无物被打开，因此默认的中间软件通常在每个回合上完成(博客记录询问，计时时间，错误处理不会起火—— 询问是合法的结果， 需要用不同方式处理一个请求的中件用 <code>isinstance(result, InputRequiredToolResult)</code> 检查来识别;参见中件和多回合要求用实例来识别。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A guard tool asks the client for input by returning an <code>InputRequiredResult</code> (see Elicitation on the modern protocol). Each round of a multi-round call is a complete request→response cycle that runs the full middleware chain: <code>on_call_tool</code> fires once per round, and on an asking round <code>call_next</code> returns the ask as that round's ordinary result value—an <code>InputRequiredToolResult</code>, a <code>ToolResult</code> subclass. Nothing is raised and nothing is held open, so default middleware completes normally on every round (logging logs the ask, timing times it, error handling does not fire—an ask is a legitimate result, not an error). Middleware that needs to treat an ask differently identifies it with an <code>isinstance(result, InputRequiredToolResult)</code> check; see Middleware and multi-round calls for a worked example.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

### 钩子签名

<p v-pre>每个钩子都遵循相同的模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every hook follows the same pattern:</p></details>

`python`

<pre v-pre><code>async def hook_name(self, context: MiddlewareContext, call_next) -&gt; result_type:&#10;    # Pre-processing&#10;    result = await call_next(context)&#10;    # Post-processing&#10;    return result</code></pre>

<p v-pre>参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters:</p></details>

<p v-pre>- <code>context</code> - <code>MiddlewareContext</code> 载有请求信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context</code> — <code>MiddlewareContext</code> containing request information</p></details>

<p v-pre>- <code>call_next</code> — 继续中件链的 Async 函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>call_next</code> — Async function to continue the middleware chain</p></details>

<p v-pre>返回：钩子的适当结果类型(按操作排列的变量)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: The appropriate result type for the hook (varies by operation).</p></details>

### MiddlewareContext

<p v-pre><code>context</code> 参数提供了请求细节的存取：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>context</code> parameter provides access to request details:</p></details>

<table v-pre><tbody><tr><th>属性</th><th>类型</th><th>描述</th></tr><tr><td><code>method</code></td><td><code>str</code></td><td>MCP 方法名称(例如 <code>"tools/call"</code> ).</td></tr><tr><td><code>source</code></td><td><code>str</code></td><td>来源： <code>"client"</code> 或 <code>"server"</code></td></tr><tr><td><code>type</code></td><td><code>str</code></td><td>消息类型： <code>"request"</code> 或 <code>"notification"</code></td></tr><tr><td><code>message</code></td><td><code>object</code></td><td>MCP 消息数据</td></tr><tr><td><code>timestamp</code></td><td><code>datetime</code></td><td>在收到请求时</td></tr><tr><td><code>fastmcp_context</code></td><td><code>Context</code></td><td>FastMCP 上下文对象(如果有的话)</td></tr></tbody></table>

### 消息钩

#### 消息(_M)

<p v-pre>要求每条 MCP 信息——既要求，也要求通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called for every MCP message—both requests and notifications.</p></details>

`python`

<pre v-pre><code>async def on_message(self, context: MiddlewareContext, call_next):&#10;    result = await call_next(context)&#10;    return result</code></pre>

<p v-pre>用于：日志记录、计量标准或适用于所有流量的任何交叉关切。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use for: Logging, metrics, or any cross-cutting concern that applies to all traffic.</p></details>

#### 请求(_S)

<p v-pre>被召 MCP 要求，期待得到回应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called for MCP requests that expect a response.</p></details>

`python`

<pre v-pre><code>async def on_request(self, context: MiddlewareContext, call_next):&#10;    result = await call_next(context)&#10;    return result</code></pre>

<p v-pre>用于：认证，授权，请求验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use for: Authentication, authorization, request validation.</p></details>

#### 通知(_N)

<p v-pre>被召火与遗忘 MCP 通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called for fire-and-forget MCP notifications.</p></details>

`python`

<pre v-pre><code>async def on_notification(self, context: MiddlewareContext, call_next):&#10;    await call_next(context)&#10;    # Notifications don't return values</code></pre>

<p v-pre>用于：事件记录，同步副作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use for: Event logging, async side effects.</p></details>

### 钩子行动

#### 调用工具(_C)

<p v-pre>工具执行时调用。 <code>context.message</code> 包含 <code>name</code> (工具名)和 <code>arguments</code> (dit).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when a tool is executed. The <code>context.message</code> contains <code>name</code> (tool name) and <code>arguments</code> (dict).</p></details>

`python`

<pre v-pre><code>async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;    tool_name = context.message.name&#10;    args = context.message.arguments&#10;    result = await call_next(context)&#10;    return result</code></pre>

<p v-pre>返回：工具执行结果或提高 <code>ToolError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: Tool execution result or raises <code>ToolError</code>.</p></details>

#### 已读资源(_Read_resource)

<p v-pre>读取资源时调用。 <code>context.message</code> 包含 <code>uri</code> (资源URI).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when a resource is read. The <code>context.message</code> contains <code>uri</code> (resource URI).</p></details>

`python`

<pre v-pre><code>async def on_read_resource(self, context: MiddlewareContext, call_next):&#10;    uri = context.message.uri&#10;    result = await call_next(context)&#10;    return result</code></pre>

<p v-pre>返回：资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: Resource content.</p></details>

#### 获取时速(_G)

<p v-pre>找到提示后调用。 <code>context.message</code> 包含 <code>name</code> (即时名称)和 <code>arguments</code> (dit).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when a prompt is retrieved. The <code>context.message</code> contains <code>name</code> (prompt name) and <code>arguments</code> (dict).</p></details>

`python`

<pre v-pre><code>async def on_get_prompt(self, context: MiddlewareContext, call_next):&#10;    prompt_name = context.message.name&#10;    result = await call_next(context)&#10;    return result</code></pre>

<p v-pre>返回：提示消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: Prompt messages.</p></details>

#### 列表工具(_L)

<p v-pre>列出可用工具时调用。 在 MCP 转换前返回一个 FastMCP <code>Tool</code> 对象的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when listing available tools. Returns a list of FastMCP <code>Tool</code> objects before MCP conversion.</p></details>

`python`

<pre v-pre><code>async def on_list_tools(self, context: MiddlewareContext, call_next):&#10;    tools = await call_next(context)&#10;    # Filter or modify the tool list&#10;    return tools</code></pre>

<p v-pre>返回： <code>list[Tool]</code> —— 返回客户端前可以过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: <code>list[Tool]</code> — Can be filtered before returning to client.</p></details>

#### 列表(_R)

<p v-pre>列出可用资源时调用。 返回 FastMCP <code>Resource</code> 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when listing available resources. Returns FastMCP <code>Resource</code> objects.</p></details>

`python`

<pre v-pre><code>async def on_list_resources(self, context: MiddlewareContext, call_next):&#10;    resources = await call_next(context)&#10;    return resources</code></pre>

<p v-pre>返回： <code>list[Resource]</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: <code>list[Resource]</code></p></details>

#### 列表(_R)

<p v-pre>列出资源模板时调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when listing resource templates.</p></details>

`python`

<pre v-pre><code>async def on_list_resource_templates(self, context: MiddlewareContext, call_next):&#10;    templates = await call_next(context)&#10;    return templates</code></pre>

<p v-pre>返回： <code>list[ResourceTemplate]</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: <code>list[ResourceTemplate]</code></p></details>

#### 列表(_P)

<p v-pre>列出可用提示时调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when listing available prompts.</p></details>

`python`

<pre v-pre><code>async def on_list_prompts(self, context: MiddlewareContext, call_next):&#10;    prompts = await call_next(context)&#10;    return prompts</code></pre>

<p v-pre>返回： <code>list[Prompt]</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: <code>list[Prompt]</code></p></details>

#### 初始化时(_I)

**引入版本**　2.13.0

<p v-pre>当一个握手时代(legacy)客户端连接并初始化会话时调用;现代客户端通过 <code>server/discover</code> 谈判，代之以 <code>on_discover</code> 处理。 Middleware可以在 <code>call_next()</code> 提出错误响应前拒绝客户端，也可以在 <code>call_next()</code> 返回后检查和修改 <code>InitializeResult</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when a handshake-era (legacy) client connects and initializes the session; modern clients negotiate through <code>server/discover</code> instead, which <code>on_discover</code> handles. Middleware can reject the client before <code>call_next()</code> raises an error response, or inspect and modify the <code>InitializeResult</code> after <code>call_next()</code> returns.</p></details>

<p v-pre>请求参数带有客户端在 <code>client_info</code> 上为自己声明的身份，这使得这里成为客户端进入闸门的自然地点。 注意这些字段是蛇_case: MCP 线格式拼写 <code>clientInfo</code> ，但 Python 型暴露 <code>client_info</code> ，只将骆驼Case形式当作连环化别名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The request params carry the identity the client declared for itself on <code>client_info</code>, which makes this the natural place to gate access by client. Note that these fields are snake_case: the MCP wire format spells it <code>clientInfo</code>, but the Python model exposes <code>client_info</code> and treats the camelCase form as a serialization alias only.</p></details>

`python`

<pre v-pre><code>from fastmcp.exceptions import McpError&#10;&#10;async def on_initialize(self, context: MiddlewareContext, call_next):&#10;    client_name = context.message.params.client_info.name&#10;&#10;    # Reject before call_next to send error to client&#10;    if client_name == "blocked-client":&#10;        raise McpError(code=-32000, message="Client not supported")&#10;&#10;    result = await call_next(context)&#10;    print(f"Client {client_name} initialized")&#10;    return result</code></pre>

<p v-pre>返回： <code>InitializeResult | None</code> —您返回的值是被序列化给客户端的，因此修改 <code>call_next()</code> 的结果会改变客户端得到的，包括像 <code>instructions</code> 和 <code>server_info</code> 这样的字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns: <code>InitializeResult | None</code> — The value you return is what gets serialized to the client, so modifying the result from <code>call_next()</code> changes what the client receives, including fields like <code>instructions</code> and <code>server_info</code>.</p></details>

`python`

<pre v-pre><code>async def on_initialize(self, context: MiddlewareContext, call_next):&#10;    result = await call_next(context)&#10;    result.instructions = "Custom instructions for this client"&#10;    return result</code></pre>

**警告**

<p v-pre>拒绝只在 <code>call_next()</code> 之前有效。 提升 <code>McpError</code> 后不发送就登录错误——客户端仍然收到成功初始化响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rejection works only before <code>call_next()</code>. Raising <code>McpError</code> afterward logs the error without sending it — the client still receives a successful initialize response.</p></details>

#### 发现(_D)

<p v-pre>当一个现代客户通过谈判 <code>server/discover</code> 时被调用。 核心发现响应作为 <code>DiscoverResult</code> 返回;扩展自有结果类型作为词典返回，除非中件处理扩展，否则应当通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called when a modern client negotiates through <code>server/discover</code>. Core discovery responses are returned as <code>DiscoverResult</code>; extension-owned result types are returned as dictionaries and should be passed through unless the middleware handles that extension.</p></details>

`python`

<pre v-pre><code>from mcp_types import DiscoverResult&#10;&#10;async def on_discover(self, context, call_next):&#10;    result = await call_next(context)&#10;    if not isinstance(result, DiscoverResult):&#10;        return result&#10;    return result.model_copy(update={"instructions": "Custom instructions"})</code></pre>

<p v-pre>字段如 <code>supported_versions</code> , <code>capabilities</code> ，缓存政策只应在服务器的公开行为也发生变化时才应更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fields such as <code>supported_versions</code>, <code>capabilities</code>, and cache policy should only be changed when the server's public behavior also changes.</p></details>

### 原始处理器

<p v-pre>对于所有消息的完整控制，覆盖 <code>__call__</code> 而不是单个钩：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete control over all messages, override <code>__call__</code> instead of individual hooks:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class RawMiddleware(Middleware):&#10;    async def __call__(self, context: MiddlewareContext, call_next):&#10;        print(f"Processing: {context.method}")&#10;        result = await call_next(context)&#10;        print(f"Completed: {context.method}")&#10;        return result</code></pre>

<p v-pre>这完全绕过钩子调度系统。 需要统一处理时使用，不论消息类型如何。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This bypasses the hook dispatch system entirely. Use when you need uniform handling regardless of message type.</p></details>

### 会话可用性

**引入版本**　2.13.1

<p v-pre>MCP 届会可能无法在初始化等某些阶段举行。 在访问会话特定属性前检查：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP session may not be available during certain phases like initialization. Check before accessing session-specific attributes:</p></details>

`python`

<pre v-pre><code>async def on_request(self, context: MiddlewareContext, call_next):&#10;    ctx = context.fastmcp_context&#10;&#10;    if ctx.request_context:&#10;        # MCP session available&#10;        session_id = ctx.session_id&#10;        request_id = ctx.request_id&#10;    else:&#10;        # Session not yet established (e.g., during initialization)&#10;        # Use HTTP helpers if needed&#10;        from fastmcp.server.dependencies import get_http_headers&#10;        headers = get_http_headers()&#10;&#10;    return await call_next(context)</code></pre>

<p v-pre>关于HTTP特定数据(headers，客户端IP)在使用HTTP传输时，参见HTTP Request.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For HTTP-specific data (headers, client IP) when using HTTP transports, see HTTP Request.</p></details>

[依赖注入](/mcp/fastmcp/servers/dependency-injection)

## 内置中件

<p v-pre>FastMCP 包括用于常见服务器关切的制作准备中件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP includes production-ready middleware for common server concerns.</p></details>

### 日志

`python`

<pre v-pre><code>from fastmcp.server.middleware.logging import LoggingMiddleware, StructuredLoggingMiddleware</code></pre>

<p v-pre><code>LoggingMiddleware</code> 提供人可读请求和应答记录。 <code>StructuredLoggingMiddleware</code> 输出用于Datadog或Splunk等聚合工具的JSON格式日志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>LoggingMiddleware</code> provides human-readable request and response logging. <code>StructuredLoggingMiddleware</code> outputs JSON-formatted logs for aggregation tools like Datadog or Splunk.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.logging import LoggingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(LoggingMiddleware(&#10;    include_payloads=True,&#10;    max_payload_length=1000&#10;))</code></pre>

<table v-pre><tbody><tr><th>参数</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>include_payloads</code></td><td><code>bool</code></td><td><code>False</code></td><td>日志请求/答复内容</td></tr><tr><td><code>max_payload_length</code></td><td><code>int</code></td><td><code>1000</code></td><td>超过此长度的截断载荷</td></tr><tr><td><code>logger</code></td><td><code>Logger</code></td><td>模块日志</td><td>自定义日志实例</td></tr></tbody></table>

### 时间安排

`python`

<pre v-pre><code>from fastmcp.server.middleware.timing import TimingMiddleware, DetailedTimingMiddleware</code></pre>

<p v-pre><code>TimingMiddleware</code> 对所有请求的记录执行期限。 <code>DetailedTimingMiddleware</code> 提供了每一次运行的时间，对工具，资源和提示分别进行跟踪。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TimingMiddleware</code> logs execution duration for all requests. <code>DetailedTimingMiddleware</code> provides per-operation timing with separate tracking for tools, resources, and prompts.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.timing import TimingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(TimingMiddleware())</code></pre>

### 使用量度量衡

`python`

<pre v-pre><code>from fastmcp.server.middleware.usage import UsageMiddleware</code></pre>

<p v-pre><code>UsageMiddleware</code> 记录了每一个工具调用并迅速上 <code>mcp.server.operation.duration</code> OpenTelemetry 度量衡，遵循 MCP 语义学公约。 每个数据点都标记了组件名称、结果、传输和经认证的用户(默认为隐藏)。 在包括错误处理在内的其他中间软件之前添加，因此它会测量整个请求，并看到客户端收到的错误。 设置和属性请参见使用量表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>UsageMiddleware</code> records every tool call and prompt get on the <code>mcp.server.operation.duration</code> OpenTelemetry metric, following the MCP semantic conventions. Each data point is tagged with the component name, the outcome, the transport, and the authenticated user (hashed by default). Add it before other middleware, including error handling, so it measures the whole request and sees the error the client receives. See Usage Metrics for setup and attributes.</p></details>

[MCP semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/mcp.md#metric-mcpserveroperationduration) · [OpenTelemetry 可观测性](/mcp/fastmcp/servers/telemetry)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.usage import UsageMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(UsageMiddleware(user_id_salt="a-secret-value"))</code></pre>

### 缓存

`python`

<pre v-pre><code>from fastmcp.server.middleware.caching import ResponseCachingMiddleware</code></pre>

<p v-pre>Caches 工具调用，资源读取，以及以 TTL 为基础的过期操作列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Caches tool calls, resource reads, and list operations with TTL-based expiration.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.caching import ResponseCachingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(ResponseCachingMiddleware())</code></pre>

<p v-pre>每个操作类型都可以独立配置，使用设置类：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each operation type can be configured independently using settings classes:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware.caching import (&#10;    ResponseCachingMiddleware,&#10;    CallToolSettings,&#10;    ListToolsSettings,&#10;    ReadResourceSettings&#10;)&#10;&#10;mcp.add_middleware(ResponseCachingMiddleware(&#10;    list_tools_settings=ListToolsSettings(ttl=30),&#10;    call_tool_settings=CallToolSettings(included_tools=["expensive_tool"]),&#10;    read_resource_settings=ReadResourceSettings(enabled=False)&#10;))</code></pre>

<table v-pre><tbody><tr><th>设置类</th><th>配置( I)</th></tr><tr><td><code>ListToolsSettings</code></td><td><code>on_list_tools</code> 缓存</td></tr><tr><td><code>CallToolSettings</code></td><td><code>on_call_tool</code> 缓存</td></tr><tr><td><code>ListResourcesSettings</code></td><td><code>on_list_resources</code> 缓存</td></tr><tr><td><code>ReadResourceSettings</code></td><td><code>on_read_resource</code> 缓存</td></tr><tr><td><code>ListPromptsSettings</code></td><td><code>on_list_prompts</code> 缓存</td></tr><tr><td><code>GetPromptSettings</code></td><td><code>on_get_prompt</code> 缓存</td></tr></tbody></table>

<p v-pre>每个设置类接受：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each settings class accepts:</p></details>

<p v-pre>- <code>enabled</code> — 启用/ 失效缓存操作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>enabled</code> — Enable/disable caching for this operation</p></details>

<p v-pre><code>ttl</code> — 时间- 秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ttl</code> — Time-to-live in seconds</p></details>

<p v-pre>- <code>included_tools</code> / <code>excluded_tools</code> (仅 <code>CallToolSettings</code> )——按名称列出允许列表或块列表特定工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>included_tools</code> / <code>excluded_tools</code> (<code>CallToolSettings</code> only) — Allowlist or blocklist specific tools by name</p></details>

<p v-pre>对于持久性或分布式部署，配置不同的存储后端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For persistence or distributed deployments, configure a different storage backend:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp.server.middleware.caching import ResponseCachingMiddleware&#10;from key_value.aio.stores.filetree import (&#10;    FileTreeStore,&#10;    FileTreeV1KeySanitizationStrategy,&#10;    FileTreeV1CollectionSanitizationStrategy,&#10;)&#10;&#10;cache_dir = Path("cache")&#10;cache_dir.mkdir(parents=True, exist_ok=True)&#10;mcp.add_middleware(ResponseCachingMiddleware(&#10;    cache_storage=FileTreeStore(&#10;        data_directory=cache_dir,&#10;        key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(cache_dir),&#10;        collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(cache_dir),&#10;    )&#10;))</code></pre>

<p v-pre>完整选项的存储后端参见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Storage Backends for complete options.</p></details>

[存储后端](/mcp/fastmcp/servers/storage-backends)

**说明**

<p v-pre>缓存键包括方法名称，参数，请求的组件版本，以及调用者带有其范围和要求的访问符——条目按每个符和每赠款进行分割，因此响应不能在拥有不同权限的用户之间泄露，或者发送到一个自响应被缓存后范围缩小的符。 每次击中时，都会再次被查寻到，因此缓存的响应不会为工具，资源或提示服务，因为从此之后，这些工具，资源或提示已被禁用，隐藏或拒绝给调用者。 未认证的调用者(包括STIO)共享一个单一的匿名分区。 数据来自请求上下文* 而不是* 认证符号 –自定义 HTTP 头，会话状态 – 不属于密钥的一部分，因此无法为结果取决于它的工具缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cache keys include the method name, arguments, the requested component version, and the caller's access token with its scopes and claims — entries are partitioned per token and per grant, so responses cannot leak across users with different permissions, or to a token whose scopes were reduced since the response was cached. On every hit the component is looked up again, so a cached response is not served for a tool, resource or prompt that has since been disabled, hidden or denied to the caller. Unauthenticated callers (including STDIO) share a single anonymous partition. Data derived from request context *other than* the auth token — custom HTTP headers, session state — is not part of the key, so disable caching for tools whose results depend on it.</p></details>

### 限制费率

`python`

<pre v-pre><code>from fastmcp.server.middleware.rate_limiting import (&#10;    RateLimitingMiddleware,&#10;    SlidingWindowRateLimitingMiddleware&#10;)</code></pre>

<p v-pre><code>RateLimitingMiddleware</code> 使用一个允许有控制的暴雨的符号桶算法。 <code>SlidingWindowRateLimitingMiddleware</code> 提供了精确的时间窗口率限制，不提供突发性津贴。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>RateLimitingMiddleware</code> uses a token bucket algorithm allowing controlled bursts. <code>SlidingWindowRateLimitingMiddleware</code> provides precise time-window rate limiting without burst allowance.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.rate_limiting import RateLimitingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(RateLimitingMiddleware(&#10;    max_requests_per_second=10.0,&#10;    burst_capacity=20&#10;))</code></pre>

<table v-pre><tbody><tr><th>参数</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>max_requests_per_second</code></td><td><code>float</code></td><td><code>10.0</code></td><td>持续请求率</td></tr><tr><td><code>burst_capacity</code></td><td><code>int</code></td><td>两倍，平均率至少为 1</td><td>最大爆裂大小; <code>1</code> 允许超过稳速率的暴发</td></tr><tr><td><code>get_client_id</code></td><td><code>Callable</code></td><td><code>None</code></td><td>自定义客户身份</td></tr></tbody></table>

<p v-pre>用于限制滑动窗口率：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For sliding window rate limiting:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware.rate_limiting import SlidingWindowRateLimitingMiddleware&#10;&#10;mcp.add_middleware(SlidingWindowRateLimitingMiddleware(&#10;    max_requests=100,&#10;    window_minutes=1&#10;))</code></pre>

### 错误处理

`python`

<pre v-pre><code>from fastmcp.server.middleware.error_handling import ErrorHandlingMiddleware, RetryMiddleware</code></pre>

<p v-pre><code>ErrorHandlingMiddleware</code> 日志和数通过它的例外，并可选地将它们转换为 JSON-RPC 错误。 它不需要返回工具错误结果。 <code>RetryMiddleware</code> 以指数反转自动重试，以进行瞬时故障。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ErrorHandlingMiddleware</code> logs and counts exceptions that pass through it, and optionally transforms them into JSON-RPC errors. It is not required to return tool error results. <code>RetryMiddleware</code> automatically retries with exponential backoff for transient failures.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre>设定 <code>transform_errors=False</code> 以添加记录和错误统计，同时保留普通协议处理器的例外：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>transform_errors=False</code> to add logging and error statistics while preserving exceptions for the normal protocol handlers:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware import MiddlewareContext&#10;from fastmcp.server.middleware.error_handling import ErrorHandlingMiddleware&#10;&#10;&#10;def my_error_callback(error: Exception, context: MiddlewareContext) -&gt; None:&#10;    print(f"{context.method} failed: {error!r}")&#10;&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(ErrorHandlingMiddleware(&#10;    include_traceback=True,&#10;    transform_errors=False,&#10;    error_callback=my_error_callback,&#10;))</code></pre>

<table v-pre><tbody><tr><th>参数</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>include_traceback</code></td><td><code>bool</code></td><td><code>False</code></td><td>在日志中包含堆栈跟踪</td></tr><tr><td><code>transform_errors</code></td><td><code>bool</code></td><td><code>True</code></td><td>转换例外为 JSON-RPC 错误; <code>False</code> 保留原有例外</td></tr><tr><td><code>error_callback</code></td><td><code>Callable</code></td><td><code>None</code></td><td>自定义错误的回调</td></tr></tbody></table>

<p v-pre>默认 <code>transform_errors=True</code> ，现有 <code>MCPError</code> 例通过不变。 否则，中间器件会映射直接链状因子的类型，如果存在，或者例外的自身类型。 每行还匹配所列类型的子类：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With the default <code>transform_errors=True</code>, existing <code>MCPError</code> instances pass through unchanged. Otherwise, the middleware maps the immediate chained cause's type, if present, or the exception's own type. Each row also matches subclasses of the listed types:</p></details>

<table v-pre><tbody><tr><th>例外类型</th><th>JSON-RPC 代码</th></tr><tr><td><code>ValueError</code>, <code>TypeError</code>, FastMCP <code>ValidationError</code></td><td><code>-32602</code> (无效的参数)</td></tr><tr><td><code>FileNotFoundError</code>, <code>KeyError</code>, <code>NotFoundError</code></td><td><code>-32002</code> 用于 <code>resources/*</code> ; <code>-32001</code> 否则</td></tr><tr><td><code>PermissionError</code>, <code>TimeoutError</code>, <code>asyncio.TimeoutError</code></td><td><code>-32000</code></td></tr><tr><td>其他例外情况</td><td><code>-32603</code> (内部错误)</td></tr></tbody></table>

<p v-pre>FastMCP 's <code>ToolError</code> 和 <code>AuthorizationError</code> 都没有专用的绘图：没有绘图的原因，它们就变成了 <code>-32603</code> . 由于病因优先，从 <code>ValueError</code> 开始的 <code>ToolError</code> 条链变为 <code>-32602</code> ，即使 <code>ValueError</code> 来自工具内部的虫子。 当这些通用绘图不符合您的应用程序时使用 <code>transform_errors=False</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's <code>ToolError</code> and <code>AuthorizationError</code> have no dedicated mappings: without a mapped cause, they become <code>-32603</code>. Because the cause takes precedence, a <code>ToolError</code> chained from <code>ValueError</code> becomes <code>-32602</code>, even if that <code>ValueError</code> came from a bug inside the tool. Use <code>transform_errors=False</code> when these generic mappings do not fit your application.</p></details>

<p v-pre>这个中间软件记录了 <code>ERROR</code> 每一个被捕获的例外，独立于例外的 <code>log_level</code> 和 <code>transform_errors</code> . 它的日志，由此产生的协议响应，和 OpenTelemetry 跨态是单独的信号。 切勿从日志级别推断一个 JSON-RPC 代码或跨度状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This middleware logs every caught exception at <code>ERROR</code>, independently of the exception's <code>log_level</code> and <code>transform_errors</code>. Its logs, the resulting protocol response, and OpenTelemetry span status are separate signals. Do not infer a JSON-RPC code or span status from the log level.</p></details>

[OpenTelemetry 可观测性](/mcp/fastmcp/servers/telemetry)

<p v-pre>自动重试：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For automatic retries:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware.error_handling import RetryMiddleware&#10;&#10;mcp.add_middleware(RetryMiddleware(&#10;    max_retries=3,&#10;    retry_exceptions=(ConnectionError, TimeoutError)&#10;))</code></pre>

### 萍萍，你来干什么?

**引入版本**　3.0.0

`python`

<pre v-pre><code>from fastmcp.server.middleware import PingMiddleware</code></pre>

<p v-pre>发送周期性小叮当，保持长寿的连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keeps long-lived connections alive by sending periodic pings.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware import PingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(PingMiddleware(interval_ms=5000))</code></pre>

<table v-pre><tbody><tr><th>参数</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>interval_ms</code></td><td><code>int</code></td><td><code>30000</code></td><td>平时间隔( 毫秒)</td></tr></tbody></table>

<p v-pre>平线任务从第一个消息开始，当会话结束时自动停止。 最有利于状态的HTTP连接;对无状态连接没有影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The ping task starts on the first message and stops automatically when the session ends. Most useful for stateful HTTP connections; has no effect on stateless connections.</p></details>

### 限制反应

**引入版本**　3.0.0

`python`

<pre v-pre><code>from fastmcp.server.middleware.response_limiting import ResponseLimitingMiddleware</code></pre>

<p v-pre>大型工具响应可以覆盖LLM上下文窗口或引起内存问题。 您可以添加响应限制中间软件，以强制对工具输出大小的限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Large tool responses can overwhelm LLM context windows or cause memory issues. You can add response-limiting middleware to enforce size constraints on tool outputs.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.response_limiting import ResponseLimitingMiddleware&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;# Limit all tool responses to 500KB&#10;mcp.add_middleware(ResponseLimitingMiddleware(max_size=500_000))&#10;&#10;@mcp.tool&#10;def search(query: str) -&gt; str:&#10;    # This could return a very large result&#10;    return "x" * 1_000_000  # 1MB response&#10;&#10;# When called, the response will be truncated to ~500KB with:&#10;# "...\n\n[Response truncated due to size limit]"</code></pre>

<p v-pre>当一个响应超过限制时，中间软件会提取所有文本内容，将其合并，切换以适应限制，并返回一个单 <code>TextContent</code> 块。 对于非文本响应，则使用序列化的JSON作为文本源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a response exceeds the limit, the middleware extracts all text content, joins it together, truncates to fit within the limit, and returns a single <code>TextContent</code> block. For non-text responses, the serialized JSON is used as the text source.</p></details>

**说明**

<p v-pre>由于截断可以用纯文本取代结构化输出，中间软件会从 <code>tools/list</code> 中省略 <code>outputSchema</code> ，用于它所限制的每一个工具。 低于限额的答复仍然包括其原有的结构化内容，但客户无法对照广告输出计划验证或水合。 排除了 <code>tools</code> 参数的工具保留其输出计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because truncation can replace structured output with plain text, the middleware omits <code>outputSchema</code> from <code>tools/list</code> for every tool it limits. Responses below the limit still include their original structured content, but clients cannot validate or hydrate it against an advertised output schema. Tools excluded with the <code>tools</code> parameter keep their output schemas.</p></details>

`python`

<pre v-pre><code># Limit only specific tools&#10;mcp.add_middleware(ResponseLimitingMiddleware(&#10;    max_size=100_000,&#10;    tools=["search", "fetch_data"],&#10;))</code></pre>

<table v-pre><tbody><tr><th>参数</th><th>类型</th><th>默认值</th><th>描述</th></tr><tr><td><code>max_size</code></td><td><code>int</code></td><td><code>1_000_000</code></td><td>最大响应大小，以字节(1MB 默认) 表示</td></tr><tr><td><code>truncation_suffix</code></td><td><code>str</code></td><td><code>"\n\n[Response truncated due to size limit]"</code></td><td>短句回复后附后</td></tr><tr><td><code>tools</code></td><td><code>list[str] \| None</code></td><td><code>None</code></td><td>只限制这些工具(无 =所有工具)</td></tr></tbody></table>

### 正在组合中件

<p v-pre>秩序事项。 将应该先运行的中间软件放在最早期(在进入的路上):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Order matters. Place middleware that should run first (on the way in) earliest:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware.error_handling import ErrorHandlingMiddleware&#10;from fastmcp.server.middleware.rate_limiting import RateLimitingMiddleware&#10;from fastmcp.server.middleware.timing import TimingMiddleware&#10;from fastmcp.server.middleware.logging import LoggingMiddleware&#10;&#10;mcp = FastMCP("Production Server")&#10;&#10;mcp.add_middleware(ErrorHandlingMiddleware())   # Catch all errors&#10;mcp.add_middleware(RateLimitingMiddleware(max_requests_per_second=50))&#10;mcp.add_middleware(TimingMiddleware())&#10;mcp.add_middleware(LoggingMiddleware())&#10;&#10;@mcp.tool&#10;def my_tool(data: str) -&gt; str:&#10;    return f"Processed: {data}"</code></pre>

## 自定义中间软件

<p v-pre>当内置的中间软件不符合您的需要时——海关认证计划，特定域的日志，或请求转换——子类 <code>Middleware</code> ，并覆盖您需要的钩子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the built-in middleware doesn't fit your needs—custom authentication schemes, domain-specific logging, or request transformation—subclass <code>Middleware</code> and override the hooks you need.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class CustomMiddleware(Middleware):&#10;    async def on_request(self, context: MiddlewareContext, call_next):&#10;        # Pre-processing&#10;        print(f"→ {context.method}")&#10;&#10;        result = await call_next(context)&#10;&#10;        # Post-processing&#10;        print(f"← {context.method}")&#10;        return result&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_middleware(CustomMiddleware())</code></pre>

<p v-pre>仅覆盖与您的使用案相关的钩子。 无上钩自动通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override only the hooks relevant to your use case. Unoverridden hooks pass through automatically.</p></details>

### 拒绝请求

<p v-pre>提升适当的错误类型以停止处理，并将一个错误还给客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raise the appropriate error type to stop processing and return an error to the client.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;from fastmcp.exceptions import ToolError&#10;&#10;class AdminToolGuard(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        tool_name = context.message.name&#10;&#10;        if tool_name in ["delete_all", "admin_config"]:&#10;            raise ToolError("Access denied: requires admin privileges")&#10;&#10;        return await call_next(context)</code></pre>

<table v-pre><tbody><tr><th>运行</th><th>错误类型</th></tr><tr><td>工具调用</td><td><code>ToolError</code></td></tr><tr><td>资源读取</td><td><code>ResourceError</code></td></tr><tr><td>快速检索</td><td><code>PromptError</code></td></tr><tr><td>一般请求</td><td><code>McpError</code></td></tr></tbody></table>

<p v-pre>不要返回错误值或跳过 <code>call_next()</code> 以表示错误—— 提出适当错误传播的例外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Do not return error values or skip <code>call_next()</code> to indicate errors—raise exceptions for proper error propagation.</p></details>

### 授权资源访问

<p v-pre>为限制调用者能读到哪些资源，执行 <code>check_resource_access</code> 而不是 <code>on_read_resource</code> . 默认 <code>on_read_resource</code> 在每次阅读之前都称它，以及描述资源而不读取的特性，如技能发现，也称它，所以调用者无法读取的资源也没有广告。 提高 <code>AuthorizationError</code> 以拒绝访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To restrict which resources a caller can read, implement <code>check_resource_access</code> rather than <code>on_read_resource</code>. The default <code>on_read_resource</code> calls it before every read, and features that describe resources without reading them, such as Skills discovery, call it too, so a resource the caller cannot read is not advertised either. Raise <code>AuthorizationError</code> to deny access.</p></details>

[通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

`python`

<pre v-pre><code>from fastmcp.exceptions import AuthorizationError&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class InternalResourceGuard(Middleware):&#10;    async def check_resource_access(self, context: MiddlewareContext):&#10;        if str(context.message.uri).startswith("internal://"):&#10;            raise AuthorizationError("Access denied")</code></pre>

<p v-pre>如果你还超过 <code>on_read_resource</code> ，请拨 <code>super().on_read_resource(context, call_next)</code> ，所以支票仍然运行。 <code>AuthMiddleware</code> 执行此钩子用于其资源检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you also override <code>on_read_resource</code>, call <code>super().on_read_resource(context, call_next)</code> so the check still runs. <code>AuthMiddleware</code> implements this hook for its resource checks.</p></details>

### 修改请求

<p v-pre>将消息传下链条前换掉。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Change the message before passing it down the chain.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class InputSanitizer(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        if context.message.name == "search":&#10;            # Normalize search query&#10;            query = context.message.arguments.get("query", "")&#10;            context.message.arguments["query"] = query.strip().lower()&#10;&#10;        return await call_next(context)</code></pre>

### 修改回复

<p v-pre>处理器执行后变换结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform results after the handler executes.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class ResponseEnricher(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        result = await call_next(context)&#10;&#10;        if context.message.name == "get_data" and result.structured_content:&#10;            result.structured_content["processed_by"] = "enricher"&#10;&#10;        return result</code></pre>

<p v-pre>对于更复杂的工具转换，考虑变形。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more complex tool transformations, consider Transforms instead.</p></details>

[转换机制概览](/mcp/fastmcp/servers/transforms/transforms)

### 检查工具文本结果

<p v-pre>使用 <code>on_call_tool</code> 检查运行后工具返回的文本。 此示例接受同步检查器，当文本块被拒绝时会上升。 只检查 <code>TextContent</code> 块，每次检查成功时返回原始结果：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>on_call_tool</code> to check text returned by a tool after it runs. This example accepts an asynchronous checker that raises when a text block should be rejected. Check only <code>TextContent</code> blocks and return the original result when every check succeeds:</p></details>

`python`

<pre v-pre><code>from collections.abc import Awaitable, Callable&#10;&#10;from fastmcp.exceptions import ToolError&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;from fastmcp.tools import ToolResult&#10;from mcp.types import TextContent&#10;&#10;&#10;class TextInspectionMiddleware(Middleware):&#10;    def __init__(self, inspect_text: Callable[[str], Awaitable[None]]) -&gt; None:&#10;        self.inspect_text = inspect_text&#10;&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        result = await call_next(context)&#10;        if not isinstance(result, ToolResult):&#10;            return result&#10;&#10;        for block in result.content:&#10;            if not isinstance(block, TextContent):&#10;                continue&#10;&#10;            try:&#10;                await self.inspect_text(block.text)&#10;            except Exception as exc:&#10;                raise ToolError("Tool text inspection failed") from exc&#10;&#10;        return result</code></pre>

<p v-pre>检查器不重写或编辑结果。 被拒绝的文本块或检查器失败会停止工具调用;成功的检查会保存原始结果，包括结构化的内容和元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The checker does not rewrite or redact the result. A rejected text block or a checker failure stops the tool call; successful checks preserve the original result, including structured content and metadata.</p></details>

<p v-pre>此检查仅包含文本块。 它不检查 <code>structured_content</code> ，图像内容，或其他非文本块。 如果您的政策适用于整个结果，请分别验证这些字段。 对于咨询检查，故意抓错，通过记录或响应元数据报告，并返回原结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This checks text blocks only. It does not inspect <code>structured_content</code>, image content, or other non-text blocks. If your policy applies to the entire result, validate those fields separately. For advisory checks, catch failures deliberately, report them through logging or response metadata, and return the original result.</p></details>

<p v-pre>服务器中间软件只看到工具调用和由此服务器处理的结果。 它不能检查或控制客户端的模型，模型的对话，或运行在客户端上的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server middleware sees only tool calls and results handled by this server. It cannot inspect or control the client's model, the model's conversation, or tools that run on the client.</p></details>

### 过滤列表

<p v-pre>List 操作返回 FastMCP 您可以在到达客户端之前过滤的对象。 当过滤列表结果时，也会在相应的操作钩钩中阻断执行，以保持一致性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List operations return FastMCP objects that you can filter before they reach the client. When filtering list results, also block execution in the corresponding operation hook to maintain consistency:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;from fastmcp.exceptions import ToolError&#10;&#10;class PrivateToolFilter(Middleware):&#10;    async def on_list_tools(self, context: MiddlewareContext, call_next):&#10;        tools = await call_next(context)&#10;        return [tool for tool in tools if "private" not in tool.tags]&#10;&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        if context.fastmcp_context:&#10;            tool = await context.fastmcp_context.fastmcp.get_tool(context.message.name)&#10;            if tool is not None and "private" in tool.tags:&#10;                raise ToolError("Tool not found")&#10;&#10;        return await call_next(context)</code></pre>

### 访问组件元数据

<p v-pre>在执行钩子时，组件元数据(如标记)并不直接可用。 通过服务器查看组件。 查询返回 <code>None</code> 对于一个不存在或无法被调用者看到的工具，所以将这个案例留给正常的调用路径：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>During execution hooks, component metadata (like tags) isn't directly available. Look up the component through the server. The lookup returns <code>None</code> for a tool that doesn't exist or isn't visible to the caller, so leave that case to the normal call path:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class TagBasedAuth(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        if context.fastmcp_context:&#10;            tool = await context.fastmcp_context.fastmcp.get_tool(context.message.name)&#10;&#10;            if tool is not None and "requires-auth" in tool.tags:&#10;                # Check authentication here&#10;                pass&#10;&#10;        return await call_next(context)</code></pre>

<p v-pre>同样的模式对资源和提示有效：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same pattern works for resources and prompts:</p></details>

`python`

<pre v-pre><code>resource = await context.fastmcp_context.fastmcp.get_resource(context.message.uri)&#10;prompt = await context.fastmcp_context.fastmcp.get_prompt(context.message.name)</code></pre>

### 储存状态

**引入版本**　2.11.0

<p v-pre>Middleware可以通过上下文存储该工具稍后的访问状态 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware can store state that tools access later through the FastMCP context.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class UserMiddleware(Middleware):&#10;    async def on_request(self, context: MiddlewareContext, call_next):&#10;        # Extract user from headers (HTTP transport)&#10;        from fastmcp.server.dependencies import get_http_headers&#10;        headers = get_http_headers() or {}&#10;        user_id = headers.get("x-user-id", "anonymous")&#10;&#10;        # Store for tools to access&#10;        if context.fastmcp_context:&#10;            await context.fastmcp_context.set_state("user_id", user_id)&#10;&#10;        return await call_next(context)</code></pre>

<p v-pre>工具检索状态：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools retrieve the state:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool&#10;async def get_user_data(ctx: Context) -&gt; str:&#10;    user_id = await ctx.get_state("user_id")&#10;    return f"Data for user: {user_id}"</code></pre>

<p v-pre>详情请见请求国。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Request State for details.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

### 构造参数

<p v-pre>初始化配置的中间软件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Initialize middleware with configuration:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class ConfigurableMiddleware(Middleware):&#10;    def __init__(self, api_key: str, rate_limit: int = 100):&#10;        self.api_key = api_key&#10;        self.rate_limit = rate_limit&#10;        self.request_counts = {}&#10;&#10;    async def on_request(self, context: MiddlewareContext, call_next):&#10;        # Use self.api_key, self.rate_limit, etc.&#10;        return await call_next(context)&#10;&#10;mcp.add_middleware(ConfigurableMiddleware(&#10;    api_key="secret",&#10;    rate_limit=50&#10;))</code></pre>

### 自定义中端软件处理错误

<p v-pre>包 <code>call_next()</code> 处理下游中件和处理器的错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap <code>call_next()</code> to handle errors from downstream middleware and handlers.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;&#10;class ErrorLogger(Middleware):&#10;    async def on_request(self, context: MiddlewareContext, call_next):&#10;        try:&#10;            return await call_next(context)&#10;        except Exception as e:&#10;            print(f"Error in {context.method}: {type(e).__name__}: {e}")&#10;            raise  # Re-raise to let error propagate</code></pre>

<p v-pre>捕捉而不重提完全抑制了错误。 通常你想登录和重新评分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Catching and not re-raising suppresses the error entirely. Usually you want to log and re-raise.</p></details>

### 审计和事件记录

<p v-pre>通常需要发出每个工具调用一个结构化的记录，用于审计日志、政策决定或离线分析，而不包装单个工具或储存原始载荷。 <code>on_call_tool</code> 是正确的地方：它看到调用开始，解答 <code>ToolResult</code> (这样它就可以检测空或错误的结果)，持续时间，并且可以在运行前拒绝调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A common need is to emit one structured record per tool call — for audit logs, policy decisions, or offline analysis — without wrapping individual tools or storing raw payloads. <code>on_call_tool</code> is the right place: it sees the call start, the resolved <code>ToolResult</code> (so it can detect empty or error results), the duration, and can deny the call before it runs.</p></details>

<p v-pre>当目标为*导出*跨度到可观察后端时使用 OpenTelemetry . 想要一个自成一体的、经过编辑的审计线索，或者从结果中驱动运行时间决定，就能够取得这样的记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use OpenTelemetry when the goal is to *export* spans to an observability backend. Reach for a record like this when you want a self-contained, redacted audit trail — or to drive runtime decisions from the result.</p></details>

[OpenTelemetry 可观测性](/mcp/fastmcp/servers/telemetry)

`python`

<pre v-pre><code>import hashlib&#10;import json&#10;from datetime import datetime&#10;&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;from fastmcp.exceptions import ToolError&#10;&#10;&#10;def _schema_hash(arguments: dict | None) -&gt; str:&#10;    """Stable hash of the argument shape — detects schema drift without storing values."""&#10;    shape = sorted(arguments or {})&#10;    return hashlib.sha256(json.dumps(shape).encode()).hexdigest()[:12]&#10;&#10;&#10;def _redact(arguments: dict | None) -&gt; dict:&#10;    """Keep keys, drop values — raw inputs stay out of the default path."""&#10;    return {key: "&lt;redacted&gt;" for key in (arguments or {})}&#10;&#10;&#10;def _call_id(context: MiddlewareContext) -&gt; str | None:&#10;    """Request id when an MCP session is active (see Session Availability above)."""&#10;    ctx = context.fastmcp_context&#10;    if ctx is not None and ctx.request_context:&#10;        return ctx.request_id&#10;    return None&#10;&#10;&#10;class AuditMiddleware(Middleware):&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        record = {&#10;            "tool": context.message.name,&#10;            "call_id": _call_id(context),&#10;            "schema_hash": _schema_hash(context.message.arguments),&#10;            "arguments": _redact(context.message.arguments),&#10;            "received_at": context.timestamp.isoformat(),&#10;        }&#10;&#10;        try:&#10;            result = await call_next(context)&#10;        except Exception as exc:&#10;            record["status"] = "failed"&#10;            record["error"] = type(exc).__name__&#10;            self.emit(record)&#10;            raise&#10;&#10;        empty = not result.content and result.structured_content is None&#10;        record["status"] = "error" if result.is_error else "empty" if empty else "completed"&#10;        now = datetime.now(context.timestamp.tzinfo)&#10;        record["duration_ms"] = round((now - context.timestamp).total_seconds() * 1000, 2)&#10;        self.emit(record)&#10;        return result&#10;&#10;    def emit(self, record: dict) -&gt; None:&#10;        # Swap in your sink: structured logger, queue, audit store, etc.&#10;        print(json.dumps(record))</code></pre>

<p v-pre>每个记录都携带下游工具往往需要的字段——工具名称，调用id，输入schema散列，编辑参数，结果类( <code>completed</code> / <code>empty</code> / <code>error</code> / <code>failed</code> )，以及持续时间——而原始输入和输出默认时不包括在内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each record carries the fields downstream tools tend to need — tool name, call id, input schema hash, redacted arguments, result class (<code>completed</code> / <code>empty</code> / <code>error</code> / <code>failed</code>), and duration — while raw inputs and outputs stay out by default.</p></details>

<p v-pre>要想让这个成为政策层在调用前否认在同一条钩子内 <code>call_next</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To make this a policy layer, deny inside the same hook before calling <code>call_next</code>:</p></details>

`python`

<pre v-pre><code>async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;    if not self.is_allowed(context.message.name, context.message.arguments):&#10;        self.emit({"tool": context.message.name, "status": "denied", "reason": "policy"})&#10;        raise ToolError("Call blocked by policy")&#10;    return await call_next(context)</code></pre>

### 完整示例

<p v-pre>特定工具的 API 密钥验证中件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication middleware checking API keys for specific tools:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.middleware import Middleware, MiddlewareContext&#10;from fastmcp.server.dependencies import get_http_headers&#10;from fastmcp.exceptions import ToolError&#10;&#10;class ApiKeyAuth(Middleware):&#10;    def __init__(self, valid_keys: set[str], protected_tools: set[str]):&#10;        self.valid_keys = valid_keys&#10;        self.protected_tools = protected_tools&#10;&#10;    async def on_call_tool(self, context: MiddlewareContext, call_next):&#10;        tool_name = context.message.name&#10;&#10;        if tool_name not in self.protected_tools:&#10;            return await call_next(context)&#10;&#10;        headers = get_http_headers() or {}&#10;        api_key = headers.get("x-api-key")&#10;&#10;        if api_key not in self.valid_keys:&#10;            raise ToolError(f"Invalid API key for protected tool: {tool_name}")&#10;&#10;        return await call_next(context)&#10;&#10;mcp = FastMCP("Secure Server")&#10;mcp.add_middleware(ApiKeyAuth(&#10;    valid_keys={"key-1", "key-2"},&#10;    protected_tools={"delete_user", "admin_panel"}&#10;))&#10;&#10;@mcp.tool&#10;def delete_user(user_id: str) -&gt; str:&#10;    return f"Deleted user {user_id}"&#10;&#10;@mcp.tool&#10;def get_user(user_id: str) -&gt; str:&#10;    return f"User {user_id}"  # Not protected</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
