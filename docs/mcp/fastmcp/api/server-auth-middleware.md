---
title: "fastmcp.server.auth.middleware"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.middleware

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-middleware.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-middleware)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>增强认证中间软件，并带有更好的错误信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enhanced authentication middleware with better error messages.</p></details>

<p v-pre>本模块提供了增强版本的 MCP SDK认证中间软件，用于返回开发者故障解析认证问题的更有用的错误消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides enhanced versions of MCP SDK authentication middleware that return more helpful error messages for developers troubleshooting authentication issues.</p></details>

<p v-pre>通过区分缺失认证(无错误属性)和无效认证(有错误)来实施 RFC 6750 §3.1的遵守。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Implements RFC 6750 §3.1 compliance by distinguishing between missing authentication (no error attribute) and invalid authentication (with error).</p></details>

## 类

### `RequireAuthMiddleware`

<p v-pre>带有详细错误信息的增强认证中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enhanced authentication middleware with detailed error messages.</p></details>

<p v-pre>扩展 SDK 的要求AuthMiddle 软件，以便在认证失败时提供更多可操作错误消息。 这有助于开发者了解出了什么问题以及如何修复。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extends the SDK's RequireAuthMiddleware to provide more actionable error messages when authentication fails. This helps developers understand what went wrong and how to fix it.</p></details>

<p v-pre>并通过区分缺失认证(初始发现)和无效认证(token验证失败)来实施 RFC 6750 §3.1的遵守。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Also implements RFC 6750 §3.1 compliance by distinguishing between missing authentication (initial discovery) and invalid authentication (token validation failure).</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
