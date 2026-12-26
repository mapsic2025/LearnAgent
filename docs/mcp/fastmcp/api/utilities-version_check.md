---
title: "fastmcp.utilities.version_check"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.version_check

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-version_check.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-version_check)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>版本检查通用功能 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Version checking utilities for FastMCP.</p></details>

## 函数

### `get_latest_version`

`python`

<pre v-pre><code>get_latest_version(include_prereleases: bool = False) -&gt; str | None</code></pre>

<p v-pre>从 PyPI 获取最新版本的 FastMCP ，在可用时使用缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the latest version of FastMCP from PyPI, using cache when available.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>include_prereleases</code> :如果真，包括发行前版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>include_prereleases</code>: If True, include pre-release versions.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 最新版本字符串，如果无法使用，则无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The latest version string, or None if unavailable.</p></details>

### `check_for_newer_version`

`python`

<pre v-pre><code>check_for_newer_version() -&gt; str | None</code></pre>

<p v-pre>请检查access-date=中的日期值 (帮助) FastMCP 是否有更新版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a newer version of FastMCP is available.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果更新到当前，则使用最新版本字符串，其它方式无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The latest version string if newer than current, None otherwise.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
