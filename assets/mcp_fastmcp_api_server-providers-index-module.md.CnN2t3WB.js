import{_ as r,o as t,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const f=JSON.parse('{"title":"fastmcp.server.providers","description":"","frontmatter":{"title":"fastmcp.server.providers","editLink":false,"prev":false,"next":false,"outline":2,"search":false},"headers":[],"relativePath":"mcp/fastmcp/api/server-providers-index-module.md","filePath":"mcp/fastmcp/api/server-providers-index-module.md"}'),o={name:"mcp/fastmcp/api/server-providers-index-module.md"};function p(n,e,m,d,i,c){return t(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="fastmcp-server-providers" tabindex="-1">fastmcp.server.providers <a class="header-anchor" href="#fastmcp-server-providers" aria-label="Permalink to &quot;fastmcp.server.providers&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-__init__.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/python-sdk/fastmcp-server-providers-__init__" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>动态 MCP 组件的供应商。</p><details class="mcp-en"><summary>英文对照</summary><p>Providers for dynamic MCP components.</p></details><p>本模块提供了 <code>Provider</code> 抽象的功能，用于提供工具，资源，并在运行时动态提示。</p><details class="mcp-en"><summary>英文对照</summary><p>This module provides the <code>Provider</code> abstraction for providing tools, resources, and prompts dynamically at runtime.</p></details><p>示例</p><details class="mcp-en"><summary>英文对照</summary><p>Example:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.providers import Provider
from fastmcp.tools import Tool

class DatabaseProvider(Provider):
    def __init__(self, db_url: str):
        self.db = Database(db_url)

    async def _list_tools(self) -&gt; list[Tool]:
        rows = await self.db.fetch(&quot;SELECT * FROM tools&quot;)
        return [self._make_tool(row) for row in rows]

    async def _get_tool(self, name: str) -&gt; Tool | None:
        row = await self.db.fetchone(&quot;SELECT * FROM tools WHERE name = ?&quot;, name)
        return self._make_tool(row) if row else None

mcp = FastMCP(&quot;Server&quot;, providers=[DatabaseProvider(db_url)])</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,13)])])}const _=r(o,[["render",p]]);export{f as __pageData,_ as default};
