---
title: "授权"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 授权

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-03-26/basic/authorization.mdx)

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

- OAuth 2.1 IETF 草案

[OAuth 2.1 IETF DRAFT](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-12)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.1 IETF DRAFT</p></details>

- OAuth 2.0 授权服务器元数据(RFC8414)

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Authorization Server Metadata (RFC8414)</p></details>

- OAuth 2.0 动态客户登记协议(RFC7591)

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.0 Dynamic Client Registration Protocol (RFC7591)</p></details>

## 授权流量

### 概览

1. MCP 授权执行 必须 执行 OAuth 2.1 ，同时为保密客户和公共客户采取适当的安全措施。

<details class="mcp-en"><summary>英文对照</summary><p>1. MCP auth implementations MUST implement OAuth 2.1 with appropriate security measures for both confidential and public clients.</p></details>

2. MCP 认证执行 应该 支持 OAuth 2.0 动态客户注册协议(RFC7591).

[RFC7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>2. MCP auth implementations SHOULD support the OAuth 2.0 Dynamic Client Registration Protocol (RFC7591).</p></details>

3. MCP 服务器 应该 和 MCP 客户端 必须 执行 OAuth 2.0 授权服务器元数据(RFC8414). 不支持授权服务器元数据 必须 的服务器遵循默认的URI计划。

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>3. MCP servers SHOULD and MCP clients MUST implement OAuth 2.0 Authorization Server Metadata (RFC8414). Servers that do not support Authorization Server Metadata MUST follow the default URI schema.</p></details>

### OAuth 赠款类型

OAuth 规定了不同的流量或赠款类型，这些类型是获取访问符的不同方式。 每项目标都以不同的使用案例和假设情况为对象。

<details class="mcp-en"><summary>英文对照</summary><p>OAuth specifies different flows or grant types, which are different ways of obtaining an access token. Each of these targets different use cases and scenarios.</p></details>

MCP 服务器 应该 支持最符合预期受众的 OAuth 赠款类型。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers SHOULD support the OAuth grant types that best align with the intended audience. For instance:</p></details>

1. 授权码：当客户端代表一个(人)最终用户行事时有用。

<details class="mcp-en"><summary>英文对照</summary><p>1. Authorization Code: useful when the client is acting on behalf of a (human) end user.</p></details>

-例如，一个代理称一个 MCP 工具，由SaaS系统执行。

<details class="mcp-en"><summary>英文对照</summary><p>- For instance, an agent calls an MCP tool implemented by a SaaS system.</p></details>

2. 客户身份：客户端是另一个应用程序(不是人类)

<details class="mcp-en"><summary>英文对照</summary><p>2. Client Credentials: the client is another application (not a human)</p></details>

-例如，一个代理调用一个安全 MCP 工具，在某个特定商店检查存货。 无需冒充最终用户。

<details class="mcp-en"><summary>英文对照</summary><p>- For instance, an agent calls a secure MCP tool to check inventory at a specific store. No need to impersonate the end user.</p></details>

### 实例：授权码授权

这证明了 OAuth 2.1 用于用户认证的授权码授权类型流。

<details class="mcp-en"><summary>英文对照</summary><p>This demonstrates the OAuth 2.1 flow for the authorization code grant type, used for user auth.</p></details>

注：以下例子假设 MCP 服务器也作为授权服务器运行。 然而，授权服务器可以作为自己的不同服务部署。

<details class="mcp-en"><summary>英文对照</summary><p>NOTE: The following example assumes the MCP server is also functioning as the authorization server. However, the authorization server may be deployed as its own distinct service.</p></details>

人类用户通过网页浏览器完成 OAuth 的流量，获得一个访问令牌，可以亲自识别他们的身份，并允许客户端代表他们行事。

<details class="mcp-en"><summary>英文对照</summary><p>A human user completes the OAuth flow through a web browser, obtaining an access token that identifies them personally and allows the client to act on their behalf.</p></details>

当需要授权而客户端尚未证实时，服务器 必须 以\_HTTP 401 Unlimited\_回复。

<details class="mcp-en"><summary>英文对照</summary><p>When authorization is required and not yet proven by the client, servers MUST respond with _HTTP 401 Unauthorized_.</p></details>

客户端在接收\_HTTP 401未授权后启动 OAuth 2.1 IETF草案授权流。

[OAuth 2.1 IETF DRAFT](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-12#name-authorization-code-grant)

<details class="mcp-en"><summary>英文对照</summary><p>Clients initiate the OAuth 2.1 IETF DRAFT authorization flow after receiving the _HTTP 401 Unauthorized_.</p></details>

以下演示使用PKCE的公共客户的基本 OAuth 2.1 .

<details class="mcp-en"><summary>英文对照</summary><p>The following demonstrates the basic OAuth 2.1 for public clients using PKCE.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as User-Agent (Browser)&#10;    participant C as Client&#10;    participant M as MCP Server&#10;&#10;    C-&gt;&gt;M: MCP Request&#10;    M-&gt;&gt;C: HTTP 401 Unauthorized&#10;    Note over C: Generate code_verifier and code_challenge&#10;    C-&gt;&gt;B: Open browser with authorization URL + code_challenge&#10;    B-&gt;&gt;M: GET /authorize&#10;    Note over M: User logs in and authorizes&#10;    M-&gt;&gt;B: Redirect to callback URL with auth code&#10;    B-&gt;&gt;C: Callback with authorization code&#10;    C-&gt;&gt;M: Token Request with code + code_verifier&#10;    M-&gt;&gt;C: Access Token (+ Refresh Token)&#10;    C-&gt;&gt;M: MCP Request with Access Token&#10;    Note over C,M: Begin standard MCP message exchange</code></pre>

### 服务器元数据发现

关于服务器能力发现：

<details class="mcp-en"><summary>英文对照</summary><p>For server capability discovery:</p></details>

- MCP 客户端必须遵循 RFC 8414 定义的 OAuth 2.0 授权服务器元数据协议。

[RFC8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP clients _MUST_ follow the OAuth 2.0 Authorization Server Metadata protocol defined in RFC8414.</p></details>

- MCP 服务器\_SHOULD\_遵循 OAuth 2.0 授权服务器元数据协议。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP server _SHOULD_ follow the OAuth 2.0 Authorization Server Metadata protocol.</p></details>

- MCP 不支持 OAuth 2.0 授权服务器元数据协议的服务器，\_MUST\_支持倒置URL.

<details class="mcp-en"><summary>英文对照</summary><p>- MCP servers that do not support the OAuth 2.0 Authorization Server Metadata protocol, _MUST_ support fallback URLs.</p></details>

现将发现流程说明如下：

<details class="mcp-en"><summary>英文对照</summary><p>The discovery flow is illustrated below:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client&#10;    participant S as Server&#10;&#10;    C-&gt;&gt;S: GET /.well-known/oauth-authorization-server&#10;    alt Discovery Success&#10;        S-&gt;&gt;C: 200 OK + Metadata Document&#10;        Note over C: Use endpoints from metadata&#10;    else Discovery Failed&#10;        S-&gt;&gt;C: 404 Not Found&#10;        Note over C: Fall back to default endpoints&#10;    end&#10;    Note over C: Continue with authorization flow</code></pre>

#### 服务器元数据发现请求头

MCP 客户端\_SHOULD\_包括标题 `MCP-Protocol-Version: <protocol-version>` 在服务器元数据发现过程中允许 MCP 服务器基于 MCP 协议版本进行响应。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients _SHOULD_ include the header &#96;MCP-Protocol-Version: &lt;protocol-version&gt;&#96; during Server Metadata Discovery to allow the MCP server to respond based on the MCP protocol version.</p></details>

例如： `MCP-Protocol-Version: 2024-11-05`

<details class="mcp-en"><summary>英文对照</summary><p>For example: &#96;MCP-Protocol-Version: 2024-11-05&#96;</p></details>

#### 授权基础 URL

授权基址 必须 通过丢弃任何现有的 `path` 组件，从 MCP 服务器URL中确定。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>The authorization base URL MUST be determined from the MCP server URL by discarding any existing &#96;path&#96; component. For example:</p></details>

如果 MCP 服务器 URL是 `https://api.example.com/v1/mcp` ，那么：

<details class="mcp-en"><summary>英文对照</summary><p>If the MCP server URL is &#96;https://api.example.com/v1/mcp&#96;, then:</p></details>

- 授权基址是 `https://api.example.com`

<details class="mcp-en"><summary>英文对照</summary><p>- The authorization base URL is &#96;https://api.example.com&#96;</p></details>

- 元数据终点 必须 位于 `https://api.example.com/.well-known/oauth-authorization-server`

<details class="mcp-en"><summary>英文对照</summary><p>- The metadata endpoint MUST be at &#96;https://api.example.com/.well-known/oauth-authorization-server&#96;</p></details>

这确保了授权端点一致地位于托管 MCP 服务器的域根层，而不论 MCP 服务器URL中的任何路径组件。

<details class="mcp-en"><summary>英文对照</summary><p>This ensures authorization endpoints are consistently located at the root level of the domain hosting the MCP server, regardless of any path components in the MCP server URL.</p></details>

#### 没有元数据发现的服务器的退缩

对于不执行 OAuth 2.0 的授权服务器元数据服务器，客户端 必须 相对于授权基础URL使用下列默认端点路径：1.

[authorization base URL](https://modelcontextprotocol.io/specification/2025-03-26/basic/authorization#authorization-base-url)

<details class="mcp-en"><summary>英文对照</summary><p>For servers that do not implement OAuth 2.0 Authorization Server Metadata, clients MUST use the following default endpoint paths relative to the authorization base URL:</p></details>

| 终点<br><small>Endpoint</small> | 默认路径<br><small>Default Path</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| 授权终点<br><small>Authorization Endpoint</small> | /authorize | 用于批准申请<br><small>Used for authorization requests</small> |
| 切换结束点<br><small>Token Endpoint</small> | /token | 用于换证( S)<br><small>Used for token exchange &amp; refresh</small> |
| 注册终点<br><small>Registration Endpoint</small> | /register | 用于动态客户端注册<br><small>Used for dynamic client registration</small> |

例如，MCP 服务器地址为 `https://api.example.com/v1/mcp` 时，默认端点如下。

<details class="mcp-en"><summary>英文对照</summary><p>For example, with an MCP server hosted at &#96;https://api.example.com/v1/mcp&#96;, the default endpoints would be:</p></details>

- `https://api.example.com/authorize`

- `https://api.example.com/token`

- `https://api.example.com/register`

客户端 必须 第一次尝试在回归默认路径之前通过元数据文档发现端点。 在使用默认路径时，所有其他协议要求保持不变。

<details class="mcp-en"><summary>英文对照</summary><p>Clients MUST first attempt to discover endpoints via the metadata document before falling back to default paths. When using default paths, all other protocol requirements remain unchanged.</p></details>

### 动态客户注册

MCP 客户端和服务器 应该 支持 OAuth 2.0 动态客户端注册协议，允许 MCP 客户端在没有用户互动的情况下获得 OAuth 客户端ID. 这为客户端提供了一种与新服务器自动注册的标准化方式，这对 MCP 至关重要，因为：

[参考链接](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients and servers SHOULD support the OAuth 2.0 Dynamic Client Registration Protocol to allow MCP clients to obtain OAuth client IDs without user interaction. This provides a standardized way for clients to automatically register with new servers, which is crucial for MCP because:</p></details>

- 客户无法事先了解所有可能的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Clients cannot know all possible servers in advance</p></details>

- 人工登记将给用户造成摩擦

<details class="mcp-en"><summary>英文对照</summary><p>- Manual registration would create friction for users</p></details>

-它能无缝地连接到新的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- It enables seamless connection to new servers</p></details>

- 服务器可以执行自己的登记政策

<details class="mcp-en"><summary>英文对照</summary><p>- Servers can implement their own registration policies</p></details>

任何 MCP 服务器，如果\_ do\_不支持动态客户端注册，需要提供获取客户端ID的替代方式(如果适用的话，客户端秘密). 对于其中的服务器， MCP 客户端必须：

<details class="mcp-en"><summary>英文对照</summary><p>Any MCP servers that _do not_ support Dynamic Client Registration need to provide alternative ways to obtain a client ID (and, if applicable, client secret). For one of these servers, MCP clients will have to either:</p></details>

1. 硬码客户端ID(如果适用的话，客户端秘密)，专门用于该 MCP 服务器，或

<details class="mcp-en"><summary>英文对照</summary><p>1. Hardcode a client ID (and, if applicable, client secret) specifically for that MCP server, or</p></details>

2. 在注册了 OAuth 客户端本身后(例如通过服务器主机的配置界面)，向用户呈现一个允许其输入这些细节的UI.

<details class="mcp-en"><summary>英文对照</summary><p>2. Present a UI to users that allows them to enter these details, after registering an OAuth client themselves (e.g., through a configuration interface hosted by the server).</p></details>

### 授权流程步骤

完整的授权流动收益如下：

<details class="mcp-en"><summary>英文对照</summary><p>The complete Authorization flow proceeds as follows:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as User-Agent (Browser)&#10;    participant C as Client&#10;    participant M as MCP Server&#10;&#10;    C-&gt;&gt;M: GET /.well-known/oauth-authorization-server&#10;    alt Server Supports Discovery&#10;        M-&gt;&gt;C: Authorization Server Metadata&#10;    else No Discovery&#10;        M-&gt;&gt;C: 404 (Use default endpoints)&#10;    end&#10;&#10;    alt Dynamic Client Registration&#10;        C-&gt;&gt;M: POST /register&#10;        M-&gt;&gt;C: Client Credentials&#10;    end&#10;&#10;    Note over C: Generate PKCE Parameters&#10;    C-&gt;&gt;B: Open browser with authorization URL + code_challenge&#10;    B-&gt;&gt;M: Authorization Request&#10;    Note over M: User /authorizes&#10;    M-&gt;&gt;B: Redirect to callback with authorization code&#10;    B-&gt;&gt;C: Authorization code callback&#10;    C-&gt;&gt;M: Token Request + code_verifier&#10;    M-&gt;&gt;C: Access Token (+ Refresh Token)&#10;    C-&gt;&gt;M: API Requests with Access Token</code></pre>

#### 决策流程概览

*mermaid*

<pre v-pre><code>flowchart TD&#10;    A[Start Auth Flow] --&gt; B{Check Metadata Discovery}&#10;    B --&gt;|Available| C[Use Metadata Endpoints]&#10;    B --&gt;|Not Available| D[Use Default Endpoints]&#10;&#10;    C --&gt; G{Check Registration Endpoint}&#10;    D --&gt; G&#10;&#10;    G --&gt;|Available| H[Perform Dynamic Registration]&#10;    G --&gt;|Not Available| I[Alternative Registration Required]&#10;&#10;    H --&gt; J[Start OAuth Flow]&#10;    I --&gt; J&#10;&#10;    J --&gt; K[Generate PKCE Parameters]&#10;    K --&gt; L[Request Authorization]&#10;    L --&gt; M[User Authorization]&#10;    M --&gt; N[Exchange Code for Tokens]&#10;    N --&gt; O[Use Access Token]</code></pre>

### 访问 Ken 用户

#### 托肯要求

访问令牌处理 必须 符合 OAuth 2.1 第5节对资源请求的要求。 具体如下：

[OAuth 2.1 Section 5](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-12#section-5)

<details class="mcp-en"><summary>英文对照</summary><p>Access token handling MUST conform to OAuth 2.1 Section 5 requirements for resource requests. Specifically:</p></details>

1. MCP 客户端 必须 使用授权请求头字段5.1.1:

[Section 5.1.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-12#section-5.1.1)

<details class="mcp-en"><summary>英文对照</summary><p>1. MCP client MUST use the Authorization request header field Section 5.1.1:</p></details>

<pre v-pre><code>Authorization: Bearer &lt;access-token&gt;</code></pre>

注意授权 必须 从客户端到服务器的每个HTTP请求中都包含，即使它们属于同一逻辑会话的一部分。

<details class="mcp-en"><summary>英文对照</summary><p>Note that authorization MUST be included in every HTTP request from client to server, even if they are part of the same logical session.</p></details>

2. 访问符 不得 包含在 URI 查询字符串中

<details class="mcp-en"><summary>英文对照</summary><p>2. Access tokens MUST NOT be included in the URI query string</p></details>

示例请求：

<details class="mcp-en"><summary>英文对照</summary><p>Example request:</p></details>

*http*

<pre v-pre><code>GET /v1/contexts HTTP/1.1&#10;Host: mcp.example.com&#10;Authorization: Bearer eyJhbGciOiJIUzI1NiIs...</code></pre>

#### 脚本处理

资源服务器 必须 验证第5.2节描述的存取符。 如果验证失败，服务器 必须 会根据第5.3节错误处理要求做出回应。 无效或过期的令牌 必须 收到HTTP 401响应。

[Section 5.2](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-12#section-5.2) · [Section 5.3](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-12#section-5.3)

<details class="mcp-en"><summary>英文对照</summary><p>Resource servers MUST validate access tokens as described in Section 5.2. If validation fails, servers MUST respond according to Section 5.3 error handling requirements. Invalid or expired tokens MUST receive a HTTP 401 response.</p></details>

### 安全注意事项

执行下列安全要求 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>The following security requirements MUST be implemented:</p></details>

1. 客户 必须 遵循 OAuth 2.0 最佳做法安全存储符

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients MUST securely store tokens following OAuth 2.0 best practices</p></details>

2. 服务器 应该 执行符号到期和旋转

<details class="mcp-en"><summary>英文对照</summary><p>2. Servers SHOULD enforce token expiration and rotation</p></details>

3. 所有授权终点 必须 都通过 HTTPS 服务

<details class="mcp-en"><summary>英文对照</summary><p>3. All authorization endpoints MUST be served over HTTPS</p></details>

4. 服务器 必须 验证重定向URI，以防止打开重定向漏洞

<details class="mcp-en"><summary>英文对照</summary><p>4. Servers MUST validate redirect URIs to prevent open redirect vulnerabilities</p></details>

5. 重新定向 URI 必须 要么是本地主机 URL 或 HTTPS URL

<details class="mcp-en"><summary>英文对照</summary><p>5. Redirect URIs MUST be either localhost URLs or HTTPS URLs</p></details>

### 错误处理

服务器 必须 返回相应的 HTTP 状态代码，用于授权错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST return appropriate HTTP status codes for authorization errors:</p></details>

| 身份代码<br><small>Status Code</small> | 说明<br><small>Description</small> | 使用方法<br><small>Usage</small> |
| --- | --- | --- |
| 401 | 未经授权<br><small>Unauthorized</small> | 需要授权或令牌无效<br><small>Authorization required or token invalid</small> |
| 403 | 禁止<br><small>Forbidden</small> | 无效范围或权限不足<br><small>Invalid scopes or insufficient permissions</small> |
| 400 | 错误请求<br><small>Bad Request</small> | 请求授权格式不正确<br><small>Malformed authorization request</small> |

### 执行要求

1. 必须 实施工作遵循 OAuth 2.1 安保最佳做法

<details class="mcp-en"><summary>英文对照</summary><p>1. Implementations MUST follow OAuth 2.1 security best practices</p></details>

2. PKCE是 必需 对所有客户

<details class="mcp-en"><summary>英文对照</summary><p>2. PKCE is REQUIRED for all clients</p></details>

3. 为加强安全而实行交替 应该

<details class="mcp-en"><summary>英文对照</summary><p>3. Token rotation SHOULD be implemented for enhanced security</p></details>

4. 应该 根据安全要求限制托肯人寿命

<details class="mcp-en"><summary>英文对照</summary><p>4. Token lifetimes SHOULD be limited based on security requirements</p></details>

### 第三方授权流量

#### 概览

MCP 服务器 可以 通过第三方授权服务器支持授权。 在这个流中， MCP 服务器既作为 OAuth 客户端(对第三方认证服务器)，又作为 OAuth 授权服务器(对 MCP 客户端).

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MAY support delegated authorization through third-party authorization servers. In this flow, the MCP server acts as both an OAuth client (to the third-party auth server) and an OAuth authorization server (to the MCP client).</p></details>

#### 流程描述

第三方授权流程包括以下步骤：

<details class="mcp-en"><summary>英文对照</summary><p>The third-party authorization flow comprises these steps:</p></details>

1. MCP 客户端启动标准 OAuth 与 MCP 服务器的流量

<details class="mcp-en"><summary>英文对照</summary><p>1. MCP client initiates standard OAuth flow with MCP server</p></details>

2. MCP 服务器将用户重定向到第三方授权服务器

<details class="mcp-en"><summary>英文对照</summary><p>2. MCP server redirects user to third-party authorization server</p></details>

3. 用户授权第三方服务器

<details class="mcp-en"><summary>英文对照</summary><p>3. User authorizes with third-party server</p></details>

4. 第三方服务器重定向到 MCP 具有授权码的服务器

<details class="mcp-en"><summary>英文对照</summary><p>4. Third-party server redirects back to MCP server with authorization code</p></details>

5. MCP 第三方访问令牌的服务器交换码

<details class="mcp-en"><summary>英文对照</summary><p>5. MCP server exchanges code for third-party access token</p></details>

6. MCP 服务器生成它自己绑定在第三方会话上的访问符

<details class="mcp-en"><summary>英文对照</summary><p>6. MCP server generates its own access token bound to the third-party session</p></details>

7. MCP 服务器完成原版 OAuth 与 MCP 客户端的流量

<details class="mcp-en"><summary>英文对照</summary><p>7. MCP server completes original OAuth flow with MCP client</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant B as User-Agent (Browser)&#10;    participant C as MCP Client&#10;    participant M as MCP Server&#10;    participant T as Third-Party Auth Server&#10;&#10;    C-&gt;&gt;M: Initial OAuth Request&#10;    M-&gt;&gt;B: Redirect to Third-Party /authorize&#10;    B-&gt;&gt;T: Authorization Request&#10;    Note over T: User authorizes&#10;    T-&gt;&gt;B: Redirect to MCP Server callback&#10;    B-&gt;&gt;M: Authorization code&#10;    M-&gt;&gt;T: Exchange code for token&#10;    T-&gt;&gt;M: Third-party access token&#10;    Note over M: Generate bound MCP token&#10;    M-&gt;&gt;B: Redirect to MCP Client callback&#10;    B-&gt;&gt;C: MCP authorization code&#10;    C-&gt;&gt;M: Exchange code for token&#10;    M-&gt;&gt;C: MCP access token</code></pre>

#### 届会约束性要求

MCP 执行第三方授权的服务器 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers implementing third-party authorization MUST:</p></details>

1. 维护第三方信使与发行的 MCP 信使之间的安全映射

<details class="mcp-en"><summary>英文对照</summary><p>1. Maintain secure mapping between third-party tokens and issued MCP tokens</p></details>

2. 将第三方的令牌身份验证为荣誉 MCP 令牌

<details class="mcp-en"><summary>英文对照</summary><p>2. Validate third-party token status before honoring MCP tokens</p></details>

3. 实施适当的代号生命周期管理

<details class="mcp-en"><summary>英文对照</summary><p>3. Implement appropriate token lifecycle management</p></details>

4. 处理第三方代币到期和续签

<details class="mcp-en"><summary>英文对照</summary><p>4. Handle third-party token expiration and renewal</p></details>

#### 安全注意事项

在执行第三方授权时，服务器 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>When implementing third-party authorization, servers MUST:</p></details>

1. 验证所有方向调整的 URI

<details class="mcp-en"><summary>英文对照</summary><p>1. Validate all redirect URIs</p></details>

2. 安全存储第三方证书

<details class="mcp-en"><summary>英文对照</summary><p>2. Securely store third-party credentials</p></details>

3. 执行适当的会话超时处理

<details class="mcp-en"><summary>英文对照</summary><p>3. Implement appropriate session timeout handling</p></details>

4. 考虑象征性连锁的安全影响

<details class="mcp-en"><summary>英文对照</summary><p>4. Consider security implications of token chaining</p></details>

5. 对第三方认证失败实施适当的错误处理

<details class="mcp-en"><summary>英文对照</summary><p>5. Implement proper error handling for third-party auth failures</p></details>

## 最佳实践

#### 本地客户作为公共客户 OAuth 2.1 客户端

我们强烈建议本地客户作为公共客户执行 OAuth 2.1 :

<details class="mcp-en"><summary>英文对照</summary><p>We strongly recommend that local clients implement OAuth 2.1 as a public client:</p></details>

1. 利用代码挑战(PKCE)请求授权防止拦截攻击

<details class="mcp-en"><summary>英文对照</summary><p>1. Utilizing code challenges (PKCE) for authorization requests to prevent interception attacks</p></details>

2. 实施适合当地系统的安全代号存储

<details class="mcp-en"><summary>英文对照</summary><p>2. Implementing secure token storage appropriate for the local system</p></details>

3. 遵循标志性更新维持会话的最佳做法

<details class="mcp-en"><summary>英文对照</summary><p>3. Following token refresh best practices to maintain sessions</p></details>

4. 妥善处理标记过期和续签

<details class="mcp-en"><summary>英文对照</summary><p>4. Properly handling token expiration and renewal</p></details>

#### 授权元数据发现

我们强烈建议所有客户都进行元数据发现。 这减少了用户手动提供端点或客户端倒向定义的默认的需要。

<details class="mcp-en"><summary>英文对照</summary><p>We strongly recommend that all clients implement metadata discovery. This reduces the need for users to provide endpoints manually or clients to fallback to the defined defaults.</p></details>

#### 动态客户注册

由于客户事先不知道一套 MCP 服务器，我们强烈建议实施动态客户注册。 这允许应用程序在 MCP 服务器中自动注册，并取消了用户手动获取客户端ID的需要。

<details class="mcp-en"><summary>英文对照</summary><p>Since clients do not know the set of MCP servers in advance, we strongly recommend the implementation of dynamic client registration. This allows applications to automatically register with the MCP server, and removes the need for users to obtain client ids manually.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
