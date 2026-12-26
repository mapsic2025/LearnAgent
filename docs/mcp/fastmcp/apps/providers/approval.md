---
title: "审批"
editLink: false
prev: false
next: false
outline: 2
---

# 审批

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/providers/approval.mdx) · [中文站对照](https://fastmcp.cn/apps/providers/approval)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>人员在外行动批准门</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Human-in-the-loop approval gates for agent actions</p></details>

**引入版本**　3.2.0

<p v-pre><code>Approval</code> 在任何服务器中都增加了一个人入LOOOP确认步骤。 LLM呈现它将要做的事，用户通过按钮批准或拒绝，决定作为消息回流到对话中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Approval</code> adds a human-in-the-loop confirmation step to any server. The LLM presents what it's about to do, the user approves or rejects via buttons, and the decision flows back into the conversation as a message.</p></details>

![FastMCP 示例](/fastmcp-images/apps/images/app-approval.png)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.apps.approval import Approval&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_provider(Approval())</code></pre>

<p v-pre>登记一个单一工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This registers a single tool:</p></details>

<table v-pre><tbody><tr><th>工具</th><th>可见度</th><th>用途</th></tr><tr><td><code>request_approval</code></td><td>型号</td><td>显示批准卡，将用户的决定作为信息发送回</td></tr></tbody></table>

<p v-pre>LLM调用 <code>request_approval</code> ，只要它即将采取重大行动，就附有摘要(和可选细节). 用户看到一张带有批准和拒绝按钮的卡片。 点击任意一种都会通过 <code>SendMessage</code> 向对话中回传一个消息，这触发了LLM的下一个转弯。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM calls <code>request_approval</code> with a summary (and optional details) whenever it's about to take a significant action. The user sees a card with Approve and Reject buttons. Clicking either sends a message back into the conversation via <code>SendMessage</code>, which triggers the LLM's next turn.</p></details>

<p v-pre>消息看起来像是来自用户：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The message looks like it came from the user:</p></details>

<pre v-pre><code>"Deploy v3.2 to production" — I selected: Approve</code></pre>

**说明**

<p v-pre>批准是一个咨询门，而不是一个执行机制。 对话在卡开时没有被屏蔽——用户可以继续打字，一个确定的LLM可以不等待就继续。 把它当作一个强大的UX信号，鼓励确认，而不是安全边界。 对于硬执行，在工具执行中执行批准逻辑服务器侧。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Approval is an advisory gate, not an enforcement mechanism. The conversation isn't blocked while the card is open — the user can keep typing, and a determined LLM could proceed without waiting. Think of it as a strong UX signal that encourages confirmation, not a security boundary. For hard enforcement, implement approval logic server-side in your tool implementations.</p></details>

## 配置

<p v-pre>构造器设置默认; LLM可以覆盖每个选项，除了 <code>name</code> 通过工具参数调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The constructor sets defaults; the LLM can override every option except <code>name</code> per call via tool arguments.</p></details>

`python`

<pre v-pre><code>from fastmcp.apps.approval import Approval&#10;&#10;Approval(&#10;    name="Approval",              # App name&#10;    title="Approval Required",    # Card heading&#10;    approve_text="Approve",       # Approve button label&#10;    reject_text="Reject",         # Reject button label&#10;    approve_variant="default",    # "default", "destructive", "success", "info"&#10;    reject_variant="outline",     # same options plus "outline"&#10;)</code></pre>

<p v-pre>LLM可以通过它传递给的论据来定制每次引用 <code>request_approval</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM can customize each invocation through the arguments it passes to <code>request_approval</code>:</p></details>

`json`

<pre v-pre><code>{&#10;  "summary": "Delete 47 files from /tmp",&#10;  "details": "This cannot be undone.",&#10;  "title": "Destructive Action",&#10;  "approve_text": "Delete",&#10;  "approve_variant": "destructive",&#10;  "reject_text": "Keep files"&#10;}</code></pre>

## 工作原理

<p v-pre>当用户点击一个按钮时，会发生两件事：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the user clicks a button, two things happen:</p></details>

<p v-pre>1. <code>SendMessage</code> 将决定作为用户信息推入对话</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. <code>SendMessage</code> pushes the decision into the conversation as a user message</p></details>

<p v-pre>2. <code>SetState("decided", True)</code> 将按钮替换为"发送回复".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. <code>SetState("decided", True)</code> replaces the buttons with "Response sent."</p></details>

<p v-pre>工具描述指示LLM在继续前停止并等待"我选择的："的消息。 如果批准，则继续。 如果被拒绝，它承认并询问如何进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool description instructs the LLM to stop and wait for the "I selected:" message before proceeding. If approved, it continues. If rejected, it acknowledges and asks how to proceed.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
