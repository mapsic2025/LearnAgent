---
title: "fastmcp.server.providers.skills.vendor_providers"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.skills.vendor_providers

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-skills-vendor_providers.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-skills-vendor_providers)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>各种AI编码平台的供应商特有技能提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Vendor-specific skills providers for various AI coding platforms.</p></details>

## 类

### `CursorSkillsProvider`

<p v-pre>游乐技巧来自~/.cursor/技巧/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor skills from ~/.cursor/skills/.</p></details>

### `VSCodeSkillsProvider`

<p v-pre>VS代码技能来自~/.copilot/wills/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>VS Code skills from ~/.copilot/skills/.</p></details>

### `CodexSkillsProvider`

<p v-pre>代码技能来自/etc/codex/chilling/和~/.codex/chilling/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Codex skills from /etc/codex/skills/ and ~/.codex/skills/.</p></details>

<p v-pre>扫描系统级和用户级目录。 如果存在重复，则优先掌握系统技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scans both system-level and user-level directories. System skills take precedence if duplicates exist.</p></details>

### `GeminiSkillsProvider`

<p v-pre>双子座技能来自~/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gemini skills from ~/.gemini/skills/.</p></details>

### `GooseSkillsProvider`

<p v-pre>鹅的技能来自~/.config/代理/技能/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose skills from ~/.config/agents/skills/.</p></details>

### `CopilotSkillsProvider`

<p v-pre>GitHub 副驾驶技能来自~/. 副驾驶/技能/.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>GitHub Copilot skills from ~/.copilot/skills/.</p></details>

### `OpenCodeSkillsProvider`

<p v-pre>~. config/opencode/chilling/. 开源代码技能 ~.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenCode skills from ~/.config/opencode/skills/.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
