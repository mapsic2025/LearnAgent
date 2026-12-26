---
title: "fastmcp.cli.deploy.state"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.deploy.state

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-deploy-state.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-deploy-state)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>版本JSON状态帮助者为 FastMCP CLI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Versioned JSON state helpers for the FastMCP CLI.</p></details>

## 函数

### `state_lock`

`python`

<pre v-pre><code>state_lock(directory: Path) -&gt; Generator[None, None, None]</code></pre>

<p v-pre>锁定相关的 CLI 状态变化跨进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lock related CLI state changes across processes.</p></details>

### `read_state`

`python`

<pre v-pre><code>read_state(path: Path, model: type[ModelT]) -&gt; ModelT | None</code></pre>

<p v-pre>读取并验证一个版本的JSON状态文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read and validate a versioned JSON state file.</p></details>

### `write_state`

`python`

<pre v-pre><code>write_state(path: Path, data: dict[str, Any]) -&gt; None</code></pre>

<p v-pre>通过限制的临时文件和原子替换来写 JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Write JSON through a restricted temporary file and atomic replacement.</p></details>

### `remove_state`

`python`

<pre v-pre><code>remove_state(path: Path) -&gt; None</code></pre>

<p v-pre>存在状态文件时删除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove a state file when it exists.</p></details>

## 类

### `StateFileError`

<p v-pre>无法安全读取或写入 CLI 状态文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A CLI state file could not be read or written safely.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
