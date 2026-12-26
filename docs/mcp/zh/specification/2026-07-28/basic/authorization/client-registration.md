---
title: "客户端注册"
outline: 2
prev: false
next: false
editLink: false
---

# 客户端注册

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/authorization/client-registration.mdx)

> Client Registration
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 支持三个客户端注册机制。 根据您的情景选择：

<details class="mcp-en"><summary>英文对照</summary><p>MCP supports three client registration mechanisms. Choose based on your scenario:</p></details>

- 客户端ID元数据文档：当客户端和服务器没有前置关系(最常见的)时

[Client ID Metadata Documents](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration#client-id-metadata-documents)

<details class="mcp-en"><summary>英文对照</summary><p>- Client ID Metadata Documents: When client and server have no prior relationship (most common)</p></details>

- 预先登记：当客户端和服务器存在现有关系时

[Pre-registration](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration#pre-registration)

<details class="mcp-en"><summary>英文对照</summary><p>- Pre-registration: When client and server have an existing relationship</p></details>

- 动态客户注册：用于向后兼容或特定要求

[Dynamic Client Registration](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration#dynamic-client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>- Dynamic Client Registration: For backwards compatibility or specific requirements</p></details>

支持所有选项的客户端 应该 使用以下优先级顺序：

<details class="mcp-en"><summary>英文对照</summary><p>Clients supporting all options SHOULD use the following priority order:</p></details>

1. 如果客户端有预注册客户端信息可用，则使用该服务器的客户端信息

<details class="mcp-en"><summary>英文对照</summary><p>1. Use pre-registered client information for the server if the client has it available</p></details>

2. 如果授权服务器表示支持客户端ID元数据文档(通过 `client_id_metadata_document_supported` 在 OAuth 授权服务器元数据)

<details class="mcp-en"><summary>英文对照</summary><p>2. Use Client ID Metadata Documents if the Authorization Server indicates that it supports them (via &#96;client_id_metadata_document_supported&#96; in OAuth Authorization Server Metadata)</p></details>

3. 如果授权服务器支持动态客户端注册(通过 `registration_endpoint` in OAuth 授权服务器元数据)，则使用动态客户端注册作为倒置

<details class="mcp-en"><summary>英文对照</summary><p>3. Use Dynamic Client Registration as a fallback if the Authorization Server supports it (via &#96;registration_endpoint&#96; in OAuth Authorization Server Metadata)</p></details>

4. 如果没有其他选项，请提示用户输入客户端信息

<details class="mcp-en"><summary>英文对照</summary><p>4. Prompt the user to enter the client information if no other option is available</p></details>

## 客户端ID 元数据文档

MCP 客户端和授权服务器 应该 支持 OAuth 客户端ID元数据文档，如 OAuth 客户端ID元数据文档中指定的用于客户端注册。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients and authorization servers SHOULD support OAuth Client ID Metadata Documents as specified in OAuth Client ID Metadata Document for client registration.</p></details>

这种方法使客户端能够使用HTTPS URL作为客户端标识符，其中URL指向包含客户端元数据的JSON文档。 这解决了服务器和客户端没有前置关系的常见 MCP 的情景。

<details class="mcp-en"><summary>英文对照</summary><p>This approach enables clients to use HTTPS URLs as client identifiers, where the URL points to a JSON document containing client metadata. This addresses the common MCP scenario where servers and clients have no pre-existing relationship.</p></details>

### 执行要求

MCP 支持客户身份元数据文档的实现 必须 遵循 OAuth 客户身份元数据文档中指定的要求。 主要要求包括：

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>MCP implementations supporting Client ID Metadata Documents MUST follow the requirements specified in OAuth Client ID Metadata Document. Key requirements include:</p></details>

MCP 客户端：

<details class="mcp-en"><summary>英文对照</summary><p>For MCP Clients:</p></details>

- 客户端 必须 依据 RFC 要求，将元数据文件存放在 HTTPS URL 上

<details class="mcp-en"><summary>英文对照</summary><p>- Clients MUST host their metadata document at an HTTPS URL following RFC requirements</p></details>

- `client_id` URL 必须 使用"https"方案，并包含路径组件，例如。 `https://example.com/client.json`

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;client_id&#96; URL MUST use the "https" scheme and contain a path component, e.g. &#96;https://example.com/client.json&#96;</p></details>

- 元数据文档 必须 至少包括以下属性： `client_id` , `client_name` , `redirect_uris`

<details class="mcp-en"><summary>英文对照</summary><p>- The metadata document MUST include at least the following properties: &#96;client_id&#96;, &#96;client_name&#96;, &#96;redirect_uris&#96;</p></details>

- 客户端 必须 确保元数据中的 `client_id` 值与文档 URL 完全匹配

<details class="mcp-en"><summary>英文对照</summary><p>- Clients MUST ensure the &#96;client_id&#96; value in the metadata matches the document URL exactly</p></details>

- 客户端 可以 如客户端元数据文件第6.2节所述，使用 `private_key_jwt` 客户端认证(例如，请求到符号端点)，并配置适当的 JWKS

[参考链接](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6.2)

<details class="mcp-en"><summary>英文对照</summary><p>- Clients MAY use &#96;private_key_jwt&#96; for client authentication (e.g., for requests to the token endpoint) with appropriate JWKS configuration as described in Section 6.2 of Client ID Metadata Document</p></details>

授权服务器：

<details class="mcp-en"><summary>英文对照</summary><p>For Authorization Servers:</p></details>

- 应该 遇到 URL 格式化客户端\_ IDs 时获取元数据文档

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD fetch metadata documents when encountering URL-formatted client_ids</p></details>

- 必须 验证所获取的文档的 `client_id` 与 URL 完全吻合

<details class="mcp-en"><summary>英文对照</summary><p>- MUST validate that the fetched document's &#96;client_id&#96; matches the URL exactly</p></details>

- 应该 尊重 HTTP 缓存头的缓存元数据

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD cache metadata respecting HTTP cache headers</p></details>

- 必须 验证在授权请求中提交的重新定向URI相对于元数据文件中的重新定向

<details class="mcp-en"><summary>英文对照</summary><p>- MUST validate redirect URIs presented in an authorization request against those in the metadata document</p></details>

- 必须 验证文档结构是有效的 JSON 并包含必要的字段

<details class="mcp-en"><summary>英文对照</summary><p>- MUST validate the document structure is valid JSON and contains required fields</p></details>

- 应该 遵循客户身份元数据文件第6节和客户身份元数据文件安全的安全考虑

[参考链接](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6) · [授权安全注意事项](/mcp/zh/specification/2026-07-28/basic/authorization/security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD follow the security considerations in Section 6 of Client ID Metadata Document and in Client ID Metadata Document Security</p></details>

### 示例元数据文档

*json*

<pre v-pre><code>{&#10;  "client_id": "https://app.example.com/oauth/client-metadata.json",&#10;  "client_name": "Example MCP Client",&#10;  "client_uri": "https://app.example.com",&#10;  "logo_uri": "https://app.example.com/logo.png",&#10;  "redirect_uris": [&#10;    "http://127.0.0.1:3000/callback",&#10;    "http://localhost:3000/callback"&#10;  ],&#10;  "grant_types": ["authorization_code"],&#10;  "response_types": ["code"],&#10;  "token_endpoint_auth_method": "none"&#10;}</code></pre>

### 客户端ID 元数据文档流程

以下图表说明了使用客户身份元数据文档时的完整流程：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram illustrates the complete flow when using Client ID Metadata Documents:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant Client as MCP Client&#10;    participant Server as Authorization Server&#10;    participant Metadata as Metadata Endpoint&lt;br/&gt;(Client's HTTPS URL)&#10;    participant Resource as MCP Server&#10;&#10;    Note over Client,Metadata: Client hosts metadata at&lt;br/&gt;https://app.example.com/oauth/client-metadata.json&#10;&#10;    User-&gt;&gt;Client: Initiates connection to MCP Server&#10;    Client-&gt;&gt;Server: Authorization Request&lt;br/&gt;client_id=https://app.example.com/oauth/client-metadata.json&lt;br/&gt;redirect_uri=http://localhost:3000/callback&#10;&#10;    Server-&gt;&gt;User: Authentication prompt&#10;    User-&gt;&gt;Server: Provides credentials&#10;    Note over Server: Authenticates user&#10;&#10;    Note over Server: Detects URL-formatted client_id&#10;&#10;    Server-&gt;&gt;Metadata: GET https://app.example.com/oauth/client-metadata.json&#10;    Metadata--&gt;&gt;Server: JSON Metadata Document&lt;br/&gt;{client_id, client_name, redirect_uris, ...}&#10;&#10;    Note over Server: Validates:&lt;br/&gt;1. client_id matches URL&lt;br/&gt;2. redirect_uri in allowed list&lt;br/&gt;3. Document structure valid&lt;br/&gt;4. (Optional) Domain allowed via trust policy&#10;&#10;    alt Validation Success&#10;        Server-&gt;&gt;User: Display consent page with client_name&#10;        User-&gt;&gt;Server: Approves access&#10;        Server-&gt;&gt;Client: Authorization code via redirect_uri&#10;        Client-&gt;&gt;Server: Exchange code for token&lt;br/&gt;client_id=https://app.example.com/oauth/client-metadata.json&#10;        Server--&gt;&gt;Client: Access token&#10;        Client-&gt;&gt;Resource: MCP requests with access token&#10;        Resource--&gt;&gt;Client: MCP responses&#10;    else Validation Failure&#10;        Server-&gt;&gt;User: Error response&lt;br/&gt;error=invalid_client or invalid_request&#10;    end&#10;&#10;    Note over Server: Cache metadata for future requests&lt;br/&gt;(respecting HTTP cache headers)</code></pre>

### 广告CIMD 支持

授权服务器广告称，通过将以下属性纳入其 OAuth 授权服务器元数据，它们使用客户端ID元数据文档支持客户端：授权服务器：授权服务器的元数据，支持客户端的元数据，支持客户端的元数据文档，支持客户端的元数据：授权服务器的元数据，支持客户端的元数据，支持客户端的元数据文档，支持客户端的元数据文档，支持客户端的元数据

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers advertise that they support clients using Client ID Metadata Documents by including the following property in their OAuth Authorization Server metadata:</p></details>

*json*

<pre v-pre><code>{&#10;  "client_id_metadata_document_supported": true&#10;}</code></pre>

MCP 客户 应该 检查此能力， 可以 如果无法进行动态客户注册或预先注册，则回归动态客户注册。

[Dynamic Client Registration](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration#dynamic-client-registration) · [pre-registration](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration#pre-registration)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD check for this capability and MAY fall back to Dynamic Client Registration or pre-registration if unavailable.</p></details>

## 预先登记

MCP 客户 应该 支持一个静态客户证书的选项，如通过预先注册流程提供的客户证书。 这可能是：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD support an option for static client credentials such as those supplied by a pre-registration flow. This could be:</p></details>

1. 硬码客户端ID(以及如果适用的话客户端证书)，具体用于 MCP 客户端与授权服务器交互时使用，或

<details class="mcp-en"><summary>英文对照</summary><p>1. Hardcode a client ID (and, if applicable, client credentials) specifically for the MCP client to use when interacting with that authorization server, or</p></details>

2. 在注册了 OAuth 客户端本身后(例如通过服务器主机的配置界面)，向用户呈现一个允许其输入这些细节的UI.

<details class="mcp-en"><summary>英文对照</summary><p>2. Present a UI to users that allows them to enter these details, after registering an OAuth client themselves (e.g., through a configuration interface hosted by the server).</p></details>

## 动态客户注册

**警告**

已弃用：动态客户端注册被弃用，作为协议版本 `2026-07-28` (PR\#2858).

[PR \#2858](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2858)

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated: Dynamic Client Registration is deprecated as of protocol version &#96;2026-07-28&#96; (PR #2858).</p></details>

根据该特征生命周期政策，在修订发布后，该特征至少保留12个月，然后才有资格被清除。 新的执行应当使用客户身份元数据文档。 此选项仍然可用，用于与不支持客户端ID元数据文档的授权服务器的向后兼容。 参见已弃用的特征注册。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [Client ID Metadata Documents](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration#client-id-metadata-documents) · [已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Under the feature lifecycle policy, it remains in the specification for at least twelve months after that revision's release before it becomes eligible for removal. New implementations should use Client ID Metadata Documents instead. This option remains available for backwards compatibility with authorization servers that do not support Client ID Metadata Documents. See the deprecated features registry.</p></details>

MCP 客户端和授权服务器 可以 支持 OAuth 2.0 动态客户端注册协议RFC7591，允许 MCP 客户端在没有用户互动的情况下获得 OAuth 客户端ID. 此选项包含在与先前版本的 MCP 授权光谱的向后兼容性中。

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients and authorization servers MAY support the OAuth 2.0 Dynamic Client Registration Protocol RFC7591 to allow MCP clients to obtain OAuth client IDs without user interaction. This option is included for backwards compatibility with earlier versions of the MCP authorization spec.</p></details>

### 应用程序类型和重定向 URI 限制

当授权服务器支持 OpenID Connect (OIDC)和动态客户端注册时，它们可以根据 OpenID Connect 定义的 `application_type` 参数，对重定向URI实施额外的限制。动态客户端注册1.0.

[参考链接](https://openid.net/specs/openid-connect-registration-1_0.html)

<details class="mcp-en"><summary>英文对照</summary><p>When authorization servers support OpenID Connect (OIDC) and Dynamic Client Registration, they may enforce additional constraints on redirect URIs based on the &#96;application_type&#96; parameter as defined in OpenID Connect Dynamic Client Registration 1.0.</p></details>

MCP 客户 必须 在动态客户注册时指定一个合适的 `application_type` . 默认它默认为 `"web"` OIDC下，它可以与本土风格的重定向URI冲突;非 OIDC 服务器安全忽略参数。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST specify an appropriate &#96;application_type&#96; during Dynamic Client Registration. Omitting it defaults to &#96;"web"&#96; under OIDC, which can conflict with native-style redirect URIs; non-OIDC servers safely ignore the parameter.</p></details>

- 原生应用程序(台式电脑应用程序、移动应用程序、CLI工具，以及当地托管的网络应用程序通过 `localhost` 访问) 应该 使用 `application_type: "native"`

<details class="mcp-en"><summary>英文对照</summary><p>- Native applications (desktop applications, mobile apps, CLI tools, and locally-hosted web applications accessed via &#96;localhost&#96;) SHOULD use &#96;application_type: "native"&#96;</p></details>

- Web应用程序(基于远程浏览器的应用程序服务于非本地主机) 应该 使用 `application_type: "web"`

<details class="mcp-en"><summary>英文对照</summary><p>- Web applications (remote browser-based applications served from a non-local host) SHOULD use &#96;application_type: "web"&#96;</p></details>

MCP 客户端 必须 在授权服务器执行OIDC时，要准备处理由于重新定向URI限制而导致的注册故障。 当注册请求被拒绝时，客户端 应该 对用户或开发者显现出有意义的错误。 客户端 可以 重新尝试注册，使用调整后的 `application_type` 或重定向的URI，符合授权服务器对指定应用类型的要求。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST be prepared to handle registration failures due to redirect URI constraints when authorization servers implement OIDC. When a registration request is rejected, clients SHOULD surface a meaningful error to the user or developer. Clients MAY retry registration with an adjusted &#96;application_type&#96; or with redirect URIs that conform to the authorization server's requirements for the given application type.</p></details>

## 授权服务器绑定

使用预先注册的证书的客户端，或坚持通过动态客户端注册获得的客户端证书， 必须 将这些证书与所签发的特定授权服务器联系起来，由授权服务器的 `issuer` 标识符键。 当授权服务器改变(通过更新的保护资源元数据被检测)时，客户端 不得 从不同的授权服务器重新使用客户端证书， 必须 重新注册新的授权服务器。

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that use pre-registered credentials, or persist client credentials obtained via Dynamic Client Registration, MUST associate those credentials with the specific authorization server that issued them, keyed by the authorization server's &#96;issuer&#96; identifier. When the authorization server changes (detected via updated protected resource metadata), clients MUST NOT reuse client credentials from a different authorization server and MUST re-register with the new authorization server.</p></details>

预先注册的证书本质上是特定授权服务器所特有的。 如果保护资源元数据显示的授权服务器不再与注册证书的服务器匹配，客户端 应该 显示错误，而不是默默尝试使用不匹配的证书。

<details class="mcp-en"><summary>英文对照</summary><p>Pre-registered credentials are inherently specific to a particular authorization server. If the authorization server indicated by protected resource metadata no longer matches the one the credentials were registered with, clients SHOULD surface an error rather than silently attempting to use mismatched credentials.</p></details>

基于客户身份元数据文档的客户身份可以跨授权服务器进行便携式，因为它们是自备的HTTPS URL，由授权服务器根据需求解决。 当授权服务器改变时不需要重新注册。

<details class="mcp-en"><summary>英文对照</summary><p>Client IDs based on Client ID Metadata Documents are portable across authorization servers, since they are self-hosted HTTPS URLs resolved by the authorization server on demand. No re-registration is needed when the authorization server changes.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
