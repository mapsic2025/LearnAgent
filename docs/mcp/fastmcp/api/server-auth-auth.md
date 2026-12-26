---
title: "fastmcp.server.auth.auth"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.auth

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-auth.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-auth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API参考sitemcp.server.auth.auth 模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.auth.auth module.</p></details>

## 类

### `AccessToken`

<p v-pre>包括JWT所有索赔的AccessToken。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AccessToken that includes all JWT claims.</p></details>

### `TokenHandler`

<p v-pre>返回 MCP 的 TokenHandler - 符合规定的错误响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>TokenHandler that returns MCP-compliant error responses.</p></details>

<p v-pre>这个处理器处理两个SDK问题：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This handler addresses two SDK issues:</p></details>

<p v-pre>1. 错误代码：SDK返回 <code>unauthorized_client</code> ，用于客户端认证失败，但 RFC 6749 节5.2要求 <code>invalid_client</code> 与HTTP 401. 这种区分对于客户重新注册行为很重要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Error code: The SDK returns <code>unauthorized_client</code> for client authentication failures, but RFC 6749 Section 5.2 requires <code>invalid_client</code> with HTTP 401. This distinction matters for client re-registration behavior.</p></details>

<p v-pre>2. 状态代码：SDK返回 HTTP 400 的所有符号错误包括 <code>invalid_grant</code> (过期/无效符号). 然而， MCP spec要求："无效或过期的符号 MUST 收到HTTP 401响应".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Status code: The SDK returns HTTP 400 for all token errors including <code>invalid_grant</code> (expired/invalid tokens). However, the MCP spec requires: "Invalid or expired tokens MUST receive a HTTP 401 response."</p></details>

<p v-pre>此处理器会转换响应，使之符合 OAuth 2.1 和 MCP 的规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This handler transforms responses to be compliant with both OAuth 2.1 and MCP specs.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `handle`

`python`

<pre v-pre><code>handle(self, request: Any)</code></pre>

<p v-pre>包置 SDK 手柄( ) 并转换 authn 错误反应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrap SDK handle() and transform auth error responses.</p></details>

<p v-pre>SEP -990 jwt-career(ID-JAG)的赠款是在这里而不是由SDK(SDK)发出的。 SDK需要保密客户端(一个存储客户端_机密)，然后才能拨打 <code>exchange_identity_assertion</code> . FastMCP OAuth - 代理客户端总是公开的( <code>token_endpoint_auth_method="none"</code> ，没有存储的秘密)，在代理信任模式中，ID-JAG——针对一个可信赖的发行者验证——是权威的授予，而不是每个客户端的秘密。 所以当身份证明被允许时我们验证客户端并亲自发送赠款而不以SDK的保密为先决条件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The SEP-990 jwt-bearer (ID-JAG) grant is dispatched here rather than by the SDK. The SDK requires a confidential client (a stored client_secret) before it will call <code>exchange_identity_assertion</code>. FastMCP OAuth-proxy clients are always public (<code>token_endpoint_auth_method="none"</code>, no stored secret), and in the proxy trust model the ID-JAG — validated against a trusted issuer — is the authoritative grant, not a per-client secret. So when identity assertion is enabled we authenticate the client and dispatch the grant ourselves, without the SDK's confidential precondition.</p></details>

### `PrivateKeyJWTClientAuthenticator`

<p v-pre>客户端认证器，为CIMD客户端提供私人_key_jwt支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client authenticator with private_key_jwt support for CIMD clients.</p></details>

<p v-pre>扩展 SDK 客户端认证器，以添加对此选项的支持 <code>private_key_jwt</code> 认证方法 RFC 7523 . 这对使用不对称密钥进行认证的 CIMD( 计算机ID 元数据文档) 客户端来说是需要的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extends the SDK's ClientAuthenticator to add support for the <code>private_key_jwt</code> authentication method per RFC 7523. This is required for CIMD (Client ID Metadata Document) clients that use asymmetric keys for authentication.</p></details>

<p v-pre>鉴定人：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The authenticator:</p></details>

<p v-pre>1. SDK代表为标准方法(客户_机密_基本，客户_机密_张贴，无)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Delegates to SDK for standard methods (client_secret_basic, client_secret_post, none)</p></details>

<p v-pre>2. 为 CIMD 客户端添加私钥_ jwt 处理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Adds private_key_jwt handling for CIMD clients</p></details>

<p v-pre>3. 校验JWT针对客户端的JWKS的断言</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Validates JWT assertions against client's JWKS</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `authenticate_request`

`python`

<pre v-pre><code>authenticate_request(self, request: Request) -&gt; OAuthClientInformationFull</code></pre>

<p v-pre>从 HTTP 请求中认证客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authenticate a client from an HTTP request.</p></details>

