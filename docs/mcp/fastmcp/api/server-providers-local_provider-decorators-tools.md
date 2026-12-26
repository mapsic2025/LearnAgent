---
title: "fastmcp.server.providers.local_provider.decorators.tools"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.local_provider.decorators.tools

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-local_provider-decorators-tools.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-local_provider-decorators-tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>本地代理工具装饰器混合器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool decorator mixin for LocalProvider.</p></details>

<p v-pre>这个模块提供了工具装饰器Mixin类，该类将工具注册功能添加到LocalProvider.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the ToolDecoratorMixin class that adds tool registration functionality to LocalProvider.</p></details>

## 类

### `ToolDecoratorMixin`

<p v-pre>Mixin类为本地服务提供工具装饰功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin class providing tool decorator functionality for LocalProvider.</p></details>

<p v-pre>混合方法包含所有与下列有关的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This mixin contains all methods related to:</p></details>

<p v-pre>-通过添加工具进行工具注册()</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool registration via add_tool()</p></details>

<p v-pre>- 工具装饰器 (@ privers.tool)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool decorator (@provider.tool)</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `add_tool`

`python`

<pre v-pre><code>add_tool(self: LocalProvider, tool: Tool | Callable[..., Any]) -&gt; Tool</code></pre>

<p v-pre>添加工具到此提供者的存储中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a tool to this provider's storage.</p></details>

<p v-pre>接受带有 _fastmcp_元数据的“工具”对象或装饰函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts either a Tool object or a decorated function with __fastmcp__ metadata.</p></details>

#### `tool`

`python`

<pre v-pre><code>tool(self: LocalProvider, name_or_fn: F) -&gt; F</code></pre>

`python`

<pre v-pre><code>tool(self: LocalProvider, name_or_fn: str | None = None) -&gt; Callable[[F], F]</code></pre>

`python`

<pre v-pre><code>tool(self: LocalProvider, name_or_fn: str | AnyFunction | None = None) -&gt; Callable[[AnyFunction], FunctionTool] | FunctionTool | partial[Callable[[AnyFunction], FunctionTool] | FunctionTool]</code></pre>

<p v-pre>用于注册工具的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a tool.</p></details>

<p v-pre>此装饰器支持多个调用模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This decorator supports multiple calling patterns:</p></details>

<p v-pre>-@productor.tool(没有括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.tool (without parentheses)</p></details>

<p v-pre>-@ productor.tool () (带有空括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.tool() (with empty parentheses)</p></details>

<p v-pre>-@ productor.tool(“ custom_name”)(以名称作为第一个参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.tool("custom_name") (with name as first argument)</p></details>

<p v-pre>-@ professor.tool(name="custom_name")(名称作为关键词参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @provider.tool(name="custom_name") (with name as keyword argument)</p></details>

<p v-pre>- 提供者。tool(函数，名称="custom_name")(直接函数调用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- provider.tool(function, name="custom_name") (direct function call)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name_or_fn</code> : 或一个函数(当用作@tool时)，字符串名称，或无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name_or_fn</code>: Either a function (when used as @tool), a string name, or None</p></details>

<p v-pre>- <code>name</code> :工具的可选名称(仅键字，替代名称_或_fn)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for the tool (keyword-only, alternative to name_or_fn)</p></details>

<p v-pre>- <code>title</code> :工具的可选标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: Optional title for the tool</p></details>

<p v-pre>- <code>description</code> :工具的可选描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Optional description of what the tool does</p></details>

<p v-pre>- <code>icons</code> :工具的可选图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>icons</code>: Optional icons for the tool</p></details>

<p v-pre>- <code>tags</code> :工具分类的可选标签集</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags for categorizing the tool</p></details>

<p v-pre>- <code>output_schema</code> :工具输出的可选 JSON 计划</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_schema</code>: Optional JSON schema for the tool's output</p></details>

<p v-pre>- <code>annotations</code> :关于工具行为的可选说明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>annotations</code>: Optional annotations about the tool's behavior</p></details>

<p v-pre>- <code>meta</code> :关于工具的可选元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional meta information about the tool</p></details>

<p v-pre>- <code>enabled</code> :工具是否启用(默认True). 如果 False，则添加到封条列表中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>enabled</code>: Whether the tool is enabled (default True). If False, adds to blocklist.</p></details>

<p v-pre>- <code>task</code> :背景执行的可选任务配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>task</code>: Optional task configuration for background execution</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 注册的函数工具或装饰器功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The registered FunctionTool or a decorator function.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
