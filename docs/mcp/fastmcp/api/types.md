---
title: "fastmcp.types"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.types

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-types.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-types)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 工具参数的可重复使用类型说明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reusable type annotations for FastMCP tool parameters.</p></details>

<p v-pre>这些类型可以用于工具函数签名，以影响参数如何在UI中呈现(例如。 <code>fastmcp dev apps</code> )，并在 JSON Schema 中连载。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These types can be used in tool function signatures to influence how parameters are presented in UIs (e.g. <code>fastmcp dev apps</code>) and serialized in JSON Schema.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.types import Textarea&#10;&#10;mcp = FastMCP("demo")&#10;&#10;@mcp.tool()&#10;def run_query(sql: Textarea) -&gt; str:&#10;    ...</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
