---
title: "fastmcp.client.logging"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.logging

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-logging.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-logging)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>fastmcp.client.logb模块的API参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.logging module.</p></details>

## 函数

### `default_log_handler`

`python`

<pre v-pre><code>default_log_handler(message: LogMessage) -&gt; None</code></pre>

<p v-pre>默认处理器，将服务器日志消息正确引导到相应的日志级别。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default handler that properly routes server log messages to appropriate log levels.</p></details>

### `create_log_callback`

`python`

<pre v-pre><code>create_log_callback(handler: LogHandler | None = None) -&gt; LoggingFnT</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
