---
title: "fastmcp.server.providers.skills.directory_provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.skills.directory_provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-skills-directory_provider.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-skills-directory_provider)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于发现多种技能的目录扫描提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Directory scanning provider for discovering multiple skills.</p></details>

## 类

### `SkillsDirectoryProvider`

<p v-pre>提供方可以扫描目录并创建每个技能文件夹的 SkillProvider。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider that scans directories and creates a SkillProvider per skill folder.</p></details>

<p v-pre>自4.2起弃用，在4.3中被移除：使用 <code>fastmcp.skills.provider.SkillsDirectoryProvider</code> ，这也为 MCP 技能扩展服务。 构造此提供者会用替换调用和文件夹警告，从而阻止替换的开始。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecated since 4.2 and removed in 4.3: use <code>fastmcp.skills.provider.SkillsDirectoryProvider</code>, which also serves the MCP skills extension. Constructing this provider warns with the replacement call and the folders that would stop the replacement from starting.</p></details>

<p v-pre>这使得聚合物提供(Aggregate Provide)可以将多种技能提供(SkillProviders)组合成一个。 每个包含主文件的子目录(默认：SKILL.md)成为技能。 可以扫描多个根目录 -如果一个技能名称出现在多个根中，第一个发现的就获胜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This extends AggregateProvider to combine multiple SkillProviders into one. Each subdirectory containing a main file (default: SKILL.md) becomes a skill. Can scan multiple root directories - if a skill name appears in multiple roots, the first one found wins.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>roots</code> :含有技能文件夹的根目录(yes). 可以成为一条单一的路径或一系列路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>roots</code>: Root directory(ies) containing skill folders. Can be a single path or a sequence of paths.</p></details>

<p v-pre>- <code>reload</code> :如果真，在每个请求中重新发现技能。 默认为假。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>reload</code>: If True, re-discover skills on each request. Defaults to False.</p></details>

<p v-pre>- <code>main_file_name</code> :主技能文件的名称。 默认为"SKILL.md".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>main_file_name</code>: Name of the main skill file. Defaults to "SKILL.md".</p></details>

<p v-pre>- <code>supporting_files</code> :支持文件如何在孩子技能提供人中公开?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>supporting_files</code>: How supporting files are exposed in child SkillProviders\:</p></details>

<p v-pre>- “template”\:通过资源Template访问，隐藏在列表_资源()中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "template"\: Accessed via ResourceTemplate, hidden from list_resources().</p></details>

<p v-pre>- "资源"\:列表中每个文件作为单个资源被公开_资源().</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "resources"\: Each file exposed as individual Resource in list_resources().</p></details>

<p v-pre>- <code>experimental_skills</code> :返回替换提供者，同时发出弃用警告。 启动时替换失败，文件夹中无法使用 Agent Swills。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>experimental_skills</code>: Returns the replacement provider instead, with a deprecation warning. The replacement fails at startup on folders that are not valid Agent Skills.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
