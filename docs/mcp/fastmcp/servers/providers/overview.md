---
title: "组件提供方概览"
editLink: false
prev: false
next: false
outline: 2
---

# 组件提供方概览

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/providers/overview.mdx) · [中文站对照](https://fastmcp.cn/servers/providers/overview)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 来源工具、资源和提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How FastMCP sources tools, resources, and prompts</p></details>

**引入版本**　3.0.0

<p v-pre>每台 FastMCP 服务器都有一个或多个组件提供者。 提供商是工具、资源和提示的来源—— 使客户获得组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every FastMCP server has one or more component providers. A provider is a source of tools, resources, and prompts - it's what makes components available to clients.</p></details>

## 提供商是什么?

<p v-pre>当一个客户端连接到您的服务器并询问"你有什么工具?", FastMCP 询问每个提供者，询问并结合结果。 当客户端调用特定工具时， FastMCP 发现哪个提供者有它，并授权调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client connects to your server and asks "what tools do you have?", FastMCP asks each provider that question and combines the results. When a client calls a specific tool, FastMCP finds which provider has it and delegates the call.</p></details>

<p v-pre>你已经在利用供应商了 当您写 <code>@mcp.tool</code> 时，您正在为您的服务器添加一个工具 <code>LocalProvider</code> - 即默认的提供者，将您定义的组件直接存储在代码中。 你只是不用为简单的服务器考虑它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You're already using providers. When you write <code>@mcp.tool</code>, you're adding a tool to your server's <code>LocalProvider</code> - the default provider that stores components you define directly in code. You just don't have to think about it for simple servers.</p></details>

<p v-pre>当您的组件来自多个来源时，供应商变得重要：另一个 FastMCP 服务器包含，一个远程 MCP 服务器到代理服务器，或者一个工具被动态定义的数据库。 每个来源都有自己的供应商， FastMCP 都问他们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers become important when your components come from multiple sources: another FastMCP server to include, a remote MCP server to proxy, or a database where tools are defined dynamically. Each source gets its own provider, and FastMCP queries them all.</p></details>

## 为什么是供应商?

<p v-pre>提供者抽象解决了一个共同的问题：随着服务器的成长，你需要组织多个源的组件而不将所有东西都拼凑在一起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider abstraction solves a common problem: as servers grow, you need to organize components across multiple sources without tangling everything together.</p></details>

<p v-pre>组成：将大型服务器打碎为焦模块。 一个"天候"服务器和一个"日历"服务器可以各自独立开发，然后挂载到主服务器中。 每个挂载服务器都变成了一个 <code>FastMCPProvider</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Composition: Break a large server into focused modules. A "weather" server and a "calendar" server can each be developed independently, then mounted into a main server. Each mounted server becomes a <code>FastMCPProvider</code>.</p></details>

<p v-pre>代理：通过您的本地服务器提供远程 MCP 服务器。 可能你正在连接传输(从HTTP到本地 stdio )，或者聚合多个后端。 远程连接变为 <code>ProxyProvider</code> 例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Proxying: Expose a remote MCP server through your local server. Maybe you're bridging transports (remote HTTP to local stdio) or aggregating multiple backends. Remote connections become <code>ProxyProvider</code> instances.</p></details>

<p v-pre>动态源：从数据库中装入工具，从一个 OpenAPI spec生成，或者根据用户权限创建。 自定义提供者让组件来自任何地方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dynamic sources: Load tools from a database, generate them from an OpenAPI spec, or create them based on user permissions. Custom providers let components come from anywhere.</p></details>

## 内建供应商

<p v-pre>FastMCP 包括常见模式的提供者：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP includes providers for common patterns:</p></details>

<table v-pre><tbody><tr><th>供应商</th><th>做什麽?</th><th>如何用着呢</th></tr><tr><td><code>LocalProvider</code></td><td>存储代码中定义的组件</td><td><code>@mcp.tool</code>, <code>mcp.add_tool()</code></td></tr><tr><td><code>FastMCPProvider</code></td><td>包换一个 FastMCP 服务器</td><td><code>mcp.mount(server)</code></td></tr><tr><td><code>ProxyProvider</code></td><td>连接到远程 MCP 服务器</td><td><code>create_proxy(client)</code></td></tr></tbody></table>

<p v-pre>大多数用户只与 <code>LocalProvider</code> (通过装饰)互动，偶尔会挂载或代理其他服务器。 供养者抽象化在需要之前，始终隐匿。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most users only interact with <code>LocalProvider</code> (through decorators) and occasionally mount or proxy other servers. The provider abstraction stays invisible until you need it.</p></details>

## 变换

<p v-pre>变换在从提供者流向客户端时修改组件。 每次变换都坐落在一个链条中，在传递查询和修改结果之前，先截取查询和修改结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms modify components as they flow from providers to clients. Each transform sits in a chain, intercepting queries and modifying results before passing them along.</p></details>

[转换机制概览](/mcp/fastmcp/servers/transforms/transforms)

<table v-pre><tbody><tr><th>变形</th><th>用途</th></tr><tr><td><code>Namespace</code></td><td>避免冲突的前缀名称</td></tr><tr><td><code>ToolTransform</code></td><td>修改工具计划( 重命名、 描述、 参数)</td></tr></tbody></table>

<p v-pre>最常用的用途是命名间隔挂载服务器，以防止名称碰撞。 当您调用 <code>mount(server, namespace="api")</code> , FastMCP 时，会自动创建一个 <code>Namespace</code> 变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most common use is namespacing mounted servers to prevent name collisions. When you call <code>mount(server, namespace="api")</code>, FastMCP creates a <code>Namespace</code> transform automatically.</p></details>

<p v-pre>变形可以添加到单个提供者(只影响该源)或服务器本身(影响所有组件)中。 见变形金刚全照。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms can be added to individual providers (affecting just that source) or to the server itself (affecting all components). See Transforms for the full picture.</p></details>

[转换机制概览](/mcp/fastmcp/servers/transforms/transforms)

## 提供方订单

<p v-pre>当客户端按名称或URI请求组件时， FastMCP 查询提供者，并返回拥有该组件的提供者之间最高的匹配版本。 对于未转录的组件，或者对具有等版本的组件，供应商注册令是解绑符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client requests a component by name or URI, FastMCP queries providers and returns the highest matching version across the providers that have it. For unversioned components, or for components with equal versions, provider registration order is the tie-breaker.</p></details>

<p v-pre><code>LocalProvider</code> 总是先注册，因此您自定义的装饰部件优先于来自挂载或代理提供者的等效版本组件。 其他提供者按您添加的顺序注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>LocalProvider</code> is always registered first, so your decorator-defined components take precedence over equal-version components from mounted or proxied providers. Additional providers are registered in the order you add them.</p></details>

## 何时关心供应商

<p v-pre>如果你正在用装饰器建造一个简单的服务器，那么可以完全忽略提供者。 只要使用 <code>@mcp.tool</code> , <code>@mcp.resource</code> , <code>@mcp.prompt</code> - FastMCP 处理其余。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can ignore providers entirely if you're building a simple server with decorators. Just use <code>@mcp.tool</code>, <code>@mcp.resource</code>, and <code>@mcp.prompt</code> - FastMCP handles the rest.</p></details>

<p v-pre>想要了解提供者时学习信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn about providers when you want to:</p></details>

<p v-pre>- 将另一台服务器挂到你的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Mount another server into yours</p></details>

[组合服务器](/mcp/fastmcp/servers/composition)

<p v-pre>- 代用远程服务器通过您的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Proxy a remote server through yours</p></details>

[MCP 代理提供方](/mcp/fastmcp/servers/providers/proxy)

<p v-pre>- 部件的可见性控制状态</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Control visibility state of components</p></details>

[组件可见性](/mcp/fastmcp/servers/visibility)

<p v-pre>- 建立动态源，如数据库支持的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Build dynamic sources like database-backed tools</p></details>

[自定义提供方](/mcp/fastmcp/servers/providers/custom)

<p v-pre>- 转换组件，使其命名空间、重命名或修改</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transform components to namespace, rename, or modify them</p></details>

[转换机制概览](/mcp/fastmcp/servers/transforms/transforms)

<p v-pre>已经使用的装饰器本身是提供方： <code>LocalProvider</code> 是背 <code>@mcp.tool</code> 及其兄弟姐妹的背面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The decorators you already use are themselves a provider: <code>LocalProvider</code> is what backs <code>@mcp.tool</code> and its siblings.</p></details>

[本地提供方](/mcp/fastmcp/servers/providers/local)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
