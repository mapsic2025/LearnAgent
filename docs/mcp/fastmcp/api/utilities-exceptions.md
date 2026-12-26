---
title: "fastmcp.utilities.exceptions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.exceptions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-exceptions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-exceptions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.unitities.excutions 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.exceptions module.</p></details>

## 函数

### `is_http_status_error`

`python`

<pre v-pre><code>is_http_status_error(exc: BaseException) -&gt; bool</code></pre>

<p v-pre>返回例外是 httpx2还是遗留- httpx 状态错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether an exception is an httpx2 or legacy-httpx status error.</p></details>

### `get_http_status_code`

`python`

<pre v-pre><code>get_http_status_code(exc: BaseException) -&gt; int | None</code></pre>

<p v-pre>从公认的 HTTP 状态错误返回响应状态代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the response status code from a recognized HTTP status error.</p></details>

### `is_timeout_error`

`python`

<pre v-pre><code>is_timeout_error(exc: BaseException) -&gt; bool</code></pre>

<p v-pre>返回例外是 httpx2还是遗留- httpx 超时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether an exception is an httpx2 or legacy-httpx timeout.</p></details>

### `is_request_error`

`python`

<pre v-pre><code>is_request_error(exc: BaseException) -&gt; bool</code></pre>

<p v-pre>返回例外是 httpx2还是遗留- httpx 请求错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether an exception is an httpx2 or legacy-httpx request error.</p></details>

### `iter_exc`

`python`

<pre v-pre><code>iter_exc(group: BaseExceptionGroup)</code></pre>

### `get_catch_handlers`

`python`

<pre v-pre><code>get_catch_handlers() -&gt; Mapping[type[BaseException] | Iterable[type[BaseException]], Callable[[BaseExceptionGroup[Any]], Any]]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
