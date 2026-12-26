---
title: "完整 OAuth 服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 完整 OAuth 服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/full-oauth-server.mdx) · [中文站对照](https://fastmcp.cn/servers/auth/full-oauth-server)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>构建自成一体的认证系统，使您的 FastMCP 服务器管理用户，发布令牌，并验证其功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build a self-contained authentication system where your FastMCP server manages users, issues tokens, and validates them.</p></details>

**引入版本**　2.11.0

**警告**

<p v-pre>这是大多数用户应当避免的极其先进的模式。 建设安全 OAuth 2.1 服务器需要具有认证协议，密码学，安全最佳做法的深度专业知识。 其复杂性远远超出最初的执行范围，包括持续的安全监测、威胁应对和维持遵守。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is an extremely advanced pattern that most users should avoid. Building a secure OAuth 2.1 server requires deep expertise in authentication protocols, cryptography, and security best practices. The complexity extends far beyond initial implementation to include ongoing security monitoring, threat response, and compliance maintenance.</p></details>

<p v-pre>使用远程 OAuth 代替，除非您有外部身份提供者无法满足的令人信服的要求，例如空气加载环境或专用的遵守需求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use Remote OAuth instead unless you have compelling requirements that external identity providers cannot meet, such as air-gapped environments or specialized compliance needs.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

<p v-pre>Full OAuth 服务器模式存在，以支持 MCP 协议规范的要求。 您的 FastMCP 服务器既成为授权服务器，也成为资源服务器，处理从用户登录到符号验证的完整认证生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Full OAuth Server pattern exists to support the MCP protocol specification's requirements. Your FastMCP server becomes both an Authorization Server and Resource Server, handling the complete authentication lifecycle from user login to token validation.</p></details>

<p v-pre>这些文件的完整性是存在的，绝大多数应用程序应使用外部身份提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This documentation exists for completeness - the vast majority of applications should use external identity providers instead.</p></details>

## OAuthProvider

<p v-pre>FastMCP 提供了执行 OAuth 2.1 规范的 <code>OAuthProvider</code> 基类。 要使用这个模式，子类 <code>OAuthProvider</code> 并实施以下方法。 它的构造器占用了您的服务器的公用 <code>base_url</code> ，加上可选 <code>resource_base_url</code> , <code>issuer_url</code> , <code>service_documentation_url</code> , <code>client_registration_options</code> , <code>revocation_options</code> ，和 <code>required_scopes</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides the <code>OAuthProvider</code> base class that implements the OAuth 2.1 specification. To use this pattern, subclass <code>OAuthProvider</code> and implement the methods below. Its constructor takes your server's public <code>base_url</code>, plus optional <code>resource_base_url</code>, <code>issuer_url</code>, <code>service_documentation_url</code>, <code>client_registration_options</code>, <code>revocation_options</code>, and <code>required_scopes</code>.</p></details>

**说明**

<p v-pre><code>OAuthProvider</code> 处理 OAuth 端点，协议流，和安全要求，但将所有存储，用户管理，和业务逻辑都委托给您执行抽象方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OAuthProvider</code> handles OAuth endpoints, protocol flows, and security requirements, but delegates all storage, user management, and business logic to your implementation of the abstract methods.</p></details>

## 需要执行

<p v-pre>您必须执行这些方法来创建一个功能 OAuth 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You must implement these methods to create a functioning OAuth server:</p></details>

### 客户管理

#### 客户管理方法

<p v-pre><code>ParamField body="get_client" type="async method"</code></p>

<p v-pre>以身份从您的数据库获取客户端信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve client information by ID from your database.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>要查取的客户端标识符</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client identifier to look up</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>客户端信息对象或 <code>None</code> 如果找不到客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client information object or <code>None</code> if client not found</p></details>

<p v-pre><code>ParamField body="register_client" type="async method"</code></p>

<p v-pre>将新的客户端注册信息存储到您的数据库中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store new client registration information in your database.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>完成客户端注册信息存储</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete client registration information to store</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>无返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No return value</p></details>

### 授权流量

#### 授权流程方法

<p v-pre><code>ParamField body="authorize" type="async method"</code></p>

<p v-pre>处理授权请求并返回方向调整 URL。 必须执行用户认证和同意收集。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle authorization request and return redirect URL. Must implement user authentication and consent collection.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>OAuth 客户端从客户端获取授权请求参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth client making the authorization request Authorization request parameters from the client</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>重新定向 URL 以发送客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Redirect URL to send the client to</p></details>

<p v-pre><code>ParamField body="load_authorization_code" type="async method"</code></p>

