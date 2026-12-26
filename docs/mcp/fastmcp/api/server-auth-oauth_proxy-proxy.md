---
title: "fastmcp.server.auth.oauth_proxy.proxy"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oauth_proxy.proxy

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oauth_proxy-proxy.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-oauth_proxy-proxy)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OAuth 代理提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth Proxy Provider for FastMCP.</p></details>

<p v-pre>这个提供者充当上游 OAuth 授权服务器的透明代用，在当地处理动态客户端注册，同时转发所有其他 OAuth 流。 这使得可以与不支持DCR或限制客户端注册政策的上游提供者进行认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider acts as a transparent proxy to an upstream OAuth Authorization Server, handling Dynamic Client Registration locally while forwarding all other OAuth flows. This enables authentication with upstream providers that don't support DCR or have restricted client registration policies.</p></details>

<p v-pre>主要特点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Key features:</p></details>

<p v-pre>- 上游服务器的授权和标志性终点</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Proxies authorization and token endpoints to upstream server</p></details>

<p v-pre>- 实施具有固定上游证书的本地动态客户登记</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Implements local Dynamic Client Registration with fixed upstream credentials</p></details>

<p v-pre>- 使用上游JWKS验证器号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Validates tokens using upstream JWKS</p></details>

<p v-pre>- 维持最低本地簿记状态</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Maintains minimal local state for bookkeeping</p></details>

<p v-pre>- 与请求相关联的加强记录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enhanced logging with request correlation</p></details>

<p v-pre>此项实施以 OAuth 2.1 规范为基础，设计用于与企业身份提供商的生产。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This implementation is based on the OAuth 2.1 specification and is designed for production use with enterprise identity providers.</p></details>

## 类

### `OAuthProxy`

<p v-pre>OAuth 供应商在代理非DCR境内流离失所者时，提供符合DCR的界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth provider that presents a DCR-compliant interface while proxying to non-DCR IDPs.</p></details>

<p v-pre>目的 - MCP 客户期望 OAuth 提供者支持动态客户注册(DCR)，客户可以动态地自己注册，并获得独特的证书。 大多数企业国内流离失所者(Google, GitHub , Azure AD等)不支持DSR，要求预先注册 OAuth 有固定资质的申请。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Purpose ------- MCP clients expect OAuth providers to support Dynamic Client Registration (DCR), where clients can register themselves dynamically and receive unique credentials. Most enterprise IDPs (Google, GitHub, Azure AD, etc.) don't support DCR and require pre-registered OAuth applications with fixed credentials.</p></details>

<p v-pre>此代理连接到空隙：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This proxy bridges that gap by:</p></details>

<p v-pre>- 向 MCP 客户端提交符合DCR的完整接口 OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Presenting a full DCR-compliant OAuth interface to MCP clients</p></details>

<p v-pre>- 翻译DCR登记申请，以使用预先配置的上游证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Translating DCR registration requests to use pre-configured upstream credentials</p></details>

<p v-pre>- 代用所有 OAuth 流到上游国内流离失所者，并适当翻译</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Proxying all OAuth flows to the upstream IDP with appropriate translations</p></details>

<p v-pre>- 管理两项议定书的国家和安全要求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Managing the state and security requirements of both protocols</p></details>

<p v-pre>架构概览--- 代理在上游提供者维持一个单 OAuth 应用程序注册，同时允许无限的 MCP 客户端进行注册和动态认证。 它执行客户端的完整 OAuth 2.1 +DCR规范，同时翻译为上游供应商所需的任何 OAuth 变体。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Architecture Overview -------------------- The proxy maintains a single OAuth app registration with the upstream provider while allowing unlimited MCP clients to register and authenticate dynamically. It implements the complete OAuth 2.1 + DCR specification for clients while translating to whatever OAuth variant the upstream provider requires.</p></details>

<p v-pre>关键翻译挑战解析---</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Key Translation Challenges Solved ---------------------------------</p></details>

