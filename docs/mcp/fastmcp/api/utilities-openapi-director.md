---
title: "fastmcp.utilities.openapi.director"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.openapi.director

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-openapi-director.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-openapi-director)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>请求总监使用 openapi- core为无状态的 HTTP 请求构建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Request director using openapi-core for stateless HTTP request building.</p></details>

## 类

### `RequestDirector`

<p v-pre>构建 httpx2.请使用 Openapi- core从 HTTPROUTE 和参数中请求对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Builds httpx2.Request objects from HTTPRoute and arguments using openapi-core.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `build`

`python`

<pre v-pre><code>build(self, route: HTTPRoute, flat_args: dict[str, Any], base_url: str = 'http://localhost') -&gt; httpx2.Request</code></pre>

<p v-pre>构造一个最终 httpx2.请求对象，处理全部 OpenAPI 序列化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Constructs a final httpx2.Request object, handling all OpenAPI serialization.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>route</code> :含有 OpenAPI 操作细节的HTTPRoute</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>route</code>: HTTPRoute containing OpenAPI operation details</p></details>

<p v-pre>- <code>flat_args</code> :来自LLM的平板参数(可能包括后缀参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>flat_args</code>: Flattened arguments from LLM (may include suffixed parameters)</p></details>

<p v-pre>- <code>base_url</code> :请求的基址</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>base_url</code>: Base URL for the request</p></details>

<p v-pre>- <code>client_cookies</code> : 客户饼干与已声明的饼干参数合并</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_cookies</code>: Client cookies to merge with declared cookie parameters</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- httpx2. 请求：格式化为正确的 HTTP 请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- httpx2.Request: Properly formatted HTTP request</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
