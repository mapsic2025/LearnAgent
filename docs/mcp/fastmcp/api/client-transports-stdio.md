---
title: "fastmcp.client.transports.stdio"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.stdio

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-stdio.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-stdio)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 参考setmcp.client.transports. stdio 模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.transports.stdio module.</p></details>

## 类

### `StdioTransport`

<p v-pre>连接到一个 MCP 服务器的基运算，通过 stdio 的子进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base transport for connecting to an MCP server via subprocess with stdio.</p></details>

<p v-pre>这是一个基础类，可以对特定的基于命令的传输进行子分类，如 Python ，节点，Uvx等。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is a base class that can be subclassed for specific command-based transports like Python, Node, Uvx, etc.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `connect_session`

`python`

<pre v-pre><code>connect_session(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; AsyncGenerator[ClientSession, None]</code></pre>

#### `connect`

`python`

<pre v-pre><code>connect(self, **session_kwargs: Unpack[SessionKwargs]) -&gt; ClientSession | None</code></pre>

#### `disconnect`

`python`

<pre v-pre><code>disconnect(self)</code></pre>

#### `close`

`python`

<pre v-pre><code>close(self)</code></pre>

### `PythonStdioTransport`

<p v-pre>运算运行 Python 脚本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for running Python scripts.</p></details>

### `FastMCPStdioTransport`

<p v-pre>运算运行 FastMCP 服务器使用 FastMCP CLI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for running FastMCP servers using the FastMCP CLI.</p></details>

<p v-pre><code>args</code> 被传递到服务器脚本，而不是被解释为 FastMCP CLI选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>args</code> are passed to the server script, not interpreted as FastMCP CLI options.</p></details>

### `NodeStdioTransport`

<p v-pre>运行的节点js脚本的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for running Node.js scripts.</p></details>

### `UvStdioTransport`

<p v-pre>通过 uV 工具运行命令的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for running commands via the uv tool.</p></details>

### `UvxStdioTransport`

<p v-pre>通过 uvx 工具运行命令的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for running commands via the uvx tool.</p></details>

### `NpxStdioTransport`

<p v-pre>通过 npx 工具运行命令的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transport for running commands via the npx tool.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
