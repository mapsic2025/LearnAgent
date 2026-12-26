---
title: "理解 MCP 授权"
outline: 2
prev: false
next: false
editLink: false
---

# 理解 MCP 授权

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tutorials/security/authorization.mdx)

> Understanding Authorization in MCP
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

学习如何执行安全授权 MCP 服务器使用 OAuth 2.1 保护敏感资源和操作

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to implement secure authorization for MCP servers using OAuth 2.1 to protect sensitive resources and operations</p></details>

模型上下文协议 ( MCP )中的授权保证了对 MCP 服务器暴露的敏感资源和操作的获取。 如果您的 MCP 服务器处理用户数据或行政动作，授权只允许用户达到其端点。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization in the Model Context Protocol (MCP) secures access to sensitive resources and operations exposed by MCP servers. If your MCP server handles user data or administrative actions, authorization lets only permitted users reach its endpoints.</p></details>

MCP 授权随之而来 OAuth 2.1 ，并配合任何符合其要求的授权或身份系统。 此指南解释流量，然后显示如何保护一个小服务器。 全部要求载于授权说明。

[OAuth 2.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13) · [授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP authorization follows OAuth 2.1 and works with any authorization or identity system that meets its requirements. This guide explains the flow, then shows how to protect a small server. The full requirements are in the Authorization specification.</p></details>

## 你什么时候使用授权?

MCP 服务器可选授权。 强烈建议：

<details class="mcp-en"><summary>英文对照</summary><p>Authorization is optional for MCP servers. It is strongly recommended when:</p></details>

-您的服务器使用用户特定数据，如电子邮件、文档或数据库

<details class="mcp-en"><summary>英文对照</summary><p>- Your server works with user-specific data such as emails, documents, or databases</p></details>

-你需要审计谁做了哪些行动

<details class="mcp-en"><summary>英文对照</summary><p>- You need to audit who performed which actions</p></details>

-您的服务器允许访问需要用户同意的其API

<details class="mcp-en"><summary>英文对照</summary><p>- Your server grants access to its APIs that require user consent</p></details>

-你为企业环境而建严格进入控制

<details class="mcp-en"><summary>英文对照</summary><p>- You're building for enterprise environments with strict access controls</p></details>

-您想要对每个用户的用法进行评分限制或跟踪

<details class="mcp-en"><summary>英文对照</summary><p>- You want to rate-limit or track usage per user</p></details>

**提示**

本地 MCP 服务器的授权

<details class="mcp-en"><summary>英文对照</summary><p>Authorization for Local MCP Servers</p></details>

本指南中的 OAuth 流是用于基于HTTP的传输。 使用 stdio 传输的服务器应该从环境中获取证书。 它们在当地运行，因此也可以使用嵌入在服务器中的库的证书。

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>The OAuth flow in this guide is for HTTP-based transports. Servers that use the stdio transport should retrieve credentials from the environment instead. They run locally, so they can also use credentials from libraries embedded in the server.</p></details>

## 授权流程：一步一步

三方参参。 您的 MCP 服务器是 OAuth 资源服务器。 在这个角色中，它验证了访问符，而不发布。 MCP 客户端是 OAuth 客户端代表用户行事。 授权服务器认证用户，并为您签发令牌 MCP 服务器。 它可以是单独的服务，也可以与 MCP 服务器一起托管。

<details class="mcp-en"><summary>英文对照</summary><p>Three parties take part. Your MCP server is an OAuth resource server. In this role it validates access tokens and doesn't issue them. The MCP client is an OAuth client acting on behalf of a user. The authorization server authenticates the user and issues tokens for your MCP server. It can be a separate service or be hosted together with the MCP server.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as Browser&#10;    participant C as MCP Client&#10;    participant M as MCP Server&#10;    participant A as Authorization Server&#10;&#10;    C-&gt;&gt;M: MCP request without a token&#10;    M--&gt;&gt;C: 401 with WWW-Authenticate&#10;    C-&gt;&gt;M: GET Protected Resource Metadata&#10;    M--&gt;&gt;C: authorization_servers, scopes_supported&#10;    C-&gt;&gt;A: GET authorization server metadata&#10;    A--&gt;&gt;C: Endpoints and capabilities&#10;    Note over C,A: Client identifies itself:&lt;br/&gt;pre-registered ID or metadata document&#10;    Note over C: Record the issuer&#10;    C-&gt;&gt;B: Open authorization URL&lt;br/&gt;(PKCE challenge, resource, scope)&#10;    B-&gt;&gt;A: User logs in and consents&#10;    A--&gt;&gt;B: Redirect with code and iss&#10;    B-&gt;&gt;C: Authorization code&#10;    Note over C: Validate iss&#10;    C-&gt;&gt;A: Code, PKCE verifier, resource&#10;    A--&gt;&gt;C: Access token for this MCP server&#10;    C-&gt;&gt;M: MCP request with the token&#10;    M--&gt;&gt;C: MCP response</code></pre>

#### 初始请求

当客户端在没有有效符号的情况下发送请求时，您的服务器会以 `401 Unauthorized` 回应。 `WWW-Authenticate` 标题可以指：保护资源元数据 (PRM)文件。 它还应说明获取资源所需的范围。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>When a client sends a request without a valid token, your server responds with &#96;401 Unauthorized&#96;. The &#96;WWW-Authenticate&#96; header can point to the Protected Resource Metadata (PRM) document. It should also name the scopes needed to access the resource.</p></details>

*http*

<pre v-pre><code>HTTP/1.1 401 Unauthorized&#10;WWW-Authenticate: Bearer resource_metadata="https://your-server.com/.well-known/oauth-protected-resource/mcp",&#10;                         scope="mcp:tools"</code></pre>

客户端应当要求将质疑中命名的瞄准镜。 如果质疑没有名字，它应该要求所有在PRM文件 `scopes_supported` 中的内容。 如果也缺少这个参数，则会忽略 `scope` 参数。 见范围选择战略。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The client should request the scopes named in the challenge. If the challenge names none, it should request everything in the PRM document's &#96;scopes_supported&#96;. If that is missing too, it leaves out the &#96;scope&#96; parameter. See Scope Selection Strategy.</p></details>

一个服务器必须包含 `resource_metadata` 指针，或者在著名的URI中服务PRM文档。 二者能兼能成就。 当指针缺失时，客户端首先尝试 `/.well-known/oauth-protected-resource` ，然后是 MCP 端点的路径。 然后它会尝试同样的URL而不使用路径。 参见"保护资源元数据发现要求".

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>A server must include the &#96;resource_metadata&#96; pointer or serve the PRM document at a well-known URI. It can do both. When the pointer is missing, the client first tries &#96;/.well-known/oauth-protected-resource&#96; followed by the path of the MCP endpoint. It then tries the same URL without the path. See Protected Resource Metadata Discovery Requirements.</p></details>

#### 保护资源元数据发现

客户端获取PRM文档，以了解哪些授权服务器 MCP 服务器信任。 `authorization_servers` 必须至少包含一个条目。

<details class="mcp-en"><summary>英文对照</summary><p>The client fetches the PRM document to learn which authorization servers the MCP server trusts. &#96;authorization_servers&#96; must contain at least one entry.</p></details>

*json*

<pre v-pre><code>{&#10;  "resource": "https://your-server.com/mcp",&#10;  "authorization_servers": ["https://auth.your-server.com"],&#10;  "scopes_supported": ["mcp:tools"]&#10;}</code></pre>

`resource` 识别您的 MCP 服务器。 使用客户端连接的精确的 URL。 RFC 9728 第3.3节说客户不得使用 `resource` 不匹配的文件。

[RFC 9728 Section 3.3](https://datatracker.ietf.org/doc/html/rfc9728#section-3.3)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;resource&#96; identifies your MCP server. Use the exact URL that clients connect to. RFC 9728 Section 3.3 says clients must not use a document whose &#96;resource&#96; doesn't match.</p></details>

#### 授权服务器发现

客户端选择一个授权服务器并获取其元数据。 元数据可以在 OAuth 2.0 授权服务器元数据或 OpenID Connect 发现URL上。 客户端必须支持两者，并按规范定义的顺序尝试URL.

[参考链接](https://datatracker.ietf.org/doc/html/rfc8414) · [OpenID Connect Discovery](https://openid.net/specs/openid-connect-discovery-1_0.html) · [授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>The client picks an authorization server and fetches its metadata. The metadata can be at an OAuth 2.0 Authorization Server Metadata or an OpenID Connect Discovery URL. Clients must support both and try the URLs in the order the specification defines.</p></details>

*json*

<pre v-pre><code>{&#10;  "issuer": "https://auth.your-server.com",&#10;  "authorization_endpoint": "https://auth.your-server.com/authorize",&#10;  "token_endpoint": "https://auth.your-server.com/token",&#10;  "jwks_uri": "https://auth.your-server.com/jwks",&#10;  "response_types_supported": ["code"],&#10;  "grant_types_supported": ["authorization_code", "refresh_token"],&#10;  "token_endpoint_auth_methods_supported": ["none"],&#10;  "code_challenge_methods_supported": ["S256"],&#10;  "client_id_metadata_document_supported": true,&#10;  "authorization_response_iss_parameter_supported": true&#10;}</code></pre>

客户端必须检查其中两个值：

<details class="mcp-en"><summary>英文对照</summary><p>The client must check two of these values:</p></details>

- `issuer` 必须与用于构建元数据URL的发行者标识符完全相同。 如果不是，客户端不得使用该文档。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;issuer&#96; must be identical to the issuer identifier used to build the metadata URL. If it isn't, the client must not use the document.</p></details>

- `code_challenge_methods_supported` 必须在场。 如果它缺席，客户端必须拒绝继续，因为授权服务器不支持PKCE.

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;code_challenge_methods_supported&#96; must be present. If it's absent, the client must refuse to proceed, because the authorization server doesn't support PKCE.</p></details>

#### 客户端注册

客户端需要授权服务器接受的客户端ID. 客户登记办法概述了这些备选方案。

[Client Registration Approaches](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization#client-registration-approaches)

<details class="mcp-en"><summary>英文对照</summary><p>The client needs a client ID that the authorization server accepts. The options are summarized in Client Registration Approaches.</p></details>

#### 用户授权

客户端在" `authorization_endpoint` "打开浏览器。 请求包括一个PKCE `code_challenge` 和 `resource` 参数 ( RFC 8707 )，设置到 MCP 服务器的 URL:

[PKCE](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.5.2) · [RFC 8707](https://datatracker.ietf.org/doc/html/rfc8707)

<details class="mcp-en"><summary>英文对照</summary><p>The client opens a browser at the &#96;authorization_endpoint&#96;. The request includes a PKCE &#96;code_challenge&#96; and the &#96;resource&#96; parameter (RFC 8707), set to the MCP server's URL:</p></details>

*http*

<pre v-pre><code>GET /authorize?response_type=code&#10;    &amp;client_id=https%3A%2F%2Fapp.example.com%2Foauth%2Fclient-metadata.json&#10;    &amp;redirect_uri=http%3A%2F%2F127.0.0.1%3A8090%2Fcallback&#10;    &amp;scope=mcp%3Atools&#10;    &amp;resource=https%3A%2F%2Fyour-server.com%2Fmcp&#10;    &amp;code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM&#10;    &amp;code_challenge_method=S256&#10;    &amp;state=af0ifjsldkj HTTP/1.1&#10;Host: auth.your-server.com</code></pre>

此示例中的行间断只为方便阅读。

<details class="mcp-en"><summary>英文对照</summary><p>The line breaks in this example are only there to make it easier to read.</p></details>

在用户登录并表示同意后，授权服务器会以一个 `code` 和 `state` 重新定向给客户端。 如果支持 RFC 9207 ，它也返回 `iss` .

[RFC 9207](https://datatracker.ietf.org/doc/html/rfc9207)

<details class="mcp-en"><summary>英文对照</summary><p>After the user logs in and consents, the authorization server redirects back to the client with a &#96;code&#96; and the &#96;state&#96;. If it supports RFC 9207, it also returns &#96;iss&#96;.</p></details>

在打开浏览器之前，客户端必须从已验证的元数据中记录 `issuer` . 在交换代码之前，它必须针对该发行方验证 `iss` ，而不使这两个值都正常化。 如果授权服务器广告支持 `iss` ，客户端必须拒绝一个不支持的响应。 相同的检查适用于错误反应。 如果失败，客户端不得对错误采取行动或显示错误。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Before it opens the browser, the client must record the &#96;issuer&#96; from the validated metadata. Before it exchanges the code, it must validate &#96;iss&#96; against that issuer, without normalizing either value. If the authorization server advertises support for &#96;iss&#96;, the client must reject a response that leaves it out. The same check applies to error responses. If it fails, the client must not act on the error or display it.</p></details>

客户端还应当丢弃一个 `state` 缺失或与其发送的值不同的响应。

<details class="mcp-en"><summary>英文对照</summary><p>The client should also discard a response whose &#96;state&#96; is missing or different from the value it sent.</p></details>

客户端随后将代码，PKCE验证器，和相同的 `resource` 值发送到 `token_endpoint` . 它收到访问令牌，授权服务器也可以选择返回刷新令牌：

<details class="mcp-en"><summary>英文对照</summary><p>The client then sends the code, the PKCE verifier, and the same &#96;resource&#96; value to the &#96;token_endpoint&#96;. It receives an access token, and the authorization server can choose to return a refresh token too:</p></details>

*json*

<pre v-pre><code>{&#10;  "access_token": "eyJhbGciOiJSUzI1NiIs...",&#10;  "token_type": "Bearer",&#10;  "expires_in": 3600,&#10;  "scope": "mcp:tools"&#10;}</code></pre>

#### 正在提出认证请求

客户端在每个HTTP请求的 `Authorization` 请求头中发送访问令牌，而从不在 URL 中：

<details class="mcp-en"><summary>英文对照</summary><p>The client sends the access token in the &#96;Authorization&#96; header of every HTTP request, and never in the URL:</p></details>

*http*

<pre v-pre><code>POST /mcp HTTP/1.1&#10;Host: your-server.com&#10;Authorization: Bearer eyJhbGciOiJSUzI1NiIs...&#10;Content-Type: application/json&#10;Accept: application/json, text/event-stream&#10;MCP-Protocol-Version: 2026-07-28&#10;Mcp-Method: tools/list&#10;&#10;{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/list",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;}</code></pre>

在处理请求之前， MCP 服务器验证了该令牌，并检查该令牌是为这个服务器发布的。 无效或过期的符号获得一个 `401` .

<details class="mcp-en"><summary>英文对照</summary><p>Before it processes the request, the MCP server validates the token and checks that the token was issued for this server. An invalid or expired token gets a &#96;401&#96;.</p></details>

如果该符号是有效的但缺乏范围，服务器应该以 `403 Forbidden` 和 `insufficient_scope` 挑战回应：

<details class="mcp-en"><summary>英文对照</summary><p>If the token is valid but lacks a scope, the server should respond with &#96;403 Forbidden&#96; and an &#96;insufficient_scope&#96; challenge:</p></details>

*http*

<pre v-pre><code>HTTP/1.1 403 Forbidden&#10;WWW-Authenticate: Bearer error="insufficient_scope",&#10;                         scope="mcp:tools",&#10;                         resource_metadata="https://your-server.com/.well-known/oauth-protected-resource/mcp"</code></pre>

然后客户端应启动一个逐步增加的授权流。 它要求将挑战的范围与它以前所要求的范围结合起来，并应限制它重复讨论的次数。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The client should then start a step-up authorization flow. It requests the scopes in the challenge together with the scopes it requested before, and it should limit how often it retries.</p></details>

## 客户注册办法

| 方针<br><small>Approach</small> | 何时使用<br><small>When to Use</small> |
| --- | --- |
| 预先登记<br><small>Pre-registration</small> | 客户端已经拥有此授权服务器的证书<br><small>The client already has credentials for this authorization server</small> |
| 客户端ID 元数据文档<br><small>Client ID Metadata Documents</small> | 客户端和服务器没有前置关系( 最常见的)<br><small>Client and server have no prior relationship (most common)</small> |

支持两者的客户端应该按照这个顺序进行尝试。 如果两者都不具备，它应当要求用户输入客户端ID，如果有客户端，则输入客户端的秘密，这是在授权服务器注册的客户端之一。 参见客户注册。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>A client that supports both should try them in that order. If neither is available, it should ask the user to enter the client ID, and the client secret if there is one, of a client registered with the authorization server. See Client Registration.</p></details>

**警告**

动态客户端注册(DCR)作为协议版本的弃用 `2026-07-28` . 新实施应当使用客户身份元数据文档。

[已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated) · [Client ID Metadata Documents](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization#client-id-metadata-documents)

<details class="mcp-en"><summary>英文对照</summary><p>Dynamic Client Registration (DCR) is deprecated as of protocol version &#96;2026-07-28&#96;. New implementations should use Client ID Metadata Documents (CIMD) instead.</p></details>

现有客户端可以在向用户询问客户端ID和秘密之前，倒回到DCR. 如果授权服务器不支持CIMD，并允许客户端通过它的运行时间注册 `registration_endpoint` ，则此规定适用。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>Existing clients can fall back to DCR before asking the user for a client ID and secret. This is applicable if the authorization server doesn't support CIMD and allows clients to register at runtime through its &#96;registration_endpoint&#96;.</p></details>

### 客户端ID 元数据文档

客户端使用客户端ID元数据文档(CIMD)，客户端使用HTTPS URL作为其 `client_id` ，并在那里主机JSON文档。 授权服务器接收文档，并在收到授权请求时予以验证。

[Client ID Metadata Document](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>With a Client ID Metadata Document (CIMD), the client uses an HTTPS URL as its &#96;client_id&#96; and hosts a JSON document there. The authorization server fetches the document and validates it when it receives an authorization request.</p></details>

*json*

<pre v-pre><code>{&#10;  "client_id": "https://app.example.com/oauth/client-metadata.json",&#10;  "client_name": "Example MCP Client",&#10;  "redirect_uris": ["http://127.0.0.1:8090/callback"],&#10;  "grant_types": ["authorization_code", "refresh_token"],&#10;  "response_types": ["code"],&#10;  "token_endpoint_auth_method": "none"&#10;}</code></pre>

URL必须使用 `https` ，并包含一个路径，例如 `/oauth/client-metadata.json` . 文件必须至少包含 `client_id` , `client_name` , `redirect_uris` ，其 `client_id` 必须准确匹配URL.

<details class="mcp-en"><summary>英文对照</summary><p>The URL must use &#96;https&#96; and contain a path, such as &#96;/oauth/client-metadata.json&#96;. The document must contain at least &#96;client_id&#96;, &#96;client_name&#96;, and &#96;redirect_uris&#96;, and its &#96;client_id&#96; must match the URL exactly.</p></details>

授权服务器以 `"client_id_metadata_document_supported": true` 发布广告支持。 一个客户端可以使用与每个支持CIMD的授权服务器相同的客户端ID. 如果您 MCP 服务器更改授权服务器，则无需再次注册。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers advertise support with &#96;"client_id_metadata_document_supported": true&#96;. A client can use the same client ID with every authorization server that supports CIMD. It doesn't need to register again if your MCP server changes authorization servers.</p></details>

### 预先登记

客户身份是事先设置的，如果需要的话，还要随附证明。 它们可以被建在客户端中或者由用户输入。

<details class="mcp-en"><summary>英文对照</summary><p>The client ID is set up in advance, along with credentials if they're needed. They can be built into the client or entered by the user.</p></details>

证书属于发布它们的授权服务器。 客户端必须按 `issuer` 存储，并永远不要用另一个。 见授权服务器绑定。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>Credentials belong to the authorization server that issued them. Clients must store them by &#96;issuer&#96; and never use them with another one. See Authorization Server Binding.</p></details>

## 选择授权服务器

使用现有的身份提供者或授权服务器产品。 客户端注册发生在客户端与授权服务器之间，因此，你的 MCP 服务器不需要注册代码。

<details class="mcp-en"><summary>英文对照</summary><p>Use an existing identity provider or authorization server product. Client registration happens between the client and the authorization server, so your MCP server needs no registration code.</p></details>

在选择一个点之前先检查这些点：

<details class="mcp-en"><summary>英文对照</summary><p>Check these points before you choose one:</p></details>

-观众 MCP 您的服务器必须拒绝没有为此发行的符号。 `resource` 来自客户端的值应该成为象征物的受众，这是 `aud` 在JWT中的说法。 有些产品需要设置，或者让你在范围上配置观众。 其他人总是使用自己的识别码。 在这种情况下，将观众与该标识进行对比，并保留您的服务器的URL作为PRM `resource` . 标识符必须只属于这个 MCP 服务器，所以不要在服务器之间共享一个应用程序注册。

<details class="mcp-en"><summary>英文对照</summary><p>- Audience. Your MCP server must reject tokens that weren't issued for it. The &#96;resource&#96; value from the client should become the token's audience, which is the &#96;aud&#96; claim in a JWT. Some products need a setting for this, or let you configure the audience on a scope instead. Others always use their own identifier. In that case, compare the audience with that identifier, and keep your server's URL as the PRM &#96;resource&#96;. The identifier must belong to this MCP server only, so don't share one application registration between servers.</p></details>

- 元数据 它必须通过 RFC 8414 或 OpenID Connect 发现服务元数据。 元数据必须包含 `code_challenge_methods_supported` . 查看真实文档，因为有些产品支持PKCE但将这一值留出，而遵循规范的客户端随后拒绝连接。

<details class="mcp-en"><summary>英文对照</summary><p>- Metadata. It must serve metadata through RFC 8414 or OpenID Connect Discovery. The metadata must contain &#96;code_challenge_methods_supported&#96;. Look at the real document, because some products support PKCE but leave this value out, and clients that follow the specification then refuse to connect.</p></details>

- 科摩德 - 科摩德 - CIMD. 支持CIMD，它与 `client_id_metadata_document_supported` 一起广告。 在一些产品中，您必须启用此功能，或者列出您接受的客户端域。

<details class="mcp-en"><summary>英文对照</summary><p>- CIMD. It should support CIMD, which it advertises with &#96;client_id_metadata_document_supported&#96;. In some products you have to enable this, or list the client domains you accept.</p></details>

- 托肯格式化 - 托肯格式化 - Token格式化 - Token format. 以下例子需要JWT签名访问符。 否则，你需要另一种方法验证代币，例如卖家SDK或内向的终点。

<details class="mcp-en"><summary>英文对照</summary><p>- Token format. The examples below need signed JWT access tokens. Otherwise, you need another way to validate tokens, such as a vendor SDK or an introspection endpoint.</p></details>

- 公共客户。 许多 MCP 客户没有秘密。 授权服务器必须接受它们，其 `token_endpoint_auth_methods_supported` 中应包含 `none` .

<details class="mcp-en"><summary>英文对照</summary><p>- Public clients. Many MCP clients have no secret. The authorization server must accept them, and its &#96;token_endpoint_auth_methods_supported&#96; should contain &#96;none&#96;.</p></details>

- 范围。 定义范围如 `mcp:tools` ，并提供给将连接的客户。 一些产品在范围名称中添加了前缀。 如果您有，请在任何地方使用全名示例使用 `mcp:tools` 。 如果定义了一个以上的范围，请读作“范围最小化”，并仅列出基本使用所需的范围 `scopes_supported` 。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Scopes. Define a scope such as &#96;mcp:tools&#96; and make it available to the clients that will connect. Some products add a prefix to scope names. If yours does, use the full name everywhere the examples use &#96;mcp:tools&#96;. If you define more than one scope, read Scope Minimization, and list only the scopes needed for basic use in &#96;scopes_supported&#96;.</p></details>

- 托肯一生 - 托肯一生 - Token life. 访问符应该寿命短，因为一个被盗的符件在到期前是有效的。 授权服务器必须为公共客户端旋转刷新符。

<details class="mcp-en"><summary>英文对照</summary><p>- Token lifetime. Access tokens should be short-lived, because a stolen token works until it expires. The authorization server must rotate refresh tokens for public clients.</p></details>

- 反应中发牌人 它应该返回 `iss` 作为授权回复。 如果有，它必须发布广告 `authorization_response_iss_parameter_supported` .

<details class="mcp-en"><summary>英文对照</summary><p>- Issuer in responses. It should return &#96;iss&#96; in authorization responses. If it does, it must advertise &#96;authorization_response_iss_parameter_supported&#96;.</p></details>

**提示**

本地测试

<details class="mcp-en"><summary>英文对照</summary><p>Testing Locally</p></details>

您可以在自己的机器上运行授权服务器。 例如，Keycloak对CIMD和资源指标有实验性支持。 为了同时实现两者，请从 `--features=cimd,resource-indicators` 开始。 然后您必须为 CIMD 创建客户端政策，并将您的服务器的 URL 添加到其资源指标允许列表中。

[Keycloak](https://www.keycloak.org/securing-apps/mcp-authz-server)

<details class="mcp-en"><summary>英文对照</summary><p>You can run an authorization server on your own machine. For example, Keycloak has experimental support for CIMD and resource indicators. To enable both, start it with &#96;--features=cimd,resource-indicators&#96;. You then have to create a client policy for CIMD and add your server's URL to its resource indicator allow list.</p></details>

## 执行实例

以下示例保护一个 MCP 服务器，它有一个工具， `add` . 每个服务器运行在 `http://localhost:3000/mcp` ，要求 `mcp:tools` 范围，并接受与RS256签署的JWT访问令牌。 在运行一个之前，请更改这些值：

<details class="mcp-en"><summary>英文对照</summary><p>The examples below protect an MCP server that has one tool, &#96;add&#96;. Each server runs at &#96;http://localhost:3000/mcp&#96;, requires the &#96;mcp:tools&#96; scope, and accepts JWT access tokens signed with RS256. Before you run one, change these values:</p></details>

- `ISSUER` 是您授权服务器元数据中准确的 `issuer` 值。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ISSUER&#96; is the exact &#96;issuer&#96; value from your authorization server's metadata.</p></details>

- `METADATA_URL` 是元数据的URL. 如果发行者有路径，如 `https://auth.example.com/tenant1` ，则 RFC 8414 URL为 `https://auth.example.com/.well-known/oauth-authorization-server/tenant1` , OpenID Connect URL通常为 `https://auth.example.com/tenant1/.well-known/openid-configuration` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;METADATA_URL&#96; is the URL of that metadata. If the issuer has a path, as in &#96;https://auth.example.com/tenant1&#96;, the RFC 8414 URL is &#96;https://auth.example.com/.well-known/oauth-authorization-server/tenant1&#96;, and the OpenID Connect URL is usually &#96;https://auth.example.com/tenant1/.well-known/openid-configuration&#96;.</p></details>

- `RS256` (C\#中的 `RsaSha256` )是签名算法。 如果您的授权服务器使用不同的服务器，请更改它。 在 Python 中，所发布的密钥必须具有 `alg` 值。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;RS256&#96; (&#96;RsaSha256&#96; in C#) is the signing algorithm. Change it if your authorization server uses a different one. In Python, the published keys must then have an &#96;alg&#96; value.</p></details>

- `mcp:tools` 是要求的范围。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mcp:tools&#96; is the required scope.</p></details>

- 期待的受众是服务器URL. 如果您的授权服务器将自己的标识符放入 `aud` 中，则更改它。 这是 TypeScript 和 Python 中的 `audience` 选项，C\#中的 `ValidAudience` 选项。

<details class="mcp-en"><summary>英文对照</summary><p>- The expected audience is the server URL. Change it if your authorization server puts its own identifier in &#96;aud&#96;. It is the &#96;audience&#96; option in TypeScript and Python, and &#96;ValidAudience&#96; in C#.</p></details>

C\#例中，前两首分别称为 `issuer` 和 `metadataUrl` . TypeScript 和 Python 的例子在启动时获取元数据，因此如果无法到达授权服务器，它们就退出。

<details class="mcp-en"><summary>英文对照</summary><p>In the C# example, the first two are called &#96;issuer&#96; and &#96;metadataUrl&#96;. The TypeScript and Python examples fetch the metadata at startup, so they exit if the authorization server can't be reached.</p></details>

#### TypeScript

安装 TypeScript SDK 包，一个 JWT 库，和 Zod 4:

[TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/v2/)

<details class="mcp-en"><summary>英文对照</summary><p>Install the TypeScript SDK packages, a JWT library, and Zod 4:</p></details>

*bash*

<pre v-pre><code>npm install @modelcontextprotocol/server@^2.3.0 @modelcontextprotocol/express@^2.0.2 \&#10;  @modelcontextprotocol/node express jose zod@4&#10;npm install --save-dev tsx @types/express</code></pre>

`package.json` 中设置 `"type": "module"` ，并创建 `server.ts` :

<details class="mcp-en"><summary>英文对照</summary><p>Set &#96;"type": "module"&#96; in &#96;package.json&#96;, and create &#96;server.ts&#96;:</p></details>

*typescript*

<pre v-pre><code>import {&#10;  createMcpExpressApp,&#10;  getOAuthProtectedResourceMetadataUrl,&#10;  mcpAuthMetadataRouter,&#10;  requireBearerAuth,&#10;} from "@modelcontextprotocol/express";&#10;import { toNodeHandler } from "@modelcontextprotocol/node";&#10;import {&#10;  createMcpHandler,&#10;  McpServer,&#10;  OAuthError,&#10;  OAuthErrorCode,&#10;} from "@modelcontextprotocol/server";&#10;import type { AuthInfo, OAuthMetadata } from "@modelcontextprotocol/server";&#10;import { createRemoteJWKSet, errors, jwtVerify } from "jose";&#10;import * as z from "zod";&#10;&#10;// The authorization server's issuer identifier, and where it publishes metadata&#10;const ISSUER = "https://auth.example.com";&#10;const METADATA_URL =&#10;  "https://auth.example.com/.well-known/oauth-authorization-server";&#10;&#10;// The URL clients connect to, which is also the audience of their tokens&#10;const MCP_SERVER_URL = new URL("http://localhost:3000/mcp");&#10;&#10;const metadataResponse = await fetch(METADATA_URL);&#10;if (!metadataResponse.ok) {&#10;  throw new Error(`Metadata request failed: ${metadataResponse.status}`);&#10;}&#10;const oauthMetadata = (await metadataResponse.json()) as OAuthMetadata;&#10;if (oauthMetadata.issuer !== ISSUER) {&#10;  throw new Error(`Unexpected issuer: ${oauthMetadata.issuer}`);&#10;}&#10;const jwks = createRemoteJWKSet(new URL(String(oauthMetadata.jwks_uri)));&#10;&#10;// Errors that mean the keys could not be fetched, not that the token is bad&#10;const JWKS_OUTAGE = [&#10;  "ERR_JWKS_TIMEOUT",&#10;  "ERR_JWKS_INVALID",&#10;  "ERR_JOSE_GENERIC",&#10;];&#10;&#10;async function verifyAccessToken(token: string): Promise&lt;AuthInfo&gt; {&#10;  try {&#10;    const { payload } = await jwtVerify(token, jwks, {&#10;      algorithms: ["RS256"],&#10;      issuer: ISSUER,&#10;      audience: MCP_SERVER_URL.href,&#10;      requiredClaims: ["exp"],&#10;      clockTolerance: 30,&#10;    });&#10;&#10;    return {&#10;      token,&#10;      clientId: String(payload.client_id ?? payload.azp ?? ""),&#10;      scopes: typeof payload.scope === "string" ? payload.scope.split(" ") : [],&#10;      expiresAt: payload.exp,&#10;      // jwtVerify has checked that the token's audience is this server&#10;      resource: MCP_SERVER_URL,&#10;      extra: { sub: payload.sub },&#10;    };&#10;  } catch (error) {&#10;    // requireBearerAuth answers 401 for an OAuthError with this code, and 500&#10;    // for any other exception.&#10;    if (&#10;      error instanceof errors.JOSEError &amp;&amp;&#10;      !JWKS_OUTAGE.includes(error.code)&#10;    ) {&#10;      throw new OAuthError(OAuthErrorCode.InvalidToken, "Invalid access token");&#10;    }&#10;    console.error("Could not verify the token:", error);&#10;    throw error;&#10;  }&#10;}&#10;&#10;function createServer() {&#10;  const server = new McpServer({ name: "math", version: "1.0.0" });&#10;&#10;  server.registerTool(&#10;    "add",&#10;    {&#10;      description: "Add two numbers together",&#10;      inputSchema: z.object({ a: z.number(), b: z.number() }),&#10;    },&#10;    async ({ a, b }) =&gt; ({&#10;      content: [{ type: "text", text: String(a + b) }],&#10;    }),&#10;  );&#10;&#10;  return server;&#10;}&#10;&#10;const app = createMcpExpressApp();&#10;&#10;app.use(&#10;  mcpAuthMetadataRouter({&#10;    oauthMetadata,&#10;    resourceServerUrl: MCP_SERVER_URL,&#10;    scopesSupported: ["mcp:tools"],&#10;  }),&#10;);&#10;&#10;const requireAuth = requireBearerAuth({&#10;  verifier: { verifyAccessToken },&#10;  requiredScopes: ["mcp:tools"],&#10;  expectedResource: MCP_SERVER_URL,&#10;  resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(MCP_SERVER_URL),&#10;});&#10;&#10;const handler = toNodeHandler(createMcpHandler(createServer));&#10;app.all("/mcp", requireAuth, (req, res) =&gt; void handler(req, res, req.body));&#10;&#10;app.listen(3000, "127.0.0.1", (error) =&gt; {&#10;  if (error) throw error;&#10;  console.log(`MCP server listening on ${MCP_SERVER_URL}`);&#10;});</code></pre>

- `mcpAuthMetadataRouter` 服务PRM文件于 `/.well-known/oauth-protected-resource/mcp` . 它也反映了在 MCP 服务器上寻找它的老客户的授权服务器元数据。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mcpAuthMetadataRouter&#96; serves the PRM document at &#96;/.well-known/oauth-protected-resource/mcp&#96;. It also mirrors the authorization server metadata for older clients that look for it on the MCP server.</p></details>

- `requireBearerAuth` 运行你的核查员在每一个请求。 它以 `401` 挑战来回答一个缺失或无效的符号，以 `403` 挑战来回答一个缺失的镜面。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;requireBearerAuth&#96; runs your verifier on every request. It answers a missing or invalid token with a &#96;401&#96; challenge, and a missing scope with a &#96;403&#96; challenge.</p></details>

- `jwtVerify` 检查签名，发行者，观众，以及一生。 保留其 `audience` 选项，因为 `expectedResource` 不看符。 `expectedResource` 如果验证人报告不同的资源或没有，则拒绝一个符号。 它要求 `@modelcontextprotocol/express` 2.0.2，而早期的版本忽略了它。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;jwtVerify&#96; checks the signature, issuer, audience, and lifetime. Keep its &#96;audience&#96; option, because &#96;expectedResource&#96; doesn't look at the token. &#96;expectedResource&#96; refuses a token if the verifier reports a different resource or none. It requires &#96;@modelcontextprotocol/express&#96; 2.0.2, and earlier versions ignore it.</p></details>

- `createMcpExpressApp` 验证绑定到本地主机的服务器的 `Host` 和 `Origin` 头。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;createMcpExpressApp&#96; validates the &#96;Host&#96; and &#96;Origin&#96; headers of a server bound to localhost.</p></details>

运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Run the server:</p></details>

*bash*

<pre v-pre><code>npx tsx server.ts</code></pre>

要要求单个工具的空间，请参见Request rocess in the TypeScript SDK文档中的授权。

[Require authorization](https://ts.sdk.modelcontextprotocol.io/v2/serving/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>To require a scope for a single tool, see Require authorization in the TypeScript SDK documentation.</p></details>

#### Python

安装 Python SDK、HTTPX2 和 PyJWT，并安装 RS256 需要的 `crypto` 扩展依赖。

[Python SDK](https://py.sdk.modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>Install the Python SDK, HTTPX2, and PyJWT with the &#96;crypto&#96; extra that RS256 needs:</p></details>

*bash*

<pre v-pre><code>pip install "mcp&gt;=2.2" "httpx2&gt;=2.5" "pyjwt[crypto]&gt;=2.14"</code></pre>

创建 `server.py` :

<details class="mcp-en"><summary>英文对照</summary><p>Create &#96;server.py&#96;:</p></details>

*python*

<pre v-pre><code>import asyncio&#10;&#10;import httpx2&#10;import jwt&#10;&#10;from mcp.server import MCPServer&#10;from mcp.server.auth.provider import AccessToken, TokenVerifier&#10;from mcp.server.auth.settings import AuthSettings&#10;&#10;# The authorization server's issuer identifier, and where it publishes metadata&#10;ISSUER = "https://auth.example.com"&#10;METADATA_URL = "https://auth.example.com/.well-known/oauth-authorization-server"&#10;&#10;# The URL clients connect to, which is also the audience of their tokens&#10;MCP_SERVER_URL = "http://localhost:3000/mcp"&#10;&#10;&#10;class JWTTokenVerifier(TokenVerifier):&#10;    def __init__(self) -&gt; None:&#10;        metadata = httpx2.get(METADATA_URL).raise_for_status().json()&#10;        if metadata["issuer"] != ISSUER:&#10;            raise RuntimeError(f"Unexpected issuer: {metadata['issuer']}")&#10;        self.jwks_client = jwt.PyJWKClient(metadata["jwks_uri"], timeout=5)&#10;&#10;    async def verify_token(self, token: str) -&gt; AccessToken | None:&#10;        try:&#10;            # PyJWKClient blocks while it fetches keys, so keep it off the event loop&#10;            signing_key = await asyncio.to_thread(&#10;                self.jwks_client.get_signing_key_from_jwt, token&#10;            )&#10;            claims = jwt.decode(&#10;                token,&#10;                signing_key,&#10;                algorithms=["RS256"],&#10;                issuer=ISSUER,&#10;                audience=MCP_SERVER_URL,&#10;                leeway=30,&#10;                options={"require": ["exp"]},&#10;            )&#10;        except jwt.PyJWKClientConnectionError:&#10;            # An unreachable JWKS endpoint is an outage, not an invalid token&#10;            raise&#10;        except jwt.PyJWTError:&#10;            return None&#10;&#10;        scope = claims.get("scope")&#10;&#10;        return AccessToken(&#10;            token=token,&#10;            client_id=claims.get("client_id") or claims.get("azp") or "",&#10;            scopes=scope.split() if isinstance(scope, str) else [],&#10;            expires_at=int(claims["exp"]),&#10;            # jwt.decode has checked that the token's audience is this server&#10;            resource=MCP_SERVER_URL,&#10;            subject=claims.get("sub"),&#10;            claims=claims,&#10;        )&#10;&#10;&#10;mcp = MCPServer(&#10;    "Math",&#10;    token_verifier=JWTTokenVerifier(),&#10;    # model_validate keeps ISSUER as it is. AnyHttpUrl(ISSUER) would add a trailing&#10;    # slash, and the issuer is compared character by character.&#10;    auth=AuthSettings.model_validate(&#10;        {&#10;            "issuer_url": ISSUER,&#10;            "resource_server_url": MCP_SERVER_URL,&#10;            "required_scopes": ["mcp:tools"],&#10;            "validate_token_resource": True,&#10;        }&#10;    ),&#10;)&#10;&#10;&#10;@mcp.tool()&#10;def add(a: float, b: float) -&gt; float:&#10;    """Add two numbers together."""&#10;    return a + b&#10;&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="streamable-http", port=3000)</code></pre>

- SDK服务于PRM文件 at `/.well-known/oauth-protected-resource/mcp` 并从 `AuthSettings` 开始构建。

<details class="mcp-en"><summary>英文对照</summary><p>- The SDK serves the PRM document at &#96;/.well-known/oauth-protected-resource/mcp&#96; and builds it from &#96;AuthSettings&#96;.</p></details>

- 回归 `None` 从 `verify_token` 产生 `401` 挑战。 缺少一个 `required_scopes` 的符号获得 `403` 的挑战。

<details class="mcp-en"><summary>英文对照</summary><p>- Returning &#96;None&#96; from &#96;verify_token&#96; produces a &#96;401&#96; challenge. A token without one of &#96;required_scopes&#96; gets a &#96;403&#96; challenge.</p></details>

- `jwt.decode` 检查签名，发行者，观众，以及一生。 保留其 `audience` 的论证，因为 `validate_token_resource` 不看符。 它使SDK拒绝一个符号，如果 `AccessToken.resource` 不是 `resource_server_url` . 它需要2.2版本，而早期版本忽略了它。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;jwt.decode&#96; checks the signature, issuer, audience, and lifetime. Keep its &#96;audience&#96; argument, because &#96;validate_token_resource&#96; doesn't look at the token. It makes the SDK refuse a token if &#96;AccessToken.resource&#96; isn't &#96;resource_server_url&#96;. It requires version 2.2, and earlier versions ignore it.</p></details>

- SDK没有把 `scope` 的挑战。 a `401` 之后，客户端在 `scopes_supported` 中找到瞄准镜，代替。 a `403` 之后，一些客户端只要求它们已经拥有的瞄准镜，因此，升级授权可能不会得到缺失的瞄准镜。

<details class="mcp-en"><summary>英文对照</summary><p>- The SDK doesn't put &#96;scope&#96; in its challenges. After a &#96;401&#96;, clients find the scopes in &#96;scopes_supported&#96; instead. After a &#96;403&#96;, some clients request only the scopes they already have, so step-up authorization might not get the missing scope.</p></details>

运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Run the server:</p></details>

*bash*

<pre v-pre><code>python server.py</code></pre>

详见 Python SDK文档中的授权。

[Authorization](https://py.sdk.modelcontextprotocol.io/run/authorization/)

<details class="mcp-en"><summary>英文对照</summary><p>For more details, see Authorization in the Python SDK documentation.</p></details>

#### C\#

这个例子使用C\# SDK和ASP.NET Core在。NET 10上的JWT无记名认证。 创建 `ProtectedMcpServer.csproj` :

[C\# SDK](https://csharp.sdk.modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>This example uses the C# SDK and ASP.NET Core's JWT bearer authentication on .NET 10. Create &#96;ProtectedMcpServer.csproj&#96;:</p></details>

*xml*

<pre v-pre><code>&lt;Project Sdk="Microsoft.NET.Sdk.Web"&gt;&#10;&#10;  &lt;PropertyGroup&gt;&#10;    &lt;TargetFramework&gt;net10.0&lt;/TargetFramework&gt;&#10;    &lt;Nullable&gt;enable&lt;/Nullable&gt;&#10;    &lt;ImplicitUsings&gt;enable&lt;/ImplicitUsings&gt;&#10;  &lt;/PropertyGroup&gt;&#10;&#10;  &lt;ItemGroup&gt;&#10;    &lt;PackageReference Include="Microsoft.AspNetCore.Authentication.JwtBearer" Version="10.0.14" /&gt;&#10;    &lt;PackageReference Include="ModelContextProtocol.AspNetCore" Version="2.4.0" /&gt;&#10;  &lt;/ItemGroup&gt;&#10;&#10;&lt;/Project&gt;</code></pre>

创建 `Program.cs` :

<details class="mcp-en"><summary>英文对照</summary><p>Create &#96;Program.cs&#96;:</p></details>

*csharp*

<pre v-pre><code>using System.ComponentModel;&#10;using Microsoft.AspNetCore.Authentication.JwtBearer;&#10;using Microsoft.IdentityModel.Tokens;&#10;using ModelContextProtocol.Server;&#10;&#10;// The authorization server's issuer identifier, and where it publishes metadata&#10;var issuer = "https://auth.example.com";&#10;var metadataUrl = "https://auth.example.com/.well-known/oauth-authorization-server";&#10;&#10;// The URL clients connect to, which is also the audience of their tokens&#10;var mcpServerUrl = "http://localhost:3000/mcp";&#10;&#10;var serverOrigin = new Uri(mcpServerUrl).GetLeftPart(UriPartial.Authority);&#10;var mcpPath = new Uri(mcpServerUrl).AbsolutePath.TrimEnd('/');&#10;var resourceMetadataUrl = $"{serverOrigin}/.well-known/oauth-protected-resource{mcpPath}";&#10;&#10;// Browser origins and host names that the server doesn't reject&#10;string[] allowedOrigins = [serverOrigin];&#10;var allowedHosts = "localhost;127.0.0.1;[::1]";&#10;&#10;var builder = WebApplication.CreateBuilder(args);&#10;builder.Configuration["AllowedHosts"] = allowedHosts;&#10;&#10;builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)&#10;.AddJwtBearer(options =&gt;&#10;{&#10;    options.MetadataAddress = metadataUrl;&#10;    options.BackchannelTimeout = TimeSpan.FromSeconds(5);&#10;    options.RefreshInterval = TimeSpan.FromSeconds(30);&#10;    options.MapInboundClaims = false;&#10;    options.TokenValidationParameters = new TokenValidationParameters&#10;    {&#10;        // ValidIssuer alone would also accept the issuer named in the metadata&#10;        IssuerValidatorUsingConfiguration = (tokenIssuer, _, _, configuration) =&gt;&#10;            tokenIssuer == issuer &amp;&amp; configuration?.Issuer == issuer&#10;                ? tokenIssuer&#10;                : throw new SecurityTokenInvalidIssuerException("Unexpected issuer"),&#10;        ValidAudience = mcpServerUrl,&#10;        IgnoreTrailingSlashWhenValidatingAudience = false,&#10;        ClockSkew = TimeSpan.FromSeconds(30),&#10;        NameClaimType = "sub",&#10;        ValidAlgorithms = [SecurityAlgorithms.RsaSha256],&#10;    };&#10;    options.Events = new JwtBearerEvents&#10;    {&#10;        // Point clients to the PRM document and name the scope they need&#10;        OnChallenge = context =&gt;&#10;        {&#10;            context.HandleResponse();&#10;            var error = context.AuthenticateFailure is null ? "" : "error=\"invalid_token\", ";&#10;            context.Response.StatusCode = StatusCodes.Status401Unauthorized;&#10;            context.Response.Headers.WWWAuthenticate =&#10;                $"Bearer {error}scope=\"mcp:tools\", resource_metadata=\"{resourceMetadataUrl}\"";&#10;            return Task.CompletedTask;&#10;        },&#10;        // If the signing keys were never downloaded, this throws and the client gets a 500&#10;        OnAuthenticationFailed = context =&gt; context.Options.ConfigurationManager!&#10;            .GetConfigurationAsync(context.HttpContext.RequestAborted),&#10;        // Tell clients which scope they need when a valid token lacks it&#10;        OnForbidden = context =&gt;&#10;        {&#10;            context.Response.Headers.WWWAuthenticate =&#10;                $"Bearer error=\"insufficient_scope\", scope=\"mcp:tools\", resource_metadata=\"{resourceMetadataUrl}\"";&#10;            return Task.CompletedTask;&#10;        },&#10;    };&#10;})&#10;.AddMcp(options =&gt;&#10;{&#10;    options.ResourceMetadata = new()&#10;    {&#10;        Resource = mcpServerUrl,&#10;        AuthorizationServers = { issuer },&#10;        ScopesSupported = ["mcp:tools"],&#10;    };&#10;});&#10;&#10;builder.Services.AddAuthorizationBuilder()&#10;    .AddPolicy("mcp:tools", policy =&gt; policy&#10;        .RequireAuthenticatedUser()&#10;        .RequireAssertion(context =&gt; context.User.FindAll("scope")&#10;            .SelectMany(claim =&gt; claim.Value.Split(' '))&#10;            .Contains("mcp:tools")));&#10;&#10;builder.Services.AddMcpServer()&#10;    .WithHttpTransport()&#10;    .WithTools&lt;MathTools&gt;();&#10;&#10;var app = builder.Build();&#10;&#10;// Reject browser requests from other origins, which protects against DNS rebinding&#10;app.Use(async (context, next) =&gt;&#10;{&#10;    var origin = context.Request.Headers.Origin.ToString();&#10;    if (origin.Length &gt; 0 &amp;&amp; context.Request.Path.StartsWithSegments(mcpPath)&#10;        &amp;&amp; !allowedOrigins.Contains(origin))&#10;    {&#10;        context.Response.StatusCode = StatusCodes.Status403Forbidden;&#10;        return;&#10;    }&#10;    await next();&#10;});&#10;&#10;app.UseAuthentication();&#10;app.UseAuthorization();&#10;&#10;app.MapMcp(mcpPath).RequireAuthorization("mcp:tools");&#10;&#10;app.Run("http://localhost:3000");&#10;&#10;[McpServerToolType]&#10;public sealed class MathTools&#10;{&#10;    [McpServerTool, Description("Add two numbers together.")]&#10;    public static double Add(double a, double b) =&gt; a + b;&#10;}</code></pre>

- `AddMcp` 服务PRM文件于 `/.well-known/oauth-protected-resource/mcp` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;AddMcp&#96; serves the PRM document at &#96;/.well-known/oauth-protected-resource/mcp&#96;.</p></details>

- `AddJwtBearer` 下载签名密钥，验证签名，发行者，受众，以及一生。 默认它接受符号在符号到期后5分钟，所以例子设置 `ClockSkew` . 示例设置 `MetadataAddress` 因为 `Authority` 选项只寻找 OpenID Connect 发现元数据。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;AddJwtBearer&#96; downloads the signing keys and validates the signature, issuer, audience, and lifetime. By default it accepts tokens for five minutes after they expire, so the example sets &#96;ClockSkew&#96;. The example sets &#96;MetadataAddress&#96; because the &#96;Authority&#96; option only looks for OpenID Connect Discovery metadata.</p></details>

- `mcp:tools` 政策强制实施范围。 `RequireAuthorization()` 自己接受任何有效的符号。

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;mcp:tools&#96; policy enforces the scope. &#96;RequireAuthorization()&#96; on its own accepts any valid token.</p></details>

- `OnChallenge` 和 `OnForbidden` 写下 `401` 和 `403` 的挑战。 SDK自己的 `401` 挑战没有 `scope` ，在代理后其 `resource_metadata` URL可能是错误的。 发 `403` 不挑战。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;OnChallenge&#96; and &#96;OnForbidden&#96; write the &#96;401&#96; and &#96;403&#96; challenges. The SDK's own &#96;401&#96; challenge has no &#96;scope&#96;, and behind a proxy its &#96;resource_metadata&#96; URL can be wrong. It sends no &#96;403&#96; challenge.</p></details>

- JWT无记名认证只通过HTTPS下载元数据。 使用其他URL，请求以 a `500` 失败。 如果您的本地授权服务器使用纯 HTTP，请设置 `options.RequireHttpsMetadata = false` in `AddJwtBearer` . 只在发展过程中才这样做。

<details class="mcp-en"><summary>英文对照</summary><p>- JWT bearer authentication only downloads metadata over HTTPS. With any other URL, requests fail with a &#96;500&#96;. If your local authorization server uses plain HTTP, set &#96;options.RequireHttpsMetadata = false&#96; in &#96;AddJwtBearer&#96;. Do this only in development.</p></details>

- `OnAuthenticationFailed` 如果服务器一直无法下载签名密钥，则它会做出回答 `500` . 没有它，ASP.NET Core就答 `401` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;OnAuthenticationFailed&#96; makes the server answer &#96;500&#96; if it has never been able to download the signing keys. Without it, ASP.NET Core answers &#96;401&#96;.</p></details>

- ASP.NET Core每12小时再次下载签名密钥，或者当它看到未知密钥时。 它回答 `401` 对于未知的密钥，直到下载完成。 默认它最多每五分钟做一次，所以新密钥可以拒绝那么长时间。 例子设定 `RefreshInterval` 来缩短这个。

<details class="mcp-en"><summary>英文对照</summary><p>- ASP.NET Core downloads the signing keys again every 12 hours, or when it sees an unknown key. It answers &#96;401&#96; for an unknown key until the download is done. By default it does this at most once every five minutes, so a new key can be refused for that long. The example sets &#96;RefreshInterval&#96; to shorten this.</p></details>

- 传输规范要求服务器验证 `Origin` 头。 SDK不这样做，所以例子在中间软件中进行。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>- The transport specification requires servers to validate the &#96;Origin&#96; header. The SDK doesn't do this, so the example does it in middleware.</p></details>

运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Run the server:</p></details>

*bash*

<pre v-pre><code>dotnet run</code></pre>

与 `[Authorize]` 一同获得的每工具授权，请参见C\# SDK文档中的身份和角色宣传。 a失败 `[Authorize]` 检查一个工具返回一个 JSON-RPC 错误和没有 `403` 挑战，所以客户端无法从它开始步调授权。

[Identity and Role Propagation](https://csharp.sdk.modelcontextprotocol.io/concepts/identity/identity.html)

<details class="mcp-en"><summary>英文对照</summary><p>For per-tool authorization with &#96;[Authorize]&#96;, see Identity and Role Propagation in the C# SDK documentation. A failed &#96;[Authorize]&#96; check on a tool returns a JSON-RPC error and no &#96;403&#96; challenge, so clients can't start step-up authorization from it.</p></details>

### 不透明托肯斯

如果您的授权服务器发出不透明符号，请使用它的 SDK 或验证 API如果它有。 如果它支持符号内观，它的元数据将终点列为 `introspection_endpoint` .

[token introspection](https://datatracker.ietf.org/doc/html/rfc7662)

<details class="mcp-en"><summary>英文对照</summary><p>If your authorization server issues opaque tokens, use its SDK or validation API if it has one. If it supports token introspection, its metadata lists the endpoint as &#96;introspection_endpoint&#96;.</p></details>

**说明**

要调用内检端点，您 MCP 服务器需要在授权服务器上有自己的证书，并允许为它发行内检符。 没有这一许可，授权服务器可能报告无效的令牌为不活动，而不是返回错误。

<details class="mcp-en"><summary>英文对照</summary><p>To call the introspection endpoint, your MCP server needs its own credentials at the authorization server, with permission to introspect tokens issued for it. Without that permission, the authorization server might report valid tokens as inactive instead of returning an error.</p></details>

反省一下，拒绝这个符号，除非反应与所有这些相遇：

<details class="mcp-en"><summary>英文对照</summary><p>With introspection, reject the token unless the response meets all of these:</p></details>

| 字段<br><small>Field</small> | 要求<br><small>Requirement</small> |
| --- | --- |
| `active` | 必须是 `true` .<br><small>Must be true.</small> |
| `aud` | 必须是在场并包含预期的受众，通常是您的服务器的URL.<br><small>Must be present and contain the expected audience, usually your server&#x27;s URL.</small> |
| `exp` | 一定是将来的事了<br><small>Must be in the future.</small> |

别因为漏掉的镜框而拒绝任何信物 将它的 `scope` 值传递给SDK，它用 `403` 的挑战来回答一个缺失的范畴，因此客户端可以要求。 拒绝该令牌产生一个 `401` .

<details class="mcp-en"><summary>英文对照</summary><p>Don't reject a token for a missing scope. Pass its &#96;scope&#96; values to the SDK, which answers a missing scope with a &#96;403&#96; challenge, so the client can request it. Rejecting the token produces a &#96;401&#96;.</p></details>

**说明**

RFC 7662 使 `aud` , `scope` , `exp` 可以选用。 请检查您的授权服务器是否返回它们，并启用任何它省略的功能。 拒绝一个没有回复的符号 `aud` 或 `exp` .

<details class="mcp-en"><summary>英文对照</summary><p>RFC 7662 makes &#96;aud&#96;, &#96;scope&#96;, and &#96;exp&#96; optional. Check that your authorization server returns them, and enable any that it omits. Reject a token whose response lacks &#96;aud&#96; or &#96;exp&#96;.</p></details>

如果内向端点无法到达或返回错误，则用一个 `5xx` 回答客户端。 A `401` 使客户端再次在用户签名。 这包括从内视端点发出的一个 `401` ，这意味着授权服务器拒绝了你的 MCP 服务器的证书。

<details class="mcp-en"><summary>英文对照</summary><p>If the introspection endpoint can't be reached or returns an error, answer the client with a &#96;5xx&#96;. A &#96;401&#96; makes the client sign the user in again. This includes a &#96;401&#96; from the introspection endpoint, which means the authorization server rejected your MCP server's credentials.</p></details>

如果缓存符或结果，则加密符，并在符过期时删除每个条目。

<details class="mcp-en"><summary>英文对照</summary><p>If you cache tokens or results, encrypt the tokens and delete each entry by the time its token expires.</p></details>

与 TypeScript 和 Python SDK，验证你的验证器中的符号。 如前例，设置 `expectedResource`（TypeScript）或 `validate_token_resource`（Python）后，SDK 会比较验证器返回的 `resource` 与服务器 URL。 其不检查符的观众，所以在返回前检查 `aud` `resource` . 如果内审失败，从核查者扔出，客户端得到一个 `5xx` . TypeScript ，抛出一个不是 `OAuthError` 的错误。 Python ，提出例外，而不是返回 `None` .

<details class="mcp-en"><summary>英文对照</summary><p>With the TypeScript and Python SDKs, validate the token in your verifier. With &#96;expectedResource&#96; (TypeScript) or &#96;validate_token_resource&#96; (Python) set, as in the examples above, the SDK compares the &#96;resource&#96; value your verifier returns with your server's URL. It doesn't check the token's audience, so check &#96;aud&#96; before you return &#96;resource&#96;. If introspection fails, throw from the verifier and the client gets a &#96;5xx&#96;. In TypeScript, throw an error that isn't an &#96;OAuthError&#96;. In Python, raise an exception instead of returning &#96;None&#96;.</p></details>

对于 MCP 写在C\#的服务器，如果存在，则使用您授权服务器的ASP.NET Core库代替 `AddJwtBearer` . 否则，如果授权服务器支持内检，则使用 `Duende.AspNetCore.Authentication.OAuth2Introspection` 包中的 `AddOAuth2Introspection` . 与这个处理器：

[参考链接](https://www.nuget.org/packages/Duende.AspNetCore.Authentication.OAuth2Introspection)

<details class="mcp-en"><summary>英文对照</summary><p>For MCP servers written in C#, use your authorization server's ASP.NET Core library in place of &#96;AddJwtBearer&#96;, if one exists. Otherwise, if the authorization server supports introspection, use &#96;AddOAuth2Introspection&#96; from the &#96;Duende.AspNetCore.Authentication.OAuth2Introspection&#96; package. With this handler:</p></details>

-请检查 `aud` 在 `OnTokenValidated` 事件。 持器不证。

<details class="mcp-en"><summary>英文对照</summary><p>- Check &#96;aud&#96; in the &#96;OnTokenValidated&#96; event. The handler doesn't validate it.</p></details>

-在 `OnAuthenticationFailed` 中，检查 `context.Error` 并抛出，除非该符号是非活动，所以客户端得到 `500` . 处理器用一个 `401` 回答一个内向失败，与不活动符号相同。

<details class="mcp-en"><summary>英文对照</summary><p>- In &#96;OnAuthenticationFailed&#96;, check &#96;context.Error&#96; and throw unless the token is inactive, so the client gets a &#96;500&#96;. The handler answers an introspection failure with a &#96;401&#96;, the same as an inactive token.</p></details>

- 写下其他的 `401` 和 `403` 挑战，例如 `IAuthorizationMiddlewareResultHandler` . 处理器没有 `OnChallenge` 或 `OnForbidden` 事件，其 `401` 没有 `WWW-Authenticate` 头。

<details class="mcp-en"><summary>英文对照</summary><p>- Write the &#96;401&#96; and &#96;403&#96; challenges elsewhere, such as in an &#96;IAuthorizationMiddlewareResultHandler&#96;. The handler has no &#96;OnChallenge&#96; or &#96;OnForbidden&#96; event, and its &#96;401&#96; has no &#96;WWW-Authenticate&#96; header.</p></details>

### 部署在本地主机之外

将服务器URL更改为客户端连接到的确切的 `https` URL. 它被用作PRM `resource` 和作为预期的观众。 如果它的道路不是 `/mcp` ，也改变路线。 TypeScript 使用 `app.all` 的路径，Python 则使用 `mcp.run` 的 `streamable_http_path` 参数。 C\# 例子从 URL 中取出。 在 TypeScript 中， `new URL()` 在没有路径的URL中增加了一个后遗症斜线，而该符的 `aud` 则必须包含。

<details class="mcp-en"><summary>英文对照</summary><p>Change the server URL to the exact &#96;https&#96; URL that clients connect to. It is used as the PRM &#96;resource&#96; and as the expected audience. If its path isn't &#96;/mcp&#96;, change the route too. It is the &#96;app.all&#96; path in TypeScript and the &#96;streamable_http_path&#96; argument of &#96;mcp.run&#96; in Python. The C# example takes it from the URL. In TypeScript, &#96;new URL()&#96; adds a trailing slash to a URL that has no path, and the token's &#96;aud&#96; then has to include it.</p></details>

客户端必须通过 HTTPS 到达您的服务器。 示例服务于平原HTTP，因此将它们放在一个反向代理或负载平衡器后面，终止TLS，并保留原 `Host` 头。 如果运行在同一台机器上，则继续听本地主机，只改变被接受的主机和来源。

<details class="mcp-en"><summary>英文对照</summary><p>Clients must reach your server over HTTPS. The examples serve plain HTTP, so put them behind a reverse proxy or load balancer that terminates TLS and keeps the original &#96;Host&#96; header. If it runs on the same machine, keep listening on localhost and change only the accepted hosts and origins.</p></details>

例子只听本地主机，并拒绝与任何其他 `Host` 标题的请求。 配置您接受的主机和浏览器源：

<details class="mcp-en"><summary>英文对照</summary><p>The examples listen only on localhost and reject requests with any other &#96;Host&#96; header. Configure the hosts and browser origins you accept:</p></details>

- TypeScript :通过 `host` , `allowedHosts` , `allowedOrigins` 改为 `createMcpExpressApp` ，并将给出的地址改为 `app.listen` . 两份名单都采用没有计划或端口的东道主名称。 如果没有浏览器客户端连接，则通过一个空 `allowedOrigins` 列表，因为SDK没有它就不会检查 `Origin` . 设定 `NODE_ENV=production` 这样，Express就不会向客户发送堆栈痕迹。

<details class="mcp-en"><summary>英文对照</summary><p>- TypeScript: Pass &#96;host&#96;, &#96;allowedHosts&#96;, and &#96;allowedOrigins&#96; to &#96;createMcpExpressApp&#96;, and change the address given to &#96;app.listen&#96;. Both lists take host names without a scheme or port. If no browser client connects, pass an empty &#96;allowedOrigins&#96; list, because the SDK doesn't check &#96;Origin&#96; without it. Set &#96;NODE_ENV=production&#96; so that Express doesn't send stack traces to clients.</p></details>

- Python :传 `host` 和 `TransportSecuritySettings` 对象为 `transport_security` 至 `mcp.run` . 从 `mcp.server.transport_security` 导入该类，并设置其 `allowed_hosts` 和 `allowed_origins` . SDK检查两个头，如果你换了 `host` ，就把这个不写了。 宿主必须精确匹配 `Host` 头，包括如果它有的端口，并且来源必须包含它的计划。 结束一个入口与 `:*` 接受任何端口。

<details class="mcp-en"><summary>英文对照</summary><p>- Python: Pass &#96;host&#96; and a &#96;TransportSecuritySettings&#96; object as &#96;transport_security&#96; to &#96;mcp.run&#96;. Import the class from &#96;mcp.server.transport_security&#96;, and set its &#96;allowed_hosts&#96; and &#96;allowed_origins&#96;. The SDK checks neither header if you change &#96;host&#96; and leave this out. A host must match the &#96;Host&#96; header exactly, including the port if it has one, and an origin must include its scheme. End an entry with &#96;:*&#96; to accept any port.</p></details>

- C\#:将给 `app.Run` 的URL更改为地址，以收听，例如 `http://0.0.0.0:3000` . 更改 `allowedOrigins` ，其条目包括方案，以及 `allowedHosts` ，其条目没有方案或端口。

<details class="mcp-en"><summary>英文对照</summary><p>- C#: Change the URL given to &#96;app.Run&#96; to the address to listen on, such as &#96;http://0.0.0.0:3000&#96;. Change &#96;allowedOrigins&#96;, whose entries include the scheme, and &#96;allowedHosts&#96;, whose entries have no scheme or port.</p></details>

接受来源不能使CORS生效。 在浏览器中运行的客户端还需要CORS中端软件，在认证前回答飞行前请求并曝光 `WWW-Authenticate` 头。

<details class="mcp-en"><summary>英文对照</summary><p>Accepting an origin doesn't enable CORS. Clients that run in a browser also need CORS middleware that answers preflight requests before authentication and exposes the &#96;WWW-Authenticate&#96; header.</p></details>

此协议修订没有会话，因此，如果您的服务器只支持此修订，请忽略 `Mcp-Session-Id` 头。 如果它也接受年长的客户端，就永远不要使用会话ID作为打听者身份的证据。 参见会议劫持在 2025-11-25 文档中。

[安全最佳实践](/mcp/zh/docs/2025-11-25/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>This protocol revision has no sessions, so ignore the &#96;Mcp-Session-Id&#96; header if your server supports only this revision. If it also accepts older clients, never use a session ID as proof of who the caller is. See Session Hijacking in the 2025-11-25 documentation.</p></details>

## 测试服务器

第一次检查发现。 这些请求不需要一个符号：

<details class="mcp-en"><summary>英文对照</summary><p>First check discovery. These requests don't need a token:</p></details>

*bash*

<pre v-pre><code>curl -i -X POST http://localhost:3000/mcp&#10;curl http://localhost:3000/.well-known/oauth-protected-resource/mcp</code></pre>

第一个命令应该打印一个 `401` ，并带有一个 `WWW-Authenticate` 头。 第二位应该打印包含您服务器的 URL 和发行器的 PRM 文档。

<details class="mcp-en"><summary>英文对照</summary><p>The first command should print a &#96;401&#96; with a &#96;WWW-Authenticate&#96; header. The second should print the PRM document, which contains your server's URL and your issuer.</p></details>

打开你的 `METADATA_URL` ，检查它是否包含 `code_challenge_methods_supported` . 有些客户没有这个功能就工作，而另一些客户则拒绝连接。

<details class="mcp-en"><summary>英文对照</summary><p>Also open your &#96;METADATA_URL&#96; and check that it contains &#96;code_challenge_methods_supported&#96;. Some clients work without it and others refuse to connect.</p></details>

然后与 MCP Inspector 号运行全流，需要节点。js 22.23.4+, 24.22.1+，或 26.12.1+. 以下命令运行登录流程并调用工具：

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>Then run the full flow with the MCP Inspector, which needs Node.js 22.23.4+, 24.22.1+, or 26.12.1+. The command below runs the login flow and calls the tool:</p></details>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --transport http \&#10;  --protocol-era modern \&#10;  --client-metadata-url https://app.example.com/oauth/client-metadata.json \&#10;  --method tools/call --tool-name add --tool-arg a=2 b=3</code></pre>

`--protocol-era modern` 使 Inspector 使用 2026-07-28 协议。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--protocol-era modern&#96; makes the Inspector use the 2026-07-28 protocol.</p></details>

默认情况下， Inspector 的重定向URI是 `http://127.0.0.1:6276/oauth/callback` (用 `--callback-url` 修改;它必须是回路地址). `--client-metadata-url` 是您主机的元数据文档的URL，其 `redirect_uris` 中此重定向 URI. 授权服务器必须能够获取它。 对于一个预先注册的客户端，注册重定向URI，代之以使用 `--client-id` ，如果客户端有秘密，则使用 `--client-secret` .

<details class="mcp-en"><summary>英文对照</summary><p>By default, the Inspector's redirect URI is &#96;http://127.0.0.1:6276/oauth/callback&#96; (change it with &#96;--callback-url&#96;; it must be a loopback address). &#96;--client-metadata-url&#96; is the URL of a metadata document that you host, with this redirect URI in its &#96;redirect_uris&#96;. The authorization server must be able to fetch it. For a pre-registered client, register the redirect URI and use &#96;--client-id&#96; instead, with &#96;--client-secret&#96; if the client has a secret.</p></details>

您也可以从Visual Studio Code等客户端连接。 运行 MCP :从命令调色板中添加服务器，选择HTTP，并输入 `http://localhost:3000/mcp` .

[Visual Studio Code](https://code.visualstudio.com)

<details class="mcp-en"><summary>英文对照</summary><p>You can also connect from a client such as Visual Studio Code. Run MCP: Add Server from the Command Palette, choose HTTP, and enter &#96;http://localhost:3000/mcp&#96;.</p></details>

**说明**

常见问题

<details class="mcp-en"><summary>英文对照</summary><p>Common Issues</p></details>

- 授权服务器拒绝客户端身份证明。 它必须能够从自己的网络获取 `client_id` URL. 如果它有可信任客户端域列表，列表必须包含URL的主机。

<details class="mcp-en"><summary>英文对照</summary><p>- The authorization server rejects the client ID. It must be able to fetch the &#96;client_id&#96; URL from its own network. If it has a list of trusted client domains, the list must include the URL's host.</p></details>

- 元数据文档无效。 它 `client_id` 必须与其URL完全相同，包括任何后继斜线。 请求中的重定向URI必须是在 `redirect_uris` 中。 授权服务器应该接受任何端口的回回IP地址，但有些人也会比较端口。

<details class="mcp-en"><summary>英文对照</summary><p>- The metadata document is invalid. Its &#96;client_id&#96; must be identical to its URL, including any trailing slash. The redirect URI in the request must be in &#96;redirect_uris&#96;. Authorization servers should accept any port for a loopback IP address, but some compare the port too.</p></details>

- 授权服务器拒绝 `resource` 值。 将您的服务器的 URL 与客户端发送的完全一样注册，包括路径和任何后端的斜线。 错误可能是 `invalid_target` .

<details class="mcp-en"><summary>英文对照</summary><p>- The authorization server rejects the &#96;resource&#96; value. Register your server's URL exactly as clients send it, including the path and any trailing slash. The error might be &#96;invalid_target&#96;.</p></details>

- Inspector 成功登录后印 `auth_required` . 您的服务器拒绝了新代号。 命令印出相同消息的一 `401` 和一 `403` . 查看是哪个，送信符与 `curl -i -X POST http://localhost:3000/mcp -H "Content-Type: application/json" -H "Authorization: Bearer <token>"` .

<details class="mcp-en"><summary>英文对照</summary><p>- The Inspector prints &#96;auth_required&#96; after a successful login. Your server refused the new token. The command prints the same message for a &#96;401&#96; and a &#96;403&#96;. To see which one it is, send the token with &#96;curl -i -X POST http://localhost:3000/mcp -H "Content-Type: application/json" -H "Authorization: Bearer &lt;token&gt;"&#96;.</p></details>

- 修复配置后，仍然失败 Inspector 。 它在运行之间保留了符号和客户端细节。 添加 `--relogin` 以丢弃它们。

<details class="mcp-en"><summary>英文对照</summary><p>- The Inspector still fails after you fix the configuration. It keeps tokens and client details between runs. Add &#96;--relogin&#96; to discard them.</p></details>

-每个符牌都有一个 `401` 。 解码测试符号。 `iss` 必须与 `ISSUER` 完全相同， `aud` 必须包含准确的预期观众， `http://localhost:3000/mcp` 在例子中。 如果这个标志不是JWT，请见Opaque Tokens. 检查一下两台服务器的钟表是否一致

[Opaque Tokens](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization#opaque-tokens)

<details class="mcp-en"><summary>英文对照</summary><p>- Every token gets a &#96;401&#96;. Decode a test token. &#96;iss&#96; must be exactly the same as &#96;ISSUER&#96;, and &#96;aud&#96; must contain exactly the expected audience, &#96;http://localhost:3000/mcp&#96; in the examples. If the token isn't a JWT, see Opaque Tokens. Check too that the clocks of the two servers agree.</p></details>

-每个符牌都有一个 `403` 。 如果答复有 `insufficient_scope` 错误，则该信使的 `scope` 索赔不包含 `mcp:tools` . 一些授权服务器使用一个像 `scp` 这样的请求，或者一个数组而不是一个字符串。 更改读取索赔的代码。 如果该符牌使用比客户端要求更短的名字，则将其转换为那里的全名。 如果没有这样的错误，则 `Host` 或 `Origin` 页眉可能被拒绝。 对于一个拒绝 `Host` , Python SDK回答 `421` 和ASP.NET Core回答 `400` .

<details class="mcp-en"><summary>英文对照</summary><p>- Every token gets a &#96;403&#96;. If the response has an &#96;insufficient_scope&#96; error, the token's &#96;scope&#96; claim doesn't contain &#96;mcp:tools&#96;. Some authorization servers use a claim such as &#96;scp&#96;, or an array instead of a string. Change the code that reads the claim. If the token uses a shorter name than clients request, convert it to the full name there. If there is no such error, the &#96;Host&#96; or &#96;Origin&#96; header might have been refused. For a refused &#96;Host&#96;, the Python SDK answers &#96;421&#96; and ASP.NET Core answers &#96;400&#96;.</p></details>

- 客户拒绝启动流量。 请检查授权服务器元数据是否 `code_challenge_methods_supported` ，其 `issuer` 与PRM文档是否匹配。

<details class="mcp-en"><summary>英文对照</summary><p>- The client refuses to start the flow. Check that the authorization server metadata has &#96;code_challenge_methods_supported&#96; and that its &#96;issuer&#96; matches the PRM document.</p></details>

## 常见的陷阱和如何避免它们

阅读关于攻击和如何防止攻击的安全最佳做法，以及说明中的要求的安全考虑。 这些专题在以下情况下最为重要：

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices) · [授权安全注意事项](/mcp/zh/specification/2026-07-28/basic/authorization/security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>Read Security Best Practices for attacks and how to prevent them, and Security Considerations for the requirements in the specification. These topics matter most in the following cases:</p></details>

-您的服务器调用其他 API:它必须获得一个单独的符号。 参见托肯传。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Your server calls other APIs: It must get a separate token for each of them. See Token Passthrough.</p></details>

-您的服务器代理 OAuth ，并带有一个静态客户端ID:它必须获得每个 MCP 客户端的用户同意。 参见困惑副问题。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Your server proxies OAuth with one static client ID: It must get the user's consent for each MCP client. See Confused Deputy Problem.</p></details>

- 工具返回状态柄：见州立飞机劫持案。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Your tools return state handles: See State Handle Hijacking.</p></details>

-您构建客户端：参见 Mix- Up 攻击， OAuth 授权 URL 验证，和 Server-Side 请求 Forgery。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- You build a client: See Mix-Up Attacks, OAuth Authorization URL Validation, and Server-Side Request Forgery.</p></details>

以下列表涵盖了受保护服务器及其授权服务器中常见的其他错误：

<details class="mcp-en"><summary>英文对照</summary><p>The list below covers other common mistakes in a protected server and its authorization server:</p></details>

-别写你自己的签名 利用经过检验的图书馆进行签名检查、索赔确认和授权决定。

<details class="mcp-en"><summary>英文对照</summary><p>- Don't write your own token validation. Use well-tested libraries for signature checks, claims validation, and authorization decisions.</p></details>

- 总是验证观众。 您授权服务器上正确签名的代号可能意味着另一种服务。 将受众与服务器的URL进行精确的比较，或与您授权服务器仅用于此服务器的标识符进行比较。 不要接受多个服务器共享的值，例如 `api` .

<details class="mcp-en"><summary>英文对照</summary><p>- Always validate the audience. A correctly signed token from your authorization server might be meant for another service. Compare the audience exactly with your server's URL, or with the identifier your authorization server uses for this server only. Don't accept a value that several servers share, such as &#96;api&#96;.</p></details>

- 只能接受访问符 永远不要接受身份证明 如果您的授权服务器遵循 RFC 9068 ，请检查该符件的 `typ` 头是 `at+jwt` 或 `application/at+jwt` . 例子不检查，因为许多授权服务器使用另一个值。

[RFC 9068](https://datatracker.ietf.org/doc/html/rfc9068)

<details class="mcp-en"><summary>英文对照</summary><p>- Accept only access tokens. Never accept an ID token. If your authorization server follows RFC 9068, check that the token's &#96;typ&#96; header is &#96;at+jwt&#96; or &#96;application/at+jwt&#96;. The examples don't check it, because many authorization servers use another value.</p></details>

- 接受一个发行方。 拒绝其他发行方或租户的代币，除非您的服务器是多租户。

<details class="mcp-en"><summary>英文对照</summary><p>- Accept only one issuer. Reject tokens from other issuers or tenants, unless your server is meant to be multi-tenant.</p></details>

- 返回完全挑战。 在您的 SDK 允许的情况下，在 `401` 和 `403` 中包含 `resource_metadata` 和 `scope` 挑战。 列出行动所需的每个范围。 离开 `offline_access` 退出挑战和 `scopes_supported` ，因为您的服务器不需要刷新符号。

<details class="mcp-en"><summary>英文对照</summary><p>- Return complete challenges. Where your SDK allows it, include &#96;resource_metadata&#96; and &#96;scope&#96; in &#96;401&#96; and &#96;403&#96; challenges. List every scope the operation needs at once. Leave &#96;offline_access&#96; out of challenges and &#96;scopes_supported&#96;, because your server doesn't need refresh tokens.</p></details>

- 休养时返回 `5xx` 。 如果您的服务器无法到达JWKS或内向端点，则返回一个 `5xx` 状态，就像 TypeScript 和 Python 实例一样。 C\# 示例只做到下载过一次密钥为止。 A `401` 使用户再次登录，这并不能解决问题。

<details class="mcp-en"><summary>英文对照</summary><p>- Return &#96;5xx&#96; during an outage. If your server can't reach the JWKS or introspection endpoint, return a &#96;5xx&#96; status, as the TypeScript and Python examples do. The C# example does this only until it has downloaded the keys once. A &#96;401&#96; makes users log in again, and that doesn't fix the problem.</p></details>

- 客户端和服务器的单独证书。 不要在最终用户流中使用你的 MCP 服务器的内向性资质。

<details class="mcp-en"><summary>英文对照</summary><p>- Separate client and server credentials. Don't use your MCP server's introspection credentials in end-user flows.</p></details>

-别查证 从日志中删除 `Authorization` 页眉，符号，授权码，以及秘密。 返回一般错误给客户端，并在自己的日志中保留细节。

<details class="mcp-en"><summary>英文对照</summary><p>- Don't log credentials. Remove &#96;Authorization&#96; headers, tokens, authorization codes, and secrets from your logs. Return generic errors to clients and keep the details in your own logs.</p></details>

- 限制动态客户注册。 如果您的授权服务器支持 DCR 并打开 `registration_endpoint` ，任何人都可以注册客户端。 如果您的客户不依赖它，则禁用 DCR。 否则，限制使用信任主机等控件的注册和速率限制。

[DCR](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization#client-registration-approaches)

<details class="mcp-en"><summary>英文对照</summary><p>- Restrict Dynamic Client Registration. If your authorization server supports DCR with an open &#96;registration_endpoint&#96;, anyone can register a client. Disable DCR if your clients don't depend on it. Otherwise, restrict registration with controls such as trusted hosts and rate limits.</p></details>

## 相关标准和文件

MCP 授权基于这些规范：

<details class="mcp-en"><summary>英文对照</summary><p>MCP authorization builds on these specifications:</p></details>

- OAuth 2.1 :核心授权框架

[OAuth 2.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.1: The core authorization framework</p></details>

- RFC 9728 :保护资源元数据

[RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 9728: Protected Resource Metadata</p></details>

- RFC 8414 :授权服务器元数据

[RFC 8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 8414: Authorization Server Metadata</p></details>

- OpenID Connect 发现1.0: RFC 8414 的替代方法。

[OpenID Connect Discovery 1.0](https://openid.net/specs/openid-connect-discovery-1_0.html)

<details class="mcp-en"><summary>英文对照</summary><p>- OpenID Connect Discovery 1.0: The alternative to RFC 8414</p></details>

- RFC 8707 :资源指标

[RFC 8707](https://datatracker.ietf.org/doc/html/rfc8707)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 8707: Resource Indicators</p></details>

- RFC 9207 :授权服务器发行方识别

[RFC 9207](https://datatracker.ietf.org/doc/html/rfc9207)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 9207: Authorization Server Issuer Identification</p></details>

- OAuth 客户端ID元数据文档：客户端ID，即URL

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth Client ID Metadata Document: Client IDs that are URLs</p></details>

- RFC 6750 :熊熊托肯使用法

[RFC 6750](https://datatracker.ietf.org/doc/html/rfc6750)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 6750: Bearer Token Usage</p></details>

详情见：

<details class="mcp-en"><summary>英文对照</summary><p>For more details, see:</p></details>

- 授权规范

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization Specification</p></details>

- 安全最佳做法

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Security Best Practices</p></details>

- 机器对机器和企业管理的授权扩展

[授权扩展](/mcp/zh/extensions/auth/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization Extensions, for machine-to-machine and enterprise-managed authorization</p></details>

- 可用 MCP SDKs

[官方 SDK](/mcp/zh/docs/2026-07-28/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>- Available MCP SDKs</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
