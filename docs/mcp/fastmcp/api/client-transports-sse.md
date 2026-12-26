---
title: "fastmcp.client.transports.sse"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.sse

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-sse.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-sse)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器发送事件(SSE)传输为 FastMCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-Sent Events (SSE) transport for FastMCP Client.</p></details>

## 类

### `SSETransport`

<p v-pre>连接到一个 MCP 服务器的传输执行通过Server-Sent Events.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport implementation that connects to an MCP server via Server-Sent Events.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `connect_session`

`python`

<pre v-pre><code>connect_session(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; AsyncGenerator[ClientSession, None]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
