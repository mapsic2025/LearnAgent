---
title: "fastmcp.server.extensions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.extensions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-extensions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-extensions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP - 内置服务器扩展 API ( SEP - 2133).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP-native server extension API (SEP-2133).</p></details>

<p v-pre>A MCP 扩展是一个选择入，能力谈判的一组协议行为，由逆向DNS字符串(例如。 <code>io.modelcontextprotocol/tasks</code>). 与SDK的 <code>mcp.server.extension.Extension</code> 不同，在注册时 a FastMCP <code>ServerExtension</code> 绑定在它的 <code>FastMCP</code> 个实例，因此其请求处理器和它的 <code>tools/call</code> 截取器可以到达组件注册， <code>Context</code> ，以及SDK的模型所扣留的认证范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An MCP extension is an opt-in, capability-negotiated bundle of protocol behaviour identified by a reverse-DNS string (e.g. <code>io.modelcontextprotocol/tasks</code>). Unlike the SDK's <code>mcp.server.extension.Extension</code>, a FastMCP <code>ServerExtension</code> is bound to its <code>FastMCP</code> instance at registration, so its request handlers and its <code>tools/call</code> interceptor can reach the component registry, <code>Context</code>, and auth scope that the SDK's model withholds.</p></details>

<p v-pre>扩展贡献了四样东西的任何子集：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An extension contributes any subset of four things:</p></details>

<p v-pre>- 一种谈判能力。 <code>settings()</code> 被拼成 <code>ServerCapabilities.extensions[identifier]</code> (见 <code>LowLevelServer.get_capabilities</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A negotiated capability. <code>settings()</code> is spliced into <code>ServerCapabilities.extensions[identifier]</code> (see <code>LowLevelServer.get_capabilities</code>).</p></details>

<p v-pre>- 新的请求方法。 <code>methods()</code> 返回 <code>MethodBinding</code> s，每个线通过 <code>add_request_handler</code> 注册扩展时连接到低级服务器上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- New request methods. <code>methods()</code> returns <code>MethodBinding</code>s, each wired onto the low-level server via <code>add_request_handler</code> when the extension is registered.</p></details>

<p v-pre>-一个 <code>tools/call</code> 拦截器。 <code>intercept_tool_call()</code> 是工具体运行前的最后一道门——它写作*在* FastMCP 中间软件链和*在* 组件执行前，这样它就可以观察，短路，或者通过一个调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A <code>tools/call</code> interceptor. <code>intercept_tool_call()</code> is the last gate before a tool body runs — it composes *after* the FastMCP middleware chain and *before* component execution, so it can observe, short-circuit, or pass a call through.</p></details>

<p v-pre>- 生命期 - 生命期 - A life. <code>lifespan()</code> 输入时会与服务器的生命周期同时存在，关闭时退出——SDK的钩子 <code>Extension</code> 缺乏，需要启动后端/工作进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A lifespan. <code>lifespan()</code> is entered with the server's lifespan and exited on shutdown — the hook the SDK's <code>Extension</code> lacks, needed to start backends/workers.</p></details>

<p v-pre>基类遵循SDK的httpx风格形状：每一种贡献方法都有默认，所以子类只覆盖它所需要的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The base class follows the SDK's httpx-style shape: every contribution method has a default, so a subclass overrides only what it needs.</p></details>

## 函数

### `read_client_extension_settings`

`python`

<pre v-pre><code>read_client_extension_settings(ctx: ServerRequestContext[Any, Any], identifier: str) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>从请求中读取客户端的每个请求扩展选择 <code>_meta</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a client's per-request extension opt-in from the request <code>_meta</code>.</p></details>

<p v-pre>SEP -2133 延期谈判每一份请求：客户在每份请求中重复其延期能力 <code>_meta</code> 下级 <code>io.modelcontextprotocol/clientCapabilities</code> → <code>extensions</code> → <code>identifier</code> . 返回此请求的扩展时所宣布的设置 dict( 可能是空的)，或者返回不在此请求时的 <code>None</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SEP-2133 extensions negotiate per request: the client repeats its extension capabilities in each request's <code>_meta</code> under <code>io.modelcontextprotocol/clientCapabilities</code> → <code>extensions</code> → <code>identifier</code>. Returns the declared settings dict (possibly empty) when the extension was opted in for this request, or <code>None</code> when it was not.</p></details>

### `build_method_handler`

`python`

<pre v-pre><code>build_method_handler(binding: MethodBinding) -&gt; ExtensionRequestHandler</code></pre>

<p v-pre>将一个 <code>MethodBinding</code> 包成一个低级请求处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a <code>MethodBinding</code> into a low-level request handler.</p></details>

<p v-pre>适配器执行 <code>protocol_versions</code> gating(拒绝其他版本作为 <code>METHOD_NOT_FOUND</code> )，因为 <code>add_request_handler</code> 无条件注册)，并绑定 FastMCP 请求上下文，以便处理器使用 <code>get_context()</code> , auty，和其他请求范围依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The adapter enforces <code>protocol_versions</code> gating (rejecting other versions as <code>METHOD_NOT_FOUND</code>, since <code>add_request_handler</code> registers unconditionally) and binds the FastMCP request context so the handler can use <code>get_context()</code>, auth, and other request-scoped dependencies.</p></details>

