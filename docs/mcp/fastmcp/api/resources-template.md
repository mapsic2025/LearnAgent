---
title: "fastmcp.resources.template"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.resources.template

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-resources-template.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-resources-template)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>资源模板功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource template functionality.</p></details>

## 函数

### `extract_query_params`

`python`

<pre v-pre><code>extract_query_params(uri_template: str) -&gt; set[str]</code></pre>

<p v-pre>从 RFC 6570 查询表达式中提取查询参数名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract query parameter names from RFC 6570 query expressions.</p></details>

<p v-pre><code>&#123;?param1,param2&#125;</code> 表和 <code>&#123;¶m&#125;</code> 续表都贡献了名字，一个模板可能包含几个查询表达式。 爆炸的修饰剂被剥除，所以 <code>&#123;?tags*&#125;</code> 产生 <code>&#123;"tags"&#125;</code> . 使用 <code>extract_exploded_query_params</code> 来查找哪个名字带有它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both the <code>&#123;?param1,param2&#125;</code> form and the <code>&#123;¶m&#125;</code> continuation form contribute names, and a template may carry several query expressions. The explode modifier is stripped, so <code>&#123;?tags*&#125;</code> yields <code>&#123;"tags"&#125;</code>. Use <code>extract_exploded_query_params</code> to find which names carried it.</p></details>

### `extract_exploded_query_params`

`python`

<pre v-pre><code>extract_exploded_query_params(uri_template: str) -&gt; set[str]</code></pre>

<p v-pre>提取使用 RFC 6570 爆炸修改器宣布的查询参数名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract query parameter names declared with the RFC 6570 explode modifier.</p></details>

<p v-pre><code>&#123;?tags*&#125;</code> (或 <code>&#123;&amp;tags*&#125;</code> )标记 <code>tags</code> 表示可重复—— <code>?tags=a&amp;tags=b</code> 收集成列表而不是崩溃成第一个值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>&#123;?tags*&#125;</code> (or <code>&#123;&amp;tags*&#125;</code>) marks <code>tags</code> as repeatable — <code>?tags=a&amp;tags=b</code> collects into a list rather than collapsing to the first value.</p></details>

### `encode_literal`

`python`

<pre v-pre><code>encode_literal(text: str) -&gt; str</code></pre>

<p v-pre>百分率- 编码字面模板文本每 RFC 6570 节3.1节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Percent-encode literal template text per RFC 6570 section 3.1.</p></details>

