---
title: "fastmcp.server.auth.handlers.authorize"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.handlers.authorize

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-handlers-authorize.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-handlers-authorize)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>增强授权处理器，改进错误反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enhanced authorization handler with improved error responses.</p></details>

<p v-pre>本模块提供强化的授权处理器，将 MCP SDK的授权汉德勒包起来，以便在客户端试图以未注册客户端ID授权时提供更好的错误信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides an enhanced authorization handler that wraps the MCP SDK's AuthorizationHandler to provide better error messages when clients attempt to authorize with unregistered client IDs.</p></details>

<p v-pre>改进后的内容是：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The enhancement adds:</p></details>

<p v-pre>- 内容谈判：浏览器的 HTML,API客户端的JSON</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Content negotiation: HTML for browsers, JSON for API clients</p></details>

<p v-pre>- 增强JSON对登记终点提示的反应</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enhanced JSON responses with registration endpoint hints</p></details>

<p v-pre>- 带有注册链接/窗体的样式化的 HTML 错误页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Styled HTML error pages with registration links/forms</p></details>

<p v-pre>- 指向登记终点的链接头</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Link headers pointing to registration endpoints</p></details>

## 函数

### `create_unregistered_client_html`

`python`

<pre v-pre><code>create_unregistered_client_html(client_id: str, registration_endpoint: str, discovery_endpoint: str, server_name: str | None = None, server_icon_url: str | None = None, title: str = 'Client Not Registered') -&gt; str</code></pre>

<p v-pre>为未注册的客户端尝试创建样式为 HTML 错误页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create styled HTML error page for unregistered client attempts.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client_id</code> :提供的未注册客户身份证明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: The unregistered client ID that was provided</p></details>

<p v-pre>- <code>registration_endpoint</code> :注册终点的URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>registration_endpoint</code>: URL of the registration endpoint</p></details>

<p v-pre>- <code>discovery_endpoint</code> : OAuth 元数据发现终点的URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>discovery_endpoint</code>: URL of the OAuth metadata discovery endpoint</p></details>

<p v-pre>- <code>server_name</code> :品牌的可选服务器名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_name</code>: Optional server name for branding</p></details>

<p v-pre>- <code>server_icon_url</code> :可选服务器图标 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_icon_url</code>: Optional server icon URL</p></details>

<p v-pre>- <code>title</code> :页标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: Page title</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 错误页面的 HTML 字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML string for the error page</p></details>

## 类

### `AuthorizationHandler`

<p v-pre>授权处理器，并增强未注册客户端的错误响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization handler with enhanced error responses for unregistered clients.</p></details>

<p v-pre>这个处理器扩展了 MCP SDK的授权汉德勒，以便在客户试图不经注册授权时提供更好的UX. 它执行内容谈判以返回：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This handler extends the MCP SDK's AuthorizationHandler to provide better UX when clients attempt to authorize without being registered. It implements content negotiation to return:</p></details>

<p v-pre>- 浏览器请求的 HTML 错误页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML error pages for browser requests</p></details>

<p v-pre>- 增强JSON，为API客户提供注册提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enhanced JSON with registration hints for API clients</p></details>

<p v-pre>- 指向登记终点的链接头</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Link headers pointing to registration endpoints</p></details>

<p v-pre>这维护了 OAuth 2.1 遵守(无效客户端_id返回400)，同时提供可操作的指南来修正错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This maintains OAuth 2.1 compliance (returns 400 for invalid client_id) while providing actionable guidance to fix the error.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `handle`

`python`

<pre v-pre><code>handle(self, request: Request) -&gt; Response</code></pre>

<p v-pre>处理授权请求并增强错误反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle authorization request with enhanced error responses.</p></details>

<p v-pre>这种方法扩展了SDK的授权处理器，并截取了未注册客户端的错误，以根据客户端的Accept头提供更好的错误反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method extends the SDK's authorization handler and intercepts errors for unregistered clients to provide better error responses based on the client's Accept header.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>request</code> :授权请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>request</code>: The authorization request</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 反应(对成功进行直接反应，对失败进行错误反应)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Response (redirect on success, error response on failure)</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
