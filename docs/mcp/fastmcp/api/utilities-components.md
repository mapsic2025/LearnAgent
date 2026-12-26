---
title: "fastmcp.utilities.components"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.components

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-components.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-components)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.unitities. 组件模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.components module.</p></details>

## 函数

### `get_fastmcp_metadata`

`python`

<pre v-pre><code>get_fastmcp_metadata(meta: dict[str, Any] | None) -&gt; FastMCPMeta</code></pre>

<p v-pre>摘录 FastMCP 元数据来自一个组件的元数据 dict.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract FastMCP metadata from a component's meta dict.</p></details>

<p v-pre>处理当前 <code>fastmcp</code> 命名空间和遗留 <code>_fastmcp</code> 名称空间，以便与旧 FastMCP 服务器兼容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles both the current <code>fastmcp</code> namespace and the legacy <code>_fastmcp</code> namespace for compatibility with older FastMCP servers.</p></details>

### `public_result_meta`

`python`

<pre v-pre><code>public_result_meta(meta: dict[str, Any] | None) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>脱衣 FastMCP 内部账务管理出组件元。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Strip FastMCP's internal bookkeeping out of component meta.</p></details>

<p v-pre><code>meta</code> 组件在 <code>fastmcp</code> 命名空间下携带私人条目(例如。 <code>_internal.visibility</code> 永远不能到达电线。 列表已经通过 <code>FastMCPComponent.get_meta()</code> 过滤这些内容; 含有组件元a(资源内容，即时结果)的结果需要同样的处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Component <code>meta</code> carries private entries under the <code>fastmcp</code> namespace (e.g. <code>_internal.visibility</code>) that must never reach the wire. Listings already filter these via <code>FastMCPComponent.get_meta()</code>; results that carry component meta (resource contents, prompt results) need the same treatment.</p></details>

<p v-pre>当没有公共保留时，没有返回任何内容，因此没有用户元数据的组件会保留一个缺 <code>_meta</code> ，而不是一个空的物体。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns None when nothing public remains, so components without user metadata keep an absent <code>_meta</code> rather than an empty object.</p></details>

## 类

### `FastMCPMeta`

### `FastMCPComponent`

<p v-pre>FastMCP 工具、提示、资源和资源模板的基础类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for FastMCP tools, prompts, resources, and resource templates.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `make_key`

`python`

<pre v-pre><code>make_key(cls, identifier: str) -&gt; str</code></pre>

<p v-pre>构造此组件类型的查找密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Construct the lookup key for this component type.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>identifier</code> :原始标识符(工具/瞬间名称，资源为uri)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>identifier</code>: The raw identifier (name for tools/prompts, uri for resources)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 前面的键，如“ 工具：名称” 或“ 资源：uri”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A prefixed key like "tool:name" or "resource:uri"</p></details>

#### `key`

`python`

<pre v-pre><code>key(self) -&gt; str</code></pre>

<p v-pre>全球独特的查找此部分的密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The globally unique lookup key for this component.</p></details>

<p v-pre>格式："&#123;key_prefix&#125;:&#123;identifier_prefix&#125;&#125;&#125;或 "&#123;key_prefix&#125;&#125;:&#123;identifier&#125;&#125;，例如“工具：my_tool@v2”,“工具：my_tool@”,“资源：file://x.txt@”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format: "&#123;key_prefix&#125;:&#123;identifier&#125;@&#123;version&#125;" or "&#123;key_prefix&#125;:&#123;identifier&#125;@" e.g. "tool:my_tool@v2", "tool:my_tool@", "resource:file://x.txt@"</p></details>

<p v-pre>@ 后缀是 ALWAYS，用于对密钥进行清晰的解析( URIs 可能包含@ 字符，所以我们总是包括分隔符 )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The @ suffix is ALWAYS present to enable unambiguous parsing of keys (URIs may contain @ characters, so we always include the delimiter).</p></details>

<p v-pre>子类应覆盖此功能，以使用其特定标识。 基础实施使用名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses should override this to use their specific identifier. Base implementation uses name.</p></details>

<p v-pre>偏重 <code>.key</code> 优于特设 <code>name or uri or uri_template</code> 任何交叉组件身份工作(dedupe，组装，碰撞探测，查询表)的逻辑。 它编码类型，标识符，以及版本，因此同一组件的变体不会相互错误地碰撞，跨类型标识符(例如一个工具和一个资源都命名为"foo")无法冲突。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefer <code>.key</code> over ad-hoc <code>name or uri or uri_template</code> logic for any cross-component identity work (dedupe, grouping, collision detection, lookup tables). It encodes type, identifier, and version, so variants of the same component don't falsely collide with each other, and cross-type identifiers (e.g. a tool and a resource both named "foo") can't clash.</p></details>

#### `get_meta`

`python`

<pre v-pre><code>get_meta(self) -&gt; dict[str, Any]</code></pre>

<p v-pre>获取元信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the meta information about the component.</p></details>

<p v-pre>返回一个总是包含一个 <code>fastmcp</code> 密钥的指令，其中包含：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns a dict that always includes a <code>fastmcp</code> key containing:</p></details>

<p v-pre>- <code>tags</code> : 分类的组件标签列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: sorted list of component tags</p></details>

<p v-pre>- <code>version</code> :组件版本(仅在设定时)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: component version (only if set)</p></details>

<p v-pre>内部密钥(前缀为 <code>_</code> )从secondmcp命名空间剥离。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Internal keys (prefixed with <code>_</code>) are stripped from the fastmcp namespace.</p></details>

#### `enable`

`python`

<pre v-pre><code>enable(self) -&gt; None</code></pre>

<p v-pre>于3.0中删除。 使用服务器。enable(键=[...])代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Removed in 3.0. Use server.enable(keys=[...]) instead.</p></details>

#### `disable`

`python`

<pre v-pre><code>disable(self) -&gt; None</code></pre>

<p v-pre>于3.0中删除。 使用服务器。disable( kees=[...]) 代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Removed in 3.0. Use server.disable(keys=[...]) instead.</p></details>

#### `copy`

`python`

<pre v-pre><code>copy(self) -&gt; Self</code></pre>

<p v-pre>创建组件副本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a copy of the component.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

<p v-pre>遥测的返回跨度属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return span attributes for telemetry.</p></details>

<p v-pre>子类应该叫超级()，并合并其特定属性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses should call super() and merge their specific attributes.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
