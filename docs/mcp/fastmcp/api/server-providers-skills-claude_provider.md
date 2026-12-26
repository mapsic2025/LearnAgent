---
title: "fastmcp.server.providers.skills.claude_provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.skills.claude_provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-skills-claude_provider.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-skills-claude_provider)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Claude特异性技能提供者 Claude Code 技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude-specific skills provider for Claude Code skills.</p></details>

## 类

### `ClaudeSkillsProvider`

<p v-pre>Claude Code 技能的提供者，来自~/.claude/技能/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider for Claude Code skills from ~/.claude/skills/.</p></details>

<p v-pre>一个便利子类，将默认根设置到Claude的技能位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A convenience subclass that sets the default root to Claude's skills location.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>reload</code> :如果真，则每一次请求都要重新扫描。 默认为假。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>reload</code>: If True, re-scan on every request. Defaults to False.</p></details>

<p v-pre>- <code>supporting_files</code> :支持文件是如何被公开的\:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>supporting_files</code>: How supporting files are exposed\:</p></details>

<p v-pre>- “template”\:通过资源Template访问，隐藏在列表_资源()中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "template"\: Accessed via ResourceTemplate, hidden from list_resources().</p></details>

<p v-pre>- "资源"\:列表中每个文件作为单个资源被公开_资源().</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "resources"\: Each file exposed as individual Resource in list_resources().</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
