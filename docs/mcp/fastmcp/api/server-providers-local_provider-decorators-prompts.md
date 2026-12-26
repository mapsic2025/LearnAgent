---
title: "fastmcp.server.providers.local_provider.decorators.prompts"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.local_provider.decorators.prompts

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-local_provider-decorators-prompts.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-local_provider-decorators-prompts)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>本地代理的快速装饰器混音。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompt decorator mixin for LocalProvider.</p></details>

<p v-pre>这个模块提供了即时解码器Mixin类，该类为本地服务公司添加了即时注册功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the PromptDecoratorMixin class that adds prompt registration functionality to LocalProvider.</p></details>

## 类

### `PromptDecoratorMixin`

<p v-pre>Mixin类为本地服务提供即时装饰功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin class providing prompt decorator functionality for LocalProvider.</p></details>

<p v-pre>混合方法包含所有与下列有关的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This mixin contains all methods related to:</p></details>

<p v-pre>-通过添加_即时()迅速登记</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompt registration via add_prompt()</p></details>

<p v-pre>- 快速装饰器 (@ professor.prompt)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompt decorator (@provider.prompt)</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `add_prompt`

`python`

<pre v-pre><code>add_prompt(self: LocalProvider, prompt: Prompt | Callable[..., Any]) -&gt; Prompt</code></pre>

<p v-pre>添加一个快捷到此提供者的存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a prompt to this provider's storage.</p></details>

<p v-pre>接受带有 _fastmcp_元数据的提示对象或装饰函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts either a Prompt object or a decorated function with __fastmcp__ metadata.</p></details>

#### `prompt`

`python`

<pre v-pre><code>prompt(self: LocalProvider, name_or_fn: F) -&gt; F</code></pre>

`python`

<pre v-pre><code>prompt(self: LocalProvider, name_or_fn: str | None = None) -&gt; Callable[[F], F]</code></pre>

`python`

<pre v-pre><code>prompt(self: LocalProvider, name_or_fn: str | AnyFunction | None = None) -&gt; Callable[[AnyFunction], FunctionPrompt] | FunctionPrompt | partial[Callable[[AnyFunction], FunctionPrompt] | FunctionPrompt]</code></pre>

<p v-pre>注册提示的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a prompt.</p></details>

<p v-pre>此装饰器支持多个调用模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This decorator supports multiple calling patterns:</p></details>

<p v-pre>-@ primpr. prompt(没有括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.prompt (without parentheses)</p></details>

<p v-pre>-@ proper.prompt () (带有空括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.prompt() (with empty parentheses)</p></details>

<p v-pre>-@ professor.prompt(“ custom_name” )(以名称作为第一个参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.prompt("custom_name") (with name as first argument)</p></details>

<p v-pre>-@ professor.prompt(name="custom_name")(名称作为关键词参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.prompt(name="custom_name") (with name as keyword argument)</p></details>

<p v-pre>- 提供者。spotmpt(函数，名称="custom_name")(直接函数调用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- provider.prompt(function, name="custom_name") (direct function call)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name_or_fn</code> :或一个函数(当用作@prompt时)，字符串名称，或无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name_or_fn</code>: Either a function (when used as @prompt), a string name, or None</p></details>

<p v-pre>- <code>name</code> : 提示的可选名称(仅键字，替代名称_或_fn)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for the prompt (keyword-only, alternative to name_or_fn)</p></details>

<p v-pre>- <code>title</code> : 提示的可选标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: Optional title for the prompt</p></details>

<p v-pre>- <code>description</code> :对提示的可选描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Optional description of what the prompt does</p></details>

<p v-pre>- <code>icons</code> : 提示的可选图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>icons</code>: Optional icons for the prompt</p></details>

<p v-pre>- <code>tags</code> :用于对提示进行分类的可选标签集</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags for categorizing the prompt</p></details>

<p v-pre>- <code>enabled</code> :是否启用了提示(默认True). 如果 False，则添加到封条列表中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>enabled</code>: Whether the prompt is enabled (default True). If False, adds to blocklist.</p></details>

<p v-pre>- <code>meta</code> :关于提示的可选元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional meta information about the prompt</p></details>

<p v-pre>- <code>auth</code> : 即时可选授权检查</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: Optional authorization checks for the prompt</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 注册的函数Prompt或装饰器函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The registered FunctionPrompt or a decorator function.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