### `wrap_tool_call_interceptor`

`python`

<pre v-pre><code>wrap_tool_call_interceptor(extension: ServerExtension, call_next: Callable[[Any], Awaitable[Any]]) -&gt; Callable[[Any], Awaitable[Any]]</code></pre>

<p v-pre>折叠1扩展的 <code>intercept_tool_call</code> 环绕一个中间器件 <code>call_next</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fold one extension's <code>intercept_tool_call</code> around a middleware <code>call_next</code>.</p></details>

<p v-pre>返回的包装器是一 FastMCP <code>CallNext</code> :它手持经验证的 <code>tools/call</code> parms, FastMCP <code>Context</code> ，以及一个运行链条其余部分以及最后的工具体的零弧续作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The returned wrapper is a FastMCP <code>CallNext</code>: it hands the extension the validated <code>tools/call</code> params, the FastMCP <code>Context</code>, and a zero-arg continuation that runs the rest of the chain and, finally, the tool body.</p></details>

## 类

### `MethodBinding`

<p v-pre>新的请求方法用于扩展，例如： <code>tasks/get</code>.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A new request method an extension serves, e.g. <code>tasks/get</code>.</p></details>

<p v-pre><code>params_type</code> 在 <code>handler</code> 运行前验证即将到来的参数;它应该子类 <code>RequestParams</code> ，因此 <code>_meta</code> 解析一致。 <code>protocol_versions</code> ，设定时，将方法限制在这些线的版本——在任何其他版本上的请求被以 <code>METHOD_NOT_FOUND</code> 拒绝，镜像 spec's <code>(method, version)</code> 边界。 <code>None</code> (默认) 承认每个版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>params_type</code> validates incoming params before <code>handler</code> runs; it should subclass <code>RequestParams</code> so <code>_meta</code> parses uniformly. <code>protocol_versions</code>, when set, restricts the method to those wire versions — a request at any other version is rejected as <code>METHOD_NOT_FOUND</code>, mirroring the spec's <code>(method, version)</code> boundary. <code>None</code> (the default) admits every version.</p></details>