<p v-pre>可能用URI语法不允许的字符写成模板——非ASCII <code>ucschar</code> ( <code>file:///docs/café/</code> )或空格——第3.1节要求这些字符在扩展的URI中编码为UTF-8%. 保留和无保留的字符是结构的，并保持写法，现有的 <code>%XX</code> 三重字母通过，所以一个已经编码的字面没有编码两次。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A template may be written with characters the URI grammar does not allow — a non-ASCII <code>ucschar</code> (<code>file:///docs/café/</code>) or a space — and section 3.1 requires those to be UTF-8 percent-encoded in the expanded URI. Reserved and unreserved characters are structural and stay as written, and existing <code>%XX</code> triplets pass through so an already-encoded literal is not encoded twice.</p></details>

<p v-pre>一个资源URI作为 <code>AnyUrl</code> 到达服务器，哪个百分编码它，所以编码的形式就是匹配必须与之排成一行的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource URI reaches the server as an <code>AnyUrl</code>, which percent-encodes it, so the encoded form is what matching has to line up with.</p></details>

### `template_param_key`

`python`

<pre v-pre><code>template_param_key(name: str) -&gt; str</code></pre>

<p v-pre>将模板变量名称规范化，输入匹配参数所用的密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Normalize a template variable name into the key used for matched params.</p></details>

<p v-pre>Regex 组名必须是有效的 Python 标识符，因此每个字符一个法律模板变量可能携带一个标识符不能( <code>$</code> , <code>.</code> ，一个领先的位数，.)成为 <code>_</code> . 连字符已经这样正常化了。 映射参数匹配参数回到路由参数( OpenAPI 资源模板)的消费者，在浏览时使用相同的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Regex group names must be valid Python identifiers, so every character a legal template variable may carry that an identifier cannot (<code>$</code>, <code>.</code>, a leading digit, ...) becomes <code>_</code>. Hyphens already normalized this way. Consumers that map matched params back onto route parameters (OpenAPI resource templates) use the same function for the lookup.</p></details>

### `build_regex`

`python`

<pre v-pre><code>build_regex(template: str) -&gt; re.Pattern[str] | None</code></pre>

<p v-pre>构建URI模板的regex模式，处理 RFC 6570 语法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build regex pattern for URI template, handling RFC 6570 syntax.</p></details>

<p v-pre>支持：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports:</p></details>

<p v-pre>- <code>&#123;var&#125;</code> - 简单路径参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>&#123;var&#125;</code> - simple path parameter</p></details>

<p v-pre>- <code>&#123;var*&#125;</code> - 通配符路径参数(抓取多个段)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>&#123;var*&#125;</code> - wildcard path parameter (captures multiple segments)</p></details>

<p v-pre>- <code>&#123;?var1,var2&#125;</code> / <code>&#123;&amp;var&#125;</code> - 查询参数(在路径匹配中被忽略)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>&#123;?var1,var2&#125;</code> / <code>&#123;&amp;var&#125;</code> - query parameters (ignored in path matching)</p></details>

<p v-pre>- <code>?key=&#123;var&#125;</code> -一个按字面写出的查询; <code>&#123;var&#125;</code> 是按键的价值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>?key=&#123;var&#125;</code> - a query written out literally; <code>&#123;var&#125;</code> is that key's value</p></details>

<p v-pre>参数名称被正常化为有效的 Python 标识符通过 <code>template_param_key</code> ，因此匹配的组可以使用， OpenAPI 像 <code>&#123;$top&#125;</code> 或 <code>1id</code> 这样的名称仍然匹配，而不是使模板失效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameter names are normalized to valid Python identifiers through <code>template_param_key</code> so matched groups are usable and OpenAPI names like <code>&#123;$top&#125;</code> or <code>1id</code> still match instead of disabling the template.</p></details>

<p v-pre>如果模板生成无效的regex，则返回无(例如，两个参数名称与同一组的正统)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns None if the template produces an invalid regex (e.g. two parameter names that normalize to the same group).</p></details>

### `match_uri_template`

`python`

<pre v-pre><code>match_uri_template(uri: str, uri_template: str) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>匹配URI与模板，并提取路径和查询参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Match URI against template and extract both path and query parameters.</p></details>

<p v-pre>支持 RFC 6570 URI 模板：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports RFC 6570 URI templates:</p></details>

<p v-pre>- 路径参数： <code>&#123;var&#125;</code> , <code>&#123;var*&#125;</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path params: <code>&#123;var&#125;</code>, <code>&#123;var*&#125;</code></p></details>

<p v-pre>- 查询参数： <code>&#123;?var1,var2&#125;</code> , <code>&#123;&amp;var&#125;</code> , <code>&#123;?list*&#125;</code> (重复键);一个模板中的若干查询表达式全部读取</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Query params: <code>&#123;?var1,var2&#125;</code>, <code>&#123;&amp;var&#125;</code>, <code>&#123;?list*&#125;</code> (repeated keys); several query expressions in one template are all read</p></details>

<p v-pre><code>list_params</code> 名称非删除的查询参数，以持有列表。 per RFC 6570 第3.2.8节，它们的值是逗号结合的，在物品内有字形逗号分隔， <code>%2C</code> ，所以在解码前它们被分割。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>list_params</code> names non-exploded query params that hold lists. Per RFC 6570 section 3.2.8 their value is comma-joined, with literal commas separating items and <code>%2C</code> inside an item, so they are split before decoding.</p></details>

<p v-pre><code>regex</code> 是调用者已经持有时模板的编译路径模式;否则它通过一个有边框的缓存从 <code>uri_template</code> 开始构建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>regex</code> is the template's compiled path pattern when the caller already holds it; otherwise it is built from <code>uri_template</code> through a bounded cache.</p></details>

### `expand_uri_template`

`python`

<pre v-pre><code>expand_uri_template(uri_template: str, params: dict[str, Any]) -&gt; str</code></pre>

<p v-pre>扩展带有参数的URI模板——反向 <code>match_uri_template</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expand a URI template with parameters — inverse of <code>match_uri_template</code>.</p></details>

<p v-pre>支持相同的 RFC 6570 子集：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports the same RFC 6570 subset:</p></details>

<p v-pre>- 路径参数： <code>&#123;var&#125;</code> , <code>&#123;var*&#125;</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path params: <code>&#123;var&#125;</code>, <code>&#123;var*&#125;</code></p></details>

<p v-pre>- 查询参数： <code>&#123;?var1,var2&#125;</code> , <code>&#123;&amp;var&#125;</code> (允许多个块)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Query params: <code>&#123;?var1,var2&#125;</code>, <code>&#123;&amp;var&#125;</code> (multiple blocks allowed)</p></details>

### `forward_uri`

`python`

<pre v-pre><code>forward_uri(uri_template: str, params: dict[str, Any], uri: str) -&gt; str</code></pre>

<p v-pre>构建 URI 转发层( 挂载或代理)，发送给其后面的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build the URI a forwarding layer (mount or proxy) sends to the server behind it.</p></details>

<p v-pre>路径从 <code>uri_template</code> 与 <code>params</code> 进行扩展，但查询字符串是从输入的 <code>uri</code> 字节中结转而来，以表示字节。 重新扩展它会解码和重新编码值，转发层不知道哪一个 <code>&#123;?name&#125;</code> parms持有逗号连接列表，因此 <code>?tags=a%2Cb,c</code> 会作为一个项目而不是两个项目到达。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The path is expanded from <code>uri_template</code> with <code>params</code>, but the query string is carried over from the incoming <code>uri</code> byte for byte. Re-expanding it would decode and re-encode values, and the forwarding layer does not know which <code>&#123;?name&#125;</code> params hold comma-joined lists, so <code>?tags=a%2Cb,c</code> would arrive as one item instead of two.</p></details>

## 类

### `ResourceTemplate`

<p v-pre>动态创建资源的模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A template for dynamically creating resources.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `resolve_security`

`python`

<pre v-pre><code>resolve_security(self, server_default: ResourceSecurity | None) -&gt; ResourceSecurity | None</code></pre>

<p v-pre>解决本模板的有效安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve the effective security policy for this template.</p></details>

<p v-pre>每个组件 <code>security</code> 覆盖服务器默认值。 <code>INHERIT_SECURITY</code> (字段默认) 继承 <code>server_default</code> ; 明文 <code>None</code> 禁用此模板的筛选。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A per-component <code>security</code> overrides the server default. <code>INHERIT_SECURITY</code> (the field default) inherits <code>server_default</code>; an explicit <code>None</code> disables screening for this template.</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(fn: Callable[..., Any], uri_template: str, name: str | None = None, version: str | int | None = None, title: str | None = None, description: str | None = None, icons: list[Icon] | None = None, mime_type: str | None = None, tags: set[str] | None = None, annotations: Annotations | None = None, meta: dict[str, Any] | None = None, auth: AuthCheck | list[AuthCheck] | None = None, security: ResourceSecurity | None | InheritSecurity = INHERIT_SECURITY) -&gt; FunctionResourceTemplate</code></pre>

#### `set_default_mime_type`

`python`

<pre v-pre><code>set_default_mime_type(cls, mime_type: str | None) -&gt; str</code></pre>

<p v-pre>如果不提供则设置默认的 MIME 类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set default MIME type if not provided.</p></details>

#### `matches`

`python`

<pre v-pre><code>matches(self, uri: str) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>检查URI是否匹配模板并提取参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if URI matches template and extract parameters.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self, arguments: dict[str, Any]) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>读取资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the resource content.</p></details>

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

