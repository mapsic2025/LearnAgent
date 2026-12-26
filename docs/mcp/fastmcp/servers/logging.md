---
title: "向客户端发送日志"
editLink: false
prev: false
next: false
outline: 2
---

# 向客户端发送日志

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/logging.mdx) · [中文站对照](https://fastmcp.cn/servers/logging)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>通过上下文将日志消息发送回 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send log messages back to MCP clients through the context.</p></details>

**提示**

<p v-pre>此文档覆盖 MCP 客户端日志 -从您的服务器发送消息给 MCP 客户端。 对于标准服务器侧记录(例如写入文件，控制台)，使用 <code>fastmcp.utilities.logging.get_logger()</code> 或 Python 的内置 <code>logging</code> 模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This documentation covers MCP client logging—sending messages from your server to MCP clients. For standard server-side logging (e.g., writing to files, console), use <code>fastmcp.utilities.logging.get_logger()</code> or Python's built-in <code>logging</code> module.</p></details>

<p v-pre>服务器日志允许 MCP 工具向客户端发送调试，信息，警告，以及错误消息。 与标准 Python 日志不同， MCP 服务器日志直接向客户端发送消息，使其在客户端的界面或日志中可见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server logging allows MCP tools to send debug, info, warning, and error messages back to the client. Unlike standard Python logging, MCP server logging sends messages directly to the client, making them visible in the client's interface or logs.</p></details>

## 基本用法

<p v-pre>在任何工具函数中使用上下文记录方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the context logging methods within any tool function:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;&#10;mcp = FastMCP("LoggingDemo")&#10;&#10;@mcp.tool&#10;async def analyze_data(data: list[float], ctx: Context) -&gt; dict:&#10;    """Analyze numerical data with comprehensive logging."""&#10;    await ctx.debug("Starting analysis of numerical data")&#10;    await ctx.info(f"Analyzing {len(data)} data points")&#10;&#10;    try:&#10;        if not data:&#10;            await ctx.warning("Empty data list provided")&#10;            return {"error": "Empty data list"}&#10;&#10;        result = sum(data) / len(data)&#10;        await ctx.info(f"Analysis complete, average: {result}")&#10;        return {"average": result, "count": len(data)}&#10;&#10;    except Exception as e:&#10;        await ctx.error(f"Analysis failed: {str(e)}")&#10;        raise</code></pre>

## 日志级别

<table v-pre><tbody><tr><th>职等</th><th>使用大小写</th></tr><tr><td><code>ctx.debug()</code></td><td>诊断问题的详细执行信息</td></tr><tr><td><code>ctx.info()</code></td><td>有关正常程序执行的概况</td></tr><tr><td><code>ctx.warning()</code></td><td>可能有害的，但不能阻止处决</td></tr><tr><td><code>ctx.error()</code></td><td>可能仍然允许应用程序继续运行的错误事件</td></tr></tbody></table>

## 结构化日志

<p v-pre>所有记录方法都接受一个 <code>extra</code> 参数，用于向客户端发送结构化数据。 这对创建丰富，可查询的日志很有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All logging methods accept an <code>extra</code> parameter for sending structured data to the client. This is useful for creating rich, queryable logs.</p></details>

`python`

<pre v-pre><code>@mcp.tool&#10;async def process_transaction(transaction_id: str, amount: float, ctx: Context):&#10;    await ctx.info(&#10;        f"Processing transaction {transaction_id}",&#10;        extra={&#10;            "transaction_id": transaction_id,&#10;            "amount": amount,&#10;            "currency": "USD"&#10;        }&#10;    )</code></pre>

## 最低水平

<p v-pre>低于最低水平的消息在到达客户端之前会被丢弃。 设置全服务器默认值，设置为 <code>FastMCP(client_log_level=...)</code> 或 <code>FASTMCP_CLIENT_LOG_LEVEL</code> 设置。 在握手时代的连接上，客户端可以用 MCP <code>logging/setLevel</code> 请求来覆盖其会话;现代协议没有会话来维持该关卡，因此现代客户端在自己的日志处理器中过滤。 没有设置最低值，每个关卡都会发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages below the minimum level are dropped before they reach the client. Set a server-wide default with <code>FastMCP(client_log_level=...)</code> or the <code>FASTMCP_CLIENT_LOG_LEVEL</code> setting. On handshake-era connections a client can override it for its session with the MCP <code>logging/setLevel</code> request; the modern protocol has no session to hold that level, so a modern client filters in its own log handler instead. With no minimum set, every level is sent.</p></details>

[全局设置](/mcp/fastmcp/more/settings)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("LoggingDemo", client_log_level="warning")</code></pre>

<p v-pre>使用此服务器， <code>ctx.debug()</code> 和 <code>ctx.info()</code> 不发送任何信息，而 <code>ctx.warning()</code> 和 <code>ctx.error()</code> 则到达客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With this server, <code>ctx.debug()</code> and <code>ctx.info()</code> send nothing, while <code>ctx.warning()</code> and <code>ctx.error()</code> reach the client.</p></details>

## 服务器- 系统日志

<p v-pre>通过 <code>ctx.log()</code> 发送给客户端的消息及其方便方法也登录在服务器的日志中，处于 <code>DEBUG</code> 级。 启用调试日志在 <code>fastmcp.server.context.to_client</code> 日志上查看这些消息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Messages sent to clients via <code>ctx.log()</code> and its convenience methods are also logged to the server's log at <code>DEBUG</code> level. Enable debug logging on the <code>fastmcp.server.context.to_client</code> logger to see these messages:</p></details>

`python`

<pre v-pre><code>import logging&#10;from fastmcp.utilities.logging import get_logger&#10;&#10;to_client_logger = get_logger(name="fastmcp.server.context.to_client")&#10;to_client_logger.setLevel(level=logging.DEBUG)</code></pre>

## 客户处理

<p v-pre>日志消息通过 MCP 协议发送给客户端。 客户如何处理这些消息取决于其执行——开发客户可以实时显示日志，生产客户可以储存这些信息进行分析，整合客户可以将它们转发到外部记录系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Log messages are sent to the client through the MCP protocol. How clients handle these messages depends on their implementation—development clients may display logs in real-time, production clients may store them for analysis, and integration clients may forward them to external logging systems.</p></details>

<p v-pre>客户端登录中可以找到客户端如何处理服务器日志消息的细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Client Logging for details on how clients handle server log messages.</p></details>

[接收服务器日志](/mcp/fastmcp/clients/logging)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
