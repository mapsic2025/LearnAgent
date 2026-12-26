---
title: "fastmcp.client.transports.http"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.http

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-http.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-http)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Streamable HTTP 运 FastMCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Streamable HTTP transport for FastMCP Client.</p></details>

## 类

### `StreamableHttpTransport`

<p v-pre>连接到一个 MCP 服务器的传输执行通过 Streamable HTTP 请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport implementation that connects to an MCP server via Streamable HTTP Requests.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `connect_session`

`python`

<pre v-pre><code>connect_session(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; AsyncGenerator[ClientSession, None]</code></pre>

#### `get_session_id`

`python`

<pre v-pre><code>get_session_id(self) -&gt; str | None</code></pre>

#### `close`

`python`

<pre v-pre><code>close(self)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
