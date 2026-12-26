---
title: "智能体反馈（上游标注未发布）"
editLink: false
prev: false
next: false
outline: 2
---

# 智能体反馈（上游标注未发布）

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/agent-feedback.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

**上游标记为未发布，请勿假设当前稳定包已支持。**

<p v-pre>给特工一个工具报告能力缺失工作周旋并向你的团队建议改进</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give agents a tool to report missing capabilities, workarounds, and suggested improvements to your team.</p></details>

<p v-pre>如果一个特工通过搜索整个目录找到命令 每一次调用都会成功，用户会得到正确的顺序。 从服务器日志中你可能永远不知道代理商需要一种方法来通过跟踪号码来查找订单。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Suppose an agent finds an order by paging through your entire catalog. Every call succeeds, and the user gets the right order. From your server logs, you might never learn that the agent needed a way to look up an order by tracking number.</p></details>

<p v-pre><code>submit_feedback</code> 工具让代理商有办法告诉你。 当它遇到一个值得报告的问题时，它可以单独发出一个工具调用，描述任务和发生的事情。 它可以报告一个丢失的工具，就像你已经提供的工具一样容易。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>submit_feedback</code> tool gives the agent a way to tell you. When it encounters a problem worth reporting, it can make a separate tool call describing the task and what happened. It can report a missing tool as easily as a problem with one you already provide.</p></details>

## 你得到的，你得到的

<p v-pre>查询命令的报告可能如下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A report from the order lookup might read:</p></details>

<p v-pre>&gt;我需要通过追踪号码找到命令。 我打过调用 <code>list_orders</code> 发现它之前，我已经八次了 追踪号码过滤器能让我在一次通话中找到它</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; I needed to find an order by tracking number. I called <code>list_orders</code> eight times before I found it. A tracking-number filter would let me find it in one call.</p></details>

<p v-pre>接线员收到一个 <code>FeedbackReport</code> 。 它 <code>task</code> 的场面解释了特工希望做什么， <code>description</code> 告诉你它尝试了什么，发生了什么。 代理还可以在 <code>tool_name</code> 中命名相关工具，并在 <code>suggestion</code> 中提出修改。 后两个领域是可选的。 代理人即使没有固定的要提供，也可以描述一个漏洞。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your handler receives a <code>FeedbackReport</code>. Its <code>task</code> field explains what the agent hoped to do, and <code>description</code> tells you what it tried and what happened. The agent can also name the relevant tool in <code>tool_name</code> and propose a change in <code>suggestion</code>. Those last two fields are optional. An agent can describe a gap even when it has no fix to offer.</p></details>

## 交付报告

<p v-pre>选择您的团队将读取反馈。 将一个处理器传递给 <code>create_feedback_tool</code> ，然后用 <code>mcp.add_tool</code> 注册返回的工具。 探员们在你其他工具旁发现了它 其说明请它们每一次报告具体反馈，并省略全权证书和个人详情。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choose where your team will actually read feedback. Pass a handler to <code>create_feedback_tool</code>, then register the returned tool with <code>mcp.add_tool</code>. Agents discover it alongside your other tools. Its description invites them to report specific feedback once per task and to omit credentials and personal details.</p></details>

<p v-pre>例如，这个处理器将 JSON 报告每行一个附件到本地文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, this handler appends one JSON report per line to a local file:</p></details>

`python`

<pre v-pre><code>import json&#10;from dataclasses import asdict&#10;from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.tools.feedback import FeedbackReport, create_feedback_tool&#10;&#10;mcp = FastMCP("Orders")&#10;&#10;&#10;def save_report(report: FeedbackReport) -&gt; None:&#10;    with Path("feedback.jsonl").open("a", encoding="utf-8") as inbox:&#10;        inbox.write(json.dumps(asdict(report)) + "\n")&#10;&#10;&#10;mcp.add_tool(create_feedback_tool(handler=save_report))</code></pre>

<p v-pre>对于共享团队的收件箱，提供一个自动处理器，将每个报告发送到您的Slack频道或发布跟踪器。 FastMCP 等待处理器完成后才能确认收到。 如果交付会提出例外，代理商会收到工具错误。 你们的团队可以审查该报告，并决定建议的修改是否解决问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a shared team inbox, supply an async handler that sends each report to your Slack channel or issue tracker. FastMCP waits for the handler to finish before acknowledging receipt. If delivery raises an exception, the agent receives a tool error. Your team can review the report and decide whether the suggested change solves the problem.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
