---
title: "授权"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 授权

[译文目录](/mcp/official)　/　2025-06-18 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-06-18/basic/authorization.mdx)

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

## 授权流量

### 角色

一个受保护的\_MCP服务器\_充当 OAuth 2.1 资源服务器，能够使用访问符接受和响应受保护的资源请求。

[OAuth 2.1 resource server](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#name-roles)

<details class="mcp-en"><summary>英文对照</summary><p>A protected _MCP server_ acts as an OAuth 2.1 resource server, capable of accepting and responding to protected resource requests using access tokens.</p></details>

一个\_MCP客户端\_充当 OAuth 2.1 客户端，代表资源所有者提出保护资源请求。

[OAuth 2.1 client](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#name-roles)

<details class="mcp-en"><summary>英文对照</summary><p>An _MCP client_ acts as an OAuth 2.1 client, making protected resource requests on behalf of a resource owner.</p></details>

\_授权服务器\_负责与用户互动(如有必要)，并发布访问令牌，供 MCP 服务器使用。 授权服务器的操作细节超出了这一规范的范围。 它可能与资源服务器或单独的实体一起托管。 授权服务器发现部分具体规定了一个 MCP 服务器如何向客户端表示其相应的授权服务器的位置。

[参考链接](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization#authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>The _authorization server_ is responsible for interacting with the user (if necessary) and issuing access tokens for use at the MCP server. The implementation details of the authorization server are beyond the scope of this specification. It may be hosted with the resource server or a separate entity. The Authorization Server Discovery section specifies how an MCP server indicates the location of its corresponding authorization server to a client.</p></details>

### 概览

1. 授权服务器 必须 实施 OAuth 2.1 ，同时对保密客户和公共客户采取适当的安全措施。

<details class="mcp-en"><summary>英文对照</summary><p>1. Authorization servers MUST implement OAuth 2.1 with appropriate security measures for both confidential and public clients.</p></details>

1. 授权服务器和 MCP 客户端 应该 支持 OAuth 2.0 动态客户注册协议(RFC7591).

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>1. Authorization servers and MCP clients SHOULD support the OAuth 2.0 Dynamic Client Registration Protocol (RFC7591).</p></details>

1. MCP 服务器 必须 执行 OAuth 2.0 保护资源元数据(RFC9728). MCP 客户端 必须 使用 OAuth 2.0 保护资源元数据进行授权服务器发现。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>1. MCP servers MUST implement OAuth 2.0 Protected Resource Metadata (RFC9728). MCP clients MUST use OAuth 2.0 Protected Resource Metadata for authorization server discovery.</p></details>

1. 授权服务器 必须 提供 OAuth 2.0 授权服务器元数据(RFC8414). MCP 客户端 必须 使用 OAuth 2.0 授权服务器元数据。

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>1. Authorization servers MUST provide OAuth 2.0 Authorization Server Metadata (RFC8414). MCP clients MUST use the OAuth 2.0 Authorization Server Metadata.</p></details>

### 授权服务器发现

本节介绍 MCP 服务器向 MCP 客户端发布其相关授权服务器广告的机制，以及 MCP 客户端能够确定授权服务器端点和支持能力时的发现过程。

<details class="mcp-en"><summary>英文对照</summary><p>This section describes the mechanisms by which MCP servers advertise their associated authorization servers to MCP clients, as well as the discovery process through which MCP clients can determine authorization server endpoints and supported capabilities.</p></details>

#### 授权服务器位置

MCP 服务器 必须 执行 OAuth 2.0 保护资源元数据(RFC9728)规范，以指示授权服务器的位置。 MCP 服务器返回的受保护资源元数据文档必须包含 `authorization_servers` 字段，且至少列出一个授权服务器。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST implement the OAuth 2.0 Protected Resource Metadata (RFC9728) specification to indicate the locations of authorization servers. The Protected Resource Metadata document returned by the MCP server MUST include the &#96;authorization_servers&#96; field containing at least one authorization server.</p></details>

`authorization_servers` 的具体用途超出了这一规范的范围;执行者应当查阅 OAuth 2.0 保护资源元数据(RFC9728)，以指导实施细节。

[RFC9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>The specific use of &#96;authorization_servers&#96; is beyond the scope of this specification; implementers should consult OAuth 2.0 Protected Resource Metadata (RFC9728) for guidance on implementation details.</p></details>

执行者应当注意，保护资源元数据文件可以定义多个授权服务器。 选择使用哪一个授权服务器的责任在于 MCP 客户端，遵循RFC9728第7.6节"授权服务器"中规定的准则。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9728#name-authorization-servers)

<details class="mcp-en"><summary>英文对照</summary><p>Implementors should note that Protected Resource Metadata documents can define multiple authorization servers. The responsibility for selecting which authorization server to use lies with the MCP client, following the guidelines specified in RFC9728 Section 7.6 "Authorization Servers".</p></details>

MCP 服务器在返回 401 Unauthorized 时，必须按 RFC 9728 第 5.1 节的规定，在 HTTP 头 `WWW-Authenticate` 中标明资源服务器元数据的 URL。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9728#name-www-authenticate-response)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST use the HTTP header &#96;WWW-Authenticate&#96; when returning a _401 Unauthorized_ to indicate the location of the resource server metadata URL as described in RFC9728 Section 5.1 "WWW-Authenticate Response".</p></details>

MCP 客户端必须能够解析 `WWW-Authenticate` 头，并正确处理服务器返回的 `HTTP 401 Unauthorized`。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST be able to parse &#96;WWW-Authenticate&#96; headers and respond appropriately to &#96;HTTP 401 Unauthorized&#96; responses from the MCP server.</p></details>

#### 服务器元数据发现

MCP 客户端 必须 遵循 OAuth 2.0 授权服务器元数据RFC8414规范，以获取与授权服务器互动所需的信息。

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST follow the OAuth 2.0 Authorization Server Metadata RFC8414 specification to obtain the information required to interact with the authorization server.</p></details>

#### 序列图

下图概述了一个实例流：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram outlines an example flow:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client&#10;    participant M as MCP Server (Resource Server)&#10;    participant A as Authorization Server&#10;&#10;    C-&gt;&gt;M: MCP request without token&#10;    M--&gt;&gt;C: HTTP 401 Unauthorized with WWW-Authenticate header&#10;    Note over C: Extract resource_metadata&lt;br /&gt;from WWW-Authenticate&#10;&#10;    C-&gt;&gt;M: GET /.well-known/oauth-protected-resource&#10;    M--&gt;&gt;C: Resource metadata with authorization server URL&#10;    Note over C: Validate RS metadata,&lt;br /&gt;build AS metadata URL&#10;&#10;    C-&gt;&gt;A: GET /.well-known/oauth-authorization-server&#10;    A--&gt;&gt;C: Authorization server metadata&#10;&#10;    Note over C,A: OAuth 2.1 authorization flow happens here&#10;&#10;    C-&gt;&gt;A: Token request&#10;    A--&gt;&gt;C: Access token&#10;&#10;    C-&gt;&gt;M: MCP request with access token&#10;    M--&gt;&gt;C: MCP response&#10;    Note over C,M: MCP communication continues with valid token</code></pre>

### 动态客户注册

MCP 客户端和授权服务器 应该 支持 OAuth 2.0 动态客户端注册协议RFC7591，允许 MCP 客户端在没有用户互动的情况下获得 OAuth 客户端ID. 这为客户端提供了一种使用新授权服务器自动注册的标准化方式，这对 MCP 至关重要，因为：

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients and authorization servers SHOULD support the OAuth 2.0 Dynamic Client Registration Protocol RFC7591 to allow MCP clients to obtain OAuth client IDs without user interaction. This provides a standardized way for clients to automatically register with new authorization servers, which is crucial for MCP because:</p></details>

- 客户可能不会事先知道所有可能的 MCP 服务器及其授权服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Clients may not know all possible MCP servers and their authorization servers in advance.</p></details>

- 人工登记会给用户造成摩擦。

<details class="mcp-en"><summary>英文对照</summary><p>- Manual registration would create friction for users.</p></details>

-它能无缝连接到新的 MCP 服务器及其授权服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- It enables seamless connection to new MCP servers and their authorization servers.</p></details>

- 授权服务器可以执行自己的登记政策。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization servers can implement their own registration policies.</p></details>

任何不支持\_ do\_支持动态客户端注册的授权服务器，都需要提供获取客户端身份(以及如果适用的话客户端资格)的替代方式。 对于其中的其中一台授权服务器， MCP 客户端必须：

<details class="mcp-en"><summary>英文对照</summary><p>Any authorization servers that _do not_ support Dynamic Client Registration need to provide alternative ways to obtain a client ID (and, if applicable, client credentials). For one of these authorization servers, MCP clients will have to either:</p></details>

1. 硬码客户端ID(以及如果适用的话客户端证书)，具体用于 MCP 客户端与授权服务器交互时使用，或

<details class="mcp-en"><summary>英文对照</summary><p>1. Hardcode a client ID (and, if applicable, client credentials) specifically for the MCP client to use when interacting with that authorization server, or</p></details>

2. 在注册了 OAuth 客户端本身后(例如通过服务器主机的配置界面)，向用户呈现一个允许其输入这些细节的UI.

<details class="mcp-en"><summary>英文对照</summary><p>2. Present a UI to users that allows them to enter these details, after registering an OAuth client themselves (e.g., through a configuration interface hosted by the server).</p></details>

### 授权流程步骤

完整的授权流动收益如下：

<details class="mcp-en"><summary>英文对照</summary><p>The complete Authorization flow proceeds as follows:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as User-Agent (Browser)&#10;    participant C as Client&#10;    participant M as MCP Server (Resource Server)&#10;    participant A as Authorization Server&#10;&#10;    C-&gt;&gt;M: MCP request without token&#10;    M-&gt;&gt;C: HTTP 401 Unauthorized with WWW-Authenticate header&#10;    Note over C: Extract resource_metadata URL from WWW-Authenticate&#10;&#10;    C-&gt;&gt;M: Request Protected Resource Metadata&#10;    M-&gt;&gt;C: Return metadata&#10;&#10;    Note over C: Parse metadata and extract authorization server(s)&lt;br/&gt;Client determines AS to use&#10;&#10;    C-&gt;&gt;A: GET /.well-known/oauth-authorization-server&#10;    A-&gt;&gt;C: Authorization server metadata response&#10;&#10;    alt Dynamic client registration&#10;        C-&gt;&gt;A: POST /register&#10;        A-&gt;&gt;C: Client Credentials&#10;    end&#10;&#10;    Note over C: Generate PKCE parameters&lt;br/&gt;Include resource parameter&#10;    C-&gt;&gt;B: Open browser with authorization URL + code_challenge + resource&#10;    B-&gt;&gt;A: Authorization request with resource parameter&#10;    Note over A: User authorizes&#10;    A-&gt;&gt;B: Redirect to callback with authorization code&#10;    B-&gt;&gt;C: Authorization code callback&#10;    C-&gt;&gt;A: Token request + code_verifier + resource&#10;    A-&gt;&gt;C: Access token (+ refresh token)&#10;    C-&gt;&gt;M: MCP request with access token&#10;    M--&gt;&gt;C: MCP response&#10;    Note over C,M: MCP communication continues with valid token</code></pre>

#### 资源参数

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

##### Canonical 服务器 URI 软件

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

### 访问 Ken 用户

#### 托肯要求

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

#### 脚本处理

MCP 服务器，以 OAuth 2.1 资源服务器的作用， 必须 验证 OAuth 2.1 节5.2节所述访问符。 MCP 服务器 必须 根据 RFC 8707 第2节，验证访问符是专门为他们作为预期受众发布的。 如果验证失败，服务器 必须 根据 OAuth 2.1 第5.3节错误处理要求做出回应。 无效或过期的令牌 必须 收到HTTP 401响应。

[OAuth 2.1 Section 5.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.2) · [RFC 8707 Section 2](https://www.rfc-editor.org/rfc/rfc8707.html#section-2) · [OAuth 2.1 Section 5.3](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-5.3)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers, acting in their role as an OAuth 2.1 resource server, MUST validate access tokens as described in OAuth 2.1 Section 5.2. MCP servers MUST validate that access tokens were issued specifically for them as the intended audience, according to RFC 8707 Section 2. If validation fails, servers MUST respond according to OAuth 2.1 Section 5.3 error handling requirements. Invalid or expired tokens MUST receive a HTTP 401 response.</p></details>

MCP 客户端 不得 向 MCP 服务器发送除 MCP 服务器的授权服务器所发行的信号以外的信号。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST NOT send tokens to the MCP server other than ones issued by the MCP server's authorization server.</p></details>

授权服务器 必须 只接受有效使用自身资源的符号。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers MUST only accept tokens that are valid for use with their own resources.</p></details>

MCP 服务器 不得 接受或转运任何其他的符。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST NOT accept or transit any other tokens.</p></details>

### 错误处理

服务器 必须 返回相应的 HTTP 状态代码，用于授权错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST return appropriate HTTP status codes for authorization errors:</p></details>

| 身份代码<br><small>Status Code</small> | 说明<br><small>Description</small> | 使用方法<br><small>Usage</small> |
| --- | --- | --- |
| 401 | 未经授权<br><small>Unauthorized</small> | 需要授权或令牌无效<br><small>Authorization required or token invalid</small> |
| 403 | 禁止<br><small>Forbidden</small> | 无效范围或权限不足<br><small>Invalid scopes or insufficient permissions</small> |
| 400 | 错误请求<br><small>Bad Request</small> | 请求授权格式不正确<br><small>Malformed authorization request</small> |

## 安全注意事项

必须 执行遵循 OAuth 2.1 OAuth 2.1 第7节"安全考虑"中阐述的安全最佳做法。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#name-security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST follow OAuth 2.1 security best practices as laid out in OAuth 2.1 Section 7. "Security Considerations".</p></details>

### 托肯语听众绑定和验证

RFC 8707 资源指标在授权服务器支持能力时，通过将符符符绑定给预定对象，从而提供至关重要的安全效益。 为了能够目前和今后通过：

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)

<details class="mcp-en"><summary>英文对照</summary><p>RFC 8707 Resource Indicators provide critical security benefits by binding tokens to their intended audiences when the Authorization Server supports the capability. To enable current and future adoption:</p></details>

- MCP 客户 必须 将 `resource` 参数纳入授权和象征性请求，如资源参数执行部分所说明

[参考链接](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization#resource-parameter-implementation)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP clients MUST include the &#96;resource&#96; parameter in authorization and token requests as specified in the Resource Parameter Implementation section</p></details>

- MCP 服务器 必须 验证向其出示的代币是专门发放给他们使用的

<details class="mcp-en"><summary>英文对照</summary><p>- MCP servers MUST validate that tokens presented to them were specifically issued for their use</p></details>

安全最佳做法文件概述了象征性的受众验证为何至关重要，以及为何明文禁止象征性的传递。

[参考链接](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices#token-passthrough)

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

为了缓解这种情况， MCP 客户 必须 根据 OAuth 2.1 节7.5.2执行PKCE. PKCE通过要求客户端创建密钥验证器-质疑器对，确保只有原请求者才能将授权码换成令牌，从而帮助防止授权码截取和注入攻击。

[OAuth 2.1 Section 7.5.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.5.2)

<details class="mcp-en"><summary>英文对照</summary><p>To mitigate this, MCP clients MUST implement PKCE according to OAuth 2.1 Section 7.5.2. PKCE helps prevent authorization code interception and injection attacks by requiring clients to create a secret verifier-challenge pair, ensuring that only the original requestor can exchange an authorization code for tokens.</p></details>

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

### 被混淆的副问题

攻击者可以利用 MCP 服务器作为第三方API的中介，导致混淆的副弱点。 通过使用被盗授权码，他们可以不经用户同意而获得访问令牌。

[参考链接](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices#confused-deputy-problem)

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

["confused deputy" problem](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization#confused-deputy-problem) · [Token Passthrough section](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices#token-passthrough)

<details class="mcp-en"><summary>英文对照</summary><p>2. Token passthrough. If the MCP server not only accepts tokens with incorrect audiences but also forwards these unmodified tokens to downstream services, it can potentially cause the "confused deputy" problem, where the downstream API may incorrectly trust the token as if it came from the MCP server or assume the token was validated by the upstream API. See the Token Passthrough section of the Security Best Practices guide for additional details.</p></details>

MCP 服务器 必须 处理请求前验证访问令牌，确保访问令牌是专门为 MCP 服务器发布的，并采取一切必要措施确保不向未经授权的当事人返还数据。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST validate access tokens before processing the request, ensuring the access token is issued specifically for the MCP server, and take all necessary steps to ensure no data is returned to unauthorized parties.</p></details>

A MCP 服务器 必须 遵循 OAuth 2.1 -第5.2节中的准则，验证入境的符号。

[OAuth 2.1 - Section 5.2](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#section-5.2)

<details class="mcp-en"><summary>英文对照</summary><p>A MCP server MUST follow the guidelines in OAuth 2.1 - Section 5.2 to validate inbound tokens.</p></details>

MCP 服务器 必须 只接受专为自身设计的符号， 必须 拒绝不包含在观众诉求中的符号，或以其他方式证实它们是符号的预定收件人。 详情请见安全最佳做法Token通道部分。

[参考链接](https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices#token-passthrough)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST only accept tokens specifically intended for themselves and MUST reject tokens that do not include them in the audience claim or otherwise verify that they are the intended recipient of the token. See the Security Best Practices Token Passthrough section for details.</p></details>

如果 MCP 服务器向上游API提出请求，它可能作为他们的 OAuth 客户端。 上游API所使用的访问令牌是单独的令牌，由上游授权服务器发行。 MCP 服务器 不得 通过从 MCP 客户端收到的信使。

<details class="mcp-en"><summary>英文对照</summary><p>If the MCP server makes requests to upstream APIs, it may act as an OAuth client to them. The access token used at the upstream API is a separate token, issued by the upstream authorization server. The MCP server MUST NOT pass through the token it received from the MCP client.</p></details>

MCP 客户 必须 执行和使用 RFC 8707 中定义的 `resource` 参数—— OAuth 2.0 的资源指标，以明确指定要请求该符号的目标资源。 这一要求符合 RFC 9728 第7.4节中的建议。 这确保了接入符与预定资源挂钩，不能在不同服务中被滥用。

[参考链接](https://www.rfc-editor.org/rfc/rfc8707.html) · [RFC 9728 Section 7.4](https://datatracker.ietf.org/doc/html/rfc9728#section-7.4)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST implement and use the &#96;resource&#96; parameter as defined in RFC 8707 - Resource Indicators for OAuth 2.0 to explicitly specify the target resource for which the token is being requested. This requirement aligns with the recommendation in RFC 9728 Section 7.4. This ensures that access tokens are bound to their intended resources and cannot be misused across different services.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
