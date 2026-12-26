---
title: "fastmcp.utilities.logging"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.logging

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-logging.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-logging)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>日志记录通用功能 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Logging utilities for FastMCP.</p></details>

## 函数

### `get_logger`

`python`

<pre v-pre><code>get_logger(name: str) -&gt; logging.Logger</code></pre>

<p v-pre>在一个登录器的巢 FastMCP 命名空间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a logger nested under FastMCP namespace.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :日志机的名称，其前缀为‘ FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: the name of the logger, which will be prefixed with 'FastMCP.'</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 已配置的日志实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a configured logger instance</p></details>

### `configure_logging`

`python`

<pre v-pre><code>configure_logging(level: Literal['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'] | int = 'INFO', logger: logging.Logger | None = None, enable_rich_tracebacks: bool | None = None, **rich_kwargs: Any) -&gt; None</code></pre>

<p v-pre>配置日志 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure logging for FastMCP.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>logger</code> :要配置的日志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>logger</code>: the logger to configure</p></details>

<p v-pre>- <code>level</code> :要使用的日志级别</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>level</code>: the log level to use</p></details>

<p v-pre>- <code>rich_kwargs</code> :用于创建RichHandler的参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>rich_kwargs</code>: the parameters to use for creating RichHandler</p></details>

### `temporary_log_level`

`python`

<pre v-pre><code>temporary_log_level(level: str | None, logger: logging.Logger | None = None, enable_rich_tracebacks: bool | None = None, **rich_kwargs: Any)</code></pre>

<p v-pre>上下文管理器可以临时设置日志关卡，并在之后恢复它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Context manager to temporarily set log level and restore it afterwards.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>level</code> :要设置的临时日志级别(如"DEBUG","INFO")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>level</code>: The temporary log level to set (e.g., "DEBUG", "INFO")</p></details>

<p v-pre>- <code>logger</code> :可选日志配置(默认为 FastMCP 日志)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>logger</code>: Optional logger to configure (defaults to FastMCP logger)</p></details>

<p v-pre>- <code>enable_rich_tracebacks</code> :是否启用丰富的追溯</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>enable_rich_tracebacks</code>: Whether to enable rich tracebacks</p></details>

<p v-pre>- <code>rich_kwargs</code> :里奇汉德勒的额外参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>rich_kwargs</code>: Additional parameters for RichHandler</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
