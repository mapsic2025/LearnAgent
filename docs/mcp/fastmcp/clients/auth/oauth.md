---
title: "OAuth 认证"
editLink: false
prev: false
next: false
outline: 2
---

# OAuth 认证

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/auth/oauth.mdx) · [中文站对照](https://fastmcp.cn/clients/auth/oauth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>通过 OAuth 2.1 认证您的客户端 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authenticate your FastMCP client via OAuth 2.1.</p></details>

**引入版本**　2.6.0

<p v-pre>FastMCP 客户端支持 OAuth 认证 MCP 服务器通过基于HTTP的传输。 打开时通过传 <code>auth="oauth"</code> 到 <code>Client</code> ，或通过一个 <code>OAuth</code> 个帮助实例来配置范围，一个预先注册的客户端，或表示值存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP client supports OAuth authentication for MCP servers over HTTP-based transports. Turn it on by passing <code>auth="oauth"</code> to <code>Client</code>, or pass an <code>OAuth</code> helper instance to configure scopes, a pre-registered client, or token storage.</p></details>

**提示**

<p v-pre>OAuth 认证仅与基于HTTP的传输相关，需要用户通过网页浏览器进行交互。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth authentication is only relevant for HTTP-based transports and requires user interaction via a web browser.</p></details>

<p v-pre>当您的 FastMCP 客户端需要访问 OAuth 2.1 保护的 MCP 服务器，且此过程需要用户交互(如登录和给予同意)时，您应当使用授权码流程。 FastMCP 提供 <code>fastmcp.client.auth.OAuth</code> 帮助简化整个过程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your FastMCP client needs to access an MCP server protected by OAuth 2.1, and the process requires user interaction (like logging in and granting consent), you should use the Authorization Code Flow. FastMCP provides the <code>fastmcp.client.auth.OAuth</code> helper to simplify this entire process.</p></details>

<p v-pre>这种流流对于用户的造型应用程序来说很常见，因为应用程序代表用户行事。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This flow is common for user-facing applications where the application acts on behalf of the user.</p></details>

## 支持的能力

<p v-pre>FastMCP 客户端的 OAuth 支持包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP client's OAuth support includes:</p></details>

<p v-pre>- 授权码与PKCE的流 ( <code>S256</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorization Code flow with PKCE (<code>S256</code>)</p></details>

<p v-pre>-通过保护资源元数据( RFC 9728 )和授权服务器元数据( RFC 8414 )授权服务器发现</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorization server discovery through protected resource metadata (RFC 9728) and authorization server metadata (RFC 8414)</p></details>

<p v-pre>- 动态客户注册( RFC 7591 )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dynamic Client Registration (RFC 7591)</p></details>

<p v-pre>- 客户身份元数据文档(CIMD)通过 <code>client_metadata_url</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID Metadata Documents (CIMD) through <code>client_metadata_url</code></p></details>

<p v-pre>-通过 <code>client_id</code> 预先注册客户，可选 <code>client_secret</code> 和 <code>issuer</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Pre-registered clients through <code>client_id</code>, with an optional <code>client_secret</code> and <code>issuer</code></p></details>

<p v-pre>- 插件中切入的托肯切入 <code>token_storage</code> 后端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Token caching in a pluggable <code>token_storage</code> backend</p></details>

<p v-pre>-当有更新的符号时自动刷新过期的访问符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic refresh of expired access tokens when a refresh token is available</p></details>

## 客户端使用

### 默认配置

<p v-pre>最简单的使用方式 OAuth 是将字符串 <code>"oauth"</code> 传递到 <code>Client</code> 或传输实例的 <code>auth</code> 参数。 FastMCP 将自动配置客户端，以使用 OAuth 默认设置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The simplest way to use OAuth is to pass the string <code>"oauth"</code> to the <code>auth</code> parameter of the <code>Client</code> or transport instance. FastMCP will automatically configure the client to use OAuth with default settings:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;# Uses default OAuth settings&#10;async with Client("https://your-server.fastmcp.app/mcp", auth="oauth") as client:&#10;    await client.list_tools()</code></pre>

### `OAuth` 帮助者

<p v-pre>要完全配置 OAuth 流，使用 <code>OAuth</code> 助动器，并传递到 <code>Client</code> 或传输实例的 <code>auth</code> 参数。 <code>OAuth</code> 管理 OAuth 2.1 授权码授权授与PKCE(代码交换的Proof key)的复杂性，以加强安全，并实现完整的 <code>httpx2.Auth</code> 接口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To fully configure the OAuth flow, use the <code>OAuth</code> helper and pass it to the <code>auth</code> parameter of the <code>Client</code> or transport instance. <code>OAuth</code> manages the complexities of the OAuth 2.1 Authorization Code Grant with PKCE (Proof Key for Code Exchange) for enhanced security, and implements the full <code>httpx2.Auth</code> interface.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import OAuth&#10;&#10;oauth = OAuth(scopes=["user"])&#10;&#10;async with Client("https://your-server.fastmcp.app/mcp", auth=oauth) as client:&#10;    await client.list_tools()</code></pre>

**说明**

<p v-pre>在使用 <code>OAuth</code> 与 <code>Client(auth=...)</code> 时，不需要通过 <code>mcp_url</code> ——传输自动提供服务器URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You don't need to pass <code>mcp_url</code> when using <code>OAuth</code> with <code>Client(auth=...)</code> — the transport provides the server URL automatically.</p></details>

#### `OAuth` 参数

<p v-pre>- <code>scopes</code> ( <code>str | list[str]</code> ，可选): OAuth 请求的范围。 可以是空格分隔的字符串或字符串列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code> (<code>str | list[str]</code>, optional): OAuth scopes to request. Can be space-separated string or list of strings</p></details>

<p v-pre>- <code>client_name</code> ( <code>str</code> ，可选):动态注册的客户名。 默认为 <code>"FastMCP Client"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_name</code> (<code>str</code>, optional): Client name for dynamic registration. Defaults to <code>"FastMCP Client"</code></p></details>

<p v-pre>- <code>client_id</code> ( <code>str</code> ，可选):预先注册的 OAuth 客户身份。 提供时，跳过动态客户端注册。 参见预先注册的客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code> (<code>str</code>, optional): Pre-registered OAuth client ID. When provided, skips Dynamic Client Registration entirely. See Pre-Registered Clients</p></details>

<p v-pre>- <code>client_secret</code> ( <code>str</code> ，可选): OAuth 预先注册客户端的客户端秘密，发送到符号端点上，除 <code>client_secret_post</code> 外， <code>additional_client_metadata</code> 设置 <code>token_endpoint_auth_method</code> . 依赖PKCE的公众客户可以省略</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_secret</code> (<code>str</code>, optional): OAuth client secret for pre-registered clients, sent to the token endpoint with <code>client_secret_post</code> unless <code>additional_client_metadata</code> sets <code>token_endpoint_auth_method</code>. Public clients that rely on PKCE can omit it</p></details>

<p v-pre>- <code>issuer</code> ( <code>str</code> ，可选):注册的授权服务器的发行方 <code>client_id</code> . 设定时，证书只发送到该服务器，如果 MCP 服务器广告不同，则流量会失败。 传球时，你通过一个 <code>client_secret</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>issuer</code> (<code>str</code>, optional): Issuer of the authorization server that registered <code>client_id</code>. When set, the credentials are only sent to that server, and the flow fails if the MCP server advertises a different one. Pass it whenever you pass a <code>client_secret</code></p></details>

<p v-pre>- <code>client_metadata_url</code> ( <code>str</code> ，可选):基于URL的客户端身份(CIMD). 详情请参见 CIMD 认证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_metadata_url</code> (<code>str</code>, optional): URL-based client identity (CIMD). See CIMD Authentication for details</p></details>

[CIMD 认证](/mcp/fastmcp/clients/auth/cimd)

<p v-pre>- <code>token_storage</code> ( <code>AsyncKeyValue</code> ，可选): 存储持续 OAuth 符的后端。 默认为内存存储，重新启动时丢失了令牌并发出警告。 使用加密存储选项查看托肯存储</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_storage</code> (<code>AsyncKeyValue</code>, optional): Storage backend for persisting OAuth tokens. Defaults to in-memory storage, which loses tokens on restart and emits a warning. See Token Storage for encrypted storage options</p></details>

<p v-pre>- <code>additional_client_metadata</code> ( <code>dict[str, Any]</code> ，可选):客户注册的额外元数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>additional_client_metadata</code> (<code>dict[str, Any]</code>, optional): Extra metadata for client registration</p></details>

<p v-pre>- <code>callback_port</code> ( <code>int</code> ，可选):用于 OAuth 回调服务器的固定端口。 未指定时，使用随机可用的端口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>callback_port</code> (<code>int</code>, optional): Fixed port for OAuth callback server. If not specified, uses a random available port</p></details>

<p v-pre>- <code>callback_host</code> ( <code>str</code> ，可选):召回服务器和 <code>redirect_uri</code> 的主机名。 默认为 <code>"localhost"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>callback_host</code> (<code>str</code>, optional): Hostname for the callback server and the <code>redirect_uri</code>. Defaults to <code>"localhost"</code></p></details>

<p v-pre>- <code>callback_timeout</code> ( <code>float</code> ，可选):在提升 <code>TimeoutError</code> 前等待浏览器回调的秒数。 默认为 <code>300.0</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>callback_timeout</code> (<code>float</code>, optional): Seconds to wait for the browser callback before raising <code>TimeoutError</code>. Defaults to <code>300.0</code></p></details>

<p v-pre>- <code>httpx_client_factory</code> ( <code>McpHttpClientFactory</code> ，可选):用于创建 httpx2 客户端的工厂</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>httpx_client_factory</code> (<code>McpHttpClientFactory</code>, optional): Factory for creating httpx2 clients</p></details>

## OAuth 流动

<p v-pre>OAuth 流量在您使用一个 FastMCP <code>Client</code> 配置到使用 OAuth 时被触发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth flow is triggered when you use a FastMCP <code>Client</code> configured to use OAuth.</p></details>

#### 选中鼠标

<p v-pre>客户端首先检查配置的 <code>token_storage</code> 后端，用于目标服务器的现有，有效的符号。 如果找到一个，将用来认证客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client first checks the configured <code>token_storage</code> backend for existing, valid tokens for the target server. If one is found, it will be used to authenticate the client.</p></details>

#### OAuth 服务器发现

<p v-pre>如果不存在有效的符号，客户端会读取 MCP 服务器的保护资源元数据( <code>/.well-known/oauth-protected-resource</code> )以找到其授权服务器，然后获取该服务器的元数据( <code>/.well-known/oauth-authorization-server</code> 或 OpenID Connect 发现)以学习其端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If no valid tokens exist, the client reads the MCP server's protected resource metadata (<code>/.well-known/oauth-protected-resource</code>) to find its authorization server, then fetches that server's metadata (<code>/.well-known/oauth-authorization-server</code> or OpenID Connect discovery) to learn its endpoints.</p></details>

#### 客户端注册

<p v-pre>如果提供 <code>client_id</code> ，客户直接使用这些预先注册的证书，并完全跳过这一步骤。 否则，如果配置了一个 <code>client_metadata_url</code> ，而服务器支持CIMD，客户端则使用它的元数据URL作为其身份。 作为倒计时，如果服务器支持，客户端则执行动态客户端注册( RFC 7591 ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a <code>client_id</code> is provided, the client uses those pre-registered credentials directly and skips this step entirely. Otherwise, if a <code>client_metadata_url</code> is configured and the server supports CIMD, the client uses its metadata URL as its identity. As a fallback, the client performs Dynamic Client Registration (RFC 7591) if the server supports it.</p></details>

#### 本地调用回调服务器

<p v-pre>在一个可用的端口(或通过 <code>callback_port</code> 指定的端口)上启动一个临时的本地HTTP服务器。 此服务器的地址( 默认为 <code>http://localhost:&lt;port&gt;/callback</code> ，由 <code>callback_host</code> 设置) 充当 OAuth 流的 <code>redirect_uri</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A temporary local HTTP server is started on an available port (or the port specified via <code>callback_port</code>). This server's address (by default <code>http://localhost:&lt;port&gt;/callback</code>, set by <code>callback_host</code>) acts as the <code>redirect_uri</code> for the OAuth flow.</p></details>

#### 浏览器交互

<p v-pre>用户默认的网页浏览器自动打开，引导它们到 OAuth 服务器的授权端点。 用户登录并给予(或否认)请求 <code>scopes</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user's default web browser is automatically opened, directing them to the OAuth server's authorization endpoint. The user logs in and grants (or denies) the requested <code>scopes</code>.</p></details>

#### 授权码和托肯交换

<p v-pre>批准后， OAuth 服务器将用户的浏览器重定向到本地的回调服务器上，并使用 <code>authorization_code</code> . 客户端会抓住这个代码，然后与它交换 OAuth 服务器的符号端点 <code>access_token</code> (而且经常是) <code>refresh_token</code> ) 利用PCCE进行安全保卫。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Upon approval, the OAuth server redirects the user's browser to the local callback server with an <code>authorization_code</code>. The client captures this code and exchanges it with the OAuth server's token endpoint for an <code>access_token</code> (and often a <code>refresh_token</code>) using PKCE for security.</p></details>

#### 托肯缓存

<p v-pre>获得的令牌保存到配置的 <code>token_storage</code> 后端供未来使用，从而不再需要重复浏览器交互。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The obtained tokens are saved to the configured <code>token_storage</code> backend for future use, eliminating the need for repeated browser interactions.</p></details>

#### 已认证的请求

<p v-pre>访问令牌自动包含在 <code>Authorization</code> 页眉中，用于向 MCP 服务器提出请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The access token is automatically included in the <code>Authorization</code> header for requests to the MCP server.</p></details>

#### 刷新托肯( T)

<p v-pre>如果访问令牌过期，客户端会自动使用刷新令牌获得新的访问令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the access token expires, the client will automatically use the refresh token to get a new access token.</p></details>

## 托肯存储

**引入版本**　2.13.0

<p v-pre>默认情况下，令牌会存储在内存中，当应用程序重新启动时丢失。 对于持续存储，将一个 <code>AsyncKeyValue</code> - 兼容的存储后端传递到 <code>token_storage</code> 参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, tokens are stored in memory and lost when your application restarts. For persistent storage, pass an <code>AsyncKeyValue</code>-compatible storage backend to the <code>token_storage</code> parameter.</p></details>

**警告**

<p v-pre>安全考虑：使用加密存储器进行生产。 MCP 客户端可以累积 OAuth 随着时间的推移，许多服务器的资质，一个受损的代币店可能暴露出多种服务的访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Security Consideration: Use encrypted storage for production. MCP clients can accumulate OAuth credentials for many servers over time, and a compromised token store could expose access to multiple services.</p></details>

`python`

<pre v-pre><code>import os&#10;from pathlib import Path&#10;&#10;from cryptography.fernet import Fernet&#10;from fastmcp import Client&#10;from fastmcp.client.auth import OAuth&#10;from key_value.aio.stores.filetree import (&#10;    FileTreeStore,&#10;    FileTreeV1CollectionSanitizationStrategy,&#10;    FileTreeV1KeySanitizationStrategy,&#10;)&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;&#10;token_dir = Path("~/.fastmcp/oauth-tokens").expanduser()&#10;token_dir.mkdir(parents=True, exist_ok=True)&#10;&#10;file_store = FileTreeStore(&#10;    data_directory=token_dir,&#10;    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(token_dir),&#10;    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(token_dir),&#10;)&#10;&#10;encrypted_storage = FernetEncryptionWrapper(&#10;    key_value=file_store,&#10;    fernet=Fernet(os.environ["OAUTH_STORAGE_ENCRYPTION_KEY"]),&#10;)&#10;&#10;oauth = OAuth(token_storage=encrypted_storage)&#10;&#10;async with Client("https://your-server.fastmcp.app/mcp", auth=oauth) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>您可以使用任意 <code>AsyncKeyValue</code> - 兼容的后端从密钥值库包括 Redis , DynamotB，以及更多。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以进行加密。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can use any <code>AsyncKeyValue</code>-compatible backend from the key-value library including Redis, DynamoDB, and more. Wrap your storage in <code>FernetEncryptionWrapper</code> for encryption.</p></details>

[key-value library](https://github.com/strawgate/py-key-value)

**说明**

<p v-pre>在选择存储后端时，请检查 py- key- 值文档，以了解您所选择的后端的成熟度和局限性。 一些后端可能处于预览状态，或有影响生产适切性的制约。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When selecting a storage backend, review the py-key-value documentation to understand the maturity level and limitations of your chosen backend. Some backends may be in preview or have constraints that affect production suitability.</p></details>

[py-key-value documentation](https://github.com/strawgate/py-key-value)

## CIMD 认证

**引入版本**　3.0.0

<p v-pre>客户身份元数据文档(CIMD)提供了动态客户注册的替代方案。 您的客户端不在每个服务器上注册，而是在一个HTTPS URL上主机一个静态的JSON文档。 URL成为了你的客户端的身份，服务器可以通过你的域名验证你是谁。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client ID Metadata Documents (CIMD) provide an alternative to Dynamic Client Registration. Instead of registering with each server, your client hosts a static JSON document at an HTTPS URL. That URL becomes your client's identity, and servers can verify who you are through your domain ownership.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import OAuth&#10;&#10;async with Client(&#10;    "https://mcp-server.example.com/mcp",&#10;    auth=OAuth(&#10;        client_metadata_url="https://myapp.example.com/oauth/client.json",&#10;    ),&#10;) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>广告CIMD支持的服务器可以通过文件主机域验证客户身份，动态客户端注册公司不自行提供。 不支持CIMD的服务器会回归动态客户端注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Servers that advertise CIMD support can verify your client's identity through the domain that hosts the document, which Dynamic Client Registration does not provide on its own. Servers that don't support CIMD fall back to Dynamic Client Registration.</p></details>

<p v-pre>关于创建、托管和验证CIMD文件的完整文档，请参见CIMD认证页。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the CIMD Authentication page for complete documentation on creating, hosting, and validating CIMD documents.</p></details>

[CIMD 认证](/mcp/fastmcp/clients/auth/cimd)

## 预先注册的客户端

**引入版本**　3.0.0

<p v-pre>一些 OAuth 服务器不支持动态客户端注册—— MCP spec明确使DCR具有可选性。 如果客户端已经预先在服务器注册(您已经拥有一个 <code>client_id</code> ，可选的是一个 <code>client_secret</code> )，您可以直接提供它们来完全跳过DCR.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some OAuth servers don't support Dynamic Client Registration — the MCP spec explicitly makes DCR optional. If your client has been pre-registered with the server (you already have a <code>client_id</code> and optionally a <code>client_secret</code>), you can provide them directly to skip DCR entirely.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import OAuth&#10;&#10;async with Client(&#10;    "https://mcp-server.example.com/mcp",&#10;    auth=OAuth(&#10;        client_id="my-registered-client-id",&#10;        client_secret="my-client-secret",&#10;        issuer="https://auth.example.com",&#10;    ),&#10;) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>MCP 服务器告诉客户端是哪个授权服务器使用的，所以没有 <code>issuer</code> ，客户端就把这个秘密发送给服务器名称的任意一个。 恶意或失密的服务器可以自己命名并收集这个秘密。 有了 <code>issuer</code> 设定，客户端先检查广告的授权服务器，并在任何证书离开客户端之前，以不匹配的状态提高 <code>OAuthFlowError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP server tells the client which authorization server to use, so without <code>issuer</code> the client sends the secret to whichever one the server names. A malicious or compromised server could name its own and collect the secret. With <code>issuer</code> set, the client checks the advertised authorization server first and raises <code>OAuthFlowError</code> on a mismatch, before any credentials leave the client.</p></details>

<p v-pre>依赖PKCE进行安全性调查的公共客户可以省略 <code>client_secret</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Public clients that rely on PKCE for security can omit <code>client_secret</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp.client.auth import OAuth&#10;&#10;oauth = OAuth(client_id="my-public-client-id")</code></pre>

**说明**

<p v-pre>在使用预先注册的证书时，客户不会尝试动态客户注册。 如果服务器拒绝证书，错误会立即浮出水面，而不是掉回DCR.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using pre-registered credentials, the client will not attempt Dynamic Client Registration. If the server rejects the credentials, the error is surfaced immediately rather than falling back to DCR.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
