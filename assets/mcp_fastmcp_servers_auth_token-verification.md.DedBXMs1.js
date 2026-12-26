import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"验证令牌","description":"","frontmatter":{"title":"验证令牌","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/auth/token-verification.md","filePath":"mcp/fastmcp/servers/auth/token-verification.md"}'),i={name:"mcp/fastmcp/servers/auth/token-verification.md"};function r(n,e,c,d,p,u){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="验证令牌" tabindex="-1">验证令牌 <a class="header-anchor" href="#验证令牌" aria-label="Permalink to &quot;验证令牌&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/token-verification.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/auth/token-verification" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>通过验证外部系统发布的无记名符号来保护您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Protect your server by validating bearer tokens issued by external systems.</p></details><p><strong>引入版本</strong>　2.11.0</p><p>Token验证使您的 FastMCP 服务器能够验证外部系统发布的无记名符号，而不参与用户认证流量。 您的服务器充当纯资源服务器，专注于符号验证和授权决定，同时将身份管理权限下放到您基础设施中的其他系统。</p><details class="mcp-en"><summary>英文对照</summary><p>Token verification enables your FastMCP server to validate bearer tokens issued by external systems without participating in user authentication flows. Your server acts as a pure resource server, focusing on token validation and authorization decisions while delegating identity management to other systems in your infrastructure.</p></details><p><strong>说明</strong></p><p>Token验证在形式 MCP 认证流之外运行，它期望 OAuth - 风格的发现。 它最适合内部系统，微服务架构，或者当您完全控制了符号生成和发行时。</p><details class="mcp-en"><summary>英文对照</summary><p>Token verification operates somewhat outside the formal MCP authentication flow, which expects OAuth-style discovery. It&#39;s best suited for internal systems, microservices architectures, or when you have full control over token generation and distribution.</p></details><h2 id="理解托肯验证" tabindex="-1">理解托肯验证 <a class="header-anchor" href="#理解托肯验证" aria-label="Permalink to &quot;理解托肯验证&quot;">​</a></h2><p>肯肯核查涉及认证责任分散在多个系统的情况。 您的 MCP 服务器接收包含身份和授权信息的结构化符号，验证其真实性，并根据内容作出访问控制决定。</p><details class="mcp-en"><summary>英文对照</summary><p>Token verification addresses scenarios where authentication responsibility is distributed across multiple systems. Your MCP server receives structured tokens containing identity and authorization information, validates their authenticity, and makes access control decisions based on their contents.</p></details><p>这种模式自然出现在微服务架构中，其中中央认证服务发布信号，使多个下游服务独立验证。 当将 MCP 服务器整合到已经建立以符号为基础的认证机制的现有系统中时，它也发挥良好的作用。</p><details class="mcp-en"><summary>英文对照</summary><p>This pattern emerges naturally in microservices architectures where a central authentication service issues tokens that multiple downstream services validate independently. It also works well when integrating MCP servers into existing systems that already have established token-based authentication mechanisms.</p></details><h3 id="托肯验证模式" tabindex="-1">托肯验证模式 <a class="header-anchor" href="#托肯验证模式" aria-label="Permalink to &quot;托肯验证模式&quot;">​</a></h3><p>Token校验将您的 MCP 服务器作为资源服务器在 OAuth 术语中处理。 关键见解是，象征性的验证和象征性的发行是不同的关注，可以通过不同的系统来处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Token verification treats your MCP server as a resource server in OAuth terminology. The key insight is that token validation and token issuance are separate concerns that can be handled by different systems.</p></details><p>Token Reference:另一个系统(API网关，认证服务，或身份提供者)处理用户认证，并创建包含身份和许可信息的签名令牌。</p><details class="mcp-en"><summary>英文对照</summary><p>Token Issuance: Another system (API gateway, authentication service, or identity provider) handles user authentication and creates signed tokens containing identity and permission information.</p></details><p>Token 校验：您 MCP 服务器接收这些符号，使用密码签名验证其真实性，并从他们的声称中提取授权信息。</p><details class="mcp-en"><summary>英文对照</summary><p>Token Validation: Your MCP server receives these tokens, verifies their authenticity using cryptographic signatures, and extracts authorization information from their claims.</p></details><p>访问控制：根据符号内容，您的服务器决定了哪些资源，工具，并提示客户端可以访问。</p><details class="mcp-en"><summary>英文对照</summary><p>Access Control: Based on token contents, your server determines what resources, tools, and prompts the client can access.</p></details><p>这种分离使得你的 MCP 服务器在利用现有认证基础设施的同时，可以专注于其核心功能。 信使作为随请求而行的可携式身份证明。</p><details class="mcp-en"><summary>英文对照</summary><p>This separation allows your MCP server to focus on its core functionality while leveraging existing authentication infrastructure. The token acts as a portable proof of identity that travels with each request.</p></details><h3 id="托肯安全考虑" tabindex="-1">托肯安全考虑 <a class="header-anchor" href="#托肯安全考虑" aria-label="Permalink to &quot;托肯安全考虑&quot;">​</a></h3><p>基于托肯的认证依赖于加密签名，以确保符号的完整性。 您的 MCP 服务器使用与用于创建令牌的私人密钥相对应的公共密钥验证令牌。 这种不对称的方法意味着你的服务器从不需要访问签名机密。</p><details class="mcp-en"><summary>英文对照</summary><p>Token-based authentication relies on cryptographic signatures to ensure token integrity. Your MCP server validates tokens using public keys corresponding to the private keys used for token creation. This asymmetric approach means your server never needs access to signing secrets.</p></details><p>Token验证必须满足一些安全要求：签名验证确保了符号没有被篡改，过期检查防止使用陈旧的代币，而观众验证确保了用于您的服务器的代币不被其他系统接受。</p><details class="mcp-en"><summary>英文对照</summary><p>Token validation must address several security requirements: signature verification ensures tokens haven&#39;t been tampered with, expiration checking prevents use of stale tokens, and audience validation ensures tokens intended for your server aren&#39;t accepted by other systems.</p></details><p>MCP 环境中的挑战在于客户在提出请求前需要获得有效的符号，但 MCP 协议并没有为符号端点提供内置的发现机制。 客户端必须通过单独的渠道或前期配置获得令牌。</p><details class="mcp-en"><summary>英文对照</summary><p>The challenge in MCP environments is that clients need to obtain valid tokens before making requests, but the MCP protocol doesn&#39;t provide built-in discovery mechanisms for token endpoints. Clients must obtain tokens through separate channels or prior configuration.</p></details><p>在流式-HTTP传输上，每个会话都附加于创建它的证书：为已有 <code>Mcp-Session-Id</code> 提出不同证书的请求被用404的一面拒绝，完全如同会话不存在一样。 因此，没有原始证书，泄露的会话ID是无用的。 场面身份是 <code>(client_id, issuer, subject)</code> 三倍的你的验证器。 没有主题的符号并不表示属于哪个用户，因此其会话与该访问符号有约束：在客户端得到新的符号后，它必须开始一个新的会话。</p><details class="mcp-en"><summary>英文对照</summary><p>On the streamable-HTTP transport, each session is additionally bound to the credential that created it: a request that presents a different credential for an existing <code>Mcp-Session-Id</code> is rejected with a 404, exactly as if the session did not exist. A leaked session id is therefore useless without the original credential. Session identity is the <code>(client_id, issuer, subject)</code> triple your verifier populates. A token without a subject does not say which user it belongs to, so its session is bound to that access token: after the client gets a new token, it has to start a new session.</p></details><h2 id="托肯验证器类" tabindex="-1">托肯验证器类 <a class="header-anchor" href="#托肯验证器类" aria-label="Permalink to &quot;托肯验证器类&quot;">​</a></h2><p>FastMCP 提供 <code>TokenVerifier</code> 类处理符号验证复杂度，同时对符号来源和验证策略保持灵活性。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP provides the <code>TokenVerifier</code> class to handle token validation complexity while remaining flexible about token sources and validation strategies.</p></details><p><code>TokenVerifier</code> 完全专注于符号验证，而不提供 OAuth 发现元数据。 这使得内部系统的理想是客户已经知道如何获得代币，或者信任已知发行商代币的微服务。</p><details class="mcp-en"><summary>英文对照</summary><p><code>TokenVerifier</code> focuses exclusively on token validation without providing OAuth discovery metadata. This makes it ideal for internal systems where clients already know how to obtain tokens, or for microservices that trust tokens from known issuers.</p></details><p><code>TokenVerifier</code> 是一个基类：每个执行定义 <code>verify_token</code> ，它返回一个 <code>AccessToken</code> ，以表示一个有效的符号，而 <code>None</code> 则另作别论。 FastMCP JWT的舰只执行，不透明符号，以及开发用途，如下所述。 每个都向服务器的其余部分呈现相同的接口，因此授权决定不依赖于符号格式。</p><details class="mcp-en"><summary>英文对照</summary><p><code>TokenVerifier</code> is a base class: each implementation defines <code>verify_token</code>, which returns an <code>AccessToken</code> for a valid token and <code>None</code> otherwise. FastMCP ships implementations for JWTs, opaque tokens, and development use, described below. Each one presents the same interface to the rest of the server, so authorization decisions don&#39;t depend on the token format.</p></details><p>可以子类 <code>TokenVerifier</code> ，并自行执行 <code>verify_token</code> ，用于专用的符号格式或验证要求。</p><details class="mcp-en"><summary>英文对照</summary><p>You can subclass <code>TokenVerifier</code> and implement <code>verify_token</code> yourself for specialized token formats or validation requirements.</p></details><h2 id="jwt-托肯验证" tabindex="-1">JWT 托肯验证 <a class="header-anchor" href="#jwt-托肯验证" aria-label="Permalink to &quot;JWT 托肯验证&quot;">​</a></h2><p>JSON Web Tokens(JWTs)代表现代应用中最常见的符号格式。 FastMCP <code>JWTVerifier</code> 使用行业标准密码技术验证JWTs和索赔验证。</p><details class="mcp-en"><summary>英文对照</summary><p>JSON Web Tokens (JWTs) represent the most common token format for modern applications. FastMCP&#39;s <code>JWTVerifier</code> validates JWTs using industry-standard cryptographic techniques and claim validation.</p></details><h3 id="jwks-端点集成" tabindex="-1">JWKS 端点集成 <a class="header-anchor" href="#jwks-端点集成" aria-label="Permalink to &quot;JWKS 端点集成&quot;">​</a></h3><p>JWKS端点集成为生产系统提供了最灵活的方法。 验证器会自动从 JSON 网络密钥设置端点获取公钥，从而可以在不改变服务器配置的情况下自动旋转密钥。</p><details class="mcp-en"><summary>英文对照</summary><p>JWKS endpoint integration provides the most flexible approach for production systems. The verifier automatically fetches public keys from a JSON Web Key Set endpoint, enabling automatic key rotation without server configuration changes.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.jwt import JWTVerifier

