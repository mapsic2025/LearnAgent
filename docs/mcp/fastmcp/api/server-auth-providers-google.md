---
title: "fastmcp.server.auth.providers.google"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.google

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-google.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-google)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Google OAuth 供应商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Google OAuth provider for FastMCP.</p></details>

<p v-pre>这个模块提供了完整的Google OAuth 集成功能，可以随时使用客户端ID，客户端秘密，以及基础URL. 它处理Google所有复杂 OAuth 流，符，和用户管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a complete Google OAuth integration that's ready to use with a client ID, client secret, and base URL. It handles all the complexity of Google's OAuth flow, token validation, and user management.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.google import GoogleProvider&#10;&#10;# Simple Google OAuth protection&#10;auth = GoogleProvider(&#10;    client_id="your-google-client-id.apps.googleusercontent.com",&#10;    client_secret="your-google-client-secret",&#10;    base_url="https://my-server.com",&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

## 类

### `GoogleTokenVerifier`

<p v-pre>谷歌的托肯验证器 OAuth 符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for Google OAuth tokens.</p></details>

<p v-pre>Google OAuth 的标志不透明(不是JWTs)，所以我们通过将Google的标志info端点与访问标志称为无记名证书来验证。 这返回了 OAuth app ID ( <code>aud</code> )，授予的范围，以及过期时间。 用户配置数据(名称，图片等)在符号有效时，会从 v2 用户info 端点中单独获取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Google OAuth tokens are opaque (not JWTs), so we verify them by calling Google's tokeninfo endpoint with the access token as a bearer credential. This returns the OAuth app ID (<code>aud</code>), granted scopes, and expiry time. User profile data (name, picture, etc.) is fetched separately from the v2 userinfo endpoint when the token is valid.</p></details>

<p v-pre>缓存默认已禁用。 设定 <code>cache_ttl_seconds</code> 至正整数以缓存成功验证结果，并避免重复Google API对同一同义的调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Caching is disabled by default. Set <code>cache_ttl_seconds</code> to a positive integer to cache successful verification results and avoid repeated Google API calls for the same token.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>使用 accordinfo endpoint 验证一个 Google OAuth 令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a Google OAuth token using the tokeninfo endpoint.</p></details>

<p v-pre>调用 <code>https://oauth2.googleapis.com/tokeninfo</code> ，无记名授权验证该令牌并检索 OAuth 应用ID( <code>aud</code> )，授予范围，以及过期时间。 成功时，从 v2 用户info 端点获取用户配置数据，以填充名称、 图片和本地语要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Calls <code>https://oauth2.googleapis.com/tokeninfo</code> with bearer authorization to validate the token and retrieve the OAuth app ID (<code>aud</code>), granted scopes, and expiry time. On success, fetches user profile data from the v2 userinfo endpoint to populate name, picture, and locale claims.</p></details>

### `GoogleProvider`

<p v-pre>完成 Google OAuth 供应商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete Google OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者使得在任何 FastMCP 服务器中添加Google OAuth 保护变得微不足道。 只要提供你的Google OAuth 应用程序的证书和一个基础URL，你准备出发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider makes it trivial to add Google OAuth protection to any FastMCP server. Just provide your Google OAuth app credentials and a base URL, and you're ready to go.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- 透明 OAuth 代理给谷歌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transparent OAuth proxy to Google</p></details>

<p v-pre>-通过 Google 的 obsinfo API 自动验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic token validation via Google's tokeninfo API</p></details>

<p v-pre>-从谷歌API中提取用户信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User information extraction from Google APIs</p></details>

<p v-pre>- 需要最小配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Minimal configuration required</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
