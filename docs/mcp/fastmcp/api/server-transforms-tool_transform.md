---
title: "fastmcp.server.transforms.tool_transform"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.tool_transform

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-tool_transform.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-tool_transform)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>应用工具转换的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform for applying tool transformations.</p></details>

## 类

### `ToolTransform`

<p v-pre>应用工具转换来修改工具计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Applies tool transformations to modify tool schemas.</p></details>

<p v-pre>包装工具TransformConfig，用于应用参数重命名，变换计划，隐藏参数，以及变换级别上的其他变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wraps ToolTransformConfig to apply argument renames, schema changes, hidden arguments, and other transformations at the transform level.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>应用变换到匹配工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply transforms to matching tools.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>以变形名称获取工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get tool by transformed name.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