# Configure JWT verification against your identity provider
verifier = JWTVerifier(
    jwks_uri=&quot;https://auth.yourcompany.com/.well-known/jwks.json&quot;,
    issuer=&quot;https://auth.yourcompany.com&quot;,
    audience=&quot;mcp-production-api&quot;
)

mcp = FastMCP(name=&quot;Protected API&quot;, auth=verifier)</code></pre><p>此配置创建了一个服务器，用于验证由 <code>auth.yourcompany.com</code> 发布的JWTs. 核查者定期从JWKS端点获取公钥，并对照这些密钥验证收到的令牌。 只有有正确发行方和观众诉求的标志才能被接受。</p><details class="mcp-en"><summary>英文对照</summary><p>This configuration creates a server that validates JWTs issued by <code>auth.yourcompany.com</code>. The verifier periodically fetches public keys from the JWKS endpoint and validates incoming tokens against those keys. Only tokens with the correct issuer and audience claims will be accepted.</p></details><p>核查者缓存一个小时的密钥，并在同时提出的请求中共享一个刷新。 <code>jwks_refresh_interval</code> 将刷新尝试(包括失败尝试)与默认之间的最小时间设定为30秒。 带有新旋转的密钥ID的符号可能需要等待间隔通过。 使用已知的、新鲜的密钥的托肯在间隔期间继续验证。 设定 <code>jwks_refresh_interval=0</code> 允许对每次缓存失选进行刷新。</p><details class="mcp-en"><summary>英文对照</summary><p>The verifier caches keys for one hour and shares a refresh among concurrent requests. <code>jwks_refresh_interval</code> sets the minimum time between refresh attempts, including failed attempts, and defaults to 30 seconds. A token with a newly rotated key ID may need to wait until that interval passes. Tokens using a known, fresh key continue to validate during the interval. Set <code>jwks_refresh_interval=0</code> to allow a refresh on every cache miss.</p></details><p><code>issuer</code> 参数确保符从您信任的认证系统产生，而 <code>audience</code> 验证则阻止用于其他服务的符从您的 MCP 服务器接受。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>issuer</code> parameter ensures tokens come from your trusted authentication system, while <code>audience</code> validation prevents tokens intended for other services from being accepted by your MCP server.</p></details><p><code>JWTVerifier</code> 接受RSA( <code>RS*</code> 和 <code>PS*</code> ),ECDSA( <code>ES*</code> )，以及JWKS端点的爱德华兹曲线( <code>Ed25519</code> 和 <code>Ed448</code> )签名。 设定 <code>algorithm</code> 当您的发行方不使用默认 <code>RS256</code> 时：</p><details class="mcp-en"><summary>英文对照</summary><p><code>JWTVerifier</code> accepts RSA (<code>RS*</code> and <code>PS*</code>), ECDSA (<code>ES*</code>), and Edwards-curve (<code>Ed25519</code> and <code>Ed448</code>) signatures from JWKS endpoints. Set <code>algorithm</code> when your issuer does not use the default <code>RS256</code>:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.jwt import JWTVerifier

