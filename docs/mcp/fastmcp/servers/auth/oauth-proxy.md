---
title: "OAuth 代理"
editLink: false
prev: false
next: false
outline: 2
---

# OAuth 代理

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/oauth-proxy.mdx) · [中文站对照](https://fastmcp.cn/servers/auth/oauth-proxy)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>桥传统 OAuth 提供商与 MCP 认证流无缝合作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bridge traditional OAuth providers to work seamlessly with MCP's authentication flow.</p></details>

**引入版本**　2.12.0

<p v-pre>OAuth 代理服务器可以让 FastMCP 服务器与不支持动态客户端注册(DCR)的 OAuth 供应商进行认证。 这包括几乎所有传统的 OAuth 提供商： GitHub ,Google,Azure,AWS,Discord,Facebook，以及大多数企业身份系统。 对于确实支持DCR的提供者(如Descope和WorkOS AuthKit)，使用 <code>RemoteAuthProvider</code> 代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy enables FastMCP servers to authenticate with OAuth providers that don't support Dynamic Client Registration (DCR). This includes virtually all traditional OAuth providers: GitHub, Google, Azure, AWS, Discord, Facebook, and most enterprise identity systems. For providers that do support DCR (like Descope and WorkOS AuthKit), use <code>RemoteAuthProvider</code> instead.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

<p v-pre>MCP 客户端期望自动注册并在苍蝇上获得证书，但传统供应商需要通过他们的开发者控制台进行人工应用注册。 OAuth 代理通过向 MCP 客户端提供符合DCR的界面，同时使用您与上游提供者预先注册的证书，来弥补这一缺口。 当客户端注册时，代理端会在当地将其记录为公共客户端;您上游的认证永远不会离开服务器。 当客户端启动授权时，代理处理回调转发的复杂性——存储客户端的动态回调URL，使用自己与提供者的固定回调，然后在象征性交换后转发回客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP clients expect to register automatically and obtain credentials on the fly, but traditional providers require manual app registration through their developer consoles. The OAuth proxy bridges this gap by presenting a DCR-compliant interface to MCP clients while using your pre-registered credentials with the upstream provider. When a client registers, the proxy records it locally as a public client; your upstream credentials never leave the server. When a client initiates authorization, the proxy handles the complexity of callback forwarding—storing the client's dynamic callback URL, using its own fixed callback with the provider, then forwarding back to the client after token exchange.</p></details>

<p v-pre>这种方法可以使任何 MCP 客户端(无论是随机使用本地主机端口还是像Claude.ai这样的固定URL)与传统的 OAuth 提供者进行认证。 默认情况下，代理机构会应用同意和浏览器绑定的保护，并将PKCE向上游转发。 禁用这些检查的选项会减少相应的安全保护，如下文所述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This approach enables any MCP client (whether using random localhost ports or fixed URLs like Claude.ai) to authenticate with traditional OAuth providers. By default, the proxy applies consent and browser-binding protections and forwards PKCE upstream. Options that disable these checks reduce the corresponding security protections, as described below.</p></details>

**说明**

<p v-pre>对于支持OIDC发现的供应商(Auth0,Google带有OIDC配置，Azure AD)，考虑使用 <code>OIDC Proxy</code> 进行自动配置。 OIDC代理扩展了 OAuth 代理，从提供者的 <code>/.well-known/openid-configuration</code> URL中自动发现端点，简化设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For providers that support OIDC discovery (Auth0, Google with OIDC configuration, Azure AD), consider using <code>OIDC Proxy</code> for automatic configuration. OIDC Proxy extends the OAuth proxy to automatically discover endpoints from the provider's <code>/.well-known/openid-configuration</code> URL, simplifying setup.</p></details>

[OIDC 代理](/mcp/fastmcp/servers/auth/oidc-proxy)

## 执行情况

### 供应商设置要求

<p v-pre>在使用 OAuth 代理之前，您需要向您的 OAuth 提供者注册您的申请：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before using the OAuth proxy, you need to register your application with your OAuth provider:</p></details>

<p v-pre>1. 在提供者的开发者控制台注册您的应用程序 ( GitHub 设置，Google Cloud Console, Azure Portal 等)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Register your application in the provider's developer console (GitHub Settings, Google Cloud Console, Azure Portal, etc.)</p></details>

<p v-pre>2. 配置重定向URI为您的 FastMCP 服务器 URL 加上您所选择的回调路径：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Configure the redirect URI as your FastMCP server URL plus your chosen callback path:</p></details>

<p v-pre>- 默认： <code>https://your-server.com/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Default: <code>https://your-server.com/auth/callback</code></p></details>

<p v-pre>-自定义： <code>https://your-server.com/your/custom/path</code> (如果设置 <code>redirect_path</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom: <code>https://your-server.com/your/custom/path</code> (if you set <code>redirect_path</code>)</p></details>

<p v-pre>- 发展： <code>http://localhost:8000/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development: <code>http://localhost:8000/auth/callback</code></p></details>

<p v-pre>3. 获取您的证书：客户身份和客户身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Obtain your credentials: Client ID and Client Secret</p></details>

<p v-pre>4. 注意 OAuth 端点：授权 URL 和 Token URL(通常在提供者的 OAuth 文件中找到)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Note the OAuth endpoints: Authorization URL and Token URL (usually found in the provider's OAuth documentation)</p></details>

**警告**

<p v-pre>您与您的提供者配置的重定向 URI 必须与您的 FastMCP 服务器的 URL 和回调路径完全匹配。 如果在 OAuth 代理中自定义 <code>redirect_path</code> ，则更新您的提供者的重定向 URI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The redirect URI you configure with your provider must exactly match your FastMCP server's URL plus the callback path. If you customize <code>redirect_path</code> in the OAuth proxy, update your provider's redirect URI accordingly.</p></details>

### 基本设置

<p v-pre>以下是如何执行 OAuth 代理与任何提供者：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here's how to implement the OAuth proxy with any provider:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import OAuthProxy&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;# Configure token verification for your provider&#10;# See the Token Verification guide for provider-specific setups&#10;token_verifier = JWTVerifier(&#10;    jwks_uri="https://your-provider.com/.well-known/jwks.json",&#10;    issuer="https://your-provider.com",&#10;    audience="your-app-id"&#10;)&#10;&#10;# Create the OAuth proxy&#10;auth = OAuthProxy(&#10;    # Provider's OAuth endpoints (from their documentation)&#10;    upstream_authorization_endpoint="https://provider.com/oauth/authorize",&#10;    upstream_token_endpoint="https://provider.com/oauth/token",&#10;&#10;    # Your registered app credentials&#10;    upstream_client_id="your-client-id",&#10;    upstream_client_secret="your-client-secret",&#10;&#10;    # Token validation (see Token Verification guide)&#10;    token_verifier=token_verifier,&#10;&#10;    # Your FastMCP server's public URL&#10;    base_url="https://your-server.com",&#10;&#10;    # Optional: customize the callback path (default is "/auth/callback")&#10;    # redirect_path="/custom/callback",&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)</code></pre>

### 配置参数

#### OAuth Proxy 参数

<p v-pre><code>ParamField body="upstream_authorization_endpoint" type="str" required</code></p>

<p v-pre>URL of your OAuth 提供者的授权端点(例如 <code>https://github.com/login/oauth/authorize</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URL of your OAuth provider's authorization endpoint (e.g., <code>https://github.com/login/oauth/authorize</code>)</p></details>

<p v-pre><code>ParamField body="upstream_token_endpoint" type="str" required</code></p>

<p v-pre>您的 OAuth 提供者的符号端点的 URL(例如 <code>https://github.com/login/oauth/access_token</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URL of your OAuth provider's token endpoint (e.g., <code>https://github.com/login/oauth/access_token</code>)</p></details>

<p v-pre><code>ParamField body="upstream_client_id" type="str" required</code></p>

<p v-pre>客户身份从您的注册 OAuth 应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client ID from your registered OAuth application</p></details>

<p v-pre><code>ParamField body="upstream_client_secret" type="str | None"</code></p>

<p v-pre>客户端机密，来自您注册的 OAuth 应用程序。 选择PKCE公共客户，或者在使用替代身份证明(例如通过子类管理身份客户断言)时。 省略时必须明确提供 <code>jwt_signing_key</code> ，因为它不能从密语中衍生出来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client secret from your registered OAuth application. Optional for PKCE public clients or when using alternative credentials (e.g., managed identity client assertions via a subclass). When omitted, <code>jwt_signing_key</code> must be provided explicitly since it cannot be derived from the secret.</p></details>

<p v-pre><code>ParamField body="token_verifier" type="TokenVerifier" required</code></p>

<p v-pre>A <code>TokenVerifier</code> 验证提供者的代币的示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>TokenVerifier</code> instance to validate the provider's tokens</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

<p v-pre><code>ParamField body="base_url" type="AnyHttpUrl | str" required</code></p>

<p v-pre>公共 URL 中 OAuth 端点将可访问，包括任何挂载路径(例如 <code>https://your-server.com/api</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Public URL where OAuth endpoints will be accessible, including any mount path (e.g., <code>https://your-server.com/api</code>).</p></details>

<p v-pre>这个URL用于构建 OAuth 回调URL和操作端点。 当在路径前缀下挂起时，将前缀包含在 <code>base_url</code> 中。 单独使用 <code>issuer_url</code> 给服务器一个不同于其端点挂载位置的 OAuth 身份(通常为根级).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This URL is used to construct OAuth callback URLs and operational endpoints. When mounting under a path prefix, include that prefix in <code>base_url</code>. Use <code>issuer_url</code> separately to give the server an OAuth identity that differs from where its endpoints are mounted (typically the root level).</p></details>

<p v-pre><code>ParamField body="resource_base_url" type="AnyHttpUrl | str | None"</code></p>

<p v-pre>用于保护资源元数据及信使受众的可选公共基础 URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional public base URL for the protected resource metadata and token audience.</p></details>

<p v-pre>当您的 OAuth 回调和操作端点需要生活在一个公共URL下时使用此功能，但受保护的 MCP 资源应该在另一个下发布广告。 FastMCP 仍然会将 MCP 挂载路径(例如 <code>/mcp</code> ) 附加到此基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when your OAuth callbacks and operational endpoints need to live under one public URL, but the protected MCP resource should be advertised under another. FastMCP will still append the MCP mount path (for example, <code>/mcp</code>) to this base URL.</p></details>

<p v-pre><code>ParamField body="redirect_path" type="str" default="/auth/callback"</code></p>

<p v-pre>OAuth 回调的路径。 必须与您 OAuth 应用程序中配置的重定向 URI 匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path for OAuth callbacks. Must match the redirect URI configured in your OAuth application</p></details>

<p v-pre><code>ParamField body="upstream_revocation_endpoint" type="str | None"</code></p>

<p v-pre>提供者的代号撤销端点的可选 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional URL of provider's token revocation endpoint</p></details>

<p v-pre><code>ParamField body="issuer_url" type="AnyHttpUrl | str | None"</code></p>

<p v-pre>OAuth 授权服务器元数据(默认为 <code>base_url</code> )的发行者URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Issuer URL for OAuth authorization server metadata (defaults to <code>base_url</code>).</p></details>

<p v-pre><code>issuer_url</code> 是服务器的 OAuth 身份：它是授权服务器元数据 <code>issuer</code> 字段， <code>iss</code> 代理薄荷的代币的声称，以及 RFC 9207 <code>iss</code> 授权回复的参数。 <code>base_url</code> 仍然是终点的位置，因此 <code>authorization_endpoint</code> , <code>token_endpoint</code> ，其余元数据仍然位于实际挂载路线的 <code>base_url</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>issuer_url</code> is the server's OAuth identity: it is the <code>issuer</code> field of the authorization server metadata, the <code>iss</code> claim of the tokens the proxy mints, and the RFC 9207 <code>iss</code> parameter on authorization responses. <code>base_url</code> remains the location of the endpoints, so <code>authorization_endpoint</code>, <code>token_endpoint</code>, and the rest of the metadata still point at <code>base_url</code> where the routes are actually mounted.</p></details>

<p v-pre>当 <code>issuer_url</code> 有一个路径组件(或者明确或者默认从 <code>base_url</code> ), FastMCP 每 RFC 8414 创建路径感知发现路径。 例如，如果 <code>base_url</code> 是 <code>http://localhost:8000/api</code> ，授权服务器元数据将位于 <code>/.well-known/oauth-authorization-server/api</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>issuer_url</code> has a path component (either explicitly or by defaulting from <code>base_url</code>), FastMCP creates path-aware discovery routes per RFC 8414. For example, if <code>base_url</code> is <code>http://localhost:8000/api</code>, the authorization server metadata will be at <code>/.well-known/oauth-authorization-server/api</code>.</p></details>

<p v-pre>默认行为(对大多数案例推荐):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default behavior (recommended for most cases):</p></details>

`python`

<pre v-pre><code>auth = GitHubProvider(&#10;    base_url="http://localhost:8000/api",  # OAuth endpoints under /api&#10;    # issuer_url defaults to base_url - path-aware discovery works automatically&#10;)</code></pre>

<p v-pre>何时明确设置：只有当您想要多个 MCP 服务器共享一个发现端点时，才设置 <code>issuer_url</code> 至根级别：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When to set explicitly: Set <code>issuer_url</code> to root level only if you want multiple MCP servers to share a single discovery endpoint:</p></details>

`python`

<pre v-pre><code>auth = GitHubProvider(&#10;    base_url="http://localhost:8000/api",&#10;    issuer_url="http://localhost:8000"  # Shared root-level discovery&#10;)</code></pre>

<p v-pre>完整的升迁实例见HTTP部署指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the HTTP Deployment guide for complete mounting examples.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

<p v-pre><code>ParamField body="service_documentation_url" type="AnyHttpUrl | str | None"</code></p>

<p v-pre>您服务文档的可选 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional URL to your service documentation</p></details>

<p v-pre><code>ParamField body="forward_pkce" type="bool" default="True"</code></p>

<p v-pre>是否将 PKCE(代码交换的Proof key)转发给上游 OAuth 提供者。 当启用时，客户端使用PKCE时，代理端生成自己的PKCE参数，在单独验证客户端的PKCE的同时，将发送到上游。 这保证了端到端的PKCE安全两层(客户端到代理端和代理端到上游). - <code>True</code> (默认): 支持它的供应商(Google, Azure, AWS, GitHub 等) - <code>False</code> : 只有在上游提供者不支持PKCE的情况下，才能禁用 PKCE。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether to forward PKCE (Proof Key for Code Exchange) to the upstream OAuth provider. When enabled and the client uses PKCE, the proxy generates its own PKCE parameters to send upstream while separately validating the client's PKCE. This ensures end-to-end PKCE security at both layers (client-to-proxy and proxy-to-upstream). - <code>True</code> (default): Forward PKCE for providers that support it (Google, Azure, AWS, GitHub, etc.) - <code>False</code>: Disable only if upstream provider doesn't support PKCE</p></details>

<p v-pre><code>ParamField body="forward_resource" type="bool" default="True"</code></p>

<p v-pre>是否将 RFC 8707 <code>resource</code> 参数从 MCP 客户端转发到上游 OAuth 供应商。 启用时，代理在授权请求中包含资源指标，允许支持 RFC 8707 的提供者将特定资源的范围符号。 禁用拒绝未知参数的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether to forward RFC 8707 <code>resource</code> parameters from MCP clients to the upstream OAuth provider. When enabled, the proxy includes the resource indicator in authorization requests, allowing providers that support RFC 8707 to scope tokens to specific resources. Disable for providers that reject unknown parameters.</p></details>

<p v-pre><code>ParamField body="token_endpoint_auth_method" type="str | None"</code></p>

<p v-pre>Token端点认证方法用于上游 OAuth 服务器。 控制代理在与上游提供者交换授权码和刷新令牌时如何认证。 - <code>"client_secret_basic"</code> :在授权头(最常见)中发送证书 - <code>"client_secret_post"</code> :在请求体发送证书(一些提供者要求) - <code>"none"</code> : 没有认证(对于公共客户端) - <code>None</code> (默认): <code>"client_secret_basic"</code> 当客户端密钥配置， <code>"none"</code> 否则。 如果您的提供者需要特定的认证方法，而默认无效，请设定此操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token endpoint authentication method for the upstream OAuth server. Controls how the proxy authenticates when exchanging authorization codes and refresh tokens with the upstream provider. - <code>"client_secret_basic"</code>: Send credentials in Authorization header (most common) - <code>"client_secret_post"</code>: Send credentials in request body (required by some providers) - <code>"none"</code>: No authentication (for public clients) - <code>None</code> (default): <code>"client_secret_basic"</code> when a client secret is configured, <code>"none"</code> otherwise. Set this if your provider requires a specific authentication method and the default doesn't work.</p></details>

<p v-pre><code>ParamField body="allowed_client_redirect_uris" type="list[str] | None"</code></p>

<p v-pre>MCP 客户端允许重定向的URI模式列表。 模式支持通配符(如 <code>"http://localhost:*"</code> , <code>"https://*.example.com/*"</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of allowed redirect URI patterns for MCP clients. Patterns support wildcards (e.g., <code>"http://localhost:*"</code>, <code>"https://*.example.com/*"</code>).</p></details>

<p v-pre>- <code>None</code> (默认): DCR客户端使用注册重定向URI，允许回路端对 MCP 兼容性进行变换。 诸如 <code>javascript:</code> , <code>data:</code> , <code>file:</code> , <code>vbscript:</code> 等不安全浏览器计划被否决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> (default): DCR clients use registered redirect URIs, with loopback ports allowed to vary for MCP compatibility. Unsafe browser schemes such as <code>javascript:</code>, <code>data:</code>, <code>file:</code>, and <code>vbscript:</code> are rejected.</p></details>

<p v-pre>- 空列表 <code>[]</code> : 不允许重定向 URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Empty list <code>[]</code>: No redirect URIs allowed</p></details>

<p v-pre>-自定义列表：只允许匹配模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom list: Only matching patterns allowed</p></details>

<p v-pre>查询匹配：一种带查询，或者根本没有通配符的图案，只匹配一个完全相同的查询(比对字节的字节);一个没有自己查询的通配符图案，接受任何查询。 同样的规则也适用于CIMD客户端，其重定向URI与相同的模式匹配。 带碎片的重定向URI( <code>#...</code> )总是被拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Query matching: a pattern that carries a query, or that has no wildcard at all, only matches a redirect URI with exactly the same query (compared byte-for-byte); a wildcard pattern with no query of its own accepts any query. The same rule applies to CIMD clients, whose redirect URIs are matched with the same patterns. A redirect URI that carries a fragment (<code>#...</code>) is always rejected.</p></details>

<p v-pre>这些模式适用于 MCP 客户端回转方向。 配置上游 OAuth app 单独重定向 URI 与 <code>redirect_path</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These patterns apply to MCP client loopback redirects. Configure the upstream OAuth app redirect URI separately with <code>redirect_path</code>.</p></details>

<p v-pre><code>ParamField body="valid_scopes" type="list[str] | None"</code></p>

<p v-pre>完整的一组范围客户端被允许请求——完整的一组可用范围(一个超级集 <code>required_scopes</code> ). 这些广告通过 <code>/.well-known</code> 端点向客户发布，并在动态客户注册中执行。 如果没有指定，默认为 <code>required_scopes</code> 从您的 Token 验证器中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The complete set of scopes clients are allowed to request — the full set of available scopes (a superset of <code>required_scopes</code>). These are advertised to clients through the <code>/.well-known</code> endpoints and enforced at Dynamic Client Registration. Defaults to <code>required_scopes</code> from your TokenVerifier if not specified.</p></details>

<p v-pre><code>ParamField body="extra_authorize_params" type="dict[str, str] | None"</code></p>

<p v-pre>向上游授权终点推进的其他参数。 用于不包含在标准 OAuth2 流量中的提供者特定参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Additional parameters to forward to the upstream authorization endpoint. Useful for provider-specific parameters that aren't part of the standard OAuth2 flow.</p></details>

<p v-pre>例如，Auth0需要有一个 <code>audience</code> 参数来发布JWT的符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, Auth0 requires an <code>audience</code> parameter to issue JWT tokens:</p></details>

`python`

<pre v-pre><code>extra_authorize_params={"audience": "https://api.example.com"}</code></pre>

<p v-pre>这些参数被添加到发给上游提供者的每一项授权请求中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These parameters are added to every authorization request sent to the upstream provider.</p></details>

<p v-pre><code>ParamField body="extra_token_params" type="dict[str, str] | None"</code></p>

<p v-pre>代码交换和令牌刷新时要转发到上游令牌端点的附加参数。 用于在象征性操作中针对供应商的具体要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Additional parameters to forward to the upstream token endpoint during code exchange and token refresh. Useful for provider-specific requirements during token operations.</p></details>

<p v-pre>例如，一些供应商在信使交换时需要附加上下文：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, some providers require additional context during token exchange:</p></details>

`python`

<pre v-pre><code>extra_token_params={"audience": "https://api.example.com"}</code></pre>

<p v-pre>这些参数包含在向上游提供者提出的所有象征性请求中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These parameters are included in all token requests to the upstream provider.</p></details>

<p v-pre></p>

<p v-pre><code>ParamField body="client_storage" type="AsyncKeyValue | None"</code></p>

<p v-pre></p>

<p v-pre>2.13.0 持续 OAuth 客户注册和上游代币的存储后端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2.13.0 Storage backend for persisting OAuth client registrations and upstream tokens.</p></details>

<p v-pre>默认行为：默认情况下，客户端会自动坚持到加密的磁盘存储处，只要文件系统仍然可以访问，就可以让他们在服务器重启后幸存。 这意味着 MCP 客户端只需要注册一次，就可以重新无缝连接。 磁盘存储使用从JWT签名密钥(默认来源于上游客户端秘密)衍生出来的密钥加密。 客户端注册后，为了在上游客户端秘密旋转中生存，您应当提供JWT签名密钥或自己的客户端_存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default behavior: By default, clients are automatically persisted to an encrypted disk store, allowing them to survive server restarts as long as the filesystem remains accessible. This means MCP clients only need to register once and can reconnect seamlessly. The disk store is encrypted using a key derived from the JWT Signing Key (which is derived from the upstream client secret by default). For client registrations to survive upstream client secret rotation, you should provide a JWT Signing Key or your own client_storage.</p></details>

<p v-pre>使用多个服务器或云部署的生产部署，请参见存储后端可用选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with multiple servers or cloud deployments, see Storage Backends for available options.</p></details>

[存储后端](/mcp/fastmcp/servers/storage-backends)

**警告**

<p v-pre>在提供自定义存储时，将其包在 <code>FernetEncryptionWrapper</code> 中，以加密敏感 OAuth 符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When providing custom storage, wrap it in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest:</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;import os&#10;&#10;auth = OAuthProxy(&#10;    ...,&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(host="redis.example.com", port=6379),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)</code></pre>

<p v-pre>不加密，上游 OAuth 符文以简文存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without encryption, upstream OAuth tokens are stored in plaintext.</p></details>

<p v-pre>使用内存存储器进行测试(未加密):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Testing with in-memory storage (unencrypted):</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.memory import MemoryStore&#10;&#10;# Use in-memory storage for testing (clients lost on restart)&#10;auth = OAuthProxy(..., client_storage=MemoryStore())</code></pre>

<p v-pre></p>

<p v-pre><code>ParamField body="jwt_signing_key" type="str | bytes | None"</code></p>

<p v-pre></p>

<p v-pre>2.13.0 秘密曾签 FastMCP JWT 向客户发行的令牌。 密钥是如何导出取决于您通过什么：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2.13.0 Secret used to sign FastMCP JWT tokens issued to clients. How the key is derived depends on what you pass:</p></details>

<p v-pre>- <code>bytes</code> 作为-is使用，无拉伸，因此至少供应32字节的高通密钥材料。 在默认的文件备份客户端存储中，字节也必须解码为UTF-8;使用 <code>secrets.token_urlsafe(32).encode()</code> 而不是原始 <code>secrets.token_bytes()</code> ，或者明确配置 <code>client_storage</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>bytes</code> are used as-is, with no stretching, so supply at least 32 bytes of high-entropy key material. With the default file-backed client storage, the bytes must also decode as UTF-8; use <code>secrets.token_urlsafe(32).encode()</code> instead of raw <code>secrets.token_bytes()</code>, or configure <code>client_storage</code> explicitly.</p></details>

<p v-pre>- 串用PBKDF2(1,000,000迭代)将串拉长成32字节键，因为所供应的串可能不太直观。 字符串短于12个字符的字符串也会登录一个警告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A string is stretched into a 32-byte key with PBKDF2 (1,000,000 iterations), since a supplied string may be low-entropy. Strings shorter than 12 characters also log a warning.</p></details>

<p v-pre>- <code>None</code> (默认)从上游客户端的秘密中获取一个32字节的密钥，使用HKDF.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> (the default) derives a 32-byte key from the upstream client secret using HKDF.</p></details>

<p v-pre>生产：提供明确的秘密(例如来自环境变量)，以使用固定的密钥，而不是从上游客户端密钥中衍生出来的密钥。 这使得您可以在云环境安全管理密钥，允许密钥在多个实例中工作，并允许您在不丢失客户端注册的情况下旋转密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production: Provide an explicit secret (e.g., from environment variable) to use a fixed key instead of the key derived from the upstream client secret. This allows you to manage keys securely in cloud environments, allows keys to work across multiple instances, and allows you to rotate keys without losing client registrations.</p></details>

`python`

<pre v-pre><code>import os&#10;&#10;auth = OAuthProxy(&#10;    ...,&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],  # Any sufficiently complex string!&#10;    client_storage=RedisStore(...)  # Persistent storage&#10;)</code></pre>

<p v-pre>参见HTTP部署 - OAuth Token Security 用于完整的生产设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See HTTP Deployment - OAuth Token Security for complete production setup.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

<p v-pre><code>ParamField body="require_authorization_consent" type='bool | Literal["remember", "external"]' default="True"</code></p>

<p v-pre>授权请求的同意屏幕行为。 同意页显示哪些客户端请求访问，通过要求用户明确批准来防御混淆的副客户端和"中层AS"攻击。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Consent screen behavior for authorization requests. The consent page displays which client is requesting access, defending against confused deputy and AS-in-the-middle attacks by requiring explicit user approval.</p></details>

<p v-pre><code>True</code> (默认)——总是提示：用户在每个授权上看到同意屏幕。 最强的防范AS-in-the-meddal攻击，恶意 MCP 服务器将受害者的浏览器重定向为合法的代理，并依靠先前记忆中的批准来默默完成流量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>True</code> (default) — always prompt: Users see the consent screen on every authorization. Strongest protection against AS-in-the-middle attacks where a malicious MCP server redirects the victim's browser into a legitimate proxy and relies on a previously-remembered approval to silently complete the flow.</p></details>

<p v-pre><code>"remember"</code> ——回话时默默同意：用户在第一次授权时看到同意屏幕;随后从同一个浏览器为同一个客户端流出，重新定向URI，请求的范围通过一个签名的cookie默默批准。 跨场导航(通过 <code>Sec-Fetch-Site</code> 被探测)回落到即时。 <code>Sec-Fetch-Site</code> 是浏览器级的heuristic而不是协议保证：一个找到启动非跨场导航的方法(XSS在兄弟姐妹起源，同场重定向链等)的攻击者可以到达默默同意的路径。 <code>True</code> 不依赖于此信号。 参见疑惑副攻击基础攻击类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>"remember"</code> — silent consent on return: Users see the consent screen on first authorization; subsequent flows from the same browser for the same client, redirect URI, and requested scopes are silently approved via a signed cookie. Cross-site navigations (detected via <code>Sec-Fetch-Site</code>) fall back to the prompt. <code>Sec-Fetch-Site</code> is a browser-level heuristic rather than a protocol guarantee: an attacker who finds a way to initiate a non-cross-site navigation (XSS on a sibling origin, a same-site redirect chain, etc.) can reach the silent-consent path. <code>True</code> does not depend on this signal. See Confused Deputy Attacks for the underlying attack class.</p></details>

<p v-pre><code>"external"</code> — 外部管理：遵循与 <code>False</code> 相同的授权路径： FastMCP 跳过其同意页和关联浏览器绑定保护，然后直接重定向到上游提供者。 区别在于日志记录。 <code>False</code> 发出安全警告，而 <code>"external"</code> 则压制这一警告，明确承认经营者正在其他地方执行同等同意和有交易约束力的保护。 FastMCP 不提供或核实这些外部保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>"external"</code> — externally managed: Follows the same authorization path as <code>False</code>: FastMCP skips its consent page and associated browser-binding protections, then redirects directly to the upstream provider. The difference is logging. <code>False</code> emits a security warning, while <code>"external"</code> suppresses that warning as an explicit acknowledgment that the operator is enforcing equivalent consent and transaction-binding protections elsewhere. FastMCP does not provide or verify those external protections.</p></details>

<p v-pre>普通上游 OAuth 同意一般不等于同意。 它一般授权 FastMCP 共享的上游应用，而不识别下游 MCP 客户，也不对该客户端的交易进行约束性批准。 只有在周围的许可系统提供这些保护时才能使用 <code>"external"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ordinary upstream OAuth consent is generally not equivalent. It typically authorizes FastMCP's shared upstream application without identifying the downstream MCP client or binding approval to that client's transaction. Use <code>"external"</code> only when your surrounding authorization system supplies those protections.</p></details>

<p v-pre><code>False</code> — 完全禁用：授权直接进入上游提供者，而无需 FastMCP 的同意UI或浏览器绑定检查。 这取消了代理员对混淆副手和AS-in-the-meddal攻击的保护。 记录安全警告。 仅供本地开发或测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>False</code> — disable entirely: Authorization proceeds directly to the upstream provider without FastMCP's consent UI or browser-binding checks. This removes the proxy's protections against confused deputy and AS-in-the-middle attacks. Logs a security warning. Only for local development or testing.</p></details>

`python`

<pre v-pre><code># Development/testing only - skip consent screen&#10;auth = OAuthProxy(&#10;    ...,&#10;    require_authorization_consent=False  # ⚠️ Security warning: only for local/testing&#10;)&#10;&#10;# Convenience mode - silent consent on return visits (less safe than True)&#10;auth = OAuthProxy(&#10;    ...,&#10;    require_authorization_consent="remember",&#10;)</code></pre>

**警告**

<p v-pre><code>False</code> 和 <code>"external"</code> 都禁用 FastMCP 的同意和浏览器绑定的保护，并降低安全性，除非在其他地方执行等效的检查。 <code>"external"</code> 更改日志，而不是授权路径：它不会使流量安全， FastMCP 也不验证外部保护。 没有同等的强制力，这些模式使得流体暴露在混淆的副作用和AS-in-imder攻击中。 更喜欢默认 <code>True</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both <code>False</code> and <code>"external"</code> disable FastMCP's consent and browser-binding protections and reduce security unless equivalent checks are enforced elsewhere. <code>"external"</code> changes logging, not the authorization path: it does not make the flow safe, and FastMCP does not verify the external protections. Without equivalent enforcement, these modes leave the flow exposed to confused deputy and AS-in-the-middle attacks. Prefer the default <code>True</code>.</p></details>

<p v-pre></p>

<p v-pre><code>ParamField body="fallback_access_token_expiry_seconds" type="int | None"</code></p>

<p v-pre>当上游的符号响应省略 <code>expires_in</code> 时，访问符终生可以假设。 默认为上游发行刷新令牌时1小时，不刷新令牌时1年(对于API-键式令牌，如 GitHub OAuth Apps).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access token lifetime to assume when the upstream token response omits <code>expires_in</code>. Defaults to 1 hour when the upstream issues a refresh token, and 1 year when it does not (for API-key-style tokens such as GitHub OAuth Apps).</p></details>

<p v-pre><code>ParamField body="fallback_refresh_token_expiry_seconds" type="int | None"</code></p>

<p v-pre>FastMCP -当上游反应省略 <code>refresh_expires_in</code> 时，发布刷新符。 默认为1年。 上游刷新仍然具有权威性：如果提供者拒绝，客户端收到 <code>invalid_grant</code> 并重新认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifetime of the FastMCP-issued refresh token when the upstream response omits <code>refresh_expires_in</code>. Defaults to 1 year. The upstream refresh remains authoritative: if the provider rejects it, the client receives <code>invalid_grant</code> and re-authenticates.</p></details>

<p v-pre><code>ParamField body="fastmcp_access_token_expiry_seconds" type="int | None"</code></p>

<p v-pre>FastMCP - 发行访问令牌，与上游脱钩 <code>expires_in</code> . 默认上游生命周期。 见托肯建筑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lifetime of the FastMCP-issued access token, decoupled from the upstream <code>expires_in</code>. Defaults to the upstream lifetime. See Token Architecture.</p></details>

<p v-pre><code>ParamField body="token_expiry_threshold_seconds" type="int" default="0"</code></p>

<p v-pre>将上游的符符视为在实际过期前的这几秒过期，所以一个即将过期的符符符符会在使用前刷新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Treat upstream tokens as expired this many seconds before their actual expiry, so a token that is about to expire is refreshed before use.</p></details>

<p v-pre><code>ParamField body="client_registration_ttl_seconds" type="int | None" default="None"</code></p>

<p v-pre>一个动态注册客户端在 <code>client_storage</code> 中停留多长时间，而不获得符号。 每次成功的令牌交换或刷新更新，所以活跃的客户保持注册，废弃的则过期。 注册未经认证，因此，只要有一个持久的商店，没有终生，每一个注册都会永远保留下去。 当 <code>client_storage</code> 是 Redis 或者另一个共享商店时设置此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How long a dynamically registered client stays in <code>client_storage</code> without getting tokens. Each successful token exchange or refresh renews it, so active clients keep their registration and abandoned ones expire. Registration is unauthenticated, so with a persistent store and no lifetime, every registration is kept forever. Set this when <code>client_storage</code> is Redis or another shared store.</p></details>

<p v-pre><code>ParamField body="consent_csp_policy" type="str | None" default="None"</code></p>

<p v-pre>同意页的内容安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Content Security Policy for the consent page.</p></details>

<p v-pre>设置 <code>""</code> 移除 FastMCP 同意页 CSP，并采用海关政策取代内置政策。 失效或削弱它会降低浏览器对内容注入的保护，除非您的部署提供等效的CSP头; FastMCP 不验证该头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Setting <code>""</code> removes FastMCP's consent-page CSP, and a custom policy replaces the built-in policy. Disabling or weakening it reduces browser protections against content injection unless your deployment supplies an equivalent CSP header; FastMCP does not verify that header.</p></details>

<p v-pre>- <code>None</code> (默认):使用含有适当指令的CSP内置政策提交格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> (default): Uses the built-in CSP policy with appropriate directives for form submission</p></details>

<p v-pre>- 空字符串 <code>""</code> : 完全禁用 CSP(未强制使用元标记)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Empty string <code>""</code>: Disables CSP entirely (no meta tag rendered)</p></details>

<p v-pre>-自定义字符串：将所提供的值作为CSP政策</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom string: Uses the provided value as the CSP policy</p></details>

<p v-pre>这对拥有自己的CSP政策，需要推翻或禁用 FastMCP CSP内置指令的组织有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for organizations that have their own CSP policies and need to override or disable FastMCP's built-in CSP directives.</p></details>

`python`

<pre v-pre><code># Disable CSP entirely (let org CSP policies apply)&#10;auth = OAuthProxy(..., consent_csp_policy="")&#10;&#10;# Use custom CSP policy&#10;auth = OAuthProxy(..., consent_csp_policy="default-src 'self'; style-src 'unsafe-inline'")</code></pre>

<p v-pre></p>

### 使用内建供应商

<p v-pre>FastMCP 包括预配置的共同事务提供者：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP includes pre-configured providers for common services:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;auth = GitHubProvider(&#10;    client_id="your-github-app-id",&#10;    client_secret="your-github-app-secret",&#10;    base_url="https://your-server.com"&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)</code></pre>

<p v-pre>现有供应商包括 <code>GitHubProvider</code> , <code>GoogleProvider</code> ，以及其它。 这些处理符自动校验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Available providers include <code>GitHubProvider</code>, <code>GoogleProvider</code>, and others. These handle token verification automatically.</p></details>

### 调试验证

<p v-pre>OAuth 代理需要兼容的 <code>TokenVerifier</code> 来验证你提供商的符号。 不同的提供者使用不同的符号格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy requires a compatible <code>TokenVerifier</code> to validate tokens from your provider. Different providers use different token formats:</p></details>

<p v-pre>- JWT 令牌(Google, Azure):使用 <code>JWTVerifier</code> 与提供者的 JWKS 端点</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JWT tokens (Google, Azure): Use <code>JWTVerifier</code> with the provider's JWKS endpoint</p></details>

<p v-pre>- 带有 RFC 7662 内向(Auth0, Okta, WorkOS):使用 <code>IntrospectionTokenVerifier</code> 的不透明符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Opaque tokens with RFC 7662 introspection (Auth0, Okta, WorkOS): Use <code>IntrospectionTokenVerifier</code></p></details>

<p v-pre>-不透明符号(提供方专用) ( GitHub , Discord):使用提供方专用的验证器，如 <code>GitHubTokenVerifier</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Opaque tokens (provider-specific) (GitHub, Discord): Use provider-specific verifiers like <code>GitHubTokenVerifier</code></p></details>

<p v-pre>有关您提供者的详细设置说明，请参见 Token 校验指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the Token Verification guide for detailed setup instructions for your provider.</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification)

**警告**

<p v-pre>提供方特定的验证人如 <code>GitHubTokenVerifier</code> 和 <code>GoogleTokenVerifier</code> 确认，一个代币是该提供方的有效证书，而不是发给*你的*申请。 GitHub 符号上根本没有任何观众的主张，因此任何有效的 GitHub 证书(包括个人访问符号)都会被验证。 在 OAuth 代理中这是安全的：代理向客户发行自己的代币，并且只运行验证器，以对抗它通过自己的 OAuth 流获得的上游代币。 如果您单独使用其中的一个验证器，则您正在认证"提供商的任何用户"，除非您对其进行约束—— <code>GoogleTokenVerifier</code> 接受一个 <code>audience</code> 参数，将符号标注在您的 OAuth 客户端ID上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider-specific verifiers like <code>GitHubTokenVerifier</code> and <code>GoogleTokenVerifier</code> confirm that a token is a valid credential for that provider — not that it was issued to *your* application. GitHub tokens carry no audience claim at all, so any valid GitHub credential (including a personal access token) will verify. Inside the OAuth proxy this is safe: the proxy issues its own tokens to clients and only runs the verifier against upstream tokens it obtained through its own OAuth flow. If you use one of these verifiers standalone, you are authenticating "any user of that provider" unless you constrain it — <code>GoogleTokenVerifier</code> accepts an <code>audience</code> parameter to pin tokens to your OAuth client ID.</p></details>

### 范围配置

<p v-pre>OAuth 范围控制用户对应用程序请求的许可。 它们是通过你的 <code>TokenVerifier</code> (需要用于验证来自你的提供者的代号的 OAuth 代理)配置的。 Set <code>required_scopes</code> 自动请求您的应用程序需要的权限：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth scopes control what permissions your application requests from users. They're configured through your <code>TokenVerifier</code> (required for the OAuth proxy to validate tokens from your provider). Set <code>required_scopes</code> to automatically request the permissions your application needs:</p></details>

`python`

<pre v-pre><code>JWTVerifier(..., required_scopes = ["read:user", "write:data"])</code></pre>

<p v-pre>代理创建的动态客户端会自动将这些范围纳入其授权请求中。 详细设置见上文托肯核查部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dynamic clients created by the proxy will automatically include these scopes in their authorization requests. See the Token Verification section above for detailed setup.</p></details>

<p v-pre><code>required_scopes</code> 和 <code>valid_scopes</code> 扮演不同的角色。 <code>required_scopes</code> 是每个符物必须携带的东西，这是 <code>WWW-Authenticate</code> 挑战告诉客户要求的设定。 <code>valid_scopes</code> 是范围客户端可能请求的目录，在受保护的资源元数据中作为 <code>scopes_supported</code> 发布。 MCP 遵循挑战请求的客户端仅需要所需的范围，因此仅在 <code>valid_scopes</code> 中出现的范围仍然可选。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>required_scopes</code> and <code>valid_scopes</code> play different roles. <code>required_scopes</code> is what every token must carry, and it is the set the <code>WWW-Authenticate</code> challenge tells clients to request. <code>valid_scopes</code> is the catalog of scopes clients may request, advertised as <code>scopes_supported</code> in protected resource metadata. MCP clients that follow the challenge request only the required scopes, so a scope that appears only in <code>valid_scopes</code> stays optional.</p></details>

<p v-pre>当工具依赖于客户不知道要的瞄准镜时，你有两种选择。 加入到 <code>required_scopes</code> 中，使得它们成为强制性的，所以象征性的验证拒绝任何没有它们的任何符号。 <code>get_challenge_scopes</code> 凌驾于客户端要求他们到前面，而验证则停留在较窄的套装上。 FastMCP 将这个方法称为没有针对整个服务器挑战的参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your tools depend on scopes that clients won't know to ask for, you have two options. Adding them to <code>required_scopes</code> makes them mandatory, so token validation rejects any token without them. Overriding <code>get_challenge_scopes</code> asks clients to request them up front while validation stays on the narrower set. FastMCP calls the method with no argument for the server-wide challenge:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.google import GoogleProvider&#10;&#10;GMAIL_READONLY = "https://www.googleapis.com/auth/gmail.readonly"&#10;&#10;&#10;class GmailProvider(GoogleProvider):&#10;    def get_challenge_scopes(&#10;        self, required_scopes: list[str] | None = None&#10;    ) -&gt; list[str]:&#10;        if required_scopes is None:&#10;            return self.scopes_supported&#10;        return required_scopes&#10;&#10;&#10;auth = GmailProvider(&#10;    client_id="123456789.apps.googleusercontent.com",&#10;    client_secret="GOCSPX-abc123...",&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["openid"],&#10;    valid_scopes=["openid", GMAIL_READONLY],&#10;)&#10;&#10;mcp = FastMCP("Gmail Server", auth=auth)</code></pre>

<p v-pre>超载还设置了当提供者被包在 <code>MultiAuth</code> 时的默认挑战。 传 <code>required_scopes</code> 至 <code>MultiAuth</code> 以精确的瞄准镜取代它，通过时的瞄准镜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The override also sets the default challenge when the provider is wrapped in <code>MultiAuth</code>. Passing <code>required_scopes</code> to <code>MultiAuth</code> replaces it with exactly the scopes you pass.</p></details>

### 自定义参数

<p v-pre>一些 OAuth 提供商需要超出标准OAuth2流量的额外参数。 使用 <code>extra_authorize_params</code> 和 <code>extra_token_params</code> 通过供应商特定要求。 例如，Auth0需要有一个 <code>audience</code> 参数来发布JWT的符号而不是不透明符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some OAuth providers require additional parameters beyond the standard OAuth2 flow. Use <code>extra_authorize_params</code> and <code>extra_token_params</code> to pass provider-specific requirements. For example, Auth0 requires an <code>audience</code> parameter to issue JWT tokens instead of opaque tokens:</p></details>

`python`

<pre v-pre><code>auth = OAuthProxy(&#10;    upstream_authorization_endpoint="https://your-domain.auth0.com/authorize",&#10;    upstream_token_endpoint="https://your-domain.auth0.com/oauth/token",&#10;    upstream_client_id="your-auth0-client-id",&#10;    upstream_client_secret="your-auth0-client-secret",&#10;&#10;    # Auth0-specific audience parameter&#10;    extra_authorize_params={"audience": "https://your-api-identifier.com"},&#10;    extra_token_params={"audience": "https://your-api-identifier.com"},&#10;&#10;    token_verifier=JWTVerifier(&#10;        jwks_uri="https://your-domain.auth0.com/.well-known/jwks.json",&#10;        issuer="https://your-domain.auth0.com/",&#10;        audience="https://your-api-identifier.com"&#10;    ),&#10;    base_url="https://your-server.com"&#10;)</code></pre>

<p v-pre>代理机还转发 RFC 8707 <code>resource</code> 参数，从 MCP 客户端到支持他们的上游供应商。 默认情况下，通过 <code>forward_resource</code> 参数启用了此功能。 拒绝未知参数的提供者禁用它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The proxy also forwards RFC 8707 <code>resource</code> parameters from MCP clients to upstream providers that support them. This is enabled by default via the <code>forward_resource</code> parameter. Disable it for providers that reject unknown parameters.</p></details>

## OAuth 流动

`mermaid`

<pre v-pre><code>sequenceDiagram&#10;    participant Client as MCP Client&lt;br/&gt;(localhost:random)&#10;    participant User as User&#10;    participant Proxy as FastMCP OAuth Proxy&lt;br/&gt;(server:8000)&#10;    participant Provider as OAuth Provider&lt;br/&gt;(GitHub, etc.)&#10;&#10;    Note over Client, Proxy: Dynamic Registration (Local)&#10;    Client-&gt;&gt;Proxy: 1. POST /register&lt;br/&gt;redirect_uri: localhost:54321/callback&#10;    Proxy--&gt;&gt;Client: 2. Returns local client registration&lt;br/&gt;(public client, no secret)&#10;&#10;    Note over Client, User: Authorization with User Consent&#10;    Client-&gt;&gt;Proxy: 3. GET /authorize&lt;br/&gt;redirect_uri=localhost:54321/callback&lt;br/&gt;code_challenge=CLIENT_CHALLENGE&#10;    Note over Proxy: Store transaction with client PKCE&lt;br/&gt;Generate proxy PKCE pair&#10;    Proxy-&gt;&gt;User: 4. Show consent page&lt;br/&gt;(client details, redirect URI, scopes)&#10;    User-&gt;&gt;Proxy: 5. Approve/deny consent&#10;    Note over Proxy: Set consent binding cookie&lt;br/&gt;(binds browser to this flow)&#10;    Proxy-&gt;&gt;Provider: 6. Redirect to provider&lt;br/&gt;redirect_uri=server:8000/auth/callback&lt;br/&gt;code_challenge=PROXY_CHALLENGE&#10;&#10;    Note over Provider, Proxy: Provider Callback&#10;    Provider-&gt;&gt;Proxy: 7. GET /auth/callback&lt;br/&gt;with authorization code&#10;    Note over Proxy: Verify consent binding cookie&lt;br/&gt;(reject if missing or mismatched)&#10;    Proxy-&gt;&gt;Provider: 8. Exchange code for tokens&lt;br/&gt;code_verifier=PROXY_VERIFIER&#10;    Provider--&gt;&gt;Proxy: 9. Access &amp; refresh tokens&#10;&#10;    Note over Proxy, Client: Client Callback Forwarding&#10;    Proxy-&gt;&gt;Client: 10. Redirect to localhost:54321/callback&lt;br/&gt;with new authorization code&#10;&#10;    Note over Client, Proxy: Token Exchange&#10;    Client-&gt;&gt;Proxy: 11. POST /token with code&lt;br/&gt;code_verifier=CLIENT_VERIFIER&#10;    Proxy--&gt;&gt;Client: 12. Returns FastMCP JWT tokens</code></pre>

<p v-pre>上面的流图说明了完整的 OAuth 代理图案。 让我们来了解每个阶段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The flow diagram above illustrates the complete OAuth proxy pattern. Let's understand each phase:</p></details>

### 登记阶段

<p v-pre>当一个 MCP 客户端用其动态回调URL调用 <code>/register</code> 时，代理验证了重定向的URI，并将注册存储在自己的客户端存储中。 客户端收到一个公共客户端的标准DCR响应( <code>token_endpoint_auth_method</code> of <code>none</code> ，没有客户端秘密). 您的上游客户端身份和秘密从未发送给客户端;代理在与提供者交谈时会使用它们本身。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When an MCP client calls <code>/register</code> with its dynamic callback URL, the proxy validates the redirect URIs and stores the registration in its own client storage. The client receives a standard DCR response for a public client (<code>token_endpoint_auth_method</code> of <code>none</code>, no client secret). Your upstream client ID and secret are never sent to the client; the proxy uses them itself when it talks to the provider.</p></details>

### 授权阶段

<p v-pre>客户端通过重定向到代理端 <code>/authorize</code> 端点启动 OAuth . 代理服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client initiates OAuth by redirecting to the proxy's <code>/authorize</code> endpoint. The proxy:</p></details>

<p v-pre>1. 将客户端的交易与其 PKCE 挑战一起存储</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Stores the client's transaction with its PKCE challenge</p></details>

<p v-pre>2. 生成自身的PKCE 参数，用于上游安全</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Generates its own PKCE parameters for upstream security</p></details>

<p v-pre>3. 向用户显示客户端细节的同意页面，重定向 URI，并请求范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Shows the user a consent page with the client's details, redirect URI, and requested scopes</p></details>

<p v-pre>4. 如果用户批准(或客户端先前被批准)，设置一个同意绑定的饼干，并使用固定回调 URL 重定向到上游提供者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. If the user approves (or the client was previously approved), sets a consent binding cookie and redirects to the upstream provider using the fixed callback URL</p></details>

<p v-pre>有了默认配置，这种双PKCE方法既保护客户端到代理端层，又保护代理端到提供端层。 同意步骤通过要求明确的客户端批准来保护人们免受混淆的副攻击，同意约束饼干确保只有批准同意的浏览器才能完成回调。 <code>require_authorization_consent=False</code> 和 <code>"external"</code> 跳过同意和饼干核查; <code>"remember"</code> 可以默默批准回访，提供比 <code>True</code> 更弱的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With the default configuration, this dual-PKCE approach protects both the client-to-proxy and proxy-to-provider layers. The consent step protects against confused deputy attacks by requiring explicit client approval, and the consent binding cookie ensures that only the browser that approved consent can complete the callback. <code>require_authorization_consent=False</code> and <code>"external"</code> skip both consent and cookie verification; <code>"remember"</code> can silently approve return visits and provides weaker protection than <code>True</code>.</p></details>

### 调用阶段

<p v-pre>用户授权后，提供者会重新定向到代理的固定回调URL. 代理服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After user authorization, the provider redirects back to the proxy's fixed callback URL. The proxy:</p></details>

<p v-pre>1. 验证协议绑定的 cookie 符合交易( 拒绝不同浏览器的请求)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Verifies the consent binding cookie matches the transaction (rejecting requests from a different browser)</p></details>

<p v-pre>2. 与提供商交换令牌的授权码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Exchanges the authorization code for tokens with the provider</p></details>

<p v-pre>3. 暂时存储这些纪念品</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Stores these tokens temporarily</p></details>

<p v-pre>4. 为客户端创建新的授权码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Generates a new authorization code for the client</p></details>

<p v-pre>5. 重定向到客户端的原始动态回调 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Redirects to the client's original dynamic callback URL</p></details>

### 托肯交换阶段

<p v-pre>最后，客户与代理交换授权码。 代理验证客户端的PKCE验证器，然后发行自己的 FastMCP JWT的符号(而不是转发上游提供者的符号). 关于这个设计的细节，请参见Token Architecture.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Finally, the client exchanges its authorization code with the proxy. The proxy validates the client's PKCE verifier, then issues its own FastMCP JWT tokens (rather than forwarding the upstream provider's tokens). See Token Architecture for details on this design.</p></details>

<p v-pre>这个整流对 MCP 客户端是透明的——它经历一个标准 OAuth 流，有动态注册，不知道一个代理正在管理幕后的复杂性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This entire flow is transparent to the MCP client—it experiences a standard OAuth flow with dynamic registration, unaware that a proxy is managing the complexity behind the scenes.</p></details>

### 托肯架构

<p v-pre>OAuth 代理执行一个标志工厂模式：它不是直接从上游 OAuth 提供商转发标志，而是向 MCP 客户端发行自己的JWT标志。 这保持了适当的 OAuth 2.0 象征性的观众范围，并使得安全控制得以更好的进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy implements a token factory pattern: instead of directly forwarding tokens from the upstream OAuth provider, it issues its own JWT tokens to MCP clients. This maintains proper OAuth 2.0 token audience boundaries and enables better security controls.</p></details>

<p v-pre>如何运作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How it works:</p></details>

<p v-pre>MCP 客户端完成授权后，代理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When an MCP client completes authorization, the proxy:</p></details>

<p v-pre>1. 从 OAuth 提供商( GitHub ，谷歌等)接收上游的代币。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Receives upstream tokens from the OAuth provider (GitHub, Google, etc.)</p></details>

<p v-pre>2. 将这些令牌存储在 <code>client_storage</code> . 默认商店用Fernet(AES-128-CBC + HMAC-SHA256)加密它们; 包装一个自定义商店 <code>FernetEncryptionWrapper</code> ，以同样的保护</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Stores these tokens in <code>client_storage</code>. The default store encrypts them with Fernet (AES-128-CBC + HMAC-SHA256); wrap a custom store in <code>FernetEncryptionWrapper</code> for the same protection</p></details>

<p v-pre>3. FastMCP 给客户端的JWT 令牌，与HS256签定</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Issues FastMCP JWT tokens to the client, signed with HS256</p></details>

<p v-pre>FastMCP JWT包含最小的诉求：发行者，观众，客户身份，范围，发行时间和到期时间，以及一个独特的标志标识符(JTI). 供应商从上游标语中提取索赔，将其嵌入一项 <code>upstream_claims</code> 索赔中。 JTI作为连接加密上游符号的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP JWT contains minimal claims: issuer, audience, client ID, scopes, issued-at and expiration times, and a unique token identifier (JTI). Providers that extract claims from the upstream token embed them under an <code>upstream_claims</code> claim. The JTI acts as a reference linking to the encrypted upstream token.</p></details>

<p v-pre>调试验证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token validation:</p></details>

<p v-pre>当客户端用其 FastMCP 个符号提出 MCP 请求时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client makes an MCP request with its FastMCP token:</p></details>

<p v-pre>1. FastMCP 验证JWT签名，到期，发行方，以及观众。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. FastMCP validates the JWT signature, expiration, issuer, and audience</p></details>

<p v-pre>2. 使用经过验证的JWT的JTI来查看上游标志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Looks up the upstream token using the JTI from the validated JWT</p></details>

<p v-pre>3. 与提供者解密并验证上游符</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Decrypts and validates the upstream token with the provider</p></details>

<p v-pre>这种两级验证确保 FastMCP 符只能使用这个服务器(通过观众验证)，同时保持完全的上游符安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This two-tier validation ensures that FastMCP tokens can only be used with this server (via audience validation) while maintaining full upstream token security.</p></details>

<p v-pre>这种架构也防止了象征性的通过——详情请见安全科。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This architecture also prevents token passthrough — see the Security section for details.</p></details>

<p v-pre>切换过期对齐：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token expiry alignment:</p></details>

<p v-pre>默认情况下， FastMCP 符符符 当上游的符号到期时， FastMCP 符号也过期，保持了一致的安全边界。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP token lifetimes match the upstream token lifetimes. When the upstream token expires, the FastMCP token also expires, maintaining consistent security boundaries.</p></details>

<p v-pre>延长 FastMCP 符号生命周期：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extending the FastMCP token lifetime:</p></details>

<p v-pre>一些上游供应商发行短生命周期的访问符(常见的有5–60分钟). 因为 FastMCP 符是代理存储的参考文献而不是上游证书本身，所以其客户端的存续生命周期可以比上游的存续生命周期长，而不削弱安全性：每一份请求都重新验证上游的存续，并在到期时透明地刷新， 故取消或真正过期的上游会议仍无法进行验证，并迫使重新认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some upstream providers issue short-lived access tokens (5–60 minutes is common). Because the FastMCP token is a reference into the proxy's storage rather than the upstream credential itself, its client-facing lifetime can be longer than the upstream token's without weakening security: every request re-validates the upstream token and transparently refreshes it when it has expired, so a revoked or genuinely expired upstream session still fails validation and forces re-authentication.</p></details>

<p v-pre>这对 MCP 客户来说很重要，他们不优雅地刷新。 例如 <code>mcp-remote</code> (被 Claude Desktop 使用)已知处理访问端过期的问题，因此短的上游生命周期可以推动用户在每个闲置期后通过完整的 OAuth 流量。 设定 <code>fastmcp_access_token_expiry_seconds</code> 将 FastMCP 符号生命周期从上游解析 <code>expires_in</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This matters for MCP clients that don't refresh gracefully. For example, <code>mcp-remote</code> (used by Claude Desktop) has known issues handling access-token expiry, so a short upstream lifetime can push users through a full OAuth flow after every idle period. Set <code>fastmcp_access_token_expiry_seconds</code> to decouple the FastMCP token lifetime from the upstream <code>expires_in</code>:</p></details>

[mcp-remote](https://github.com/geelen/mcp-remote)

`python`

<pre v-pre><code>from fastmcp.server.auth import OAuthProxy&#10;&#10;auth = OAuthProxy(&#10;    upstream_authorization_endpoint="https://provider.com/oauth/authorize",&#10;    upstream_token_endpoint="https://provider.com/oauth/token",&#10;    upstream_client_id="your-client-id",&#10;    upstream_client_secret="your-client-secret",&#10;    token_verifier=token_verifier,&#10;    base_url="https://your-server.com",&#10;    fastmcp_access_token_expiry_seconds=60 * 60 * 24,  # 24 hours&#10;)</code></pre>

<p v-pre>上游标志物的真实过期被内部保存以驱动透明刷新;只有 FastMCP - 发行的标志物生命周期更长。 此参数可在 OAuth 代理( <code>GitHubProvider</code> , <code>GoogleProvider</code> , <code>AzureProvider</code> ，以及其余的每一个供应商上提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The upstream token's real expiry is preserved internally to drive transparent refresh; only the FastMCP-issued token lives longer. This parameter is available on every provider built on the OAuth proxy (<code>GitHubProvider</code>, <code>GoogleProvider</code>, <code>AzureProvider</code>, and the rest).</p></details>

<p v-pre>延长生命周期只有在上游提供商发布刷新符时才有效，因为这样代理方才让代理方在幕后更新访问符。 当上游没有提供刷新的标志， FastMCP 标志的生命周期在上游封顶 <code>expires_in</code> ——发出一个生命周期更长的标志会宣称代理不能尊重的有效性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extending the lifetime only works when the upstream provider issues a refresh token, since that's what lets the proxy renew the access token behind the scenes. When the upstream provides no refresh token, the FastMCP token lifetime is capped at the upstream <code>expires_in</code> — issuing a longer-lived token would claim a validity the proxy can't honor.</p></details>

<p v-pre>刷新符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Refresh tokens:</p></details>

<p v-pre>代理机构会发布自己的刷新符号，将地图刷新到上游刷新符号。 当客户端使用 FastMCP 刷新符时，代理刷新上游符并发布新的 FastMCP 访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The proxy issues its own refresh tokens that map to upstream refresh tokens. When a client uses a FastMCP refresh token, the proxy refreshes the upstream token and issues a new FastMCP access token.</p></details>

### PKCE 转发

<p v-pre>OAuth 代理在与支持或需要的提供者合作时，自动处理PKCE(代码交换的Proof key). 代理生成自己的PKCE参数，在向上游发送的同时，单独验证客户端的PKCE，确保两层的端到端安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy automatically handles PKCE (Proof Key for Code Exchange) when working with providers that support or require it. The proxy generates its own PKCE parameters to send upstream while separately validating the client's PKCE, ensuring end-to-end security at both layers.</p></details>

<p v-pre>Seting <code>forward_pkce=False</code> 将PKCE从代理对提供商交换中移除，减少了防范上游授权码截取的保护。 客户端对代理PKCE仍然强制实施。 仅针对无法支持 PKCE 的上游提供者使用此覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Setting <code>forward_pkce=False</code> removes PKCE from the proxy-to-provider exchange, reducing protection against upstream authorization-code interception. Client-to-proxy PKCE remains enforced. Use this override only for an upstream provider that cannot support PKCE.</p></details>

<p v-pre>默认通过 <code>forward_pkce</code> 参数启用，并与谷歌，Azure AD，和 GitHub 等供应商无缝合作。 只禁用不支持 PKCE 的遗留提供者：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is enabled by default via the <code>forward_pkce</code> parameter and works seamlessly with providers like Google, Azure AD, and GitHub. Only disable it for legacy providers that don't support PKCE:</p></details>

`python`

<pre v-pre><code># Disable PKCE forwarding only if upstream doesn't support it&#10;auth = OAuthProxy(&#10;    ...,&#10;    forward_pkce=False  # Default is True&#10;)</code></pre>

### 重定向 URI 验证

<p v-pre>默认情况下， OAuth 代理根据注册的重定向URI验证了DCR客户端，同时允许回路端变化 MCP 兼容性。 诸如 <code>javascript:</code> 这样的不安全浏览器计划总是被拒绝。 您可以通过指定允许的模式来限制服务器级的客户端连接：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, the OAuth proxy validates DCR clients against their registered redirect URIs while allowing loopback ports to vary for MCP compatibility. Unsafe browser schemes such as <code>javascript:</code> are always rejected. You can restrict which clients can connect at the server level by specifying allowed patterns:</p></details>

`python`

<pre v-pre><code># Allow only localhost clients (common for development)&#10;auth = OAuthProxy(&#10;    # ... other parameters ...&#10;    allowed_client_redirect_uris=[&#10;        "http://localhost:*",&#10;        "http://127.0.0.1:*"&#10;    ]&#10;)&#10;&#10;# Allow specific known clients&#10;auth = OAuthProxy(&#10;    # ... other parameters ...&#10;    allowed_client_redirect_uris=[&#10;        "http://localhost:*",&#10;        "https://claude.ai/api/mcp/auth_callback",&#10;        "https://*.mycompany.com/auth/*"  # Wildcard patterns supported&#10;    ]&#10;)</code></pre>

<p v-pre>启用调试日志后，代理日志会为每次注册显示客户端使用的URL的“ 已注册的 Client ” 消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With debug logging enabled, the proxy logs a "Client registered with redirect_uri" message for each registration, which shows the URLs your clients use.</p></details>

### 应用程序类型(Web vs. Native)

**引入版本**　4.0.0

<p v-pre>在动态客户注册期间，客户端可以声明 <code>application_type</code> (每 RFC 7591 和 SEP -837)，规范它允许使用的URI的重定向。 OAuth 代理在注册和授权重定向时都尊重此域。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>During Dynamic Client Registration, a client may declare an <code>application_type</code> (per RFC 7591 and SEP-837) that governs which redirect URIs it is allowed to use. The OAuth proxy honors this field both at registration and when authorizing a redirect.</p></details>

<p v-pre><code>application_type</code> 默认为 <code>"native"</code> ，因为 MCP 客户端通常会在当地运行并注册回回调。 客户端省略字段时保留上述允许行为。 明确注册为 <code>"web"</code> 的客户端被持有更严格的浏览器-应用规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>application_type</code> defaults to <code>"native"</code> because MCP clients typically run locally and register loopback callbacks. Clients that omit the field keep the permissive behavior described above. A client that explicitly registers as <code>"web"</code> is held to the stricter browser-app rules.</p></details>

<p v-pre>循环覆盖地址和名称表上的全部保留范围：每个地址在 <code>127.0.0.0/8</code> , <code>::1</code> ，以及——每 RFC 6761 ，名称 <code>localhost</code> 连同其任何子域，如 <code>app.localhost</code> . 绝对(trailing-dot)拼写 <code>localhost.</code> 和 <code>127.0.0.1.</code> 的处理相同。 仅包含 <code>localhost</code> 作为可注册域的标签的名称，如 <code>localhost.example.com</code> ，是普通的公共主机，不作为回路处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Loopback covers the whole reserved range in both the address and name forms: every address in <code>127.0.0.0/8</code>, <code>::1</code>, and — per RFC 6761 — the name <code>localhost</code> along with any subdomain of it, such as <code>app.localhost</code>. The absolute (trailing-dot) spellings <code>localhost.</code> and <code>127.0.0.1.</code> are treated identically. A name that merely contains <code>localhost</code> as a label of a registrable domain, like <code>localhost.example.com</code>, is an ordinary public host and is not treated as loopback.</p></details>

<table v-pre><tbody><tr><th><code>application_type</code></th><th>允许方向调整的 URI</th></tr><tr><td><code>"native"</code> (默认)</td><td><code>https</code> URL;应用和私人使用计划( <code>vscode://callback</code> , <code>com.example.app:/callback</code> , <code>myapp://callback</code> , <code>urn:ietf:wg:oauth:2.0:oob</code> );和回转 <code>http</code> ( <code>http://127.0.0.1</code> ，任何地址在 <code>127.0.0.0/8</code> , <code>http://localhost</code> ，子域，例如： <code>http://app.localhost</code> , <code>http://[::1]</code> ，任何端口)</td></tr><tr><td><code>"web"</code></td><td><code>https</code> 仅针对非锁定主机</td></tr></tbody></table>

<p v-pre>Web客户端必须注册一个非浏览回调 <code>https</code> ——即要求的限制 SEP -837，一个注册完全没有重定向的URI的网络客户端则被拒绝，因为它永远无法完成授权。 原生客户端保留其平台使用的全部计划;唯一的新限制是清晰文本 <code>http</code> 必须针对一个回转主机，每 RFC 8252 §7.3.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Web clients must register a non-loopback <code>https</code> callback — that is the restriction SEP-837 asks for, and a web client that registers no redirect URI at all is refused, since it could never complete an authorization. Native clients keep the full range of schemes their platforms use; the only new limit is that cleartext <code>http</code> must target a loopback host, per RFC 8252 §7.3.</p></details>

<p v-pre>两种应用程序类型都总是拒绝不安全的浏览器计划( <code>javascript:</code> , <code>data:</code> , <code>file:</code> , <code>vbscript:</code> . FastMCP 其它情况下不会过滤一个本地客户端的计划：没有可靠的方式从网络传输中告诉一个app发送计划，因为IANA注册列表 <code>vscode:</code> 与 <code>coap:</code> 和 <code>smb:</code> 同时存在，因此任何这样的过滤都会拒绝真实的 MCP 客户端所依赖的回调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both application types always reject unsafe browser schemes (<code>javascript:</code>, <code>data:</code>, <code>file:</code>, <code>vbscript:</code>). FastMCP does not otherwise filter a native client's scheme: there is no reliable way to tell an app-dispatch scheme from a network transport, since the IANA registry lists <code>vscode:</code> alongside <code>coap:</code> and <code>smb:</code>, so any such filter would reject callbacks that real MCP clients depend on.</p></details>

<p v-pre>违反已申报类型重新定向的URI在注册时被拒绝使用 <code>RegistrationError</code> ( <code>invalid_redirect_uri</code> ). 例如，一个 <code>"web"</code> 注册 <code>http://localhost:12345/callback</code> 的客户端被拒绝，因为网络客户端必须使用非浏览回调 <code>https</code> . 配置远程，浏览器客户端为 <code>application_type="web"</code> ，并给他们一个 <code>https</code> 回调URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A redirect URI that violates the declared type is refused during registration with a <code>RegistrationError</code> (<code>invalid_redirect_uri</code>). For example, a <code>"web"</code> client that registers <code>http://localhost:12345/callback</code> is rejected, since web clients must use a non-loopback <code>https</code> callback. Configure remote, browser-based clients as <code>application_type="web"</code> and give them an <code>https</code> callback URL.</p></details>

## 计算机辅助系统

**引入版本**　3.0.0

<p v-pre>OAuth 代理支持客户端ID元数据文档(CIMD)，这是动态客户端注册的替代，客户端在HTTPS URL中托管一个静态的JSON文档。 客户端与其动态注册，不如简单地提供他们的CIMD URL作为他们的 <code>client_id</code> ，服务器获取并验证元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy supports Client ID Metadata Documents (CIMD), an alternative to Dynamic Client Registration where clients host a static JSON document at an HTTPS URL. Instead of registering dynamically, clients simply provide their CIMD URL as their <code>client_id</code>, and the server fetches and validates the metadata.</p></details>

<p v-pre>CIMD客户端出现在同意屏幕上，并带有经核实的域名徽章，让用户对哪个应用程序请求访问有信心。 这比DCR更能提供身份验证，任何客户都可以在此宣称任何名字。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD clients appear in the consent screen with a verified domain badge, giving users confidence about which application is requesting access. This provides stronger identity verification than DCR, where any client can claim any name.</p></details>

### 如何使用计算机识别和元数据系统

<p v-pre>当客户端将 HTTPS URL 作为其 <code>client_id</code> (例如， <code>https://myapp.example.com/oauth/client.json</code> ) 时， OAuth 代理端承认其为 CIMD 客户端，并且：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client presents an HTTPS URL as its <code>client_id</code> (for example, <code>https://myapp.example.com/oauth/client.json</code>), the OAuth proxy recognizes it as a CIMD client and:</p></details>

<p v-pre>1. 从该 URL 获取 JSON 文档</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Fetches the JSON document from that URL</p></details>

<p v-pre>2. 验证文档的 <code>client_id</code> 字段匹配 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Validates that the document's <code>client_id</code> field matches the URL</p></details>

<p v-pre>3. 提取客户端元数据( 名称、 重定向 URI 、 范围等)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Extracts client metadata (name, redirect URIs, scopes, etc.)</p></details>

<p v-pre>4. 持续与 DCR 客户端一起存储客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Stores the client persistently alongside DCR clients</p></details>

<p v-pre>5. 在同意屏幕上显示已验证域</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Shows the verified domain in the consent screen</p></details>

<p v-pre>这种流动是透明的。 MCP 支持CIMD的客户端只是提供他们的元数据URL而不是注册， OAuth 代理处理其余的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This flow happens transparently. MCP clients that support CIMD simply provide their metadata URL instead of registering, and the OAuth proxy handles the rest.</p></details>

### CIMD 配置

<p v-pre>CIMD支持默认启用 <code>OAuthProxy</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD support is enabled by default for <code>OAuthProxy</code>.</p></details>

#### CPIMD 参数

<p v-pre><code>ParamField body="enable_cimd" type="bool" default="True"</code></p>

<p v-pre>是否接受 CIMD URL作为客户端识别符。 启用时，客户端可以使用HTTPS URL指代元数据文档作为其 <code>client_id</code> ，而不是通过DCR注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether to accept CIMD URLs as client identifiers. When enabled, clients can use HTTPS URLs pointing to metadata documents as their <code>client_id</code> instead of registering via DCR.</p></details>

### 私钥 JWT 认证

<p v-pre>CIMD客户端可以使用 <code>private_key_jwt</code> 而不是默认 <code>none</code> 认证方法进行认证。 这通过用私人密钥签署JWT断言，为客户身份提供了加密证明，而服务器则从他们的CIMD文档中验证客户端的公钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD clients can authenticate using <code>private_key_jwt</code> instead of the default <code>none</code> authentication method. This provides cryptographic proof of client identity by signing JWT assertions with a private key, while the server verifies using the client's public key from their CIMD document.</p></details>

<p v-pre>要使用 <code>private_key_jwt</code> ,CIMD文档必须包括一个 <code>jwks_uri</code> (获取公钥集的URL)或内置 <code>jwks</code> (文件直接设置的密钥):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use <code>private_key_jwt</code>, the CIMD document must include either a <code>jwks_uri</code> (URL to fetch the public key set) or inline <code>jwks</code> (the key set directly in the document):</p></details>

`json`

<pre v-pre><code>{&#10;  "client_id": "https://myapp.example.com/oauth/client.json",&#10;  "client_name": "My Secure App",&#10;  "redirect_uris": ["http://localhost:*/callback"],&#10;  "token_endpoint_auth_method": "private_key_jwt",&#10;  "jwks_uri": "https://myapp.example.com/.well-known/jwks.json"&#10;}</code></pre>

<p v-pre>OAuth 代理根据 RFC 7523 验证JWT的断言，检查签名，发行者，观众，主题诉求，并通过JTI跟踪防止重播攻击。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy validates JWT assertions according to RFC 7523, checking the signature, issuer, audience, subject claims, and preventing replay attacks via JTI tracking.</p></details>

<p v-pre>请求可以使用 <code>RS256</code> , <code>RS384</code> , <code>RS512</code> , <code>PS256</code> , <code>PS384</code> , <code>PS512</code> , <code>ES256</code> , <code>ES384</code> ，或 <code>ES512</code> 等方法与RSA或EC密钥签名。 其他算法，包括对称的算法，如 <code>HS256</code> ，则被否决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Assertions may be signed with an RSA or EC key using <code>RS256</code>, <code>RS384</code>, <code>RS512</code>, <code>PS256</code>, <code>PS384</code>, <code>PS512</code>, <code>ES256</code>, <code>ES384</code>, or <code>ES512</code>. Other algorithms, including symmetric ones such as <code>HS256</code>, are rejected.</p></details>

### 安全注意事项

<p v-pre>与DCR相比，CIMD提供了几个安全优势：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD provides several security advantages over DCR:</p></details>

<p v-pre>- 验证身份： <code>client_id</code> URL中的域由 HTTPS 验证，因此用户知道哪个组织请求访问</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Verified identity: The domain in the <code>client_id</code> URL is verified by HTTPS, so users know which organization is requesting access</p></details>

<p v-pre>- 无需注册：客户不需要存储或管理动态签发的证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- No registration required: Clients don't need to store or manage dynamically-issued credentials</p></details>

<p v-pre>- 重新定向URI执行：CIMD文档必须声明 <code>redirect_uris</code> ，由代理执行(支持wildcard模式). <code>http</code> 和 <code>https</code> 方向转换必须指定一个主机; 本地应用程序也可以宣布私人使用计划，如 <code>com.example.app:/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Redirect URI enforcement: CIMD documents must declare <code>redirect_uris</code>, which are enforced by the proxy (wildcard patterns supported). <code>http</code> and <code>https</code> redirects must name a host; native apps may also declare private-use schemes such as <code>com.example.app:/callback</code></p></details>

<p v-pre>- SSRF保护： OAuth 代理块获取到本地主机，私人IP，和保留地址</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- SSRF protection: The OAuth proxy blocks fetches to localhost, private IPs, and reserved addresses</p></details>

<p v-pre>- 重播预防：对于 <code>private_key_jwt</code> 客户，JTI索赔被跟踪以防止断言重播</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Replay prevention: For <code>private_key_jwt</code> clients, JTI claims are tracked to prevent assertion replay</p></details>

<p v-pre>- 缓存- 意识获取：CIMD文件按照 HTTP 缓存头缓存并在需要时重新验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cache-aware fetching: CIMD documents are cached according to HTTP cache headers and revalidated when required</p></details>

<p v-pre>CIMD默认启用。 要完全禁用它(例如，要求所有客户端通过DCR注册)，设置 <code>enable_cimd=False</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD is enabled by default. To disable it entirely (for example, to require all clients to register via DCR), set <code>enable_cimd=False</code> explicitly:</p></details>

`python`

<pre v-pre><code>auth = OAuthProxy(&#10;    ...,&#10;    enable_cimd=False,&#10;)</code></pre>

## 身份调查( SEP -990)

**引入版本**　4.0.0

**提示**

<p v-pre>身份断言是一个β特征。 API在未来发行时可能会有所改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Identity assertion is a beta feature. The API may change in a future release.</p></details>

<p v-pre>身份主张可以使企业"半"流动。 公司身份提供商(Okta,Microsoft Entra等)发行了*ID-JAG*——一个签名的JWT，它向特定的 MCP 授权服务器宣称员工身份。 客户端呈现的是使用 RFC 7523 <code>jwt-bearer</code> 授与的符号端点的ID-JAG，代理端验证它，并铸造一个对被指称的用户来说生命周期短的存取符。 没有发布刷新令牌：身份提供者控制会话生命周期，客户端在访问令牌到期时重新交换新鲜的ID-JAG. 这使得员工队伍可以到达您的服务器 MCP ，拥有企业管理的身份和集中吊销，而每个用户不运行一个交互式浏览器登录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Identity assertion enables an enterprise "on-behalf-of" flow. A corporate identity provider (Okta, Microsoft Entra, etc.) issues an *ID-JAG* — a signed JWT that asserts an employee's identity to a specific MCP authorization server. The client presents that ID-JAG at the token endpoint using the RFC 7523 <code>jwt-bearer</code> grant, and the proxy validates it and mints a short-lived access token for the asserted user. No refresh token is issued: the identity provider controls session lifetime, and the client re-exchanges a fresh ID-JAG when its access token expires. This lets a workforce reach your MCP server with corporate-managed identity and centralized revocation, without each user running an interactive browser login.</p></details>

<p v-pre>要启用它，需要通过一个 <code>IdentityAssertion</code> 配置，列出您信任的发行方：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To enable it, pass an <code>IdentityAssertion</code> configuration listing the issuers you trust:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import OAuthProxy, IdentityAssertion&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;auth = OAuthProxy(&#10;    upstream_authorization_endpoint="https://accounts.example.com/authorize",&#10;    upstream_token_endpoint="https://accounts.example.com/token",&#10;    upstream_client_id="your-client-id",&#10;    upstream_client_secret="your-client-secret",&#10;    token_verifier=JWTVerifier(&#10;        jwks_uri="https://accounts.example.com/.well-known/jwks.json",&#10;        issuer="https://accounts.example.com",&#10;    ),&#10;    base_url="https://your-server.com",&#10;    identity_assertion=IdentityAssertion(&#10;        trusted_issuers=["https://login.acme-corp.com"],&#10;    ),&#10;)&#10;&#10;mcp = FastMCP("Internal API", auth=auth)&#10;&#10;@mcp.tool&#10;def whoami() -&gt; str:&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;    return token.subject or "unknown"</code></pre>

<p v-pre>当配置身份断言时，代理在其授权服务器元数据中广告 <code>urn:ietf:params:oauth:grant-type:jwt-bearer</code> 赠款类型和 <code>urn:ietf:params:oauth:grant-profile:id-jag</code> 赠款配置，因此兼容客户端可以发现该能力。 未配置时，赠款会因不支持而被拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When identity assertion is configured, the proxy advertises the <code>urn:ietf:params:oauth:grant-type:jwt-bearer</code> grant type and the <code>urn:ietf:params:oauth:grant-profile:id-jag</code> grant profile in its authorization server metadata, so compatible clients can discover the capability. When it is not configured, the grant is rejected as unsupported.</p></details>

### 验证工作如何

<p v-pre>对于在符号端点上提交的每个ID-JAG，代理检查如下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each ID-JAG presented at the token endpoint, the proxy checks that:</p></details>

<p v-pre>- JOSE头 <code>typ</code> 是 <code>oauth-id-jag+jwt</code> ;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the JOSE header <code>typ</code> is <code>oauth-id-jag+jwt</code>;</p></details>

<p v-pre>- <code>iss</code> 索赔是配置的 <code>trusted_issuers</code> 之一;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>iss</code> claim is one of the configured <code>trusted_issuers</code>;</p></details>

<p v-pre>- 签字对照发行方公布的密钥进行核查;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the signature verifies against the issuer's published keys;</p></details>

<p v-pre>- <code>aud</code> 主张识别此授权服务器——配置您的身份提供者，以薄荷断言，其 <code>aud</code> 是 <code>/.well-known/oauth-authorization-server</code> 公布的 <code>issuer</code> 值， 即你 <code>issuer_url</code> ，当你把一个和你的 <code>base_url</code> 另设 <code>IdentityAssertion</code> (设置 <code>audience</code> )，但前提是你的IP将断言绑在不同的标识符上;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>aud</code> claim identifies this authorization server — configure your identity provider to mint assertions whose <code>aud</code> is the <code>issuer</code> value published at <code>/.well-known/oauth-authorization-server</code>, which is your <code>issuer_url</code> when you set one and your <code>base_url</code> otherwise (set <code>audience</code> on <code>IdentityAssertion</code> only if your IdP binds assertions to a different identifier);</p></details>

<p v-pre>- 签字 <code>client_id</code> 的主张与提出断言的客户相符——为一名客户提出的IdP的主张不能由另一名客户赎回;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the signed <code>client_id</code> claim matches the client presenting the assertion — an assertion the IdP minted for one client cannot be redeemed by another;</p></details>

<p v-pre>- 签名 <code>resource</code> 声称该服务器的名称——为同一IP后面的另外 MCP 服务器设计的断言被拒绝;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the signed <code>resource</code> claim names this server — an assertion minted for a different MCP server behind the same IdP is rejected;</p></details>

<p v-pre>- <code>exp</code> (和 <code>iat</code> / <code>nbf</code> ，当存在时)将断言置于短生命周期内，并置于其有效性窗口中;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>exp</code> (and <code>iat</code>/<code>nbf</code>, when present) place the assertion within a short lifetime and its validity window; and</p></details>

<p v-pre>- <code>jti</code> 之前没有被看到过，阻止了重播。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>jti</code> has not been seen before, preventing replay.</p></details>

<p v-pre>发行商的签名密钥通过OIDC自动发现( <code>&#123;issuer&#125;/.well-known/openid-configuration</code> ). 对于不发布发现文件的发行商，提供每个发行商明确使用的JWKS URI:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The issuer's signing keys are discovered automatically via OIDC (<code>&#123;issuer&#125;/.well-known/openid-configuration</code>). For issuers that do not publish a discovery document, provide the JWKS URI explicitly per issuer:</p></details>

`python`

<pre v-pre><code>identity_assertion=IdentityAssertion(&#10;    trusted_issuers=["https://login.acme-corp.com"],&#10;    jwks_uris={"https://login.acme-corp.com": "https://login.acme-corp.com/keys"},&#10;)</code></pre>

<p v-pre>验证假设 <code>RS256</code> 除非发行方用另一种算法签名，在这种情况下，设定 <code>algorithm</code> 是明确的(任何不对称的JWS算法—— <code>RS*</code> , <code>PS*</code> ，或 <code>ES*</code> )，因为断言是对照已公布的JWKS进行验证，而不是一个共享的秘密。 当信任的发行商使用不同的算法时，每个发行商使用 <code>algorithms</code> 进行覆盖，按键方式与 <code>jwks_uris</code> 相同：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verification assumes <code>RS256</code> unless the issuer signs with another algorithm, in which case set <code>algorithm</code> explicitly (any asymmetric JWS algorithm — <code>RS*</code>, <code>PS*</code>, or <code>ES*</code> — since assertions are verified against a published JWKS, not a shared secret). When trusted issuers use different algorithms, override per issuer with <code>algorithms</code>, keyed the same way as <code>jwks_uris</code>:</p></details>

`python`

<pre v-pre><code>identity_assertion=IdentityAssertion(&#10;    trusted_issuers=["https://login.acme-corp.com", "https://sso.other-corp.com"],&#10;    algorithm="ES256",&#10;    algorithms={"https://sso.other-corp.com": "RS256"},&#10;)</code></pre>

<p v-pre>ID-JAG中断言的主体流入正常 FastMCP 认证上下文。 工具读过 <code>get_access_token()</code> ，与任何其他信物完全相同，因为代理通过自己的信物厂发行访问信物。 一个主题只在坚持它的身份提供者内部是独一无二的，因此信使的 <code>iss</code> 声称，提供商的发行方，以及 <code>UserSession</code> 等每个用户状态，会话所有权和后台任务即使主体匹配，也会让不同信任的发行方的用户分开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The subject asserted in the ID-JAG flows into the normal FastMCP auth context. Tools read it through <code>get_access_token()</code> exactly as they would for any other token, because the proxy issues the access token through its own token factory. A subject is unique only within the identity provider that asserted it, so the token's <code>iss</code> claim reports that provider's issuer, and per-user state such as <code>UserSession</code>, session ownership and background tasks keeps users of different trusted issuers apart even when their subjects match.</p></details>

**警告**

<p v-pre>重播保护是每个进程。 每个服务器进程轨道都看到了 <code>jti</code> 内存中的值，因此运行多个工作进程或复制品的横向规模部署，每个进程一次可以接受同样的断言。 也同样适用于ID-JAG访问令牌的撤销：它们是自成一体的，因此撤销在过程中跟踪，直到令牌的(短，5分钟默认)自然过期。 对于需要严格跨复制品单用途执行的部署，配置粘性路由，使给定客户端的请求达到相同的过程，或者在符号端点前放置一个共享商店。 这反映了CIMD <code>private_key_jwt</code> 的姿态重放保护，这也是每个过程的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replay protection is per-process. Each server process tracks seen <code>jti</code> values in memory, so a horizontally-scaled deployment running multiple workers or replicas could accept the same assertion once per process. The same applies to revocation of ID-JAG access tokens: they are self-contained, so revocation is tracked in-process until the token's (short, 5-minute default) natural expiry. For deployments that require strict single-use enforcement across replicas, configure sticky routing so a given client's requests reach the same process, or place a shared store in front of the token endpoint. This mirrors the posture of CIMD <code>private_key_jwt</code> replay protection, which is also per-process.</p></details>

## 工作量授权赠款

**警告**

<p v-pre>工作量授权赠款是试验性的。 它们遵循早期的IETF草案(Draft-carleton-workload-authz-grant)和实验 MCP 扩展，因此 <code>fastmcp.experimental.auth</code> 和 <code>workload_grant</code> 参数可能不作弃用而改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Workload authorization grants are experimental. They follow an early IETF draft (draft-carleton-workload-authz-grant) and an experimental MCP extension, so <code>fastmcp.experimental.auth</code> and the <code>workload_grant</code> parameter may change without deprecation.</p></details>

[draft-carleton-workload-authz-grant](https://datatracker.ietf.org/doc/draft-carleton-workload-authz-grant/)

<p v-pre>工作量授权授权让一个无人看管的代理将您的服务器称为自己：没有个人签名，没有客户端秘密共享，并且您每个代理都注册不 OAuth 客户端。 运行代理的平台会签署一个生命周期短的JWT，命名代理和您的授权服务器。 代理在符号端点以 RFC 7523 <code>jwt-bearer</code> 授与和不使用客户端认证的方式呈现，代理薄荷为该代理提供短暂的访问符。 你信任每个平台一次，由它的发行方，并用你自己的政策决定每一个它的代理人可以做什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A workload authorization grant lets an unattended agent call your server as itself: no person signs in, no client secret is shared, and you register no OAuth client per agent. The platform that runs the agent signs a short-lived JWT naming the agent and your authorization server. The agent presents it at the token endpoint with the RFC 7523 <code>jwt-bearer</code> grant and no client authentication, and the proxy mints a short-lived access token for that agent. You trust each platform once, by its issuer, and decide with your own policy what each of its agents may do.</p></details>

<p v-pre>要接受赠款，请通过一个 <code>WorkloadGrant</code> 配置，列出你信任的平台。 <code>policy</code> 可调用者收到赠款核实的债权，并返回代理人是否可以得到一个符号。 这个例子让一个释放代理称一个部署工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To accept grants, pass a <code>WorkloadGrant</code> configuration listing the platforms you trust. The <code>policy</code> callable receives the grant's verified claims and returns whether the agent may get a token. This example lets one release agent call a deployment tool:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.experimental.auth import WorkloadGrant&#10;from fastmcp.server.auth import OAuthProxy&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;PLATFORM = "https://agents.example.com"&#10;RELEASE_AGENT = "wimse://agents.example.com/agent/release-bot"&#10;&#10;&#10;def allow_release_agent(claims: dict) -&gt; bool:&#10;    return claims["iss"] == PLATFORM and claims["sub"] == RELEASE_AGENT&#10;&#10;&#10;auth = OAuthProxy(&#10;    upstream_authorization_endpoint="https://accounts.example.com/authorize",&#10;    upstream_token_endpoint="https://accounts.example.com/token",&#10;    upstream_client_id="your-client-id",&#10;    upstream_client_secret="your-client-secret",&#10;    token_verifier=JWTVerifier(&#10;        jwks_uri="https://accounts.example.com/.well-known/jwks.json",&#10;        issuer="https://accounts.example.com",&#10;    ),&#10;    base_url="https://your-server.com",&#10;    workload_grant=WorkloadGrant(&#10;        trusted_issuers=[PLATFORM],&#10;        algorithm="ES256",&#10;        policy=allow_release_agent,&#10;    ),&#10;)&#10;&#10;mcp = FastMCP("Deployments", auth=auth)&#10;&#10;&#10;@mcp.tool&#10;def deploy(version: str) -&gt; str:&#10;    token = get_access_token()&#10;    return f"{token.subject} deployed {version}"</code></pre>

<p v-pre>人们总是像以前一样通过上游供应商签字。 工作量补助和身份证明可以一起启用：补助的 <code>typ</code> 标题决定适用哪一种。 在配置工作量赠款时，代理在其授权服务器元数据中广告 <code>urn:ietf:params:oauth:grant-type:jwt-bearer</code> 赠款类型和 <code>urn:ietf:params:oauth:grant-profile:wag</code> 赠款配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>People keep signing in through the upstream provider as before. Workload grants and identity assertion can be enabled together: the grant's <code>typ</code> header decides which one applies. When workload grants are configured, the proxy advertises the <code>urn:ietf:params:oauth:grant-type:jwt-bearer</code> grant type and the <code>urn:ietf:params:oauth:grant-profile:wag</code> grant profile in its authorization server metadata.</p></details>

**警告**

<p v-pre>没有 <code>policy</code> ，每个受信任的平台的代理人都可以获得一个符号。 由 <code>iss</code> 和 <code>sub</code> 一起识别一个代理，因为一个 <code>sub</code> 只在发布它的平台内是独一无二的，在显示名称时不授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without a <code>policy</code>, every agent of a trusted platform can get a token. Identify an agent by <code>iss</code> and <code>sub</code> together, because a <code>sub</code> is only unique within the platform that issued it, and do not authorize on display names.</p></details>

### 审定赠款

<p v-pre>对于在象征性终点处提供的每项补助金，代理检查：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For each grant presented at the token endpoint, the proxy checks that:</p></details>

<p v-pre>- JOSE头 <code>typ</code> 是 <code>oauth-wag+jwt</code> ;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the JOSE header <code>typ</code> is <code>oauth-wag+jwt</code>;</p></details>

<p v-pre>- <code>iss</code> 索赔是配置的 <code>trusted_issuers</code> 之一;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>iss</code> claim is one of the configured <code>trusted_issuers</code>;</p></details>

<p v-pre>- 签字以发行方的钥匙进行核查，但赠款中从未注明钥匙;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the signature verifies against that issuer's keys, never keys named in the grant;</p></details>

<p v-pre>- <code>aud</code> 主张是这个授权服务器的发行商， <code>issuer</code> 值公布于 <code>/.well-known/oauth-authorization-server</code> ;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>aud</code> claim is this authorization server's issuer, the <code>issuer</code> value published at <code>/.well-known/oauth-authorization-server</code>;</p></details>

<p v-pre>- <code>exp</code> 、 <code>iat</code> 和 <code>nbf</code> 将补助金置于短短的生命周期之内;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>exp</code>, <code>iat</code>, and <code>nbf</code> place the grant within a short lifetime;</p></details>

<p v-pre>- <code>jti</code> 以前从未从同一发行方那里看到过;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>jti</code> has not been seen before from the same issuer; and</p></details>

<p v-pre>- <code>resource</code> 参数，发送时，将这个服务器命名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the <code>resource</code> parameter, when sent, names this server.</p></details>

<p v-pre>签名密钥是从 <code>&#123;issuer&#125;/.well-known/openid-configuration</code> 发现的，文档必须给同一发行方命名。 set <code>jwks_uris</code> 用于在别处发布密钥的平台。 验证假设 <code>RS256</code> 除非你设定 <code>algorithm</code> ，或每个发行方 <code>algorithms</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Signing keys are discovered from <code>&#123;issuer&#125;/.well-known/openid-configuration</code>, and that document must name the same issuer. Set <code>jwks_uris</code> for platforms that publish keys elsewhere. Verification assumes <code>RS256</code> unless you set <code>algorithm</code>, or <code>algorithms</code> per issuer.</p></details>

### 范围

<p v-pre>标志式的瞄准镜分三步决定。 限制是 <code>scopes</code> 在 <code>WorkloadGrant</code> 上，或者服务器自己的范围( <code>valid_scopes</code> ，或者符号验证器在不写时所要求的范围). 由平台设定的赠款 <code>scope</code> 要求可以缩小这一限制。 令牌请求的 <code>scope</code> 参数从剩下的东西中选择，以 <code>invalid_scope</code> 拒绝其他任何要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The scopes a token carries are decided in three steps. The limit is <code>scopes</code> on <code>WorkloadGrant</code>, or the server's own scopes (<code>valid_scopes</code>, or the token verifier's required scopes) when you leave it out. The grant's <code>scope</code> claim, set by the platform, can narrow that limit. The token request's <code>scope</code> parameter picks from what remains, and a request for anything else is refused with <code>invalid_scope</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp.experimental.auth import WorkloadGrant&#10;&#10;workload_grant = WorkloadGrant(&#10;    trusted_issuers=["https://agents.example.com"],&#10;    algorithm="ES256",&#10;    scopes=["deploy:read", "deploy:write"],&#10;)</code></pre>

### 特工的身份

<p v-pre>赠款的 <code>sub</code> 成为了符号的主题，其 <code>iss</code> 被报道为符号的发行方，因此 <code>UserSession</code> ，会话所有权，后台任务使得不同平台的代理者保持了分化。 其它所有权利主张，如代理或工作空间ID，都可以在 <code>workload</code> 权利主张下的工具使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The grant's <code>sub</code> becomes the token's subject, and its <code>iss</code> is reported as the token's issuer, so <code>UserSession</code>, session ownership, and background tasks keep agents of different platforms apart. Every other claim the platform signed, such as an agent or workspace ID, is available to tools under the <code>workload</code> claim:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;mcp = FastMCP("Deployments")&#10;&#10;&#10;@mcp.tool&#10;def calling_agent() -&gt; str:&#10;    token = get_access_token()&#10;    return token.claims["workload"].get("agent_id", token.subject)</code></pre>

<p v-pre>没有发布刷新令牌。 代理商在进入符到期时，在默认5分钟后，会提出新的赠与( <code>access_token_expiry_seconds</code> ). 重复播放保护和撤销是每个过程，与上面的身份断言相同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No refresh token is issued. The agent presents a fresh grant when its access token expires, after 5 minutes by default (<code>access_token_expiry_seconds</code>). Replay protection and revocation are per-process, with the same caveat as identity assertion above.</p></details>

<p v-pre>要调用接受一个 FastMCP 客户端授予的工作量的服务器，请使用 <code>JWTBearerOAuthProvider</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To call a server that accepts workload grants from a FastMCP client, use <code>JWTBearerOAuthProvider</code>.</p></details>

[机器间认证](/mcp/fastmcp/clients/auth/client-credentials)

## 安全

### 钥匙和存储管理

<p v-pre>2.13.0 OAuth 代理机需要JWT签名和存储加密的密码密钥，加上持续存储，以维持有效符符符贯穿服务器重启。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2.13.0 The OAuth proxy requires cryptographic keys for JWT signing and storage encryption, plus persistent storage to maintain valid tokens across server restarts.</p></details>

<p v-pre>默认行为(仅适合开发):在每个平台上， FastMCP 确定性地产生 <code>jwt_signing_key</code> 发件人 <code>upstream_client_secret</code> 使用 HKDF，并存储默认值到您平台数据目录中的加密磁盘存储(来源于 <code>platformdirs</code> ). 只要 <code>upstream_client_secret</code> 不改变，托肯斯就能够幸存服务器重启。 这只适合开发和当地测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default behavior (appropriate for development only): On every platform, FastMCP deterministically derives <code>jwt_signing_key</code> from <code>upstream_client_secret</code> using HKDF, and storage defaults to an encrypted disk store in your platform's data directory (derived from <code>platformdirs</code>). Tokens survive server restarts as long as <code>upstream_client_secret</code> doesn't change. This is only suitable for development and local testing.</p></details>

<p v-pre>用于生产：将以下参数组合在一起：提供一个独特的 <code>jwt_signing_key</code> (用于签名 FastMCP JWTs)，和一个共享的 <code>client_storage</code> 后端(用于存储符). 这两种技术都用于生产部署。 使用网络可访问存储后端如 Redis 或DynamotB，而不是本地磁盘存储。 将您的存储包在 <code>FernetEncryptionWrapper</code> 中，以加密在休息时的敏感 OAuth 符号( 例参见上面的 <code>client_storage</code> 参数文档)。 A字符串 <code>jwt_signing_key</code> 被拉长成一个32字节键，与 PBKDF2，如 <code>jwt_signing_key</code> 参数下所描述。 见 OAuth Token安全存储后端，用于完整的生产设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production: Configure the following parameters together: provide a unique <code>jwt_signing_key</code> (for signing FastMCP JWTs), and a shared <code>client_storage</code> backend (for storing tokens). Both are required for production deployments. Use a network-accessible storage backend like Redis or DynamoDB rather than local disk storage. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest (see the <code>client_storage</code> parameter documentation above for examples). A string <code>jwt_signing_key</code> is stretched into a 32-byte key with PBKDF2, as described under the <code>jwt_signing_key</code> parameter. See OAuth Token Security and Storage Backends for complete production setup.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http) · [存储后端](/mcp/fastmcp/servers/storage-backends)

#### 过期状态清理

<p v-pre>默认文件存储在磁盘上累积过期的条目(授权交易状态，认证代码，上游符，以及JTI映射). FastMCP 在背景中收获它们，因为代理处理 OAuth 流量，最多每小时一次，重启后的第一流清除了之前遗留下来的运行。 没有 TTL 条目(例如 ) DCR客户端注册)未受影响，一个习惯 <code>client_storage</code> 从未被culled:过期即有后端的工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default file store accumulates expired entries on disk (authorization transaction state, auth codes, upstream tokens, and JTI mappings). FastMCP reaps them in the background as the proxy handles OAuth traffic, at most once an hour, and the first flow after a restart clears whatever previous runs left behind. Entries without a TTL (e.g. DCR client registrations) are left untouched, and a custom <code>client_storage</code> is never culled: expiry there is the backend's job.</p></details>

### 令人困惑的副袭击

**引入版本**　2.13.0

<p v-pre>混淆的副攻击使得恶意客户通过欺骗你以身份授权其访问而窃取你的授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A confused deputy attack allows a malicious client to steal your authorization by tricking you into granting it access under your identity.</p></details>

<p v-pre>这里描述的同意和浏览器部分保护在 <code>require_authorization_consent</code> 是 <code>True</code> 或 <code>"remember"</code> 时适用。 设置为 <code>False</code> 或 <code>"external"</code> 两种保护都禁用。 普通上游 OAuth 同意一般批准 FastMCP 共享上游应用，而不是下游 MCP 客户端的交易，因此不会取代这些检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The consent and browser-session protections described here apply when <code>require_authorization_consent</code> is <code>True</code> or <code>"remember"</code>. Setting it to <code>False</code> or <code>"external"</code> disables both protections. Ordinary upstream OAuth consent generally approves FastMCP's shared upstream application, not the downstream MCP client's transaction, so it does not replace these checks.</p></details>

<p v-pre>OAuth 代理通过连接DCR客户端到传统的认证提供者来工作，这意味着多个 MCP 客户端通过单一的上游 OAuth 应用程序连接。 攻击者可以通过注册恶意客户端并使用自己的重定向URI来利用这个共享的应用程序，然后发送一个授权链接。 当点击它时，您的浏览器会通过 OAuth 流—但是由于您可能已经授权了这个 OAuth 应用，提供商可能会自动批准请求。 然后授权码被发送到攻击者的重定向URI而不是合法的客户端，根据你的证书让他们访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy works by bridging DCR clients to traditional auth providers, which means that multiple MCP clients connect through a single upstream OAuth application. An attacker can exploit this shared application by registering a malicious client with their own redirect URI, then sending you an authorization link. When you click it, your browser goes through the OAuth flow—but since you may have already authorized this OAuth app before, the provider might auto-approve the request. The authorization code then gets sent to the attacker's redirect URI instead of a legitimate client, giving them access under your credentials.</p></details>

#### 缓解措施

<p v-pre>FastMCP OAuth 代理用两层保护来防御混淆的副攻击：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's OAuth proxy defends against confused deputy attacks with two layers of protection:</p></details>

<p v-pre>同意屏幕。 在任何授权发生之前，您可以看到一个同意页，显示客户端的细节，重新定向URI，以及请求的瞄准镜。 这样你就可以审查并驳回可疑请求 默认情况下( <code>require_authorization_consent=True</code> )，页面显示在每个流上，这是最强的保护。 设定 <code>require_authorization_consent="remember"</code> 批准一个先前批准的客户端，重新定向URI，以及默默设定回访范围，为UX进行一些保护交易(见下文). 同意机制由CSRF的令牌和加密签名的饼干实施，以防止篡改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Consent screen. Before any authorization happens, you see a consent page showing the client's details, redirect URI, and requested scopes. This gives you the opportunity to review and deny suspicious requests. By default (<code>require_authorization_consent=True</code>), the page is shown on every flow, which is the strongest protection. Setting <code>require_authorization_consent="remember"</code> approves a previously-approved client, redirect URI, and scope set silently on return visits, trading some protection for UX (see below). The consent mechanism is implemented with CSRF tokens and cryptographically signed cookies to prevent tampering.</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/oauth-proxy-consent-screen.png)

<p v-pre>同意页面自动显示您服务器的名称，图标，以及网站的URL，如果可用的话。 这些视觉识别器帮助用户确认他们正在授权正确的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The consent page automatically displays your server's name, icon, and website URL, if available. These visual identifiers help users confirm they're authorizing the correct server.</p></details>

<p v-pre>浏览器-会话绑定。 当您批准同意(或者当一个先前批准的客户端自动批准)时，代理设置了加密签名的cookie，将您的浏览器会话绑定在授权流中。 当身份提供者重新定向到代理机的回调时，代理机会验证这个饼干是否在，并匹配预期的交易。 不同的浏览器——如被攻击者发送授权URL的受害人——不会拥有这种饼干，回调会以403个错误被拒绝。 这可以防止攻击，即使身份提供者跳过先前授权的应用程序的同意页。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Browser-session binding. When you approve consent (or when a previously-approved client auto-approves), the proxy sets a cryptographically signed cookie that binds your browser session to the authorization flow. When the identity provider redirects back to the proxy's callback, the proxy verifies that this cookie is present and matches the expected transaction. A different browser — such as a victim who was sent the authorization URL by an attacker — won't have this cookie, and the callback will be rejected with a 403 error. This prevents the attack even when the identity provider skips the consent page for previously-authorized applications.</p></details>

#### AS- in- the-middle 变体

<p v-pre>相关的攻击甚至与浏览器-会话绑定到位：恶意的 MCP 服务器广告自己的授权服务器，将受害者的浏览器重定向到合法的代理 <code>/authorize</code> 端点。 因为受害者的浏览器携带了事先批准的饼干和新发行的会话约束饼干整个，两层都通过。 辩护是同意促进本身：如果表示同意( <code>require_authorization_consent=True</code> )，受害者会在同意页上看到良性 MCP 服务器的名字——这与他们认为连接的恶意服务器不匹配——并且可以否认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A related attack works even with browser-session binding in place: a malicious MCP server advertises its own authorization server, which redirects the victim's browser into the legitimate proxy's <code>/authorize</code> endpoint. Because the victim's browser carries both the prior-approval cookie and the newly-issued session-binding cookie throughout, both layers pass. The defense is the consent prompt itself: if consent is shown (<code>require_authorization_consent=True</code>), the victim sees the benign MCP server's name on the consent page — which doesn't match the malicious server they thought they were connecting to — and can deny.</p></details>

<p v-pre><code>require_authorization_consent="remember"</code> 添加一个 <code>Sec-Fetch-Site</code> 检查，以保持这条路径安全，以进行合法的返回流量(攻击导航着陆为 <code>cross-site</code> ，并返回到提示)，但这属于浏览器级的heuristic. 为最强防守，请离开 <code>require_authorization_consent=True</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>require_authorization_consent="remember"</code> adds a <code>Sec-Fetch-Site</code> check to keep this path safe for legitimate return flows (the attack navigation lands as <code>cross-site</code> and falls back to the prompt), but this is a browser-level heuristic. For the strongest defense, leave <code>require_authorization_consent=True</code>.</p></details>

<p v-pre>学习更多：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more:</p></details>

<p v-pre>- MCP 安全最佳做法 -- -- 官方规范指导</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP Security Best Practices - Official specification guidance</p></details>

[MCP Security Best Practices](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices#confused-deputy-problem)

<p v-pre>由Den Delimarsky详细介绍</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Confused Deputy Attacks Explained - Detailed walkthrough by Den Delimarsky</p></details>

[Confused Deputy Attacks Explained](https://den.dev/blog/mcp-confused-deputy-api-management/)

### 托肯传球

<p v-pre>当一个中介向下游客户暴露上游的标志时，便发生Token通过，让这些客户冒充中介或获得他们不该得到的服务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token passthrough occurs when an intermediary exposes upstream tokens to downstream clients, allowing those clients to impersonate the intermediary or access services they shouldn't reach.</p></details>

[Token passthrough](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices#token-passthrough)

#### 缓解客户影响

<p v-pre>OAuth 代理的代币工厂建筑设计通过设计防止了这种情况。 MCP 客户端只收到 FastMCP - 发行的JWTs——上游提供商的代币从未寄给客户端。 A FastMCP JWT被瞄准到您的服务器，即使被截取，也不能直接用于访问上游提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth proxy's token factory architecture prevents this by design. MCP clients only ever receive FastMCP-issued JWTs — the upstream provider token is never sent to the client. A FastMCP JWT is scoped to your server and cannot be used to access the upstream provider directly, even if intercepted.</p></details>

#### 调用下游服务

<p v-pre>当您的 MCP 服务器需要代表认证用户调用其他API时，避免直接转发上游的符号——这又重新引入了符号通过问题，指向另一个方向。 相反，使用像 OAuth 2.0 Token Exchange( RFC 8693 )或你的供应商的等价(如Azure's On-Beast-of flow)这样的符牌交换流量，以获得一个新的标注在下游服务上的符牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your MCP server needs to call other APIs on behalf of the authenticated user, avoid forwarding the upstream token directly — this reintroduces the token passthrough problem in the other direction. Instead, use a token exchange flow like OAuth 2.0 Token Exchange (RFC 8693) or your provider's equivalent (such as Azure's On-Behalf-Of flow) to obtain a new token scoped to the downstream service.</p></details>

[OAuth 2.0 Token Exchange (RFC 8693)](https://datatracker.ietf.org/doc/html/rfc8693) · [On-Behalf-Of flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow)

<p v-pre>上游符号通过 <code>get_access_token()</code> 或时间 <code>CurrentAccessToken</code> 依赖，您可以将其作为表示交换的主张。 交换的代币将被范围化到特定的下游服务，并识别您的 MCP 服务器为授权的中间体，在整个链条中保持适当的受众界限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The upstream token is available in your tool functions via <code>get_access_token()</code> or the <code>CurrentAccessToken</code> dependency, which you can use as the assertion for a token exchange. The exchanged token will be scoped to the specific downstream service and identify your MCP server as the authorized intermediary, maintaining proper audience boundaries throughout the chain.</p></details>

## 生产配置

<p v-pre>在生产部署方面，从环境变量中加载敏感证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load sensitive credentials from environment variables:</p></details>

`python`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;# Load secrets from environment variables&#10;auth = GitHubProvider(&#10;    client_id=os.environ.get("GITHUB_CLIENT_ID"),&#10;    client_secret=os.environ.get("GITHUB_CLIENT_SECRET"),&#10;    base_url=os.environ.get("BASE_URL", "https://your-production-server.com")&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)&#10;&#10;@mcp.tool&#10;def protected_tool(data: str) -&gt; str:&#10;    """This tool is now protected by OAuth."""&#10;    return f"Processed: {data}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

<p v-pre>这可以保持清晰的配置，同时将秘密从您的密码库中隐藏出来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This keeps secrets out of your codebase while maintaining explicit configuration.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
