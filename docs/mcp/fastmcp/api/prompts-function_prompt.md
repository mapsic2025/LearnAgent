---
title: "fastmcp.prompts.function_prompt"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.prompts.function_prompt

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-prompts-function_prompt.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-prompts-function_prompt)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>独立@ 即时装饰家 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone @prompt decorator for FastMCP.</p></details>

## 函数

### `prompt`

`python`

<pre v-pre><code>prompt(name_or_fn: str | Callable[..., Any] | None = None) -&gt; Any</code></pre>

<p v-pre>独立装饰器将一个函数标记为 MCP 提示器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone decorator to mark a function as an MCP prompt.</p></details>

<p v-pre>返回带有元数据的原始函数。 使用mcp.add_prompt () 的服务器注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the original function with metadata attached. Register with a server using mcp.add_prompt().</p></details>

## 类

### `DecoratedPrompt`

<p v-pre>用于由@prompt 装饰的函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for functions decorated with @prompt.</p></details>

### `PromptMeta`

<p v-pre>元数据附于函数上，由@ promst 装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata attached to functions by the @prompt decorator.</p></details>

### `FunctionPrompt`

<p v-pre>函数的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A prompt that is a function.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any]) -&gt; FunctionPrompt</code></pre>

<p v-pre>从函数创建提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a Prompt from a function.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :要包扎的功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: The function to wrap</p></details>

<p v-pre>- <code>metadata</code> :带有所有配置的ExpointMeta对象。 如果提供，则不得通过个别参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>metadata</code>: PromptMeta object with all configuration. If provided, individual parameters must not be passed.</p></details>

<p v-pre>- <code>name, title, etc.</code> : 向后兼容性的个人参数。 无法与元数据参数一起使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name, title, etc.</code>: Individual parameters for backwards compatibility. Cannot be used together with metadata parameter.</p></details>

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

<pre v-pre><code>render(self, arguments: dict[str, Any] | None = None) -&gt; PromptResult</code></pre>

<p v-pre>以辩证方式将提示显示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Render the prompt with arguments.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
