---
title: "服务器扩展"
editLink: false
prev: false
next: false
outline: 2
---

# 服务器扩展

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/extensions.mdx) · [中文站对照](https://fastmcp.cn/servers/extensions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在服务器上添加协议特性而不取消框架。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add negotiated protocol features to a server without forking the framework.</p></details>

**引入版本**　4.0.0

<p v-pre>A MCP 扩展是一个生活在核心谱系以外的协议特征，由逆向DNA标识符命名，并谈判成为能力。 服务器广告它执行的扩展，客户端广告它理解的扩展。 谈判是每个请求：客户端在每一个请求的 <code>_meta</code> 中重复其扩展能力，因此处理者总是可以分辨调用者是否选择了这个特定调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An MCP extension is a protocol feature that lives outside the core spec, named by a reverse-DNS identifier and negotiated as a capability. A server advertises the extensions it implements, and a client advertises the ones it understands. That negotiation is per request: a client repeats its extension capabilities in every request's <code>_meta</code>, so a handler can always tell whether the caller opted in to this particular call.</p></details>

<p v-pre>尊重选择权是扩展的工作，而不是框架的工作。 FastMCP 广告显示你的能力和路径你的方法，但它不会过滤你的调用器，所以一个扩展，改变行为必须在它采取行动前检查。 下面的工具调用拦截器显示支票。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Honoring that opt-in is the extension's job, not the framework's. FastMCP advertises your capability and routes your methods, but it does not filter callers for you, so an extension that changes behavior must check before it acts. The tool-call interceptor below shows the check.</p></details>

<p v-pre>FastMCP 4使扩展为一等表面。 <code>FastMCP.add_extension()</code> 取一个能够发布一个能力广告，服务新请求方法，包装每个 <code>tools/call</code> ，拥有服务器生命资源的对象。 后台任务就是通过这种方式构建的，在您可用的同一公共界面上，所以交叉协议功能就变成了插件而不是改变 FastMCP 本身。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 makes extensions a first-class surface. <code>FastMCP.add_extension()</code> takes an object that can advertise a capability, serve new request methods, wrap every <code>tools/call</code>, and own resources for the life of the server. Background tasks are built this way, on the same public interface available to you, so a cross-cutting protocol feature becomes a plugin rather than a change to FastMCP itself.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre>供应商还可以将所需的组件捆绑起来。 将这些扩展自动添加或挂载到提供者选择加入此行为时，所以协议支持会与使用它组件一起旅行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers can also bundle the extensions their components need. Adding or mounting the provider registers those extensions automatically when they opt into that behavior, so the protocol support travels with the components that use it.</p></details>

[组件提供方概览](/mcp/fastmcp/servers/providers/overview)

## 写入扩展名

<p v-pre>子类 <code>ServerExtension</code> 并设置 <code>identifier</code> . 标识符必须带有一个 <code>vendor-prefix/name</code> 形式的逆DNS前缀，该表 FastMCP 在类定义时验证，因此一个畸形的一面立即失效，而不是在连接时间失效。 其他一切都是可选的：每个贡献法都有工作默认，有用的扩展往往只覆盖一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclass <code>ServerExtension</code> and set an <code>identifier</code>. The identifier must carry a reverse-DNS prefix in <code>vendor-prefix/name</code> form, which FastMCP validates when the class is defined, so a malformed one fails immediately rather than at connection time. Everything else is optional: each contribution method has a working default, and a useful extension often overrides just one.</p></details>

<p v-pre>注册扩展将其绑定在服务器上，并广告其能力。 只有在延期登记时才公布这种能力。 使用相同标识符的两种明确登记方式都是错误的;明确登记可以取代由供应商捆绑的扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registering the extension binds it to the server and advertises its capability. The capability is advertised only while the extension is registered. Two explicit registrations with the same identifier are an error; an explicit registration can replace a provider-bundled extension.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.extensions import ServerExtension&#10;&#10;&#10;class CallCounterExtension(ServerExtension):&#10;    identifier = "com.example/call-counter"&#10;&#10;    def __init__(self) -&gt; None:&#10;        self.count = 0&#10;&#10;&#10;mcp = FastMCP("Demo")&#10;mcp.add_extension(CallCounterExtension())</code></pre>

<p v-pre>服务器启动前的注册扩展。 生命周期过后加一个正在上升，因为延长的生命周期不能再运行，并且它会沉默的半活性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register extensions before the server starts. Adding one after the lifespan is running raises, because the extension's own lifespan could no longer run and it would end up silently half-active.</p></details>

<p v-pre>扩展通过 <code>self.server</code> 到达服务器的其余部分，这是它注册的 <code>FastMCP</code> 实例。 处理器和拦截器就是这样到达组件登记册、请求 <code>Context</code> 和经认证的调用器的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An extension reaches the rest of the server through <code>self.server</code>, which is the <code>FastMCP</code> instance it was registered on. That is how handlers and interceptors get at the component registry, the request <code>Context</code>, and the authenticated caller.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

## 广告设置

<p v-pre>一些扩展需要告诉客户端如何配置：大小限制，支持的模式，参数。 覆盖 <code>settings()</code> 将JSON的可串行命令还给它，它出现在线上，下面 <code>capabilities.extensions[identifier]</code> . 默认是空的dict，它广告扩展，没有附加设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some extensions need to tell the client how they are configured: a size limit, a supported mode, a flag. Override <code>settings()</code> to return a JSON-serializable dict, and it appears on the wire under <code>capabilities.extensions[identifier]</code>. The default is an empty dict, which advertises the extension with no settings attached.</p></details>

`python`

<pre v-pre><code>from typing import Any&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.extensions import ServerExtension&#10;&#10;&#10;class UploadExtension(ServerExtension):&#10;    identifier = "com.example/uploads"&#10;&#10;    def settings(self) -&gt; dict[str, Any]:&#10;        return {"maxBytes": 10_000_000, "resumable": True}&#10;&#10;&#10;mcp = FastMCP("Demo")&#10;mcp.add_extension(UploadExtension())</code></pre>

<p v-pre>客户端在阅读这些同时阅读能力本身，这样在发出单个调用之前就可以适应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A client reads these alongside the capability itself, so it can adapt before making a single call.</p></details>

## 提供者扩展

**引入版本**　4.1.0

<p v-pre>提供者可以将它的组件需要的扩展捆绑起来，因此添加提供者也可以使客户端使用的协议方法访问这些组件。 捆绑通过集合、命名空间、变换和挂载服务器跟踪供应商。 无需知道需要哪个扩展，您就可以组成一个提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A provider can bundle the extensions its components need, so adding the provider also enables the protocol methods clients use to access those components. The bundles follow providers through aggregates, namespaces, transforms, and mounted servers. You can compose a provider without knowing which extensions it needs.</p></details>

<p v-pre>扩展选择此行为与 <code>auto_register = True</code> ;默认为 <code>False</code> . 选择此选项用于扩展，其行为可以安全地适用于接收服务器的整个组件注册。 更改无关工具或启动基础设施的扩展，例如任务扩展，默认情况下会保留明确注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An extension opts into this behavior with <code>auto_register = True</code>; the default is <code>False</code>. Choose this for extensions whose behavior can safely apply to the receiving server's entire component registry. Extensions that change unrelated tools or start infrastructure, such as the tasks extension, stay explicitly registered by default.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre>一个提供者通过从 <code>required_extensions()</code> 返回来捆绑扩展实例。 每个接收服务器都会注册自己的副本，您可以配置该副本 <code>add_extension()</code> 。 使用同一标识的明确登记无论是在增加供应商之前还是之后，都优先。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A provider bundles extension instances by returning them from <code>required_extensions()</code>. Each receiving server registers its own copy, and you can configure that copy with <code>add_extension()</code>. An explicit registration with the same identifier takes precedence whether it happens before or after adding the provider.</p></details>

<p v-pre>在此示例中，挂载目录服务器会自动在父目录上注册其扩展。 父母为 <code>includeDetails=False</code> 做广告，而孩子为直接与之连接的客户端保留 <code>includeDetails=True</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In this example, mounting the catalog server automatically registers its extension on the parent. The parent advertises <code>includeDetails=False</code>, while the child keeps <code>includeDetails=True</code> for clients that connect to it directly.</p></details>

`python`

<pre v-pre><code>from collections.abc import Sequence&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.extensions import ServerExtension&#10;from fastmcp.server.providers import Provider&#10;&#10;&#10;class CatalogExtension(ServerExtension):&#10;    identifier = "com.example/catalog"&#10;    auto_register = True&#10;&#10;    def __init__(self, *, include_details: bool = True) -&gt; None:&#10;        self.include_details = include_details&#10;&#10;    def settings(self) -&gt; dict[str, bool]:&#10;        return {"includeDetails": self.include_details}&#10;&#10;&#10;class CatalogProvider(Provider):&#10;    def required_extensions(self) -&gt; Sequence[ServerExtension]:&#10;        return [CatalogExtension()]&#10;&#10;&#10;child = FastMCP("Catalog", providers=[CatalogProvider()])&#10;parent = FastMCP("Application")&#10;parent.mount(child)&#10;&#10;parent.add_extension(CatalogExtension(include_details=False))</code></pre>

### 配置

<p v-pre>扩展由他们的协议标识符识别，因此几个提供者可以共享一个注册。 在接收服务器上明确注册，可以控制所有这些供应商的扩展配置。 否则，第一个捆绑的事例就赢了。 FastMCP 当捆绑有不同的扩展类型或广告不同的设置时，每个标识符都会警告一次; 配置扩展符明确用于选择您想要的设置。 自动注册和明确优先级在调试级别上登录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extensions are identified by their protocol identifier, so several providers can share one registration. An explicit registration on the receiving server controls the extension's configuration for all of those providers. Otherwise the first bundled instance wins. FastMCP warns once per identifier when bundles have different extension types or advertise different settings; configure the extension explicitly to choose the settings you want. Automatic registrations and explicit precedence are logged at the debug level.</p></details>

### 服务器所有权

<p v-pre>接收服务器拥有所公布的能力和请求处理器。 当您挂载一个孩子时，父母的扩展显示父母的全部组件注册，包括挂载组件。 挂载的服务器既提供供应商捆绑，又提供其明确注册的扩展，允许自动注册。 自定义复合供应商应当按提供方顺序返还其孩子的捆绑; <code>AggregateProvider</code> , <code>FastMCPProvider</code> ，并转换已经转发的包装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The receiving server owns the advertised capability and request handlers. When you mount a child, the parent's extension sees the parent's full component registry, including the mounted components. Mounted servers contribute both provider bundles and their explicitly registered extensions that allow automatic registration. Custom composite providers should return their children's bundles in provider order; <code>AggregateProvider</code>, <code>FastMCPProvider</code>, and transform wrappers already forward them.</p></details>

<p v-pre>对于已推广的扩展，一个工具通过父机调用运行一次母机截取器。 骑马的儿童使用自己的拦截器进行独立请求和单独的节目通话。 延伸生命周期运行在运行时间树根部。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For propagated extensions, a tool call through the parent runs the parent's interceptor once. Mounted children use their own interceptor for standalone requests and separate programmatic calls. Extension lifespans run at the root of the runtime tree.</p></details>

<p v-pre>扩展使用 <code>clone()</code> 为每个接收服务器创建独立，无约束的示例。 默认的深复制实例属性并清除服务器绑定。 覆盖 <code>clone()</code> 重建配置，如果您的扩展名中包含无法复制的对象或启动新内容的运行时状态。 对每一项明确登记也使用单独的例子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extensions use <code>clone()</code> to create an independent, unbound instance for each receiving server. The default deep-copies instance attributes and clears the server binding. Override <code>clone()</code> to reconstruct configuration if your extension holds objects that cannot be copied or runtime state that should start fresh. Use a separate instance for each explicit registration as well.</p></details>

### 启动

<p v-pre>完成编组服务器，服务前需要新的扩展。 FastMCP 添加提供者时会注册捆绑，并在启动时，在根用户生命周期后和扩展生命周期开始前再次检查。 发现在安装过程中，将捆绑在了儿童身上或集合物上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Finish composing providers that need new extensions before serving. FastMCP registers bundles when you add a provider and checks again at startup, after the root's user lifespan and before extension lifespans begin. This discovers bundles added to mounted children or aggregates during that setup.</p></details>

<p v-pre>提供者的生命周期在延长生命周期之后。 在提供者生命周期期间和启动后，您可以添加其扩展已注册在根上的提供者，或者不需要扩展的提供者。 引入新的扩展提升 <code>RuntimeError</code> ，包括通过嵌套山和聚合物。 多个运行中的服务器共享的集合只有在每个服务器已经拥有扩展时才能接受捆绑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider lifespans run after extension lifespans. During provider lifespans and after startup, you can add providers whose extensions are already registered on the root, or providers that need no extensions. Introducing a new extension raises <code>RuntimeError</code>, including through nested mounts and aggregates. An aggregate shared by several running servers can accept a bundle only when every server already has its extensions.</p></details>

<p v-pre>如果捆绑的扩展未选择自动注册，在添加提供者之前在接收服务器上明确注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a bundled extension has not opted into automatic registration, register it explicitly on the receiving server before adding the provider.</p></details>

## 添加请求方法

<p v-pre>扩展可以服务于请求方法核心光谱没有定义。 返回一个 <code>MethodBinding</code> 从 <code>methods()</code> 命名电线方法， Pydantic 模型其参数验证对，操作器运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An extension can serve request methods the core spec does not define. Return a <code>MethodBinding</code> from <code>methods()</code> naming the wire method, the Pydantic model its params validate against, and the handler to run.</p></details>

<p v-pre>推广方法严格来说是添加剂。 装订像 <code>tools/call</code> 在构造时提出的光谱定义方法，因为这样做会默默地给服务器自己的处理器阴影。 要改变核心方法的行为方式，使用中间软件或下面的工具调用截击器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extension methods are strictly additive. Binding a spec-defined method like <code>tools/call</code> raises at construction, because doing so would silently shadow the server's own handler. To change how a core method behaves, use middleware or the tool-call interceptor below.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre>params模型应该分级 <code>RequestParams</code> ，因此 <code>_meta</code> 解析一致，处理器接收请求上下文和经验证的params.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The params model should subclass <code>RequestParams</code> so <code>_meta</code> parses uniformly, and the handler receives the request context and the validated params.</p></details>

`python`

<pre v-pre><code>from typing import Any&#10;&#10;from mcp.types import RequestParams&#10;from fastmcp.server.extensions import MethodBinding, ServerExtension&#10;&#10;&#10;class GetCallCountParams(RequestParams):&#10;    pass&#10;&#10;&#10;class CallCounterExtension(ServerExtension):&#10;    identifier = "com.example/call-counter"&#10;&#10;    def __init__(self) -&gt; None:&#10;        self.count = 0&#10;&#10;    def methods(self) -&gt; list[MethodBinding]:&#10;        return [&#10;            MethodBinding(&#10;                method="callCounter/get",&#10;                params_type=GetCallCountParams,&#10;                handler=self.get_count,&#10;            )&#10;        ]&#10;&#10;    async def get_count(self, ctx, params: GetCallCountParams) -&gt; dict[str, Any]:&#10;        return {"count": self.count}</code></pre>

<p v-pre>在捆绑上设置 <code>protocol_versions</code> 将方法限制在特定的线版，在任何其他版本上的请求被拒绝为 <code>METHOD_NOT_FOUND</code> . 留它未设，默认值，在每个版本上都服务于方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Setting <code>protocol_versions</code> on a binding restricts the method to specific wire versions, and a request at any other version is rejected as <code>METHOD_NOT_FOUND</code>. Leaving it unset, the default, serves the method on every version.</p></details>

## 拦截工具调用

<p v-pre>覆盖 <code>intercept_tool_call()</code> 以包装服务器手柄的每个 <code>tools/call</code> 。 截击器在后方运行 FastMCP 中件链，紧接工具体前，成为执行前的最后一个门。 等待 <code>call_next()</code> 让调用继续进行，或者返回一个结果而不等待短路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override <code>intercept_tool_call()</code> to wrap every <code>tools/call</code> the server handles. The interceptor runs after the FastMCP middleware chain and immediately before the tool body, making it the last gate before execution. Await <code>call_next()</code> to let the call proceed, or return a result without awaiting it to short-circuit.</p></details>

<p v-pre>拦截者会为从未公布你延期的客户跑步 FastMCP 无法为您打开此门，所以一个截取器改变调用者得到的回击，必须首先确认调用者选择了进来。 <code>context.client_extension_settings(identifier)</code> 返回客户端为此请求声明的设置，或者 <code>None</code> 当它宣布无任何条件时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Interceptors run for clients that never advertised your extension as well. FastMCP does not gate this for you, so an interceptor that changes what the caller gets back must first confirm the caller opted in. <code>context.client_extension_settings(identifier)</code> returns the settings the client declared for this request, or <code>None</code> when it declared nothing.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.extensions import ServerExtension&#10;&#10;&#10;class CallCounterExtension(ServerExtension):&#10;    identifier = "com.example/call-counter"&#10;&#10;    def __init__(self) -&gt; None:&#10;        self.count = 0&#10;&#10;    async def intercept_tool_call(self, params, context, call_next):&#10;        if context.client_extension_settings(self.identifier) is None:&#10;            return await call_next()&#10;        self.count += 1&#10;        return await call_next()&#10;&#10;&#10;mcp = FastMCP("Demo")&#10;mcp.add_extension(CallCounterExtension())</code></pre>

<p v-pre>计数是无害的无论哪种方式，所以这个例子传递未知的调用者直接通过。 检查变得至关重要，因为拦截器短路瞬间：将一个扩展特定结果还给从未谈判过扩展的客户，而客户却将它视为无法理解的形状。 请求方法有相同的要求， <code>self.client_settings(ctx)</code> 是处理器内部的等效方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Counting is harmless either way, so this example passes unaware callers straight through. The check becomes essential the moment an interceptor short-circuits: returning an extension-specific result to a client that never negotiated the extension hands it a shape it has no way to understand. Request methods have the same requirement, and <code>self.client_settings(ctx)</code> is the equivalent inside a handler.</p></details>

<p v-pre><code>params</code> 持有经验证的 <code>tools/call</code> 参数， <code>context</code> 是 FastMCP <code>Context</code> ，因此被引用的工具可以与auth scope和服务器本身一起达到 <code>await context.fastmcp.get_tool(params.name)</code> . 数个扩展拦截时，它们与第一个注册的外层者筑巢。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>params</code> holds the validated <code>tools/call</code> params, and <code>context</code> is the FastMCP <code>Context</code>, so the tool being invoked is reachable as <code>await context.fastmcp.get_tool(params.name)</code> along with auth scope and the server itself. When several extensions intercept, they nest with the first-registered outermost.</p></details>

<p v-pre>通常要观察或修改请求时，到达中间软件;当行为属于谈判能力时，到达拦截器，并且只应在该扩展注册时存在。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reach for middleware when you want to observe or modify requests generally; reach for an interceptor when the behavior belongs to a negotiated capability and should exist only while that extension is registered.</p></details>

## 拥有资源

<p v-pre>拥有一个生命周期的某个东西的扩展，如连接池或背景工作进程，可以覆盖 <code>lifespan()</code> 以返回一个Aync上下文管理器。 FastMCP 输入时会使用服务器自身的生命周期，并在关闭时退出，因此设置和撕裂会停留在需要他们的扩展处，而不是泄露到应用程序的启动代码中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An extension that owns something with a lifecycle, such as a connection pool or a background worker, overrides <code>lifespan()</code> to return an async context manager. FastMCP enters it with the server's own lifespan and exits it on shutdown, so setup and teardown stay with the extension that needs them rather than leaking into the application's startup code.</p></details>

[生命周期](/mcp/fastmcp/servers/lifespan)

<p v-pre>生命周期每棵运行时间树一次，在根部。 根服务器拥有电线，因此其注册的扩展广告发布能力和答题方法。 自动注册扩展以挂载方式在根上单独显示;在您实际运行的服务器上注册其他扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The lifespan is entered once per runtime tree, at the root. The root server owns the wire, so its registered extensions advertise capabilities and answer methods. Auto-registerable extensions propagate through mounts as separate instances on the root; register other extensions on the server you actually run.</p></details>

## 客户扩展

<p v-pre>延期的客户半部分就是谈判的两面性。 传 <code>ClientExtension</code> 例至 <code>Client(extensions=...)</code> ，每个例贡献其能力广告，结果主张，以及其通知对基础会话具有约束力。 一项声称 <code>call_tool</code> 的结果随后通过拥有该结果的扩展以透明的方式得到解决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client half of an extension is what makes negotiation two-sided. Pass <code>ClientExtension</code> instances to <code>Client(extensions=...)</code> and each contributes its capability advertisement, its result claims, and its notification bindings to the underlying session. A claimed <code>call_tool</code> result is then resolved transparently through the extension that owns it.</p></details>

<p v-pre>当一个客户端只需要说它理解一个扩展，而不为此实施行为时， <code>advertise()</code> 制作了一个只发布广告的条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client needs only to say it understands an extension, without implementing behavior for it, <code>advertise()</code> produces an advertise-only entry.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from mcp.client import advertise&#10;&#10;client = Client(&#10;    "https://example.com/mcp",&#10;    extensions=[advertise("com.example/uploads", {"maxBytes": 10_000_000})],&#10;)</code></pre>

<p v-pre>广告只包含您真正支持的内容：广告中声称有线兼容性，并声称您尚未执行的扩展名，请服务器使用您无法回答的功能。 任何行为，构建真正的扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Advertise only what you genuinely support: the advertisement asserts wire compatibility, and claiming an extension you have not implemented invites the server to use a feature you cannot answer. For anything behavioral, construct the real extension instead.</p></details>

<p v-pre>声称的结果形状是一个现代-protocol特性，并保持对遗留连接的惰性，因此一个扩展-意识客户端仍然可以安全地指向一个较老的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claimed result shapes are a modern-protocol feature and stay inert on a legacy connection, so an extension-aware client is still safe to point at an older server.</p></details>

## 包装扩展

<p v-pre>FastMCP 自己的扩展会遵循一个形状，而一个第三方扩展会随之而来，会觉得用户熟悉。 包船 a <code>ServerExtension</code> 子类，a <code>ClientExtension</code> 子类，以及客户端的帮助者作为平面函数，将一个 <code>Client</code> 作为他们的第一个参数，列表式的帮助者也得到一个 <code>_mcp</code> - 后缀的变体，返回原始协议结果，方式 <code>Client.list_tools_mcp()</code> . 用户将服务器半开 <code>add_extension()</code> 除非扩展安全自动注册，扩展定义其组件所需的任何标记，作为扩展上的装饰器或某个组件上的选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's own extensions follow one shape, and a third-party extension that follows it will feel familiar to users. A package ships a <code>ServerExtension</code> subclass, a <code>ClientExtension</code> subclass, and client helpers as plain functions that take a <code>Client</code> as their first argument, and list-style helpers also get an <code>_mcp</code>-suffixed variant that returns the raw protocol result, the way <code>Client.list_tools_mcp()</code> does. Users turn the server half on with <code>add_extension()</code> unless the extension is safe to register automatically, and the extension defines whatever marker its components need, as a decorator on the extension or an option on a component.</p></details>

<table v-pre><tbody><tr><th></th><th>任务</th><th>活动</th><th>技能</th></tr><tr><td>软件包</td><td><code>fastmcp-tasks</code></td><td><code>fastmcp-events</code></td><td>内置</td></tr><tr><td>服务器半</td><td><code>TasksExtension</code> ，加上 <code>add_extension()</code></td><td><code>EventsExtension</code> ，加上 <code>add_extension()</code></td><td><code>SkillsExtension</code> ，由任何技能提供者注册。</td></tr><tr><td>标记组件</td><td><code>task=True</code> 在一个工具上</td><td><code>@events.event(...)</code> 在模型上</td><td>添加一个技能提供者</td></tr><tr><td>客户一半</td><td><code>TasksClientExtension</code> ，导入时启用</td><td><code>EventsClientExtension</code></td><td><code>SkillsClientExtension</code></td></tr><tr><td>客户助手</td><td><code>call_tool_task(client, ...)</code></td><td><code>list_events(client)</code>, <code>subscribe_events(client, ...)</code></td><td><code>client.list_skills()</code>, <code>client.read_skill(...)</code></td></tr></tbody></table>

<p v-pre>技能是客户一方的一个例外。 它在内部 FastMCP ，因此它的帮助者是 <code>Client</code> 方法，而不是在单独的包件中发挥作用。 其自己的包中的扩展不能在不知悉 FastMCP 的情况下将方法添加到 <code>Client</code> ，这就是其他功能使用的原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Skills is the one exception on the client side. It ships inside FastMCP, so its helpers are <code>Client</code> methods rather than functions in a separate package. An extension in its own package can't add methods to <code>Client</code> without FastMCP knowing about it, which is why the rest use functions.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
