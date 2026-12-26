---
title: "接收服务器日志"
editLink: false
prev: false
next: false
outline: 2
---

# 接收服务器日志

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/logging.mdx) · [中文站对照](https://fastmcp.cn/clients/logging)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>接收并处理来自 MCP 服务器的日志消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Receive and handle log messages from MCP servers.</p></details>

**引入版本**　2.0.0

<p v-pre>当您需要抓取或处理服务器发送的日志消息时使用此选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to capture or process log messages sent by the server.</p></details>

<p v-pre>MCP 服务器可以向客户端发送日志消息。 客户端通过日志处理器回调处理这些。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP servers can emit log messages to clients. The client handles these through a log handler callback.</p></details>

## 日志处理器

<p v-pre>创建客户端时提供一个 <code>log_handler</code> 函数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provide a <code>log_handler</code> function when creating the client:</p></details>

`python`

<pre v-pre><code>import logging&#10;from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.logging import LogMessage&#10;&#10;logging.basicConfig(&#10;    level=logging.INFO,&#10;    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'&#10;)&#10;&#10;logger = logging.getLogger(__name__)&#10;LOGGING_LEVEL_MAP = {&#10;    "DEBUG": logging.DEBUG,&#10;    "INFO": logging.INFO,&#10;    "NOTICE": logging.INFO,&#10;    "WARNING": logging.WARNING,&#10;    "ERROR": logging.ERROR,&#10;    "CRITICAL": logging.CRITICAL,&#10;    "ALERT": logging.CRITICAL,&#10;    "EMERGENCY": logging.CRITICAL,&#10;}&#10;&#10;async def log_handler(message: LogMessage):&#10;    """Forward MCP server logs to Python's logging system."""&#10;    data = message.data&#10;    if isinstance(data, dict):&#10;        msg = data.get('msg', data)&#10;        extra = data.get('extra')&#10;    else:&#10;        msg = data&#10;        extra = None&#10;&#10;    # Python's logging requires `extra` to be a mapping, but a server can send&#10;    # any JSON value, so fold anything else into the message instead.&#10;    if extra is not None and not isinstance(extra, dict):&#10;        msg = f"{msg} ({extra})"&#10;        extra = None&#10;&#10;    level = LOGGING_LEVEL_MAP.get(message.level.upper(), logging.INFO)&#10;    logger.log(level, msg, extra=extra)&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    log_handler=log_handler,&#10;)</code></pre>

<p v-pre>处理器接收一个 <code>LogMessage</code> 对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The handler receives a <code>LogMessage</code> object:</p></details>

#### LogMessage

<p v-pre><code>ResponseField name="level" type='Literal["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]'</code></p>

<p v-pre>日志级别</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The log level</p></details>

<p v-pre><code>ResponseField name="logger" type="str | None"</code></p>

<p v-pre>日志名称( 可能为无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The logger name (may be None)</p></details>

<p v-pre><code>ResponseField name="data" type="Any"</code></p>

<p v-pre>服务器发送的JSON系列日志载荷。 FastMCP 结构的日志器使用一个带有 <code>msg</code> 和 <code>extra</code> 密钥的词典，但其他 MCP 服务器可能会发送任何JSON值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The JSON-serializable log payload sent by the server. FastMCP's structured logger uses a dictionary with <code>msg</code> and <code>extra</code> keys, but other MCP servers may send any JSON value.</p></details>

## 结构化日志

<p v-pre><code>message.data</code> 属性包含服务器的JSON-序列化日志载荷。 FastMCP 服务器通常发送一个带有 <code>msg</code> 和 <code>extra</code> 密钥的词典，这样可以实现结构化的记录，并有丰富的背景信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>message.data</code> attribute contains the server's JSON-serializable log payload. FastMCP servers commonly send a dictionary with <code>msg</code> and <code>extra</code> keys, which enables structured logging with rich contextual information.</p></details>

`python`

<pre v-pre><code>from fastmcp.client.logging import LogMessage&#10;&#10;async def detailed_log_handler(message: LogMessage):&#10;    data = message.data&#10;    msg = data.get('msg', data) if isinstance(data, dict) else data&#10;    extra = data.get('extra') if isinstance(data, dict) else None&#10;&#10;    if message.level == "error":&#10;        print(f"ERROR: {msg} | Details: {extra}")&#10;    elif message.level == "warning":&#10;        print(f"WARNING: {msg} | Details: {extra}")&#10;    else:&#10;        print(f"{message.level.upper()}: {msg}")</code></pre>

<p v-pre>即使日志通过 FastMCP 代理转发，这种结构仍然保留下来，这样它就可用于调试多服务器应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This structure is preserved even when logs are forwarded through a FastMCP proxy, making it useful for debugging multi-server applications.</p></details>

## 默认行为

<p v-pre>如果您不提供自定义 <code>log_handler</code> , FastMCP 默认的处理器服务器日志通过 <code>fastmcp.client.from_server</code> 日志系统到 Python 日志系统，其严重程度匹配。 MCP 级图如下： <code>notice</code> 成为INFO; <code>alert</code> 和 <code>emergency</code> 成为CRITCAL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you do not provide a custom <code>log_handler</code>, FastMCP's default handler routes server logs to Python's logging system through the <code>fastmcp.client.from_server</code> logger, at the matching severity. The MCP levels map as follows: <code>notice</code> becomes INFO; <code>alert</code> and <code>emergency</code> become CRITICAL.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;&#10;client = Client(Path("my_mcp_server.py"))&#10;&#10;async with client:&#10;    # Server logs are forwarded at proper severity automatically&#10;    await client.call_tool("some_tool")</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
