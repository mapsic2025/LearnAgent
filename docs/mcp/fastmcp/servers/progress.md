---
title: "报告进度"
editLink: false
prev: false
next: false
outline: 2
---

# 报告进度

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/progress.mdx) · [中文站对照](https://fastmcp.cn/servers/progress)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>通过上下文向客户提供长期运行进度的最新情况 MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update clients on the progress of long-running operations through the MCP context.</p></details>

<p v-pre>进度报告允许 MCP 工具向客户通报长期运行的进度。 客户可以在耗时的任务中显示进度指标，并提供更好的用户经验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Progress reporting allows MCP tools to notify clients about the progress of long-running operations. Clients can display progress indicators and provide better user experience during time-consuming tasks.</p></details>

## 基本用法

<p v-pre>使用 <code>ctx.report_progress()</code> 向客户端发送进度更新。 该方法接受一个 <code>progress</code> 值，代表工作完成程度，一个可选 <code>total</code> 代表全部工作范围，和一个可选 <code>message</code> 带有人可读状态文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>ctx.report_progress()</code> to send progress updates to the client. The method accepts a <code>progress</code> value representing how much work is complete, an optional <code>total</code> representing the full scope of work, and an optional <code>message</code> with human-readable status text.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Context&#10;import asyncio&#10;&#10;mcp = FastMCP("ProgressDemo")&#10;&#10;@mcp.tool&#10;async def process_items(items: list[str], ctx: Context) -&gt; dict:&#10;    """Process a list of items with progress updates."""&#10;    total = len(items)&#10;    results = []&#10;&#10;    for i, item in enumerate(items):&#10;        await ctx.report_progress(progress=i, total=total, message=f"Processing {item}")&#10;        await asyncio.sleep(0.1)&#10;        results.append(item.upper())&#10;&#10;    await ctx.report_progress(progress=total, total=total)&#10;    return {"processed": len(results), "results": results}</code></pre>

## 进度模式

<table v-pre><tbody><tr><th>模式</th><th>描述</th><th>示例</th></tr><tr><td>百分比</td><td>进展为0-100个百分点</td><td><code>progress=75, total=100</code></td></tr><tr><td>绝对</td><td>已知数的已完成项目</td><td><code>progress=3, total=10</code></td></tr><tr><td>不确定</td><td>进展无已知终点</td><td><code>progress=files_found</code> (无总计)</td></tr></tbody></table>

<p v-pre>对于多阶段操作，将每个阶段映射到总进度范围的一部分。 四阶段操作可能分配0.25%用于验证，25-60%用于出口，60-80%用于转化，80-100%用于进口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For multi-stage operations, map each stage to a portion of the total progress range. A four-stage operation might allocate 0-25% to validation, 25-60% to export, 60-80% to transform, and 80-100% to import.</p></details>

## 客户需求

<p v-pre>进度报告要求客户支持处理进展情况。 客户端必须在初始请求中发送一个 <code>progressToken</code> 以接收进度更新。 如果没有提供进度符号，进度调用就没有效果(它们不会出错). 在后台任务中， <code>ctx.report_progress()</code> 记录了任务的进展，而客户端读取的是任务状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Progress reporting requires clients to support progress handling. Clients must send a <code>progressToken</code> in the initial request to receive progress updates. If no progress token is provided, progress calls have no effect (they don't error). Inside a background task, <code>ctx.report_progress()</code> records progress on the task instead, where the client reads it with the task's status.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre>关于实施客户端进度处理的细节，见客户端进度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Client Progress for details on implementing client-side progress handling.</p></details>

[监控进度](/mcp/fastmcp/clients/progress)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