<p v-pre>扩展方法为添加剂： <code>method</code> 不得命名一个光谱定义的请求方法( <code>tools/call</code> , <code>completion/complete</code> ,. 绑定一个会默默地遮蔽服务器自己的操作器。 建筑部门也实施了这两个限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extension methods are additive: <code>method</code> must not name a spec-defined request method (<code>tools/call</code>, <code>completion/complete</code>, ...). Binding one would silently shadow the server's own handler. Both constraints are enforced at construction.</p></details>

### `ServerExtension`

<p v-pre>选入 FastMCP 服务器扩展的基类( SEP - 2133).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for an opt-in FastMCP server extension (SEP-2133).</p></details>

<p v-pre>子类，设置 <code>identifier</code> ，并取代适用的贡献方法。 每个方法都有默认，所以最小扩展只覆盖 <code>identifier</code> 和1个贡献。 <code>identifier</code> 在设定为类属性时，在子类定义时间验证，在注册时(涵盖 <code>__init__</code> 中指定的每层标识)再次验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclass, set <code>identifier</code>, and override the contribution methods that apply. Every method has a default, so a minimal extension overrides only <code>identifier</code> and one contribution. <code>identifier</code> is validated at subclass-definition time when set as a class attribute, and again at registration (which covers per-instance identifiers assigned in <code>__init__</code>).</p></details>

<p v-pre>与 <code>FastMCP.add_extension(...)</code> 注册一个实例，将扩展绑定到服务器上，这样 <code>self.server</code> , <code>intercept_tool_call</code> ，方法处理器可以达到 FastMCP - 水平构造。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register an instance with <code>FastMCP.add_extension(...)</code>, which binds the extension to the server so <code>self.server</code>, <code>intercept_tool_call</code>, and method handlers can reach FastMCP-level constructs.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `clone`

`python`

<pre v-pre><code>clone(self) -&gt; ServerExtension</code></pre>

<p v-pre>返回一个配置相同的无约束实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return an unbound instance with the same configuration.</p></details>

<p v-pre>自动注册克隆捆绑扩展，所以每个服务器都拥有它的实例。 默认的深复制实例属性并清除服务器绑定。 当扩展名拥有无法深复制或运行时状态应当重置的对象时，覆盖重建配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatic registration clones bundled extensions so each server owns its instance. The default deep-copies instance attributes and clears the server binding. Override to reconstruct configuration when the extension owns objects that cannot be deep-copied or runtime state that should be reset.</p></details>

#### `server`

`python`

<pre v-pre><code>server(self) -&gt; FastMCP</code></pre>

<p v-pre>FastMCP 服务器此扩展已注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP server this extension is registered on.</p></details>

<p v-pre>手提箱、拦截器和生命周期代码到达组件注册簿 <code>Context</code> ，并通过此处验证范围。 如果扩展未注册为 <code>FastMCP.add_extension()</code> ，则会提高。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handlers, interceptors, and lifespan code reach the component registry, <code>Context</code>, and auth scope through here. Raises if the extension has not been registered with <code>FastMCP.add_extension()</code>.</p></details>

#### `settings`

`python`

<pre v-pre><code>settings(self) -&gt; dict[str, Any]</code></pre>

<p v-pre>推广设置在 <code>capabilities.extensions[identifier]</code> 上广告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Per-extension settings advertised at <code>capabilities.extensions[identifier]</code>.</p></details>

<p v-pre>空的 dict( 默认) 广告扩展名没有设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An empty dict (the default) advertises the extension with no settings.</p></details>

#### `methods`

`python`

<pre v-pre><code>methods(self) -&gt; Sequence[MethodBinding]</code></pre>

<p v-pre>延长期限的新要求方法(附加)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>New request methods this extension serves (additive).</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AbstractAsyncContextManager[None]</code></pre>

<p v-pre>上下文管理器随服务器的生命周期输入，关闭时退出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A context manager entered with the server's lifespan, exited on shutdown.</p></details>

<p v-pre>默认：a no-op. 覆盖一个扩展站拥有的启动和停止资源(任务排队后端和工作进程，例如)。 每棵跑步树一次进入，在根部——一个挂载的孩子顺从根部，就像共享 Docket 一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default: a no-op. Override to start and stop resources an extension owns (a task-queue backend and worker, say). Entered once per runtime tree, at the root — a mounted child defers to the root, as the shared Docket does.</p></details>

#### `intercept_tool_call`

`python`

<pre v-pre><code>intercept_tool_call(self, params: CallToolRequestParams, context: Context, call_next: ToolCallContinuation) -&gt; ToolCallOutcome</code></pre>

<p v-pre>围场 <code>tools/call</code> . 默认：顺利通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap <code>tools/call</code>. Default: pass through unchanged.</p></details>

<p v-pre>运行于 FastMCP 中件链和工具体之前，因此是执行前的最后一道门。 覆盖以观察调用，短路(返回结果而不等待 <code>call_next</code> )，或通过( <code>return await call_next()</code> ). <code>params</code> 是经过验证的 <code>tools/call</code> params; <code>context</code> 是 FastMCP <code>Context</code> ，从中调用工具( <code>context.fastmcp.get_tool(params.name)</code> )，认证范围，服务器可以到达。 多个扩展巢与第一个注册的外层。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Runs after the FastMCP middleware chain and before the tool body, so it is the last gate before execution. Override to observe the call, to short-circuit (return a result without awaiting <code>call_next</code>), or to pass it through (<code>return await call_next()</code>). <code>params</code> is the validated <code>tools/call</code> params; <code>context</code> is the FastMCP <code>Context</code>, from which the tool being called (<code>context.fastmcp.get_tool(params.name)</code>), auth scope, and the server are reachable. Multiple extensions nest with the first-registered outermost.</p></details>

#### `client_settings`

`python`

<pre v-pre><code>client_settings(self, ctx: ServerRequestContext[Any, Any]) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>此扩展名的每个请求选择客户端所声明的设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This extension's per-request opt-in settings declared by the client.</p></details>

<p v-pre>读取请求的 <code>_meta</code> 客户端能力块。 当客户端选择请求的扩展名时返回已声明的设置 dict( 可能是空的)，或者当它没有这样做时返回 <code>None</code> 。 方便 <code>read_client_extension_settings(ctx, self.identifier)</code> (中文(简体) ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reads the request's <code>_meta</code> client-capabilities block. Returns the declared settings dict (possibly empty) when the client opted this extension in for the request, or <code>None</code> when it did not. Convenience for <code>read_client_extension_settings(ctx, self.identifier)</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
