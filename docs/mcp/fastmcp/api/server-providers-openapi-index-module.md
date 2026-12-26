---
title: "fastmcp.server.providers.openapi"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.openapi

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-openapi-__init__.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-openapi-__init__)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenAPI 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAPI provider for FastMCP.</p></details>

<p v-pre>本模块通过提供商模式为 FastMCP 提供 OpenAPI 集成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides OpenAPI integration for FastMCP through the Provider pattern.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import OpenAPIProvider&#10;import httpx2&#10;&#10;client = httpx2.AsyncClient(base_url="https://api.example.com")&#10;provider = OpenAPIProvider(openapi_spec=spec, client=client)&#10;mcp = FastMCP("API Server", providers=[provider])</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
