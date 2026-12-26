---
title: "授权服务器发现"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 授权服务器发现

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/basic/authorization/authorization-server-discovery.mdx)

> Authorization Server Discovery
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文描述了 MCP 服务器向 MCP 客户端发布其相关授权服务器广告的机制，以及 MCP 客户端可以确定授权服务器端点和支持能力时的发现过程。

<details class="mcp-en"><summary>英文对照</summary><p>This document describes the mechanisms by which MCP servers advertise their associated authorization servers to MCP clients, as well as the discovery process through which MCP clients can determine authorization server endpoints and supported capabilities.</p></details>

## 授权服务器位置

MCP 服务器 必须 执行 OAuth 2.0 保护资源元数据(RFC9728)规范，以指示授权服务器的位置。 MCP 服务器返回的受保护资源元数据文档必须包含 `authorization_servers` 字段，且至少列出一个授权服务器。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST implement the OAuth 2.0 Protected Resource Metadata (RFC9728) specification to indicate the locations of authorization servers. The Protected Resource Metadata document returned by the MCP server MUST include the &#96;authorization_servers&#96; field containing at least one authorization server.</p></details>

`authorization_servers` 的具体用途超出了这一规范的范围;执行者应当查阅 OAuth 2.0 保护资源元数据(RFC9728)，以指导实施细节。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>The specific use of &#96;authorization_servers&#96; is beyond the scope of this specification; implementers should consult OAuth 2.0 Protected Resource Metadata (RFC9728) for guidance on implementation details.</p></details>

执行者应当注意，保护资源元数据文件可以定义多个授权服务器。 选择使用哪一个授权服务器的责任在于 MCP 客户端，遵循RFC9728第7.6节"授权服务器"中规定的准则。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9728#name-authorization-servers)

<details class="mcp-en"><summary>英文对照</summary><p>Implementors should note that Protected Resource Metadata documents can define multiple authorization servers. The responsibility for selecting which authorization server to use lies with the MCP client, following the guidelines specified in RFC9728 Section 7.6 "Authorization Servers".</p></details>

当多个授权服务器在 `authorization_servers` 中列出时，每个服务器都是一个独立的 OAuth 2.0 授权服务器。 符合 RFC 6749 第2.2节，客户端识别特征是发布它们的授权服务器独有的。 客户 必须 每个授权服务器分别维持注册状态(客户证书，令牌), 不得 假设一个授权服务器有效的证书将被另一个服务器接受。 参见授权服务器绑定客户端证书与发布授权服务器连接的要求。

