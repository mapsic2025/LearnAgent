---
title: "fastmcp.utilities.skills"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.skills

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-skills.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-skills)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>客户帮助技能者充当技能/资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client helpers for skills served as skill:// resources.</p></details>

<p v-pre>客户端帮助技能者作为 <code>skill://</code> 资源服务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client helpers for skills served as <code>skill://</code> resources.</p></details>

<p v-pre>自4.2年被弃用，在4.3年被移除。 使用 <code>Client</code> 技能方法： <code>list_skills()</code> , <code>get_skill()</code> 和 <code>read_skill()</code> ，然后 <code>Skill.to_directory()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecated since 4.2 and removed in 4.3. Use the <code>Client</code> skills methods: <code>list_skills()</code>, <code>get_skill()</code> and <code>read_skill()</code>, then <code>Skill.to_directory()</code>.</p></details>

## 函数

### `list_skills`

`python`

<pre v-pre><code>list_skills(client: Client) -&gt; list[SkillSummary]</code></pre>

<p v-pre>从一个 MCP 服务器上列出所有可用的技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all available skills from an MCP server.</p></details>

<p v-pre>通过寻找与 <code>skill://&#123;name&#125;/SKILL.md</code> 模式匹配的URI资源来发现技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovers skills by finding resources with URIs matching the <code>skill://&#123;name&#125;/SKILL.md</code> pattern.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client</code> :连接 FastMCP 客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: Connected FastMCP client</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 列有姓名、描述和URI的“技能概要”对象清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of SkillSummary objects with name, description, and URI</p></details>

### `get_skill_manifest`

`python`

<pre v-pre><code>get_skill_manifest(client: Client, skill_name: str) -&gt; SkillManifest</code></pre>

<p v-pre>拿到具体技能的表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the manifest for a specific skill.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client</code> :连接 FastMCP 客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: Connected FastMCP client</p></details>

<p v-pre>- <code>skill_name</code> :技能名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>skill_name</code>: Name of the skill</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 技术管理与文件列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- SkillManifest with file listing</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果表文不能读或解析</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If manifest cannot be read or parsed</p></details>

### `download_skill`

`python`

<pre v-pre><code>download_skill(client: Client, skill_name: str, target_dir: str | Path) -&gt; Path</code></pre>

<p v-pre>将一个技能和所有文件下载到本地目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Download a skill and all its files to a local directory.</p></details>

<p v-pre>创建一个以包含所有文件的技巧命名的子目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creates a subdirectory named after the skill containing all files.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client</code> :连接 FastMCP 客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: Connected FastMCP client</p></details>

<p v-pre>- <code>skill_name</code> :下载技能的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>skill_name</code>: Name of the skill to download</p></details>

<p v-pre>- <code>target_dir</code> :将创建技能文件夹的目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>target_dir</code>: Directory where skill folder will be created</p></details>

<p v-pre>- <code>overwrite</code> :如果True，覆盖已有的技巧目录。 如果存在假文件( 默认)，则要提高文件ExistsError。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>overwrite</code>: If True, overwrite existing skill directory. If False (default), raise FileExistsError if directory exists.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 下载技能目录的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path to the downloaded skill directory</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果找不到或下载技能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If skill cannot be found or downloaded</p></details>

<p v-pre>- <code>FileExistsError</code> :如果技能目录存在并覆盖=假</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>FileExistsError</code>: If skill directory exists and overwrite=False</p></details>

### `sync_skills`

`python`

<pre v-pre><code>sync_skills(client: Client, target_dir: str | Path) -&gt; list[Path]</code></pre>

<p v-pre>从服务器下载所有可用的技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Download all available skills from a server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client</code> :连接 FastMCP 客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: Connected FastMCP client</p></details>

<p v-pre>- <code>target_dir</code> :将创建技能文件夹的目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>target_dir</code>: Directory where skill folders will be created</p></details>

<p v-pre>- <code>overwrite</code> :如果True，覆盖已有文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>overwrite</code>: If True, overwrite existing files</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 下载技能目录的路径列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of paths to downloaded skill directories</p></details>

## 类

### `SkillSummary`

<p v-pre>服务器上可用的技能信息摘要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Summary information about a skill available on a server.</p></details>

### `SkillFile`

<p v-pre>技能范围内的文件信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Information about a file within a skill.</p></details>

### `SkillManifest`

<p v-pre>充分显示包括所有文件在内的技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Full manifest of a skill including all files.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
