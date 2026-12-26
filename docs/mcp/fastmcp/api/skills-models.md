---
title: "fastmcp.skills.models"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.skills.models

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-skills-models.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>MCP 技能扩展的线型( SEP -2640).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wire models for the MCP Skills extension (SEP-2640).</p></details>

## 类

### `SkillFrontmatter`

<p v-pre>代理技能前题是与JSON兼容的值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Agent Skills frontmatter carried verbatim as JSON-compatible values.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_agent_skills_fields`

`python`

<pre v-pre><code>validate_agent_skills_fields(self) -&gt; SkillFrontmatter</code></pre>

#### `name`

`python`

<pre v-pre><code>name(self) -&gt; str</code></pre>

#### `description`

`python`

<pre v-pre><code>description(self) -&gt; str</code></pre>

#### `license`

`python`

<pre v-pre><code>license(self) -&gt; str | None</code></pre>

#### `compatibility`

`python`

<pre v-pre><code>compatibility(self) -&gt; str | None</code></pre>

#### `metadata`

`python`

<pre v-pre><code>metadata(self) -&gt; dict[str, JsonValue] | None</code></pre>

#### `allowed_tools`

`python`

<pre v-pre><code>allowed_tools(self) -&gt; str | list[str] | None</code></pre>

### `SkillResource`

<p v-pre>一个文件在静态技能清单中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One file in a static skill manifest.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_size_type`

`python`

<pre v-pre><code>validate_size_type(cls, value: object) -&gt; object</code></pre>

### `MCPSkill`

<p v-pre>A完整 SEP -2640 技能入围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A complete SEP-2640 skill entry.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_entry`

`python`

<pre v-pre><code>validate_entry(self) -&gt; MCPSkill</code></pre>

### `ListSkillsParams`

<p v-pre>参数 <code>skills/list</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters for <code>skills/list</code>.</p></details>

### `GetSkillParams`

<p v-pre>参数 <code>skills/get</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters for <code>skills/get</code>.</p></details>

### `ListSkillsResult`

<p v-pre>由 <code>skills/list</code> 产生。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Result from <code>skills/list</code>.</p></details>

### `GetSkillResult`

<p v-pre>由 <code>skills/get</code> 产生。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Result from <code>skills/get</code>.</p></details>

### `ListSkillsRequest`

<p v-pre><code>skills/list</code> 客户端请求信封。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client request envelope for <code>skills/list</code>.</p></details>

### `GetSkillRequest`

<p v-pre><code>skills/get</code> 客户端请求信封。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client request envelope for <code>skills/get</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