verifier = JWTVerifier(
    jwks_uri=&quot;https://auth.yourcompany.com/.well-known/jwks.json&quot;,
    issuer=&quot;https://auth.yourcompany.com&quot;,
    audience=&quot;mcp-production-api&quot;,
    algorithm=&quot;Ed25519&quot;,
)</code></pre><p>遗留 <code>EdDSA</code> 标识符也因与身份提供者的兼容性而被接受，后者尚未采用 RFC 9864 中完全指定的标识符。</p><details class="mcp-en"><summary>英文对照</summary><p>The legacy <code>EdDSA</code> identifier is also accepted for compatibility with identity providers that have not yet adopted the fully specified identifiers from RFC 9864.</p></details><h3 id="对称密钥核查-hmac" tabindex="-1">对称密钥核查(HMAC) <a class="header-anchor" href="#对称密钥核查-hmac" aria-label="Permalink to &quot;对称密钥核查(HMAC)&quot;">​</a></h3><p>对称密钥验证使用共享密钥进行签名和验证，使得内部微服务和可信赖的环境都理想，同一密钥可以安全地分发给令牌发行者和验证者。</p><details class="mcp-en"><summary>英文对照</summary><p>Symmetric key verification uses a shared secret for both signing and validation, making it ideal for internal microservices and trusted environments where the same secret can be securely distributed to both token issuers and validators.</p></details><p>这种方法在微服务架构中常用，服务共享密钥，或者当您的认证服务和 MCP 服务器都由同一个组织管理时。 HMAC算法(HS256,HS384,HS512)在共享秘密得到妥善管理时提供强大的安全性。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach is commonly used in microservices architectures where services share a secret key, or when your authentication service and MCP server are both managed by the same organization. The HMAC algorithms (HS256, HS384, HS512) provide strong security when the shared secret is properly managed.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.jwt import JWTVerifier

# Use a shared secret for symmetric key verification
verifier = JWTVerifier(
    public_key=&quot;your-shared-secret-key-minimum-32-chars&quot;,  # Despite the name, this accepts symmetric secrets
    issuer=&quot;internal-auth-service&quot;,
    audience=&quot;mcp-internal-api&quot;,
    algorithm=&quot;HS256&quot;  # or HS384, HS512 for stronger security
)

