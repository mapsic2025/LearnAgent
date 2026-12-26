---
title: "fastmcp.skills.skill"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.skills.skill

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-skills-skill.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>储存中立的代理技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Storage-neutral agent skills.</p></details>

## 类

### `SkillFile`

<p v-pre>一个技能文件，用它的文摘和大小来描述，而不是它的字节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One file of a skill, described by its digest and size instead of its bytes.</p></details>

### `SkillManifest`

<p v-pre>技能的前题和文件，没有文件的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A skill's frontmatter and files, without the files' contents.</p></details>

<p v-pre>提供者可以从其表单上登出技能广告，只有在客户端读取时才能读取文件。 见 <code>SkillManifestProvider</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A provider can advertise a skill from its manifest and read a file only when a client reads it. See <code>SkillManifestProvider</code>.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_files`

`python`

<pre v-pre><code>validate_files(self) -&gt; Self</code></pre>

#### `to_mcp_skill`

`python`

<pre v-pre><code>to_mcp_skill(self, path: str | None = None) -&gt; MCPSkill</code></pre>

<p v-pre>构建此技能服务的技能扩展条目 <code>skill://&#123;path&#125;/</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build the Skills extension entry for this skill served at <code>skill://&#123;path&#125;/</code>.</p></details>

### `Skill`

<p v-pre>代理技能：一个 <code>SKILL.md</code> 加支持文件，独立于存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An agent skill: a <code>SKILL.md</code> plus supporting files, independent of storage.</p></details>

<p v-pre>A <code>Skill</code> 持有精确的文件字节。 它不知道它来自何处或是在哪个URI下服务;提供商决定如此。 Python 写一个字，用关键字构建器，或从目录，包，或文件映射中快照一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>Skill</code> holds exact file bytes. It doesn't know where it came from or which URI it is served under; a provider decides that. Author one in Python with the keyword constructor, or snapshot one from a directory, package, or mapping of files.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `model_validate`

`python`

<pre v-pre><code>model_validate(cls, obj: Any, **kwargs: Any) -&gt; MCPSkill</code></pre>

<p v-pre>弃用4.1别名为 <code>MCPSkill.model_validate</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecated 4.1 alias for <code>MCPSkill.model_validate</code>.</p></details>

#### `model_validate_json`

`python`

<pre v-pre><code>model_validate_json(cls, json_data: str | bytes, **kwargs: Any) -&gt; MCPSkill</code></pre>

<p v-pre>弃用4.1别名为 <code>MCPSkill.model_validate_json</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecated 4.1 alias for <code>MCPSkill.model_validate_json</code>.</p></details>

#### `from_files`

`python`

<pre v-pre><code>from_files(cls, files: Mapping[str, str | bytes]) -&gt; Skill</code></pre>

<p v-pre>从相对路径创建映射到文本或字节的技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a skill from relative paths mapped to text or bytes.</p></details>

<p v-pre><code>files</code> 必须包含 <code>SKILL.md</code> 具有有效前题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>files</code> must include <code>SKILL.md</code> with valid frontmatter.</p></details>

#### `from_directory`

`python`

<pre v-pre><code>from_directory(cls, path: str | os.PathLike[str]) -&gt; Skill</code></pre>

<p v-pre>读取技能文件夹一次，并返回一个不可变的快照。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a skill folder once and return an immutable snapshot.</p></details>

<p v-pre>文件夹名称必须与其 <code>SKILL.md</code> 中的 <code>name</code> 匹配。 共线和特殊文件被拒绝，因此一个快照从没有到达文件夹外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The folder name must match the <code>name</code> in its <code>SKILL.md</code>. Symlinks and special files are rejected, so a snapshot never reaches outside the folder.</p></details>

#### `from_package`

`python`

<pre v-pre><code>from_package(cls, package: str, path: str) -&gt; Skill</code></pre>

<p v-pre>装入一个作为包数据运出的技能文件夹，如 <code>("my_pkg", "skills/review")</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load a skill folder shipped as package data, such as <code>("my_pkg", "skills/review")</code>.</p></details>

#### `to_directory`

`python`

<pre v-pre><code>to_directory(self, path: str | os.PathLike[str]) -&gt; Path</code></pre>

<p v-pre>将技能文件写入 <code>path</code> ，一个以技能命名的文件夹。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Write the skill's files into <code>path</code>, a folder named after the skill.</p></details>

<p v-pre>文件夹名称必须匹配技能的 <code>name</code> ，因此 <code>from_directory</code> 可以读回。 已有文件夹加高 <code>FileExistsError</code> ，除非设置 <code>overwrite</code> ，在这种情况下，它被替换：不包含技能的文件会被删除。 文件在替换已有文件夹之前会进行预设。 如果替换和恢复都失败，错误将识别上一个文件夹被保留的位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The folder name must match the skill's <code>name</code>, so <code>from_directory</code> can read it back. An existing folder raises <code>FileExistsError</code> unless <code>overwrite</code> is set, in which case it is replaced: files that aren't part of the skill are removed. Files are staged before replacing an existing folder. If replacement and restoration both fail, the error identifies where the previous folder has been retained.</p></details>

#### `name`

`python`

<pre v-pre><code>name(self) -&gt; str</code></pre>

#### `description`

`python`

<pre v-pre><code>description(self) -&gt; str</code></pre>

#### `frontmatter`

`python`

<pre v-pre><code>frontmatter(self) -&gt; SkillFrontmatter</code></pre>

<p v-pre>解析前题的副本; 更改它不会改变技巧。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A copy of the parsed frontmatter; changing it does not change the skill.</p></details>

#### `manifest`

`python`

<pre v-pre><code>manifest(self) -&gt; SkillManifest</code></pre>

<p v-pre>技能的前题和文件摘要的复制件; 更改它不会改变技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A copy of the skill's frontmatter and file digests; changing it does not change the skill.</p></details>

#### `files`

`python`

<pre v-pre><code>files(self) -&gt; Mapping[str, bytes]</code></pre>

<p v-pre>技能中的每一文件，按相对路径键，包括 <code>SKILL.md</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every file in the skill, keyed by relative path, including <code>SKILL.md</code>.</p></details>

#### `to_mcp_skill`

`python`

<pre v-pre><code>to_mcp_skill(self, path: str | None = None) -&gt; MCPSkill</code></pre>

<p v-pre>构建此技能服务的技能扩展条目 <code>skill://&#123;path&#125;/</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build the Skills extension entry for this skill served at <code>skill://&#123;path&#125;/</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
