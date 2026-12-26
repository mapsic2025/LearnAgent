---
title: "监控进度"
editLink: false
prev: false
next: false
outline: 2
---

# 监控进度

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/progress.mdx) · [中文站对照](https://fastmcp.cn/clients/progress)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>处理来自长期服务器操作的进度通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle progress notifications from long-running server operations.</p></details>

**引入版本**　2.3.5

<p v-pre>需要跟踪长期运行的进度时使用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to track progress of long-running operations.</p></details>

<p v-pre>MCP 服务器可以在操作期间报告进度。 客户端通过进度处理器接收这些更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP servers can report progress during operations. The client receives these updates through a progress handler.</p></details>

## 处理进程

<p v-pre>创建客户端时设置处理器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set a handler when creating the client:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;&#10;async def progress_handler(&#10;    progress: float,&#10;    total: float | None,&#10;    message: str | None&#10;) -&gt; None:&#10;    if total:&#10;        percentage = (progress / total) * 100&#10;        print(f"Progress: {percentage:.1f}% - {message or ''}")&#10;    else:&#10;        print(f"Progress: {progress} - {message or ''}")&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    progress_handler=progress_handler&#10;)</code></pre>

<p v-pre>处理器得到三个参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The handler receives three parameters:</p></details>

#### 处理器参数

<p v-pre><code>ResponseField name="progress" type="float"</code></p>

<p v-pre>当前进度值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Current progress value</p></details>

<p v-pre><code>ResponseField name="total" type="float | None"</code></p>

<p v-pre>预期总值(如果未知，可能为无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expected total value (may be None if unknown)</p></details>

<p v-pre><code>ResponseField name="message" type="str | None"</code></p>

<p v-pre>可选状态消息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional status message</p></details>

## 逐个调用处理器

<p v-pre>覆盖客户端处理器特定工具调用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override the client-level handler for specific tool calls:</p></details>

`python`

<pre v-pre><code>async with client:&#10;    result = await client.call_tool(&#10;        "long_running_task",&#10;        {"param": "value"},&#10;        progress_handler=my_progress_handler&#10;    )</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
