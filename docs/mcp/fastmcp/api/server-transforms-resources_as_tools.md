---
title: "fastmcp.server.transforms.resources_as_tools"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.resources_as_tools

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-resources_as_tools.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-resources_as_tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>转变会暴露资源作为工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform that exposes resources as tools.</p></details>

<p v-pre>这种转变产生上市和阅读资源的工具，使只支持工具的客户端能够访问资源功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This transform generates tools for listing and reading resources, enabling clients that only support tools to access resource functionality.</p></details>

<p v-pre>运行时生成的工具路由 <code>ctx.fastmcp</code> ，因此所有服务器中间软件(自动，可见度，速率限制等)都完全适用于资源操作，与直接 <code>resources/read</code> 调用完全一致。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated tools route through <code>ctx.fastmcp</code> at runtime, so all server middleware (auth, visibility, rate limiting, etc.) applies to resource operations exactly as it would for direct <code>resources/read</code> calls.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import ResourcesAsTools&#10;&#10;mcp = FastMCP("Server")&#10;mcp.add_transform(ResourcesAsTools(mcp))&#10;# Now has list_resources and read_resource tools</code></pre>

## 类

### `ResourcesAsTools`

<p v-pre>变形法，用于添加用于上市和阅读资源的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform that adds tools for listing and reading resources.</p></details>

<p v-pre>生成两个工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generates two tools:</p></details>

<p v-pre>- <code>list_resources</code> :列出所有资源和模板</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>list_resources</code>: Lists all resources and templates</p></details>

<p v-pre>- <code>read_resource</code> :通过URI读取资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>read_resource</code>: Reads a resource by URI</p></details>

<p v-pre>运行时通过服务器生成的工具路由，因此认证，中间软件，可见度自动应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated tools route through the server at runtime, so auth, middleware, and visibility apply automatically.</p></details>

<p v-pre>这种变换应该应用到一个 FastMCP 服务器实例，而不是原始的提供方，因为生成的工具需要服务器的中件链来进行认证和可见度过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This transform should be applied to a FastMCP server instance, not a raw Provider, because the generated tools need the server's middleware chain for auth and visibility filtering.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>向工具列表添加资源工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add resource tools to the tool list.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>获得一个名称工具，包括生成的资源工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a tool by name, including generated resource tools.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