mcp = FastMCP(name=&quot;Internal API&quot;, auth=verifier)</code></pre><p>核查者将使用指定的HMAC算法验证同一种秘密签署的令牌。 这种办法为内部系统提供了若干优点：</p><details class="mcp-en"><summary>英文对照</summary><p>The verifier will validate tokens signed with the same secret using the specified HMAC algorithm. This approach offers several advantages for internal systems:</p></details><p>- 简洁：没有密钥对管理或证书分发</p><details class="mcp-en"><summary>英文对照</summary><p>- Simplicity: No key pair management or certificate distribution</p></details><p>- 性能：HMAC操作一般比RSA快</p><details class="mcp-en"><summary>英文对照</summary><p>- Performance: HMAC operations are typically faster than RSA</p></details><p>- 兼容性：与现有的微服务认证模式有良好的效果</p><details class="mcp-en"><summary>英文对照</summary><p>- Compatibility: Works well with existing microservice authentication patterns</p></details><p><strong>说明</strong></p><p>该参数因向后兼容性而命名为 <code>public_key</code> ，但在使用HMAC算法(HS256/384/512)时，它接受对称性的秘密字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>The parameter is named <code>public_key</code> for backwards compatibility, but when using HMAC algorithms (HS256/384/512), it accepts the symmetric secret string.</p></details><p><strong>警告</strong></p><p>对称键的安全考虑：</p><details class="mcp-en"><summary>英文对照</summary><p>Security Considerations for Symmetric Keys:</p></details><p>- 使用一个强势的随机生成的秘密(建议至少32个字符)</p><details class="mcp-en"><summary>英文对照</summary><p>- Use a strong, randomly generated secret (minimum 32 characters recommended)</p></details><p>- 绝不在日志、错误消息或版本控制中披露秘密</p><details class="mcp-en"><summary>英文对照</summary><p>- Never expose the secret in logs, error messages, or version control</p></details><p>- 实施安全的关键分配和轮换机制</p><details class="mcp-en"><summary>英文对照</summary><p>- Implement secure key distribution and rotation mechanisms</p></details><p>- 考虑对外部的API使用不对称密钥(RSA/ECDSA)</p><details class="mcp-en"><summary>英文对照</summary><p>- Consider using asymmetric keys (RSA/ECDSA) for external-facing APIs</p></details><h3 id="静态公钥验证" tabindex="-1">静态公钥验证 <a class="header-anchor" href="#静态公钥验证" aria-label="Permalink to &quot;静态公钥验证&quot;">​</a></h3><p>静态公钥验证工作，当您有固定的RSA,ECDSA，或EdDSA签名密钥，不需要自动密钥旋转。 这种方法主要用于开发环境或没有JWKS端点的可控部署。</p><details class="mcp-en"><summary>英文对照</summary><p>Static public key verification works when you have a fixed RSA, ECDSA, or EdDSA signing key and don&#39;t need automatic key rotation. This approach is primarily useful for development environments or controlled deployments where JWKS endpoints aren&#39;t available.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.jwt import JWTVerifier

# Use a static public key for token verification
public_key_pem = &quot;&quot;&quot;-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...
-----END PUBLIC KEY-----&quot;&quot;&quot;

verifier = JWTVerifier(
    public_key=public_key_pem,
    issuer=&quot;https://auth.yourcompany.com&quot;,
    audience=&quot;mcp-production-api&quot;
)

mcp = FastMCP(name=&quot;Protected API&quot;, auth=verifier)</code></pre><p>此配置使用特定的RSA,ECDSA，或EdDSA公钥验证器号。 密钥必须对应您发牌人使用的私钥。 虽然比JWKS端点的灵活性要小，但这种方法在开发环境中或在使用固定键进行测试时可以有用。</p><details class="mcp-en"><summary>英文对照</summary><p>This configuration validates tokens using a specific RSA, ECDSA, or EdDSA public key. The key must correspond to the private key used by your token issuer. While less flexible than JWKS endpoints, this approach can be useful in development environments or when testing with fixed keys.</p></details><h2 id="不透明托肯验证" tabindex="-1">不透明托肯验证 <a class="header-anchor" href="#不透明托肯验证" aria-label="Permalink to &quot;不透明托肯验证&quot;">​</a></h2><p>许多授权服务器发行不透明的代号，而不是自成一体的JWTs. 不透明符是随机字符串，本身不携带信息——授权服务器维持其状态，验证需要查询服务器。 FastMCP 支持不透明符号验证通过 OAuth 2.0 Token Intrecovery ( RFC 7662 ).</p><details class="mcp-en"><summary>英文对照</summary><p>Many authorization servers issue opaque tokens rather than self-contained JWTs. Opaque tokens are random strings that carry no information themselves - the authorization server maintains their state and validation requires querying the server. FastMCP supports opaque token validation through OAuth 2.0 Token Introspection (RFC 7662).</p></details><h3 id="理解不透明托肯斯" tabindex="-1">理解不透明托肯斯 <a class="header-anchor" href="#理解不透明托肯斯" aria-label="Permalink to &quot;理解不透明托肯斯&quot;">​</a></h3><p>透明符号在核查模式上与JWT完全不同。 JWTs携带可在当地验证的签名债权时，不透明的符号需要网络调用发证授权服务器进行验证。 授权服务器维持了令牌状态，并可以立即撤销令牌，为敏感操作提供更强大的安全保障。</p><details class="mcp-en"><summary>英文对照</summary><p>Opaque tokens differ fundamentally from JWTs in their verification model. Where JWTs carry signed claims that can be validated locally, opaque tokens require network calls to the issuing authorization server for validation. The authorization server maintains token state and can revoke tokens immediately, providing stronger security guarantees for sensitive operations.</p></details><p>这种办法以业绩(每次验证的网络延迟性)为交换安全和灵活性。 授权服务器可以立即撤销不透明的令牌，执行复杂的授权逻辑，并保持令牌使用的详细审计日志。 许多企业 OAuth 供应商为这些担保优势而默认不透明代币。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach trades performance (network latency on each validation) for security and flexibility. Authorization servers can revoke opaque tokens instantly, implement complex authorization logic, and maintain detailed audit logs of token usage. Many enterprise OAuth providers default to opaque tokens for these security advantages.</p></details><h3 id="切换内控协议" tabindex="-1">切换内控协议 <a class="header-anchor" href="#切换内控协议" aria-label="Permalink to &quot;切换内控协议&quot;">​</a></h3><p>RFC 7662 资源服务器如何验证不透明符号实现标准化。 协议定义了一个内向端点，资源服务器使用客户端证书认证并接收符元数据，包括活动状态，范围，到期，以及主题身份。</p><details class="mcp-en"><summary>英文对照</summary><p>RFC 7662 standardizes how resource servers validate opaque tokens. The protocol defines an introspection endpoint where resource servers authenticate using client credentials and receive token metadata including active status, scopes, expiration, and subject identity.</p></details><p>FastMCP 通过 <code>IntrospectionTokenVerifier</code> 类执行此协议，处理认证，请求格式化，以及响应解析按照规范进行解析。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP implements this protocol through the <code>IntrospectionTokenVerifier</code> class, handling authentication, request formatting, and response parsing according to the specification.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.introspection import IntrospectionTokenVerifier