<p v-pre>扩展SDK认证，支持私人_key_jwt为CIMD客户端。 SDK的代表为客户端_secret_basic(认证头)和客户端_secret_post(形式机构)认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extends SDK authentication to support private_key_jwt for CIMD clients. Delegates to SDK for client_secret_basic (Authorization header) and client_secret_post (form body) authentication.</p></details>

### `AuthProvider`

<p v-pre>全部基础类 FastMCP 认证提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for all FastMCP authentication providers.</p></details>

<p v-pre>这个类为所有认证提供者提供了一个统一的接口，无论是简单的符号验证器还是完整的 OAuth 授权服务器。 所有提供者必须能够验证器号，并且可以选择提供自定义认证路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class provides a unified interface for all authentication providers, whether they are simple token verifiers or full OAuth authorization servers. All providers must be able to verify tokens and can optionally provide custom authentication routes.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证无记名符号，如果有效，则返回访问信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a bearer token and return access info if valid.</p></details>

<p v-pre>所有认证提供者都必须执行符号验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All auth providers must implement token verification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :用于验证的符号串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The token string to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- AccessToken 对象，如果有效，如果无效或过期，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken object if valid, None if invalid or expired</p></details>

#### `scopes_supported`

`python`

<pre v-pre><code>scopes_supported(self) -&gt; list[str]</code></pre>

<p v-pre>受保护资源元数据中公布的范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes advertised in protected resource metadata.</p></details>

#### `challenge_scopes`

`python`

<pre v-pre><code>challenge_scopes(self) -&gt; list[str]</code></pre>

<p v-pre>客户必须请求访问此资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes clients must request to access this resource.</p></details>

#### `get_challenge_scopes`

`python`

<pre v-pre><code>get_challenge_scopes(self, required_scopes: list[str] | None = None) -&gt; list[str]</code></pre>

<p v-pre>选择范围 a <code>WWW-Authenticate</code> 挑战要求客户端请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Select the scopes a <code>WWW-Authenticate</code> challenge asks clients to request.</p></details>

<p v-pre>调用时没有为服务器全程挑战设置参数，该参数默认为 <code>required_scopes</code> . 覆盖此方法，用于翻译使用不同格式的授权服务器的瞄准镜，或者请求在前面设置可选瞄准镜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Called without arguments for the server-wide challenge, which defaults to <code>required_scopes</code>. Override this method to translate scopes for an authorization server that uses a different format, or to request optional scopes up front.</p></details>

#### `set_mcp_path`

`python`

<pre v-pre><code>set_mcp_path(self, mcp_path: str | None) -&gt; None</code></pre>

<p v-pre>设置 MCP 端点路径并计算资源 URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the MCP endpoint path and compute resource URL.</p></details>

<p v-pre>这种方法通过 get_routes() 来配置在创建路由前的预期资源 URL。 子类可以进行超载，以进行附加初始化，这取决于对 MCP 端点路径的了解。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method is called by get_routes() to configure the expected resource URL before route creation. Subclasses can override to perform additional initialization that depends on knowing the MCP endpoint path.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp")</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>获取此认证提供者的所有路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get all routes for this authentication provider.</p></details>

<p v-pre>这包括著名的发现路线和作业路线。 每个供应商都负责创建其需要的任何路线：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This includes both well-known discovery routes and operational routes. Each provider is responsible for creating whatever routes it needs:</p></details>

<p v-pre>- 托肯验证器：通常没有路径(默认执行)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- TokenVerifier: typically no routes (default implementation)</p></details>

<p v-pre>- 远程提供：受保护的资源元数据路由</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- RemoteAuthProvider: protected resource metadata routes</p></details>

<p v-pre>- OAuth 提供：完全 OAuth 授权服务器路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuthProvider: full OAuth authorization server routes</p></details>

<p v-pre>-自定义提供者：他们需要的路线</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom providers: whatever routes they need</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，此方法用于在元数据中广告资源URL，但提供者不创建实际的 MCP 端点路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to advertise the resource URL in metadata, but the provider does not create the actual MCP endpoint route.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-该供应商的所有路线列表(不包括 MCP 端点本身)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of all routes for this provider (excluding the MCP endpoint itself)</p></details>

#### `get_well_known_routes`

`python`

<pre v-pre><code>get_well_known_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>为这个认证提供商获取著名的发现路线。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get well-known discovery routes for this authentication provider.</p></details>

<p v-pre>这是一种用于过滤的实用方法，它得到_路由() 返回的只是已知的发现路径(那些以 /. well- name/ 开头的路径)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is a utility method that filters get_routes() to return only well-known discovery routes (those starting with /.well-known/).</p></details>

