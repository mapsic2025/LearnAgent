---
title: "客户端后台任务"
editLink: false
prev: false
next: false
outline: 2
---

# 客户端后台任务

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/tasks.mdx) · [中文站对照](https://fastmcp.cn/clients/tasks)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>拨打长跑工具而不阻拦，回答他们问中跑的问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call long-running tools without blocking, and answer questions they ask mid-run.</p></details>

**引入版本**　4.0.0

<p v-pre>一些工具调用需要一段时间。 MCP 后台任务扩展让服务器在背景中运行一个而不是将请求打开， FastMCP 客户端为您驱动整个事务——大部分时候你不需要知道一个调用是被任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some tool calls take a while. The MCP background tasks extension lets a server run one in the background instead of holding the request open, and FastMCP's client drives the whole thing for you — most of the time you don't need to know a call was tasked at all.</p></details>

**说明**

<p v-pre>客户任务支持是选择进入。 安装 <code>fastmcp-tasks</code> 包( <code>pip install "fastmcp[tasks]"</code> )并导入——在任何地方导入 <code>fastmcp_tasks</code> (您要使用 <code>call_tool_task</code> )，可以为过程中的每 <code>Client</code> 个任务支持。 没有它，一个 <code>Client</code> 就从来不广告任务能力，所以服务器会同步运行它的调用，而后台任务根本就没有发生。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client task support is opt-in. Install the <code>fastmcp-tasks</code> package (<code>pip install "fastmcp[tasks]"</code>) and import it — importing <code>fastmcp_tasks</code> anywhere (which you do to use <code>call_tool_task</code>) enables task support for every <code>Client</code> in the process. Without it, a <code>Client</code> never advertises the tasks capability, so the server runs its calls synchronously and background tasks simply don't happen.</p></details>

<p v-pre>任务还需要现代协议。 能力通过 <code>2026-07-28</code> 连接谈判。 <code>mode="auto"</code> (客户端默认) 自动谈判; <code>mode="legacy"</code> 从未谈判过。 见协议谈判。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tasks also require the modern protocol. The capability is negotiated over <code>2026-07-28</code> connections. <code>mode="auto"</code> (the client default) negotiates it automatically; <code>mode="legacy"</code> never does. See protocol negotiation.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

## 透明调用

<p v-pre>任务支持启用后，请拨打工具。 如果服务器运行它作为后台任务， <code>call_tool</code> 投票结果在引擎盖下完成，并返回从同步调用得到的相同结果——任务是隐形的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With task support enabled, just call the tool. If the server runs it as a background task, <code>call_tool</code> polls it to completion under the hood and returns the same result you'd get from a synchronous call — the task is invisible.</p></details>

`python`

<pre v-pre><code>import fastmcp_tasks  # enables client task support&#10;from fastmcp import Client&#10;&#10;async with Client(server, mode="auto") as client:&#10;    result = await client.call_tool("slow_computation", {"duration": 10})&#10;    print(result.data)</code></pre>

<p v-pre>这是大多数代码的正确默认：它不管服务器是否实际执行调用任务都会起作用，因此可以不检查服务器能力而写出普通的工具调用代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the right default for most code: it works whether or not the server actually tasks the call, so you can write ordinary tool-calling code without checking server capabilities.</p></details>

## 明确执行任务

<p v-pre>当您想要在任务运行时做其他工作时——或者检查，或者取消——使用 <code>call_tool_task</code> 代替。 它立即返回一个 <code>ToolTask</code> 手柄，而不是等待完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you want to do other work while a task runs — or check on it, or cancel it — use <code>call_tool_task</code> instead. It returns a <code>ToolTask</code> handle immediately rather than waiting for completion.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp_tasks import call_tool_task&#10;&#10;async with Client(server, mode="auto") as client:&#10;    task = await call_tool_task(client, "slow_computation", {"duration": 10})&#10;    print(f"Task started: {task.task_id}")&#10;&#10;    # Do other work while it runs...&#10;&#10;    result = await task.result()</code></pre>

<p v-pre><code>call_tool_task</code> 要求服务器将调用作为任务实际运行——如果工具不是 <code>task=True</code> ，或者服务器没有任务扩展注册，它会提高 <code>ToolError</code> . 需要特定手柄时使用; 只需要结果时使用 <code>call_tool</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>call_tool_task</code> requires the server to actually run the call as a task — if the tool isn't <code>task=True</code>, or the server doesn't have the tasks extension registered, it raises <code>ToolError</code>. Use it when you specifically need the handle; use <code>call_tool</code> when you just want the result.</p></details>

### 检查状态

`python`

<pre v-pre><code>status = await task.status()&#10;print(f"{status.status}: {status.status_message}")&#10;# status.status is "working", "input_required", "completed", "failed", or "cancelled"</code></pre>

### 正在与控件一起等待

<p v-pre><code>task.wait()</code> 民意调查直到一个终端状态(或你所命名的特定状态)，不回答任务要求的任何输入——当你想观察一个 <code>input_required</code> 时使用它，而不是自动回答。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>task.wait()</code> polls until a terminal state (or a specific one you name), without answering any input the task asks for — use it when you want to observe an <code>input_required</code> pause yourself rather than have it answered automatically.</p></details>

`python`

<pre v-pre><code># Wait up to 30 seconds for completion&#10;status = await task.wait(timeout=30.0)&#10;&#10;# Wait for a specific state&#10;status = await task.wait(state="input_required", timeout=30.0)</code></pre>

### 获取结果

<p v-pre><code>task.result()</code> 驱动任务的其他方式——包括回答它要求的任何输入——并返回完成的结果，与 <code>client.call_tool</code> 一样。 直接等待任务就是这个的简称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>task.result()</code> drives the task the rest of the way — including answering any input it asks for — and returns the finished result, same as <code>client.call_tool</code> would. Awaiting the task directly is shorthand for this.</p></details>

`python`

<pre v-pre><code>result = await task.result()&#10;# or: result = await task</code></pre>

<p v-pre>默认情况下，一个失败或取消的任务会提高 <code>ToolError</code> . 传 <code>raise_on_error=False</code> 至 <code>call_tool_task</code> 以获得一个错误结果反之。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default a failed or cancelled task raises <code>ToolError</code>. Pass <code>raise_on_error=False</code> to <code>call_tool_task</code> to get an error result back instead.</p></details>

### 取消请求

`python`

<pre v-pre><code>await task.cancel()</code></pre>

<p v-pre>取消是合作性的——任务在服务器通知请求前可能仍然会完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cancellation is cooperative — the task may still finish before the server notices the request.</p></details>

## 回答问题

<p v-pre>任务可以部分地暂停提问，就像前方多轮旅行工具所做的那样。 传一个 <code>elicitation_handler</code> 以及两者 <code>call_tool</code> 财务报告和已审计财务报表 <code>task.result()</code> 自动回答，作为推动任务完成的一部分：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A task can pause partway through to ask a question, the same way a foreground multi-round-trip tool does. Pass an <code>elicitation_handler</code> and both <code>call_tool</code> and <code>task.result()</code> answer it automatically as part of driving the task to completion:</p></details>

[征询用户输入](/mcp/fastmcp/clients/elicitation)

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;async def handle_elicitation(message, response_type, params, context):&#10;    return {"cuisine": "Thai", "vegetarian": True}&#10;&#10;async with Client(server, mode="auto", elicitation_handler=handle_elicitation) as client:&#10;    result = await client.call_tool("plan_dinner", {})&#10;    print(result.data)</code></pre>

<p v-pre>没有 <code>elicitation_handler</code> ，一个要求输入的任务会增加 <code>ToolError</code> 而不是挂。 查看服务器侧后台任务，查看工具如何首先提问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without an <code>elicitation_handler</code>, a task that asks for input raises <code>ToolError</code> rather than hanging. See server-side background tasks for how a tool asks a question in the first place.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

## 示例

<p v-pre>将它合并起来，这里有一个客户端，它与 <code>call_tool_task</code> 提交后台任务，等待结果：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Putting it together, here is a client that submits a background task with <code>call_tool_task</code> and awaits its result:</p></details>

`python`

<pre v-pre><code>import asyncio&#10;from fastmcp import Client&#10;from fastmcp_tasks import call_tool_task&#10;&#10;server = "http://localhost:8000/mcp"&#10;&#10;async def main():&#10;    async with Client(server, mode="auto") as client:&#10;        # Return immediately and drive the task yourself&#10;        task = await call_tool_task(client, "slow_computation", {"duration": 10})&#10;        print(f"Task started: {task.task_id}")&#10;&#10;        # Do other work while the task runs&#10;        while True:&#10;            status = await task.status()&#10;            if status.status in ("completed", "failed", "cancelled"):&#10;                break&#10;            print(f"Still working... ({status.status})")&#10;            await asyncio.sleep(1)&#10;&#10;        result = await task.result()&#10;        print(f"Result: {result.data}")&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>查看服务器后台任务，以了解如何启用服务器侧的后台任务支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Server Background Tasks for how to enable background task support on the server side.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