<p v-pre>1. 动态客户注册：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Dynamic Client Registration:</p></details>

<p v-pre>- MCP 客户期望动态注册并获得独特的证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP clients expect to register dynamically and get unique credentials</p></details>

<p v-pre>- 上游境内流离失所者需要预先注册的具有固定资格的应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Upstream IDPs require pre-registered apps with fixed credentials</p></details>

<p v-pre>- 解决办法：接受DCR请求，归还共享的上游证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Solution: Accept DCR requests, return shared upstream credentials</p></details>

<p v-pre>2. 动态重定向 URI:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Dynamic Redirect URIs:</p></details>

<p v-pre>- MCP 客户端使用随机本地主机端口，在会话间变化</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP clients use random localhost ports that change between sessions</p></details>

<p v-pre>- 上游国内流离失所者需要固定的、预先登记的重新定向</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Upstream IDPs require fixed, pre-registered redirect URIs</p></details>

<p v-pre>- 解决方案：使用代理机的固定回调URL，带有上游，转发到客户端的动态URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Solution: Use proxy's fixed callback URL with upstream, forward to client's dynamic URI</p></details>

<p v-pre>3. 授权码映射：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Authorization Code Mapping:</p></details>

<p v-pre>- 上游返回代理重定向URI的代码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Upstream returns codes for the proxy's redirect URI</p></details>

<p v-pre>- 客户端期望自己的重定向URI的代码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Clients expect codes for their own redirect URIs</p></details>

<p v-pre>- 解决方案：交换上游代码服务器侧，向客户端发布新代码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Solution: Exchange upstream code server-side, issue new code to client</p></details>

<p v-pre>4. 状态参数碰撞：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. State Parameter Collision:</p></details>

<p v-pre>- 客户端和代理端都需要通过流保持状态</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Both client and proxy need to maintain state through the flow</p></details>

<p v-pre>- 只有一个状态参数可用于 OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Only one state parameter available in OAuth</p></details>

<p v-pre>- 解决方案：使用交易ID作为上游状态，保存客户端状态</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Solution: Use transaction ID as state with upstream, preserve client's state</p></details>

<p v-pre>5. 托肯管理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Token Management:</p></details>

<p v-pre>- 客户可能期望与上游提供的格式/索赔不同</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Clients may expect different token formats/claims than upstream provides</p></details>

<p v-pre>- 需要跟踪指示牌以撤销和刷新</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Need to track tokens for revocation and refresh</p></details>

<p v-pre>- 解决方案：问题 FastMCP - 签署JWTs并将其JTI图示到存储的上游标志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Solution: Issue FastMCP-signed JWTs and map their JTIs to the stored upstream tokens</p></details>

<p v-pre>OAuth 流执行--</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth Flow Implementation ------------------------</p></details>

<p v-pre>1. 客户注册( DCR):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Client Registration (DCR):</p></details>

<p v-pre>- 接受任何客户登记申请</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Accept any client registration request</p></details>

<p v-pre>- 存储接受动态重定向的代理数据源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Store ProxyDCRClient that accepts dynamic redirect URIs</p></details>

<p v-pre>2. 授权：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Authorization:</p></details>

<p v-pre>- 将交易映射客户端细节存储到代理流程</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Store transaction mapping client details to proxy flow</p></details>

<p v-pre>- 以代理的固定方向调整 URI 向上游方向方向</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Redirect to upstream with proxy's fixed redirect URI</p></details>

<p v-pre>- 使用交易ID作为上游状态参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Use transaction ID as state parameter with upstream</p></details>

<p v-pre>3. 上游回调：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Upstream Callback:</p></details>

<p v-pre>- 交换上层授权码(服务器侧)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Exchange upstream authorization code for tokens (server-side)</p></details>

<p v-pre>- 生成新的授权码，以约束客户端的 PKCE 挑战</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Generate new authorization code bound to client's PKCE challenge</p></details>

