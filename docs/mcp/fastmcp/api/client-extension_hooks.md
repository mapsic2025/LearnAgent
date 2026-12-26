---
title: "fastmcp.client.extension_hooks"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.extension_hooks

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-extension_hooks.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-extension_hooks)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 的注册 - 内部客户端扩展( SEP - 2133).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registry for FastMCP-internal client extensions (SEP-2133).</p></details>

<p v-pre>核心船客户线用于选择的扩展，但不扩展自己的。 伴件包 ( <code>fastmcp-tasks</code> ) 提供一个在包导入后自动将 <code>Client</code> 折叠的扩展——因此一个使用任务(导入 <code>fastmcp_tasks</code> 为 <code>call_tool_task</code> ，或注册服务器扩展)的调用器在不传递任何信息的情况下，可以得到透明的客户端任务支持 – per <code>Client</code> . 包不能伸进核心的 <code>Client</code> 构造器，因此核心会暴露这个钩子：包在导入时会注册一个工厂， <code>Client</code> 将工厂的扩展线与用户自己的连接起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Core ships the client wiring for opt-in extensions but no extension of its own. A companion package (<code>fastmcp-tasks</code>) provides an extension the <code>Client</code> folds in automatically once the package is imported — so a caller that uses tasks (importing <code>fastmcp_tasks</code> for <code>call_tool_task</code>, or to register the server extension) gets transparent client task support without passing anything per <code>Client</code>. The package cannot reach into core's <code>Client</code> constructor, so core exposes this hook instead: the package registers a factory on import, and <code>Client</code> folds the factory's extension in alongside the user's own.</p></details>

<p v-pre>这映射了服务器侧 <code>set_background_context_factory</code> 钩：核心宣布扩展点，任务包填充。 任务支持是选择进入的—— <code>fastmcp_tasks</code> 未导入的注册是空的， <code>Client</code> 行为完全像核心一样单独，因此一个平面 <code>from fastmcp import Client</code> 从来不广告任务能力，服务器也从来不将它的调用作为任务运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This mirrors the server-side <code>set_background_context_factory</code> hook: core declares the extension point, the tasks package fills it. Task support is opt-in — with <code>fastmcp_tasks</code> unimported the registry is empty and <code>Client</code> behaves exactly as core alone, so a plain <code>from fastmcp import Client</code> never advertises the tasks capability and the server never runs its calls as tasks.</p></details>

<p v-pre>工厂接收客户端的引出回调(因此任务解答者可以回答任务输入提示)，并返回一个 <code>ClientExtension</code> 以注册，或 <code>None</code> 以不为这个客户端贡献任何贡献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A factory receives the client's elicitation callback (so a task resolver can answer in-task input prompts) and returns a <code>ClientExtension</code> to register, or <code>None</code> to contribute nothing for this client.</p></details>

## 函数

### `register_internal_client_extension_factory`

`python`

<pre v-pre><code>register_internal_client_extension_factory(factory: InternalClientExtensionFactory) -&gt; None</code></pre>

<p v-pre>注册一个工厂，其延伸部分每 <code>Client</code> 自动折叠。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a factory whose extension every <code>Client</code> folds in automatically.</p></details>

<p v-pre>同上：两次注册同一工厂对象是无操作的，因此一个包多次导入并不重复注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Idempotent: registering the same factory object twice is a no-op, so a package importing more than once does not double-register.</p></details>

### `build_internal_client_extensions`

`python`

<pre v-pre><code>build_internal_client_extensions(elicitation_callback: ElicitationFnT | None) -&gt; list[ClientExtension]</code></pre>

<p v-pre>构建内部扩展以折叠成一个 <code>Client</code> 正在建设中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build the internal extensions to fold into a <code>Client</code> under construction.</p></details>

<p v-pre>每个注册工厂都与客户端的召回(reasonation recall)一起被援引;返回的工厂 <code>None</code> 没有任何贡献。 当没有伴件包注册工厂时空(平面核心，或 <code>fastmcp_tasks</code> 未导入).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each registered factory is invoked with the client's elicitation callback; factories that return <code>None</code> contribute nothing. Empty when no companion package has registered a factory (plain core, or <code>fastmcp_tasks</code> unimported).</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
