---
title: "fastmcp.server.middleware.dereference"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.dereference

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-dereference.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-dereference)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>中件软件，在发送客户端前在 JSON 的 chemas 中忽略 $ref 的软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that dereferences $ref in JSON schemas before sending to clients.</p></details>

## 类

### `DereferenceRefsMiddleware`

<p v-pre>在发送到客户端前，将 $ref 写入组件计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dereferences $ref in component schemas before sending to clients.</p></details>

<p v-pre>有的 MCP 客户端(如VS代码副驾驶)不适当处理 JSON Schema $ref. 这个中间软件将所有$ref定义内含，所以计划是自成一体的。 通过 <code>FastMCP(dereference_schemas=True)</code> 默认启用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some MCP clients (e.g., VS Code Copilot) don't handle JSON Schema $ref properly. This middleware inlines all $ref definitions so schemas are self-contained. Enabled by default via <code>FastMCP(dereference_schemas=True)</code>.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_list_tools`

`python`

<pre v-pre><code>on_list_tools(self, context: MiddlewareContext[mt.ListToolsRequest], call_next: CallNext[mt.ListToolsRequest, Sequence[Tool]]) -&gt; Sequence[Tool]</code></pre>

#### `on_list_resource_templates`

`python`

<pre v-pre><code>on_list_resource_templates(self, context: MiddlewareContext[mt.ListResourceTemplatesRequest], call_next: CallNext[mt.ListResourceTemplatesRequest, Sequence[ResourceTemplate]]) -&gt; Sequence[ResourceTemplate]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
