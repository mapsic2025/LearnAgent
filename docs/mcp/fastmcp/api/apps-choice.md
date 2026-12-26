---
title: "fastmcp.apps.choice"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.choice

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-choice.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-choice)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>选择——一个让用户从一组选项中选择的提供方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choice — a Provider that lets the user pick from a set of options.</p></details>

<p v-pre>LLM 呈现选项，用户点击一个，选择会作为消息回流到对话中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM presents options, the user clicks one, and the selection flows back into the conversation as a message.</p></details>

<p v-pre>要求 <code>fastmcp[apps]</code> (预发-ui).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires <code>fastmcp[apps]</code> (prefab-ui).</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.apps.choice 导入选择</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.choice import Choice</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_professor(Choice ()) 互联网档案馆的存檔，存档日期2013-03-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(Choice())</p></details>

## 类

### `Choice`

<p v-pre>一个让用户从一组选项中选择的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Provider that lets the user choose from a set of options.</p></details>

<p v-pre>LLM调用 <code>choose</code> ，并附有一个快速和选项列表。 用户看到一张卡片，每个选项有一个按钮。 点击按钮将选择内容通过 <code>SendMessage</code> 重新发送到对话中，触发LLM的下一个转弯。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM calls <code>choose</code> with a prompt and a list of options. The user sees a card with one button per option. Clicking a button sends the selection back into the conversation via <code>SendMessage</code>, triggering the LLM's next turn.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.apps.choice 导入选择</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.choice import Choice</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_professor(Choice ()) 互联网档案馆的存檔，存档日期2013-03-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(Choice())</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