<p v-pre>- 重新定向到客户端的原始动态方向</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Redirect to client's original dynamic redirect URI</p></details>

<p v-pre>4. 托肯交换：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Token Exchange:</p></details>

<p v-pre>- 验证客户端的代码和PCE验证器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Validate client's code and PKCE verifier</p></details>

<p v-pre>- FastMCP 由存储的上游标志支撑的存取/更新标志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Issue FastMCP access/refresh tokens backed by the stored upstream tokens</p></details>

<p v-pre>- 清理一次性使用授权码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Clean up one-time use authorization code</p></details>

<p v-pre>5. 脚本刷新：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Token Refresh:</p></details>

<p v-pre>- 向上游转发刷新请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Forward refresh requests to upstream</p></details>

<p v-pre>-如果上游发行新的刷新令牌，则处理符号旋转</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Handle token rotation if upstream issues new refresh token</p></details>

<p v-pre>- 更新本地标志映射</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Update local token mappings</p></details>

<p v-pre>州管理 - 代理通过可插件存储(客户端_存储)维持最低但至关重要的状态：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>State Management --------------- The proxy maintains minimal but crucial state via pluggable storage (client_storage):</p></details>

<p v-pre>-_ 交易_ 商店：客户端内在的主动授权流量</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- _transaction_store: Active authorization flows with client context</p></details>

<p v-pre>-_code_sore:具有PKCE挑战和上游符号的授权码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- _code_store: Authorization codes with PKCE challenges and upstream tokens</p></details>

<p v-pre>-_上游_token_store:上游符号集</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- _upstream_token_store: Upstream token sets</p></details>

<p v-pre>-_jti_mapping_sore:地图 FastMCP 符号 JTIs到上游符号IDs</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- _jti_mapping_store: Maps FastMCP token JTIs to upstream token IDs</p></details>

<p v-pre>-_ refresh_token_sore:刷新符号元数据(按符号散列键)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- _refresh_token_store: Refresh token metadata (keyed by token hash)</p></details>

<p v-pre>所有状态都存储在配置的客户端_存储后端( Redis ，磁盘等)中，允许横向缩放多个实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All state is stored in the configured client_storage backend (Redis, disk, etc.) enabling horizontal scaling across multiple instances.</p></details>

<p v-pre>安全考虑 -</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Security Considerations ----------------------</p></details>

<p v-pre>- 仅用散列储存的刷新符牌(如果存储受损，则进行深度防御)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Refresh tokens stored by hash only (defense in depth if storage compromised)</p></details>

<p v-pre>- PCE 执行端对端(客户端到代理端，代理端到上游端)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- PKCE enforced end-to-end (client to proxy, proxy to upstream)</p></details>

<p v-pre>- 授权码是一次性使用，有效期短</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorization codes are single-use with short expiry</p></details>

<p v-pre>- 交易身份识别是密码随机的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transaction IDs are cryptographically random</p></details>

<p v-pre>-所有状态在使用后被清理以防止重播</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- All state is cleaned up after use to prevent replay</p></details>

<p v-pre>- 向上游提供者派出验证代表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Token validation delegates to upstream provider</p></details>

<p v-pre>提供商兼容性---与任何 OAuth 2.0 供应商合作，支持：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider Compatibility --------------------- Works with any OAuth 2.0 provider that supports:</p></details>

<p v-pre>- 授权码流</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorization code flow</p></details>

