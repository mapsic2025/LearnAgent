---
title: "fastmcp.server.providers.openapi.components"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.openapi.components

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-openapi-components.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-openapi-components)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenAPI 组件类：工具，资源，和资源Template.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAPI component classes: Tool, Resource, and ResourceTemplate.</p></details>

## 类

### `OpenAPITool`

<p v-pre>OpenAPI 端点工具执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool implementation for OpenAPI endpoints.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `run`

`python`

<pre v-pre><code>run(self, arguments: dict[str, Any]) -&gt; ToolResult</code></pre>

<p v-pre>使用请求主管执行 HTTP 请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Execute the HTTP request using RequestDirector.</p></details>

### `OpenAPIResource`

<p v-pre>OpenAPI 资源落实。端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource implementation for OpenAPI endpoints.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>通过 HTTP 请求获取资源数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch the resource data by making an HTTP request.</p></details>

### `OpenAPIResourceTemplate`

<p v-pre>OpenAPI 端点的资源模板执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource template implementation for OpenAPI endpoints.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `create_resource`

`python`

<pre v-pre><code>create_resource(self, uri: str, params: dict[str, Any], context: Context | None = None) -&gt; Resource</code></pre>

<p v-pre>创建带有给定参数的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a resource with the given parameters.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
