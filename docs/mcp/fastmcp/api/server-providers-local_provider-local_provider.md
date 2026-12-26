---
title: "fastmcp.server.providers.local_provider.local_provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.local_provider.local_provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-local_provider-local_provider.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-local_provider-local_provider)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>本地定义 MCP 组件的本地化提供器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>LocalProvider for locally-defined MCP components.</p></details>

<p v-pre>本模块提供 <code>LocalProvider</code> 类，管理工具，资源，模板，并通过装饰或直接方法注册的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the <code>LocalProvider</code> class that manages tools, resources, templates, and prompts registered via decorators or direct methods.</p></details>

<p v-pre>本地服务可以单独使用，并附在多个服务器上：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>LocalProvider can be used standalone and attached to multiple servers:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.providers import LocalProvider&#10;&#10;# Create a reusable provider with tools&#10;provider = LocalProvider()&#10;&#10;@provider.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;# Attach to any server&#10;from fastmcp import FastMCP&#10;server1 = FastMCP("Server1", providers=[provider])&#10;server2 = FastMCP("Server2", providers=[provider])</code></pre>

## 类

### `LocalProvider`

<p v-pre>本地定义组件的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider for locally-defined components.</p></details>

<p v-pre>支持基于装饰的注册( <code>@provider.tool</code> , <code>@provider.resource</code> , <code>@provider.prompt</code> )和直接对象注册方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports decorator-based registration (<code>@provider.tool</code>, <code>@provider.resource</code>, <code>@provider.prompt</code>) and direct object registration methods.</p></details>

<p v-pre>当使用独立时，LocalProvider使用默认设置。 当通过服务器的装饰器附着在一个 FastMCP 服务器上时，像 <code>_support_tasks_by_default</code> 这样的服务器级别设置会被注入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When used standalone, LocalProvider uses default settings. When attached to a FastMCP server via the server's decorators, server-level settings like <code>_support_tasks_by_default</code> are injected.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `remove_tool`

`python`

<pre v-pre><code>remove_tool(self, name: str, version: str | None = None) -&gt; None</code></pre>

<p v-pre>从此提供者的存储中删除工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove tool(s) from this provider's storage.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The tool name.</p></details>

<p v-pre>- <code>version</code> :如果无，则删除所有版本。 如果指定，则只删除该版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: If None, removes ALL versions. If specified, removes only that version.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>KeyError</code> :如果找不到匹配工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>KeyError</code>: If no matching tool is found.</p></details>

#### `remove_resource`

`python`

<pre v-pre><code>remove_resource(self, uri: str, version: str | None = None) -&gt; None</code></pre>

<p v-pre>从此提供者的存储中移除资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove resource(s) from this provider's storage.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The resource URI.</p></details>

<p v-pre>- <code>version</code> :如果无，则删除所有版本。 如果指定，则只删除该版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: If None, removes ALL versions. If specified, removes only that version.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>KeyError</code> :如果找不到匹配资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>KeyError</code>: If no matching resource is found.</p></details>

#### `remove_template`

`python`

<pre v-pre><code>remove_template(self, uri_template: str, version: str | None = None) -&gt; None</code></pre>

<p v-pre>从此提供者的存储中移除资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove resource template(s) from this provider's storage.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri_template</code> :模板URI图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri_template</code>: The template URI pattern.</p></details>

<p v-pre>- <code>version</code> :如果无，则删除所有版本。 如果指定，则只删除该版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: If None, removes ALL versions. If specified, removes only that version.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>KeyError</code> :如果找不到匹配模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>KeyError</code>: If no matching template is found.</p></details>

#### `remove_prompt`

`python`

<pre v-pre><code>remove_prompt(self, name: str, version: str | None = None) -&gt; None</code></pre>

<p v-pre>从此提供者的存储中移除 proo( s)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove prompt(s) from this provider's storage.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :即时名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The prompt name.</p></details>

<p v-pre>- <code>version</code> :如果无，则删除所有版本。 如果指定，则只删除该版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: If None, removes ALL versions. If specified, removes only that version.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>KeyError</code> :如果找不到匹配的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>KeyError</code>: If no matching prompt is found.</p></details>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>返回符合后台任务执行条件的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return components eligible for background task execution.</p></details>

<p v-pre>返回有任务_ config.mode!=“禁止”的组件。 这包括通过装饰器创建的函数工具/资源/Prompt实例和自定义工具/资源/Prompt子类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns components that have task_config.mode != 'forbidden'. This includes both FunctionTool/Resource/Prompt instances created via decorators and custom Tool/Resource/Prompt subclasses.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
