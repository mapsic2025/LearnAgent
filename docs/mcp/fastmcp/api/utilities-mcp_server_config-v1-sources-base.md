---
title: "fastmcp.utilities.mcp_server_config.v1.sources.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.mcp_server_config.v1.sources.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-mcp_server_config-v1-sources-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-mcp_server_config-v1-sources-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>fastmcp.utilities.mcp_server_config.v1.sources.base模块的API参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.mcp_server_config.v1.sources.base module.</p></details>

## 类

### `Source`

<p v-pre>所有源类型的摘要基类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Abstract base class for all source types.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `prepare`

`python`

<pre v-pre><code>prepare(self) -&gt; None</code></pre>

<p v-pre>准备源(下载，克隆，安装等).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare the source (download, clone, install, etc).</p></details>

<p v-pre>对于需要准备的源(如git克隆，下载)，这种方法进行这种准备。 对于不需要准备的资料来源(如本地文件)，这是不公开的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For sources that need preparation (e.g., git clone, download), this method performs that preparation. For sources that don't need preparation (e.g., local files), this is a no-op.</p></details>

#### `load_server`

`python`

<pre v-pre><code>load_server(self) -&gt; Any</code></pre>

<p v-pre>装入并返回 FastMCP 服务器实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load and return the FastMCP server instance.</p></details>

<p v-pre>如果来源需要准备，必须在准备后调用。 装入服务器所需的所有信息都应该作为属性在源实例上提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Must be called after prepare() if the source requires preparation. All information needed to load the server should be available as attributes on the source instance.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
