---
title: "授权安全注意事项"
outline: 2
prev: false
next: false
editLink: false
---

# 授权安全注意事项

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/authorization/security-considerations.mdx)

> Authorization Security Considerations
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

本文概述了执行者 必须 在构建 MCP 客户端和服务器时考虑的安全要求。

<details class="mcp-en"><summary>英文对照</summary><p>This document outlines security requirements that implementers MUST consider when building MCP clients and servers.</p></details>

此外，执行者 必须 遵循 OAuth 2.1 第7节"安全考虑"中概述的 OAuth 2.1 安全最佳做法。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#name-security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>Additionally, implementors MUST follow OAuth 2.1 security best practices as outlined in OAuth 2.1 Section 7. "Security Considerations".</p></details>

## 托肯语听众绑定和验证

RFC 8707 资源指标在授权服务器支持能力时，通过将符符符绑定给预定对象，从而提供至关重要的安全效益。 为了能够目前和今后通过：

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)

<details class="mcp-en"><summary>英文对照</summary><p>RFC 8707 Resource Indicators provide critical security benefits by binding tokens to their intended audiences when the Authorization Server supports the capability. To enable current and future adoption:</p></details>

- MCP 客户 必须 将 `resource` 参数纳入授权和象征性请求，如资源参数执行部分所说明

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- MCP clients MUST include the &#96;resource&#96; parameter in authorization and token requests as specified in the Resource Parameter Implementation section</p></details>

- MCP 服务器 必须 验证向其出示的代币是专门发放给他们使用的

<details class="mcp-en"><summary>英文对照</summary><p>- MCP servers MUST validate that tokens presented to them were specifically issued for their use</p></details>

安全最佳做法文件概述了象征性的受众验证为何至关重要，以及为何明文禁止象征性的传递。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>The Security Best Practices document outlines why token audience validation is crucial and why token passthrough is explicitly forbidden.</p></details>

## 窃取

获取客户端存储的令牌，或缓存或登录在服务器上的令牌的攻击者，可以访问保护资源，请求对资源服务器似乎是合法的。

<details class="mcp-en"><summary>英文对照</summary><p>Attackers who obtain tokens stored by the client, or tokens cached or logged on the server can access protected resources with requests that appear legitimate to resource servers.</p></details>

客户端和服务器 必须 实施安全信使存储并遵循 OAuth 最佳做法，如 OAuth 2.1 ，第7.1节概述。

[OAuth 2.1, Section 7.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-7.1)

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers MUST implement secure token storage and follow OAuth best practices, as outlined in OAuth 2.1, Section 7.1.</p></details>

授权服务器 应该 发布短寿命访问符，以减少泄露符的影响。 对于公共客户端，授权服务器 必须 旋转刷新符符，如 OAuth 2.1 节4.3.1"Token Endpoint扩展"所述。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-4.3.1)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers SHOULD issue short-lived access tokens to reduce the impact of leaked tokens. For public clients, authorization servers MUST rotate refresh tokens as described in OAuth 2.1 Section 4.3.1 "Token Endpoint Extension".</p></details>

## 通信安全

必须 执行部分沿用 OAuth 2.1 "通信安全"第1.5节。

