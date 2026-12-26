import{_ as a,o as t,c as s,a2 as r}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"监控进度","description":"","frontmatter":{"title":"监控进度","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/progress.md","filePath":"mcp/fastmcp/clients/progress.md"}'),o={name:"mcp/fastmcp/clients/progress.md"};function n(p,e,l,c,m,i){return t(),s("div",null,[...e[0]||(e[0]=[r(`<h1 id="监控进度" tabindex="-1">监控进度 <a class="header-anchor" href="#监控进度" aria-label="Permalink to &quot;监控进度&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/progress.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/progress" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>处理来自长期服务器操作的进度通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Handle progress notifications from long-running server operations.</p></details><p><strong>引入版本</strong>　2.3.5</p><p>需要跟踪长期运行的进度时使用此功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to track progress of long-running operations.</p></details><p>MCP 服务器可以在操作期间报告进度。 客户端通过进度处理器接收这些更新。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers can report progress during operations. The client receives these updates through a progress handler.</p></details><h2 id="处理进程" tabindex="-1">处理进程 <a class="header-anchor" href="#处理进程" aria-label="Permalink to &quot;处理进程&quot;">​</a></h2><p>创建客户端时设置处理器：</p><details class="mcp-en"><summary>英文对照</summary><p>Set a handler when creating the client:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client

async def progress_handler(
    progress: float,
    total: float | None,
    message: str | None
) -&gt; None:
    if total:
        percentage = (progress / total) * 100
        print(f&quot;Progress: {percentage:.1f}% - {message or &#39;&#39;}&quot;)
    else:
        print(f&quot;Progress: {progress} - {message or &#39;&#39;}&quot;)

client = Client(
    Path(&quot;my_mcp_server.py&quot;),
    progress_handler=progress_handler
)</code></pre><p>处理器得到三个参数：</p><details class="mcp-en"><summary>英文对照</summary><p>The handler receives three parameters:</p></details><h4 id="处理器参数" tabindex="-1">处理器参数 <a class="header-anchor" href="#处理器参数" aria-label="Permalink to &quot;处理器参数&quot;">​</a></h4><p><code>ResponseField name=&quot;progress&quot; type=&quot;float&quot;</code></p><p>当前进度值</p><details class="mcp-en"><summary>英文对照</summary><p>Current progress value</p></details><p><code>ResponseField name=&quot;total&quot; type=&quot;float | None&quot;</code></p><p>预期总值(如果未知，可能为无)</p><details class="mcp-en"><summary>英文对照</summary><p>Expected total value (may be None if unknown)</p></details><p><code>ResponseField name=&quot;message&quot; type=&quot;str | None&quot;</code></p><p>可选状态消息</p><details class="mcp-en"><summary>英文对照</summary><p>Optional status message</p></details><h2 id="逐个调用处理器" tabindex="-1">逐个调用处理器 <a class="header-anchor" href="#逐个调用处理器" aria-label="Permalink to &quot;逐个调用处理器&quot;">​</a></h2><p>覆盖客户端处理器特定工具调用：</p><details class="mcp-en"><summary>英文对照</summary><p>Override the client-level handler for specific tool calls:</p></details><p><code>python</code></p><pre><code>async with client:
    result = await client.call_tool(
        &quot;long_running_task&quot;,
        {&quot;param&quot;: &quot;value&quot;},
        progress_handler=my_progress_handler
    )</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,34)])])}const h=a(o,[["render",n]]);export{u as __pageData,h as default};
