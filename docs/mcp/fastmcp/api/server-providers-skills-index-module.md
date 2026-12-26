---
title: "fastmcp.server.providers.skills"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.skills

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-skills-__init__.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-skills-__init__)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将代理技能暴露为 MCP 资源的技能提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Skills providers for exposing agent skills as MCP resources.</p></details>

<p v-pre>本单元为技能发现提供了两层架构：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a two-layer architecture for skill discovery:</p></details>

<p v-pre>- SkillProvider:处理一个单一的技能文件夹，将其文件公开为资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- SkillProvider: Handles a single skill folder, exposing its files as resources.</p></details>

<p v-pre>- 技能指导：扫描目录，每个文件夹创建技能指导。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- SkillsDirectoryProvider: Scans a directory, creates a SkillProvider per folder.</p></details>

<p v-pre>- 供应商供应商：Claude、光标、VS码、Codex、双子座、鹅、Copilot和OpenCode的平台专用供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Vendor providers: Platform-specific providers for Claude, Cursor, VS Code, Codex, Gemini, Goose, Copilot, and OpenCode.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers.skills import ClaudeSkillsProvider, SkillProvider&#10;&#10;mcp = FastMCP("Skills Server")&#10;&#10;# Load a single skill&#10;mcp.add_provider(SkillProvider(Path.home() / ".claude/skills/pdf-processing"))&#10;&#10;# Or load all skills in a directory&#10;mcp.add_provider(ClaudeSkillsProvider())  # Uses ~/.claude/skills/</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
