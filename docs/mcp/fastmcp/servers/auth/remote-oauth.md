---
title: "远程 OAuth"
editLink: false
prev: false
next: false
outline: 2
---

# 远程 OAuth

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/remote-oauth.mdx) · [中文站对照](https://fastmcp.cn/servers/auth/remote-oauth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>整合您的 FastMCP 服务器与外部身份提供者，如Descope,WorkOS,Auth0，以及公司SSO系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Integrate your FastMCP server with external identity providers like Descope, WorkOS, Auth0, and corporate SSO systems.</p></details>

**引入版本**　2.11.0

<p v-pre>远程 OAuth 集成允许您的 FastMCP 服务器通过动态客户端注册(DCR)或客户端ID元数据文档(CIMD)，来杠杆化让 MCP 客户端自己注册的外部身份提供者。 无论哪种方式， MCP 客户端都从身份提供者那里获得证书，而无需任何手动配置。 这为企业级认证提供了全自动流，使得与现代身份提供者一起生产应用的理想。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remote OAuth integration allows your FastMCP server to leverage external identity providers that let MCP clients register themselves, through Dynamic Client Registration (DCR) or Client ID Metadata Documents (CIMD). Either way, MCP clients obtain credentials from the identity provider without any manual configuration. This provides enterprise-grade authentication with fully automated flows, making it ideal for production applications with modern identity providers.</p></details>

**提示**

<p v-pre>何时使用远程AuthProvider vs OAuth 代理服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When to use RemoteAuthProvider vs OAuth Proxy:</p></details>

<p v-pre>- 远程认证提供商：用于支持DCR或CIMD(Descope,WorkOS AuthKit,Keycloak，现代OIDC供应商)的供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- RemoteAuthProvider: For providers that support DCR or CIMD (Descope, WorkOS AuthKit, Keycloak, modern OIDC providers)</p></details>

<p v-pre>- OAuth 代理：用于支持两者都不支持的供应商( GitHub ,Google,Azure,AWS,Discord等). 代理机本身接受DCR和CIMD客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuth Proxy: For providers that support neither (GitHub, Google, Azure, AWS, Discord, etc.). The proxy accepts DCR and CIMD clients itself.</p></details>

<p v-pre>远程Auth提供商将客户端注册留给身份提供者，因此客户端可以使用的注册方法就是提供者支持的方法。 FastMCP 服务于提供商的授权服务器元数据不变，包括它是否接受CIMD.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RemoteAuthProvider leaves client registration to the identity provider, so the registration methods clients can use are the ones the provider supports. FastMCP serves the provider's authorization server metadata unchanged, including whether it accepts CIMD.</p></details>

## DCR 已启用供应商

<p v-pre>远程认证服务公司与支持动态客户端注册(DCR)的身份提供者合作，这是一种可实现自动认证流的关键能力：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RemoteAuthProvider works with identity providers that support Dynamic Client Registration (DCR) - a critical capability that enables automated authentication flows:</p></details>

<table v-pre><tbody><tr><th>功能</th><th>DCR 供应商( 电极)</th><th>非DCR供应商 ( OAuth 代理)</th></tr><tr><td>客户端注册</td><td>通过 API 自动</td><td>提供者控制台的手动操作</td></tr><tr><td>全权证书</td><td>动态( M)</td><td>固定应用程序证书</td></tr><tr><td>配置</td><td>0 客户端配置</td><td>预分摊的全权证书</td></tr><tr><td>示例</td><td>现代OIDC, WorkOS AuthKit 的望远镜</td><td>GitHub ，谷歌，阿苏尔</td></tr><tr><td>FastMCP 类</td><td><code>RemoteAuthProvider</code></td><td><code>OAuthProxy</code></td></tr></tbody></table>

<p v-pre>如果您的供应商既不支持DCR，也不支持CIMD(最传统的 OAuth 供应商)，则您需要使用 <code>OAuth Proxy</code> ，这可以弥合 MCP 的DCR预期值与固定 OAuth 资质之间的空隙。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your provider supports neither DCR nor CIMD (most traditional OAuth providers), you'll need to use <code>OAuth Proxy</code> instead, which bridges the gap between MCP's DCR expectations and fixed OAuth credentials.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 远程 OAuth 挑战

<p v-pre>传统 OAuth 流假设人类用户有网页浏览器，可以与登录形式，同意屏幕，以及重定向交互。 MCP 客户运行方式不同——他们往往是自动化系统，需要在没有人干预的情况下进行程序认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Traditional OAuth flows assume human users with web browsers who can interact with login forms, consent screens, and redirects. MCP clients operate differently - they're often automated systems that need to authenticate programmatically without human intervention.</p></details>

<p v-pre>这产生了几个独特的要求，标准 OAuth 执行不很好地解决：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This creates several unique requirements that standard OAuth implementations don't address well:</p></details>

<p v-pre>自动发现： MCP 客户端必须通过检查服务器元数据来发现认证要求，而不是遇到HTTP重定向。 他们需要知道使用哪一个身份提供者以及如何在提出任何经认证的请求之前找到它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatic Discovery: MCP clients must discover authentication requirements by examining server metadata rather than encountering HTTP redirects. They need to know which identity provider to use and how to reach it before making any authenticated requests.</p></details>

<p v-pre>程序注册：客户端需要自动与身份提供者注册。 手动客户端注册在客户端可能动态创建工具或服务时无效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Programmatic Registration: Clients need to register themselves with identity providers automatically. Manual client registration doesn't work when clients might be dynamically created tools or services.</p></details>

<p v-pre>无缝托肯管理：客户端必须获得，存储，并刷新令牌，而无需用户互动。 认证流需要在没有人类能够完成 OAuth 同意流的无头环境中工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Seamless Token Management: Clients must obtain, store, and refresh tokens without user interaction. The authentication flow needs to work in headless environments where no human is available to complete OAuth consent flows.</p></details>

<p v-pre>协议整合：认证过程必须和 MCP 的 JSON-RPC 传输层和错误处理机制进行清洁整合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol Integration: The authentication process must integrate cleanly with MCP's JSON-RPC transport layer and error handling mechanisms.</p></details>

<p v-pre>这些要求意味着您的 MCP 服务器需要做的不仅仅是验证器号 -它需要提供发现元数据，使 MCP 客户端能够自动理解和导航您的认证要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These requirements mean that your MCP server needs to do more than just validate tokens - it needs to provide discovery metadata that enables MCP clients to understand and navigate your authentication requirements automatically.</p></details>

## MCP 认证发现

<p v-pre>MCP 认证发现依赖于众所周知的端点，客户端可以检查以了解你的认证要求。 您的服务器成为了连接 MCP 客户端和您所选择的身份提供者的桥梁。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP authentication discovery relies on well-known endpoints that clients can examine to understand your authentication requirements. Your server becomes a bridge between MCP clients and your chosen identity provider.</p></details>

<p v-pre>核心发现端点是 <code>/.well-known/oauth-protected-resource</code> ，它告诉客户端，你的服务器需要 OAuth 认证，并识别你信任的授权服务器。 此端点包含静态元数据，将客户端指向您的身份提供者，而不需要任何动态的查询。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The core discovery endpoint is <code>/.well-known/oauth-protected-resource</code>, which tells clients that your server requires OAuth authentication and identifies the authorization servers you trust. This endpoint contains static metadata that points clients to your identity provider without requiring any dynamic lookups.</p></details>

`mermaid`

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant FastMCPServer as FastMCP Server&#10;    participant ExternalIdP as Identity Provider&#10;&#10;    Client-&gt;&gt;FastMCPServer: 1. GET /.well-known/oauth-protected-resource&#10;    FastMCPServer--&gt;&gt;Client: 2. "Use https://my-idp.com for auth"&#10;&#10;    note over Client, ExternalIdP: Client goes directly to the IdP&#10;    Client-&gt;&gt;ExternalIdP: 3. Authenticate &amp; get token via DCR&#10;    ExternalIdP--&gt;&gt;Client: 4. Access token&#10;&#10;    Client-&gt;&gt;FastMCPServer: 5. MCP request with Bearer token&#10;    FastMCPServer-&gt;&gt;FastMCPServer: 6. Verify token signature&#10;    FastMCPServer--&gt;&gt;Client: 7. MCP response</code></pre>

<p v-pre>此流分离涉及干净：您的 MCP 服务器处理资源保护和符符验证，而您的身份提供者处理用户认证和符符符签发。 客户端使用标准化的 OAuth 发现机制在这些系统之间进行协调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This flow separates concerns cleanly: your MCP server handles resource protection and token validation, while your identity provider handles user authentication and token issuance. The client coordinates between these systems using standardized OAuth discovery mechanisms.</p></details>

## FastMCP 远程认证

**引入版本**　2.11.1

<p v-pre>FastMCP 提供 <code>RemoteAuthProvider</code> 处理远程 OAuth 集成的复杂性。 这个类将符号验证能力与 OAuth 发现元数据结合，这是 MCP 客户端所需要的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides <code>RemoteAuthProvider</code> to handle the complexities of remote OAuth integration. This class combines token validation capabilities with the OAuth discovery metadata that MCP clients require.</p></details>

### RemoteAuthProvider

<p v-pre><code>RemoteAuthProvider</code> 通过编译一个 <code>TokenVerifier</code> 与授权服务器信息进行工作。 A <code>TokenVerifier</code> 是另一个 FastMCP 认证类，它只注重于象征验证——签名验证，过期核对，以及索赔提取。 <code>RemoteAuthProvider</code> 取了那个符号验证能力，并添加了 OAuth 发现端点，使 MCP 客户端能够自动找到并认证与您的身份提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>RemoteAuthProvider</code> works by composing a <code>TokenVerifier</code> with authorization server information. A <code>TokenVerifier</code> is another FastMCP authentication class that focuses solely on token validation - signature verification, expiration checking, and claim extraction. The <code>RemoteAuthProvider</code> takes that token validation capability and adds the OAuth discovery endpoints that enable MCP clients to automatically find and authenticate with your identity provider.</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

<p v-pre>这种构成模式意味着您可以使用任何符号验证策略，同时保持一致性 OAuth 发现行为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This composition pattern means you can use any token validation strategy while maintaining consistent OAuth discovery behavior:</p></details>

<p v-pre>- JWT 令牌：用于自足令牌 <code>JWTVerifier</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JWT tokens: Use <code>JWTVerifier</code> for self-contained tokens</p></details>

<p v-pre>-不透明符号：使用 <code>IntrospectionTokenVerifier</code> 用于 RFC 7662 内向</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Opaque tokens: Use <code>IntrospectionTokenVerifier</code> for RFC 7662 introspection</p></details>

<p v-pre>-自定义验证：执行自己的 <code>TokenVerifier</code> 子类</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom validation: Implement your own <code>TokenVerifier</code> subclass</p></details>

<p v-pre>分离可以让您改变符号验证方法，而不影响客户发现体验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The separation allows you to change token validation approaches without affecting the client discovery experience.</p></details>

<p v-pre>该类使用 MCP SDK标准化路由创建功能，自动生成所需的 OAuth 元数据端点。 这确保了与 MCP 客户端的兼容性，同时降低了服务器开发者的执行复杂性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The class automatically generates the required OAuth metadata endpoints using the MCP SDK's standardized route creation functions. This ensures compatibility with MCP clients while reducing the implementation complexity for server developers.</p></details>

### 基本执行

<p v-pre>大多数应用程序可以直接使用 <code>RemoteAuthProvider</code> ，而不进行子分类。 执行需要一个 <code>TokenVerifier</code> 实例，一个可信任的授权服务器列表，以及您服务器用于元数据生成的URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most applications can use <code>RemoteAuthProvider</code> directly without subclassing. The implementation requires a <code>TokenVerifier</code> instance, a list of trusted authorization servers, and your server's URL for metadata generation.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import RemoteAuthProvider&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;from pydantic import AnyHttpUrl&#10;&#10;# Configure token validation for your identity provider&#10;token_verifier = JWTVerifier(&#10;    jwks_uri="https://auth.yourcompany.com/.well-known/jwks.json",&#10;    issuer="https://auth.yourcompany.com",&#10;    audience="mcp-production-api"&#10;)&#10;&#10;# Create the remote auth provider&#10;auth = RemoteAuthProvider(&#10;    token_verifier=token_verifier,&#10;    authorization_servers=[AnyHttpUrl("https://auth.yourcompany.com")],&#10;    base_url="https://api.yourcompany.com",  # Your server base URL&#10;)&#10;&#10;mcp = FastMCP(name="Company API", auth=auth)</code></pre>

<p v-pre>此配置创建了接受由。 <code>auth.yourcompany.com</code> 并提供了 OAuth 发现元数据 MCP 客户需要。 <code>JWTVerifier</code> 使用您身份提供者的公钥处理令牌验证，而 <code>RemoteAuthProvider</code> 生成所需的 OAuth 端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This configuration creates a server that accepts tokens issued by <code>auth.yourcompany.com</code> and provides the OAuth discovery metadata that MCP clients need. The <code>JWTVerifier</code> handles token validation using your identity provider's public keys, while the <code>RemoteAuthProvider</code> generates the required OAuth endpoints.</p></details>

<p v-pre><code>authorization_servers</code> 列表告诉 MCP 客户端你信任哪家身份提供者。 <code>base_url</code> 在 OAuth 元数据中识别您的服务器，从而能够进行适当的象征性的受众验证。 重要： <code>base_url</code> 應該指向您的服务器基址 -例如，如果您的 MCP 服务器在 <code>https://api.yourcompany.com/mcp</code> 时可以访问，则使用 <code>https://api.yourcompany.com</code> 作为基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>authorization_servers</code> list tells MCP clients which identity providers you trust. The <code>base_url</code> identifies your server in OAuth metadata, enabling proper token audience validation. Important: The <code>base_url</code> should point to your server base URL - for example, if your MCP server is accessible at <code>https://api.yourcompany.com/mcp</code>, use <code>https://api.yourcompany.com</code> as the base URL.</p></details>

### 广告范围

<p v-pre>一些身份提供者对授权请求使用不同的范围格式，对象征性要求使用不同的范围格式。 例如，Azure AD要求客户端要求像 <code>api://client-id/read</code> 这样的URI全范围，但该符号的 <code>scp</code> 索赔只包含 <code>read</code> . <code>scopes_supported</code> 参数允许您在元数据中广告完整形式范围，同时验证短格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some identity providers use different scope formats for authorization requests versus token claims. For example, Azure AD requires clients to request full URI scopes like <code>api://client-id/read</code>, but the token's <code>scp</code> claim contains just <code>read</code>. The <code>scopes_supported</code> parameter lets you advertise the full-form scopes in metadata while validating against the short form:</p></details>

`python`

<pre v-pre><code>from pydantic import AnyHttpUrl&#10;&#10;from fastmcp.server.auth import RemoteAuthProvider&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;token_verifier = JWTVerifier(&#10;    jwks_uri="https://auth.example.com/.well-known/jwks.json",&#10;    issuer="https://auth.example.com",&#10;    audience="my-api",&#10;    required_scopes=["read"],&#10;)&#10;&#10;auth = RemoteAuthProvider(&#10;    token_verifier=token_verifier,&#10;    authorization_servers=[AnyHttpUrl("https://auth.example.com")],&#10;    base_url="https://api.example.com",&#10;    scopes_supported=["api://my-api/read", "api://my-api/write"],&#10;)</code></pre>

<p v-pre>未设定时， <code>scopes_supported</code> 默认为符号验证器的 <code>required_scopes</code> . 具体关于Azure AD，请参见自动处理此问题的AzureJWT验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When not set, <code>scopes_supported</code> defaults to the token verifier's <code>required_scopes</code>. For Azure AD specifically, see the AzureJWTVerifier which handles this automatically.</p></details>

[Azure (Microsoft Entra ID) OAuth 集成](/mcp/fastmcp/integrations/azure)

<p v-pre><code>challenge_scopes</code> 将相同的翻译应用于 <code>WWW-Authenticate</code> 挑战，它告诉客户在缺乏有效符号时哪些客户会请求范围。 设定为验证人 <code>required_scopes</code> 的求-报形式;验证仍检查短表。 省略时，挑战来自符号验证者 <code>get_challenge_scopes</code> ，返回 <code>required_scopes</code> 不变，除非验证者超越它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>challenge_scopes</code> applies the same translation to the <code>WWW-Authenticate</code> challenge, which tells clients which scopes to request when they lack a valid token. Set it to the request-facing form of the verifier's <code>required_scopes</code>; validation still checks the short form. When omitted, the challenge comes from the token verifier's <code>get_challenge_scopes</code>, which returns <code>required_scopes</code> unchanged unless the verifier overrides it:</p></details>

`python`

<pre v-pre><code>from pydantic import AnyHttpUrl&#10;&#10;from fastmcp.server.auth import RemoteAuthProvider&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;token_verifier = JWTVerifier(&#10;    jwks_uri="https://auth.example.com/.well-known/jwks.json",&#10;    issuer="https://auth.example.com",&#10;    audience="my-api",&#10;    required_scopes=["read"],&#10;)&#10;&#10;auth = RemoteAuthProvider(&#10;    token_verifier=token_verifier,&#10;    authorization_servers=[AnyHttpUrl("https://auth.example.com")],&#10;    base_url="https://api.example.com",&#10;    scopes_supported=["api://my-api/read", "api://my-api/write"],&#10;    challenge_scopes=["api://my-api/read"],&#10;)</code></pre>

### 自定义终点

<p v-pre>您可以扩展 <code>RemoteAuthProvider</code> 以添加超过标准 OAuth 的保护资源元数据的额外端点。 这些不需要 OAuth - 特异性 -您可以添加任何您认证集成所需的端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can extend <code>RemoteAuthProvider</code> to add additional endpoints beyond the standard OAuth protected resource metadata. These don't have to be OAuth-specific - you can add any endpoints your authentication integration requires.</p></details>

`python`

<pre v-pre><code>import httpx2&#10;from pydantic import AnyHttpUrl&#10;from starlette.responses import JSONResponse&#10;from starlette.routing import Route&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth import RemoteAuthProvider&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;class CompanyAuthProvider(RemoteAuthProvider):&#10;    def __init__(self):&#10;        token_verifier = JWTVerifier(&#10;            jwks_uri="https://auth.yourcompany.com/.well-known/jwks.json",&#10;            issuer="https://auth.yourcompany.com",&#10;            audience="mcp-production-api"&#10;        )&#10;&#10;        super().__init__(&#10;            token_verifier=token_verifier,&#10;            authorization_servers=[AnyHttpUrl("https://auth.yourcompany.com")],&#10;            base_url="https://api.yourcompany.com"  # Your server base URL&#10;        )&#10;&#10;    def get_routes(self, mcp_path: str | None = None) -&gt; list[Route]:&#10;        """Add custom endpoints to the standard protected resource routes."""&#10;&#10;        # Get the standard OAuth protected resource routes&#10;        routes = super().get_routes(mcp_path)&#10;&#10;        # Add authorization server metadata forwarding for client convenience&#10;        async def authorization_server_metadata(request):&#10;            async with httpx2.AsyncClient() as client:&#10;                response = await client.get(&#10;                    "https://auth.yourcompany.com/.well-known/oauth-authorization-server"&#10;                )&#10;                response.raise_for_status()&#10;                return JSONResponse(response.json())&#10;&#10;        routes.append(&#10;            Route("/.well-known/oauth-authorization-server", authorization_server_metadata)&#10;        )&#10;&#10;        return routes&#10;&#10;mcp = FastMCP(name="Company API", auth=CompanyAuthProvider())</code></pre>

<p v-pre>这种模式使用 <code>super().get_routes(mcp_path)</code> 来获得标准的保护资源路线，然后根据需要增加额外的终点。 <code>http_app()</code> 将 MCP 路径传递到 <code>get_routes</code> ，基础执行则使用该路径实现保护资源元数据URL. 一个常用的个案是提供授权服务器元数据转发，这让 MCP 客户端通过您的 MCP 服务器发现您身份提供者的能力，而不是直接与身份提供者联系。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern uses <code>super().get_routes(mcp_path)</code> to get the standard protected resource routes, then adds additional endpoints as needed. <code>http_app()</code> passes the MCP path into <code>get_routes</code>, and the base implementation uses that path for the protected-resource metadata URL. A common use case is providing authorization server metadata forwarding, which allows MCP clients to discover your identity provider's capabilities through your MCP server rather than contacting the identity provider directly.</p></details>

## WorkingOS AuthKit 集成系统

<p v-pre>WorkOS AuthKit为远程集成提供了一个极好的范例 OAuth . <code>AuthKitProvider</code> 演示如何在生产准备的软件包中同时执行符号验证和 OAuth 元数据转发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WorkOS AuthKit provides an excellent example of remote OAuth integration. The <code>AuthKitProvider</code> demonstrates how to implement both token validation and OAuth metadata forwarding in a production-ready package.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.workos import AuthKitProvider&#10;&#10;auth = AuthKitProvider(&#10;    authkit_domain="https://your-project.authkit.app",&#10;    base_url="https://your-mcp-server.com"&#10;)&#10;&#10;mcp = FastMCP(name="Protected Application", auth=auth)</code></pre>

<p v-pre><code>AuthKitProvider</code> 自动配置JWT验证与WorkOS的公钥相对应，同时提供受保护的资源元数据以及授权服务器元数据转发。 此执行处理完整的远程 OAuth 集成，配置最小。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>AuthKitProvider</code> automatically configures JWT validation against WorkOS's public keys and provides both protected resource metadata and authorization server metadata forwarding. This implementation handles the complete remote OAuth integration with minimal configuration.</p></details>

<p v-pre>WorkOS支持动态客户端注册，使其特别适合 MCP 应用程序。 客户端可以自动在您的 WorkOS项目中注册，并获得认证所需的证书，而无需人工干预。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WorkOS's support for Dynamic Client Registration makes it particularly well-suited for MCP applications. Clients can automatically register themselves with your WorkOS project and obtain the credentials needed for authentication without manual intervention.</p></details>

<p v-pre>− 完整工作操作系统教程：AuthKit 整合指南</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>→ Complete WorkOS tutorial: AuthKit Integration Guide</p></details>

[AuthKit 集成](/mcp/fastmcp/integrations/authkit)

## 客户端重定向 URI 安全

**说明**

<p v-pre>重新定向的URI由DCR提供者自己验证，因为它拥有注册流。 为了从 FastMCP 侧限制它们，使用 <code>OAuthProxy</code> ，其 <code>allowed_client_redirect_uris</code> 参数接受一个带有通配符支持的允许模式列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Redirect URIs are validated by the DCR provider itself, since it owns the registration flow. To constrain them from the FastMCP side, use <code>OAuthProxy</code>, whose <code>allowed_client_redirect_uris</code> parameter accepts a list of allowed patterns with wildcard support.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 实现注意事项

<p v-pre>远程 OAuth 集成需要认真关注影响可靠性和安全性的若干技术细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remote OAuth integration requires careful attention to several technical details that affect reliability and security.</p></details>

<p v-pre>Token 校验性能：您的服务器通过对照您身份提供者的公钥检查签名来验证每个收到的令牌。 <code>JWTVerifier</code> 缓存一个小时的JWKS密钥，并在一个信使带着未知密钥ID到达时进行回切，最多每 <code>jwks_refresh_interval</code> 一次。 详情请参见JWKS端点集成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token Validation Performance: Your server validates every incoming token by checking signatures against your identity provider's public keys. <code>JWTVerifier</code> caches JWKS keys for an hour and refetches when a token arrives with an unknown key ID, at most once per <code>jwks_refresh_interval</code>. See JWKS Endpoint Integration for the details.</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

<p v-pre>处理错误：与您的身份提供者的网络问题会影响令牌验证。 实施适当的超时、重试逻辑和优雅的退化，以维持身份提供者停用期间的服务可用性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Error Handling: Network issues with your identity provider can affect token validation. Implement appropriate timeouts, retry logic, and graceful degradation to maintain service availability during identity provider outages.</p></details>

<p v-pre>观众验证：确保您服务器的符号不被其他应用程序接受。 适当的受众验证可以防止在生态系统中不同服务之间象征性的滥用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Audience Validation: Ensure that tokens intended for your server are not accepted by other applications. Proper audience validation prevents token misuse across different services in your ecosystem.</p></details>

<p v-pre>范围管理：将符号范围与您的应用程序权限模式一致地映射。 考虑范围变化如何影响现有符号，并计划平滑权限更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scope Management: Map token scopes to your application's permission model consistently. Consider how scope changes affect existing tokens and plan for smooth permission updates.</p></details>

<p v-pre>这些考虑的复杂性进一步强化了为什么推荐外部身份提供者而不是定制 OAuth 实施。 已有供应商处理这些技术细节，并具有广泛的测试和业务经验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The complexity of these considerations reinforces why external identity providers are recommended over custom OAuth implementations. Established providers handle these technical details with extensive testing and operational experience.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
