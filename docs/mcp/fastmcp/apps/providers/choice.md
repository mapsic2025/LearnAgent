---
title: "选择器"
editLink: false
prev: false
next: false
outline: 2
---

# 选择器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/providers/choice.mdx) · [中文站对照](https://fastmcp.cn/apps/providers/choice)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>提供可点击选项，而不是自由文本回复</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Present clickable options instead of free-text responses</p></details>

**引入版本**　3.2.0

<p v-pre><code>Choice</code> 让LLM以可点击按钮的形式呈现一组选项，而不是要求用户输入一个响应。 选择作为消息回流到对话中，给予LLM干净的结构化输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Choice</code> lets the LLM present a set of options as clickable buttons instead of asking the user to type a response. The selection flows back into the conversation as a message, giving the LLM clean structured input.</p></details>

![FastMCP 示例](/fastmcp-images/apps/images/app-choice.png)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.apps.choice import Choice&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_provider(Choice())</code></pre>

<p v-pre>登记一个单一工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This registers a single tool:</p></details>

<table v-pre><tbody><tr><th>工具</th><th>可见度</th><th>用途</th></tr><tr><td><code>choose</code></td><td>型号</td><td>显示带有可点击选项的卡片，将选择区作为消息发回</td></tr></tbody></table>

<p v-pre>LLM调用 <code>choose</code> ，并附有一个快速和选项列表。 用户看到一张卡片，每个选项有一个按钮。 点击一个会向对话中发出一个消息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM calls <code>choose</code> with a prompt and a list of options. The user sees a card with one button per option. Clicking one sends a message back into the conversation:</p></details>

<pre v-pre><code>"Which deployment strategy?" — I selected: Blue-green</code></pre>

**说明**

<p v-pre>这是一种咨询互动，而不是强制执行机制。 对话在卡开时没有被屏蔽——用户可以继续打字，LLM可以不等待就继续。 工具描述指示LLM停止等待"我选择："的响应，但硬执行，执行选择逻辑服务器侧。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is an advisory interaction, not an enforcement mechanism. The conversation isn't blocked while the card is open — the user can keep typing, and the LLM could proceed without waiting. The tool description instructs the LLM to stop and wait for the "I selected:" response, but for hard enforcement, implement selection logic server-side.</p></details>

## 配置

<p v-pre>构造器设置默认; LLM 能够覆盖 <code>title</code> / 调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The constructor sets defaults; the LLM can override <code>title</code> per-call.</p></details>

`python`

<pre v-pre><code>from fastmcp.apps.choice import Choice&#10;&#10;Choice(&#10;    name="Choice",             # App name&#10;    title="Choose an Option",  # Default card heading&#10;    variant="outline",         # Button style for all options&#10;)</code></pre>

<p v-pre>LLM提供它传递给 <code>choose</code> 的参数中每个调用选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM provides the options per call in the arguments it passes to <code>choose</code>:</p></details>

`json`

<pre v-pre><code>{&#10;  "prompt": "What should we have for lunch?",&#10;  "options": ["Pizza", "Tacos", "Ramen", "Salad"],&#10;  "title": "The Important Questions"&#10;}</code></pre>

## 工作原理

<p v-pre>每个选项都会在垂直堆栈中作为全宽按钮制作。 当用户点击一个时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each option renders as a full-width button in a vertical stack. When the user clicks one:</p></details>

<p v-pre>1. <code>SendMessage</code> 将选择作为用户消息推入对话中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. <code>SendMessage</code> pushes the selection into the conversation as a user message</p></details>

<p v-pre>2. <code>SetState("decided", True)</code> 将按钮替换为"发送回复".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. <code>SetState("decided", True)</code> replaces the buttons with "Response sent."</p></details>

<p v-pre>工具描述指示LLM在继续使用用户选择的任意操作之前，先停止并等待"我选中的："消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool description instructs the LLM to stop and wait for the "I selected:" message before proceeding with whatever the user chose.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