<p v-pre>众所周知的路线提供 OAuth 元数据和发现端点，客户用来发现认证能力。 这些路线应挂在应用程序的根部，以遵守 RFC 8414 和 RFC 9728 .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Well-known routes provide OAuth metadata and discovery endpoints that clients use to discover authentication capabilities. These routes should be mounted at the root level of the application to comply with RFC 8414 and RFC 9728.</p></details>

<p v-pre>常见的知名路线：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Common well-known routes:</p></details>

<p v-pre>- /. 熟知/oaut- 授权服务器(授权服务器元数据)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- /.well-known/oauth-authorization-server (authorization server metadata)</p></details>

<p v-pre>- /. 众所周知/已受保护的资源/*(受保护的资源元数据)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- /.well-known/oauth-protected-resource/* (protected resource metadata)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，用于构造路径范围众所周知的URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to construct path-scoped well-known URLs.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 知名发现路线清单(典型的是在根部一级挂载)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of well-known discovery routes (typically mounted at root level)</p></details>

#### `get_middleware`

`python`

<pre v-pre><code>get_middleware(self) -&gt; list</code></pre>

<p v-pre>为此认证提供者获取 HTTP 应用程序级别中端软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get HTTP application-level middleware for this auth provider.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- Starlette 适用于 HTTP app 的中件例列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of Starlette Middleware instances to apply to the HTTP app</p></details>

### `TokenVerificationError`

<p v-pre>由于无法进行核查，无法确定数据是否有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token validity could not be determined because verification was unavailable.</p></details>

<p v-pre>验证人应当针对诸如上游服务中断或传输错误等操作故障提出这一论点。 回归 <code>None</code> 仍保留给被实际认定无效或不可接受的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verifiers should raise this for operational failures such as an upstream service outage or transport error. Returning <code>None</code> remains reserved for credentials that were actually determined to be invalid or unacceptable.</p></details>

### `TokenVerifier`

<p v-pre>符号验证器(Resource Servers)的基础类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for token verifiers (Resource Servers).</p></details>

<p v-pre>此类提供没有 OAuth 服务器功能的符号验证能力。 托肯验证员通常不提供默认的认证路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class provides token verification capability without OAuth server functionality. Token verifiers typically don't provide authentication routes by default.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证无记名符号，如果有效，则返回访问信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a bearer token and return access info if valid.</p></details>

### `RemoteAuthProvider`

<p v-pre>用于验证已知授权服务器上的令牌的资源服务器的认证提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication provider for resource servers that verify tokens from known authorization servers.</p></details>

<p v-pre>这个提供者由一个拥有授权服务器元数据的Token验证器组成，以创建标准化 OAuth 2.0 保护资源端点( RFC 9728 ). 完美为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider composes a TokenVerifier with authorization server metadata to create standardized OAuth 2.0 Protected Resource endpoints (RFC 9728). Perfect for:</p></details>

<p v-pre>- 与已知发行商进行联合WT核查</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JWT verification with known issuers</p></details>

<p v-pre>- 远程代币内向回顾服务</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Remote token introspection services</p></details>

<p v-pre>- 任何知道其标志来源的资源服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Any resource server that knows where its tokens come from</p></details>

<p v-pre>当您有符号验证逻辑并想要给发布有效符号的授权服务器做广告时使用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you have token verification logic and want to advertise the authorization servers that issue valid tokens.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `scopes_supported`

`python`

<pre v-pre><code>scopes_supported(self) -&gt; list[str]</code></pre>

<p v-pre>受保护资源元数据中公布的范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes advertised in protected resource metadata.</p></details>

#### `get_challenge_scopes`

`python`

<pre v-pre><code>get_challenge_scopes(self, required_scopes: list[str] | None = None) -&gt; list[str]</code></pre>

<p v-pre>翻译授权服务器的有效验证范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Translate effective validation scopes for the authorization server.</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>使用配置的符号验证器验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify token using the configured token verifier.</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>找到这个供应商的路线</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get routes for this provider.</p></details>

<p v-pre>创建受保护的资源元数据路径 ( RFC 9728 ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creates protected resource metadata routes (RFC 9728).</p></details>

### `MultiAuth`

<p v-pre>使用额外的符号验证器组成一个可选的认证服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Composes an optional auth server with additional token verifiers.</p></details>

<p v-pre>当单一服务器需要接受来自多个来源的令牌时使用此功能。 例如，一个 OAuth 代理交互式客户端与机对机代币的JWT验证器结合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when a single server needs to accept tokens from multiple sources. For example, an OAuth proxy for interactive clients combined with a JWT verifier for machine-to-machine tokens.</p></details>

<p v-pre>Token 校验先尝试服务器(如果有的话)，然后按顺序逐一进行验证，返回第一个成功的结果。 路由和 OAuth 元数据来自服务器;核查者只贡献符号验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verification tries the server first (if present), then each verifier in order, returning the first successful result. Routes and OAuth metadata come from the server; verifiers contribute only token verification.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `scopes_supported`

`python`

<pre v-pre><code>scopes_supported(self) -&gt; list[str]</code></pre>

<p v-pre>授权认证服务器所公布的范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes advertised by the delegated auth server.</p></details>

#### `get_challenge_scopes`

`python`

<pre v-pre><code>get_challenge_scopes(self, required_scopes: list[str] | None = None) -&gt; list[str]</code></pre>

<p v-pre>通过一个清晰的认证源选择挑战范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Select challenge scopes through an unambiguous auth source.</p></details>

<p v-pre>没有 <code>required_scopes</code> 的覆盖，服务器或唯一验证器会选择自己的默认挑战，包括此钩的任何定制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without a <code>required_scopes</code> override, the server or sole verifier selects its own default challenge, including any customization of this hook.</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>检查一个符号，测试服务器，然后每个验证器按顺序进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a token by trying the server, then each verifier in order.</p></details>

<p v-pre>每个来源都经过独立审判。 业务核查的失败并不妨碍后来的消息来源验证该标志，但如果最终没有来源成功，则会重新提出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each source is tried independently. Operational verification failures do not prevent later sources from validating the token, but are re-raised if no source ultimately succeeds.</p></details>

#### `set_mcp_path`

`python`

<pre v-pre><code>set_mcp_path(self, mcp_path: str | None) -&gt; None</code></pre>

<p v-pre>Propagate MCP 通往服务器和所有验证器的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Propagate MCP path to the server and all verifiers.</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>将路由创建委托给服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegate route creation to the server.</p></details>

#### `get_well_known_routes`

`python`

<pre v-pre><code>get_well_known_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>将已知的路由创建代理给服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegate well-known route creation to the server.</p></details>

<p v-pre>这确保了服务器特有的众所周知的路由逻辑(如OAuthProvider的 RFC 8414 路径意识发现)得以保存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This ensures that server-specific well-known route logic (e.g., OAuthProvider's RFC 8414 path-aware discovery) is preserved.</p></details>

### `OAuthProvider`

<p v-pre>OAuth 授权服务器供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth Authorization Server provider.</p></details>

<p v-pre>本类提供完整的 OAuth 服务器功能，包括客户端注册，授权流，令牌发行，以及令牌验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class provides full OAuth server functionality including client registration, authorization flows, token issuance, and token verification.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证无记名符号，如果有效，则返回访问信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a bearer token and return access info if valid.</p></details>

<p v-pre>这种方法通过授权我们现有的负载_ access_token方法来实施 Token验证器协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method implements the TokenVerifier protocol by delegating to our existing load_access_token method.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :用于验证的符号串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The token string to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- AccessToken 对象，如果有效，如果无效或过期，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken object if valid, None if invalid or expired</p></details>

#### `scopes_supported`

`python`

<pre v-pre><code>scopes_supported(self) -&gt; list[str]</code></pre>

<p v-pre>范围由此授权服务器发布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes advertised by this authorization server.</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>获取 OAuth 授权服务器路线和可选的保护资源路线。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get OAuth authorization server routes and optional protected resource routes.</p></details>

<p v-pre>这种方法创造了完整的一套 OAuth 路线，包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method creates the full set of OAuth routes including:</p></details>

<p v-pre>- 标准 OAuth 授权服务器路由(/. 熟知/oaut-auth-authization-server,/authorization,/token等).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Standard OAuth authorization server routes (/.well-known/oauth-authorization-server, /authorize, /token, etc.)</p></details>

<p v-pre>- 可供选择的保护资源路线</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Optional protected resource routes</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- OAuth 路线列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of OAuth routes</p></details>

#### `get_well_known_routes`

`python`

<pre v-pre><code>get_well_known_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>获得知名发现路线与 RFC 8414 路径感知支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get well-known discovery routes with RFC 8414 path-aware support.</p></details>

<p v-pre>覆盖基础执行，支持路径意识授权服务器元数据发现每 RFC 8414 . 如果发行者_url有路径组件，授权服务器元数据路由会进行调整以包含该路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides the base implementation to support path-aware authorization server metadata discovery per RFC 8414. If issuer_url has a path component, the authorization server metadata route is adjusted to include that path.</p></details>

<p v-pre>例如，如果发行商_url是" http://example.com/api", ，发现端点将位于"/. well-nowledge/oauth-authorization-server/api"，而不是仅仅"/. well-nowledge/oaut-authorization-server".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, if issuer_url is "http://example.com/api", the discovery endpoint will be at "/.well-known/oauth-authorization-server/api" instead of just "/.well-known/oauth-authorization-server".</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp")</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 知名发现路线清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of well-known discovery routes</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
