---
title: "fastmcp.server.auth.oauth_proxy.ui"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oauth_proxy.ui

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oauth_proxy-ui.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-oauth_proxy-ui)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OAuth 代理 UI 生成函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth Proxy UI Generation Functions.</p></details>

<p v-pre>这个模块包含HTML生成函数，用于同意和错误页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module contains HTML generation functions for consent and error pages.</p></details>

## 函数

### `create_consent_html`

`python`

<pre v-pre><code>create_consent_html(client_id: str, redirect_uri: str, scopes: list[str], txn_id: str, csrf_token: str, client_name: str | None = None, title: str = 'Application Access Request', server_name: str | None = None, server_icon_url: str | None = None, server_website_url: str | None = None, client_website_url: str | None = None, csp_policy: str | None = None, is_cimd_client: bool = False, cimd_domain: str | None = None) -&gt; str</code></pre>

<p v-pre>为 OAuth 授权请求创建一个有风格的HTML同意页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a styled HTML consent page for OAuth authorization requests.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>csp_policy</code> :内容安全政策的超标。 如果没有，则采用含有适当指示的CSP内置政策。 如果空字符串"，则完全禁用 CSP(没有调制元标记). 如果非空字符串，则使用该字符串作为CSP策略值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>csp_policy</code>: Content Security Policy override. If None, uses the built-in CSP policy with appropriate directives. If empty string "", disables CSP entirely (no meta tag is rendered). If a non-empty string, uses that as the CSP policy value.</p></details>

### `create_error_html`

`python`

<pre v-pre><code>create_error_html(error_title: str, error_message: str, error_details: dict[str, str] | None = None, server_name: str | None = None, server_icon_url: str | None = None) -&gt; str</code></pre>

<p v-pre>创建一个有风格的 HTML 错误页面 OAuth 错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a styled HTML error page for OAuth errors.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>error_title</code> :错误标题(例如" OAuth 错误","认证失败")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>error_title</code>: The error title (e.g., "OAuth Error", "Authorization Failed")</p></details>

<p v-pre>- <code>error_message</code> :要显示的主要错误消息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>error_message</code>: The main error message to display</p></details>

<p v-pre>- <code>error_details</code> :可选的错误细节词典以显示(例如 <code>&#123;"Error Code"\: "invalid_client"&#125;</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>error_details</code>: Optional dictionary of error details to show (e.g., <code>&#123;"Error Code"\: "invalid_client"&#125;</code>)</p></details>

<p v-pre>- <code>server_name</code> :要显示的可选服务器名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_name</code>: Optional server name to display</p></details>

<p v-pre>- <code>server_icon_url</code> :服务器图标/日志的可选 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_icon_url</code>: Optional URL to server icon/logo</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 以字符串形式完成 HTML 页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Complete HTML page as a string</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