# Configure introspection with your OAuth provider
verifier = IntrospectionTokenVerifier(
    introspection_url=&quot;https://auth.yourcompany.com/oauth/introspect&quot;,
    client_id=&quot;mcp-resource-server&quot;,
    client_secret=&quot;your-client-secret&quot;,
    required_scopes=[&quot;api:read&quot;, &quot;api:write&quot;]
)

mcp = FastMCP(name=&quot;Protected API&quot;, auth=verifier)</code></pre><p>核查人使用客户证书认证到内检终点，并在无记名符号到达时询问。 FastMCP 检查该符是否活动，在允许访问之前，有足够的范围。</p><details class="mcp-en"><summary>英文对照</summary><p>The verifier authenticates to the introspection endpoint using client credentials and queries it whenever a bearer token arrives. FastMCP checks whether the token is active and has sufficient scopes before allowing access.</p></details><p>内检结果并非默认缓存，因此在授权服务器上吊销的某个符号在它的下一个请求中被拒绝。 设定 <code>cache_ttl_seconds</code> 以缓存结果为多秒，当每请求网络调用成本超过即时撤销值时; <code>max_cache_size</code> 将缓存和默认值限制为10,000个令牌。</p><details class="mcp-en"><summary>英文对照</summary><p>Introspection results are not cached by default, so a token revoked at the authorization server is rejected on its next request. Set <code>cache_ttl_seconds</code> to cache results for that many seconds when the per-request network call costs more than immediate revocation is worth; <code>max_cache_size</code> bounds the cache and defaults to 10,000 tokens.</p></details><p>如果您的授权服务器返回一个 <code>aud</code> 字段，设置 <code>audience</code> 来选择您的 API 的令牌。 你可以提供一个观众或允许观众的名单。 响应必须包含匹配字符串或至少包含一个匹配的不空字符串的数组;在配置 <code>audience</code> 时，缺失或变形 <code>aud</code> 被拒绝。</p><details class="mcp-en"><summary>英文对照</summary><p>If your authorization server returns an <code>aud</code> field, set <code>audience</code> to select tokens for your API. You can provide one audience or a list of allowed audiences. The response must contain a matching string or an array of nonempty strings with at least one match; a missing or malformed <code>aud</code> is rejected when <code>audience</code> is configured.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.introspection import IntrospectionTokenVerifier

verifier = IntrospectionTokenVerifier(
    introspection_url=&quot;https://auth.yourcompany.com/oauth/introspect&quot;,
    client_id=&quot;mcp-resource-server&quot;,
    client_secret=&quot;your-client-secret&quot;,
    audience=&quot;mcp-production-api&quot;,
)</code></pre><p>默认 <code>audience=None</code> ，将观众选择留给你的授权服务器的内测政策。 内向 <code>client_id</code> 认证请求给该服务器;它没有设置预期的符号受众。</p><details class="mcp-en"><summary>英文对照</summary><p>The default, <code>audience=None</code>, leaves audience selection to your authorization server&#39;s introspection policy. The introspection <code>client_id</code> authenticates the request to that server; it does not set the expected token audience.</p></details><p>支持两种标准客户端认证方法，两者均在 RFC 6749 中定义：</p><details class="mcp-en"><summary>英文对照</summary><p>Two standard client authentication methods are supported, both defined in RFC 6749:</p></details><p>- <code>client_secret_basic</code> (默认):通过 HTTP Basic Auth 头发送证书</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>client_secret_basic</code> (default): Sends credentials via HTTP Basic Auth header</p></details><p>- <code>client_secret_post</code> :在POST请求体发送证书</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>client_secret_post</code>: Sends credentials in the POST request body</p></details><p>大多数 OAuth 提供者支持这两种方法，虽然有些可能具体要求一种方法。 配置认证方法与 <code>client_auth_method</code> 参数：</p><details class="mcp-en"><summary>英文对照</summary><p>Most OAuth providers support both methods, though some may require one specifically. Configure the authentication method with the <code>client_auth_method</code> parameter:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.introspection import IntrospectionTokenVerifier

