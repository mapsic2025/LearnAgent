---
title: "fastmcp.resources.function_resource"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.resources.function_resource

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-resources-function_resource.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-resources-function_resource)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>独立@ 资源装饰 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone @resource decorator for FastMCP.</p></details>

## 函数

### `resource`

`python`

<pre v-pre><code>resource(uri: str) -&gt; Callable[[F], F]</code></pre>

<p v-pre>独立装饰器将一个函数标记为 MCP 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Standalone decorator to mark a function as an MCP resource.</p></details>

<p v-pre>返回带有元数据的原始函数。 使用mcp.add_resource () 的服务器注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the original function with metadata attached. Register with a server using mcp.add_resource().</p></details>

## 类

### `DecoratedResource`

<p v-pre>以@resource 装饰函数的协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for functions decorated with @resource.</p></details>

### `ResourceMeta`

<p v-pre>@resource 装饰器附加到函数上的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata attached to functions by the @resource decorator.</p></details>

### `FunctionResource`

<p v-pre>一个通过包写函数来延迟数据加载的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource that defers data loading by wrapping a function.</p></details>

<p v-pre>只有在读取资源时才调用该函数，从而可以懒惰地加载可能昂贵的数据。 这在列出资源时特别有用，因为要等到资源实际访问后，才能调用该函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The function is only called when the resource is read, allowing for lazy loading of potentially expensive data. This is particularly useful when listing resources, as the function won't be called until the resource is actually accessed.</p></details>

<p v-pre>该函数可以返回：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The function can return:</p></details>

<p v-pre>- 文本内容的字符串( 默认)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- str for text content (default)</p></details>

<p v-pre>-二进制内容的字节</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- bytes for binary content</p></details>

<p v-pre>-其他类型将转换为JSON</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- other types will be converted to JSON</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any], uri: str | AnyUrl | None = None) -&gt; FunctionResource</code></pre>

<p v-pre>从函数创建函数资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FunctionResource from a function.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>fn</code> :要包扎的功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn</code>: The function to wrap</p></details>

<p v-pre>- <code>uri</code> :资源URI(如果没有提供元数据则需要)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The URI for the resource (required if metadata not provided)</p></details>

<p v-pre>- <code>metadata</code> :具有全部配置的ResourceMeta对象。 如果提供，则不得通过个别参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>metadata</code>: ResourceMeta object with all configuration. If provided, individual parameters must not be passed.</p></details>

<p v-pre>- <code>name, title, etc.</code> : 向后兼容性的个人参数。 无法与元数据参数一起使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name, title, etc.</code>: Individual parameters for backwards compatibility. Cannot be used together with metadata parameter.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>使用调用包件函数读取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the resource by calling the wrapped function.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
