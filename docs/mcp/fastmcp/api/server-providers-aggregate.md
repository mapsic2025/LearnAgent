---
title: "fastmcp.server.providers.aggregate"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.aggregate

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-aggregate.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-aggregate)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>提供将多个提供者合并为一个提供者的聚合物。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AggregateProvider for combining multiple providers into one.</p></details>

<p v-pre>本模块提供 <code>AggregateProvider</code> ，一个将多个供应商作为单一统一供应商的通用类。 想要合并自定义提供者而不创建完整的 FastMCP 服务器时有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides <code>AggregateProvider</code>, a utility class that presents multiple providers as a single unified provider. Useful when you want to combine custom providers without creating a full FastMCP server.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.providers import AggregateProvider&#10;&#10;# Combine multiple providers into one&#10;combined = AggregateProvider()&#10;combined.add_provider(provider1)&#10;combined.add_provider(provider2, namespace="api")  # Tools become "api_foo"&#10;&#10;# Use like any other provider&#10;tools = await combined.list_tools()</code></pre>

## 类

### `AggregateProvider`

<p v-pre>将多个供应商合并成一个的用户提供商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Utility provider that combines multiple providers into one.</p></details>

<p v-pre>所有提供者将各组成部分汇总起来。 对于获取QQ操作，提供商会平行查询，最高版本会返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components are aggregated from all providers. For get_* operations, providers are queried in parallel and the highest version is returned.</p></details>

<p v-pre>在添加带有命名空间的提供者时，将使用 graw_ transform () 来应用命名空间转换。 这意味着命名空间转换由包的提供者处理，而不是由聚合物提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When adding providers with a namespace, wrap_transform() is used to apply the Namespace transform. This means namespace transformation is handled by the wrapped provider, not by AggregateProvider.</p></details>

<p v-pre>单个提供者的错误会被登录，默认跳过。 设置 <code>provider_error_strategy="raise"</code> 以在任何提供者失败时失败聚合操作。 <code>mounted_components_raise_on_load_error</code> 设置对每个集合都一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Errors from individual providers are logged and skipped by default. Set <code>provider_error_strategy="raise"</code> to fail the aggregate operation when any provider fails. The <code>mounted_components_raise_on_load_error</code> setting does the same for every aggregate.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `required_extensions`

`python`

<pre v-pre><code>required_extensions(self) -&gt; Sequence[ServerExtension]</code></pre>

<p v-pre>按供货顺序收集儿童捆绑的扩展件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Collect bundled extensions from children in provider order.</p></details>

#### `add_provider`

`python`

<pre v-pre><code>add_provider(self, provider: Provider) -&gt; None</code></pre>

<p v-pre>添加可选命名空间的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a provider with optional namespace.</p></details>

<p v-pre>如果提供者是 FastMCP 服务器，则自动包在FastMCPProvider上，以确保中间软件被正确引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the provider is a FastMCP server, it's automatically wrapped in FastMCPProvider to ensure middleware is invoked correctly.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>provider</code> :供养者加。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>provider</code>: The provider to add.</p></details>

<p v-pre>- <code>namespace</code> :可选名称空间前缀。 设定时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>namespace</code>: Optional namespace prefix. When set\:</p></details>

<p v-pre>- 工具成为“ namespace_tooltelname”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tools become "namespace_toolname"</p></details>

<p v-pre>- 资源成为“protocol\://namespace/path”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resources become "protocol\://namespace/path"</p></details>

<p v-pre>- 提示成为“ 命名空间_ 即时名 ”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompts become "namespace_promptname"</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果添加提供者将创建一个组成周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If adding the provider would create a composition cycle.</p></details>

#### `get_app_tool`

`python`

<pre v-pre><code>get_app_tool(self, app_name: str, tool_name: str) -&gt; Tool | None</code></pre>

<p v-pre>查询所有的孩子提供商的应用程序工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Query all child providers for an app tool.</p></details>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>从所有提供者获取所有符合任务要求的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get all task-eligible components from all providers.</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AsyncGenerator[None, None]</code></pre>

<p v-pre>将所有供应商的生命周期结合起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Combine lifespans of all providers.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
