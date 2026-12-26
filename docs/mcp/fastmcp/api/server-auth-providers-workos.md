---
title: "fastmcp.server.auth.providers.workos"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.workos

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-workos.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-workos)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>WorkOS认证供应商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WorkOS authentication providers for FastMCP.</p></details>

<p v-pre>这个模块提供了两个WorkOS认证策略：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides two WorkOS authentication strategies:</p></details>

<p v-pre>1. WorkOS 提供 - OAuth WorkOS 连接应用程序(非 DCR)的代理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. WorkOSProvider - OAuth proxy for WorkOS Connect applications (non-DCR)</p></details>

<p v-pre>2. AuthKit 提供 - WorkOS AuthKit 的符合 DCR 的提供者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. AuthKitProvider - DCR-compliant provider for WorkOS AuthKit</p></details>

<p v-pre>根据您的 WorkOS 设置和认证要求选择。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choose based on your WorkOS setup and authentication requirements.</p></details>

## 类

### `WorkOSTokenVerifier`

<p v-pre>Token验证器为WorkOS OAuth 符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for WorkOS OAuth tokens.</p></details>

<p v-pre>WorkOS AuthKit 令牌不透明，所以我们通过拨打/oauth2/userinfo端点来验证它们，以检查有效性并获得用户信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WorkOS AuthKit tokens are opaque, so we verify them by calling the /oauth2/userinfo endpoint to check validity and get user info.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>通过调用用户info端点来验证WorkOS OAuth 符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify WorkOS OAuth token by calling userinfo endpoint.</p></details>

### `WorkOSProvider`

<p v-pre>完成 WorkOS OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete WorkOS OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者使用 OAuth 代理模式执行WorkOS AuthKit OAuth . 它通过WorkOS Connect应用程序为用户提供OAuth2认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider implements WorkOS AuthKit OAuth using the OAuth Proxy pattern. It provides OAuth2 authentication for users through WorkOS Connect applications.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- 透明 OAuth 代理到 WorkOS AuthKit</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transparent OAuth proxy to WorkOS AuthKit</p></details>

<p v-pre>-通过用户info端点自动验证令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic token validation via userinfo endpoint</p></details>

<p v-pre>-从身份标识中提取用户信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User information extraction from ID tokens</p></details>

<p v-pre>- 支持标准 OAuth 范围(openid、profile、电子邮件)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Support for standard OAuth scopes (openid, profile, email)</p></details>

<p v-pre>设置要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Setup Requirements:</p></details>

<p v-pre>1. 在您的仪表板中创建 WorkOS 连接应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Create a WorkOS Connect application in your dashboard</p></details>

<p v-pre>2. 注意您的 AuthKit 域名(例如 " https://your-app.authkit.app" )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Note your AuthKit domain (e.g., "https://your-app.authkit.app")</p></details>

<p v-pre>3. 配置重定向 URI 如下： http://localhost:8000/auth/callback</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Configure redirect URI as: http://localhost:8000/auth/callback</p></details>

<p v-pre>4. 注意您的客户端身份和客户端机密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Note your Client ID and Client Secret</p></details>

### `AuthKitProvider`

<p v-pre>DSR(Dynamic客户端注册)的 AuthKit 元数据提供商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AuthKit metadata provider for DCR (Dynamic Client Registration).</p></details>

<p v-pre>此提供者使用元数据转发方式执行 AuthKit 集成，而不是 OAuth 代理。 这是WorkOS DCR的推荐方法，因为它允许WorkOS在 FastMCP 充当资源服务器的同时直接处理 OAuth 流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider implements AuthKit integration using metadata forwarding instead of OAuth proxying. This is the recommended approach for WorkOS DCR as it allows WorkOS to handle the OAuth flow directly while FastMCP acts as a resource server.</p></details>

<p v-pre>重要要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>IMPORTANT SETUP REQUIREMENTS:</p></details>

<p v-pre>1. 启用动态客户端注册 WorkOS Dashboard 中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Enable Dynamic Client Registration in WorkOS Dashboard:</p></details>

<p v-pre>- 转到应用程序 ~ 配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Go to Applications → Configuration</p></details>

<p v-pre>- 切换“ Dynamic 客户端注册” 以启用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Toggle "Dynamic Client Registration" to enabled</p></details>

<p v-pre>2. 配置您的 FastMCP 服务器 URL作为回调：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Configure your FastMCP server URL as a callback:</p></details>

<p v-pre>- 将服务器 URL 添加到 WorkOS 仪表板中的重定向标签</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Add your server URL to the Redirects tab in WorkOS dashboard</p></details>

<p v-pre>- 示例： https://your-fastmcp-server.com/oauth2/callback</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Example: https://your-fastmcp-server.com/oauth2/callback</p></details>

<p v-pre>详细设置说明见： https://workos.com/docs/authkit/mcp/integrating/token-verification</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed setup instructions, see: https://workos.com/docs/authkit/mcp/integrating/token-verification</p></details>

<p v-pre>托肯观众自动绑定在这个服务器上：当 MCP 挂载路径变得已知(通常在 <code>http_app()</code> 构造时), <code>JWTVerifier.audience</code> 被设定为 <code>.well-known/oauth-protected-resource</code> 中所广告的资源URL. 在 WorkOS Dashboard 中启用资源指标 ( RFC 8707 )，并列出相同的 URL —— AuthKit 将随匹配 <code>aud</code> 的请求而修改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token audience is bound to this server automatically: when the MCP mount path becomes known (typically at <code>http_app()</code> construction), <code>JWTVerifier.audience</code> is set to the resource URL advertised in <code>.well-known/oauth-protected-resource</code>. Enable Resource Indicators (RFC 8707) in your WorkOS Dashboard and list that same URL — AuthKit will then mint tokens with the matching <code>aud</code> claim.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `set_mcp_path`

`python`

<pre v-pre><code>set_mcp_path(self, mcp_path: str | None) -&gt; None</code></pre>

<p v-pre>将默认的验证器的受众绑定在这个服务器的资源URL上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bind the default verifier's audience to this server's resource URL.</p></details>

<p v-pre>AuthKit with Required Index ( RFC 8707 )mints sords 其 <code>aud</code> 的声称等于客户端所要求的资源URL——这是我们在 <code>.well-known/oauth-protected-resource</code> 中广告的URL. 将观众绑定在这里将验证与客户端的发送锁定</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AuthKit with Resource Indicators (RFC 8707) mints tokens whose <code>aud</code> claim equals the resource URL the client requested — which is the URL we advertise in <code>.well-known/oauth-protected-resource</code>. Binding the audience here keeps validation in lock-step with what clients are sent.</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>获取 OAuth 路线，包括 AuthKit 授权服务器元数据转发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get OAuth routes including AuthKit authorization server metadata forwarding.</p></details>

<p v-pre>这返回标准保护资源路由加上授权服务器元数据端点，将AuthKit的 OAuth 元数据转发给客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This returns the standard protected resource routes plus an authorization server metadata endpoint that forwards AuthKit's OAuth metadata to clients.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，此用于在元数据中广告资源URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to advertise the resource URL in metadata.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
