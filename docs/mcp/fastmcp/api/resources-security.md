---
title: "fastmcp.resources.security"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.resources.security

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-resources-security.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-resources-security)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>模板化资源参数的路径安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path-safety policy for templated resource parameters.</p></details>

<p v-pre>模板资源 ( <code>@mcp.resource("file:///&#123;path&#125;")</code> -style) 直接从请求的URI中提取参数值并将其交给资源函数。 当这些值流入文件系统或URI构建时，恶意客户端可以通过模板走私路径-逆变载荷( <code>../</code> ，绝对路径，无效字节).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Templated resources (<code>@mcp.resource("file:///&#123;path&#125;")</code>-style) extract parameter values straight out of the request URI and hand them to the resource function. When those values flow into filesystem or URI construction, a malicious client can smuggle path-traversal payloads (<code>../</code>, absolute paths, null bytes) through the template.</p></details>

<p v-pre><code>ResourceSecurity</code> 屏幕提取参数值*在资源处理器运行前。 它默认适用于每个被读取的模板，与基础 MCP SDK的 <code>ResourceSecurity</code> 的姿态相映射(逆向，绝对路径，以及无效字节被拒绝).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ResourceSecurity</code> screens extracted parameter values *before* the resource handler runs. It is applied by default to every templated read, mirroring the posture of the underlying MCP SDK's <code>ResourceSecurity</code> (traversal, absolute paths, and null bytes rejected).</p></details>

<p v-pre>筛选会重新使用SDK的组件基于转盘检查，所以这个值仅仅是*包含*点(例如。 <code>HEAD~3..HEAD</code> , <code>v1..v2</code> , <code>file.tar.gz</code> )没有被拒绝——只有实际的 <code>..</code> 路径段是。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The screening reuses the SDK's component-based traversal check, so a value that merely *contains* dots (e.g. <code>HEAD~3..HEAD</code>, <code>v1..v2</code>, <code>file.tar.gz</code>) is not rejected — only an actual <code>..</code> path segment is.</p></details>

## 类

### `InheritSecurity`

<p v-pre>哨兵类型：继承全服务器资源安全默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sentinel type: inherit the server-wide resource-security default.</p></details>

<p v-pre>区分“没有设定每个组件的政策”(无论服务器配置什么) 与明文 <code>None</code> (筛选此组件已禁用) 区分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Distinguishes "no per-component policy was set" (inherit whatever the server configured) from an explicit <code>None</code> (screening disabled for this component).</p></details>

### `ResourceSecurity`

<p v-pre>适用于提取资源模板参数的安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Security policy applied to extracted resource template parameters.</p></details>

<p v-pre>这些检查是在URI匹配了模板，其参数值被提取并解码%后进行的。 它们捕捉到路径逆流和绝对路径注射，无论该值是如何编码在URI中(literal, <code>%2F</code> , <code>%5C</code> , <code>%2E%2E</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These checks run after a URI has matched a template and its parameter values have been extracted and percent-decoded. They catch path-traversal and absolute-path injection regardless of how the value was encoded in the URI (literal, <code>%2F</code>, <code>%5C</code>, <code>%2E%2E</code>).</p></details>

<p v-pre>所有检查默认值。 屏幕一个值像 <code>HEAD~3..HEAD</code> (单段内凹槽)通过——只有独立的 <code>..</code> 段被作为横断面处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All checks default on. Screen a value like <code>HEAD~3..HEAD</code> (dots inside a single segment) passes — only a standalone <code>..</code> segment is treated as traversal.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate`

`python`

<pre v-pre><code>validate(self, params: Mapping[str, object]) -&gt; str | None</code></pre>

<p v-pre>对照配置的策略检查所有参数值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check all parameter values against the configured policy.</p></details>

<p v-pre>字符串值(和字符串列表，从通配符 <code>&#123;path*&#125;</code> 参数跨多个段)被筛选;非字符串值被忽略，因为 traversal是一个字符串路径的担忧。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>String values (and lists of strings, from wildcard <code>&#123;path*&#125;</code> parameters that span multiple segments) are screened; non-string values are ignored, since traversal is a string-path concern.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>params</code> :提取模板参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>params</code>: Extracted template parameters.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-第一个失败参数的名称，或 <code>None</code> 如果全部</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The name of the first parameter that fails, or <code>None</code> if all</p></details>

<p v-pre>- 价值观传承。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- values pass.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
