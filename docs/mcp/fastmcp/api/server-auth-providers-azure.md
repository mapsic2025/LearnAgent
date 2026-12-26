---
title: "fastmcp.server.auth.providers.azure"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.azure

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-azure.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-azure)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Azure (微软 Entra) OAuth 供应商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Azure (Microsoft Entra) OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者执行Azure/微软 Entra ID OAuth 认证时使用 OAuth 非 DCR OAuth 流量的代理模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider implements Azure/Microsoft Entra ID OAuth authentication using the OAuth Proxy pattern for non-DCR OAuth flows.</p></details>

## 函数

### `EntraOBOToken`

`python`

<pre v-pre><code>EntraOBOToken(scopes: list[str]) -&gt; str</code></pre>

<p v-pre>通过OBO将用户的Entra令牌交换为下游API令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange the user's Entra token for a downstream API token via OBO.</p></details>

<p v-pre>此依赖性执行一个 Microsoft Entra On-Bealf-Of (OBO) 的符号交换，允许您的 MCP 服务器代表认证用户调用下游API(如 Microsoft Graph).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This dependency performs a Microsoft Entra On-Behalf-Of (OBO) token exchange, allowing your MCP server to call downstream APIs (like Microsoft Graph) on behalf of the authenticated user.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>scopes</code> :请求下游API的范围。 对于微软图，使用范围如[https\ graph.microsoft.com/Mail.Read]或[https\://graph.microsoft.com/.default].</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code>: The scopes to request for the downstream API. For Microsoft Graph, use scopes like ["https\://graph.microsoft.com/Mail.Read"] or ["https\://graph.microsoft.com/.default"].</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 解决下游API访问符字符串的依赖性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A dependency that resolves to the downstream API access token string</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ImportError</code> :如果fastmcp[azure]没有安装</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ImportError</code>: If fastmcp[azure] is not installed</p></details>

<p v-pre>- <code>RuntimeError</code> :如果没有访问令牌，提供者不是Azure，或者OBO交换失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If no access token is available, provider is not Azure, or OBO exchange fails</p></details>

## 类

### `AzureProvider`

<p v-pre>Azure (微软 Entra) OAuth 供应商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Azure (Microsoft Entra) OAuth provider for FastMCP.</p></details>

<p v-pre>此提供者使用 OAuth 代理模式执行Azure/微软 Entra ID认证。 它根据租户的配置，支持组织账户和个人微软账户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider implements Azure/Microsoft Entra ID authentication using the OAuth Proxy pattern. It supports both organizational accounts and personal Microsoft accounts depending on the tenant configuration.</p></details>

<p v-pre>范围处理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scope Handling:</p></details>

<p v-pre>- 需要_ scopes: 提供未加封的瞄准镜名称(如 ["读","写"]) → 初始化期间自动加有标识符_uri) → 在所有符号上验证并发布给客户 MCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- required_scopes: Provide unprefixed scope names (e.g., ["read", "write"]) → Automatically prefixed with identifier_uri during initialization → Validated on all tokens and advertised to MCP clients</p></details>