[参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13#section-1.5)

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST follow OAuth 2.1 Section 1.5 "Communication Security".</p></details>

具体如下：

<details class="mcp-en"><summary>英文对照</summary><p>Specifically:</p></details>

1. 所有授权服务器端点 必须 通过HTTPS服务。

<details class="mcp-en"><summary>英文对照</summary><p>1. All authorization server endpoints MUST be served over HTTPS.</p></details>

1. 所有重定向URI 必须 要么是 `localhost` 要么是使用 HTTPS.

<details class="mcp-en"><summary>英文对照</summary><p>1. All redirect URIs MUST be either &#96;localhost&#96; or use HTTPS.</p></details>

## 授权守则保护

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

## 混合攻击

一个控制一个授权服务器的攻击者一个客户端与一个 MCP 交互，可能会试图让客户端发送一个由不同，诚实的授权服务器发布的授权码或令牌(一个混合攻击，在RFC9207第1节中描述). 验证具体指明了所需的缓解措施。

[RFC9207 Section 1](https://datatracker.ietf.org/doc/html/rfc9207#section-1) · [授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>An attacker that controls one of the authorization servers an MCP client interacts with may attempt to have the client send it an authorization code or token issued by a different, honest authorization server (a mix-up attack, described in RFC9207 Section 1). Authorization Response Validation specifies the required mitigation.</p></details>

## 打开方向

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

## 客户端ID 元数据文档安全

在执行客户身份元数据文档时，授权服务器 必须 考虑 OAuth 客户身份元数据文档第6节中详述的安全影响。 主要考虑因素包括：

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) · [参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00#name-security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>When implementing Client ID Metadata Documents, authorization servers MUST consider the security implications detailed in OAuth Client ID Metadata Document, Section 6. Key considerations include:</p></details>

### 服务器滥用保护

授权服务器获取元数据文件 应该 考虑服务器-Side请求伪造(SSRF)风险，如 OAuth 客户端ID元数据文档：服务器侧请求伪造(SSRF)攻击。

[参考链接](https://developer.mozilla.org/docs/Web/Security/Attacks/SSRF) · [参考链接](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-client-id-metadata-document-00#name-server-side-request-forgery)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers fetching metadata documents SHOULD consider Server-Side Request Forgery (SSRF) risks, as described in OAuth Client ID Metadata Document: Server Side Request Forgery (SSRF) Attacks.</p></details>

### 本地主机重定向 URI 风险

客户ID元数据文档无法防止 `localhost` URL 冒充自己。

<details class="mcp-en"><summary>英文对照</summary><p>Client ID Metadata Documents cannot prevent &#96;localhost&#96; URL impersonation by themselves.</p></details>

授权服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers:</p></details>

- 应该 显示 `localhost` 的额外警告 -只重定向 URI

<details class="mcp-en"><summary>英文对照</summary><p>- SHOULD display additional warnings for &#96;localhost&#96;-only redirect URIs</p></details>

- 可以 需要为加强安全而建立更多的证明机制

<details class="mcp-en"><summary>英文对照</summary><p>- MAY require additional attestation mechanisms for enhanced security</p></details>

- 必须 在授权期间明确显示方向调整的 URI主机名

<details class="mcp-en"><summary>英文对照</summary><p>- MUST clearly display the redirect URI hostname during authorization</p></details>

### 信托政策

授权服务器 可以 实施基于域的托管政策，接受客户身份元数据文档，如客户身份元数据文档规范第6.4节和第6.8节所述。

[Section 6.4](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6.4) · [Section 6.8](https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-00.html#section-6.8)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization servers MAY implement domain-based trust policies for accepting Client ID Metadata Documents, as described in Section 6.4 and Section 6.8 of the Client ID Metadata Document specification.</p></details>

## 被混淆的副问题

攻击者可以利用 MCP 服务器作为第三方API的中介，导致混淆的副弱点。 通过使用被盗授权码，他们可以不经用户同意而获得访问令牌。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>Attackers can exploit MCP servers acting as intermediaries to third-party APIs, leading to confused deputy vulnerabilities. By using stolen authorization codes, they can obtain access tokens without user consent.</p></details>

MCP 使用静态客户端ID的代理服务器 必须 在转发到第三方授权服务器之前，每个动态注册客户端都获得用户同意(可能需要额外的同意).

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration)

<details class="mcp-en"><summary>英文对照</summary><p>MCP proxy servers using static client IDs MUST obtain user consent for each dynamically registered client before forwarding to third-party authorization servers (which may require additional consent).</p></details>

## 访问禁制令

攻击者可以获得未经授权的访问权或以其他方式损害一个 MCP 服务器，如果服务器接受为其他资源发布的令牌。

<details class="mcp-en"><summary>英文对照</summary><p>An attacker can gain unauthorized access or otherwise compromise an MCP server if the server accepts tokens issued for other resources.</p></details>

MCP 服务器 必须 处理请求前验证访问令牌，确保访问令牌是专门为 MCP 服务器发布的，并采取一切必要措施确保不向未经授权的当事人返还数据。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST validate access tokens before processing the request, ensuring the access token is issued specifically for the MCP server, and take all necessary steps to ensure no data is returned to unauthorized parties.</p></details>

A MCP 服务器 必须 遵循 OAuth 2.1 -第5.2节中的准则，验证入境的符号。

[OAuth 2.1 - Section 5.2](https://www.ietf.org/archive/id/draft-ietf-oauth-v2-1-13.html#section-5.2)

<details class="mcp-en"><summary>英文对照</summary><p>A MCP server MUST follow the guidelines in OAuth 2.1 - Section 5.2 to validate inbound tokens.</p></details>

MCP 服务器 必须 只接受专为自身设计的符号， 必须 拒绝不包含在观众诉求中的符号，或以其他方式证实它们是符号的预定收件人。 详情请见安全最佳做法Token通道部分。

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST only accept tokens specifically intended for themselves and MUST reject tokens that do not include them in the audience claim or otherwise verify that they are the intended recipient of the token. See the Security Best Practices Token Passthrough section for details.</p></details>

如果 MCP 服务器向上游API提出请求，它可能作为他们的 OAuth 客户端。 上游API所使用的访问令牌是单独的令牌，由上游授权服务器发行。 MCP 服务器 不得 通过从 MCP 客户端收到的信使。

<details class="mcp-en"><summary>英文对照</summary><p>If the MCP server makes requests to upstream APIs, it may act as an OAuth client to them. The access token used at the upstream API is a separate token, issued by the upstream authorization server. The MCP server MUST NOT pass through the token it received from the MCP client.</p></details>

MCP 客户 必须 执行和使用 RFC 8707 中定义的 `resource` 参数—— OAuth 2.0 的资源指标，以明确指定要请求该符号的目标资源。 这一要求符合 RFC 9728 第7.4节中的建议。 这确保了接入符与预定资源挂钩，不能在不同服务中被滥用。

[参考链接](https://www.rfc-editor.org/rfc/rfc8707.html) · [RFC 9728 Section 7.4](https://datatracker.ietf.org/doc/html/rfc9728#section-7.4)

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients MUST implement and use the &#96;resource&#96; parameter as defined in RFC 8707 - Resource Indicators for OAuth 2.0 to explicitly specify the target resource for which the token is being requested. This requirement aligns with the recommendation in RFC 9728 Section 7.4. This ensures that access tokens are bound to their intended resources and cannot be misused across different services.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