<p v-pre>- 固定方向调整 URI(在提供者的应用程序设置中配置)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Fixed redirect URI (configured in provider's app settings)</p></details>

<p v-pre>- 标准符号终点</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Standard token endpoint</p></details>

<p v-pre>处理供应商的具体要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles provider-specific requirements:</p></details>

<p v-pre>- 谷歌：确保最小范围要求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Google: Ensures minimum scope requirements</p></details>

<p v-pre>- GitHub :与 OAuth Apps和 GitHub Apps兼容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- GitHub: Compatible with OAuth Apps and GitHub Apps</p></details>

<p v-pre>- Azure AD:处理租户特定终点</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Azure AD: Handles tenant-specific endpoints</p></details>

<p v-pre>-一般：与任何符合规范的供应商合作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Generic: Works with any spec-compliant provider</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `update_default_scopes`

`python`

<pre v-pre><code>update_default_scopes(self, scopes: list[str]) -&gt; None</code></pre>

<p v-pre>更新向客户端发布并用于DCR/CIMD倒置的默认范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update the default scopes advertised to clients and used for DCR/CIMD fallback.</p></details>

<p v-pre>当现有范围设定在提供者初始化后(例如工具注册扩大所需范围后)确定时使用这种方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this method when the available scope set is determined after provider initialization (e.g., after tool registration widens the required scopes).</p></details>

<p v-pre>更新所有来自范围的内部状态：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This updates all internal state derived from scopes:</p></details>

<p v-pre>- 用于 DCR 客户端注册的默认范围字符串倒置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The default scope string used for DCR client registration fallback</p></details>

<p v-pre>- CIMD管理器的默认和允许的瞄准镜(如果CIMD启用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The CIMD manager's default and allowed scopes (if CIMD is enabled)</p></details>

<p v-pre>- 客户端注册选项默认_镜像和有效_镜像(如果存在注册选项)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The client registration options default_scopes and valid_scopes (if registration options exist)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>scopes</code> :作为默认广告和使用的有效范围新列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code>: The new list of valid scopes to advertise and use as defaults.</p></details>

#### `set_mcp_path`

`python`

<pre v-pre><code>set_mcp_path(self, mcp_path: str | None) -&gt; None</code></pre>

<p v-pre>设定 MCP 端点路径，并创建有正确受众的JWTISSuer.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the MCP endpoint path and create JWTIssuer with correct audience.</p></details>

<p v-pre>这种方法通过 get_routes() 来配置资源 URL 并创建 JWTISSuer。 JWT的观众被设定到全部资源URL(例如 http://localhost:8000/mcp )，以确保符号与这个特定的 MCP 端点绑定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method is called by get_routes() to configure the resource URL and create the JWTIssuer. The JWT audience is set to the full resource URL (e.g., http://localhost:8000/mcp) to ensure tokens are bound to this specific MCP endpoint.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp")</p></details>

#### `jwt_issuer`

`python`

<pre v-pre><code>jwt_issuer(self) -&gt; JWTIssuer</code></pre>

<p v-pre>找JWT发行商确保它已经初始化</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the JWT issuer, ensuring it has been initialized.</p></details>

<p v-pre>JWT 发行器在设置_mcp_ path () 时被称作(通过 get_routes ()) 时创建。 此属性保证了初始化前使用时的明显错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The JWT issuer is created when set_mcp_path() is called (via get_routes()). This property ensures a clear error if used before initialization.</p></details>

#### `token_endpoint_url`

`python`

<pre v-pre><code>token_endpoint_url(self) -&gt; str</code></pre>

<p v-pre>授权服务器元数据中公布的标志性端点 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The token endpoint URL, as advertised in the authorization server metadata.</p></details>

<p v-pre>一种CIMD <code>private_key_jwt</code> 断言作为它的 <code>aud</code> 约束在这个URL上，因此它必须与所广告的 <code>token_endpoint</code> 字节换字节相匹配。 SDK的 <code>build_metadata</code> 通过从 <code>base_url</code> 中剥去任何后端斜线来构建URL，因此这也确实：pydantic 使一个带有后端斜线的光授权 <code>base_url</code> ，否则会期望 <code>aud</code> of <code>https://example.com//token</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A CIMD <code>private_key_jwt</code> assertion is bound to this URL as its <code>aud</code>, so it must match the advertised <code>token_endpoint</code> byte-for-byte. The SDK's <code>build_metadata</code> builds that URL by stripping any trailing slash from <code>base_url</code> first, so this does too: pydantic renders a bare-authority <code>base_url</code> with a trailing slash, which would otherwise expect an <code>aud</code> of <code>https://example.com//token</code>.</p></details>

#### `get_client`

`python`

<pre v-pre><code>get_client(self, client_id: str) -&gt; OAuthClientInformationFull | None</code></pre>

<p v-pre>以身份识别客户信息。 这一般是注册期间向DCR客户端提供的随机ID，而不是上游客户端ID.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get client information by ID. This is generally the random ID provided to the DCR client during registration, not the upstream client ID.</p></details>

<p v-pre>对于未注册的客户端，返回 None(这会引起SDK中的一个错误). CIMD客户端(URL基于客户端的ID)通过边框的在进程内文件缓存进行查询，而不是在DCR客户端商店中坚持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For unregistered clients, returns None (which will raise an error in the SDK). CIMD clients (URL-based client IDs) are looked up through the bounded in-process document cache rather than persisted in the DCR client store.</p></details>

#### `register_client`

`python`

<pre v-pre><code>register_client(self, client_info: OAuthClientInformationFull) -&gt; None</code></pre>

<p v-pre>本地注册客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a client locally</p></details>

<p v-pre>当客户端注册时，我们创建了代理服务器(ProxyDCRClient)，它更宽容验证重定向URI，因为DCR客户端重定向URI很可能是本地主机，或代理境内流离失所者所不知道的。 代理国内流离失所者只知道这个服务器的固定方向调整 URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a client registers, we create a ProxyDCRClient that is more forgiving about validating redirect URIs, since the DCR client's redirect URI will likely be localhost or unknown to the proxied IDP. The proxied IDP only knows about this server's fixed redirect URI.</p></details>

#### `authorize`

`python`

<pre v-pre><code>authorize(self, client: OAuthClientInformationFull, params: AuthorizationParams) -&gt; str</code></pre>

<p v-pre>开始 OAuth 交易和途径通过同意互换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start OAuth transaction and route through consent interstitial.</p></details>

<p v-pre>流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Flow:</p></details>

<p v-pre>1. 验证客户端的资源匹配服务器的资源 URL( 安全检查)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Validate client's resource matches server's resource URL (security check)</p></details>

<p v-pre>2. 将交易与客户详细信息及PKCE(如果转发)存储</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Store transaction with client details and PKCE (if forwarding)</p></details>

<p v-pre>3. 返回本地/ 同意的 URL; 浏览器访问同意优先</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Return local /consent URL; browser visits consent first</p></details>

<p v-pre>4. 同意处理者如果核准/已经核准，则改派到上游综合规划处</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Consent handler redirects to upstream IdP if approved/already approved</p></details>

<p v-pre>如果同意被禁用(要求_授权_同意=虚假或"外部")，跳过同意屏幕，直接方向转向上游的IP. 在"记住"模式下，仍然通过/同意的路由，这样饼干的外观和塞克-法奇-塞特吉丁就可以运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If consent is disabled (require_authorization_consent=False or "external"), skip the consent screen and redirect directly to the upstream IdP. In "remember" mode, still route through /consent so the cookie lookup and Sec-Fetch-Site gating can run.</p></details>

#### `load_authorization_code`

`python`

<pre v-pre><code>load_authorization_code(self, client: OAuthClientInformationFull, authorization_code: str) -&gt; AuthorizationCode | None</code></pre>

<p v-pre>装入授权码进行验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load authorization code for validation.</p></details>

<p v-pre>查一下我们的客户端代码并用PKCE挑战器返回授权码对象进行验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Look up our client code and return authorization code object with PKCE challenge for validation.</p></details>

#### `exchange_authorization_code`

`python`

<pre v-pre><code>exchange_authorization_code(self, client: OAuthClientInformationFull, authorization_code: AuthorizationCode) -&gt; OAuthToken</code></pre>

<p v-pre>FastMCP 的交换授权码 - 发行的令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange authorization code for FastMCP-issued tokens.</p></details>

<p v-pre>执行符号厂模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Implements the token factory pattern:</p></details>

<p v-pre>1. 从存储的授权码中获取上游的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Retrieves upstream tokens from stored authorization code</p></details>

<p v-pre>2. 从上游符号提取用户身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Extracts user identity from upstream token</p></details>

<p v-pre>3. 加密和存储上游代币</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Encrypts and stores upstream tokens</p></details>

<p v-pre>4. FastMCP - 签署的JWT 令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Issues FastMCP-signed JWT tokens</p></details>

<p v-pre>5. 返回 FastMCP 符号( 上游符号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Returns FastMCP tokens (NOT upstream tokens)</p></details>

<p v-pre>PKCE验证由 MCP 框架处理，然后再使用这种方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>PKCE validation is handled by the MCP framework before this method is called.</p></details>

#### `exchange_identity_assertion`

`python`

<pre v-pre><code>exchange_identity_assertion(self, client: OAuthClientInformationFull, params: IdentityAssertionParams) -&gt; OAuthToken</code></pre>

<p v-pre>交换 a SEP -990 ID-JAG 换成一个短命 FastMCP 访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange a SEP-990 ID-JAG for a short-lived FastMCP access token.</p></details>

<p v-pre>验证ID-JAG相对于配置的可信任发行方(签名， <code>iss</code> , <code>aud</code> , <code>exp</code> , <code>typ</code> , <code>sub</code> ，和 <code>jti</code> 重放)，然后薄荷一个自成一体的 FastMCP 访问符，携带声称的对象。 没有发出刷新令牌——客户重新交换新的断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validates the ID-JAG against the configured trusted issuers (signature, <code>iss</code>, <code>aud</code>, <code>exp</code>, <code>typ</code>, <code>sub</code>, and <code>jti</code> replay), then mints a self-contained FastMCP access token carrying the asserted subject. No refresh token is issued — the client re-exchanges a fresh assertion.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>TokenError</code> : <code>invalid_grant</code> 如果断言被拒绝，或者 <code>unsupported_grant_type</code> 如果身份断言没有配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>TokenError</code>: <code>invalid_grant</code> if the assertion is rejected, or <code>unsupported_grant_type</code> if identity assertion is not configured.</p></details>

#### `load_refresh_token`

`python`

<pre v-pre><code>load_refresh_token(self, client: OAuthClientInformationFull, refresh_token: str) -&gt; RefreshToken | None</code></pre>

<p v-pre>从分布式存储中装入刷新符号元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load refresh token metadata from distributed storage.</p></details>

<p v-pre>以符号散列查找并重建刷新托肯对象。 验证该令牌属于请求客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Looks up by token hash and reconstructs the RefreshToken object. Validates that the token belongs to the requesting client.</p></details>

#### `exchange_refresh_token`

`python`

<pre v-pre><code>exchange_refresh_token(self, client: OAuthClientInformationFull, refresh_token: RefreshToken, scopes: list[str]) -&gt; OAuthToken</code></pre>

<p v-pre>交换 FastMCP 刷新令牌用于新 FastMCP 访问令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange FastMCP refresh token for new FastMCP access token.</p></details>

<p v-pre>执行两级刷新：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Implements two-tier refresh:</p></details>

<p v-pre>1. 校验 FastMCP 刷新符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Verify FastMCP refresh token</p></details>

<p v-pre>2. 通过 JTI 映射向上游</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Look up upstream token via JTI mapping</p></details>

<p v-pre>3. 刷新上游代理服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Refresh upstream token with upstream provider</p></details>

<p v-pre>4. 更新存储的上游符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Update stored upstream token</p></details>

<p v-pre>5. 发布新 FastMCP 访问符</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Issue new FastMCP access token</p></details>

<p v-pre>6. 保持相同的 FastMCP 刷新符号(除非上游旋转)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. Keep same FastMCP refresh token (unless upstream rotates)</p></details>

#### `load_access_token`

`python`

<pre v-pre><code>load_access_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>FastMCP JWT通过换上上游符号验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate FastMCP JWT by swapping for upstream token.</p></details>

<p v-pre>此执行令牌互换模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This implements the token swap pattern:</p></details>

<p v-pre>1. 校验 FastMCP JWT 签名(证明这是我们的标志)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Verify FastMCP JWT signature (proves it's our token)</p></details>

<p v-pre>2. 通过 JTI 映射向上游</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Look up upstream token via JTI mapping</p></details>

<p v-pre>3. 解密上游符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Decrypt upstream token</p></details>

<p v-pre>4. 与供应商验证上游代号( GitHub API, JWT 验证等)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Validate upstream token with provider (GitHub API, JWT validation, etc.)</p></details>

<p v-pre>5. 如果上游验证失败，尝试透明刷新</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. If upstream validation fails, attempt transparent refresh</p></details>

<p v-pre>6. 返回上游验证结果</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. Return upstream validation result</p></details>

<p v-pre>FastMCP JWT是一个参考符——所有授权数据都来自通过Token验证器验证上游符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP JWT is a reference token - all authorization data comes from validating the upstream token via the TokenVerifier.</p></details>

#### `revoke_token`

`python`

<pre v-pre><code>revoke_token(self, token: AccessToken | RefreshToken) -&gt; None</code></pre>

<p v-pre>本地撤消令牌，如果支持的话，则使用上游服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Revoke token locally and with upstream server if supported.</p></details>

<p v-pre>对于刷新的令牌，终止赠与，所以同时发布的访问令牌也停止验证( RFC 7009 第2.1节)，然后从本地存储处移除令牌。 补助首先结束，这样，因商店故障中断的撤销可以通过重试完成。 已经旋转的更新的标志仍然标明了赠款的名称，因此取消它也结束了赠款。 对于向取消路径提交的访问符，删除其JTI映射，因此在刷新后，该符符件无法再次验证，而将一个新的上游符牌置于其赠款后面。 <code>load_access_token</code> 的 <code>AccessToken</code> 仅携带上游的符，因此，撤销一个直接撤销上游，但不能将 FastMCP 的符。 对所有符号，如果配置了端点，则尝试上游撤销。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For refresh tokens, ends the grant, so the access tokens issued alongside it stop validating too (RFC 7009 section 2.1), then removes the token from local storage. The grant is ended first so that a revocation interrupted by a store failure can be completed by a retry. A refresh token that was already rotated still names its grant, so revoking it ends the grant as well. For an access token presented to the revocation route, removes its JTI mapping, so the token cannot validate again after a refresh puts a new upstream token behind its grant. An <code>AccessToken</code> from <code>load_access_token</code> carries only the upstream token, so revoking one directly revokes upstream but cannot retire the FastMCP token. For all tokens, attempts upstream revocation if endpoint is configured.</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>与自定义处理器一起获取 OAuth 路由，以更好的错误 UX.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get OAuth routes with custom handlers for better error UX.</p></details>

<p v-pre>这种方法创建了标准 OAuth 路线并取代：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method creates standard OAuth routes and replaces:</p></details>

<p v-pre>- 授权终点：加强对未注册客户端的错误答复</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- /authorize endpoint: Enhanced error responses for unregistered clients</p></details>

<p v-pre>- /token 端点： OAuth 2.1 符合要求的错误代码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- /token endpoint: OAuth 2.1 compliant error codes</p></details>

<p v-pre>-/撤销端点：下游客户所有权，不改变用户身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- /revoke endpoint: Downstream client ownership without changing user identity</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，此用于在元数据中广告资源URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to advertise the resource URL in metadata.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
