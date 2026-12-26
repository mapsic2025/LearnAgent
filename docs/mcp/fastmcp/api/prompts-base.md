---
title: "fastmcp.prompts.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.prompts.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-prompts-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-prompts-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>基础课为 FastMCP 提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base classes for FastMCP prompts.</p></details>

## 类

### `Message`

<p v-pre>自动序列化的快速消息的包装器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrapper for prompt message with auto-serialization.</p></details>

<p v-pre>接受任何内容 - 字符串和 MCP 内容块(TextContent, ImageContent, AudioContent, ResourcesLink, Embededed Request) 传递到没有改变的，其他类型(dit, list, BaseModel)是JSON- 串行化到文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts any content - strings and MCP content blocks (TextContent, ImageContent, AudioContent, ResourceLink, EmbeddedResource) pass through unchanged, other types (dict, list, BaseModel) are JSON-serialized to text.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_prompt_message`

`python`

<pre v-pre><code>to_mcp_prompt_message(self) -&gt; PromptMessage</code></pre>

<p v-pre>转换为 MCP ExpressMessage.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert to MCP PromptMessage.</p></details>

### `PromptArgument`

<p v-pre>一种可以传递给一个快速的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An argument that can be passed to a prompt.</p></details>

### `PromptResult`

<p v-pre>用于快速渲染的光学结果类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Canonical result type for prompt rendering.</p></details>

<p v-pre>对迅速答复提供明确的控制：在信息和结果层面的多个信息、作用和元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides explicit control over prompt responses: multiple messages, roles, and metadata at both the message and result level.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_prompt_result`

`python`

<pre v-pre><code>to_mcp_prompt_result(self) -&gt; GetPromptResult</code></pre>

<p v-pre>转换为 MCP GetPromptResult.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert to MCP GetPromptResult.</p></details>

### `InputRequiredPromptResult`

<p v-pre>单倍径快速腿的全部结果( SEP - 2322).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The full result of a single multi-round-trip prompt leg (SEP-2322).</p></details>

<p v-pre><code>InputRequiredResult</code> 是一种结果类型，而不是 <code>tools/call</code> 特征：任何请求都可能解决为之一。 当一个迅速从它的体内返回一个 <code>InputRequiredResult</code> ，要求客户端输入，这个要求是这个 <code>prompts/get</code> 的合法结果——所以 FastMCP 把它包在这个 <code>PromptResult</code> 子类中，镜像 <code>InputRequiredToolResult</code> ，它作为普通的返回值通过中间软件链流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>InputRequiredResult</code> is a result type, not a <code>tools/call</code> feature: any request may resolve to one. When a prompt returns an <code>InputRequiredResult</code> from its body to ask the client for input, that ask is the legitimate result of this <code>prompts/get</code> — so FastMCP wraps it in this <code>PromptResult</code> subclass, mirroring <code>InputRequiredToolResult</code>, and it flows through the middleware chain as an ordinary return value.</p></details>

<p v-pre>变异：包 <code>InputRequiredResult</code> 从未作为即时消息来渲染。 <code>messages</code> 总是空的;电线处理器( <code>_on_get_prompt</code> )读 <code>.input_required</code> ，然后返回跑者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Invariant: the wrapped <code>InputRequiredResult</code> is never rendered as prompt messages. <code>messages</code> is always empty; the wire handler (<code>_on_get_prompt</code>) reads <code>.input_required</code> and returns it to the runner.</p></details>

### `Prompt`

<p v-pre>可用参数渲染的快速模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A prompt template that can be rendered with parameters.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_prompt`

`python`

<pre v-pre><code>to_mcp_prompt(self, **overrides: Any) -&gt; SDKPrompt</code></pre>

<p v-pre>将提示转换为 MCP 提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert the prompt to an MCP prompt.</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any]) -&gt; FunctionPrompt</code></pre>

<p v-pre>从函数创建提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a Prompt from a function.</p></details>

<p v-pre>该函数可以返回：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The function can return:</p></details>

<p v-pre>-str: 以单一用户消息包</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- str: wrapped as single user Message</p></details>

<p v-pre>- 列表\ [中文本]: 转换为列表\ [中文本]</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[Message | str]: converted to list\[Message]</p></details>

<p v-pre>- 即时反应：直接使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- PromptResult: used directly</p></details>

#### `render`

`python`

<pre v-pre><code>render(self, arguments: dict[str, Any] | None = None) -&gt; str | list[Message | str] | PromptResult</code></pre>

<p v-pre>以辩证方式将提示显示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Render the prompt with arguments.</p></details>

<p v-pre>子类必须执行这种方法。 返回一个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses must implement this method. Return one of:</p></details>

<p v-pre>- str: 以单一用户消息形式包</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- str: Wrapped as single user Message</p></details>

<p v-pre>- 列表\ [中文本]: 转换为列表\ [中文本]</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[Message | str]: Converted to list\[Message]</p></details>

<p v-pre>- 快速反应：直接使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- PromptResult: Used directly</p></details>

#### `convert_result`

`python`

<pre v-pre><code>convert_result(self, raw_value: Any) -&gt; PromptResult</code></pre>

<p v-pre>将原始返回值转换为 PowerResult。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert a raw return value to PromptResult.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>TypeError</code> :用于不支持的类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>TypeError</code>: for unsupported types</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
