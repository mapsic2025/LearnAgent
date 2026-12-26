---
title: "fastmcp.tools.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.tools.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-tools-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-tools-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于 fastmcp.tools.base 模块的API 参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.tools.base module.</p></details>

## 函数

### `default_serializer`

`python`

<pre v-pre><code>default_serializer(data: Any) -&gt; str</code></pre>

## 类

### `ToolResult`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_mcp_result`

`python`

<pre v-pre><code>from_mcp_result(cls, result: CallToolResult) -&gt; ToolResult</code></pre>

<p v-pre>包好协议结果，同时保留其准确的线性表示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a protocol result while preserving its exact wire representation.</p></details>

#### `to_mcp_result`

`python`

<pre v-pre><code>to_mcp_result(self) -&gt; list[ContentBlock] | tuple[list[ContentBlock], dict[str, Any]] | CallToolResult</code></pre>

### `RawStructuredToolResult`

<p v-pre>结构值不需要是对象的近似结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A proxied result whose structured value need not be an object.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_result`

`python`

<pre v-pre><code>to_mcp_result(self) -&gt; CallToolResult</code></pre>

### `InputRequiredToolResult`

<p v-pre>单倍径赛段全结果( SEP - 2322).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The full result of a single multi-round-trip leg (SEP-2322).</p></details>

<p v-pre>协议是无状态的：每个MRTR腿是一个完整的请求 – 响应周期。 当一个守护工具从它的体内返回一个 <code>InputRequiredResult</code> 以请求客户端输入时，这个请求是这个工具调用的*合法结果*——不是暂停，也不是错误，也不是第三个控制流结果。 FastMCP 将其包在这个 <code>ToolResult</code> 子类中，这样它就能够作为普通的返回值流过中件链： <code>call_next(...)</code> 返回它，默认的中件通常在腿上完成，中件作者可以用简单的 <code>isinstance(result, InputRequiredToolResult)</code> 检查来识别一个请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The protocol is stateless: each MRTR leg is a complete request→response cycle. When a guard tool returns an <code>InputRequiredResult</code> from its body to ask the client for input, that ask is the *legitimate result* of this tool call — not a pause, not an error, not a third control-flow outcome. FastMCP wraps it in this <code>ToolResult</code> subclass so it flows through the middleware chain as an ordinary return value: <code>call_next(...)</code> returns it, default middleware completes normally on the leg, and middleware authors can identify an ask with a simple <code>isinstance(result, InputRequiredToolResult)</code> check.</p></details>

<p v-pre>变体：包 <code>InputRequiredResult</code> 从未被串联为工具内容。 <code>content</code> 总是空的;电线处理器( <code>_on_call_tool</code> )读作 <code>.input_required</code> ，然后作为 <code>input_required</code> 的结果返回跑者。 勿读此子类 <code>.content</code> / <code>.structured_content</code> ——它们一无所有。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Invariant: the wrapped <code>InputRequiredResult</code> is never serialized as tool content. <code>content</code> is always empty; the wire handler (<code>_on_call_tool</code>) reads <code>.input_required</code> and returns it to the runner as the <code>input_required</code> result. Do not read <code>.content</code> / <code>.structured_content</code> on this subclass — they carry nothing.</p></details>

### `Tool`

<p v-pre>内部工具注册信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Internal tool registration info.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_tool`

`python`

<pre v-pre><code>to_mcp_tool(self, **overrides: Any) -&gt; MCPTool</code></pre>

<p v-pre>将 FastMCP 工具转换为 MCP 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert the FastMCP tool to an MCP tool.</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any]) -&gt; FunctionTool</code></pre>

<p v-pre>从函数创建工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a Tool from a function.</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, arguments: dict[str, Any]) -&gt; ToolResult</code></pre>

<p v-pre>以参数运行工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the tool with arguments.</p></details>

<p v-pre>这种方法在基工具类中未实施，必须由子类实施。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method is not implemented in the base Tool class and must be implemented by subclasses.</p></details>

<p v-pre><code>run()</code> 可以返回ContentBlocks的列表，或Tuple of(ContentBlocks列表，结构输出的dict).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>run()</code> can EITHER return a list of ContentBlocks, or a tuple of (list of ContentBlocks, dict of structured output).</p></details>

<p v-pre>一个请求客户端输入( SEP -2322多回合)的工具通过从消息体返回 <code>InputRequiredResult</code> 来进行; 运行机械将包装在一个 <code>InputRequiredToolResult</code> ——一个 <code>ToolResult</code> 子类中——因此它停留在所申报的 <code>ToolResult</code> 结果类型内，并作为普通结果通过中件链流(见 <code>FunctionTool.run</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool that requests client input (SEP-2322 multi-round-trip) does so by returning an <code>InputRequiredResult</code> from its body; the run machinery wraps that in an <code>InputRequiredToolResult</code> — a <code>ToolResult</code> subclass — so it stays inside the declared <code>ToolResult</code> result type and flows through the middleware chain as an ordinary result (see <code>FunctionTool.run</code>).</p></details>

#### `convert_result`

`python`

<pre v-pre><code>convert_result(self, raw_value: Any) -&gt; ToolResult</code></pre>

<p v-pre>将原始结果转换为工具Result。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert a raw result to ToolResult.</p></details>

<p v-pre>处理工具Result通过，并使用工具的属性(output_schema)转换原始值，以进行适当的转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles ToolResult passthrough and converts raw values using the tool's attributes (output_schema) for proper conversion.</p></details>

#### `from_tool`

`python`

<pre v-pre><code>from_tool(cls, tool: Tool | Callable[..., Any]) -&gt; TransformedTool</code></pre>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
