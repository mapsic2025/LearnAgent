---
title: "fastmcp.tools.function_tool"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.tools.function_tool

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-tools-function_tool.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-tools-function_tool)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>独立@tool 装饰器 for FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone @tool decorator for FastMCP.</p></details>

## 函数

### `tool`

`python`

<pre v-pre><code>tool(name_or_fn: str | Callable[..., Any] | None = None) -&gt; Any</code></pre>

<p v-pre>独立装饰器将一个函数标记为 MCP 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone decorator to mark a function as an MCP tool.</p></details>

<p v-pre>返回带有元数据的原始函数。 使用mcp.add_tool () 的服务器注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the original function with metadata attached. Register with a server using mcp.add_tool().</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>run_in_thread</code> :只应用同步工具函数。 当True( 默认) 时，同步函数会被发送到一个工作线程，这样它不会阻断事件循环。 设定为 False 以运行事件环线上的函数内含——用于有线条亲和性的库(例如。 Windows COM通过 <code>uiautomation</code> / <code>comtypes</code> / <code>pywin32</code> , <code>tkinter</code> ，一些GPU/驱动器绑定。 忽略了自动同步函数。 无法与 <code>timeout</code> 合并到同步函数\:内线调用没有取消检查站，所以超时会是一个沉默的不开放。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_in_thread</code>: Applies to sync tool functions only. When True (default), the sync function is dispatched to a worker thread so it does not block the event loop. Set to False to run the function inline on the event loop thread — useful for libraries with thread affinity (e.g. Windows COM via <code>uiautomation</code>/<code>comtypes</code>/<code>pywin32</code>, <code>tkinter</code>, some GPU/driver bindings). Ignored for async functions. Cannot be combined with <code>timeout</code> on a sync function\: inline calls have no cancellation checkpoints, so the timeout would be a silent no-op.</p></details>

## 类

### `DecoratedTool`

<p v-pre>以@table 装饰函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for functions decorated with @tool.</p></details>

### `ToolMeta`

<p v-pre>元数据附于由@tool 装饰器创建的函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata attached to functions by the @tool decorator.</p></details>

### `FunctionTool`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any]) -&gt; FunctionTool</code></pre>

<p v-pre>从函数创建函数工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FunctionTool from a function.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :要包扎的功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: The function to wrap</p></details>

<p v-pre>- <code>metadata</code> :具有全部配置的 ToolMeta 对象。 如果提供，则不得通过个别参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>metadata</code>: ToolMeta object with all configuration. If provided, individual parameters must not be passed.</p></details>

<p v-pre>- <code>name, title, etc.</code> : 向后兼容性的个人参数。 无法与元数据参数一起使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name, title, etc.</code>: Individual parameters for backwards compatibility. Cannot be used together with metadata parameter.</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, arguments: dict[str, Any]) -&gt; ToolResult</code></pre>

<p v-pre>以参数运行工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the tool with arguments.</p></details>

<p v-pre>一个工具体可能返回一个 <code>InputRequiredResult</code> ( SEP - 2322)，以请求客户端输入。 在无状态的多轮串行协议下，询问是这条腿的全部结果，因此它被包在一个 <code>InputRequiredToolResult</code> (a <code>ToolResult</code> 子类)中，而不是作为内容序列;询问作为普通结果通过中件链流，线处理器将其还给客户端未修改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool body may return an <code>InputRequiredResult</code> (SEP-2322) to ask the client for input. Under the stateless multi-round-trip protocol that ask is the full result of this leg, so it is wrapped in an <code>InputRequiredToolResult</code> (a <code>ToolResult</code> subclass) rather than serialized as content; the ask flows through the middleware chain as an ordinary result and the wire handler returns it to the client unmodified.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