<p v-pre>从存储中以代码字符串加载授权码。 如果代码无效或过期，则返回 <code>None</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load authorization code from storage by code string. Return <code>None</code> if code is invalid or expired.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>OAuth 客户端试图使用授权码授权码字符串进行查询</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth client attempting to use the authorization code Authorization code string to look up</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>授权码对象或 <code>None</code> 如果找不到</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization code object or <code>None</code> if not found</p></details>

### 托肯管理

#### 托肯管理方法

<p v-pre><code>ParamField body="exchange_authorization_code" type="async method"</code></p>

<p v-pre>交换授权码用于访问和刷新令牌。 必须验证代码并创建新的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange authorization code for access and refresh tokens. Must validate code and create new tokens.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>OAuth 客户端交换授权码有效授权码反对交换</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth client exchanging the authorization code Valid authorization code object to exchange</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>新建 OAuth 个包含访问和刷新符号的符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>New OAuth token containing access and refresh tokens</p></details>

<p v-pre><code>ParamField body="load_refresh_token" type="async method"</code></p>

<p v-pre>通过符号字符串从存储中装入刷新令牌。 如果符号无效或过期，则返回 <code>None</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load refresh token from storage by token string. Return <code>None</code> if token is invalid or expired.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>OAuth 客户端试图使用刷新符符刷新符字符串进行查询</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth client attempting to use the refresh token Refresh token string to look up</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>刷新符号对象或 <code>None</code> 如果找不到的话</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Refresh token object or <code>None</code> if not found</p></details>

<p v-pre><code>ParamField body="exchange_refresh_token" type="async method"</code></p>

<p v-pre>交换刷新新新访问/ 重新更新的对。 必须在瞄准镜和标志上验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange refresh token for new access/refresh token pair. Must validate scopes and token.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>OAuth 客户端使用刷新符号有效的刷新符号对象交换新访问符号请求的范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth client using the refresh token Valid refresh token object to exchange Requested scopes for the new access token</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>新建 OAuth 个有更新访问和刷新签名的符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>New OAuth token with updated access and refresh tokens</p></details>

<p v-pre><code>ParamField body="load_access_token" type="async method"</code></p>

<p v-pre>以符号串装入访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load an access token by its token string.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>用于校验的存取符</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The access token to verify</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>访问令牌对象，或者 <code>None</code> 如果令牌无效</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The access token object, or <code>None</code> if the token is invalid</p></details>

<p v-pre><code>ParamField body="revoke_token" type="async method"</code></p>

<p v-pre>撤销访问或刷新令牌，标记为存储无效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Revoke access or refresh token, marking it as invalid in storage.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>取消和标记无效的托肯对象</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token object to revoke and mark invalid</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>无返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No return value</p></details>

<p v-pre><code>ParamField body="verify_token" type="async method"</code></p>

<p v-pre>验证收到的请求的无记名符号。 如果有效，则返回 <code>AccessToken</code> ，如果无效，则返回 <code>None</code> 。 <code>OAuthProvider</code> 已经通过调用 <code>load_access_token</code> 来实施此功能，因此只有在核查需要的超出该调用时才会取消它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify bearer token for incoming requests. Return <code>AccessToken</code> if valid, <code>None</code> if invalid. <code>OAuthProvider</code> already implements this by calling <code>load_access_token</code>, so override it only when verification needs more than that lookup.</p></details>

<p v-pre><code>Expandable title="Parameters"</code></p>

<p v-pre>接收到的请求中的熊猫令牌字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bearer token string from incoming request</p></details>

<p v-pre><code>Expandable title="Returns"</code></p>

<p v-pre>访问符号对象(如果有效) <code>None</code> 如果无效或过期</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access token object if valid, <code>None</code> if invalid or expired</p></details>

<p v-pre>每种方法都必须按照 OAuth 2.1 规范处理存储，验证，安全和错误案例。 实施工作的复杂性很大，需要具备 OAuth 安全考虑方面的专业知识。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each method must handle storage, validation, security, and error cases according to the OAuth 2.1 specification. The implementation complexity is substantial and requires expertise in OAuth security considerations.</p></details>

**警告**

<p v-pre>安全通知： OAuth 服务器执行涉及许多安全考虑，包括PKCE，状态参数，重定向URI验证，符號捆绑，重播攻击预防，以及安全存储要求。 错误可能导致严重的安全弱点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Security Notice: OAuth server implementation involves numerous security considerations including PKCE, state parameters, redirect URI validation, token binding, replay attack prevention, and secure storage requirements. Mistakes can lead to serious security vulnerabilities.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