# Use POST body authentication instead of Basic Auth
verifier = IntrospectionTokenVerifier(
    introspection_url=&quot;https://auth.yourcompany.com/oauth/introspect&quot;,
    client_id=&quot;mcp-resource-server&quot;,
    client_secret=&quot;your-client-secret&quot;,
    client_auth_method=&quot;client_secret_post&quot;,
    required_scopes=[&quot;api:read&quot;, &quot;api:write&quot;]
)</code></pre><h2 id="开发和测试" tabindex="-1">开发和测试 <a class="header-anchor" href="#开发和测试" aria-label="Permalink to &quot;开发和测试&quot;">​</a></h2><p>发展环境往往需要简单的象征性管理，而不需要JWT的完整基础设施的复杂性。 FastMCP 提供了专门为这些情景设计的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Development environments often need simpler token management without the complexity of full JWT infrastructure. FastMCP provides tools specifically designed for these scenarios.</p></details><h3 id="静态调试验证" tabindex="-1">静态调试验证 <a class="header-anchor" href="#静态调试验证" aria-label="Permalink to &quot;静态调试验证&quot;">​</a></h3><p>静态符号验证通过接受预先定义的符号和相关的债权，可以快速发展。 这种做法消除了开发和测试过程中对象征性发电基础设施的需求。</p><details class="mcp-en"><summary>英文对照</summary><p>Static token verification enables rapid development by accepting predefined tokens with associated claims. This approach eliminates the need for token generation infrastructure during development and testing.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.jwt import StaticTokenVerifier

# Define development tokens and their associated claims
verifier = StaticTokenVerifier(
    tokens={
        &quot;dev-alice-token&quot;: {
            &quot;client_id&quot;: &quot;alice@company.com&quot;,
            &quot;scopes&quot;: [&quot;read:data&quot;, &quot;write:data&quot;, &quot;admin:users&quot;]
        },
        &quot;dev-guest-token&quot;: {
            &quot;client_id&quot;: &quot;guest-user&quot;,
            &quot;scopes&quot;: [&quot;read:data&quot;]
        }
    },
    required_scopes=[&quot;read:data&quot;]
)

mcp = FastMCP(name=&quot;Development Server&quot;, auth=verifier)</code></pre><p>客户端现在可以使用 <code>Authorization: Bearer dev-alice-token</code> 头进行认证。 服务器将识别该符号并加载相关请求，以作出授权决定。 这种方法使得能够立即发展，而无需外部依赖。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients can now authenticate using <code>Authorization: Bearer dev-alice-token</code> headers. The server will recognize the token and load the associated claims for authorization decisions. This approach enables immediate development without external dependencies.</p></details><p><strong>警告</strong></p><p>静态的代币核查将代币作为纯文本储存，绝不应在生产环境中使用。 其设计完全用于开发和测试情景。</p><details class="mcp-en"><summary>英文对照</summary><p>Static token verification stores tokens as plain text and should never be used in production environments. It&#39;s designed exclusively for development and testing scenarios.</p></details><h3 id="调试-自定义托肯验证" tabindex="-1">调试/自定义托肯验证 <a class="header-anchor" href="#调试-自定义托肯验证" aria-label="Permalink to &quot;调试/自定义托肯验证&quot;">​</a></h3><p><strong>引入版本</strong>　2.13.1</p><p><code>DebugTokenVerifier</code> 为测试和不适用标准符号验证的特殊情况提供了最大灵活性。 它将验证委托给用户提供的调用器，使其可用于原型化、测试情景或处理不透明的符号，而无需反省终点。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>DebugTokenVerifier</code> provides maximum flexibility for testing and special cases where standard token verification isn&#39;t applicable. It delegates validation to a user-provided callable, making it useful for prototyping, testing scenarios, or handling opaque tokens without introspection endpoints.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.debug import DebugTokenVerifier

# Accept all tokens (useful for rapid development)
verifier = DebugTokenVerifier()

mcp = FastMCP(name=&quot;Development Server&quot;, auth=verifier)</code></pre><p>默认情况下， <code>DebugTokenVerifier</code> 接受任何非空的令牌为有效。 这消除了早期开发过程中的认证障碍，允许您在添加安全性之前先关注核心功能。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, <code>DebugTokenVerifier</code> accepts any non-empty token as valid. This eliminates authentication barriers during early development, allowing you to focus on core functionality before adding security.</p></details><p>对于更受控的测试，请提供自定义验证逻辑：</p><details class="mcp-en"><summary>英文对照</summary><p>For more controlled testing, provide custom validation logic:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.debug import DebugTokenVerifier

# Synchronous validation - check token prefix
verifier = DebugTokenVerifier(
    validate=lambda token: token.startswith(&quot;dev-&quot;),
    client_id=&quot;development-client&quot;,
    scopes=[&quot;read&quot;, &quot;write&quot;]
)

mcp = FastMCP(name=&quot;Development Server&quot;, auth=verifier)</code></pre><p>验证可调用也可以是async，允许数据库查询或外部服务调用：</p><details class="mcp-en"><summary>英文对照</summary><p>The validation callable can also be async, enabling database lookups or external service calls:</p></details><p><code>python</code></p><pre><code>from redis.asyncio import Redis

