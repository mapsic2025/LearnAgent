---
title: "身份认证"
editLink: false
prev: false
next: false
outline: 2
---

# 身份认证

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/authentication.mdx) · [中文站对照](https://fastmcp.cn/servers/auth/authentication)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>以灵活的认证模式保护您的服务器 FastMCP ，从简单的API密钥到与外部身份提供者的完全 OAuth 2.1 集成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with flexible authentication patterns, from simple API keys to full OAuth 2.1 integration with external identity providers.</p></details>

**引入版本**　2.11.0

<p v-pre>MCP 认证提出了不同于传统网络应用的独特挑战。 MCP 客户端需要自动发现认证要求，在不使用用户干预的情况下谈判 OAuth 流量，并跨不同身份提供者无缝工作。 FastMCP 应对这些挑战的方式是提供与 MCP 协议结合的认证模式，同时保持简单实施和部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication in MCP presents unique challenges that differ from traditional web applications. MCP clients need to discover authentication requirements automatically, negotiate OAuth flows without user intervention, and work seamlessly across different identity providers. FastMCP addresses these challenges by providing authentication patterns that integrate with the MCP protocol while remaining simple to implement and deploy.</p></details>

**提示**

<p v-pre>认证仅适用于 FastMCP 的基于HTTP的传输( <code>http</code> 和 <code>sse</code> ). STDIO传输从本地执行环境继承安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication applies only to FastMCP's HTTP-based transports (<code>http</code> and <code>sse</code>). The STDIO transport inherits security from its local execution environment.</p></details>

<p v-pre>FastMCP 服务器默认为 <code>auth=None</code> . 对于HTTP传输，这意味着 MCP 端点接受请求而不进行无记名托肯认证，未经授权检查的组件可以被任何人访问。 配置一个 <code>AuthProvider</code> 保护的终点。 如果您在网关中执行认证，则您负责保护，并负责防止直接访问服务器; FastMCP 不核查网关的执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP servers default to <code>auth=None</code>. For HTTP transports, this means the MCP endpoint accepts requests without bearer-token authentication, and components without authorization checks are accessible to anyone who can reach it. Configure an <code>AuthProvider</code> for a protected endpoint. If you enforce authentication in a gateway instead, you are responsible for that protection and for preventing direct access to the server; FastMCP does not verify the gateway's enforcement.</p></details>

**警告**

<p v-pre>认证在 MCP 中迅速演变。 规范和最佳做法正在迅速变化。 FastMCP 旨在提供稳定，安全的图案，以适应这些变化，同时保持代码简单，可维护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication is rapidly evolving in MCP. The specification and best practices are changing quickly. FastMCP aims to provide stable, secure patterns that adapt to these changes while keeping your code simple and maintainable.</p></details>

## MCP 认证挑战

<p v-pre>传统的网络认证假设一个拥有浏览器的人类用户，可以与登录表和同意屏幕交互。 MCP 客户端往往是自动化系统，需要在没有人类干预的情况下进行认证。 这就产生了若干独特的要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Traditional web authentication assumes a human user with a browser who can interact with login forms and consent screens. MCP clients are often automated systems that need to authenticate without human intervention. This creates several unique requirements:</p></details>

<p v-pre>自动发现： MCP 客户端必须通过检查服务器元数据来发现认证要求，而不是遇到登录重定向。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatic Discovery: MCP clients must discover authentication requirements by examining server metadata rather than encountering login redirects.</p></details>

<p v-pre>程序化 OAuth : OAuth 流量必须工作，而无需人类互动，依赖预配置的证书或动态客户端注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Programmatic OAuth: OAuth flows must work without human interaction, relying on pre-configured credentials or Dynamic Client Registration.</p></details>

<p v-pre>Token Management:客户端需要自动获得，刷新，并管理多个服务器的符号 MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token Management: Clients need to obtain, refresh, and manage tokens automatically across multiple MCP servers.</p></details>

<p v-pre>协议整合：认证必须与 MCP 的传输机制和错误处理整合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol Integration: Authentication must integrate cleanly with MCP's transport mechanisms and error handling.</p></details>

<p v-pre>这些挑战意味着并非所有认证方法都与 MCP 有效。 工作模式可分为三类，取决于您服务器承担的认证责任水平。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These challenges mean that not all authentication approaches work well with MCP. The patterns that do work fall into three categories based on the level of authentication responsibility your server assumes.</p></details>

## 认证责任

<p v-pre>认证责任存在于一个谱面上。 您的 MCP 服务器可以验证在其他地方创建的符，与外部身份提供者协调，或者在内部处理完整的认证生命周期。 每种办法都涉及简单、安全和控制之间的不同权衡。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication responsibility exists on a spectrum. Your MCP server can validate tokens created elsewhere, coordinate with external identity providers, or handle the complete authentication lifecycle internally. Each approach involves different trade-offs between simplicity, security, and control.</p></details>

### 调试验证

<p v-pre>您的服务器验证了符号，但将它们委托给外部系统。 这种方法将您的 MCP 服务器视为一个纯资源服务器，它信任已知发行商签名的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server validates tokens but delegates their creation to external systems. This approach treats your MCP server as a pure resource server that trusts tokens signed by known issuers.</p></details>

<p v-pre>当您已经拥有了可以像JWTs那样发布结构化符号的认证基础设施时，Token验证工作效果良好。 您现有的API网关，微服务平台，或企业SSO系统成为用户身份的真谛来源，而您的 MCP 服务器则专注于其核心功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token validation works well when you already have authentication infrastructure that can issue structured tokens like JWTs. Your existing API gateway, microservices platform, or enterprise SSO system becomes the source of truth for user identity, while your MCP server focuses on its core functionality.</p></details>

<p v-pre>关键洞察力是，符号验证将认证(证明你是谁)与授权(确定你所能做的)分开。 MCP 服务器收到身份证明以签名的符号形式并根据该符号内的要求做出访问决定</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key insight is that token validation separates authentication (proving who you are) from authorization (determining what you can do). Your MCP server receives proof of identity in the form of a signed token and makes access decisions based on the claims within that token.</p></details>

<p v-pre>这种模式在微服务架构中表现优异，其中多个服务需要验证相同的符号，或者当将 MCP 服务器整合到已经处理用户认证的现有系统时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern excels in microservices architectures where multiple services need to validate the same tokens, or when integrating MCP servers into existing systems that already handle user authentication.</p></details>

### 外部身份提供商

<p v-pre>您的服务器与已建立的身份提供者协调，为 MCP 客户端创建无缝认证体验。 这种方法在保持对授权决定的控制的同时，利用 OAuth 2.0 和 OpenID Connect 协议来授权用户认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server coordinates with established identity providers to create seamless authentication experiences for MCP clients. This approach leverages OAuth 2.0 and OpenID Connect protocols to delegate user authentication while maintaining control over authorization decisions.</p></details>

<p v-pre>外部身份提供者处理认证的复杂方面：用户证书验证，多要素验证，账户恢复，以及安全监测。 您的 MCP 服务器接收这些可信任提供者的令牌，并使用提供者的公钥验证它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>External identity providers handle the complex aspects of authentication: user credential verification, multi-factor authentication, account recovery, and security monitoring. Your MCP server receives tokens from these trusted providers and validates them using the provider's public keys.</p></details>

<p v-pre>MCP 协议对动态客户端注册的支持使得这种模式特别强大。 MCP 客户端可以自动发现您的认证要求，并在不进行人工配置的情况下，自己与身份提供者注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP protocol's support for Dynamic Client Registration makes this pattern particularly powerful. MCP clients can automatically discover your authentication requirements and register themselves with your identity provider without manual configuration.</p></details>

<p v-pre>这种方法对于需要企业级认证特性的生产应用最有效，而不需要从零开始建立这些特性的复杂性。 它在多个应用程序中分布得相当大，并提供了连贯一致的用户经验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach works best for production applications that need enterprise-grade authentication features without the complexity of building them from scratch. It scales well across multiple applications and provides consistent user experiences.</p></details>

### 完全执行 OAuth

<p v-pre>您的服务器执行一个完整的 OAuth 2.0 授权服务器，处理从用户证书验证到符号生命周期管理的所有事务。 这种办法以相当复杂的代价提供最大程度的控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server implements a complete OAuth 2.0 authorization server, handling everything from user credential verification to token lifecycle management. This approach provides maximum control at the cost of significant complexity.</p></details>

<p v-pre>完全 OAuth 实施是指建立用户界面，用于登录和同意，实施安全证书存储，管理符状生命周期，并保持持续的安全更新。 复杂性超越了最初的执行范围，包括威胁监测、遵守要求和与不断变化的安全最佳做法保持同步。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Full OAuth implementation means building user interfaces for login and consent, implementing secure credential storage, managing token lifecycles, and maintaining ongoing security updates. The complexity extends beyond initial implementation to include threat monitoring, compliance requirements, and keeping pace with evolving security best practices.</p></details>

<p v-pre>这种模式只有在需要完全控制认证过程，在空气加载环境中运行，或者有外部提供者无法满足的专门要求时才有意义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern makes sense only when you need complete control over the authentication process, operate in air-gapped environments, or have specialized requirements that external providers cannot meet.</p></details>

## FastMCP 认证提供者

<p v-pre>FastMCP 将这些认证责任级别转化为处理 MCP 协议集成的具体类别。 你可以直接使用或者在它们的基础上发展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP translates these authentication responsibility levels into concrete classes that handle MCP protocol integration. You can use them directly or build on them.</p></details>

### TokenVerifier

<p v-pre><code>TokenVerifier</code> 是纯符验证的基类，没有 OAuth 元数据端点。 核查人决定某一物证是否有效，并从索赔中提取授权信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TokenVerifier</code> is the base class for pure token validation without OAuth metadata endpoints. A verifier decides whether a token is valid and extracts authorization information from its claims.</p></details>

<p v-pre><code>JWTVerifier</code> ，最常见的执行，处理JWT签名核查，过期检查，以及索赔提取。 它能验证指使对象与已知的发行者和受众，因此，指使其他系统的指使对象不被您的服务器接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>JWTVerifier</code>, the most common implementation, handles JWT signature verification, expiration checking, and claim extraction. It validates tokens against known issuers and audiences, so tokens intended for other systems are not accepted by your server.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;auth = JWTVerifier(&#10;    jwks_uri="https://your-auth-system.com/.well-known/jwks.json",&#10;    issuer="https://your-auth-system.com", &#10;    audience="your-mcp-server"&#10;)&#10;&#10;mcp = FastMCP(name="Protected Server", auth=auth)</code></pre>

<p v-pre>此示例针对 JWT 发行者配置了符号验证。 <code>JWTVerifier</code> 将从JWKS端点获取公钥，并对照这些密钥验证收到的令牌。 只有有正确发行方和观众诉求的标志才能被接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This example configures token validation against a JWT issuer. The <code>JWTVerifier</code> will fetch public keys from the JWKS endpoint and validate incoming tokens against those keys. Only tokens with the correct issuer and audience claims will be accepted.</p></details>

<p v-pre><code>TokenVerifier</code> 当控制了令牌发行器和您的 MCP 服务器，或者在与现有的基于JWT的基础设施整合时，效果良好。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TokenVerifier</code> works well when you control both the token issuer and your MCP server, or when integrating with existing JWT-based infrastructure.</p></details>

<p v-pre>+ 完整指南：托肯验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>→ Complete guide: Token Verification</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

### RemoteAuthProvider

<p v-pre><code>RemoteAuthProvider</code> 能够与支持动态客户端注册(DCR)的身份提供者进行认证，例如Descope和WorkOS AuthKit. 使用DCR, MCP 客户端可以自动在身份提供者注册，无需任何手动配置即可获得证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>RemoteAuthProvider</code> enables authentication with identity providers that support Dynamic Client Registration (DCR), such as Descope and WorkOS AuthKit. With DCR, MCP clients can automatically register themselves with the identity provider and obtain credentials without any manual configuration.</p></details>

<p v-pre>这个类将符号验证与 OAuth 发现元数据结合。 它包了一个 <code>TokenVerifier</code> ，并增加了 OAuth 2.0 保护资源端点，以广告方式发布您的认证要求。 MCP 客户端检查这些端点，以了解你信任的哪些身份提供者以及如何获得有效的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class combines token validation with OAuth discovery metadata. It wraps a <code>TokenVerifier</code> and adds OAuth 2.0 protected resource endpoints that advertise your authentication requirements. MCP clients examine these endpoints to understand which identity providers you trust and how to obtain valid tokens.</p></details>

<p v-pre>关键要求是您的身份提供者必须支持DCR——客户动态注册和获得证书的能力。 这使得 MCP 需要的无缝自动认证流得以实现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key requirement is that your identity provider must support DCR - the ability for clients to dynamically register and obtain credentials. This is what enables the seamless, automated authentication flow that MCP requires.</p></details>

<p v-pre>例如，内置 <code>AuthKitProvider</code> 使用 WorkOS AuthKit，它完全支持 DCR:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, the built-in <code>AuthKitProvider</code> uses WorkOS AuthKit, which fully supports DCR:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.workos import AuthKitProvider&#10;&#10;auth = AuthKitProvider(&#10;    authkit_domain="https://your-project.authkit.app",&#10;    base_url="https://your-fastmcp-server.com"&#10;)&#10;&#10;mcp = FastMCP(name="Enterprise Server", auth=auth)</code></pre>

<p v-pre>这个例子使用WorkOS AuthKit作为外部身份提供者。 调用 <code>AuthKitProvider</code> 自动针对 WorkOS 配置符号验证并提供 OAuth 元数据 MCP 客户端需要自动认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This example uses WorkOS AuthKit as the external identity provider. The <code>AuthKitProvider</code> automatically configures token validation against WorkOS and provides the OAuth metadata that MCP clients need for automatic authentication.</p></details>

<p v-pre><code>RemoteAuthProvider</code> 身份提供者支持动态客户端注册(DCR)时，生产应用程序的理想。 这使得无需手动客户端配置即可实现全自动认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>RemoteAuthProvider</code> is ideal for production applications when your identity provider supports Dynamic Client Registration (DCR). This enables fully automated authentication without manual client configuration.</p></details>

<p v-pre>→ 完整指南：远程 OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>→ Complete guide: Remote OAuth</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

### OAuthProxy

**引入版本**　2.12.0

<p v-pre><code>OAuthProxy</code> 能够与不支持动态客户端注册(DCR)的 OAuth 供应商进行认证，例如 GitHub ,Google,Azure,AWS，以及大多数传统企业身份系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OAuthProxy</code> enables authentication with OAuth providers that don't support Dynamic Client Registration (DCR), such as GitHub, Google, Azure, AWS, and most traditional enterprise identity systems.</p></details>

<p v-pre>当身份提供者需要人工应用注册和固定证书时， <code>OAuthProxy</code> 弥补了差距。 它向 MCP 客户端(接受任何注册请求)提供一个符合DCR的界面，同时使用您与上游提供者预先注册的证书。 代理处理回调转发的复杂性，使动态客户端回调功能能够与需要固定方向调整的提供者合作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When identity providers require manual app registration and fixed credentials, <code>OAuthProxy</code> bridges the gap. It presents a DCR-compliant interface to MCP clients (accepting any registration request) while using your pre-registered credentials with the upstream provider. The proxy handles the complexity of callback forwarding, enabling dynamic client callbacks to work with providers that require fixed redirect URIs.</p></details>

<p v-pre>此类解决了 MCP 对动态注册的期望与传统 OAuth 供应商对人工应用注册的要求之间的根本不兼容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class solves the fundamental incompatibility between MCP's expectation of dynamic registration and traditional OAuth providers' requirement for manual app registration.</p></details>

<p v-pre>例如，内置 <code>GitHubProvider</code> 扩展 <code>OAuthProxy</code> ，与 GitHub 的 OAuth 系统配合：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, the built-in <code>GitHubProvider</code> extends <code>OAuthProxy</code> to work with GitHub's OAuth system:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;auth = GitHubProvider(&#10;    client_id="Ov23li...",  # Your GitHub OAuth App ID&#10;    client_secret="abc123...",  # Your GitHub OAuth App Secret&#10;    base_url="https://your-server.com"&#10;)&#10;&#10;mcp = FastMCP(name="GitHub-Protected Server", auth=auth)</code></pre>

<p v-pre>这个例子使用 GitHub 提供者，它延伸 <code>OAuthProxy</code> 与 GitHub - 特定的符号验证。 代理处理完整的 OAuth 流，同时使 GitHub 的非DCR认证与 MCP 客户端无缝地工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This example uses the GitHub provider, which extends <code>OAuthProxy</code> with GitHub-specific token validation. The proxy handles the complete OAuth flow while making GitHub's non-DCR authentication work seamlessly with MCP clients.</p></details>

<p v-pre><code>OAuthProxy</code> 与不支持DCR的 OAuth 供应商整合时，是不可或缺的。 这包括大多数已建立供应商，如 GitHub ,Google，以及Azure，它们需要通过开发商控制台进行人工应用注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OAuthProxy</code> is essential when integrating with OAuth providers that don't support DCR. This includes most established providers like GitHub, Google, and Azure, which require manual app registration through their developer consoles.</p></details>

<p v-pre>+ 完整指南： OAuth 代理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>→ Complete guide: OAuth Proxy</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

### OAuthProvider

<p v-pre><code>OAuthProvider</code> 在您的 MCP 服务器中执行完整的 OAuth 2.0 授权服务器。 这个类处理从用户证书验证到符号管理的全部认证生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OAuthProvider</code> implements a complete OAuth 2.0 authorization server within your MCP server. This class handles the full authentication lifecycle from user credential verification to token management.</p></details>

<p v-pre>实施提供了所有所需的 OAuth 端点，包括授权，符号，和发现端点。 它管理客户端注册，用户同意，以及令牌生命周期，同时与您的用户存储和认证逻辑相结合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The implementation provides all required OAuth endpoints including authorization, token, and discovery endpoints. It manages client registration, user consent, and token lifecycle while integrating with your user storage and authentication logic.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import OAuthProvider&#10;&#10;&#10;class MyOAuthProvider(OAuthProvider):&#10;    ...&#10;&#10;&#10;auth = MyOAuthProvider(base_url="https://your-server.com")&#10;&#10;mcp = FastMCP(name="Auth Server", auth=auth)</code></pre>

<p v-pre>这个例子显示了自定义 OAuth 提供者的基本结构：子类 <code>OAuthProvider</code> ，并通过您的服务器的公用 <code>base_url</code> . 子类必须执行完整指南中列出的客户端注册，授权码，以及信使存储方法，同时实施你自己的用户认证和同意逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This example shows the basic structure of a custom OAuth provider: subclass <code>OAuthProvider</code> and pass your server's public <code>base_url</code>. The subclass must implement the client registration, authorization code, and token storage methods listed in the complete guide, along with your own user authentication and consent logic.</p></details>

<p v-pre><code>OAuthProvider</code> 只有在外部提供者无法满足的具体要求以及安全执行 OAuth 的专门知识时才应使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OAuthProvider</code> should be used only when you have specific requirements that external providers cannot meet and the expertise to implement OAuth securely.</p></details>

<p v-pre>~ 完整指南：完整 OAuth 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>→ Complete guide: Full OAuth Server</p></details>

[完整 OAuth 服务器](/mcp/fastmcp/servers/auth/full-oauth-server)

### MultiAuth

**引入版本**　3.1.0

<p v-pre><code>MultiAuth</code> 将多个认证来源组成一个单一的 <code>auth</code> 提供者。 当服务器需要接受不同发行商的代币——例如，一个 OAuth 代理客户端与JWT验证机对机代币并列的代理币—— <code>MultiAuth</code> 尝试每个源，以获得第一个成功的验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>MultiAuth</code> composes multiple authentication sources into a single <code>auth</code> provider. When a server needs to accept tokens from different issuers — for example, an OAuth proxy for interactive clients alongside JWT verification for machine-to-machine tokens — <code>MultiAuth</code> tries each source in order and accepts the first successful verification.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import MultiAuth, OAuthProxy&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;upstream_verifier = JWTVerifier(&#10;    jwks_uri="https://login.example.com/.well-known/jwks.json",&#10;    issuer="https://login.example.com",&#10;    audience="my-app",&#10;)&#10;&#10;auth = MultiAuth(&#10;    server=OAuthProxy(&#10;        upstream_authorization_endpoint="https://login.example.com/oauth/authorize",&#10;        upstream_token_endpoint="https://login.example.com/oauth/token",&#10;        upstream_client_id="my-app",&#10;        upstream_client_secret="secret",&#10;        token_verifier=upstream_verifier,&#10;        base_url="https://my-server.com",&#10;    ),&#10;    verifiers=[&#10;        JWTVerifier(&#10;            jwks_uri="https://internal-issuer.example.com/.well-known/jwks.json",&#10;            issuer="https://internal-issuer.example.com",&#10;            audience="my-mcp-server",&#10;        ),&#10;    ],&#10;)&#10;&#10;mcp = FastMCP("My Server", auth=auth)</code></pre>

<p v-pre>服务器(如果提供)拥有全部 OAuth 路线和元数据。 验证器只提供符号验证逻辑。 这保持了 MCP 发现的表面清洁，同时支持多个符号来源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server (if provided) owns all OAuth routes and metadata. Verifiers contribute only token verification logic. This keeps the MCP discovery surface clean while supporting multiple token sources.</p></details>

<p v-pre>+ 完整指南：多个认证源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>→ Complete guide: Multiple Auth Sources</p></details>

[多种认证来源](/mcp/fastmcp/servers/auth/multi-auth)

## 配置

<p v-pre>认证提供者通过直接在代码中直接使用其所需的参数来进行程序配置。 这使得依赖性明确，并允许您的 IDE 提供有用的自动补全和类型检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication providers are configured programmatically by instantiating them directly in your code with their required parameters. This makes dependencies explicit and allows your IDE to provide helpful autocompletion and type checking.</p></details>

<p v-pre>对于生产部署，从环境变量中装入客户端密等敏感值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load sensitive values like client secrets from environment variables:</p></details>

`python`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;# Load secrets from environment variables&#10;auth = GitHubProvider(&#10;    client_id=os.environ.get("GITHUB_CLIENT_ID"),&#10;    client_secret=os.environ.get("GITHUB_CLIENT_SECRET"),&#10;    base_url=os.environ.get("BASE_URL", "http://localhost:8000")&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)</code></pre>

<p v-pre>这种方法在保持清晰配置的同时，将秘密从您的密码库中保存出来。 您可以使用任何您喜欢的环境变量名称 -没有需要特殊前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach keeps secrets out of your codebase while maintaining explicit configuration. You can use any environment variable names you prefer - there are no special prefixes required.</p></details>

## 选择您的执行

<p v-pre>您选择的认证方法取决于您现有的基础设施，安全要求以及操作限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The authentication approach you choose depends on your existing infrastructure, security requirements, and operational constraints.</p></details>

<p v-pre>对于 OAuth 没有DCR支持的供应商( GitHub ,Google,Azure,AWS，大多数企业系统)，使用 OAuth 代理。 这些提供者需要通过他们的开发者控制台进行人工应用注册。 OAuth 代理通过向 MCP 客户端展示符合DCR的接口，同时使用你与提供者的固定证书来弥补缺口。 代理机的回调转发模式使得动态客户端端可以与需要固定方向调整的提供者合作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For OAuth providers without DCR support (GitHub, Google, Azure, AWS, most enterprise systems), use OAuth Proxy. These providers require manual app registration through their developer consoles. OAuth Proxy bridges the gap by presenting a DCR-compliant interface to MCP clients while using your fixed credentials with the provider. The proxy's callback forwarding pattern enables dynamic client ports to work with providers that require fixed redirect URIs.</p></details>

<p v-pre>对于拥有DCR支持的身份提供者(Descope,WorkOS AuthKit，现代Auth平台)，使用远程AuthProvider. 这些提供者允许客户端动态注册并获得证书而无需手动配置。 这使得 MCP 设计用于的完全自动化认证流程得以实现，提供了最佳用户体验和最简单的执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For identity providers with DCR support (Descope, WorkOS AuthKit, modern auth platforms), use RemoteAuthProvider. These providers allow clients to dynamically register and obtain credentials without manual configuration. This enables the fully automated authentication flow that MCP is designed for, providing the best user experience and simplest implementation.</p></details>

<p v-pre>托肯验证工作在您已经拥有了发布结构化代币的认证基础设施时，效果良好。 如果您的组织已经使用基于JWT的系统，API网关，或者能够生成符号的企业SSO，这种方法在保持您的 MCP 服务器专注于其核心功能的同时，可以无缝地整合。 简洁之处在于利用现有对认证基础设施的投资。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token validation works well when you already have authentication infrastructure that issues structured tokens. If your organization already uses JWT-based systems, API gateways, or enterprise SSO that can generate tokens, this approach integrates seamlessly while keeping your MCP server focused on its core functionality. The simplicity comes from leveraging existing investment in authentication infrastructure.</p></details>

<p v-pre>当您需要多个来源的符号时，请使用 MultiAuth。 这在混合架构中很常见，交互客户端通过一个 OAuth 代理认证，而后端服务则直接发送JWT令牌。 <code>MultiAuth</code> 编成带有附加符号验证器的可选认证服务器，按顺序尝试每个源，直到一个源成功。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you need tokens from multiple sources, use MultiAuth. This is common in hybrid architectures where interactive clients authenticate through an OAuth proxy while backend services send JWT tokens directly. <code>MultiAuth</code> composes an optional auth server with additional token verifiers, trying each source in order until one succeeds.</p></details>

<p v-pre>应避免完全执行 OAuth ，除非有外部提供者无法解决的令人信服的理由。 空降环境、专门遵守要求或独特的组织限制可能证明这种做法是合理的，但需要大量安全专门知识和持续维护承诺。 复杂性远远超出最初的执行范围，包括威胁监测、安全最新情况和跟上不断变化的攻击矢量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Full OAuth implementation should be avoided unless you have compelling reasons that external providers cannot address. Air-gapped environments, specialized compliance requirements, or unique organizational constraints might justify this approach, but it requires significant security expertise and ongoing maintenance commitment. The complexity extends far beyond initial implementation to include threat monitoring, security updates, and keeping pace with evolving attack vectors.</p></details>

<p v-pre>FastMCP 架构支持随着你的需求不断演变，这些方法之间的迁移。 您可以初始与现有的符号系统整合，并迁移到外部身份提供者作为您的应用程序尺度，或者在您的需求超越标准模式时执行自定义解决方案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's architecture supports migration between these approaches as your requirements evolve. You can integrate with existing token systems initially and migrate to external identity providers as your application scales, or implement custom solutions when your requirements outgrow standard patterns.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
