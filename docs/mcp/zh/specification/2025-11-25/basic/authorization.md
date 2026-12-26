---
title: "授权"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 授权

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/basic/authorization.mdx)

> Authorization
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

## 简介

### 宗旨和范围

模型上下文协议 在传输层面提供授权能力，使 MCP 客户端能够代表资源所有人向受限制的 MCP 服务器提出请求。 这个规范定义了基于HTTP的传输机的授权流。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol provides authorization capabilities at the transport level, enabling MCP clients to make requests to restricted MCP servers on behalf of resource owners. This specification defines the authorization flow for HTTP-based transports.</p></details>

### 协议要求

授权 可选 为 MCP 执行。 支持时：

<details class="mcp-en"><summary>英文对照</summary><p>Authorization is OPTIONAL for MCP implementations. When supported:</p></details>

- 使用基于HTTP的传输 应该 的实现符合这一规范。

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations using an HTTP-based transport SHOULD conform to this specification.</p></details>

- 使用STDIO传输机的实现 不应 遵循这一规范，转而从环境中获取证书。

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations using an STDIO transport SHOULD NOT follow this specification, and instead retrieve credentials from the environment.</p></details>

- 采用替代传输方式的实施 必须 遵循既定的安全最佳做法。

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations using alternative transports MUST follow established security best practices for their protocol.</p></details>

### 标准遵守情况

这种授权机制基于以下所列既定规范，但执行它们的一些特定特性，以确保安全和互操作性，同时保持简单：

<details class="mcp-en"><summary>英文对照</summary><p>This authorization mechanism is based on established specifications listed below, but implements a selected subset of their features to ensure security and interoperability while maintaining simplicity:</p></details>

- OAuth 2.1 IETF 草案(草案-ietf-oauth-v2-1-13)