from fastmcp import FastMCP
from fastmcp.server.auth.providers.debug import DebugTokenVerifier

redis = Redis()


# Asynchronous validation - check against Redis
async def validate_token(token: str) -&gt; bool:
    return await redis.exists(f&quot;valid_tokens:{token}&quot;) &gt; 0


verifier = DebugTokenVerifier(
    validate=validate_token,
    client_id=&quot;api-client&quot;,
    scopes=[&quot;api:access&quot;]
)

mcp = FastMCP(name=&quot;Custom API&quot;, auth=verifier)</code></pre><p>使用大小写：</p><details class="mcp-en"><summary>英文对照</summary><p>Use Cases:</p></details><p>- 测试：在整合测试期间接受任何指示，而不设置指示基础设施</p><details class="mcp-en"><summary>英文对照</summary><p>- Testing: Accept any token during integration tests without setting up token infrastructure</p></details><p>- 原型：快速验证概念，不认证复杂</p><details class="mcp-en"><summary>英文对照</summary><p>- Prototyping: Quickly validate concepts without authentication complexity</p></details><p>-不透明标志而不反省：当您从境内流离失所者那里得到标志而不提供反省终点，您愿意接受标志而不经过验证(验证在上游服务中发生)</p><details class="mcp-en"><summary>英文对照</summary><p>- Opaque tokens without introspection: When you have tokens from an IDP that provides no introspection endpoint, and you&#39;re willing to accept tokens without validation (validation happens later at the upstream service)</p></details><p>-自定义符号格式：对非标准符号格式或遗留系统进行验证</p><details class="mcp-en"><summary>英文对照</summary><p>- Custom token formats: Implement validation for non-standard token formats or legacy systems</p></details><p><strong>警告</strong></p><p><code>DebugTokenVerifier</code> 绕过标准安全检查。 仅在控制环境(开发，测试)或完全理解安全影响时使用。 生产时使用适当的JWT或基于反省核查。</p><details class="mcp-en"><summary>英文对照</summary><p><code>DebugTokenVerifier</code> bypasses standard security checks. Only use in controlled environments (development, testing) or when you fully understand the security implications. For production, use proper JWT or introspection-based verification.</p></details><h3 id="测试托肯生成" tabindex="-1">测试托肯生成 <a class="header-anchor" href="#测试托肯生成" aria-label="Permalink to &quot;测试托肯生成&quot;">​</a></h3><p>测试符生成帮助您在不需要设置完整的身份基础设施的情况下测试JWT验证。 FastMCP 包括生成测试密钥对和签名的令牌的通用功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Test token generation helps when you need to test JWT verification without setting up complete identity infrastructure. FastMCP includes utilities for generating test key pairs and signed tokens.</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.jwt import JWTVerifier, RSAKeyPair

# Generate a key pair for testing
key_pair = RSAKeyPair.generate()

# Configure your server with the public key
verifier = JWTVerifier(
    public_key=key_pair.public_key,
    issuer=&quot;https://test.yourcompany.com&quot;,
    audience=&quot;test-mcp-server&quot;
)

# Generate a test token using the private key
test_token = key_pair.create_token(
    subject=&quot;test-user-123&quot;,
    issuer=&quot;https://test.yourcompany.com&quot;, 
    audience=&quot;test-mcp-server&quot;,
    scopes=[&quot;read&quot;, &quot;write&quot;, &quot;admin&quot;]
)

print(f&quot;Test token: {test_token}&quot;)</code></pre><p>这种模式使得能够不依赖外部的令牌发行者而全面测试JWT验证逻辑。 生成的代号在密码学上是有效的，并将通过所有标准的JWT验证检查。</p><details class="mcp-en"><summary>英文对照</summary><p>This pattern enables comprehensive testing of JWT validation logic without depending on external token issuers. The generated tokens are cryptographically valid and will pass all standard JWT validation checks.</p></details><h2 id="http-客户端自定义" tabindex="-1">HTTP 客户端自定义 <a class="header-anchor" href="#http-客户端自定义" aria-label="Permalink to &quot;HTTP 客户端自定义&quot;">​</a></h2><p><strong>引入版本</strong>　2.18.0</p><p>所有使HTTP调用符号验证器接受一个可选 <code>http_client</code> 参数。 这样您就可以提供自己的 <code>httpx2.AsyncClient</code> 连接集、自定义的 TLS 配置或代理设置。</p><details class="mcp-en"><summary>英文对照</summary><p>All token verifiers that make HTTP calls accept an optional <code>http_client</code> parameter. This lets you provide your own <code>httpx2.AsyncClient</code> for connection pooling, custom TLS configuration, or proxy settings.</p></details><h3 id="连接集合" tabindex="-1">连接集合 <a class="header-anchor" href="#连接集合" aria-label="Permalink to &quot;连接集合&quot;">​</a></h3><p>默认情况下，每个令牌验证调用都会创建新的HTTP客户端。 在高负载下，这意味着重复的TCP连接和TLS握手。 提供共享客户端，可以实现连接集成到各种调用中：</p><details class="mcp-en"><summary>英文对照</summary><p>By default, each token verification call creates a fresh HTTP client. Under high load, this means repeated TCP connections and TLS handshakes. Providing a shared client enables connection pooling across calls:</p></details><p><code>python</code></p><pre><code>import httpx2
from fastmcp import FastMCP
from fastmcp.server.auth.providers.introspection import IntrospectionTokenVerifier

