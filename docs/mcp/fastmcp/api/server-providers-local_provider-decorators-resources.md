---
title: "fastmcp.server.providers.local_provider.decorators.resources"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.local_provider.decorators.resources

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-local_provider-decorators-resources.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-local_provider-decorators-resources)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>本地代理的资源装饰器混音器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource decorator mixin for LocalProvider.</p></details>

<p v-pre>本模块提供资源装饰Mixin类，将资源和模板注册功能添加到LocalProvider.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the ResourceDecoratorMixin class that adds resource and template registration functionality to LocalProvider.</p></details>

## 类

### `ResourceDecoratorMixin`

<p v-pre>Mixin类为本地服务提供资源装饰功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin class providing resource decorator functionality for LocalProvider.</p></details>

<p v-pre>混合方法包含所有与下列有关的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This mixin contains all methods related to:</p></details>

<p v-pre>-通过添加资源注册资源()</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource registration via add_resource()</p></details>

<p v-pre>-通过添加_template() 进行资源模板注册</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource template registration via add_template()</p></details>

<p v-pre>- 资源装饰器 (@ productor.resource)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource decorator (@provider.resource)</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `add_resource`

`python`

<pre v-pre><code>add_resource(self: LocalProvider, resource: Resource | ResourceTemplate | Callable[..., Any]) -&gt; Resource | ResourceTemplate</code></pre>

<p v-pre>添加资源到此提供者的存储中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a resource to this provider's storage.</p></details>

<p v-pre>接受一个资源/资源调试对象，或一个带有_fastmcp_元数据的装饰函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts either a Resource/ResourceTemplate object or a decorated function with __fastmcp__ metadata.</p></details>

#### `add_template`

`python`

<pre v-pre><code>add_template(self: LocalProvider, template: ResourceTemplate) -&gt; ResourceTemplate</code></pre>

<p v-pre>添加资源模板到此提供者的存储中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a resource template to this provider's storage.</p></details>

#### `resource`

`python`

<pre v-pre><code>resource(self: LocalProvider, uri: str) -&gt; Callable[[F], F]</code></pre>

<p v-pre>将函数注册为资源的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a function as a resource.</p></details>

<p v-pre>如果URI包含参数(例如"resource://&#123;param&#125;")或函数有参数，则会注册为模板资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the URI contains parameters (e.g. "resource://&#123;param&#125;") or the function has parameters, it will be registered as a template resource.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI(如"资源\://my-resource"或"资源\://&#123;param&#125;").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: URI for the resource (e.g. "resource\://my-resource" or "resource\://&#123;param&#125;")</p></details>

<p v-pre>- <code>name</code> :资源可选名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for the resource</p></details>

<p v-pre>- <code>title</code> :资源可选标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: Optional title for the resource</p></details>

<p v-pre>- <code>description</code> :资源可选描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Optional description of the resource</p></details>

<p v-pre>- <code>icons</code> :资源可选图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>icons</code>: Optional icons for the resource</p></details>

<p v-pre>- <code>mime_type</code> :资源可选的MIME类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mime_type</code>: Optional MIME type for the resource</p></details>

<p v-pre>- <code>tags</code> :资源分类的可选标签集</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags for categorizing the resource</p></details>

<p v-pre>- <code>enabled</code> :资源是否启用(默认为True). 如果 False，则添加到封条列表中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>enabled</code>: Whether the resource is enabled (default True). If False, adds to blocklist.</p></details>

<p v-pre>- <code>annotations</code> :关于资源行为的可选说明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>annotations</code>: Optional annotations about the resource's behavior</p></details>

<p v-pre>- <code>meta</code> :关于资源的选择元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional meta information about the resource</p></details>

<p v-pre>- <code>auth</code> :对资源进行可选授权检查</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>auth</code>: Optional authorization checks for the resource</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 装饰器功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A decorator function.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
