---
title: "fastmcp.server.providers"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-__init__.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-__init__)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>动态 MCP 组件的供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers for dynamic MCP components.</p></details>

<p v-pre>本模块提供了 <code>Provider</code> 抽象的功能，用于提供工具，资源，并在运行时动态提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the <code>Provider</code> abstraction for providing tools, resources, and prompts dynamically at runtime.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import Provider&#10;from fastmcp.tools import Tool&#10;&#10;class DatabaseProvider(Provider):&#10;    def __init__(self, db_url: str):&#10;        self.db = Database(db_url)&#10;&#10;    async def _list_tools(self) -&gt; list[Tool]:&#10;        rows = await self.db.fetch("SELECT * FROM tools")&#10;        return [self._make_tool(row) for row in rows]&#10;&#10;    async def _get_tool(self, name: str) -&gt; Tool | None:&#10;        row = await self.db.fetchone("SELECT * FROM tools WHERE name = ?", name)&#10;        return self._make_tool(row) if row else None&#10;&#10;mcp = FastMCP("Server", providers=[DatabaseProvider(db_url)])</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
