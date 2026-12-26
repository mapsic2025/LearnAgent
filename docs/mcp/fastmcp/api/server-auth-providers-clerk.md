---
title: "fastmcp.server.auth.providers.clerk"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.clerk

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-clerk.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-clerk)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>办事员 OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clerk OAuth provider for FastMCP.</p></details>

<p v-pre>本模块提供完整的Cleater OAuth 集成，可以随时使用Cleater域名，客户身份，以及客户端秘密。 它处理Clerk's OAuth /OIDC流量，符号验证，以及用户管理的所有复杂问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a complete Clerk OAuth integration that's ready to use with a Clerk domain, client ID, and client secret. It handles all the complexity of Clerk's OAuth/OIDC flow, token validation, and user management.</p></details>

<p v-pre>办事员使用来自实例域的标准的OIDC端点(如 <code>https://&lt;instance&gt;.clerk.accounts.dev</code> ). 托肯验证是通过内向检查端点( RFC 7662 )进行安全关键检查(活动状态，受众，范围)，然后通过用户info端点进行配置浓缩。 用户信息失败为非致命的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clerk uses standard OIDC endpoints derived from the instance domain (e.g., <code>https://&lt;instance&gt;.clerk.accounts.dev</code>). Token verification is performed via the introspection endpoint (RFC 7662) for security-critical checks (active status, audience, scopes), followed by the userinfo endpoint for profile enrichment. Userinfo failure is non-fatal.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.clerk import ClerkProvider&#10;&#10;auth = ClerkProvider(&#10;    domain="saving-primate-16.clerk.accounts.dev",&#10;    client_id="your-clerk-client-id",&#10;    client_secret="your-clerk-client-secret",&#10;    base_url="https://my-server.com",&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

## 类

### `ClerkTokenVerifier`

<p v-pre>托肯验证员为办事员 OAuth 符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for Clerk OAuth tokens.</p></details>

<p v-pre>办事员发行标准OIDC的令牌。 核查使用内观端点( RFC 7662 )作为主安全门——它确认该符号是活动对象，并提供元数据(镜像，过期，受众). 用户info端点被称为第二位的配置丰富(名称，电子邮件，图片)，其失败是非致命的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clerk issues standard OIDC tokens. Verification uses the introspection endpoint (RFC 7662) as the primary security gate — it confirms the token is active and provides metadata (scopes, expiry, audience). The userinfo endpoint is called second for profile enrichment (name, email, picture) and its failure is non-fatal.</p></details>

<p v-pre>当a <code>client_id</code> 配置时，从内观的观众会被验证反对。 <code>required_scopes</code> 配置时，内观必须返回符号的瞄准镜——当内观无法进行时，核查者不会承担瞄准镜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a <code>client_id</code> is configured, the audience from introspection is validated against it. When <code>required_scopes</code> are configured, introspection must return the token's scopes — the verifier will not assume scopes when introspection is unavailable.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>通过内测和用户信息验证一个办事员 OAuth 符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a Clerk OAuth token via introspection and userinfo.</p></details>

<p v-pre>调用内向端点首先验证器符并检索认证元数据(活动状态，范围，过期，受众). 如果该令牌通过安全检查，则需要用户info端点来进行配置浓缩。 用户信息失败为非致命的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Calls the introspection endpoint first to validate the token and retrieve auth metadata (active status, scopes, expiry, audience). If the token passes security checks, the userinfo endpoint is called for profile enrichment. Userinfo failure is non-fatal.</p></details>

<p v-pre>当一个 <code>client_id</code> 配置时，符牌的观众必须与之匹配。 <code>required_scopes</code> 配置时，内向必须确认;如果范围信息不可用，则拒绝表示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a <code>client_id</code> is configured, the token's audience must match it. When <code>required_scopes</code> are configured, introspection must confirm them; tokens are rejected if scope information is unavailable.</p></details>

### `ClerkProvider`

<p v-pre>完整办事员 OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete Clerk OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者使得在任何 FastMCP 服务器中添加Clerk OAuth 保护变得微不足道。 提供您的 Clerk 实例域， OAuth 应用程序证书，和一个基础 URL，你准备去。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider makes it trivial to add Clerk OAuth protection to any FastMCP server. Provide your Clerk instance domain, OAuth app credentials, and a base URL, and you're ready to go.</p></details>

<p v-pre>办事员使用从实例域衍生出来的OIDC标准端点。 所有端点URL都是从域参数中自动构建的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clerk uses standard OIDC endpoints derived from the instance domain. All endpoint URLs are constructed automatically from the domain parameter.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- 透明 OAuth 代理给办事员</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transparent OAuth proxy to Clerk</p></details>

<p v-pre>-通过办事员的用户信息与内置API自动验证令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic token validation via Clerk's userinfo &amp; introspection APIs</p></details>

<p v-pre>-从办事员的OIDC索赔中提取用户信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User information extraction from Clerk's OIDC claims</p></details>

<p v-pre>- 科索沃重建委员会支助(S/256)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- PKCE support (S256)</p></details>

<p v-pre>- 需要最小配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Minimal configuration required</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