<p v-pre>- 附加_ 授权_ 镜像：提供完整格式(如 [“ 用户。阅读 ”) ~不前缀、不验证、不向客户发布广告 ~ 用于请求 Microsoft Graph 或其他上游 API 权限</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- additional_authorize_scopes: Provide full format (e.g., ["User.Read"]) → NOT prefixed, NOT validated, NOT advertised to clients → Used to request Microsoft Graph or other upstream API permissions</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- OAuth 代理给 Azure/微软身份平台</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuth proxy to Azure/Microsoft identity platform</p></details>

<p v-pre>- 利用租赁商和JWKS进行JWT验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JWT validation using tenant issuer and JWKS</p></details>

<p v-pre>- 支持租户配置：特定租户身份、“组织”或“消费者”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Supports tenant configurations: specific tenant ID, "organizations", or "consumers"</p></details>

<p v-pre>- 单一提供者中自定义API范围和微软图形范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom API scopes and Microsoft Graph scopes in a single provider</p></details>

<p v-pre>设置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Setup:</p></details>

<p v-pre>1. 在 Azure 门户网站创建 App 注册</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Create an App registration in Azure Portal</p></details>

<p v-pre>2. 配置 Web 平台重定向 URI: http://localhost:8000/auth/callback (或您的自定义路径)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Configure Web platform redirect URI: http://localhost:8000/auth/callback (or your custom path)</p></details>

<p v-pre>3. 在“ 执行 API ” 下添加应用程序 ID URI( 默认为 api://&#123;client_ id&#125;)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Add an Application ID URI under "Expose an API" (defaults to api://&#123;client_id&#125;)</p></details>

<p v-pre>4. 在“ API ” 下添加自定义范围(如“ 读 ” 、“ 写 ” )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Add custom scopes (e.g., "read", "write") under "Expose an API"</p></details>

<p v-pre>5. 将访问令牌版本设置为 App 运算表中的 2: "requested AccessTokenVersion": 2</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Set access token version to 2 in the App manifest: "requestedAccessTokenVersion": 2</p></details>

<p v-pre>6. 创建客户端秘密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. Create a client secret</p></details>

<p v-pre>7. 获取应用程序(客户)ID、目录(租户)ID和客户端秘密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>7. Get Application (client) ID, Directory (tenant) ID, and client secret</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_b2c`

`python`

<pre v-pre><code>from_b2c(cls, **kwargs: Any) -&gt; AzureProvider</code></pre>

<p v-pre>为 Azure AD B2C 创建 Azure Provider 预配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an AzureProvider pre-configured for Azure AD B2C.</p></details>

<p v-pre>衍生权威主机，租户路径，以及来自 <code>tenant_name</code> 和 <code>policy_name</code> 的识别URI，然后代表标准构建者。 返回一个平原 <code>AzureProvider</code> 实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Derives authority host, tenant path, and identifier URI from <code>tenant_name</code> and <code>policy_name</code>, then delegates to the standard constructor. Returns a plain <code>AzureProvider</code> instance.</p></details>

<p v-pre>B2C发行商验证默认被禁用( <code>token_issuer=None</code> )，因为B2C发行商嵌入了租户GUID. 发出一个明文 <code>token_issuer</code> 字符串，一旦你知道真正的 <code>iss</code> 值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>B2C issuer validation is disabled by default (<code>token_issuer=None</code>) because B2C issuers embed the tenant GUID. Pass an explicit <code>token_issuer</code> string once you know the real <code>iss</code> value.</p></details>

<p v-pre>Azure AD B2C不支持OBO. 互联网档案馆的存檔，存档日期2013-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Azure AD B2C does not support OBO.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>tenant_name</code> :没有 <code>.onmicrosoft.com</code> 的B2C租户名称(例如。 <code>"mytenant"</code>).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tenant_name</code>: Short B2C tenant name without <code>.onmicrosoft.com</code> (e.g. <code>"mytenant"</code>).</p></details>

<p v-pre>- <code>policy_name</code> :用户流或自定义政策名称(例如。 <code>"B2C_1_susi"</code>).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>policy_name</code>: User-flow or custom-policy name (e.g. <code>"B2C_1_susi"</code>).</p></details>

<p v-pre>- <code>client_id</code> :B2C应用注册的应用程序(客户)ID.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: Application (client) ID from the B2C app registration.</p></details>

<p v-pre>- <code>client_secret</code> :B2C应用注册的客户秘密。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_secret</code>: Client secret from the B2C app registration.</p></details>

<p v-pre>- <code>required_scopes</code> :自定义API范围名称，不设前缀(例如。 <code>["mcp-access"]</code>).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>required_scopes</code>: Custom API scope names without prefix (e.g. <code>["mcp-access"]</code>).</p></details>

<p v-pre>- <code>base_url</code> :此服务器的公共基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>base_url</code>: Public base URL of this server.</p></details>

<p v-pre>- <code>custom_domain</code> :B2C权威的自定义域(如。 <code>"auth.mycompany.com"</code>). 默认为 <code>&#123;tenant_name&#125;.b2clogin.com</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>custom_domain</code>: Custom domain for the B2C authority (e.g. <code>"auth.mycompany.com"</code>). Defaults to <code>&#123;tenant_name&#125;.b2clogin.com</code>.</p></details>

<p v-pre>- <code>identifier_uri</code> :应用程序ID URI. 默认为 <code>https\://&#123;tenant_name&#125;.onmicrosoft.com/&#123;client_id&#125;</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>identifier_uri</code>: Application ID URI. Defaults to <code>https\://&#123;tenant_name&#125;.onmicrosoft.com/&#123;client_id&#125;</code>.</p></details>

<p v-pre>- <code>token_issuer</code> :预期 <code>iss</code> 索赔。 <code>None</code> (默认) 禁用发行器验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_issuer</code>: Expected <code>iss</code> claim. <code>None</code> (default) disables issuer validation.</p></details>

<p v-pre>- <code>kwargs</code> :转会至 <code>AzureProvider.__init__</code> . <code>extra_authorize_params</code> 默认为 <code>&#123;&#125;</code> 这里，而不是账户的拾取器的快捷，因为 B2C 用户只流支持 <code>prompt=login</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: Forwarded to <code>AzureProvider.__init__</code>. <code>extra_authorize_params</code> defaults to <code>&#123;&#125;</code> here rather than to the account-picker prompt, because B2C user flows only support <code>prompt=login</code>.</p></details>

#### `authorize`

`python`

<pre v-pre><code>authorize(self, client: OAuthClientInformationFull, params: AuthorizationParams) -&gt; str</code></pre>

<p v-pre>开始 OAuth 交易并重定向到Azure AD.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start OAuth transaction and redirect to Azure AD.</p></details>

<p v-pre>覆盖父公司授权方法过滤“ 资源” 参数，而Azure AD v2.0 端点不支持此方法。 v2.0端点使用范围来确定资源/观众，而不是单独的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override parent's authorize method to filter out the 'resource' parameter which is not supported by Azure AD v2.0 endpoints. The v2.0 endpoints use scopes to determine the resource/audience instead of a separate parameter.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client</code> : OAuth 客户信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: OAuth client information</p></details>

<p v-pre>- <code>params</code> :客户端的授权参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>params</code>: Authorization parameters from the client</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- URL 将用户重定向到：本地同意屏幕</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- URL to redirect the user to: the local consent screen when consent is</p></details>

<p v-pre>- 启用，否则Azure AD授权 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- enabled, otherwise the Azure AD authorization URL.</p></details>

#### `get_obo_credential`

`python`

<pre v-pre><code>get_obo_credential(self, user_assertion: str) -&gt; OnBehalfOfCredential</code></pre>

<p v-pre>获取一个缓存或新的 OnBealfOf Credititive 用于OBO 的代币交换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a cached or new OnBehalfOfCredential for OBO token exchange.</p></details>

<p v-pre>身份证明通过用户断言来缓存，因此当同一用户调用多个具有相同范围的工具时，Azure SDK的内部符号缓存可以避免冗余的OBO交换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Credentials are cached by user assertion so the Azure SDK's internal token cache can avoid redundant OBO exchanges when the same user calls multiple tools with the same scopes.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>user_assertion</code> :用户通过OBO交换的存取符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>user_assertion</code>: The user's access token to exchange via OBO.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 已配置 OnBealfOfCreditive 准备接听_token() 调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A configured OnBehalfOfCredential ready for get_token() calls.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>NotImplementedError</code> :如果OBO没有支持(例如。 Azure AD B2C)，美国著名著名女演员。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>NotImplementedError</code>: If OBO is not supported (e.g. Azure AD B2C).</p></details>

<p v-pre>- <code>ImportError</code> :如果未安装azure-dentity(需要steatmcp[azure]).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ImportError</code>: If azure-identity is not installed (requires fastmcp[azure]).</p></details>

#### `close_obo_credentials`

`python`

<pre v-pre><code>close_obo_credentials(self) -&gt; None</code></pre>

<p v-pre>关闭所有缓存的 OBO 证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Close all cached OBO credentials.</p></details>

### `AzureJWTVerifier`

<p v-pre>JWT验证器为Azure AD / Microsoft Entra ID预配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JWT verifier pre-configured for Azure AD / Microsoft Entra ID.</p></details>

<p v-pre>自动配置 JWKS URI，发行者，观众，以及范围处理从您的 Azure 应用程序注册细节中获取。 设计对象为管理身份和其他仅用于代号验证的假想，其中Azure Provider的全 OAuth 代理不需要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auto-configures JWKS URI, issuer, audience, and scope handling from your Azure app registration details. Designed for Managed Identity and other token-verification-only scenarios where AzureProvider's full OAuth proxy isn't needed.</p></details>

<p v-pre>自动处理 Azure 的瞄准格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles Azure's scope format automatically:</p></details>

<p v-pre>- 使用短式范围验证器(Azure在 <code>scp</code> 索赔中所作)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Validates tokens using short-form scopes (what Azure puts in <code>scp</code> claims)</p></details>

<p v-pre>- 广告在 OAuth 元数据中全URI范围(客户端需要要求什么)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Advertises full-URI scopes in OAuth metadata (what clients need to request)</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 fastmcp.server.auts 导入远程 Provider从 fastmcp.server.auth.provider.azure从 pydantic 导入 AnyHttpUrl 导入 AzureJWTVerifier</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp.server.auth import RemoteAuthProvider from fastmcp.server.auth.providers.azure import AzureJWTVerifier from pydantic import AnyHttpUrl</p></details>

<p v-pre>验证器= AzureJWT验证器(客户端_id="你的客户端-id"，租户_id="你的租户-id"，需要_scopes=['access_as_user'],),</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>verifier = AzureJWTVerifier( client_id="your-client-id", tenant_id="your-tenant-id", required_scopes=["access_as_user"], )</p></details>

<p v-pre>uth = 远程认证提供( 指示_ 验证 = 验证，授权_ 服务器 = [ AnyHttpUrl (" https://login.microsoftonline.com/your-tenant-id/v2.0" )]，碱基_ url=" https://my-server.com", )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>auth = RemoteAuthProvider( token_verifier=verifier, authorization_servers=[ AnyHttpUrl("https://login.microsoftonline.com/your-tenant-id/v2.0") ], base_url="https://my-server.com", )</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `scopes_supported`

`python`

<pre v-pre><code>scopes_supported(self) -&gt; list[str]</code></pre>

<p v-pre>返回带有 Azure URI前缀的瞄准镜，用于 OAuth 元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return scopes with Azure URI prefix for OAuth metadata.</p></details>

<p v-pre>Azure令牌在 <code>scp</code> 索赔中包含短式范围(如 <code>read</code> )，但客户端必须请求从Azure授权终点处获得全URI范围(如 <code>api://client-id/read</code> ). 此属性返回 OAuth 元数据的完整- URI 格式，而 <code>required_scopes</code> 保留了用于符号验证的短表格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Azure tokens contain short-form scopes (e.g., <code>read</code>) in the <code>scp</code> claim, but clients must request full URI scopes (e.g., <code>api://client-id/read</code>) from the Azure authorization endpoint. This property returns the full-URI form for OAuth metadata while <code>required_scopes</code> retains the short form for token validation.</p></details>

#### `get_challenge_scopes`

`python`

<pre v-pre><code>get_challenge_scopes(self, required_scopes: list[str] | None = None) -&gt; list[str]</code></pre>

<p v-pre>预先设定 Azure 授权的有效验证范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefix any effective validation scopes for Azure authorization.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
