---
title: "fastmcp.skills.provider"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.skills.provider

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-skills-provider.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务于代码定义的Skill对象，从文件夹中加载，或来自任何来源的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers that serve Skill objects defined in code, loaded from folders, or from any source.</p></details>

<p v-pre>服务 <code>Skill</code> 在代码中定义的对象，从文件夹中加载，或从任何来源加载。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers that serve <code>Skill</code> objects defined in code, loaded from folders, or from any source.</p></details>

## 类

### `SkillManifestProvider`

<p v-pre>提供他们的清单中的技能，并且只有在客户端读取时才能读取每个文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serve skills from their manifests, and read each file only when a client reads it.</p></details>

<p v-pre>发现只需要每个技能的前题以及其文件的文摘和大小。 其文件生活在对象存储或数据库中的提供者可以不装入任何文件就发布每个技能的广告，当客户端读取时获取一个文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovery needs only each skill's frontmatter and the digest and size of its files. A provider whose files live in object storage or a database can advertise every skill without loading any file, and fetch one file when a client reads it.</p></details>

<p v-pre>子类和覆盘 <code>load_manifests()</code> 和 <code>read_file()</code> . <code>load_manifests()</code> 被调用一次 / MCP 请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclass and override <code>load_manifests()</code> and <code>read_file()</code>. <code>load_manifests()</code> is called once per MCP request.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `required_extensions`

`python`

<pre v-pre><code>required_extensions(self) -&gt; Sequence[ServerExtension]</code></pre>

#### `load_manifests`

`python`

<pre v-pre><code>load_manifests(self) -&gt; Mapping[str, SkillManifest]</code></pre>

<p v-pre>返回技能服务，按每个服务在路径键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the skills to serve, keyed by the path each is served under.</p></details>

#### `read_file`

`python`

<pre v-pre><code>read_file(self, resource: SkillFileResource) -&gt; bytes</code></pre>

<p v-pre>返回客户端读取的技能文件内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the content of the skill file that a client reads.</p></details>

### `SkillFileResource`

<p v-pre>一份技能文件，当客户阅读时，从提供者处读取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One file of a skill, read from its provider when a client reads it.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

### `SkillManifestResource`

<p v-pre><code>_manifest</code> 文件列表 <code>Client.read_skill</code> 使用时没有技能扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>_manifest</code> file listing <code>Client.read_skill</code> uses without the Skills extension.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; str</code></pre>

### `SkillCatalogProvider`

<p v-pre>服务 <code>Skill</code> 对象为 MCP 资源和技能扩展条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serve <code>Skill</code> objects as MCP resources and Skills extension entries.</p></details>

<p v-pre>每个技能的文件都在 <code>skill://&#123;path&#125;/</code> 下服务，其中 <code>path</code> 默认技能的名字。 通过映射来选择路径;最后的路径段必须等同技能的名称。 每个客户端都可以将文件读作资源，供应商注册 <code>SkillsExtension</code> ，这样发现客户端就可以使用 <code>skills/list</code> 和 <code>skills/get</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each skill's files are served under <code>skill://&#123;path&#125;/</code>, where <code>path</code> defaults to the skill's name. Pass a mapping to choose paths; the last path segment must equal the skill's name. Every client can read the files as resources, and the provider registers <code>SkillsExtension</code> so discovery clients can use <code>skills/list</code> and <code>skills/get</code>.</p></details>

<p v-pre>对于运行时变化的技能，如数据库中的行，子类和超载 <code>load_skills()</code> . 要求是每 MCP 个一次</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For skills that change at runtime, such as rows in a database, subclass and override <code>load_skills()</code>. It is called once per MCP request.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `load_skills`

`python`

<pre v-pre><code>load_skills(self) -&gt; SkillCatalog</code></pre>

<p v-pre>复以技艺为侍。 超越从另一个来源装入它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the skills to serve. Override to load them from another source.</p></details>

#### `load_manifests`

`python`

<pre v-pre><code>load_manifests(self) -&gt; Mapping[str, SkillManifest]</code></pre>

#### `read_file`

`python`

<pre v-pre><code>read_file(self, resource: SkillFileResource) -&gt; bytes</code></pre>

### `SkillsDirectoryProvider`

<p v-pre>服务于一个或多个根目录下面的每个技能文件夹。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serve every skill folder found below one or more root directories.</p></details>

<p v-pre>包含一个 <code>SKILL.md</code> 的文件夹是一种技能，服务于其路径相对于根，因此 <code>root/ops/deploy/SKILL.md</code> 变为 <code>skill://ops/deploy/SKILL.md</code> . 每个 <code>SKILL.md</code> 都必须遵循代理技能规范：YAML前题，并带有 <code>description</code> 和 <code>name</code> 个小写字母，数字和与它的文件夹匹配的连字符。 一个无效的文件夹提升 <code>ValueError</code> 命名了固定，因此服务器从不以缺少技能开始。 隐藏文件夹被跳过。 当一条路径出现在多个根下时，第一个根就获胜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A folder containing a <code>SKILL.md</code> is a skill, served at its path relative to the root, so <code>root/ops/deploy/SKILL.md</code> becomes <code>skill://ops/deploy/SKILL.md</code>. Each <code>SKILL.md</code> must follow the Agent Skills spec: YAML frontmatter with a <code>description</code> and a <code>name</code> of lowercase letters, digits and hyphens that matches its folder. An invalid folder raises <code>ValueError</code> naming the fix, so a server never starts with skills missing. Hidden folders are skipped. When a path appears under more than one root, the first root wins.</p></details>

[Agent Skills spec](https://agentskills.io/specification)

<p v-pre>技能在建筑时读一次。 Pass <code>reload=True</code> 可以在编辑时重新阅读每个请求的文件夹;如果重新读取后发现一个无效的文件夹，错误会被记录下来，最后有效的技能继续服务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Skills are read once, at construction. Pass <code>reload=True</code> to re-read the folders on every request while you're editing them; if a re-read finds an invalid folder, the error is logged and the last valid skills keep serving.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `load_skills`

`python`

<pre v-pre><code>load_skills(self) -&gt; SkillCatalog</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