# Create a shared client with connection pooling
http_client = httpx2.AsyncClient(
    timeout=10,
    limits=httpx2.Limits(max_connections=20, max_keepalive_connections=10),
)

verifier = IntrospectionTokenVerifier(
    introspection_url=&quot;https://auth.yourcompany.com/oauth/introspect&quot;,
    client_id=&quot;mcp-resource-server&quot;,
    client_secret=&quot;your-client-secret&quot;,
    http_client=http_client,
)

mcp = FastMCP(name=&quot;Protected API&quot;, auth=verifier)</code></pre><p>同样的模式在使用JWKS端点时对 <code>JWTVerifier</code> 有效：</p><details class="mcp-en"><summary>英文对照</summary><p>The same pattern works for <code>JWTVerifier</code> when using JWKS endpoints:</p></details><p><code>python</code></p><pre><code>import httpx2
from fastmcp.server.auth.providers.jwt import JWTVerifier

http_client = httpx2.AsyncClient(timeout=10)

verifier = JWTVerifier(
    jwks_uri=&quot;https://auth.yourcompany.com/.well-known/jwks.json&quot;,
    issuer=&quot;https://auth.yourcompany.com&quot;,
    http_client=http_client,
)</code></pre><p><strong>警告</strong></p><p><code>JWTVerifier</code> 不支持 <code>http_client</code> ，当 <code>ssrf_safe=True</code> . SSRF安全模式需要硬化的传输，验证DNS分辨率和连接目标，而用户提供的客户端无法保证。 试图使用两者都会提高一个 <code>ValueError</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>JWTVerifier</code> does not support <code>http_client</code> when <code>ssrf_safe=True</code>. SSRF-safe mode requires a hardened transport that validates DNS resolution and connection targets, which cannot be guaranteed with a user-provided client. Attempting to use both will raise a <code>ValueError</code>.</p></details><p><strong>说明</strong></p><p>当您提供 <code>http_client</code> ，您负责它的生命周期。 验者不闭。 使用服务器的 <code>lifespan</code> 来管理客户端清理：</p><details class="mcp-en"><summary>英文对照</summary><p>When you provide an <code>http_client</code>, you are responsible for its lifecycle. The verifier will not close it. Use the server&#39;s <code>lifespan</code> to manage client cleanup:</p></details><p><code>python</code></p><pre><code>from contextlib import asynccontextmanager

import httpx2
from fastmcp import FastMCP
from fastmcp.server.auth.providers.introspection import IntrospectionTokenVerifier

http_client = httpx2.AsyncClient(timeout=10)

verifier = IntrospectionTokenVerifier(
    introspection_url=&quot;https://auth.example.com/introspect&quot;,
    client_id=&quot;my-service&quot;,
    client_secret=&quot;secret&quot;,
    http_client=http_client,
)

@asynccontextmanager
async def lifespan(app):
    yield
    await http_client.aclose()

mcp = FastMCP(name=&quot;My API&quot;, auth=verifier, lifespan=lifespan)</code></pre><p>便利提供商( <code>GitHubProvider</code> , <code>GoogleProvider</code> , <code>DiscordProvider</code> , <code>WorkOSProvider</code> , <code>AzureProvider</code> , <code>ClerkProvider</code> , <code>HuggingFaceProvider</code> )也接受 <code>http_client</code> ，并传递给其内部的标志验证人。</p><details class="mcp-en"><summary>英文对照</summary><p>The convenience providers (<code>GitHubProvider</code>, <code>GoogleProvider</code>, <code>DiscordProvider</code>, <code>WorkOSProvider</code>, <code>AzureProvider</code>, <code>ClerkProvider</code>, <code>HuggingFaceProvider</code>) also accept <code>http_client</code> and pass it through to their internal token verifier.</p></details><h2 id="生产配置" tabindex="-1">生产配置 <a class="header-anchor" href="#生产配置" aria-label="Permalink to &quot;生产配置&quot;">​</a></h2><p>对于生产部署，从环境变量中装入敏感配置：</p><details class="mcp-en"><summary>英文对照</summary><p>For production deployments, load sensitive configuration from environment variables:</p></details><p><code>python</code></p><pre><code>import os
from fastmcp import FastMCP
from fastmcp.server.auth.providers.jwt import JWTVerifier

# Load configuration from environment variables
# Parse comma-separated scopes if provided
scopes_env = os.environ.get(&quot;JWT_REQUIRED_SCOPES&quot;)
required_scopes = scopes_env.split(&quot;,&quot;) if scopes_env else None

verifier = JWTVerifier(
    jwks_uri=os.environ.get(&quot;JWT_JWKS_URI&quot;),
    issuer=os.environ.get(&quot;JWT_ISSUER&quot;),
    audience=os.environ.get(&quot;JWT_AUDIENCE&quot;),
    required_scopes=required_scopes,
)

mcp = FastMCP(name=&quot;Production API&quot;, auth=verifier)</code></pre><p>这保持了配置在您代码库外的功能，同时保持了明确的设置。</p><details class="mcp-en"><summary>英文对照</summary><p>This keeps configuration out of your codebase while maintaining explicit setup.</p></details><p>这种方法使同一编码库能够贯穿具有不同认证要求的开发、中转和生产环境。 开发可能使用静态符号，而生产则使用JWT验证，所有都通过环境配置来控制。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach enables the same codebase to run across development, staging, and production environments with different authentication requirements. Development might use static tokens while production uses JWT verification, all controlled through environment configuration.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,219)])])}const h=t(i,[["render",r]]);export{l as __pageData,h as default};
