---
title: "fastmcp.server.middleware.response_limiting"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.response_limiting

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-response_limiting.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-response_limiting)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于控制工具响应大小的限定中间软件的反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Response limiting middleware for controlling tool response sizes.</p></details>

## 类

### `ResponseLimitingMiddleware`

<p v-pre>限制工具调用响应大小的中端软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that limits the response size of tool calls.</p></details>

<p v-pre>拦截工具调用响应并强制实施大小限制。 如果回复超过限制，则提取文本内容，切换，并返回一个单一的文本连接块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Intercepts tool call responses and enforces size limits. If a response exceeds the limit, it extracts text content, truncates it, and returns a single TextContent block.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_list_tools`

`python`

<pre v-pre><code>on_list_tools(self, context: MiddlewareContext[mt.ListToolsRequest], call_next: CallNext[mt.ListToolsRequest, Sequence[Tool]]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>隐藏响应形状可能切换到文本的工具的策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hide schemas for tools whose response shape may be truncated to text.</p></details>

#### `on_call_tool`

`python`

<pre v-pre><code>on_call_tool(self, context: MiddlewareContext[mt.CallToolRequestParams], call_next: CallNext[mt.CallToolRequestParams, ToolResult]) -&gt; ToolResult</code></pre>

<p v-pre>拦截工具调用并限制响应大小。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Intercept tool calls and limit response size.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
