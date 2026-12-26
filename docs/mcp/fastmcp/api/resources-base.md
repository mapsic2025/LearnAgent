---
title: "fastmcp.resources.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.resources.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-resources-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-resources-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 资源的基础类和界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base classes and interfaces for FastMCP resources.</p></details>

## 函数

### `convert_raw_to_resource_result`

`python`

<pre v-pre><code>convert_raw_to_resource_result(raw_value: Any) -&gt; ResourceResult</code></pre>

<p v-pre>将用户函数的返回值包在一个资源结果中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap a user function's return value in a ResourceResult.</p></details>

<p v-pre>由 <code>Resource</code> 和 <code>ResourceTemplate</code> 共同分享，因此两者都尊重在列表中宣布的组件类型MIME. 广告 <code>text/csv</code> 的组件不得在读时服务 <code>text/plain</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Shared by <code>Resource</code> and <code>ResourceTemplate</code> so both honor the MIME type the component declares in listings. A component that advertises <code>text/csv</code> must not serve <code>text/plain</code> on read.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>raw_value</code> :用户函数返回的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>raw_value</code>: The value returned by the user's function.</p></details>

<p v-pre>- <code>mime_type</code> :组件已申报MIME类型，转发至内容项目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mime_type</code>: The component's declared MIME type, forwarded to content items.</p></details>

<p v-pre>- <code>meta</code> :组件级元(如。 <code>ui</code> 元数据，用于 MCP Apps CSP/permissions)向每个内容项目传播。 <code>list[ResourceContent]</code> 返回时，它被合并到每个项目中，项目级别按键优先。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Component-level meta (e.g. <code>ui</code> metadata for MCP Apps CSP/permissions) propagated to each content item. For <code>list[ResourceContent]</code> returns it is merged into every item, with item-level keys taking precedence.</p></details>

## 类

### `ResourceContent`

<p v-pre>以可选的 MIME 类型和元数据来包装资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrapper for resource content with optional MIME type and metadata.</p></details>

<p v-pre>接受任何内容的值 - 字符串和字节直接通过，其他类型(dit, list, BaseModel等)自动JSON- 序列化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts any value for content - strings and bytes pass through directly, other types (dict, list, BaseModel, etc.) are automatically JSON-serialized.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_resource_contents`

`python`

<pre v-pre><code>to_mcp_resource_contents(self, uri: AnyUrl | str) -&gt; mcp_types.TextResourceContents | mcp_types.BlobResourceContents</code></pre>

<p v-pre>转换为 MCP 资源内容类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert to MCP resource contents type.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI(由 MCP 类型要求).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The URI of the resource (required by MCP types)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 文本资源用于字符串内容，BlobResources 用于字节</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- TextResourceContents for str content, BlobResourceContents for bytes</p></details>

### `ResourceResult`

<p v-pre>资源读取的分类结果类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Canonical result type for resource reads.</p></details>

<p v-pre>对资源响应提供明确的控制：多个内容项目，每个项目MIME类型，以及项目和结果层面的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides explicit control over resource responses: multiple content items, per-item MIME types, and metadata at both the item and result level.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_mcp_result`

`python`

<pre v-pre><code>to_mcp_result(self, uri: AnyUrl | str) -&gt; mcp_types.ReadResourceResult</code></pre>

<p v-pre>转换为 MCP ReadResourceResult.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert to MCP ReadResourceResult.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI(由 MCP 类型要求).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The URI of the resource (required by MCP types)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- MCP 已转换内容的ReadResourceResult</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP ReadResourceResult with converted contents</p></details>

### `InputRequiredResourceResult`

<p v-pre>单次多回合制资源全结果读( SEP -2322).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The full result of a single multi-round-trip resource read (SEP-2322).</p></details>

