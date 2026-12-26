import{_ as t,o as a,c as o,a2 as s}from"./chunks/framework.B3-UceDD.js";const p=JSON.parse('{"title":"接收服务器日志","description":"","frontmatter":{"title":"接收服务器日志","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/logging.md","filePath":"mcp/fastmcp/clients/logging.md"}'),n={name:"mcp/fastmcp/clients/logging.md"};function r(l,e,c,i,g,d){return a(),o("div",null,[...e[0]||(e[0]=[s(`<h1 id="接收服务器日志" tabindex="-1">接收服务器日志 <a class="header-anchor" href="#接收服务器日志" aria-label="Permalink to &quot;接收服务器日志&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/logging.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/logging" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>接收并处理来自 MCP 服务器的日志消息。</p><details class="mcp-en"><summary>英文对照</summary><p>Receive and handle log messages from MCP servers.</p></details><p><strong>引入版本</strong>　2.0.0</p><p>当您需要抓取或处理服务器发送的日志消息时使用此选项。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to capture or process log messages sent by the server.</p></details><p>MCP 服务器可以向客户端发送日志消息。 客户端通过日志处理器回调处理这些。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers can emit log messages to clients. The client handles these through a log handler callback.</p></details><h2 id="日志处理器" tabindex="-1">日志处理器 <a class="header-anchor" href="#日志处理器" aria-label="Permalink to &quot;日志处理器&quot;">​</a></h2><p>创建客户端时提供一个 <code>log_handler</code> 函数：</p><details class="mcp-en"><summary>英文对照</summary><p>Provide a <code>log_handler</code> function when creating the client:</p></details><p><code>python</code></p><pre><code>import logging
from pathlib import Path

from fastmcp import Client
from fastmcp.client.logging import LogMessage

logging.basicConfig(
    level=logging.INFO,
    format=&#39;%(asctime)s - %(name)s - %(levelname)s - %(message)s&#39;
)

logger = logging.getLogger(__name__)
LOGGING_LEVEL_MAP = {
    &quot;DEBUG&quot;: logging.DEBUG,
    &quot;INFO&quot;: logging.INFO,
    &quot;NOTICE&quot;: logging.INFO,
    &quot;WARNING&quot;: logging.WARNING,
    &quot;ERROR&quot;: logging.ERROR,
    &quot;CRITICAL&quot;: logging.CRITICAL,
    &quot;ALERT&quot;: logging.CRITICAL,
    &quot;EMERGENCY&quot;: logging.CRITICAL,
}

async def log_handler(message: LogMessage):
    &quot;&quot;&quot;Forward MCP server logs to Python&#39;s logging system.&quot;&quot;&quot;
    data = message.data
    if isinstance(data, dict):
        msg = data.get(&#39;msg&#39;, data)
        extra = data.get(&#39;extra&#39;)
    else:
        msg = data
        extra = None

    # Python&#39;s logging requires \`extra\` to be a mapping, but a server can send
    # any JSON value, so fold anything else into the message instead.
    if extra is not None and not isinstance(extra, dict):
        msg = f&quot;{msg} ({extra})&quot;
        extra = None

    level = LOGGING_LEVEL_MAP.get(message.level.upper(), logging.INFO)
    logger.log(level, msg, extra=extra)

client = Client(
    Path(&quot;my_mcp_server.py&quot;),
    log_handler=log_handler,
)</code></pre><p>处理器接收一个 <code>LogMessage</code> 对象：</p><details class="mcp-en"><summary>英文对照</summary><p>The handler receives a <code>LogMessage</code> object:</p></details><h4 id="logmessage" tabindex="-1">LogMessage <a class="header-anchor" href="#logmessage" aria-label="Permalink to &quot;LogMessage&quot;">​</a></h4><p><code>ResponseField name=&quot;level&quot; type=&#39;Literal[&quot;debug&quot;, &quot;info&quot;, &quot;notice&quot;, &quot;warning&quot;, &quot;error&quot;, &quot;critical&quot;, &quot;alert&quot;, &quot;emergency&quot;]&#39;</code></p><p>日志级别</p><details class="mcp-en"><summary>英文对照</summary><p>The log level</p></details><p><code>ResponseField name=&quot;logger&quot; type=&quot;str | None&quot;</code></p><p>日志名称( 可能为无)</p><details class="mcp-en"><summary>英文对照</summary><p>The logger name (may be None)</p></details><p><code>ResponseField name=&quot;data&quot; type=&quot;Any&quot;</code></p><p>服务器发送的JSON系列日志载荷。 FastMCP 结构的日志器使用一个带有 <code>msg</code> 和 <code>extra</code> 密钥的词典，但其他 MCP 服务器可能会发送任何JSON值。</p><details class="mcp-en"><summary>英文对照</summary><p>The JSON-serializable log payload sent by the server. FastMCP&#39;s structured logger uses a dictionary with <code>msg</code> and <code>extra</code> keys, but other MCP servers may send any JSON value.</p></details><h2 id="结构化日志" tabindex="-1">结构化日志 <a class="header-anchor" href="#结构化日志" aria-label="Permalink to &quot;结构化日志&quot;">​</a></h2><p><code>message.data</code> 属性包含服务器的JSON-序列化日志载荷。 FastMCP 服务器通常发送一个带有 <code>msg</code> 和 <code>extra</code> 密钥的词典，这样可以实现结构化的记录，并有丰富的背景信息。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>message.data</code> attribute contains the server&#39;s JSON-serializable log payload. FastMCP servers commonly send a dictionary with <code>msg</code> and <code>extra</code> keys, which enables structured logging with rich contextual information.</p></details><p><code>python</code></p><pre><code>from fastmcp.client.logging import LogMessage

async def detailed_log_handler(message: LogMessage):
    data = message.data
    msg = data.get(&#39;msg&#39;, data) if isinstance(data, dict) else data
    extra = data.get(&#39;extra&#39;) if isinstance(data, dict) else None

    if message.level == &quot;error&quot;:
        print(f&quot;ERROR: {msg} | Details: {extra}&quot;)
    elif message.level == &quot;warning&quot;:
        print(f&quot;WARNING: {msg} | Details: {extra}&quot;)
    else:
        print(f&quot;{message.level.upper()}: {msg}&quot;)</code></pre><p>即使日志通过 FastMCP 代理转发，这种结构仍然保留下来，这样它就可用于调试多服务器应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>This structure is preserved even when logs are forwarded through a FastMCP proxy, making it useful for debugging multi-server applications.</p></details><h2 id="默认行为" tabindex="-1">默认行为 <a class="header-anchor" href="#默认行为" aria-label="Permalink to &quot;默认行为&quot;">​</a></h2><p>如果您不提供自定义 <code>log_handler</code> , FastMCP 默认的处理器服务器日志通过 <code>fastmcp.client.from_server</code> 日志系统到 Python 日志系统，其严重程度匹配。 MCP 级图如下： <code>notice</code> 成为INFO; <code>alert</code> 和 <code>emergency</code> 成为CRITCAL.</p><details class="mcp-en"><summary>英文对照</summary><p>If you do not provide a custom <code>log_handler</code>, FastMCP&#39;s default handler routes server logs to Python&#39;s logging system through the <code>fastmcp.client.from_server</code> logger, at the matching severity. The MCP levels map as follows: <code>notice</code> becomes INFO; <code>alert</code> and <code>emergency</code> become CRITICAL.</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client

client = Client(Path(&quot;my_mcp_server.py&quot;))

async with client:
    # Server logs are forwarded at proper severity automatically
    await client.call_tool(&quot;some_tool&quot;)</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,41)])])}const u=t(n,[["render",r]]);export{p as __pageData,u as default};
