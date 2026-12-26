---
title: "fastmcp.client.transports.memory"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.memory

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-memory.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-memory)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.client.transports.memory 模块的参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.transports.memory module.</p></details>

## 类

### `FastMCPTransport`

<p v-pre>FastMCP 服务器的内膜传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In-memory transport for FastMCP servers.</p></details>

<p v-pre>这种传输直接连接到一个 FastMCP 服务器实例，在同一 Python 过程中。 它与 FastMCP 服务器和SDK自己的高清 <code>MCPServer</code> 从低清 MCP SDK合作。 这对客户端和服务器运行在同一运行时间的单位测试或情景特别有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This transport connects directly to a FastMCP server instance in the same Python process. It works with both FastMCP servers and the SDK's own high-level <code>MCPServer</code> from the low-level MCP SDK. This is particularly useful for unit tests or scenarios where client and server run in the same runtime.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `connect_session`

`python`

<pre v-pre><code>connect_session(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; AsyncGenerator[ClientSession, None]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
