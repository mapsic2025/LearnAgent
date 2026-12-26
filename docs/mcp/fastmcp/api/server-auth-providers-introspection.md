---
title: "fastmcp.server.auth.providers.introspection"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.introspection

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-introspection.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-introspection)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OAuth 2.0 Token Introduction ( RFC 7662 ) 供养 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth 2.0 Token Introspection (RFC 7662) provider for FastMCP.</p></details>

<p v-pre>本模块使用 OAuth 2.0 Token Introception 协议为不透明符提供符号验证，定义为 RFC 7662 . 它允许 FastMCP 服务器验证授权服务器发布的不使用JWT格式的代号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides token verification for opaque tokens using the OAuth 2.0 Token Introspection protocol defined in RFC 7662. It allows FastMCP servers to validate tokens issued by authorization servers that don't use JWT format.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.introspection import IntrospectionTokenVerifier&#10;&#10;# Verify opaque tokens via RFC 7662 introspection&#10;verifier = IntrospectionTokenVerifier(&#10;    introspection_url="https://auth.example.com/oauth/introspect",&#10;    client_id="your-client-id",&#10;    client_secret="your-client-secret",&#10;    required_scopes=["read", "write"]&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=verifier)</code></pre>

## 类

### `IntrospectionTokenVerifier`

<p v-pre>OAuth 2.0 Token Introduction 校对者 ( RFC 7662 ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth 2.0 Token Introspection verifier (RFC 7662).</p></details>

<p v-pre>这个验证器通过调用一个 OAuth 2.0 符号内观终点来验证不透明的符号。 与JWT的无状态验证不同，符号内观需要网络调用授权服务器进行每次符号验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This verifier validates opaque tokens by calling an OAuth 2.0 token introspection endpoint. Unlike JWT verification which is stateless, token introspection requires a network call to the authorization server for each token validation.</p></details>

<p v-pre>核查者通过下列两种方法认证内向端点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The verifier authenticates to the introspection endpoint using either:</p></details>

<p v-pre>- HTTP Basic Auth(客户端_机密_基本，默认):授权请求头中的证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTP Basic Auth (client_secret_basic, default): credentials in Authorization header</p></details>

<p v-pre>- POST 机构认证(客户_机密_职位):请求体的证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- POST body authentication (client_secret_post): credentials in request body</p></details>

<p v-pre>这两种方法在 RFC 6749 ( OAuth 2.0 )和 RFC 7662 (Token Introduction)中都有规定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both methods are specified in RFC 6749 (OAuth 2.0) and RFC 7662 (Token Introspection).</p></details>

<p v-pre>使用此选项时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when:</p></details>

<p v-pre>-您的授权服务器发布不透明(非 JWT) 符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your authorization server issues opaque (non-JWT) tokens</p></details>

<p v-pre>-你需要验证来自Auth0、Okta、Keycloak或其他 OAuth 服务器的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You need to validate tokens from Auth0, Okta, Keycloak, or other OAuth servers</p></details>

<p v-pre>-你的代币需要实时的撤销检查</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your tokens require real-time revocation checking</p></details>

<p v-pre>-您的授权服务器支持 RFC 7662 内向回顾</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your authorization server supports RFC 7662 introspection</p></details>

<p v-pre>缓存默认被禁用，以保存实时的撤销语义。 set <code>cache_ttl_seconds</code> 以允许在内视端点上缓缓缓缓缓地进行载荷(例如 <code>cache_ttl_seconds=300</code> 5分钟).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Caching is disabled by default to preserve real-time revocation semantics. Set <code>cache_ttl_seconds</code> to enable caching and reduce load on the introspection endpoint (e.g., <code>cache_ttl_seconds=300</code> for 5 minutes).</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>使用 OAuth 2.0 Token 内览( RFC 7662 )验证无记名符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a bearer token using OAuth 2.0 Token Introspection (RFC 7662).</p></details>

<p v-pre>这种方法使POST请求以符号向内切端点，使用配置的客户端认证方法(客户端_secret_basic或客户端_secret_post)认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method makes a POST request to the introspection endpoint with the token, authenticated using the configured client authentication method (client_secret_basic or client_secret_post).</p></details>

<p v-pre>结果被缓存在记忆中以减少内向端点上的负载。 缓存 TTL 和大小可以通过构造器参数来配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Results are cached in-memory to reduce load on the introspection endpoint. Cache TTL and size are configurable via constructor parameters.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :用于验证的不透明符号串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The opaque token string to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果有效且活动，AccessToken 对象，如果无效、不活动或过期，无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken object if valid and active, None if invalid, inactive, or expired</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
