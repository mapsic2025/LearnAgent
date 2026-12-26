---
title: "fastmcp.server.transforms.prompts_as_tools"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.prompts_as_tools

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-prompts_as_tools.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-prompts_as_tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>变形会把提示作为工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform that exposes prompts as tools.</p></details>

<p v-pre>这种转变产生上市和获得提示的工具，使只支持工具的客户端能够访问即时功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This transform generates tools for listing and getting prompts, enabling clients that only support tools to access prompt functionality.</p></details>

<p v-pre>运行时生成的工具路由 <code>ctx.fastmcp</code> ，因此所有服务器中间软件(自动，可见度，速率限制等)都完全适用于直接 <code>prompts/get</code> 调用时的快速操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated tools route through <code>ctx.fastmcp</code> at runtime, so all server middleware (auth, visibility, rate limiting, etc.) applies to prompt operations exactly as it would for direct <code>prompts/get</code> calls.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms import PromptsAsTools&#10;&#10;mcp = FastMCP("Server")&#10;mcp.add_transform(PromptsAsTools(mcp))&#10;# Now has list_prompts and get_prompt tools</code></pre>

## 类

### `PromptsAsTools`

<p v-pre>变形法，增加了上市和获得提示的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform that adds tools for listing and getting prompts.</p></details>

<p v-pre>生成两个工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generates two tools:</p></details>

<p v-pre>- <code>list_prompts</code> :列出所有提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>list_prompts</code>: Lists all prompts</p></details>

<p v-pre>- <code>get_prompt</code> :获得带有可选参数的特定提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>get_prompt</code>: Gets a specific prompt with optional arguments</p></details>

<p v-pre>运行时通过服务器生成的工具路由，因此认证，中间软件，可见度自动应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated tools route through the server at runtime, so auth, middleware, and visibility apply automatically.</p></details>

<p v-pre>这种变换应该应用到一个 FastMCP 服务器实例，而不是原始的提供方，因为生成的工具需要服务器的中件链来进行认证和可见度过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This transform should be applied to a FastMCP server instance, not a raw Provider, because the generated tools need the server's middleware chain for auth and visibility filtering.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>将快捷工具添加到工具列表中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add prompt tools to the tool list.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>获得一个名称工具，包括生成的快速工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a tool by name, including generated prompt tools.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