<p v-pre><code>InputRequiredResult</code> 是一种结果类型，而不是 <code>tools/call</code> 特征：任何请求都可能解决为之一。 当一个资源或资源模板从它的正文返回一个 <code>InputRequiredResult</code> 以请求客户端输入时，这个请求是这个 <code>resources/read</code> 的合法结果——因此 FastMCP 把它包在这个 <code>ResourceResult</code> 子类中，反射 <code>InputRequiredToolResult</code> 和 <code>InputRequiredPromptResult</code> , 它会作为普通的返回值通过中间软件链流过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>InputRequiredResult</code> is a result type, not a <code>tools/call</code> feature: any request may resolve to one. When a resource or resource template returns an <code>InputRequiredResult</code> from its body to ask the client for input, that ask is the legitimate result of this <code>resources/read</code> — so FastMCP wraps it in this <code>ResourceResult</code> subclass, mirroring <code>InputRequiredToolResult</code> and <code>InputRequiredPromptResult</code>, and it flows through the middleware chain as an ordinary return value.</p></details>

<p v-pre>变体：包 <code>InputRequiredResult</code> 从未被串联成资源内容。 <code>contents</code> 总是空的;电线处理器( <code>_on_read_resource</code> )读 <code>.input_required</code> ，然后返回跑者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Invariant: the wrapped <code>InputRequiredResult</code> is never serialized as resource contents. <code>contents</code> is always empty; the wire handler (<code>_on_read_resource</code>) reads <code>.input_required</code> and returns it to the runner.</p></details>

### `Resource`

<p v-pre>所有资源都属于基级。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for all resources.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any], uri: str | AnyUrl) -&gt; FunctionResource</code></pre>

#### `set_default_mime_type`

`python`

<pre v-pre><code>set_default_mime_type(cls, mime_type: str | None) -&gt; str</code></pre>

<p v-pre>如果不提供则设置默认的 MIME 类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set default MIME type if not provided.</p></details>

#### `set_default_name`

`python`

<pre v-pre><code>set_default_name(self) -&gt; Self</code></pre>

<p v-pre>如果未提供，请从 URI 设置默认名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set default name from URI if not provided.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>读取资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the resource content.</p></details>

<p v-pre>子类执行此以返回资源数据。 支持的返回类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses implement this to return resource data. Supported return types:</p></details>

<p v-pre>-str: 文本内容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- str: Text content</p></details>

<p v-pre>- 字节：二进制内容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- bytes: Binary content</p></details>

<p v-pre>- 资源结果：对内容和结果级元的充分控制a</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ResourceResult: Full control over contents and result-level meta</p></details>

#### `convert_result`

`python`

<pre v-pre><code>convert_result(self, raw_value: Any) -&gt; ResourceResult</code></pre>

<p v-pre>将原始结果转换为资源结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert a raw result to ResourceResult.</p></details>

<p v-pre>这一点在两种情况下使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is used in two contexts:</p></details>

<p v-pre>1. 在_read() 中将用户函数返回到资源Result</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. In _read() to convert user function return values to ResourceResult</p></details>

<p v-pre>2. 在任务_结果_ handler () 中将 Docket 任务结果转换为资源Result</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. In tasks_result_handler() to convert Docket task results to ResourceResult</p></details>

<p v-pre>处理资源Result通过，并使用资源Result的正常化转换原始值。 当原始值是纯字符串或字节时，资源本身的 <code>mime_type</code> 会被转发，这样 <code>ui://</code> 资源(以及其它有非默认的MIME类型)就不会掉落到 <code>text/plain</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles ResourceResult passthrough and converts raw values using ResourceResult's normalization. When the raw value is a plain string or bytes, the resource's own <code>mime_type</code> is forwarded so that <code>ui://</code> resources (and others with non-default MIME types) don't fall back to <code>text/plain</code>.</p></details>

<p v-pre>资源组件级 <code>meta</code> (例如。 <code>ui</code> MCP Apps CSP/permissions的元数据被传播到每个内容项，以便主机可以从 <code>resources/read</code> 的响应中读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The resource's component-level <code>meta</code> (e.g. <code>ui</code> metadata for MCP Apps CSP/permissions) is propagated to each content item so that hosts can read it from the <code>resources/read</code> response.</p></details>

#### `to_mcp_resource`

`python`

<pre v-pre><code>to_mcp_resource(self, **overrides: Any) -&gt; SDKResource</code></pre>

<p v-pre>将资源转换为 SDK 资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert the resource to an SDKResource.</p></details>

#### `key`

`python`

<pre v-pre><code>key(self) -&gt; str</code></pre>

<p v-pre>全球性独特的资源搜索键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The globally unique lookup key for this resource.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
