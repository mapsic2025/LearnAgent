---
title: "fastmcp.utilities.timeout"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.timeout

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-timeout.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-timeout)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>暂停的通用功能正常化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Timeout normalization utilities.</p></details>

## 函数

### `normalize_timeout_to_timedelta`

`python`

<pre v-pre><code>normalize_timeout_to_timedelta(value: int | float | datetime.timedelta | None) -&gt; datetime.timedelta | None</code></pre>

<p v-pre>将超时值规范为时间delta。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Normalize a timeout value to a timedelta.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>value</code> :超时值为整数/浮点数(秒)、时代尔塔或无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>value</code>: Timeout value as int/float (seconds), timedelta, or None</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果提供值，则时间delta，无其他</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- timedelta if value provided, None otherwise</p></details>

### `normalize_timeout_to_seconds`

`python`

<pre v-pre><code>normalize_timeout_to_seconds(value: int | float | datetime.timedelta | None) -&gt; float | None</code></pre>

<p v-pre>将超时值规范为秒( float)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Normalize a timeout value to seconds (float).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>value</code> :超时值为整数/浮点(秒)，时代尔塔，或无。 0值被作为"残疾"处理，返回无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>value</code>: Timeout value as int/float (seconds), timedelta, or None. Zero values are treated as "disabled" and return None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果提供值且非零，则浮动秒数，无其他</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- float seconds if value provided and non-zero, None otherwise</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
