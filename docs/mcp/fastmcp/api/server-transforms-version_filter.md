---
title: "fastmcp.server.transforms.version_filter"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.version_filter

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-version_filter.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-version_filter)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>版本过滤器转换，用于按版本范围过滤组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Version filter transform for filtering components by version range.</p></details>

## 类

### `VersionFilter`

<p v-pre>按版本范围过滤组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Filters components by version range.</p></details>

<p v-pre>当应用到一个提供者或服务器时，版本范围内的组件是可见的，默认包含未转换的组件。 在该过滤的集内，每个组件的最高版本都暴露在客户端面前(标准减重行为). set <code>include_unversioned=False</code> 以排除未变换的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When applied to a provider or server, components within the version range are visible, and unversioned components are included by default. Within that filtered set, the highest version of each component is exposed to clients (standard deduplication behavior). Set <code>include_unversioned=False</code> to exclude unversioned components.</p></details>

<p v-pre>参数镜像比较操作符以清晰：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters mirror comparison operators for clarity:</p></details>

<p v-pre>服务器。add_ transform(VersionFilter(version_lt="3.0")).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>server.add_transform(VersionFilter(version_lt="3.0"))</p></details>

<p v-pre>服务器。add_ transform(VersionFilter(version_gte="2.0"，版本_lt="3.0")).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>server.add_transform(VersionFilter(version_gte="2.0", version_lt="3.0"))</p></details>

<p v-pre>与任意版本字符串的作品 - PEP 440 (1.0,2.0) 或日期 ( 2025-01-01 ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Works with any version string - PEP 440 (1.0, 2.0) or dates (2025-01-01).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>version_gte</code> :版本QQ此值通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version_gte</code>: Versions &gt;= this value pass through.</p></details>

<p v-pre>- <code>version_lt</code> :版本&lt;此值通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version_lt</code>: Versions &lt; this value pass through.</p></details>

<p v-pre>- <code>include_unversioned</code> :未变换的组件( <code>version=None</code> )是否应该通过过滤器。 默认为True。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>include_unversioned</code>: Whether unversioned components (<code>version=None</code>) should pass through the filter. Defaults to True.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self, resources: Sequence[Resource]) -&gt; Sequence[Resource]</code></pre>

#### `get_resource`

`python`

<pre v-pre><code>get_resource(self, uri: str, call_next: GetResourceNext) -&gt; Resource | None</code></pre>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self, templates: Sequence[ResourceTemplate]) -&gt; Sequence[ResourceTemplate]</code></pre>

#### `get_resource_template`

`python`

<pre v-pre><code>get_resource_template(self, uri: str, call_next: GetResourceTemplateNext) -&gt; ResourceTemplate | None</code></pre>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self, prompts: Sequence[Prompt]) -&gt; Sequence[Prompt]</code></pre>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, call_next: GetPromptNext) -&gt; Prompt | None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
