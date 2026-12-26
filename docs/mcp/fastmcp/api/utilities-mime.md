---
title: "fastmcp.utilities.mime"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.mime

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-mime.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-mime)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>MIME 类型常数和帮助器用于 MCP Apps UI资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MIME type constants and helpers for MCP Apps UI resources.</p></details>

<p v-pre>此模块对服务器或资源包没有依赖性，因此可以从任何地方安全导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module has no dependencies on the server or resource packages, so it can be safely imported from anywhere.</p></details>

## 函数

### `resolve_ui_mime_type`

`python`

<pre v-pre><code>resolve_ui_mime_type(uri: str, explicit_mime_type: str | None) -&gt; str | None</code></pre>

<p v-pre>返回资源URI 所需的 MIME 类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the appropriate MIME type for a resource URI.</p></details>

<p v-pre>对于 <code>ui://</code> 方案资源，默认为 <code>UI_MIME_TYPE</code> ，当没有提供明确的MIME类型时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For <code>ui://</code> scheme resources, defaults to <code>UI_MIME_TYPE</code> when no explicit MIME type is provided.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The resource URI string</p></details>

<p v-pre>- <code>explicit_mime_type</code> :用户明确提供的MIME类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>explicit_mime_type</code>: The MIME type explicitly provided by the user</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 已解析的MIME 类型( 显性值、 默认UI 或无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The resolved MIME type (explicit value, UI default, or None)</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
