---
title: "fastmcp.tools.function_parsing"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.tools.function_parsing

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-tools-function_parsing.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-tools-function_parsing)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>函数内观和生成计划 FastMCP 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Function introspection and schema generation for FastMCP tools.</p></details>

## 类

### `ParsedFunction`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_function`

`python`

<pre v-pre><code>from_function(cls, fn: Callable[..., Any], validate: bool = True, wrap_non_object_output_schema: bool = True) -&gt; ParsedFunction</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
