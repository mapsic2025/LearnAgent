---
title: "fastmcp.server.middleware.logging"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.logging

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-logging.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-logging)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 服务器的全面日志中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Comprehensive logging middleware for FastMCP servers.</p></details>

## 函数

### `default_serializer`

`python`

<pre v-pre><code>default_serializer(data: Any) -&gt; str</code></pre>

<p v-pre>日志中间软件中预设的预装序列器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default serializer for Payloads in the logging middleware.</p></details>

## 类

### `BaseLoggingMiddleware`

<p v-pre>中件的记录基础课</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for logging middleware.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_message`

`python`

<pre v-pre><code>on_message(self, context: MiddlewareContext[Any], call_next: CallNext[Any, Any]) -&gt; Any</code></pre>

<p v-pre>配置方法的日志信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Log messages for configured methods.</p></details>

### `LoggingMiddleware`

<p v-pre>提供综合请求和响应记录的中件软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that provides comprehensive request and response logging.</p></details>

<p v-pre>日志全部 MCP 带有可配置细节级别的消息。 可用于调试，监控，以及理解服务器使用模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Logs all MCP messages with configurable detail levels. Useful for debugging, monitoring, and understanding server usage patterns.</p></details>

### `StructuredLoggingMiddleware`

<p v-pre>提供结构化JSON记录的中端软件，用于更好的日志分析。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that provides structured JSON logging for better log analysis.</p></details>

<p v-pre>输出结构化日志，这些日志更容易用ELK堆栈，Splunk，或云记录服务等日志聚合工具来分析和分析。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Outputs structured logs that are easier to parse and analyze with log aggregation tools like ELK stack, Splunk, or cloud logging services.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
