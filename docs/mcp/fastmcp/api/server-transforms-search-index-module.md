---
title: "fastmcp.server.transforms.search"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.search

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-search-__init__.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-search-__init__)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>搜索变换以发现工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search transforms for tool discovery.</p></details>

<p v-pre>搜索会将一个大型工具目录崩溃成搜索接口，让LLMs在需求时发现工具而不是看到完整的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search transforms collapse a large tool catalog into a search interface, letting LLMs discover tools on demand instead of seeing the full list.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.transforms.search import RegexSearchTransform&#10;&#10;mcp = FastMCP("Server")&#10;mcp.add_transform(RegexSearchTransform())&#10;# list_tools now returns only search_tools + call_tool</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
