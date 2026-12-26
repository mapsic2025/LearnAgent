---
title: "fastmcp.server.middleware.tool_injection"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.tool_injection

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-tool_injection.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-tool_injection)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于向 MCP 服务器上下文注入工具的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A middleware for injecting tools into the MCP server context.</p></details>

## 类

### `ToolInjectionMiddleware`

<p v-pre>用于向上下文注入工具的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A middleware for injecting tools into the context.</p></details>

<p v-pre>服务器中此中间软件被添加到列表中，并使用它自己的工具来调用。 它们通过服务器的工具查询解决，所以一个工具的 <code>auth</code> 检查和链条中的每一个中间软件，包括 <code>AuthMiddleware</code> ，都像它们一样适用于注册工具，无论这个中间软件坐落在链条中哪个地方。 服务器和会话的可见度设置不适用于注入的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server this middleware is added to lists and calls the injected tools alongside its own. They are resolved by the server's tool lookup, so a tool's <code>auth</code> check and every middleware in the chain, including <code>AuthMiddleware</code>, apply to them as they do to registered tools, wherever this middleware sits in the chain. Server and session visibility settings do not apply to injected tools.</p></details>

<p v-pre>仅以名称匹配注入工具; 忽略了请求的版本。 注入工具优先于同名的注册工具，注册工具不再列出。 当几个注射中间器件提供同名时，先添加的一款优先。 注入的工具按照已注册的工具遵循任务配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Injected tools are matched by name alone; a requested version is ignored. An injected tool takes precedence over a registered tool with the same name, and the registered tool is no longer listed. When several injection middleware provide the same name, the one added first takes precedence. Injected tools follow their task configuration as registered tools do.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `injected_tools`

`python`

<pre v-pre><code>injected_tools(self) -&gt; Sequence[Tool]</code></pre>

<p v-pre>这个中间器件注入的工具，每个名字一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tools this middleware injects, one per name.</p></details>

<p v-pre>如果几个给定的工具共享一个名称，则最后一个被保留，匹配 <code>get_injected_tool()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If several given tools share a name, the last one is kept, matching <code>get_injected_tool()</code>.</p></details>

#### `get_injected_tool`

`python`

<pre v-pre><code>get_injected_tool(self, name: str) -&gt; Tool | None</code></pre>

<p v-pre>如果有，则返回此名称的注入工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the injected tool with this name, if there is one.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