<p v-pre>处理资源Result通过，并使用资源Result的正常化转换原始值。 模板本身的 <code>mime_type</code> 被转发，这样读取与 <code>resources/templates/list</code> 中模板广告的MIME类型相符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles ResourceResult passthrough and converts raw values using ResourceResult's normalization. The template's own <code>mime_type</code> is forwarded so that reads match the MIME type the template advertises in <code>resources/templates/list</code>.</p></details>

#### `create_resource`

`python`

<pre v-pre><code>create_resource(self, uri: str, params: dict[str, Any]) -&gt; Resource</code></pre>

<p v-pre>从模板中创建带有指定参数的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a resource from the template with the given parameters.</p></details>

<p v-pre>基础执行不支持后台任务。 使用函数资源模板来支持任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The base implementation does not support background tasks. Use FunctionResourceTemplate for task support.</p></details>

#### `to_mcp_template`

`python`

<pre v-pre><code>to_mcp_template(self, **overrides: Any) -&gt; SDKResourceTemplate</code></pre>

<p v-pre>将资源模板转换为 SDK 资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert the resource template to an SDKResourceTemplate.</p></details>

#### `from_mcp_template`

`python`

<pre v-pre><code>from_mcp_template(cls, mcp_template: SDKResourceTemplate) -&gt; ResourceTemplate</code></pre>

<p v-pre>创建一个 FastMCP 资源调试从原始 MCP 资源调试对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creates a FastMCP ResourceTemplate from a raw MCP ResourceTemplate object.</p></details>

#### `key`

`python`

<pre v-pre><code>key(self) -&gt; str</code></pre>

<p v-pre>本模板的全球唯一搜索键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The globally unique lookup key for this template.</p></details>

#### `get_span_attributes`

`python`

<pre v-pre><code>get_span_attributes(self) -&gt; dict[str, Any]</code></pre>

### `FunctionResourceTemplate`

<p v-pre>动态创建资源的模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A template for dynamically creating resources.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `create_resource`

`python`

<pre v-pre><code>create_resource(self, uri: str, params: dict[str, Any]) -&gt; Resource</code></pre>

<p v-pre>从模板中创建带有指定参数的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a resource from the template with the given parameters.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self, arguments: dict[str, Any]) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>读取资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the resource content.</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any], uri_template: str, name: str | None = None, version: str | int | None = None, title: str | None = None, description: str | None = None, icons: list[Icon] | None = None, mime_type: str | None = None, tags: set[str] | None = None, annotations: Annotations | None = None, meta: dict[str, Any] | None = None, auth: AuthCheck | list[AuthCheck] | None = None, security: ResourceSecurity | None | InheritSecurity = INHERIT_SECURITY) -&gt; FunctionResourceTemplate</code></pre>

<p v-pre>从函数创建模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a template from a function.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
