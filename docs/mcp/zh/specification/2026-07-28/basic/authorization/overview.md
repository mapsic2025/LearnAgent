---
title: "授权"
outline: 2
prev: false
next: false
editLink: false
---

# 授权

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/authorization/index.mdx)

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

- OAuth 2.0 熊鼠托肯使用法(RFC6750)

[RFC6750](https://datatracker.ietf.org/doc/html/rfc6750)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Bearer Token Usage (RFC6750)</p></details>

- OAuth 2.0 授权服务器元数据(RFC8414)

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Authorization Server Metadata (RFC8414)</p></details>

- OAuth 2.0 动态客户登记协议(RFC7591)

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Dynamic Client Registration Protocol (RFC7591)</p></details>

- OAuth 2.0 的资源指标(RFC8707)

[RFC8707](https://www.rfc-editor.org/rfc/rfc8707.html)

<details class="mcp-en"><summary>英文对照</summary><p>- Resource Indicators for OAuth 2.0 (RFC8707)</p></details>

- OAuth 2.0 保护资源元数据(RFC9728)

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Protected Resource Metadata (RFC9728)</p></details>

- OAuth 2.0 授权服务器签发人身份识别(RFC9207)

[RFC9207](https://datatracker.ietf.org/doc/html/rfc9207)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Authorization Server Issuer Identification (RFC9207)</p></details>

- OAuth 客户身份元数据文档(草稿-itf-oaut-client-id-metadata-document-00)

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth Client ID Metadata Documents (draft-ietf-oauth-client-id-metadata-document-00)</p></details>

- OpenID Connect 发现1.0

[OpenID Connect Discovery 1.0](https://openid.net/specs/openid-connect-discovery-1_0.html)

<details class="mcp-en"><summary>英文对照</summary><p>- OpenID Connect Discovery 1.0</p></details>

- OpenID Connect 动态客户注册1.0 ( OpenID Connect 注册)

[OpenID Connect Registration](https://openid.net/specs/openid-connect-registration-1_0.html)

<details class="mcp-en"><summary>英文对照</summary><p>- OpenID Connect Dynamic Client Registration 1.0 (OpenID Connect Registration)</p></details>

## 角色

一个受保护的\_MCP服务器\_充当 OAuth 2.1 资源服务器，能够使用访问符接受和响应受保护的资源请求。

[OAuth 2.1 resource server](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#name-roles)

<details class="mcp-en"><summary>英文对照</summary><p>A protected _MCP server_ acts as an OAuth 2.1 resource server, capable of accepting and responding to protected resource requests using access tokens.</p></details>

一个\_MCP客户端\_充当 OAuth 2.1 客户端，代表资源所有者提出保护资源请求。

[OAuth 2.1 client](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#name-roles)

<details class="mcp-en"><summary>英文对照</summary><p>An _MCP client_ acts as an OAuth 2.1 client, making protected resource requests on behalf of a resource owner.</p></details>

\_授权服务器\_负责与用户互动(如有必要)，并发布访问令牌，供 MCP 服务器使用。 授权服务器的操作细节超出了这一规范的范围。 它可能与资源服务器或单独的实体一起托管。 授权服务器发现(Authority Server Discovery)指定了一个 MCP 服务器如何向客户端表示其相应的授权服务器的位置。

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>The _authorization server_ is responsible for interacting with the user (if necessary) and issuing access tokens for use at the MCP server. The implementation details of the authorization server are beyond the scope of this specification. It may be hosted with the resource server or a separate entity. Authorization Server Discovery specifies how an MCP server indicates the location of its corresponding authorization server to a client.</p></details>

## 概览

1. 授权服务器 必须 实施 OAuth 2.1 ，同时对保密客户和公共客户采取适当的安全措施。

<details class="mcp-en"><summary>英文对照</summary><p>1. Authorization servers MUST implement OAuth 2.1 with appropriate security measures for both confidential and public clients.</p></details>

2. 授权服务器和 MCP 客户端 应该 支持 OAuth 客户端ID元数据文档(Draft-itf-oauth-client-id-metadata-document-00).

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) · [参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00)

<details class="mcp-en"><summary>英文对照</summary><p>2. Authorization servers and MCP clients SHOULD support OAuth Client ID Metadata Documents (draft-ietf-oauth-client-id-metadata-document-00).</p></details>

3. 授权服务器和 MCP 客户端 可以 支持 OAuth 2.0 动态客户注册协议(RFC7591). 注意动态客户端注册被弃用，保留后与不支持客户端ID元数据文档的授权服务器的向后兼容性。

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591) · [客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>3. Authorization servers and MCP clients MAY support the OAuth 2.0 Dynamic Client Registration Protocol (RFC7591). Note that Dynamic Client Registration is deprecated and retained for backwards compatibility with authorization servers that do not support Client ID Metadata Documents.</p></details>

4. MCP 服务器 必须 执行 OAuth 2.0 保护资源元数据(RFC9728). MCP 客户端 必须 使用 OAuth 2.0 保护资源元数据进行授权服务器发现。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728) · [授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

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

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST support both discovery mechanisms to obtain the information required to interact with the authorization server.</p></details>

## 授权服务器发现

MCP 服务器通过 OAuth 2.0 保护资源元数据发布其相关授权服务器的广告， MCP 客户端通过授权服务器元数据发现确定授权服务器端点和支持的能力。 执行 必须 遵循授权服务器发现中定义的规范发现要求。

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers advertise their associated authorization servers through OAuth 2.0 Protected Resource Metadata, and MCP clients determine authorization server endpoints and supported capabilities through authorization server metadata discovery. Implementations MUST follow the normative discovery requirements defined in Authorization Server Discovery.</p></details>

## 客户端注册

在启动授权流前， MCP 客户 必须 通过三种注册机制之一获得客户ID:客户ID元数据文件，预先注册，或动态客户注册，遵循客户注册中定义的要求和选择优先级。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>Before initiating the authorization flow, MCP clients MUST obtain a client ID through one of three registration mechanisms: Client ID Metadata Documents, pre-registration, or Dynamic Client Registration, following the requirements and selection priority defined in Client Registration.</p></details>

## 范围选择战略

MCP 服务器 应该 在 RFC 6750 节定义的 `WWW-Authenticate` 标题中包含一个 `scope` 参数，以表示访问资源所需的范围。 这为客户提供了立即指导，说明在批准期间，遵循最不享有特权的原则，以及防止客户要求过多许可的适当范围。

[RFC 6750 Section 3](https://datatracker.ietf.org/doc/html/rfc6750#section-3)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers SHOULD include a &#96;scope&#96; parameter in the &#96;WWW-Authenticate&#96; header as defined in RFC 6750 Section 3 to indicate the scopes required for accessing the resource. This provides clients with immediate guidance on the appropriate scopes to request during authorization, following the principle of least privilege and preventing clients from requesting excessive permissions.</p></details>

`WWW-Authenticate` 挑战 可以 中包含的瞄准镜与 `scopes_supported` 匹配，是它的子集或超集，或者一个既非严格子集又非超集的替代集合。 不得 客户端假设被质疑的范围集和 `scopes_supported` 之间任何特定的设定关系。 客户 必须 将挑战中提供的范围视为当前操作的权威。 为满足当前要求，需要这些范围。 在重新授权时，客户端 应该 将这些范围与之前授予的任何范围一起，以避免失去其他操作所需的权限(见Step-Up Authority Flow). 应该 服务器力求在构建范围集时保持一致，但并不要求它们通过 `scopes_supported` 表面显示每个动态发布的范围。

[Step-Up Authorization Flow](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/index#step-up-authorization-flow)

<details class="mcp-en"><summary>英文对照</summary><p>The scopes included in the &#96;WWW-Authenticate&#96; challenge MAY match &#96;scopes_supported&#96;, be a subset or superset of it, or an alternative collection that is neither a strict subset nor superset. Clients MUST NOT assume any particular set relationship between the challenged scope set and &#96;scopes_supported&#96;. Clients MUST treat the scopes provided in the challenge as authoritative for the current operation. These scopes are required to satisfy the current request. When re-authorizing, clients SHOULD include these scopes alongside any previously granted scopes to avoid losing permissions needed for other operations (see Step-Up Authorization Flow). Servers SHOULD strive for consistency in how they construct scope sets but they are not required to surface every dynamically issued scope through &#96;scopes_supported&#96;.</p></details>

实例401 附有范围指导的答复：

<details class="mcp-en"><summary>英文对照</summary><p>Example 401 response with scope guidance:</p></details>

*http*

<pre v-pre><code>HTTP/1.1 401 Unauthorized&#10;WWW-Authenticate: Bearer resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource",&#10;                         scope="files:read"</code></pre>

在执行授权流时， MCP 客户 应该 遵循最不特权的原则，只要求其预定业务所需的范围。 在初始授权握手期间， MCP 客户 应该 遵循此优先级的工程范围选择顺序：

<details class="mcp-en"><summary>英文对照</summary><p>When implementing authorization flows, MCP clients SHOULD follow the principle of least privilege by requesting only the scopes necessary for their intended operations. During the initial authorization handshake, MCP clients SHOULD follow this priority order for scope selection:</p></details>

1. 在401回复中使用初始 `WWW-Authenticate` 标题中的 `scope` 参数，如果提供的话

<details class="mcp-en"><summary>英文对照</summary><p>1. Use &#96;scope&#96; parameter from the initial &#96;WWW-Authenticate&#96; header in the 401 response, if provided</p></details>

2. 如果 `scope` 不可用，则使用保护资源元数据文档中 `scopes_supported` 中定义的所有范围，如果 `scopes_supported` 是未定义的，则省略 `scope` 参数。

<details class="mcp-en"><summary>英文对照</summary><p>2. If &#96;scope&#96; is not available, use all scopes defined in &#96;scopes_supported&#96; from the Protected Resource Metadata document, omitting the &#96;scope&#96; parameter if &#96;scopes_supported&#96; is undefined.</p></details>

`scopes_supported` 字段意在代表基本功能所需的最小范围(见"范围最小化")，通过"范围挑战处理"部分所述的逐步提升授权流步骤，请求增加范围。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices) · [Scope Challenge Handling](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/index#scope-challenge-handling)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;scopes_supported&#96; field is intended to represent the minimal set of scopes necessary for basic functionality (see Scope Minimization), with additional scopes requested incrementally through the step-up authorization flow steps described in the Scope Challenge Handling section.</p></details>

## 授权流程步骤

流动中显示的注册步骤使用客户注册中定义的机制之一。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>The registration step shown in the flow uses one of the mechanisms defined in Client Registration.</p></details>

完整的授权流动收益如下：

<details class="mcp-en"><summary>英文对照</summary><p>The complete Authorization flow proceeds as follows:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as User-Agent (Browser)&#10;    participant C as Client&#10;    participant M as MCP Server (Resource Server)&#10;    participant A as Authorization Server&#10;&#10;    C-&gt;&gt;M: MCP request without token&#10;    M-&gt;&gt;C: HTTP 401 Unauthorized with WWW-Authenticate header&#10;    Note over C: Extract resource_metadata URL from WWW-Authenticate&#10;&#10;    C-&gt;&gt;M: Request Protected Resource Metadata&#10;    M-&gt;&gt;C: Return metadata&#10;&#10;    Note over C: Parse metadata and extract authorization server(s)&lt;br/&gt;Client determines AS to use&#10;&#10;    C-&gt;&gt;A: GET Authorization server metadata endpoint&#10;    Note over C,A: Try OAuth 2.0 and OpenID Connect&lt;br/&gt;discovery endpoints in priority order&#10;    A--&gt;&gt;C: Authorization server metadata&#10;&#10;    alt Client ID Metadata Documents&#10;        Note over C: Client uses HTTPS URL as client_id&#10;        Note over A: Server detects URL-formatted client_id&#10;        A-&gt;&gt;C: Fetch metadata from client_id URL&#10;        C--&gt;&gt;A: JSON metadata document&#10;        Note over A: Validate metadata and redirect_uris&#10;    else Dynamic client registration&#10;        C-&gt;&gt;A: POST /register&#10;        A-&gt;&gt;C: Client Credentials&#10;    else Pre-registered client&#10;        Note over C: Use existing client_id&#10;    end&#10;&#10;    Note over C: Generate PKCE parameters&lt;br/&gt;Include resource parameter&lt;br/&gt;Apply scope selection strategy&lt;br/&gt;Record expected issuer&#10;    C-&gt;&gt;B: Open browser with authorization URL + code_challenge + resource&#10;    B-&gt;&gt;A: Authorization request with resource parameter&#10;    Note over A: User authorizes&#10;    A-&gt;&gt;B: Redirect to callback with authorization code + iss&#10;    B-&gt;&gt;C: Authorization code callback&#10;    Note over C: Validate iss against recorded issuer (RFC 9207)&#10;    C-&gt;&gt;A: Token request + code_verifier + resource&#10;    A-&gt;&gt;C: Access token (+ refresh token)&#10;    C-&gt;&gt;M: MCP request with access token&#10;    M--&gt;&gt;C: MCP response&#10;    Note over C,M: MCP communication continues with valid token</code></pre>

### 授权答复验证

在重新定向用户代理之前，客户端 必须 从选定的授权服务器的验证元数据文档(参见授权服务器元数据发现)中记录 `issuer` 值，并将其与用于存储PKCE代码验证器的同一按请求记录(以及如果使用的话的 `state` 值)关联。 本节中的验证取决于所记录的价值是否真实;如果预期的发行方是从一个未经验证的来源获得的，则该验证不提供保护。

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>Before redirecting the user-agent, the client MUST record the &#96;issuer&#96; value from the selected authorization server's validated metadata document (see Authorization Server Metadata Discovery) and associate it with the same per-request record used to store the PKCE code verifier (and the &#96;state&#96; value, if used). The validation in this section depends on that recorded value being authentic; it provides no protection if the expected issuer was obtained from an unvalidated source.</p></details>

MCP 授权服务器 应该 包括授权回复中的 `iss` 参数，包括RFC9207第2节定义的错答。 包含 `iss` 参数 必须 的授权服务器，通过在其元数据中设置 `authorization_response_iss_parameter_supported` 至 `true` 来宣传此信息(RFC9207 Section 2.3).

[RFC9207 Section 2](https://datatracker.ietf.org/doc/html/rfc9207#section-2) · [RFC9207 Section 2.3](https://datatracker.ietf.org/doc/html/rfc9207#section-2.3)

<details class="mcp-en"><summary>英文对照</summary><p>MCP authorization servers SHOULD include the &#96;iss&#96; parameter in authorization responses, including error responses, as defined in RFC9207 Section 2. Authorization servers that include the &#96;iss&#96; parameter MUST advertise this by setting &#96;authorization_response_iss_parameter_supported&#96; to &#96;true&#96; in their metadata (RFC9207 Section 2.3).</p></details>

收到授权响应后，MCP 客户端在向任何令牌端点发送授权码之前，必须按 RFC 9207 第 2.4 节执行验证。

[RFC9207 Section 2.4](https://datatracker.ietf.org/doc/html/rfc9207#section-2.4)

<details class="mcp-en"><summary>英文对照</summary><p>On receiving the authorization response, MCP clients MUST apply the validation in RFC9207 Section 2.4 before transmitting the authorization code to any token endpoint:</p></details>

| `authorization_response_iss_parameter_supported` | `iss` 作为回应<br><small>iss in response</small> | 客户动作<br><small>Client action</small> |
| --- | --- | --- |
| `true` | 时<br><small>present</small> | 与使用简单字符串比较的录制发行商相比(\[RFC3986第6.2.1节\]\[1\])<br><small>Compare to the recorded issuer using simple string comparison (&#91;RFC3986 Section 6.2.1&#93;&#91;1&#93;)</small> |
| `true` | 缺席<br><small>absent</small> | 拒绝答复<br><small>Reject the response</small> |
| `false` 或缺席<br><small>false or absent</small> | 时<br><small>present</small> | 与使用简单字符串比较的录制发行商相比(\[RFC3986第6.2.1节\]\[1\])<br><small>Compare to the recorded issuer using simple string comparison (&#91;RFC3986 Section 6.2.1&#93;&#91;1&#93;)</small> |
| `false` 或缺席<br><small>false or absent</small> | 缺席<br><small>absent</small> | 继续<br><small>Proceed</small> |

第三行应用RFC9207第2.4节中的本地政策规定：这一规范将一个 `iss` 与已记录的发行方(无论元数据广告如何)对比，以容纳在更新元数据前发送 `iss` 的授权服务器。

[RFC9207 Section 2.4](https://datatracker.ietf.org/doc/html/rfc9207#section-2.4)

<details class="mcp-en"><summary>英文对照</summary><p>The third row applies the local-policy provision in RFC9207 Section 2.4: this specification compares a present &#96;iss&#96; against the recorded issuer regardless of metadata advertisement, to accommodate authorization servers that emit &#96;iss&#96; before updating their metadata.</p></details>

今后对这一规范的修订预计将将授权服务器包含 `iss` 的内容从 应该 升级为 必须 . 鼓励执行者现在发出并验证 `iss` 以方便这种过渡;在 `iss` 缺位上的客户端拒绝行为将继续在 `authorization_response_iss_parameter_supported` 上按键，直到该修订定义了升级路径。

<details class="mcp-en"><summary>英文对照</summary><p>A future revision of this specification is expected to upgrade authorization server inclusion of &#96;iss&#96; from SHOULD to MUST. Implementers are encouraged to emit and validate &#96;iss&#96; now to ease that transition; client rejection behavior on &#96;iss&#96; absence will continue to be keyed on &#96;authorization_response_iss_parameter_supported&#96; until that revision defines the upgrade path.</p></details>

在从 `application/x-www-form-urlencoded` 响应的每 RFC 9207 节解码 `iss` 值后，客户 不得 在比较前应用方案或主机案例折叠，默认端口擦除，后继-斜拉，或百分位编码正常化( RFC 3986 第6.2.2-62.3节).

[RFC 9207 Section 2.4](https://datatracker.ietf.org/doc/html/rfc9207#section-2.4) · [RFC 3986 Sections 6.2.2-6.2.3](https://datatracker.ietf.org/doc/html/rfc3986#section-6.2.2)

<details class="mcp-en"><summary>英文对照</summary><p>After decoding the &#96;iss&#96; value from the &#96;application/x-www-form-urlencoded&#96; response per RFC 9207 Section 2.4, clients MUST NOT apply scheme or host case folding, default-port elision, trailing-slash, or percent-encoding normalization (RFC 3986 Sections 6.2.2-6.2.3) before comparison.</p></details>

此验证同样适用于错误响应 -在不匹配客户端 不得 行为或显示 `error` , `error_description` ，或 `error_uri` 上。

<details class="mcp-en"><summary>英文对照</summary><p>This validation applies equally to error responses - on mismatch the client MUST NOT act on or display &#96;error&#96;, &#96;error_description&#96;, or &#96;error_uri&#96;.</p></details>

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

注意授权 必须 从客户端到服务器的每个HTTP请求中都包含。

<details class="mcp-en"><summary>英文对照</summary><p>Note that authorization MUST be included in every HTTP request from client to server.</p></details>

2. 访问符 不得 包含在 URI 查询字符串中

<details class="mcp-en"><summary>英文对照</summary><p>2. Access tokens MUST NOT be included in the URI query string</p></details>

示例请求：

<details class="mcp-en"><summary>英文对照</summary><p>Example request:</p></details>

*http*

<pre v-pre><code>POST /mcp HTTP/1.1&#10;Host: mcp.example.com&#10;Authorization: Bearer eyJhbGciOiJIUzI1NiIs...&#10;Content-Type: application/json&#10;Accept: application/json, text/event-stream&#10;MCP-Protocol-Version: 2026-07-28&#10;Mcp-Method: tools/list&#10;&#10;{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/list",&#10;  "params": {&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      },&#10;      "io.modelcontextprotocol/clientCapabilities": {}&#10;    }&#10;  }&#10;}</code></pre>

### 脚本处理

MCP 服务器，以 OAuth 2.1 资源服务器的作用， 必须 验证 OAuth 2.1 节5.2节所述访问符。 MCP 服务器 必须 根据 RFC 8707 第2节，验证访问符是专门为他们作为预期受众发布的。 如果验证失败，服务器 必须 根据 OAuth 2.1 第5.3节错误处理要求做出回应。 无效或过期的符 必须 收到了HTTP 401 回复。

[OAuth 2.1 Section 5.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.2) · [RFC 8707 Section 2](https://www.rfc-editor.org/rfc/rfc8707.html#section-2) · [OAuth 2.1 Section 5.3](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.3)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers, acting in their role as an OAuth 2.1 resource server, MUST validate access tokens as described in OAuth 2.1 Section 5.2. MCP servers MUST validate that access tokens were issued specifically for them as the intended audience, according to RFC 8707 Section 2. If validation fails, servers MUST respond according to OAuth 2.1 Section 5.3 error handling requirements. Invalid or expired tokens MUST receive an HTTP 401 response.</p></details>

MCP 客户端 不得 向 MCP 服务器发送除 MCP 服务器的授权服务器所发行的信号以外的信号。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST NOT send tokens to the MCP server other than ones issued by the MCP server's authorization server.</p></details>

MCP 服务器 必须 只接受有效使用自身资源的符号。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST only accept tokens that are valid for use with their own resources.</p></details>

MCP 服务器 不得 接受或转运任何其他的符。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST NOT accept or transit any other tokens.</p></details>

## 刷新托盘

本节为 MCP 客户端和 MCP 服务器处理或发布刷新令牌时同时为 OAuth 和 OpenID Connect 提供指引。

<details class="mcp-en"><summary>英文对照</summary><p>This section provides guidance for MCP Clients and MCP Servers when handling or issuing refresh tokens for both OAuth and OpenID Connect.</p></details>

MCP 想要刷新符号的客户端：

<details class="mcp-en"><summary>英文对照</summary><p>MCP Clients that desire refresh tokens:</p></details>

- 必须按 OAuth 2.1 第 4.3 节的规定，在传输和存储时保护刷新令牌的机密性。

[OAuth 2.1 Section 4.3](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-4.3)

<details class="mcp-en"><summary>英文对照</summary><p>- MUST keep refresh tokens confidential in transit and storage as specified in OAuth 2.1 Section 4.3</p></details>

- 应该 在其 `grant_types` 客户端元数据中包括 `refresh_token`

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD include &#96;refresh_token&#96; in their &#96;grant_types&#96; client metadata</p></details>

- 可以 当授权服务器元数据包含在 `scopes_supported` 中时，在授权和象征性请求的 `scope` 参数中添加 `offline_access`

<details class="mcp-en"><summary>英文对照</summary><p>- MAY add &#96;offline_access&#96; to the &#96;scope&#96; parameter of the authorization and token requests when the Authorization Server metadata contains it in &#96;scopes_supported&#96;</p></details>

- 不得 假设将发布刷新令牌;AS保留酌处权

<details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT assume refresh tokens will be issued; the AS retains discretion</p></details>

MCP 服务器(保护资源) 不应 包括 `WWW-Authenticate` 范围或保护资源元数据 `scopes_supported` 中的 `offline_access` ，因为刷新符号不是资源要求。

<details class="mcp-en"><summary>英文对照</summary><p>MCP Servers (Protected Resources) SHOULD NOT include &#96;offline_access&#96; in &#96;WWW-Authenticate&#96; scope or Protected Resource Metadata &#96;scopes_supported&#96;, as refresh tokens are not a resource requirement.</p></details>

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

服务器范围管理：在对范围错误不充分做出响应时，服务器 应该 在 `scope` 参数中包含满足当前操作所需的范围，与 RFC 6750 第3.1节一致。 `scope` 属性描述访问请求资源所需的范围——服务器不需要包含客户端先前授予的范围。

[RFC 6750 Section 3.1](https://datatracker.ietf.org/doc/html/rfc6750#section-3.1)

<details class="mcp-en"><summary>英文对照</summary><p>Server Scope Management: When responding with insufficient scope errors, servers SHOULD include the scopes needed to satisfy the current operation in the &#96;scope&#96; parameter, consistent with RFC 6750 Section 3.1. The &#96;scope&#96; attribute describes the scopes necessary to access the requested resource — servers are not required to include the client's previously granted scopes.</p></details>

无论服务器采用何种范围包容策略，服务器 应该 将当前操作所需的所有范围都包含在单一挑战中。 逐级挑战(返回一个缺失的范畴，然后在后续的重试上再次挑战)迫使一个单一操作的多次授权往返，并降低用户体验。 可根据具体请求的论点和上下文动态确定所需范围，但一旦确定，应一并公布。

<details class="mcp-en"><summary>英文对照</summary><p>Whatever scope-inclusion strategy a server adopts, servers SHOULD include all scopes required for the current operation in a single challenge. Challenging incrementally (returning one missing scope, then another on the subsequent retry) forces multiple authorization round-trips for a single operation and degrades user experience. The required scopes may be determined dynamically based on the specific request arguments and context, but once determined, they should be emitted together.</p></details>

服务器 应该 在范围包容策略上保持一致，为客户提供可预测的行为。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD be consistent in their scope inclusion strategy to provide predictable behavior for clients.</p></details>

服务器 应该 在确定响应中包含哪些范围时考虑用户体验的影响，因为错位范围可能需要用户频繁互动。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD consider the user experience impact when determining which scopes to include in the response, as misconfigured scopes may require frequent user interaction.</p></details>

业务范围累积是客户端的责任。 有关范围结合要求，见 " 逐步扩大授权流程 "。

[Step-Up Authorization Flow](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/index#step-up-authorization-flow)

<details class="mcp-en"><summary>英文对照</summary><p>Scope accumulation across operations is a client-side responsibility. See the Step-Up Authorization Flow for the scope-union requirement.</p></details>

范围反应不足的例子：

<details class="mcp-en"><summary>英文对照</summary><p>Example insufficient scope response:</p></details>

*http*

<pre v-pre><code>HTTP/1.1 403 Forbidden&#10;WWW-Authenticate: Bearer error="insufficient_scope",&#10;                         scope="files:write",&#10;                         resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource",&#10;                         error_description="File write permission required for this operation"</code></pre>

#### 步骤上加授权流程

客户在初始授权或运行时间会收到与范围相关的错误( `insufficient_scope` ). 应该 客户端通过一个升级授权流请求一个新的访问令牌，通过一个增加的一组范围来回应这些错误，或者以其他适当的方式处理错误。 客户代表用户行事 应该 尝试了阶梯授权流。 客户代表自己行事( `client_credentials` 客户端) 可以 尝试逐步授权流或立即中止请求。

<details class="mcp-en"><summary>英文对照</summary><p>Clients will receive scope-related errors during initial authorization or at runtime (&#96;insufficient_scope&#96;). Clients SHOULD respond to these errors by requesting a new access token with an increased set of scopes via a step-up authorization flow or handle the errors in other, appropriate ways. Clients acting on behalf of a user SHOULD attempt the step-up authorization flow. Clients acting on their own behalf (&#96;client_credentials&#96; clients) MAY attempt the step-up authorization flow or abort the request immediately.</p></details>

流量如下：

<details class="mcp-en"><summary>英文对照</summary><p>The flow is as follows:</p></details>

1. 分析授权服务器响应或 `WWW-Authenticate` 请求头中的错误信息

<details class="mcp-en"><summary>英文对照</summary><p>1. Parse error information from the authorization server response or &#96;WWW-Authenticate&#96; header</p></details>

2. 通过计算客户端先前请求的范畴集的结合以及当前挑战的范畴来确定所需的范畴。 这确保了当服务器发出每 RFC 6750 节3.1的每次操作范围挑战时，先前获得的许可被保留。 客户 可以 也参考范围选择策略来进行初始范围选择指导。

[RFC 6750 Section 3.1](https://datatracker.ietf.org/doc/html/rfc6750#section-3.1) · [Scope Selection Strategy](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/index#scope-selection-strategy)

<details class="mcp-en"><summary>英文对照</summary><p>2. Determine required scopes by computing the union of the client's previously requested scope set and the scopes from the current challenge. This ensures previously granted permissions are preserved when servers emit per-operation scope challenges per RFC 6750 Section 3.1. Clients MAY also consult the Scope Selection Strategy for initial scope selection guidance.</p></details>

3. 启动(重新)授权，确定范围

<details class="mcp-en"><summary>英文对照</summary><p>3. Initiate (re-)authorization with the determined scope set</p></details>

4. 以新授权重试原请求不超过几次。 如果它还失败，就把它当作永久的授权失败

<details class="mcp-en"><summary>英文对照</summary><p>4. Retry the original request with the new authorization no more than a few times. If it still fails, treat this as a permanent authorization failure</p></details>

客户端 应该 实施重试限制， 应该 轨道范围升级尝试，以避免同一资源与操作组合的重复失败。

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD implement retry limits and SHOULD track scope upgrade attempts to avoid repeated failures for the same resource and operation combination.</p></details>

服务器 必须 说明范围等级，其中范围更广意味着范围更窄，在决定一个符是否足以进行操作时。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST account for scope hierarchies, where a broader scope implies narrower ones, when deciding whether a token is sufficient for an operation.</p></details>

## 安全注意事项

实施此规范 必须 遵循了安全考虑中的规范安全要求，涵盖象征性受众绑定和验证，象征性盗窃，通信安全，授权码保护，混编和混淆副攻击，开放重定向，以及客户ID元数据文档安全。

[授权安全注意事项](/mcp/zh/specification/2026-07-28/basic/authorization/security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations of this specification MUST follow the normative security requirements in Security Considerations, covering token audience binding and validation, token theft, communication security, authorization code protection, mix-up and confused deputy attacks, open redirection, and Client ID Metadata Document security.</p></details>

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
