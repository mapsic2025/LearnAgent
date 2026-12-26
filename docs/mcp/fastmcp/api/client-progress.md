---
title: "fastmcp.client.progress"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.progress

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-progress.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-progress)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 参考setmcp.client.progress 模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.progress module.</p></details>

## 函数

### `default_progress_handler`

`python`

<pre v-pre><code>default_progress_handler(progress: float, total: float | None, message: str | None) -&gt; None</code></pre>

<p v-pre>进度通知的默认处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default handler for progress notifications.</p></details>

<p v-pre>日志在调试级别上更新进度，并正确处理缺失的总计或消息值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Logs progress updates at debug level, properly handling missing total or message values.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>progress</code> :当前进度值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>progress</code>: Current progress value</p></details>

<p v-pre>- <code>total</code> :可选的预期总值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>total</code>: Optional total expected value</p></details>

<p v-pre>- <code>message</code> :可选状态信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message</code>: Optional status message</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
