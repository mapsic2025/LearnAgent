---
title: "从 FastMCP 4.1 迁移"
editLink: false
prev: false
next: false
outline: 2
---

# 从 FastMCP 4.1 迁移

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/upgrading/from-fastmcp-4-1.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>升级时从 FastMCP 4.1 升级到4.2 有何变化</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>What changes when you upgrade from FastMCP 4.1 to 4.2</p></details>

<p v-pre>FastMCP 4.2 抬高 Python 层，并贬低4.1技能API. 4.1中的其他一切继续工作。 本页面涵盖升级前的检查内容和4.3前的移动内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4.2 raises the Python floor and deprecates the 4.1 skills API. Everything else in 4.1 keeps working. This page covers what to check before upgrading and what to move before 4.3.</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp&gt;=4.2"</code></pre>

## Python 3.11 或较新

<p v-pre>FastMCP 4.2 要求 Python 3.11. 在 Python 3.10上，你的安装器持续解析到4.1.x，所以一个必须停留在3.10上的项目应该被钉上 <code>fastmcp&lt;4.2</code> . 取4.2，将项目移至 Python 3.11，并加分 <code>requires-python</code> 以匹配：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4.2 requires Python 3.11. On Python 3.10, your installer keeps resolving to 4.1.x, so a project that must stay on 3.10 should pin <code>fastmcp&lt;4.2</code>. To take 4.2, move the project to Python 3.11 and raise <code>requires-python</code> to match:</p></details>

`toml`

<pre v-pre><code>[project]&#10;requires-python = "&gt;=3.11"&#10;dependencies = ["fastmcp&gt;=4.2"]</code></pre>

## 4.1 技能 API

<p v-pre><code>fastmcp.server.providers.skills</code> 中的提供商和 <code>fastmcp.utilities.skills</code> 中的帮助商仍然在4.2中工作，并在4.3中被移除。 每个单位都会发出弃用警告，以命名其替换者。 新API住在美国 <code>fastmcp.skills</code> : 作者技能与 <code>Skill</code> 文件夹中 <code>SkillsDirectoryProvider</code> 发件人 <code>fastmcp.skills.provider</code> ，从客户端读取 <code>client.read_skill()</code> . 启用 <code>SkillsClientExtension()</code> 在客户端上从升级的服务器中发现技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The providers in <code>fastmcp.server.providers.skills</code> and the helpers in <code>fastmcp.utilities.skills</code> still work in 4.2 and are removed in 4.3. Each emits a deprecation warning that names its replacement. The new API lives in <code>fastmcp.skills</code>: author skills with <code>Skill</code>, serve a folder with <code>SkillsDirectoryProvider</code> from <code>fastmcp.skills.provider</code>, and read them from a client with <code>client.read_skill()</code>. Enable <code>SkillsClientExtension()</code> on the client to discover skills from the upgraded server.</p></details>

<table v-pre><tbody><tr><th>4.1</th><th>4.2</th></tr><tr><td><code>SkillsDirectoryProvider(root)</code> 发自 <code>fastmcp.server.providers.skills</code></td><td><code>SkillsDirectoryProvider(root)</code> 发自 <code>fastmcp.skills.provider</code></td></tr><tr><td><code>ClaudeSkillsProvider()</code> 和其他供应商预设</td><td><code>SkillsDirectoryProvider(Path.home() / ".claude" / "skills")</code> 带有预设文件夹</td></tr><tr><td><code>SkillProvider(path)</code></td><td><code>SkillCatalogProvider([Skill.from_directory(path)])</code></td></tr><tr><td><code>list_skills(client)</code></td><td><code>client.list_skills()</code></td></tr><tr><td><code>get_skill_manifest(client, name)</code></td><td><code>client.get_skill(uri)</code></td></tr><tr><td><code>download_skill()</code> / <code>sync_skills()</code></td><td><code>client.read_skill(uri)</code> 然后 <code>skill.to_directory(path)</code></td></tr><tr><td><code>Skill</code> 作为电线模型</td><td><code>MCPSkill</code> ; <code>Skill</code> 现在的作者类</td></tr></tbody></table>

<p v-pre>通常的更改是导入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The usual change is one import:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.skills.provider import SkillsDirectoryProvider&#10;&#10;root = Path("skills")&#10;mcp = FastMCP("Skills", providers=[SkillsDirectoryProvider(root)])</code></pre>

<p v-pre>新提供者拒绝旧的被接受的文件夹，例如 <code>SKILL.md</code> 其前题名称与其文件夹不符。 4.1提供者的警告列出了它拒绝的每个文件夹和固定，所以在4.2上启动服务器一次，固定它报告的内容，然后切换。 技能页面有完整的迁移表和客户端细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The new provider refuses folders the old one accepted, such as a <code>SKILL.md</code> whose frontmatter name doesn't match its folder. The 4.1 provider's warning lists each folder it would refuse and the fix, so start the server once on 4.2, fix what it reports, then switch. The Skills page has the full migration table and the client-side details.</p></details>

[通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

## 附加说明的依赖关系

<p v-pre>4.2 也接受依附关系为 <code>Annotated</code> 元数据。 这是可选的; <code>Depends()</code> 默认继续工作。 异名声明依赖一次，并给出参数对类型检查器的真实类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4.2 also accepts dependencies as <code>Annotated</code> metadata. This is optional; <code>Depends()</code> defaults keep working. An alias declares a dependency once and gives the parameter its real type for type checkers:</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;def get_config() -&gt; dict:&#10;    return {"api_url": "https://api.example.com"}&#10;&#10;&#10;Config = Annotated[dict, Depends(get_config)]&#10;&#10;&#10;@mcp.tool&#10;async def fetch(query: str, config: Config) -&gt; str:&#10;    return f"Fetching '{query}' from {config['api_url']}"</code></pre>

<p v-pre>参数采取一种或另一种形式： <code>Annotated</code> 依赖与 <code>Depends()</code> 默认加起来会提高 <code>TypeError</code> . 见附加说明的附属关系。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A parameter takes one form or the other: an <code>Annotated</code> dependency combined with a <code>Depends()</code> default raises <code>TypeError</code>. See Annotated Dependencies.</p></details>

[依赖注入](/mcp/fastmcp/servers/dependency-injection)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
