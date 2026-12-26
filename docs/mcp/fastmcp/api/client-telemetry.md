---
title: "fastmcp.client.telemetry"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.telemetry

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-telemetry.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-telemetry)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>客户端遥测辅助器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-side telemetry helpers.</p></details>

## 函数

### `client_span`

`python`

<pre v-pre><code>client_span(name: str, method: str, component_key: str, session_id: str | None = None, resource_uri: str | None = None, tool_name: str | None = None, prompt_name: str | None = None) -&gt; Generator[Span, None, None]</code></pre>

<p v-pre>创建带有标准 MCP 属性的 CLIENT 跨度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a CLIENT span with standard MCP attributes.</p></details>

<p v-pre>自动记录任何跨度的例外并设置错误状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatically records any exception on the span and sets error status.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
