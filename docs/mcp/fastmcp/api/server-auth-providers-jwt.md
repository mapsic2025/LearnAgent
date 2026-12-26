---
title: "fastmcp.server.auth.providers.jwt"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.jwt

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-jwt.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-jwt)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>托肯验证器实施 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>TokenVerifier implementations for FastMCP.</p></details>

## 类

### `JWKData`

<p v-pre>JSON Web键数据结构。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JSON Web Key data structure.</p></details>

### `JWKSData`

<p v-pre>JSON Web Key Set数据结构。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JSON Web Key Set data structure.</p></details>

### `RSAKeyPair`

<p v-pre>JWT测试的RSA密钥对。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RSA key pair for JWT testing.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `generate`

`python`

<pre v-pre><code>generate(cls) -&gt; RSAKeyPair</code></pre>

<p v-pre>生成一个RSA 密钥对进行测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate an RSA key pair for testing.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 生成的密钥对</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Generated key pair</p></details>

#### `create_token`

`python`

<pre v-pre><code>create_token(self, subject: str = 'fastmcp-user', issuer: str = 'https://fastmcp.example.com', audience: str | list[str] | None = None, scopes: list[str] | None = None, expires_in_seconds: int = 3600, additional_claims: dict[str, Any] | None = None, kid: str | None = None) -&gt; str</code></pre>

<p v-pre>生成测试 JWT 令牌用于测试目的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a test JWT token for testing purposes.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>subject</code> :主题索赔(通常是用户身份)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>subject</code>: Subject claim (usually user ID)</p></details>

<p v-pre>- <code>issuer</code> :发行方索赔</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>issuer</code>: Issuer claim</p></details>

<p v-pre>- <code>audience</code> : 观众主张 -可以是一个字符串或字符串列表(可选)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>audience</code>: Audience claim - can be a string or list of strings (optional)</p></details>

<p v-pre>- <code>scopes</code> :包括的范围清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code>: List of scopes to include</p></details>

<p v-pre>- <code>expires_in_seconds</code> : 托肯过期时间(秒)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expires_in_seconds</code>: Token expiration time in seconds</p></details>

<p v-pre>- <code>additional_claims</code> :任何额外的索赔要求包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>additional_claims</code>: Any additional claims to include</p></details>

<p v-pre>- <code>kid</code> :要包含在请求头中的密钥ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kid</code>: Key ID to include in header</p></details>

### `JWTVerifier`

<p v-pre>JWT 符号验证器支持不对称(RSA/ECDSA/EdDSA)和对称(HMAC)算法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JWT token verifier supporting asymmetric (RSA/ECDSA/EdDSA) and symmetric (HMAC) algorithms.</p></details>

<p v-pre>这个验证器使用各种签名算法验证 JWT 符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This verifier validates JWT tokens using various signing algorithms:</p></details>

<p v-pre>- 不对称算法(RS256/384/512,ES256/384/512,PS256/384/512,Ed25519,Ed448)和遗留的EdDSA:使用公/私密密钥对。 外部客户端和服务的理想，只有授权服务器有私钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Asymmetric algorithms (RS256/384/512, ES256/384/512, PS256/384/512, Ed25519, Ed448, and legacy EdDSA): Uses public/private key pairs. Ideal for external clients and services where only the authorization server has the private key.</p></details>

<p v-pre>-对称算法(HS256/384/512):使用共同的秘密进行签名和核查。 适合内部微服务和信任的环境秘密可以安全分享</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Symmetric algorithms (HS256/384/512): Uses a shared secret for both signing and verification. Perfect for internal microservices and trusted environments where the secret can be securely shared.</p></details>

<p v-pre>使用此选项时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when:</p></details>

<p v-pre>-您有由外部服务(不对称)签发的JWT标志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You have JWT tokens issued by an external service (asymmetric)</p></details>

<p v-pre>-您需要JWKS支持自动键旋转(非对称)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You need JWKS support for automatic key rotation (asymmetric)</p></details>

<p v-pre>- 内部微服务共享密钥(对称)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You have internal microservices sharing a secret key (symmetric)</p></details>

<p v-pre>-你的标志包含标准 OAuth 范围和要求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your tokens contain standard OAuth scopes and claims</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `load_access_token`

`python`

<pre v-pre><code>load_access_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证 JWT无记名符号，当该符号有效时返回 AccessToken。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate a JWT bearer token and return an AccessToken when the token is valid.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :JWT无记名符号字符串来验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The JWT bearer token string to validate.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- AccessToken QQ None:如果该信物有效，则从符号债权中被AccessToken所居住; <code>None</code> 如果该信物过期或尚未有效，则其签名或格式无效，签发者/听众/范围验证失败，或者发生任何其他验证错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken | None: An AccessToken populated from token claims if the token is valid; <code>None</code> if the token is expired or not yet valid, has an invalid signature or format, fails issuer/audience/scope validation, or any other validation error occurs.</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证无记名符号，如果有效，则返回访问信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a bearer token and return access info if valid.</p></details>

<p v-pre>这种方法通过授权我们现有的负载_ access_token方法来实施 Token验证器协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method implements the TokenVerifier protocol by delegating to our existing load_access_token method.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :用于验证的 JWT 符号串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The JWT token string to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- AccessToken 对象，如果有效，如果无效或过期，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken object if valid, None if invalid or expired</p></details>

### `StaticTokenVerifier`

<p v-pre>简单的静态符号验证器，用于测试和开发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Simple static token verifier for testing and development.</p></details>

<p v-pre>此验证器对照一个预定义的有效符字符串及其相关主张的字典验证器号。 当一个符号字符串与字典中的密钥匹配时，验证者返回相应的声明，仿佛该符号被一个真正的授权服务器验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This verifier validates tokens against a predefined dictionary of valid token strings and their associated claims. When a token string matches a key in the dictionary, the verifier returns the corresponding claims as if the token was validated by a real authorization server.</p></details>

<p v-pre>使用此选项时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when:</p></details>

<p v-pre>-你正在本地开发或测试没有真正的 OAuth 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're developing or testing locally without a real OAuth server</p></details>

<p v-pre>-你需要可预测的代币自动测试</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You need predictable tokens for automated testing</p></details>

<p v-pre>-您想要模拟不同的用户/ 镜片而不复杂的设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You want to simulate different users/scopes without complex setup</p></details>

<p v-pre>-你原型化，需要简单的API密钥式认证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're prototyping and need simple API key-style authentication</p></details>

<p v-pre>警告：生产中永远不要使用这个——符号以纯文本存储!</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WARNING: Never use this in production - tokens are stored in plain text!</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>对照静态令牌词典验证令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify token against static token dictionary.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
