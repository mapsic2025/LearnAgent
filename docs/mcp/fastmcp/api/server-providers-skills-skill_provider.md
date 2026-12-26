---
title: "fastmcp.server.providers.skills.skill_provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.skills.skill_provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-skills-skill_provider.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-skills-skill_provider)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>处理单一技能文件夹的基本技能提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Basic skill provider for handling a single skill folder.</p></details>

## 类

### `SkillResource`

<p v-pre>代表技能主文件或显示的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource representing a skill's main file or manifest.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_meta`

`python`

<pre v-pre><code>get_meta(self) -&gt; dict[str, Any]</code></pre>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>读取资源内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the resource content.</p></details>

### `SkillFileTemplate`

<p v-pre>技能内访问文件的模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A template for accessing files within a skill.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self, arguments: dict[str, Any]) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>从技能目录读取文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a file from the skill directory.</p></details>

#### `create_resource`

`python`

<pre v-pre><code>create_resource(self, uri: str, params: dict[str, Any]) -&gt; Resource</code></pre>

<p v-pre>为给定的URI和参数创建资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a resource for the given URI and parameters.</p></details>

<p v-pre>注意：此功能通常不使用，因为_ read( ) 直接处理文件读取。 提供了与资源调制解调器接口的兼容性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: This is not typically used since _read() handles file reading directly. Provided for compatibility with the ResourceTemplate interface.</p></details>

### `SkillFileResource`

<p v-pre>代表技能内特定文件的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource representing a specific file within a skill.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_meta`

`python`

<pre v-pre><code>get_meta(self) -&gt; dict[str, Any]</code></pre>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; str | bytes | ResourceResult</code></pre>

<p v-pre>读取文件内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the file content.</p></details>

### `SkillProvider`

<p v-pre>将单一技能文件夹公开为 MCP 资源的提供方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider that exposes a single skill folder as MCP resources.</p></details>

<p v-pre>自4.2年弃用，在4.3年删除：使用 <code>SkillCatalogProvider([Skill.from_directory(path)])</code> 从 <code>fastmcp.skills.provider</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deprecated since 4.2 and removed in 4.3: use <code>SkillCatalogProvider([Skill.from_directory(path)])</code> from <code>fastmcp.skills.provider</code>.</p></details>

<p v-pre>每个技能文件夹必须包含一个主文件(默认：SKILL.md)，并可能包含额外的辅助文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each skill folder must contain a main file (default: SKILL.md) and may contain additional supporting files.</p></details>

<p v-pre>展览：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exposes:</p></details>

<p v-pre>-主文件的资源(skill://&#123;name&#125;/SKILL.md)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Resource for the main file (skill://&#123;name&#125;/SKILL.md)</p></details>

<p v-pre>- 合成清单资料(技能：&#123;name&#125;/_manifest)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Resource for the synthetic manifest (skill://&#123;name&#125;/_manifest)</p></details>

<p v-pre>-通过资源调制或资源支持文件(可配置)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Supporting files via ResourceTemplate or Resources (configurable)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>skill_path</code> :技能目录的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>skill_path</code>: Path to the skill directory.</p></details>

<p v-pre>- <code>main_file_name</code> :主技能文件的名称。 默认为"SKILL.md".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>main_file_name</code>: Name of the main skill file. Defaults to "SKILL.md".</p></details>

<p v-pre>- <code>supporting_files</code> :支持文件(除主文件和表单外的一切)如何暴露给客户端\:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>supporting_files</code>: How supporting files (everything except main file and manifest) are exposed to clients\:</p></details>

<p v-pre>- “template”\:通过资源Template访问，隐藏在列表_资源()中。 客户端先读出清单后发现文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "template"\: Accessed via ResourceTemplate, hidden from list_resources(). Clients discover files by reading the manifest first.</p></details>

<p v-pre>- "资源"\:列表中每个文件作为单个资源被公开_资源(). 全部点数，先点数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "resources"\: Each file exposed as individual Resource in list_resources(). Full enumeration upfront.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `skill_info`

`python`

<pre v-pre><code>skill_info(self) -&gt; SkillInfo</code></pre>

<p v-pre>获取上膛技能信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the loaded skill info.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