[RFC 6749 Section 2.2](https://datatracker.ietf.org/doc/html/rfc6749#section-2.2) · [客户端注册](/mcp/zh/specification/draft/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>When multiple authorization servers are listed in &#96;authorization_servers&#96;, each is an independent OAuth 2.0 authorization server. Consistent with RFC 6749 Section 2.2, client identifiers are unique to the authorization server that issued them. Clients MUST maintain separate registration state (client credentials, tokens) per authorization server and MUST NOT assume that credentials valid for one authorization server will be accepted by another. See Authorization Server Binding for the requirements on associating client credentials with the authorization server that issued them.</p></details>

## 保护资源元数据发现要求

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

MCP 客户端必须能够解析 `WWW-Authenticate` 头，并正确处理服务器返回的 `HTTP 401 Unauthorized`。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST be able to parse &#96;WWW-Authenticate&#96; headers and respond appropriately to &#96;HTTP 401 Unauthorized&#96; responses from the MCP server.</p></details>

服务器还可以在 `WWW-Authenticate` 挑战中包含一个 `scope` 参数，以表示访问资源所需的范围;范围语义和相关客户端行为在范围选择策略部分中定义。

[授权](/mcp/zh/specification/draft/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Servers can also include a &#96;scope&#96; parameter in the &#96;WWW-Authenticate&#96; challenge to indicate the scopes required for accessing the resource; the scope semantics and the associated client behavior are defined in the Scope Selection Strategy section.</p></details>

## 授权服务器元数据发现

MCP 使用 RFC 8414 第 3.1 节定义的默认 well-known URI 后缀 `oauth-authorization-server` 发现授权服务器元数据。 MCP 没有定义一个应用程序特有的知名URI后缀。

[RFC 8414 Section 3.1](https://datatracker.ietf.org/doc/html/rfc8414#section-3.1)

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses the default &#96;oauth-authorization-server&#96; well-known URI suffix defined in RFC 8414 Section 3.1 for authorization server metadata discovery. MCP does not define an application-specific well-known URI suffix.</p></details>

要处理不同的发行商URL格式，并确保与 OAuth 2.0 授权服务器元数据以及 OpenID Connect 发现1.0规范， MCP 客户端 必须 在发现授权服务器元数据时尝试多个知名端点。

<details class="mcp-en"><summary>英文对照</summary><p>To handle different issuer URL formats and ensure interoperability with both OAuth 2.0 Authorization Server Metadata and OpenID Connect Discovery 1.0 specifications, MCP clients MUST attempt multiple well-known endpoints when discovering authorization server metadata.</p></details>

发现方法基于 RFC 8414 节"授权服务器元数据请求" OAuth 2.0 ，授权服务器元数据发现 RFC 8414 节"兼容性说明" OpenID Connect ，发现1.0互操作性。

[参考链接](https://datatracker.ietf.org/doc/html/rfc8414#section-3.1) · [参考链接](https://datatracker.ietf.org/doc/html/rfc8414#section-5)

<details class="mcp-en"><summary>英文对照</summary><p>The discovery approach is based on RFC 8414 Section 3.1 "Authorization Server Metadata Request" for OAuth 2.0 Authorization Server Metadata discovery and RFC 8414 Section 5 "Compatibility Notes" for OpenID Connect Discovery 1.0 interoperability.</p></details>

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

在检索元数据文档后， MCP 客户端 必须 按照RFC8414第3.3节或 OpenID Connect 节的要求验证它：发现部分4.3:文档 必须 中的 `issuer` 值与用于构建著名URL的发行者标识符完全相同。 如果两者不同，客户端 不得 使用元数据。 例如，从 `https://attacker.example/.well-known/oauth-authorization-server` 中获取的包含 `"issuer": "https://honest.example"` 必须 的文档会被否决。

[RFC8414 Section 3.3](https://datatracker.ietf.org/doc/html/rfc8414#section-3.3) · [参考链接](https://openid.net/specs/openid-connect-discovery-1_0.html#ProviderConfigurationValidation)

<details class="mcp-en"><summary>英文对照</summary><p>After retrieving a metadata document, MCP clients MUST validate it as required by RFC8414 Section 3.3 or OpenID Connect Discovery Section 4.3: the &#96;issuer&#96; value in the document MUST be identical to the issuer identifier used to construct the well-known URL. If they differ, the client MUST NOT use the metadata. For example, a document fetched from &#96;https://attacker.example/.well-known/oauth-authorization-server&#96; that contains &#96;"issuer": "https://honest.example"&#96; MUST be rejected.</p></details>

## 序列图

下图概述了一个实例流：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram outlines an example flow:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client&#10;    participant M as MCP Server (Resource Server)&#10;    participant A as Authorization Server&#10;&#10;    Note over C: Attempt unauthenticated MCP request&#10;    C-&gt;&gt;M: MCP request without token&#10;    M--&gt;&gt;C: HTTP 401 Unauthorized (may include WWW-Authenticate header)&#10;&#10;    alt Header includes resource_metadata&#10;        Note over C: Extract resource_metadata URL from header&#10;        C-&gt;&gt;M: GET resource_metadata URI&#10;        M--&gt;&gt;C: Resource metadata with authorization server URL&#10;    else No resource_metadata in header&#10;        Note over C: Fallback to well-known URI probing&#10;        Note over M: _Not applicable if the MCP server is at the root_&#10;        C-&gt;&gt;M: GET /.well-known/oauth-protected-resource/mcp&#10;        alt Sub-path metadata found&#10;            M--&gt;&gt;C: Resource metadata with authorization server URL&#10;        else Sub-path not found&#10;            C-&gt;&gt;M: GET /.well-known/oauth-protected-resource&#10;            alt Root metadata found&#10;                M--&gt;&gt;C: Resource metadata with authorization server URL&#10;            else Root metadata not found&#10;                Note over C: Abort or use pre-configured values&#10;            end&#10;        end&#10;    end&#10;&#10;    Note over C: Validate RS metadata,&lt;br /&gt;build AS metadata URL&#10;&#10;    C-&gt;&gt;A: GET Authorization server metadata endpoint&#10;    Note over C,A: Try OAuth 2.0 and OpenID Connect&lt;br/&gt;discovery endpoints in priority order&#10;    A--&gt;&gt;C: Authorization server metadata&#10;&#10;    Note over C,A: OAuth 2.1 authorization flow happens here&#10;&#10;    C-&gt;&gt;A: Token request&#10;    A--&gt;&gt;C: Access token&#10;&#10;    C-&gt;&gt;M: MCP request with access token&#10;    M--&gt;&gt;C: MCP response&#10;    Note over C,M: MCP communication continues with valid token</code></pre>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
