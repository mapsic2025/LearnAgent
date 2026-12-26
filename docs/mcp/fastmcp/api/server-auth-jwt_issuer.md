---
title: "fastmcp.server.auth.jwt_issuer"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.jwt_issuer

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-jwt_issuer.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-jwt_issuer)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>JWT 代号的发行和验证 FastMCP OAuth 代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JWT token issuance and verification for FastMCP OAuth Proxy.</p></details>

<p v-pre>本模块执行代币厂模式 OAuth 代理币，代理币厂向客户发行自己的JWT代币，而不是转发上游代币。 这保持了适当的 OAuth 2.0 象征性的观众界限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module implements the token factory pattern for OAuth proxies, where the proxy issues its own JWT tokens to clients instead of forwarding upstream provider tokens. This maintains proper OAuth 2.0 token audience boundaries.</p></details>

## 函数

### `derive_jwt_key`

`python`

<pre v-pre><code>derive_jwt_key() -&gt; bytes</code></pre>

<p v-pre>衍生 JWT 签名密钥来自高通或低通密钥材料和服务器盐。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Derive JWT signing key from a high-entropy or low-entropy key material and server salt.</p></details>

## 类

### `JWTIssuer`

<p v-pre>发行和验证 FastMCP - 使用HS256签名的JWT令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Issues and validates FastMCP-signed JWT tokens using HS256.</p></details>

<p v-pre>这个发行商为 MCP 客户创造JWT的符号，并有适当的观众诉求，保持 OAuth 2.0 符号边界。 托肯斯与HS256签署，使用从上游客户端秘密中衍生出来的密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This issuer creates JWT tokens for MCP clients with proper audience claims, maintaining OAuth 2.0 token boundaries. Tokens are signed with HS256 using a key derived from the upstream client secret.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `issue_access_token`

`python`

<pre v-pre><code>issue_access_token(self, client_id: str, scopes: list[str], jti: str, expires_in: int = 3600, upstream_claims: dict[str, Any] | None = None, subject: str | None = None, extra_claims: dict[str, Any] | None = None) -&gt; str</code></pre>

<p v-pre>发布最低 FastMCP 访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Issue a minimal FastMCP access token.</p></details>

<p v-pre>FastMCP 符是仅包含验证和查询所需的最低限度索赔的参考符。 JTI地图到上游标志，包含实际用户身份和授权数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP tokens are reference tokens containing only the minimal claims needed for validation and lookup. The JTI maps to the upstream token which contains actual user identity and authorization data.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client_id</code> : MCP 客户身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: MCP client ID</p></details>

<p v-pre>- <code>scopes</code> :托肯瞄准镜</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code>: Token scopes</p></details>

<p v-pre>- <code>jti</code> :唯一符号标识符(图到上游符号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>jti</code>: Unique token identifier (maps to upstream token)</p></details>

<p v-pre>- <code>expires_in</code> : 托肯一生数秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expires_in</code>: Token lifetime in seconds</p></details>

<p v-pre>- <code>upstream_claims</code> : 上游IP令牌提出的可选要求，包括</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>upstream_claims</code>: Optional claims from upstream IdP token to include</p></details>

<p v-pre>- <code>subject</code> :可选 <code>sub</code> 主张。 设定自成一体的符号(例如从ID-JAG中铸造)，其对象直接在符号中携带，而不是通过JTI映射来查看。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>subject</code>: Optional <code>sub</code> claim. Set for self-contained tokens (e.g. minted from an ID-JAG) where the subject is carried directly in the token rather than looked up via a JTI mapping.</p></details>

<p v-pre>- <code>extra_claims</code> :可选附加的顶级诉求嵌入。 曾用于标记自足的符号(如ID-JAG发行商/标记)，因此 <code>load_access_token</code> 无需JTI映射即可验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>extra_claims</code>: Optional additional top-level claims to embed. Used to mark self-contained tokens (e.g. the ID-JAG issuer/marker) so <code>load_access_token</code> can validate them without a JTI mapping.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 签署JWT令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Signed JWT token</p></details>

#### `issue_refresh_token`

`python`

<pre v-pre><code>issue_refresh_token(self, client_id: str, scopes: list[str], jti: str, expires_in: int, upstream_claims: dict[str, Any] | None = None, grant_id: str | None = None) -&gt; str</code></pre>

<p v-pre>发布最低 FastMCP 刷新符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Issue a minimal FastMCP refresh token.</p></details>

<p v-pre>FastMCP 刷新符是仅包含验证和查询所需的最低限度债权的参考符。 JTI地图到上游标志，包含实际用户身份和授权数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP refresh tokens are reference tokens containing only the minimal claims needed for validation and lookup. The JTI maps to the upstream token which contains actual user identity and authorization data.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client_id</code> : MCP 客户身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: MCP client ID</p></details>

<p v-pre>- <code>scopes</code> :托肯瞄准镜</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code>: Token scopes</p></details>

<p v-pre>- <code>jti</code> :唯一符号标识符(图到上游符号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>jti</code>: Unique token identifier (maps to upstream token)</p></details>

<p v-pre>- <code>expires_in</code> : 秒内托肯生命周期(应匹配上游刷新到期)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expires_in</code>: Token lifetime in seconds (should match upstream refresh expiry)</p></details>

<p v-pre>- <code>upstream_claims</code> : 上游IP令牌提出的可选要求，包括</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>upstream_claims</code>: Optional claims from upstream IdP token to include</p></details>

<p v-pre>- <code>grant_id</code> :这个符号属于该符号的授予，在轮换中保持不变，因此撤销可以结束该授予，而不在存储中查找该符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>grant_id</code>: The grant this token belongs to, which stays the same across rotations, so revocation can end the grant without looking the token up in storage</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 签署JWT令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Signed JWT token</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str, expected_token_use: str = 'access') -&gt; dict[str, Any]</code></pre>

<p v-pre>校验并解码一个 FastMCP 符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify and decode a FastMCP token.</p></details>

<p v-pre>验证JWT的签名，到期，发行者，受众，以及标志类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validates JWT signature, expiration, issuer, audience, and token type.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :JWT验证器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: JWT token to verify</p></details>

<p v-pre>- <code>expected_token_use</code> :预期的符号类型("访问"或"更新"). 默认为“ 访问”，拒绝刷新符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expected_token_use</code>: Expected token type ("access" or "refresh"). Defaults to "access", which rejects refresh tokens.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 解码的代号载荷</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Decoded token payload</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>JoseError</code> :如果符号无效，过期，或有错误的主张。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>JoseError</code>: If token is invalid, expired, or has wrong claims</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
