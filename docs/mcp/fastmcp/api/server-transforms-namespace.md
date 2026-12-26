---
title: "fastmcp.server.transforms.namespace"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.namespace

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-namespace.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-namespace)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于前缀组件名称的命名空间转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Namespace transform for prefixing component names.</p></details>

## 类

### `Namespace`

<p v-pre>前缀带有命名空间的组件名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefixes component names with a namespace.</p></details>

<p v-pre>- 工具：名称 ~ 命名空间_ 名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tools: name → namespace_name</p></details>

<p v-pre>- 提示：名称 ~ 命名空间_ 名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompts: name → namespace_name</p></details>

<p v-pre>- 资源：协议：//path → 协议：//namespace/path</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resources: protocol://path → protocol://namespace/path</p></details>

<p v-pre>- 资源模板：与资源相同</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource Templates: same as resources</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>前缀工具名称带有命名空间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefix tool names with namespace.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>使用名称获取工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get tool by namespaced name.</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self, resources: Sequence[Resource]) -&gt; Sequence[Resource]</code></pre>

<p v-pre>添加命名空间路径段到资源 URI 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add namespace path segment to resource URIs.</p></details>

#### `get_resource`

`python`

<pre v-pre><code>get_resource(self, uri: str, call_next: GetResourceNext) -&gt; Resource | None</code></pre>

<p v-pre>以命名空间获取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get resource by namespaced URI.</p></details>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self, templates: Sequence[ResourceTemplate]) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>添加命名空间路径段到模板 URI 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add namespace path segment to template URIs.</p></details>

#### `get_resource_template`

`python`

<pre v-pre><code>get_resource_template(self, uri: str, call_next: GetResourceTemplateNext) -&gt; ResourceTemplate | None</code></pre>

<p v-pre>以命名空间 URI 获取资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get resource template by namespaced URI.</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self, prompts: Sequence[Prompt]) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>带有命名空间的前缀提示名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefix prompt names with namespace.</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, call_next: GetPromptNext) -&gt; Prompt | None</code></pre>

<p v-pre>以名称空间名称获取提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get prompt by namespaced name.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
