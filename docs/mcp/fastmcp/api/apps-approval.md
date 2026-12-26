---
title: "fastmcp.apps.approval"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.approval

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-approval.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-approval)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>批准——一个向任何服务器添加人入LOOOP批准(Human-in-to-loop)的提供商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Approval — a Provider that adds human-in-the-loop approval to any server.</p></details>

<p v-pre>LLM给出了它将要做的事情的概要，用户通过按钮批准或拒绝。 结果被作为信息送回对话中，促使LLM的下一个转折。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM presents a summary of what it's about to do, and the user approves or rejects via buttons. The result is sent back into the conversation as a message, prompting the LLM's next turn.</p></details>

<p v-pre>要求 <code>fastmcp[apps]</code> (预发-ui).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires <code>fastmcp[apps]</code> (prefab-ui).</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>从快递导入 FastMCP 从快递导入批准</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.approval import Approval</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_professor(Approval ())</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(Approval())</p></details>

## 类

### `Approval`

<p v-pre>一个在服务器上添加人行即时批准功能的提供商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Provider that adds human-in-the-loop approval to a server.</p></details>

<p v-pre>LLM将 <code>request_approval</code> 工具称为有摘要和可选细节。 用户看到一张批准卡，上面有批准和拒绝按钮。 点击任意一键，就会向对话中发出回信息(通过 <code>SendMessage</code> )，触发LLM的下一个转弯。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM calls the <code>request_approval</code> tool with a summary and optional details. The user sees an approval card with Approve and Reject buttons. Clicking either sends a message back into the conversation (via <code>SendMessage</code>), triggering the LLM's next turn.</p></details>

<p v-pre>消息出现时似乎用户发送了，因此LLM看到了类似的东西 <code>'"Deploy v3.2 to production" is APPROVED'</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The message appears as if the user sent it, so the LLM sees something like <code>'"Deploy v3.2 to production" is APPROVED'</code>.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从快递导入 FastMCP 从快递导入批准</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.approval import Approval</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_professor(Approval ())</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(Approval())</p></details>

<p v-pre>自定义：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Customized::</p></details>

<p v-pre>批准(标题=“部署门”，批准_文本=“飞船”，批准_变量=“默认”，拒绝_文本=“Abort”，拒绝_变量=“毁灭”,)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Approval( title="Deploy Gate", approve_text="Ship it", approve_variant="default", reject_text="Abort", reject_variant="destructive", )</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