[draft-ietf-oauth-v2-1-13](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.1 IETF DRAFT (draft-ietf-oauth-v2-1-13)</p></details>

- OAuth 2.0 授权服务器元数据(RFC8414)

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Authorization Server Metadata (RFC8414)</p></details>

- OAuth 2.0 动态客户登记协议(RFC7591)

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Dynamic Client Registration Protocol (RFC7591)</p></details>

- OAuth 2.0 保护资源元数据(RFC9728)

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Protected Resource Metadata (RFC9728)</p></details>

- OAuth 客户身份元数据文档(草稿-itf-oaut-client-id-metadata-document-00)

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth Client ID Metadata Documents (draft-ietf-oauth-client-id-metadata-document-00)</p></details>

## 角色

一个受保护的\_MCP服务器\_充当 OAuth 2.1 资源服务器，能够使用访问符接受和响应受保护的资源请求。

[OAuth 2.1 resource server](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#name-roles)

<details class="mcp-en"><summary>英文对照</summary><p>A protected _MCP server_ acts as an OAuth 2.1 resource server, capable of accepting and responding to protected resource requests using access tokens.</p></details>

一个\_MCP客户端\_充当 OAuth 2.1 客户端，代表资源所有者提出保护资源请求。

[OAuth 2.1 client](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#name-roles)

<details class="mcp-en"><summary>英文对照</summary><p>An _MCP client_ acts as an OAuth 2.1 client, making protected resource requests on behalf of a resource owner.</p></details>

\_授权服务器\_负责与用户互动(如有必要)，并发布访问令牌，供 MCP 服务器使用。 授权服务器的操作细节超出了这一规范的范围。 它可能与资源服务器或单独的实体一起托管。 授权服务器发现部分具体规定了一个 MCP 服务器如何向客户端表示其相应的授权服务器的位置。

[参考链接](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>The _authorization server_ is responsible for interacting with the user (if necessary) and issuing access tokens for use at the MCP server. The implementation details of the authorization server are beyond the scope of this specification. It may be hosted with the resource server or a separate entity. The Authorization Server Discovery section specifies how an MCP server indicates the location of its corresponding authorization server to a client.</p></details>

## 概览

1. 授权服务器 必须 实施 OAuth 2.1 ，同时对保密客户和公共客户采取适当的安全措施。

<details class="mcp-en"><summary>英文对照</summary><p>1. Authorization servers MUST implement OAuth 2.1 with appropriate security measures for both confidential and public clients.</p></details>

2. 授权服务器和 MCP 客户端 应该 支持 OAuth 客户端ID元数据文档(Draft-itf-oauth-client-id-metadata-document-00).

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>2. Authorization servers and MCP clients SHOULD support OAuth Client ID Metadata Documents (draft-ietf-oauth-client-id-metadata-document-00).</p></details>

3. 授权服务器和 MCP 客户端 可以 支持 OAuth 2.0 动态客户注册协议(RFC7591).

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>3. Authorization servers and MCP clients MAY support the OAuth 2.0 Dynamic Client Registration Protocol (RFC7591).</p></details>

4. MCP 服务器 必须 执行 OAuth 2.0 保护资源元数据(RFC9728). MCP 客户端 必须 使用 OAuth 2.0 保护资源元数据进行授权服务器发现。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>4. MCP servers MUST implement OAuth 2.0 Protected Resource Metadata (RFC9728). MCP clients MUST use OAuth 2.0 Protected Resource Metadata for authorization server discovery.</p></details>

5. MCP 授权服务器 必须 至少提供以下发现机制之一：1.

<details class="mcp-en"><summary>英文对照</summary><p>5. MCP authorization servers MUST provide at least one of the following discovery mechanisms:</p></details>

- OAuth 2.0 授权服务器元数据(RFC8414)

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Authorization Server Metadata (RFC8414)</p></details>

- OpenID Connect 发现1.0

[OpenID Connect Discovery 1.0](https://openid.net/specs/openid-connect-discovery-1_0.html)

<details class="mcp-en"><summary>英文对照</summary><p>- OpenID Connect Discovery 1.0</p></details>

MCP 客户端 必须 支持两种发现机制，以获取与授权服务器互动所需的信息。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST support both discovery mechanisms to obtain the information required to interact with the authorization server.</p></details>

## 授权服务器发现

本节介绍 MCP 服务器向 MCP 客户端发布其相关授权服务器广告的机制，以及 MCP 客户端能够确定授权服务器端点和支持能力时的发现过程。

<details class="mcp-en"><summary>英文对照</summary><p>This section describes the mechanisms by which MCP servers advertise their associated authorization servers to MCP clients, as well as the discovery process through which MCP clients can determine authorization server endpoints and supported capabilities.</p></details>

### 授权服务器位置

MCP 服务器 必须 执行 OAuth 2.0 保护资源元数据(RFC9728)规范，以指示授权服务器的位置。 MCP 服务器返回的受保护资源元数据文档必须包含 `authorization_servers` 字段，且至少列出一个授权服务器。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST implement the OAuth 2.0 Protected Resource Metadata (RFC9728) specification to indicate the locations of authorization servers. The Protected Resource Metadata document returned by the MCP server MUST include the &#96;authorization_servers&#96; field containing at least one authorization server.</p></details>

`authorization_servers` 的具体用途超出了这一规范的范围;执行者应当查阅 OAuth 2.0 保护资源元数据(RFC9728)，以指导实施细节。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>The specific use of &#96;authorization_servers&#96; is beyond the scope of this specification; implementers should consult OAuth 2.0 Protected Resource Metadata (RFC9728) for guidance on implementation details.</p></details>

执行者应当注意，保护资源元数据文件可以定义多个授权服务器。 选择使用哪一个授权服务器的责任在于 MCP 客户端，遵循RFC9728第7.6节"授权服务器"中规定的准则。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9728#name-authorization-servers)

<details class="mcp-en"><summary>英文对照</summary><p>Implementors should note that Protected Resource Metadata documents can define multiple authorization servers. The responsibility for selecting which authorization server to use lies with the MCP client, following the guidelines specified in RFC9728 Section 7.6 "Authorization Servers".</p></details>

### 保护资源元数据发现要求

MCP 服务器 必须 实施以下发现机制之一，为 MCP 客户端提供授权服务器位置信息：

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST implement one of the following discovery mechanisms to provide authorization server location information to MCP clients:</p></details>

1. 按 RFC 9728 第 5.1 节，返回 `401 Unauthorized` 时，通过 HTTP 头 `WWW-Authenticate` 的 `resource_metadata` 参数提供资源元数据 URL。

[RFC9728 Section 5.1](https://datatracker.ietf.org/doc/html/rfc9728#name-www-authenticate-response)

<details class="mcp-en"><summary>英文对照</summary><p>1. WWW-Authenticate Header: Include the resource metadata URL in the &#96;WWW-Authenticate&#96; HTTP header under &#96;resource_metadata&#96; when returning &#96;401 Unauthorized&#96; responses, as described in RFC9728 Section 5.1.</p></details>

2. 知乎URI:按照RFC9728的规定，在知名的URI中服务元数据。 这可以是：

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>2. Well-Known URI: Serve metadata at a well-known URI as specified in RFC9728. This can be either:</p></details>

-在服务器的 MCP 端点的路径上： `https://example.com/public/mcp` 可以在 `https://example.com/.well-known/oauth-protected-resource/public/mcp` 上主机元数据

<details class="mcp-en"><summary>英文对照</summary><p>- At the path of the server's MCP endpoint: &#96;https://example.com/public/mcp&#96; could host metadata at &#96;https://example.com/.well-known/oauth-protected-resource/public/mcp&#96;</p></details>

- 根： `https://example.com/.well-known/oauth-protected-resource` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- At the root: &#96;https://example.com/.well-known/oauth-protected-resource&#96;</p></details>

MCP 客户端 必须 既支持发现机制，也支持在出现时使用解析 `WWW-Authenticate` 头部的资源元数据URL;否则， 必须 倒回到构建和请求上面列出的顺序中著名的URI.

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST support both discovery mechanisms and use the resource metadata URL from the parsed &#96;WWW-Authenticate&#96; headers when present; otherwise, they MUST fall back to constructing and requesting the well-known URIs in the order listed above.</p></details>

MCP 服务器 应该 在 RFC 6750 节定义的 `WWW-Authenticate` 标题中包含一个 `scope` 参数，以表示访问资源所需的范围。 这为客户提供了立即指导，说明在批准期间，遵循最不享有特权的原则，以及防止客户要求过多许可的适当范围。

[RFC 6750 Section 3](https://datatracker.ietf.org/doc/html/rfc6750#section-3)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers SHOULD include a &#96;scope&#96; parameter in the &#96;WWW-Authenticate&#96; header as defined in RFC 6750 Section 3 to indicate the scopes required for accessing the resource. This provides clients with immediate guidance on the appropriate scopes to request during authorization, following the principle of least privilege and preventing clients from requesting excessive permissions.</p></details>

`WWW-Authenticate` 挑战 可以 中包含的瞄准镜与 `scopes_supported` 匹配，是它的子集或超集，或者一个既非严格子集又非超集的替代集合。 不得 客户端假设被质疑的范围集和 `scopes_supported` 之间任何特定的设定关系。 必须 客户将挑战中提供的范围视为满足当前请求的权威。 应该 服务器力求在构建范围集时保持一致，但并不要求它们通过 `scopes_supported` 表面显示每个动态发布的范围。

<details class="mcp-en"><summary>英文对照</summary><p>The scopes included in the &#96;WWW-Authenticate&#96; challenge MAY match &#96;scopes_supported&#96;, be a subset or superset of it, or an alternative collection that is neither a strict subset nor superset. Clients MUST NOT assume any particular set relationship between the challenged scope set and &#96;scopes_supported&#96;. Clients MUST treat the scopes provided in the challenge as authoritative for satisfying the current request. Servers SHOULD strive for consistency in how they construct scope sets but they are not required to surface every dynamically issued scope through &#96;scopes_supported&#96;.</p></details>

实例401 附有范围指导的答复：

<details class="mcp-en"><summary>英文对照</summary><p>Example 401 response with scope guidance:</p></details>

*http*

<pre v-pre><code>HTTP/1.1 401 Unauthorized&#10;WWW-Authenticate: Bearer resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource",&#10;                         scope="files:read"</code></pre>

MCP 客户端必须能够解析 `WWW-Authenticate` 头，并正确处理服务器返回的 `HTTP 401 Unauthorized`。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST be able to parse &#96;WWW-Authenticate&#96; headers and respond appropriately to &#96;HTTP 401 Unauthorized&#96; responses from the MCP server.</p></details>

如果缺少 `scope` 参数，客户端 应该 应用范围选择策略部分定义的倒置行为。

[Scope Selection Strategy](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#scope-selection-strategy)

<details class="mcp-en"><summary>英文对照</summary><p>If the &#96;scope&#96; parameter is absent, clients SHOULD apply the fallback behavior defined in the Scope Selection Strategy section.</p></details>

### 授权服务器元数据发现

要处理不同的发行商URL格式，并确保与 OAuth 2.0 授权服务器元数据以及 OpenID Connect 发现1.0规范， MCP 客户端 必须 在发现授权服务器元数据时尝试多个知名端点。

<details class="mcp-en"><summary>英文对照</summary><p>To handle different issuer URL formats and ensure interoperability with both OAuth 2.0 Authorization Server Metadata and OpenID Connect Discovery 1.0 specifications, MCP clients MUST attempt multiple well-known endpoints when discovering authorization server metadata.</p></details>

发现方法基于RFC8414节"授权服务器元数据请求"第3.1节 OAuth 2.0 授权服务器元数据发现和RFC8414节"兼容性说明"第5节 OpenID Connect 发现1.0互操作性。

[参考链接](https://datatracker.ietf.org/doc/html/rfc8414#section-3.1) · [参考链接](https://datatracker.ietf.org/doc/html/rfc8414#section-5)

<details class="mcp-en"><summary>英文对照</summary><p>The discovery approach is based on RFC8414 Section 3.1 "Authorization Server Metadata Request" for OAuth 2.0 Authorization Server Metadata discovery and RFC8414 Section 5 "Compatibility Notes" for OpenID Connect Discovery 1.0 interoperability.</p></details>

对于带有路径组件(如 `https://auth.example.com/tenant1` )的发行者URL，客户端 必须 按以下优先级顺序尝试端点：使用用户端点的用户端点，使用用户端点的用户端点，使用用户端点的端点，使用用户端点进行用户端点的端点，使用用户端点进行用户端点的端点进行用户端点的端点进行用户端点的端点点进行测试。

<details class="mcp-en"><summary>英文对照</summary><p>For issuer URLs with path components (e.g., &#96;https://auth.example.com/tenant1&#96;), clients MUST try endpoints in the following priority order:</p></details>

1. OAuth 2.0 授权服务器元数据，并插入路径： `https://auth.example.com/.well-known/oauth-authorization-server/tenant1`

<details class="mcp-en"><summary>英文对照</summary><p>1. OAuth 2.0 Authorization Server Metadata with path insertion: &#96;https://auth.example.com/.well-known/oauth-authorization-server/tenant1&#96;</p></details>

2. OpenID Connect 发现1.0 并插入路径： `https://auth.example.com/.well-known/openid-configuration/tenant1`

<details class="mcp-en"><summary>英文对照</summary><p>2. OpenID Connect Discovery 1.0 with path insertion: &#96;https://auth.example.com/.well-known/openid-configuration/tenant1&#96;</p></details>

3. OpenID Connect 发现 1.0 路径附加： `https://auth.example.com/tenant1/.well-known/openid-configuration`

<details class="mcp-en"><summary>英文对照</summary><p>3. OpenID Connect Discovery 1.0 path appending: &#96;https://auth.example.com/tenant1/.well-known/openid-configuration&#96;</p></details>

对于没有路径组件的发行者URL(例如 `https://auth.example.com` )，客户端 必须 尝试：

<details class="mcp-en"><summary>英文对照</summary><p>For issuer URLs without path components (e.g., &#96;https://auth.example.com&#96;), clients MUST try:</p></details>

1. OAuth 2.0 授权服务器元数据： `https://auth.example.com/.well-known/oauth-authorization-server`

<details class="mcp-en"><summary>英文对照</summary><p>1. OAuth 2.0 Authorization Server Metadata: &#96;https://auth.example.com/.well-known/oauth-authorization-server&#96;</p></details>

2. OpenID Connect 发现1.0: `https://auth.example.com/.well-known/openid-configuration` .

<details class="mcp-en"><summary>英文对照</summary><p>2. OpenID Connect Discovery 1.0: &#96;https://auth.example.com/.well-known/openid-configuration&#96;</p></details>

### 授权服务器发现序列图

下图概述了一个实例流：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram outlines an example flow:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client&#10;    participant M as MCP Server (Resource Server)&#10;    participant A as Authorization Server&#10;&#10;    Note over C: Attempt unauthenticated MCP request&#10;    C-&gt;&gt;M: MCP request without token&#10;    M--&gt;&gt;C: HTTP 401 Unauthorized (may include WWW-Authenticate header)&#10;&#10;    alt Header includes resource_metadata&#10;        Note over C: Extract resource_metadata URL from header&#10;        C-&gt;&gt;M: GET resource_metadata URI&#10;        M--&gt;&gt;C: Resource metadata with authorization server URL&#10;    else No resource_metadata in header&#10;        Note over C: Fallback to well-known URI probing&#10;        Note over M: _Not applicable if the MCP server is at the root_&#10;        C-&gt;&gt;M: GET /.well-known/oauth-protected-resource/mcp&#10;        alt Sub-path metadata found&#10;            M--&gt;&gt;C: Resource metadata with authorization server URL&#10;        else Sub-path not found&#10;            C-&gt;&gt;M: GET /.well-known/oauth-protected-resource&#10;            alt Root metadata found&#10;                M--&gt;&gt;C: Resource metadata with authorization server URL&#10;            else Root metadata not found&#10;                Note over C: Abort or use pre-configured values&#10;            end&#10;        end&#10;    end&#10;&#10;    Note over C: Validate RS metadata,&lt;br /&gt;build AS metadata URL&#10;&#10;    C-&gt;&gt;A: GET Authorization server metadata endpoint&#10;    Note over C,A: Try OAuth 2.0 and OpenID Connect&lt;br/&gt;discovery endpoints in priority order&#10;    A--&gt;&gt;C: Authorization server metadata&#10;&#10;    Note over C,A: OAuth 2.1 authorization flow happens here&#10;&#10;    C-&gt;&gt;A: Token request&#10;    A--&gt;&gt;C: Access token&#10;&#10;    C-&gt;&gt;M: MCP request with access token&#10;    M--&gt;&gt;C: MCP response&#10;    Note over C,M: MCP communication continues with valid token</code></pre>

## 客户注册办法

MCP 支持三个客户端注册机制。 根据您的情景选择：

<details class="mcp-en"><summary>英文对照</summary><p>MCP supports three client registration mechanisms. Choose based on your scenario:</p></details>

- 客户端ID元数据文档：当客户端和服务器没有前置关系(最常见的)时

<details class="mcp-en"><summary>英文对照</summary><p>- Client ID Metadata Documents: When client and server have no prior relationship (most common)</p></details>

- 预先登记：当客户端和服务器存在现有关系时

<details class="mcp-en"><summary>英文对照</summary><p>- Pre-registration: When client and server have an existing relationship</p></details>

- 动态客户注册：用于向后兼容或特定要求

<details class="mcp-en"><summary>英文对照</summary><p>- Dynamic Client Registration: For backwards compatibility or specific requirements</p></details>

支持所有选项的客户端 应该 遵循以下优先级排序：

<details class="mcp-en"><summary>英文对照</summary><p>Clients supporting all options SHOULD follow the following priority order:</p></details>

1. 如果客户端有预注册客户端信息可用，则使用该服务器的客户端信息

<details class="mcp-en"><summary>英文对照</summary><p>1. Use pre-registered client information for the server if the client has it available</p></details>

2. 如果授权服务器表示服务器是否支持客户端(通过 `client_id_metadata_document_supported` 在 OAuth 授权服务器元数据)，则使用客户端 ID 元数据文档

<details class="mcp-en"><summary>英文对照</summary><p>2. Use Client ID Metadata Documents if the Authorization Server indicates if the server supports it (via &#96;client_id_metadata_document_supported&#96; in OAuth Authorization Server Metadata)</p></details>

3. 如果授权服务器支持动态客户端注册(通过 `registration_endpoint` in OAuth 授权服务器元数据)，则使用动态客户端注册作为倒置

<details class="mcp-en"><summary>英文对照</summary><p>3. Use Dynamic Client Registration as a fallback if the Authorization Server supports it (via &#96;registration_endpoint&#96; in OAuth Authorization Server Metadata)</p></details>

4. 如果没有其他选项，请提示用户输入客户端信息

<details class="mcp-en"><summary>英文对照</summary><p>4. Prompt the user to enter the client information if no other option is available</p></details>

### 客户端ID 元数据文档

MCP 客户端和授权服务器 应该 支持 OAuth 客户端ID元数据文档，如 OAuth 客户端ID元数据文档中指定的。 这种方法使客户端能够使用HTTPS URL作为客户端标识符，其中URL指向包含客户端元数据的JSON文档。 这解决了服务器和客户端没有前置关系的常见 MCP 的情景。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients and authorization servers SHOULD support OAuth Client ID Metadata Documents as specified in OAuth Client ID Metadata Document. This approach enables clients to use HTTPS URLs as client identifiers, where the URL points to a JSON document containing client metadata. This addresses the common MCP scenario where servers and clients have no pre-existing relationship.</p></details>

#### 执行要求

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

- 应该 遵循客户身份元数据文件第6节的安全考虑

[参考链接](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6)

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD follow the security considerations in Section 6 of Client ID Metadata Document</p></details>

#### 示例元数据文档

*json*

<pre v-pre><code>{&#10;  "client_id": "https://app.example.com/oauth/client-metadata.json",&#10;  "client_name": "Example MCP Client",&#10;  "client_uri": "https://app.example.com",&#10;  "logo_uri": "https://app.example.com/logo.png",&#10;  "redirect_uris": [&#10;    "http://127.0.0.1:3000/callback",&#10;    "http://localhost:3000/callback"&#10;  ],&#10;  "grant_types": ["authorization_code"],&#10;  "response_types": ["code"],&#10;  "token_endpoint_auth_method": "none"&#10;}</code></pre>

#### 客户端ID 元数据文档流程

以下图表说明了使用客户身份元数据文档时的完整流程：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram illustrates the complete flow when using Client ID Metadata Documents:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant User&#10;    participant Client as MCP Client&#10;    participant Server as Authorization Server&#10;    participant Metadata as Metadata Endpoint&lt;br/&gt;(Client's HTTPS URL)&#10;    participant Resource as MCP Server&#10;&#10;    Note over Client,Metadata: Client hosts metadata at&lt;br/&gt;https://app.example.com/oauth/metadata.json&#10;&#10;    User-&gt;&gt;Client: Initiates connection to MCP Server&#10;    Client-&gt;&gt;Server: Authorization Request&lt;br/&gt;client_id=https://app.example.com/oauth/metadata.json&lt;br/&gt;redirect_uri=http://localhost:3000/callback&#10;&#10;    Server-&gt;&gt;User: Authentication prompt&#10;    User-&gt;&gt;Server: Provides credentials&#10;    Note over Server: Authenticates user&#10;&#10;    Note over Server: Detects URL-formatted client_id&#10;&#10;    Server-&gt;&gt;Metadata: GET https://app.example.com/oauth/metadata.json&#10;    Metadata--&gt;&gt;Server: JSON Metadata Document&lt;br/&gt;{client_id, client_name, redirect_uris, ...}&#10;&#10;    Note over Server: Validates:&lt;br/&gt;1. client_id matches URL&lt;br/&gt;2. redirect_uri in allowed list&lt;br/&gt;3. Document structure valid&lt;br/&gt;4. (Optional) Domain allowed via trust policy&#10;&#10;    alt Validation Success&#10;        Server-&gt;&gt;User: Display consent page with client_name&#10;        User-&gt;&gt;Server: Approves access&#10;        Server-&gt;&gt;Client: Authorization code via redirect_uri&#10;        Client-&gt;&gt;Server: Exchange code for token&lt;br/&gt;client_id=https://app.example.com/oauth/metadata.json&#10;        Server--&gt;&gt;Client: Access token&#10;        Client-&gt;&gt;Resource: MCP requests with access token&#10;        Resource--&gt;&gt;Client: MCP responses&#10;    else Validation Failure&#10;        Server-&gt;&gt;User: Error response&lt;br/&gt;error=invalid_client or invalid_request&#10;    end&#10;&#10;    Note over Server: Cache metadata for future requests&lt;br/&gt;(respecting HTTP cache headers)</code></pre>

#### 服务发现

授权服务器广告称，通过将以下属性纳入其 OAuth 授权服务器元数据，它们使用客户端ID元数据文档支持客户端：授权服务器：授权服务器的元数据，支持客户端的元数据，支持客户端的元数据文档，支持客户端的元数据：授权服务器的元数据，支持客户端的元数据，支持客户端的元数据文档，支持客户端的元数据文档，支持客户端的元数据

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers advertise that they support clients using Client ID Metadata Documents by including the following property in their OAuth Authorization Server metadata:</p></details>

*json*

<pre v-pre><code>{&#10;  "client_id_metadata_document_supported": true&#10;}</code></pre>

MCP 客户 应该 检查此能力， 可以 如果无法进行动态客户注册或预先注册，则回归动态客户注册。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD check for this capability and MAY fall back to Dynamic Client Registration or pre-registration if unavailable.</p></details>

### 预先登记

MCP 客户 应该 支持一个静态客户证书的选项，如通过预先注册流程提供的客户证书。 这可能是：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD support an option for static client credentials such as those supplied by a preregistration flow. This could be:</p></details>

1. 硬码客户端ID(以及如果适用的话客户端证书)，具体用于 MCP 客户端与授权服务器交互时使用，或

<details class="mcp-en"><summary>英文对照</summary><p>1. Hardcode a client ID (and, if applicable, client credentials) specifically for the MCP client to use when interacting with that authorization server, or</p></details>

2. 在注册了 OAuth 客户端本身后(例如通过服务器主机的配置界面)，向用户呈现一个允许其输入这些细节的UI.

<details class="mcp-en"><summary>英文对照</summary><p>2. Present a UI to users that allows them to enter these details, after registering an OAuth client themselves (e.g., through a configuration interface hosted by the server).</p></details>

### 动态客户注册

MCP 客户端和授权服务器 可以 支持 OAuth 2.0 动态客户端注册协议RFC7591，允许 MCP 客户端在没有用户互动的情况下获得 OAuth 客户端ID. 此选项包含在与先前版本的 MCP 授权光谱的向后兼容性中。

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients and authorization servers MAY support the OAuth 2.0 Dynamic Client Registration Protocol RFC7591 to allow MCP clients to obtain OAuth client IDs without user interaction. This option is included for backwards compatibility with earlier versions of the MCP authorization spec.</p></details>

## 范围选择战略

在执行授权流时， MCP 客户 应该 遵循最不特权的原则，只要求其预定业务所需的范围。 在初始授权握手期间， MCP 客户 应该 遵循此优先级的工程范围选择顺序：

<details class="mcp-en"><summary>英文对照</summary><p>When implementing authorization flows, MCP clients SHOULD follow the principle of least privilege by requesting only the scopes necessary for their intended operations. During the initial authorization handshake, MCP clients SHOULD follow this priority order for scope selection:</p></details>

1. 在401回复中使用初始 `WWW-Authenticate` 标题中的 `scope` 参数，如果提供的话

<details class="mcp-en"><summary>英文对照</summary><p>1. Use &#96;scope&#96; parameter from the initial &#96;WWW-Authenticate&#96; header in the 401 response, if provided</p></details>

2. 如果 `scope` 不可用，则使用保护资源元数据文档中 `scopes_supported` 中定义的所有范围，如果 `scopes_supported` 是未定义的，则省略 `scope` 参数。

<details class="mcp-en"><summary>英文对照</summary><p>2. If &#96;scope&#96; is not available, use all scopes defined in &#96;scopes_supported&#96; from the Protected Resource Metadata document, omitting the &#96;scope&#96; parameter if &#96;scopes_supported&#96; is undefined.</p></details>

这种方法满足了 MCP 客户的通用性质，客户通常缺乏针对特定领域的知识，无法对单个范围选择做出知情决定。 请求所有可用的范围，可以使授权服务器和最终用户在同意过程中确定适当的权限。

<details class="mcp-en"><summary>英文对照</summary><p>This approach accommodates the general-purpose nature of MCP clients, which typically lack domain-specific knowledge to make informed decisions about individual scope selection. Requesting all available scopes allows the authorization server and end-user to determine appropriate permissions during the consent process.</p></details>

这种方法在遵循最不特权原则的同时，将用户摩擦最小化。 `scopes_supported` 字段意在代表基本功能所需的最小范围(见"范围最小化")，通过"范围挑战处理"部分所述的逐步提升授权流步骤，请求增加范围。

[Scope Minimization](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices#scope-minimization) · [Scope Challenge Handling](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#scope-challenge-handling)

<details class="mcp-en"><summary>英文对照</summary><p>This approach minimizes user friction while following the principle of least privilege. The &#96;scopes_supported&#96; field is intended to represent the minimal set of scopes necessary for basic functionality (see Scope Minimization), with additional scopes requested incrementally through the step-up authorization flow steps described in the Scope Challenge Handling section.</p></details>

## 授权流程步骤

完整的授权流动收益如下：

<details class="mcp-en"><summary>英文对照</summary><p>The complete Authorization flow proceeds as follows:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as User-Agent (Browser)&#10;    participant C as Client&#10;    participant M as MCP Server (Resource Server)&#10;    participant A as Authorization Server&#10;&#10;    C-&gt;&gt;M: MCP request without token&#10;    M-&gt;&gt;C: HTTP 401 Unauthorized with WWW-Authenticate header&#10;    Note over C: Extract resource_metadata URL from WWW-Authenticate&#10;&#10;    C-&gt;&gt;M: Request Protected Resource Metadata&#10;    M-&gt;&gt;C: Return metadata&#10;&#10;    Note over C: Parse metadata and extract authorization server(s)&lt;br/&gt;Client determines AS to use&#10;&#10;    C-&gt;&gt;A: GET Authorization server metadata endpoint&#10;    Note over C,A: Try OAuth 2.0 and OpenID Connect&lt;br/&gt;discovery endpoints in priority order&#10;    A--&gt;&gt;C: Authorization server metadata&#10;&#10;    alt Client ID Metadata Documents&#10;        Note over C: Client uses HTTPS URL as client_id&#10;        Note over A: Server detects URL-formatted client_id&#10;        A-&gt;&gt;C: Fetch metadata from client_id URL&#10;        C--&gt;&gt;A: JSON metadata document&#10;        Note over A: Validate metadata and redirect_uris&#10;    else Dynamic client registration&#10;        C-&gt;&gt;A: POST /register&#10;        A-&gt;&gt;C: Client Credentials&#10;    else Pre-registered client&#10;        Note over C: Use existing client_id&#10;    end&#10;&#10;    Note over C: Generate PKCE parameters&lt;br/&gt;Include resource parameter&lt;br/&gt;Apply scope selection strategy&#10;    C-&gt;&gt;B: Open browser with authorization URL + code_challenge + resource&#10;    B-&gt;&gt;A: Authorization request with resource parameter&#10;    Note over A: User authorizes&#10;    A-&gt;&gt;B: Redirect to callback with authorization code&#10;    B-&gt;&gt;C: Authorization code callback&#10;    C-&gt;&gt;A: Token request + code_verifier + resource&#10;    A-&gt;&gt;C: Access token (+ refresh token)&#10;    C-&gt;&gt;M: MCP request with access token&#10;    M--&gt;&gt;C: MCP response&#10;    Note over C,M: MCP communication continues with valid token</code></pre>

## 资源参数

MCP 客户 必须 执行 RFC 8707 中定义的 OAuth 2.0 资源指标，以明确指定正在请求该符号的目标资源。 `resource` 参数：

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST implement Resource Indicators for OAuth 2.0 as defined in RFC 8707 to explicitly specify the target resource for which the token is being requested. The &#96;resource&#96; parameter:</p></details>

1. 必须 既包括授权请求，也包括象征性请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. MUST be included in both authorization requests and token requests.</p></details>

2. 必须 识别客户端打算使用该符符的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>2. MUST identify the MCP server that the client intends to use the token with.</p></details>

3. 必须 使用 MCP 服务器的犬形URI，定义为 RFC 8707 第二节。

[RFC 8707 Section 2](https://www.rfc-editor.org/rfc/rfc8707.html#name-access-token-request)

<details class="mcp-en"><summary>英文对照</summary><p>3. MUST use the canonical URI of the MCP server as defined in RFC 8707 Section 2.</p></details>

### Canonical 服务器 URI 软件

为本规范的目的，一个 MCP 服务器的犬形URI被定义为 RFC 8707 节2中指定的资源标识符，并与 RFC 9728 中的 `resource` 参数对齐。

[RFC 8707 Section 2](https://www.rfc-editor.org/rfc/rfc8707.html#section-2) · [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>For the purposes of this specification, the canonical URI of an MCP server is defined as the resource identifier as specified in RFC 8707 Section 2 and aligns with the &#96;resource&#96; parameter in RFC 9728.</p></details>

MCP 客户端 应该 提供他们能够为 MCP 服务器访问的最具体URI，遵循 RFC 8707 中的指引。 虽然犬形采用小写方案和主机组件，但执行 应该 接受大写方案和主机组件，以达到稳健性和互操作性。

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD provide the most specific URI that they can for the MCP server they intend to access, following the guidance in RFC 8707. While the canonical form uses lowercase scheme and host components, implementations SHOULD accept uppercase scheme and host components for robustness and interoperability.</p></details>

有效规范URI的例子：

<details class="mcp-en"><summary>英文对照</summary><p>Examples of valid canonical URIs:</p></details>

- `https://mcp.example.com/mcp`

- `https://mcp.example.com`

- `https://mcp.example.com:8443`

- `https://mcp.example.com/server/mcp` (当需要路径组件来识别单个 MCP 服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;https://mcp.example.com/server/mcp&#96; (when path component is necessary to identify individual MCP server)</p></details>

无效的规范URI的例子：

<details class="mcp-en"><summary>英文对照</summary><p>Examples of invalid canonical URIs:</p></details>

- `mcp.example.com` (失职计划)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mcp.example.com&#96; (missing scheme)</p></details>

- `https://mcp.example.com#fragment` (内含碎片)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;https://mcp.example.com#fragment&#96; (contains fragment)</p></details>

&gt;注：虽然 `https://mcp.example.com/` (带有后斜线)和 `https://mcp.example.com` (没有后斜线)在技术上都是有效的绝对铀RI，但根据 RFC 3986 , 执行 应该 始终使用表格，而不使用后缀斜线，以更好地实现互操作性，除非后缀斜线对特定资源具有重大意义。

[RFC 3986](https://www.rfc-editor.org/rfc/rfc3986)

<details class="mcp-en"><summary>英文对照</summary><p>&gt; Note: While both &#96;https://mcp.example.com/&#96; (with trailing slash) and &#96;https://mcp.example.com&#96; (without trailing slash) are technically valid absolute URIs according to RFC 3986, implementations SHOULD consistently use the form without the trailing slash for better interoperability unless the trailing slash is semantically significant for the specific resource.</p></details>

例如，如果在 `https://mcp.example.com` 访问一个 MCP 服务器，授权请求将包括：

<details class="mcp-en"><summary>英文对照</summary><p>For example, if accessing an MCP server at &#96;https://mcp.example.com&#96;, the authorization request would include:</p></details>

<pre v-pre><code>&amp;resource=https%3A%2F%2Fmcp.example.com</code></pre>

MCP 客户端 必须 无论授权服务器是否支持，都会发送此参数。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST send this parameter regardless of whether authorization servers support it.</p></details>

## 访问 Ken 用户

### 托肯要求

向 MCP 服务器发送请求时，访问令牌的处理必须符合 OAuth 2.1 第 5 节「资源请求」的要求。 具体如下：

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5)

<details class="mcp-en"><summary>英文对照</summary><p>Access token handling when making requests to MCP servers MUST conform to the requirements defined in OAuth 2.1 Section 5 "Resource Requests". Specifically:</p></details>

1. MCP 客户端 必须 使用 OAuth 2.1 节5.1.1中定义的授权请求头字段：

[OAuth 2.1 Section 5.1.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.1.1)

<details class="mcp-en"><summary>英文对照</summary><p>1. MCP client MUST use the Authorization request header field defined in OAuth 2.1 Section 5.1.1:</p></details>

<pre v-pre><code>Authorization: Bearer &lt;access-token&gt;</code></pre>

注意授权 必须 从客户端到服务器的每个HTTP请求中都包含，即使它们属于同一逻辑会话的一部分。

<details class="mcp-en"><summary>英文对照</summary><p>Note that authorization MUST be included in every HTTP request from client to server, even if they are part of the same logical session.</p></details>

2. 访问符 不得 包含在 URI 查询字符串中

<details class="mcp-en"><summary>英文对照</summary><p>2. Access tokens MUST NOT be included in the URI query string</p></details>

示例请求：

<details class="mcp-en"><summary>英文对照</summary><p>Example request:</p></details>

*http*

<pre v-pre><code>GET /mcp HTTP/1.1&#10;Host: mcp.example.com&#10;Authorization: Bearer eyJhbGciOiJIUzI1NiIs...</code></pre>

### 脚本处理

MCP 服务器，以 OAuth 2.1 资源服务器的作用， 必须 验证 OAuth 2.1 节5.2节所述访问符。 MCP 服务器 必须 根据 RFC 8707 第2节，验证访问符是专门为他们作为预期受众发布的。 如果验证失败，服务器 必须 根据 OAuth 2.1 第5.3节错误处理要求做出回应。 无效或过期的令牌 必须 收到HTTP 401响应。

[OAuth 2.1 Section 5.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.2) · [RFC 8707 Section 2](https://www.rfc-editor.org/rfc/rfc8707.html#section-2) · [OAuth 2.1 Section 5.3](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.3)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers, acting in their role as an OAuth 2.1 resource server, MUST validate access tokens as described in OAuth 2.1 Section 5.2. MCP servers MUST validate that access tokens were issued specifically for them as the intended audience, according to RFC 8707 Section 2. If validation fails, servers MUST respond according to OAuth 2.1 Section 5.3 error handling requirements. Invalid or expired tokens MUST receive a HTTP 401 response.</p></details>

MCP 客户端 不得 向 MCP 服务器发送除 MCP 服务器的授权服务器所发行的信号以外的信号。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST NOT send tokens to the MCP server other than ones issued by the MCP server's authorization server.</p></details>

MCP 服务器 必须 只接受有效使用自身资源的符号。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST only accept tokens that are valid for use with their own resources.</p></details>

MCP 服务器 不得 接受或转运任何其他的符。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST NOT accept or transit any other tokens.</p></details>

## 错误处理

服务器 必须 返回相应的 HTTP 状态代码，用于授权错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST return appropriate HTTP status codes for authorization errors:</p></details>

| 身份代码<br><small>Status Code</small> | 说明<br><small>Description</small> | 使用方法<br><small>Usage</small> |
| --- | --- | --- |
| 401 | 未经授权<br><small>Unauthorized</small> | 需要授权或令牌无效<br><small>Authorization required or token invalid</small> |
| 403 | 禁止<br><small>Forbidden</small> | 无效范围或权限不足<br><small>Invalid scopes or insufficient permissions</small> |
| 400 | 错误请求<br><small>Bad Request</small> | 请求授权格式不正确<br><small>Malformed authorization request</small> |

### 范围挑战处理

本节涉及在运行时操作中处理范围错误不足的问题，因为客户端已经拥有一个符号，但需要额外的权限。 这遵循了 OAuth 2.1 第5节中定义的错误处理模式，并利用来自 RFC 9728 ( OAuth 2.0 保护资源元数据)的元数据字段。

[OAuth 2.1 Section 5](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5) · [参考链接](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>This section covers handling insufficient scope errors during runtime operations when a client already has a token but needs additional permissions. This follows the error handling patterns defined in OAuth 2.1 Section 5 and leverages the metadata fields from RFC 9728 (OAuth 2.0 Protected Resource Metadata).</p></details>

#### 运行时间不足范围错误

当客户端在运行时间操作中以范围不足的访问符提出请求时，服务器 应该 以：

<details class="mcp-en"><summary>英文对照</summary><p>When a client makes a request with an access token with insufficient scope during runtime operations, the server SHOULD respond with:</p></details>

- `HTTP 403 Forbidden` 状态代码(每 RFC 6750 节3.1)

[RFC 6750 Section 3.1](https://datatracker.ietf.org/doc/html/rfc6750#section-3.1)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;HTTP 403 Forbidden&#96; status code (per RFC 6750 Section 3.1)</p></details>

- `WWW-Authenticate` 标题，包含 `Bearer` 办法和附加参数：

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;WWW-Authenticate&#96; header with the &#96;Bearer&#96; scheme and additional parameters:</p></details>

- `error="insufficient_scope"` - 说明授权失败的具体类型

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;error="insufficient_scope"&#96; - indicating the specific type of authorization failure</p></details>

- `scope="required_scope1 required_scope2"` - 规定行动所需的最低范围

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;scope="required_scope1 required_scope2"&#96; - specifying the minimum scopes needed for the operation</p></details>

- `resource_metadata` - 保护资源元数据文件的URI(与401个答复一致)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;resource_metadata&#96; - the URI of the Protected Resource Metadata document (for consistency with 401 responses)</p></details>

- `error_description` (可选) - 人可读错误描述

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;error_description&#96; (optional) - human-readable description of the error</p></details>

服务器范围管理：在对范围错误不充分做出响应时，服务器 应该 在 `scope` 参数中包含了满足当前请求所需的范围。

<details class="mcp-en"><summary>英文对照</summary><p>Server Scope Management: When responding with insufficient scope errors, servers SHOULD include the scopes needed to satisfy the current request in the &#96;scope&#96; parameter.</p></details>

服务器在确定哪些范围包括：

<details class="mcp-en"><summary>英文对照</summary><p>Servers have flexibility in determining which scopes to include:</p></details>

- 最低办法：包括具体业务新要求的范围。 如果需要，还包括任何现有的授予范围，以防止客户失去先前授予的许可。

<details class="mcp-en"><summary>英文对照</summary><p>- Minimum approach: Include the newly-required scopes for the specific operation. Include any existing granted scopes as well, if they are required, to prevent clients from losing previously granted permissions.</p></details>

-建议的办法：既包括现有的相关范围，也包括新要求的范围，以防止客户失去先前获得的许可

<details class="mcp-en"><summary>英文对照</summary><p>- Recommended approach: Include both existing relevant scopes and newly required scopes to prevent clients from losing previously granted permissions</p></details>

- 扩大办法：包括现有的范围、新要求的范围以及共同合作的相关范围

<details class="mcp-en"><summary>英文对照</summary><p>- Extended approach: Include existing scopes, newly required scopes, and related scopes that commonly work together</p></details>

选择取决于服务器对用户体验影响和授权摩擦的评估。

<details class="mcp-en"><summary>英文对照</summary><p>The choice depends on the server's assessment of user experience impact and authorization friction.</p></details>

服务器 应该 在范围包容策略上保持一致，为客户提供可预测的行为。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD be consistent in their scope inclusion strategy to provide predictable behavior for clients.</p></details>

服务器 应该 在确定响应中包含哪些范围时考虑用户体验的影响，因为错位范围可能需要用户频繁互动。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD consider the user experience impact when determining which scopes to include in the response, as misconfigured scopes may require frequent user interaction.</p></details>

范围反应不足的例子：

<details class="mcp-en"><summary>英文对照</summary><p>Example insufficient scope response:</p></details>

*http*

<pre v-pre><code>HTTP/1.1 403 Forbidden&#10;WWW-Authenticate: Bearer error="insufficient_scope",&#10;                         scope="files:read files:write user:profile",&#10;                         resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource",&#10;                         error_description="Additional file write permission required"</code></pre>

#### 步骤上加授权流程

客户在初始授权或运行时间会收到与范围相关的错误( `insufficient_scope` ). 应该 客户端通过一个升级授权流请求一个新的访问令牌，通过一个增加的一组范围来回应这些错误，或者以其他适当的方式处理错误。 客户代表用户行事 应该 尝试了阶梯授权流。 客户代表自己行事( `client_credentials` 客户端) 可以 尝试逐步授权流或立即中止请求。

<details class="mcp-en"><summary>英文对照</summary><p>Clients will receive scope-related errors during initial authorization or at runtime (&#96;insufficient_scope&#96;). Clients SHOULD respond to these errors by requesting a new access token with an increased set of scopes via a step-up authorization flow or handle the errors in other, appropriate ways. Clients acting on behalf of a user SHOULD attempt the step-up authorization flow. Clients acting on their own behalf (&#96;client_credentials&#96; clients) MAY attempt the step-up authorization flow or abort the request immediately.</p></details>

流量如下：

<details class="mcp-en"><summary>英文对照</summary><p>The flow is as follows:</p></details>

1. 分析授权服务器响应或 `WWW-Authenticate` 请求头中的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>1. Parse error information from the authorization server response or &#96;WWW-Authenticate&#96; header</p></details>

2. 确定范围选择战略中概述的必要范围。

[Scope Selection Strategy](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#scope-selection-strategy)

<details class="mcp-en"><summary>英文对照</summary><p>2. Determine required scopes as outlined in Scope Selection Strategy.</p></details>

3. 启动(重新)授权，确定范围

<details class="mcp-en"><summary>英文对照</summary><p>3. Initiate (re-)authorization with the determined scope set</p></details>

4. 用新授权重试原请求不超过几次，并将其作为永久授权失败处理。

<details class="mcp-en"><summary>英文对照</summary><p>4. Retry the original request with the new authorization no more than a few times and treat this as a permanent authorization failure</p></details>

客户端 应该 实施重试限制， 应该 轨道范围升级尝试，以避免同一资源与操作组合的重复失败。

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD implement retry limits and SHOULD track scope upgrade attempts to avoid repeated failures for the same resource and operation combination.</p></details>

## 安全注意事项

必须 执行遵循 OAuth 2.1 OAuth 2.1 第7节"安全考虑"中阐述的安全最佳做法。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#name-security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST follow OAuth 2.1 security best practices as laid out in OAuth 2.1 Section 7. "Security Considerations".</p></details>

### 托肯语听众绑定和验证

RFC 8707 资源指标在授权服务器支持能力时，通过将符符符绑定给预定对象，从而提供至关重要的安全效益。 为了能够目前和今后通过：

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)

<details class="mcp-en"><summary>英文对照</summary><p>RFC 8707 Resource Indicators provide critical security benefits by binding tokens to their intended audiences when the Authorization Server supports the capability. To enable current and future adoption:</p></details>

- MCP 客户 必须 将 `resource` 参数纳入授权和象征性请求，如资源参数执行部分所说明

[参考链接](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#resource-parameter-implementation)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP clients MUST include the &#96;resource&#96; parameter in authorization and token requests as specified in the Resource Parameter Implementation section</p></details>

- MCP 服务器 必须 验证向其出示的代币是专门发放给他们使用的

<details class="mcp-en"><summary>英文对照</summary><p>- MCP servers MUST validate that tokens presented to them were specifically issued for their use</p></details>

安全最佳做法文件概述了象征性的受众验证为何至关重要，以及为何明文禁止象征性的传递。

[参考链接](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices#token-passthrough)

<details class="mcp-en"><summary>英文对照</summary><p>The Security Best Practices document outlines why token audience validation is crucial and why token passthrough is explicitly forbidden.</p></details>

### 窃取

获取客户端存储的令牌，或缓存或登录在服务器上的令牌的攻击者，可以访问保护资源，请求对资源服务器似乎是合法的。

<details class="mcp-en"><summary>英文对照</summary><p>Attackers who obtain tokens stored by the client, or tokens cached or logged on the server can access protected resources with requests that appear legitimate to resource servers.</p></details>

客户端和服务器 必须 实施安全信使存储并遵循 OAuth 最佳做法，如 OAuth 2.1 ，第7.1节概述。

[OAuth 2.1, Section 7.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.1)

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers MUST implement secure token storage and follow OAuth best practices, as outlined in OAuth 2.1, Section 7.1.</p></details>

授权服务器 应该 发布短寿命访问符，以减少泄露符的影响。 对于公共客户端，授权服务器 必须 旋转刷新符符，如 OAuth 2.1 节4.3.1"Token Endpoint扩展"所述。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-4.3.1)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers SHOULD issue short-lived access tokens to reduce the impact of leaked tokens. For public clients, authorization servers MUST rotate refresh tokens as described in OAuth 2.1 Section 4.3.1 "Token Endpoint Extension".</p></details>

### 通信安全

必须 执行部分沿用 OAuth 2.1 "通信安全"第1.5节。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-1.5)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST follow OAuth 2.1 Section 1.5 "Communication Security".</p></details>

具体如下：

<details class="mcp-en"><summary>英文对照</summary><p>Specifically:</p></details>

1. 所有授权服务器端点 必须 通过HTTPS服务。

<details class="mcp-en"><summary>英文对照</summary><p>1. All authorization server endpoints MUST be served over HTTPS.</p></details>

1. 所有重定向URI 必须 要么是 `localhost` 要么是使用 HTTPS.

<details class="mcp-en"><summary>英文对照</summary><p>1. All redirect URIs MUST be either &#96;localhost&#96; or use HTTPS.</p></details>

### 授权守则保护

获得授权回复所载授权码的进攻者可以试图赎回访问令牌的授权码，或者使用授权码(进一步说明于 OAuth 2.1 第7.5节).

[OAuth 2.1 Section 7.5](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.5)

<details class="mcp-en"><summary>英文对照</summary><p>An attacker who has gained access to an authorization code contained in an authorization response can try to redeem the authorization code for an access token or otherwise make use of the authorization code. (Further described in OAuth 2.1 Section 7.5)</p></details>

为缓解这种情况， MCP 客户 必须 根据 OAuth 2.1 7.5.2和 必须 节实施PKCE，在进行授权前核实PKCE的支持。 PKCE通过要求客户端创建密钥验证器-质疑器对，确保只有原请求者才能将授权码换成令牌，从而帮助防止授权码截取和注入攻击。

[OAuth 2.1 Section 7.5.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.5.2)

<details class="mcp-en"><summary>英文对照</summary><p>To mitigate this, MCP clients MUST implement PKCE according to OAuth 2.1 Section 7.5.2 and MUST verify PKCE support before proceeding with authorization. PKCE helps prevent authorization code interception and injection attacks by requiring clients to create a secret verifier-challenge pair, ensuring that only the original requestor can exchange an authorization code for tokens.</p></details>

MCP 客户 必须 在技术上有能力时，按照 OAuth 2.1 节4.1.1的要求使用 `S256` 代码质疑方法。

[OAuth 2.1 Section 4.1.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-4.1.1)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST use the &#96;S256&#96; code challenge method when technically capable, as required by OAuth 2.1 Section 4.1.1.</p></details>

由于 OAuth 2.1 和PKCE规范没有定义客户端发现PKCE支持的机制， MCP 客户端 必须 依靠授权服务器元数据验证这一能力：

<details class="mcp-en"><summary>英文对照</summary><p>Since OAuth 2.1 and PKCE specifications do not define a mechanism for clients to discover PKCE support, MCP clients MUST rely on authorization server metadata to verify this capability:</p></details>

- OAuth 2.0 授权服务器元数据：如果 `code_challenge_methods_supported` 缺席，授权服务器不支持PKCE, MCP 客户端 必须 拒绝进行。

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Authorization Server Metadata: If &#96;code_challenge_methods_supported&#96; is absent, the authorization server does not support PKCE and MCP clients MUST refuse to proceed.</p></details>

- OpenID Connect 发现1.0:虽然OpenID 提供者元数据没有定义 `code_challenge_methods_supported` ，但这个字段通常被OpenID提供者包含。 MCP 客户 必须 验证 `code_challenge_methods_supported` 在提供者元数据响应中的存在。 如果字段缺席， MCP 客户端 必须 拒绝继续。

[OpenID Provider Metadata](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderMetadata)

<details class="mcp-en"><summary>英文对照</summary><p>- OpenID Connect Discovery 1.0: While the OpenID Provider Metadata does not define &#96;code_challenge_methods_supported&#96;, this field is commonly included by OpenID providers. MCP clients MUST verify the presence of &#96;code_challenge_methods_supported&#96; in the provider metadata response. If the field is absent, MCP clients MUST refuse to proceed.</p></details>

授权服务器提供 OpenID Connect Discovery 1.0 必须 在其元数据中包含 `code_challenge_methods_supported` ，以确保 MCP 兼容性。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers providing OpenID Connect Discovery 1.0 MUST include &#96;code_challenge_methods_supported&#96; in their metadata to ensure MCP compatibility.</p></details>

### 打开方向

攻击者可能将恶意的URI重定向到直接用户到钓鱼网站。

<details class="mcp-en"><summary>英文对照</summary><p>An attacker may craft malicious redirect URIs to direct users to phishing sites.</p></details>

MCP 客户端 必须 重新定向了在授权服务器注册的URI.

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST have redirect URIs registered with the authorization server.</p></details>

授权服务器 必须 对照预先注册的值验证精确的重定向URI，以防止重定向攻击。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers MUST validate exact redirect URIs against pre-registered values to prevent redirection attacks.</p></details>

MCP 客户端 应该 在授权码中使用和验证状态参数，并丢弃任何不包括或与原始状态不匹配的结果。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD use and verify state parameters in the authorization code flow and discard any results that do not include or have a mismatch with the original state.</p></details>

授权服务器 必须 采取预防措施，防止用户代理重新定向到不信任的URI，采纳 OAuth 2.1 节7.1.2.2条提出的建议。

[OAuth 2.1 Section 7.12.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.12.2)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers MUST take precautions to prevent redirecting user agents to untrusted URI's, following suggestions laid out in OAuth 2.1 Section 7.12.2</p></details>

授权服务器 应该 只有在用户代理信任重定向 URI时，才会自动重定向。 如果URI不可信，授权服务器 可以 通知用户，并依靠用户做出正确的决定。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers SHOULD only automatically redirect the user agent if it trusts the redirection URI. If the URI is not trusted, the authorization server MAY inform the user and rely on the user to make the correct decision.</p></details>

### 客户端ID 元数据文档安全

在执行客户身份元数据文档时，授权服务器 必须 考虑 OAuth 客户身份元数据文档第6节中详述的安全影响。 主要考虑因素包括：

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00#name-security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>When implementing Client ID Metadata Documents, authorization servers MUST consider the security implications detailed in OAuth Client ID Metadata Document, Section 6. Key considerations include:</p></details>

#### 服务器滥用保护

授权服务器从未知客户端中获取一个 URL 输入并获取该 URL。 一个恶意客户端可以使用它来触发授权服务器向任意的URL提出请求，例如向私有管理端点请求授权服务器可以访问。

<details class="mcp-en"><summary>英文对照</summary><p>The authorization server takes a URL as input from an unknown client and fetches that URL. A malicious client could use this to trigger the authorization server to make requests to arbitrary URLs, such as requests to private administration endpoints the authorization server has access to.</p></details>

授权服务器获取元数据文件 应该 考虑服务器-Side请求伪造(SSRF)风险，如 OAuth 客户端ID元数据文档：服务器侧请求伪造(SSRF)攻击。

[参考链接](https://developer.mozilla.org/docs/Web/Security/Attacks/SSRF) · [参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00#name-server-side-request-forgery)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers fetching metadata documents SHOULD consider Server-Side Request Forgery (SSRF) risks, as described in OAuth Client ID Metadata Document: Server Side Request Forgery (SSRF) Attacks.</p></details>

#### 本地主机重定向 URI 风险

客户ID元数据文档无法防止 `localhost` URL 冒充自己。 攻击者可以通过以下方式自称为任何客户：

<details class="mcp-en"><summary>英文对照</summary><p>Client ID Metadata Documents cannot prevent &#96;localhost&#96; URL impersonation by themselves. An attacker can claim to be any client by:</p></details>

1. 提供合法客户端的元数据 URL作为他们的 `client_id`

<details class="mcp-en"><summary>英文对照</summary><p>1. Providing the legitimate client's metadata URL as their &#96;client_id&#96;</p></details>

2. 绑定在任何 `localhost` 端口，并将此地址作为方向调整\_uri

<details class="mcp-en"><summary>英文对照</summary><p>2. Binding to any &#96;localhost&#96; port, and providing that address as the redirect_uri</p></details>

3. 用户批准时通过方向接收授权码

<details class="mcp-en"><summary>英文对照</summary><p>3. Receiving the authorization code via the redirect when the user approves</p></details>

服务器会看到合法的客户端元数据文档，用户会看到合法的客户端名称，使得攻击检测变得困难。

<details class="mcp-en"><summary>英文对照</summary><p>The server will see the legitimate client's metadata document and the user will see the legitimate client's name, making attack detection difficult.</p></details>

授权服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers:</p></details>

- 应该 显示 `localhost` 的额外警告 -只重定向 URI

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD display additional warnings for &#96;localhost&#96;-only redirect URIs</p></details>

- 可以 需要为加强安全而建立更多的证明机制

<details class="mcp-en"><summary>英文对照</summary><p>- MAY require additional attestation mechanisms for enhanced security</p></details>

- 必须 在授权期间明确显示方向调整的 URI主机名

<details class="mcp-en"><summary>英文对照</summary><p>- MUST clearly display the redirect URI hostname during authorization</p></details>

#### 信托政策

授权服务器 可以 执行基于域的信任政策：

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers MAY implement domain-based trust policies:</p></details>

- 信任域的许可列表(用于受保护的服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- Allowlists for trusted domains (for protected servers)</p></details>

- 接受任何HTTPS `client_id` (用于打开的服务器)

<details class="mcp-en"><summary>英文对照</summary><p>- Accept any HTTPS &#96;client_id&#96; (for open servers)</p></details>

-对未知域进行身份检查

<details class="mcp-en"><summary>英文对照</summary><p>- Reputation checks for unknown domains</p></details>

-基于域龄或证书验证的限制

<details class="mcp-en"><summary>英文对照</summary><p>- Restrictions based on domain age or certificate validation</p></details>

- 突出显示CIMD和其他关联客户端主机名，以防止钓鱼

<details class="mcp-en"><summary>英文对照</summary><p>- Display the CIMD and other associated client hostnames prominently to prevent phishing</p></details>

服务器对其访问政策保持全面控制。

<details class="mcp-en"><summary>英文对照</summary><p>Servers maintain full control over their access policies.</p></details>

### 被混淆的副问题

攻击者可以利用 MCP 服务器作为第三方API的中介，导致混淆的副弱点。 通过使用被盗授权码，他们可以不经用户同意而获得访问令牌。

[参考链接](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices#confused-deputy-problem)

<details class="mcp-en"><summary>英文对照</summary><p>Attackers can exploit MCP servers acting as intermediaries to third-party APIs, leading to confused deputy vulnerabilities. By using stolen authorization codes, they can obtain access tokens without user consent.</p></details>

MCP 使用静态客户端ID的代理服务器 必须 在转发到第三方授权服务器之前，每个动态注册客户端都获得用户同意(可能需要额外的同意).

<details class="mcp-en"><summary>英文对照</summary><p>MCP proxy servers using static client IDs MUST obtain user consent for each dynamically registered client before forwarding to third-party authorization servers (which may require additional consent).</p></details>

### 访问禁制令

攻击者可以获得未经授权的访问权或以其他方式损害一个 MCP 服务器，如果服务器接受为其他资源发布的令牌。

<details class="mcp-en"><summary>英文对照</summary><p>An attacker can gain unauthorized access or otherwise compromise an MCP server if the server accepts tokens issued for other resources.</p></details>

这种脆弱性有两个关键方面：

<details class="mcp-en"><summary>英文对照</summary><p>This vulnerability has two critical dimensions:</p></details>

1. 观众验证失败。 当一个 MCP 服务器没有验证是否专门为其准备了代币(例如，通过观众主张，如RFC9068所述)，它可能接受最初为其他服务发行的代币。 这打破了一个基本的 OAuth 安全边界，允许攻击者在不同的服务上重复使用合法的信物，而这种信物是超出预期的。

[RFC9068](https://www.rfc-editor.org/rfc/rfc9068.html)

<details class="mcp-en"><summary>英文对照</summary><p>1. Audience validation failures. When an MCP server doesn't verify that tokens were specifically intended for it (for example, via the audience claim, as mentioned in RFC9068), it may accept tokens originally issued for other services. This breaks a fundamental OAuth security boundary, allowing attackers to reuse legitimate tokens across different services than intended.</p></details>

2. 托肯传球 如果 MCP 服务器不仅接受有不正确受众的符号，而且还将这些未修改的符号转发给下游服务，那么就有可能引起"被混淆的副手"问题， ，下游API可能错误地相信该符号，仿佛它来自 MCP 服务器，或者假设该符号被上游API验证。 更多详情见《安保最佳做法指南》的托肯通道部分。

["confused deputy" problem](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#confused-deputy-problem) · [Token Passthrough section](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices#token-passthrough)

<details class="mcp-en"><summary>英文对照</summary><p>2. Token passthrough. If the MCP server not only accepts tokens with incorrect audiences but also forwards these unmodified tokens to downstream services, it can potentially cause the "confused deputy" problem, where the downstream API may incorrectly trust the token as if it came from the MCP server or assume the token was validated by the upstream API. See the Token Passthrough section of the Security Best Practices guide for additional details.</p></details>

MCP 服务器 必须 处理请求前验证访问令牌，确保访问令牌是专门为 MCP 服务器发布的，并采取一切必要措施确保不向未经授权的当事人返还数据。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST validate access tokens before processing the request, ensuring the access token is issued specifically for the MCP server, and take all necessary steps to ensure no data is returned to unauthorized parties.</p></details>

A MCP 服务器 必须 遵循 OAuth 2.1 -第5.2节中的准则，验证入境的符号。

[OAuth 2.1 - Section 5.2](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#section-5.2)

<details class="mcp-en"><summary>英文对照</summary><p>A MCP server MUST follow the guidelines in OAuth 2.1 - Section 5.2 to validate inbound tokens.</p></details>

MCP 服务器 必须 只接受专为自身设计的符号， 必须 拒绝不包含在观众诉求中的符号，或以其他方式证实它们是符号的预定收件人。 详情请见安全最佳做法Token通道部分。

[参考链接](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices#token-passthrough)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST only accept tokens specifically intended for themselves and MUST reject tokens that do not include them in the audience claim or otherwise verify that they are the intended recipient of the token. See the Security Best Practices Token Passthrough section for details.</p></details>

如果 MCP 服务器向上游API提出请求，它可能作为他们的 OAuth 客户端。 上游API所使用的访问令牌是单独的令牌，由上游授权服务器发行。 MCP 服务器 不得 通过从 MCP 客户端收到的信使。

<details class="mcp-en"><summary>英文对照</summary><p>If the MCP server makes requests to upstream APIs, it may act as an OAuth client to them. The access token used at the upstream API is a separate token, issued by the upstream authorization server. The MCP server MUST NOT pass through the token it received from the MCP client.</p></details>

MCP 客户 必须 执行和使用 RFC 8707 中定义的 `resource` 参数—— OAuth 2.0 的资源指标，以明确指定要请求该符号的目标资源。 这一要求符合 RFC 9728 第7.4节中的建议。 这确保了接入符与预定资源挂钩，不能在不同服务中被滥用。

[参考链接](https://www.rfc-editor.org/rfc/rfc8707.html) · [RFC 9728 Section 7.4](https://datatracker.ietf.org/doc/html/rfc9728#section-7.4)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST implement and use the &#96;resource&#96; parameter as defined in RFC 8707 - Resource Indicators for OAuth 2.0 to explicitly specify the target resource for which the token is being requested. This requirement aligns with the recommendation in RFC 9728 Section 7.4. This ensures that access tokens are bound to their intended resources and cannot be misused across different services.</p></details>

## MCP 授权扩展

核心协议有几处授权延长，界定了额外的授权机制。 这些扩展内容是：

<details class="mcp-en"><summary>英文对照</summary><p>There are several authorization extensions to the core protocol that define additional authorization mechanisms. These extensions are:</p></details>

-可选 - 执行可以选择采用这些扩展

<details class="mcp-en"><summary>英文对照</summary><p>- Optional - Implementations can choose to adopt these extensions</p></details>

- 添加 - 扩展不修改或中断核心协议功能;在保留核心协议行为的同时添加新能力

<details class="mcp-en"><summary>英文对照</summary><p>- Additive - Extensions do not modify or break core protocol functionality; they add new capabilities while preserving core protocol behavior</p></details>

-可编译 - 扩展是模块化的，设计上可以不发生冲突地合作，使执行可以同时采用多个扩展。

<details class="mcp-en"><summary>英文对照</summary><p>- Composable - Extensions are modular and designed to work together without conflicts, allowing implementations to adopt multiple extensions simultaneously</p></details>

- 独立版本 - 扩展遵循核心 MCP 版本周期，但可根据需要采用独立版本

<details class="mcp-en"><summary>英文对照</summary><p>- Versioned independently - Extensions follow the core MCP versioning cycle but may adopt independent versioning as needed</p></details>

支持扩展列表可在 MCP 授权扩展存储器中找到。

[MCP Authorization Extensions](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>A list of supported extensions can be found in the MCP Authorization Extensions repository.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
