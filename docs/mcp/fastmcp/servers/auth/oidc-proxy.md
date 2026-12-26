---
title: "OIDC 代理"
editLink: false
prev: false
next: false
outline: 2
---

# OIDC 代理

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/oidc-proxy.mdx) · [中文站对照](https://fastmcp.cn/servers/auth/oidc-proxy)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>搭桥OIDC供应商与 MCP 认证流无缝合作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bridge OIDC providers to work seamlessly with MCP's authentication flow.</p></details>

**引入版本**　2.12.4

<p v-pre>OIDC代理机可以 FastMCP 服务器与不支持动态客户端注册(DCR)的OIDC供应商进行认证，退出框。 这包括 OAuth 供应商，如：Auth0,Google,Azure,AWS等。 对于确实支持DCR的提供者(如WorkOS AuthKit)，使用 <code>RemoteAuthProvider</code> 代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OIDC proxy enables FastMCP servers to authenticate with OIDC providers that don't support Dynamic Client Registration (DCR) out of the box. This includes OAuth providers like: Auth0, Google, Azure, AWS, etc. For providers that do support DCR (like WorkOS AuthKit), use <code>RemoteAuthProvider</code> instead.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

<p v-pre>OIDC代理基于 <code>OAuthProxy</code> ，因此它拥有盖下所有相同的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OIDC proxy is built upon <code>OAuthProxy</code> so it has all the same functionality under the covers.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 执行情况

### 供应商设置要求

<p v-pre>在使用OIDC代理之前，您需要向您的服务商注册您的应用程序 OAuth :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before using the OIDC proxy, you need to register your application with your OAuth provider:</p></details>

<p v-pre>1. 在提供者的开发者控制台( Auth0 应用程序、 Google 云控制台、 Azure 门户网站等) 注册您的应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Register your application in the provider's developer console (Auth0 Applications, Google Cloud Console, Azure Portal, etc.)</p></details>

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

**警告**

<p v-pre>您与您的提供者配置的重定向 URI 必须与您的 FastMCP 服务器的 URL 和回调路径完全匹配。 如果您在 OIDC 代理中自定义 <code>redirect_path</code> ，请相应地更新您的提供者的重定向 URI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The redirect URI you configure with your provider must exactly match your FastMCP server's URL plus the callback path. If you customize <code>redirect_path</code> in the OIDC proxy, update your provider's redirect URI accordingly.</p></details>

### 基本设置

<p v-pre>以下是如何与任何提供者执行OIDC代理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here's how to implement the OIDC proxy with any provider:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.oidc_proxy import OIDCProxy&#10;&#10;# Create the OIDC proxy&#10;auth = OIDCProxy(&#10;    # Provider's configuration URL&#10;    config_url="https://provider.com/.well-known/openid-configuration",&#10;&#10;    # Your registered app credentials&#10;    client_id="your-client-id",&#10;    client_secret="your-client-secret",&#10;&#10;    # Your FastMCP server's public URL&#10;    base_url="https://your-server.com",&#10;&#10;    # Optional: customize the callback path (default is "/auth/callback")&#10;    # redirect_path="/custom/callback",&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)</code></pre>

### 配置参数

#### OIDCProxy 参数

<p v-pre><code>ParamField body="config_url" type="str" required</code></p>

<p v-pre>您 OAuth 提供者的 OIDC 配置的 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URL of your OAuth provider's OIDC configuration</p></details>

<p v-pre><code>ParamField body="client_id" type="str" required</code></p>

<p v-pre>客户身份从您的注册 OAuth 应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client ID from your registered OAuth application</p></details>

<p v-pre><code>ParamField body="client_secret" type="str | None"</code></p>

<p v-pre>客户端机密，来自您注册的 OAuth 应用程序。 PCE公共客户端可选。 省略时，必须提供 <code>jwt_signing_key</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client secret from your registered OAuth application. Optional for PKCE public clients. When omitted, <code>jwt_signing_key</code> must be provided.</p></details>

<p v-pre><code>ParamField body="base_url" type="AnyHttpUrl | str" required</code></p>

<p v-pre>您的 FastMCP 服务器的公开 URL(例如， <code>https://your-server.com</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Public URL of your FastMCP server (e.g., <code>https://your-server.com</code>)</p></details>

<p v-pre><code>ParamField body="resource_base_url" type="AnyHttpUrl | str | None"</code></p>

<p v-pre>用于保护资源元数据及信使受众的可选公共基础 URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional public base URL for the protected resource metadata and token audience.</p></details>

<p v-pre>当您的 OAuth 回调和操作端点需要生活在一个公共URL下时使用此功能，但受保护的 MCP 资源应该在另一个下发布广告。 FastMCP 仍然会将 MCP 挂载路径(例如 <code>/mcp</code> ) 附加到此基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when your OAuth callbacks and operational endpoints need to live under one public URL, but the protected MCP resource should be advertised under another. FastMCP will still append the MCP mount path (for example, <code>/mcp</code>) to this base URL.</p></details>

<p v-pre><code>ParamField body="strict" type="bool | None"</code></p>

<p v-pre>严格配置验证旗。 当True 时，需要 OIDC 全部强制字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Strict flag for configuration validation. When True, requires all OIDC mandatory fields.</p></details>

<p v-pre><code>ParamField body="audience" type="str | None"</code></p>

<p v-pre>需要的OIDC提供商的观众参数(如Auth0). 这是您的 API 标识符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Audience parameter for OIDC providers that require it (e.g., Auth0). This is typically your API identifier.</p></details>

<p v-pre><code>ParamField body="timeout_seconds" type="int | None" default="10"</code></p>

<p v-pre>HTTP 请求超时秒获取 OIDC 配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>HTTP request timeout in seconds for fetching OIDC configuration</p></details>

<p v-pre><code>ParamField body="token_verifier" type="TokenVerifier | None"</code></p>

<p v-pre></p>

<p v-pre>2.13.1 验证代号的自定义代号验证器。 当提供时， FastMCP 使用您的自定义验证器而不是创建默认 <code>JWTVerifier</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2.13.1 Custom token verifier for validating tokens. When provided, FastMCP uses your custom verifier instead of creating a default <code>JWTVerifier</code>.</p></details>

<p v-pre>无法用 <code>algorithm</code> 或 <code>required_scopes</code> 参数 - 将这些配置在您的核查器上。 核查员的 <code>required_scopes</code> 自动加载并发布广告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cannot be used with <code>algorithm</code> or <code>required_scopes</code> parameters - configure these on your verifier instead. The verifier's <code>required_scopes</code> are automatically loaded and advertised.</p></details>

<p v-pre><code>ParamField body="algorithm" type="str | None"</code></p>

<p v-pre>JWT算法用于符号验证(例如"ES256"). 默认为 <code>RS256</code> . 仅在未提供 <code>token_verifier</code> 时使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JWT algorithm to use for token verification (e.g., "ES256"). Defaults to <code>RS256</code>. Only used when <code>token_verifier</code> is not provided.</p></details>

<p v-pre><code>ParamField body="required_scopes" type="list[str] | None"</code></p>

<p v-pre>OAuth 符号验证范围列表。 授权申请中自动包括这些内容。 仅在未提供 <code>token_verifier</code> 时使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of OAuth scopes for token validation. These are automatically included in authorization requests. Only used when <code>token_verifier</code> is not provided.</p></details>

<p v-pre><code>ParamField body="verify_id_token" type="bool" default="False"</code></p>

<p v-pre></p>

<p v-pre>3.0.1 验证上游OIDC <code>id_token</code> 而不是访问符。 用于发行不透明访问令牌但标准JWTID令牌的提供者。 默认的验证者然后检查ID符的受众与 <code>client_id</code> , <code>required_scopes</code> 执行在 FastMCP - 发行的代币而不是上游代币，因为ID符没有范围要求。 上游访问符仍然被存储，用于给提供者的API打听。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3.0.1 Verify the upstream OIDC <code>id_token</code> instead of the access token. Use this for providers that issue opaque access tokens but standard JWT ID tokens. The default verifier then checks the ID token's audience against <code>client_id</code>, and <code>required_scopes</code> is enforced on FastMCP-issued tokens instead of the upstream token, since ID tokens carry no scope claim. The upstream access token is still stored for calls to the provider's APIs.</p></details>

<p v-pre><code>ParamField body="redirect_path" type="str" default="/auth/callback"</code></p>

<p v-pre>OAuth 回调的路径。 必须与您 OAuth 应用程序中配置的重定向 URI 匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path for OAuth callbacks. Must match the redirect URI configured in your OAuth application</p></details>

<p v-pre><code>ParamField body="allowed_client_redirect_uris" type="list[str] | None"</code></p>

<p v-pre>MCP 客户端允许重定向的URI模式列表。 模式支持通配符(如 <code>"http://localhost:*"</code> , <code>"https://*.example.com/*"</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of allowed redirect URI patterns for MCP clients. Patterns support wildcards (e.g., <code>"http://localhost:*"</code>, <code>"https://*.example.com/*"</code>).</p></details>

<p v-pre>- <code>None</code> (默认): DCR客户端使用注册重定向URI，允许回路端对 MCP 兼容性进行变换。 诸如 <code>javascript:</code> , <code>data:</code> , <code>file:</code> , <code>vbscript:</code> 等不安全浏览器计划被否决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> (default): DCR clients use registered redirect URIs, with loopback ports allowed to vary for MCP compatibility. Unsafe browser schemes such as <code>javascript:</code>, <code>data:</code>, <code>file:</code>, and <code>vbscript:</code> are rejected.</p></details>

<p v-pre>- 空列表 <code>[]</code> : 不允许重定向 URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Empty list <code>[]</code>: No redirect URIs allowed</p></details>

<p v-pre>-自定义列表：只允许匹配模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom list: Only matching patterns allowed</p></details>

<p v-pre>这些模式适用于 MCP 客户端回转方向。 配置上游 OAuth app 单独重定向 URI 与 <code>redirect_path</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These patterns apply to MCP client loopback redirects. Configure the upstream OAuth app redirect URI separately with <code>redirect_path</code>.</p></details>

<p v-pre></p>

<p v-pre><code>ParamField body="valid_scopes" type="list[str] | None"</code></p>

<p v-pre>完整的一组范围客户端被允许请求——完整的一组可用范围(一个超级集 <code>required_scopes</code> ). 这些广告通过 <code>/.well-known</code> 端点(as <code>scopes_supported</code> )向客户发布，并在动态客户注册中执行：一个在这套服务范围外注册的客户被拒绝。 如果未指定，则默认为 <code>required_scopes</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The complete set of scopes clients are allowed to request — the full set of available scopes (a superset of <code>required_scopes</code>). These are advertised to clients through the <code>/.well-known</code> endpoints (as <code>scopes_supported</code>) and enforced at Dynamic Client Registration: a client registering with a scope outside this set is rejected. Defaults to <code>required_scopes</code> from your token verifier if not specified.</p></details>

<p v-pre><code>ParamField body="token_endpoint_auth_method" type="str | None"</code></p>

<p v-pre>Token端点认证方法用于上游 OAuth 服务器。 控制代理在与上游提供者交换授权码和刷新令牌时如何认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token endpoint authentication method for the upstream OAuth server. Controls how the proxy authenticates when exchanging authorization codes and refresh tokens with the upstream provider.</p></details>

<p v-pre>- <code>"client_secret_basic"</code> :在授权头中发送证书(最常见的)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"client_secret_basic"</code>: Send credentials in Authorization header (most common)</p></details>

<p v-pre>- <code>"client_secret_post"</code> :在请求体发送证书(一些提供方要求)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"client_secret_post"</code>: Send credentials in request body (required by some providers)</p></details>

<p v-pre>- <code>"none"</code> :没有认证(面向公共客户)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"none"</code>: No authentication (for public clients)</p></details>

<p v-pre>- <code>None</code> (默认): <code>"client_secret_basic"</code> 当客户端密钥配置， <code>"none"</code> 否则</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> (default): <code>"client_secret_basic"</code> when a client secret is configured, <code>"none"</code> otherwise</p></details>

<p v-pre>如果您的提供者需要特定的认证方法，而默认无效，请设定此操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set this if your provider requires a specific authentication method and the default doesn't work.</p></details>

<p v-pre></p>

<p v-pre><code>ParamField body="jwt_signing_key" type="str | bytes | None"</code></p>

<p v-pre></p>

<p v-pre>2.13.0 秘密曾签 FastMCP JWT 向客户发行的令牌。 <code>bytes</code> 作为-is使用，没有拉伸，因此至少供应32字节的高通密钥材料。 在默认的文件备份客户端存储中，字节也必须解码为UTF-8;使用 <code>secrets.token_urlsafe(32).encode()</code> 而不是原始 <code>secrets.token_bytes()</code> ，或者明确配置 <code>client_storage</code> . 一个字符串被拉长成一个带有PBKDF2(1,000,000迭代)的32字节键，因为一个供给的字符串可能是低内质的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2.13.0 Secret used to sign FastMCP JWT tokens issued to clients. <code>bytes</code> are used as-is, with no stretching, so supply at least 32 bytes of high-entropy key material. With the default file-backed client storage, the bytes must also decode as UTF-8; use <code>secrets.token_urlsafe(32).encode()</code> instead of raw <code>secrets.token_bytes()</code>, or configure <code>client_storage</code> explicitly. A string is stretched into a 32-byte key with PBKDF2 (1,000,000 iterations), since a supplied string may be low-entropy.</p></details>

<p v-pre>默认行为 ( <code>None</code> ):密钥是决定性的，从 <code>client_secret</code> 使用 HKDF 衍生出来的，在每个平台上。 由于衍生物具有决定性，只要 <code>client_secret</code> 不改变，在重启时会生成相同的密钥，因此，在没有任何附加配置的情况下，符号仍然有效。 这种便利使得它只适合发展和局部测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default behavior (<code>None</code>): The key is deterministically derived from <code>client_secret</code> using HKDF, on every platform. Because the derivation is deterministic, the same key is produced across restarts as long as <code>client_secret</code> doesn't change, so tokens remain valid without any extra configuration. This convenience makes it only suitable for development and local testing.</p></details>

<p v-pre>生产：提供一种明示 <code>jwt_signing_key</code> (例如，来自环境变量)，而不是依赖自动生成的密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production: Provide an explicit <code>jwt_signing_key</code> (e.g., from an environment variable) rather than relying on the auto-derived key.</p></details>

<p v-pre><code>ParamField body="client_storage" type="AsyncKeyValue | None"</code></p>

<p v-pre></p>

<p v-pre>2.13.0 持续 OAuth 客户注册和上游代币的存储后端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2.13.0 Storage backend for persisting OAuth client registrations and upstream tokens.</p></details>

<p v-pre>默认行为：加密了您平台的数据目录中的磁盘存储(来源于 <code>platformdirs</code> )，在每个平台上，包括Linux. 加密密钥本身来源于 <code>jwt_signing_key</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default behavior: Encrypted disk store in your platform's data directory (derived from <code>platformdirs</code>), on every platform including Linux. The encryption key is itself derived from <code>jwt_signing_key</code>.</p></details>

<p v-pre>默认情况下，客户端会自动坚持加密磁盘存储，只要文件系统仍然可以访问，就可以在服务器重启后幸存。 这意味着 MCP 客户端只需要注册一次，就可以重新无缝连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, clients are automatically persisted to encrypted disk storage, allowing them to survive server restarts as long as the filesystem remains accessible. This means MCP clients only need to register once and can reconnect seamlessly.</p></details>

<p v-pre>对于多服务器或云部署的生产部署，使用网络可访问存储后端，而不是本地磁盘存储。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时。 可用选项的存储后端。 Name</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with multiple servers or cloud deployments, use a network-accessible storage backend rather than local disk storage. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest. See Storage Backends for available options.</p></details>

[存储后端](/mcp/fastmcp/servers/storage-backends)

<p v-pre>使用内存存储器进行测试(未加密):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Testing with in-memory storage (unencrypted):</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.memory import MemoryStore&#10;&#10;# Use in-memory storage for testing (clients lost on restart)&#10;auth = OIDCProxy(..., client_storage=MemoryStore())</code></pre>

<p v-pre>使用加密 Redis 存储：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Production with encrypted Redis storage:</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;import os&#10;&#10;auth = OIDCProxy(&#10;    ...,&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(host="redis.example.com", port=6379),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)</code></pre>

<p v-pre></p>

<p v-pre><code>ParamField body="require_authorization_consent" type='bool | Literal["remember", "external"]' default="True"</code></p>

<p v-pre>授权请求的同意屏幕行为。 接受 <code>True</code> (默认;总是迅速——最强的保护), <code>"remember"</code> (通过签名的饼干回访时默默同意，由 <code>Sec-Fetch-Site</code> 门锁，以阻止AS-in-the-midle攻击), <code>"external"</code> (与 <code>False</code> 一样的授权路径), 警告被压制，因为操作者声称，对等的保护是外部执行的)，或 <code>False</code> (完全丧失;仅当地/测试)。 关于每种模式和安全权衡的全部细节，见OAuthProxy文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Consent screen behavior for authorization requests. Accepts <code>True</code> (default; always prompt — strongest protection), <code>"remember"</code> (silent consent on return visits via signed cookie, gated by <code>Sec-Fetch-Site</code> to block AS-in-the-middle attacks), <code>"external"</code> (same authorization path as <code>False</code>, but the warning is suppressed because the operator asserts that equivalent protections are enforced externally), or <code>False</code> (disable entirely; local/testing only). See the OAuthProxy documentation for full details on each mode and the security trade-offs.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

<p v-pre><code>False</code> 和 <code>"external"</code> 禁用 FastMCP 的同意和浏览器绑定的检查，减少对混淆副手和中层AS攻击的保护，除非在别处执行等效的检查。 FastMCP 没有提供或核实外部执行。 <code>"remember"</code> 也比默认弱 <code>True</code> ，因为它的跨站点检测是一种浏览器的heuristic.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>False</code> and <code>"external"</code> disable FastMCP's consent and browser-binding checks, reducing protection against confused deputy and AS-in-the-middle attacks unless equivalent checks are enforced elsewhere. FastMCP does not provide or verify external enforcement. <code>"remember"</code> is also weaker than the default <code>True</code>, since its cross-site detection is a browser heuristic.</p></details>

<p v-pre><code>ParamField body="consent_csp_policy" type="str | None" default="None"</code></p>

<p v-pre>同意页的内容安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Content Security Policy for the consent page.</p></details>

<p v-pre>禁用或削弱此政策会减少浏览器对内容注入的保护，除非您的部署提供等效的CSP头; FastMCP 不验证该头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Disabling or weakening this policy reduces browser protections against content injection unless your deployment supplies an equivalent CSP header; FastMCP does not verify that header.</p></details>

<p v-pre>- <code>None</code> (默认):使用含有适当指令的CSP内置政策提交格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>None</code> (default): Uses the built-in CSP policy with appropriate directives for form submission</p></details>

<p v-pre>- 空字符串 <code>""</code> : 完全禁用 CSP(未强制使用元标记)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Empty string <code>""</code>: Disables CSP entirely (no meta tag rendered)</p></details>

<p v-pre>-自定义字符串：将所提供的值作为CSP政策</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom string: Uses the provided value as the CSP policy</p></details>

<p v-pre>这对拥有自己的CSP政策，需要推翻或禁用 FastMCP CSP内置指令的组织有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for organizations that have their own CSP policies and need to override or disable FastMCP's built-in CSP directives.</p></details>

<p v-pre><code>OIDCProxy</code> 也接受 <code>issuer_url</code> , <code>forward_resource</code> , <code>extra_authorize_params</code> , <code>extra_token_params</code> ，符号过期选项， <code>identity_assertion</code> ，含义与 <code>OAuthProxy</code> 相同。 当设定 <code>audience</code> 时，它同时被添加到授权和符号请求中; <code>extra_authorize_params</code> 或 <code>extra_token_params</code> 中的 <code>audience</code> 键优先。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>OIDCProxy</code> also accepts <code>issuer_url</code>, <code>forward_resource</code>, <code>extra_authorize_params</code>, <code>extra_token_params</code>, the token expiry options, and <code>identity_assertion</code>, with the same meaning as on <code>OAuthProxy</code>. When you set <code>audience</code>, it is added to both the authorization and token requests; an <code>audience</code> key in <code>extra_authorize_params</code> or <code>extra_token_params</code> takes precedence.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

### 使用内建供应商

<p v-pre>FastMCP 包括预配置的OIDC提供商共同服务：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP includes pre-configured OIDC providers for common services:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0Provider&#10;&#10;auth = Auth0Provider(&#10;    config_url="https://your-tenant.us.auth0.com/.well-known/openid-configuration",&#10;    client_id="your-auth0-client-id",&#10;    client_secret="your-auth0-client-secret",&#10;    audience="https://your-api-identifier.com",&#10;    base_url="http://localhost:8000"&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)</code></pre>

<p v-pre>现有供应商包括 <code>Auth0Provider</code> , <code>AWSCognitoProvider</code> ，以及 <code>OCIProvider</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Available providers include <code>Auth0Provider</code>, <code>AWSCognitoProvider</code>, and <code>OCIProvider</code>.</p></details>

[Auth0 OAuth 集成](/mcp/fastmcp/integrations/auth0) · [AWS Cognito OAuth 集成](/mcp/fastmcp/integrations/aws-cognito) · [OCI IAM OAuth 集成](/mcp/fastmcp/integrations/oci)

### 范围配置

<p v-pre>OAuth 范围配置为 <code>required_scopes</code> ，可以自动请求您的应用程序需要的权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth scopes are configured with <code>required_scopes</code> to automatically request the permissions your application needs.</p></details>

<p v-pre>代理创建的动态客户端会自动将这些范围纳入其授权请求中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dynamic clients created by the proxy will automatically include these scopes in their authorization requests.</p></details>

## 计算机辅助系统

**引入版本**　3.0.0

<p v-pre>OIDC代理继承了完整CIMD(Client ID元数据文档)的支持 <code>OAuthProxy</code> . 客户端可以使用HTTPS URL作为其 <code>client_id</code> 而不是动态注册，代理端会获取并验证他们的元数据文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OIDC proxy inherits full CIMD (Client ID Metadata Document) support from <code>OAuthProxy</code>. Clients can use HTTPS URLs as their <code>client_id</code> instead of registering dynamically, and the proxy will fetch and validate their metadata document.</p></details>

<p v-pre>关于CIMD如何工作的完整细节，包括私人钥匙JWT认证和安全考虑，参见 OAuth 代理CIMD文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the OAuth Proxy CIMD documentation for complete details on how CIMD works, including private key JWT authentication and security considerations.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

<p v-pre><code>OIDCProxy</code> 提供的CIMD相关参数为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The CIMD-related parameters available on <code>OIDCProxy</code> are:</p></details>

#### CPIMD 参数

<p v-pre><code>ParamField body="enable_cimd" type="bool" default="True"</code></p>

<p v-pre>是否接受 CIMD URL作为客户端识别符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether to accept CIMD URLs as client identifiers.</p></details>

## 生产配置

<p v-pre>在生产部署方面，从环境变量中加载敏感证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load sensitive credentials from environment variables:</p></details>

`python`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0Provider&#10;&#10;# Load secrets from environment variables&#10;auth = Auth0Provider(&#10;    config_url=os.environ.get("AUTH0_CONFIG_URL"),&#10;    client_id=os.environ.get("AUTH0_CLIENT_ID"),&#10;    client_secret=os.environ.get("AUTH0_CLIENT_SECRET"),&#10;    audience=os.environ.get("AUTH0_AUDIENCE"),&#10;    base_url=os.environ.get("BASE_URL", "http://localhost:8000")&#10;)&#10;&#10;mcp = FastMCP(name="My Server", auth=auth)&#10;&#10;@mcp.tool&#10;def protected_tool(data: str) -&gt; str:&#10;    """This tool is now protected by OAuth."""&#10;    return f"Processed: {data}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

<p v-pre>这可以保持清晰的配置，同时将秘密从您的密码库中隐藏出来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This keeps secrets out of your codebase while maintaining explicit configuration.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
