---
title: "企业托管授权"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 企业托管授权

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/auth/enterprise-managed-authorization.mdx)

> Enterprise-Managed Authorization
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 通过身份提供者在企业环境中集中控制访问

<details class="mcp-en"><summary>英文对照</summary><p>Centralized access control for MCP in enterprise environments via identity providers</p></details>

企业-管理授权扩展( `io.modelcontextprotocol/enterprise-managed-authorization` )使各组织能够通过现有的身份提供者(IDP)集中控制 MCP 服务器访问。 与每个员工单独授权每个 MCP 服务器不同，该组织的IT或安全团队在一个地方管理访问政策。

<details class="mcp-en"><summary>英文对照</summary><p>The Enterprise-Managed Authorization extension (&#96;io.modelcontextprotocol/enterprise-managed-authorization&#96;) enables organizations to control MCP server access centrally through their existing identity provider (IdP). Instead of each employee authorizing each MCP server individually, the organization's IT or security team manages access policies in one place.</p></details>

#### 规范

[Specification](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/stable/enterprise-managed-authorization/2026-07-28/enterprise-managed-authorization.mdx)

企业管理授权扩展的全部技术规范。

<details class="mcp-en"><summary>英文对照</summary><p>Full technical specification for the Enterprise-Managed Authorization extension.</p></details>

## 是什么来着?

在标准 MCP 部署中，每个用户独立授权一个 MCP 客户端访问每个 MCP 服务器。 对于消费者应用来说，这种用户驱动的模式是理想的——它让个人控制他们的数据访问内容。

<details class="mcp-en"><summary>英文对照</summary><p>In a standard MCP deployment, each user independently authorizes an MCP client to access each MCP server. For consumer applications, this user-driven model is ideal — it gives individuals control over what accesses their data.</p></details>

在企业环境中，这种模式会产生摩擦和安全漏洞：

<details class="mcp-en"><summary>英文对照</summary><p>In enterprise environments, this model creates friction and security gaps:</p></details>

- 雇员不需要了解每个 MCP 服务器的授权细节他们的组织使用

<details class="mcp-en"><summary>英文对照</summary><p>- Employees shouldn't need to understand the authorization details of every MCP server their organization uses</p></details>

-如果每个用户独立授权，安保小组无法执行一致的准入政策

<details class="mcp-en"><summary>英文对照</summary><p>- Security teams can't enforce consistent access policies if each user authorizes independently</p></details>

- 招聘新雇员需要他们手动授权数十项服务

<details class="mcp-en"><summary>英文对照</summary><p>- Onboarding new employees requires them to manually authorize dozens of services</p></details>

- 下船需要取消所有服务

<details class="mcp-en"><summary>英文对照</summary><p>- Offboarding requires revoking access across every service individually</p></details>

企业管理授权通过引入该组织的IdP作为权威决策者来解决了这个问题。 IDP控制哪些 MCP 服务器员工可以访问，以及在什么条件下访问。 员工以公司身份认证——他们使用同样的证书来使用电子邮件，Slack，以及其他工作工具——以及IDP根据组织政策给予或拒绝 MCP 服务器访问。

<details class="mcp-en"><summary>英文对照</summary><p>Enterprise-Managed Authorization solves this by introducing the organization's IdP as the authoritative decision-maker. The IdP controls which MCP servers employees can access, and under what conditions. Employees authenticate with their corporate identity — the same credentials they use for email, Slack, and other work tools — and the IdP grants or denies MCP server access based on organizational policy.</p></details>

## 什么时候用

在下列情况下使用企业管理授权：

<details class="mcp-en"><summary>英文对照</summary><p>Use Enterprise-Managed Authorization when:</p></details>

-在信息技术管理所有业务应用程序准入的公司环境中部署 MCP

<details class="mcp-en"><summary>英文对照</summary><p>- Deploying MCP in a corporate environment where IT manages access to all business applications</p></details>

- 执行组织准入政策——你需要确保只获得授权的雇员访问特定 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Enforcing organizational access policies — you need to ensure only authorized employees access specific MCP servers</p></details>

- 集中访问控制——您想要从单一管理员控制台上添加或取消访问 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Centralizing access control — you want to add or revoke access to MCP servers from a single admin console</p></details>

- 满足合规要求——您的组织需要所有 MCP 服务器访问的可审计授权线索

<details class="mcp-en"><summary>英文对照</summary><p>- Meeting compliance requirements — your organization needs an auditable authorization trail for all MCP server access</p></details>

- 简化雇员经验——雇员应使用 MCP 工具，并持有其现有的公司SSO证书，不提供每服务一次的授权

<details class="mcp-en"><summary>英文对照</summary><p>- Simplifying employee experience — employees should access MCP tools with their existing corporate SSO credentials, without per-service authorization flows</p></details>

## 工作原理

扩展确定了授权流，即企业IDP在 MCP 客户端和 MCP 服务器之间充当中介。 MCP 客户端请求企业IDP提供一种特殊类型的代币，称为身份Assertion JWT授权赠款，或ID-JAG. MCP 客户端然后将ID-JAG交换为从 MCP 服务器的授权服务器获取访问令牌：

<details class="mcp-en"><summary>英文对照</summary><p>The extension establishes a delegated authorization flow where the enterprise IdP acts as an intermediary between the MCP client and the MCP server. The MCP Client requests a special type of token from the enterprise IdP called an Identity Assertion JWT Authorization Grant, or ID-JAG. The MCP Client then exchanges the ID-JAG for an access token from the MCP server's Authorization Server:</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant UA as Browser&#10;    participant C as MCP Client&#10;    participant IdP as Enterprise IdP&#10;    participant MAS as MCP Authorization Server&#10;    participant MRS as MCP Resource Server&#10;&#10;    C--&gt;&gt;UA: Redirect to IdP&#10;    UA-&gt;&gt;IdP: Redirect to IdP&#10;    Note over IdP: User Logs In&#10;    IdP--&gt;&gt;UA: IdP Authorization Code&#10;    UA-&gt;&gt;C: IdP Authorization Code&#10;    C-&gt;&gt;IdP: Token Request with IdP Authorization Code&#10;    IdP--&gt;&gt;C: ID Token&#10;&#10;    note over C: User is logged&lt;br/&gt;in to MCP Client.&lt;br/&gt;Client stores ID Token.&#10;&#10;    C-&gt;&gt;IdP: Exchange ID Token for ID-JAG&#10;    note over IdP: Evaluate Policy&#10;    IdP--&gt;&gt;C: Responds with ID-JAG&#10;    C-&gt;&gt;MAS: Token Request with ID-JAG&#10;    note over MAS: Validate ID-JAG&#10;    MAS--&gt;&gt;C: MCP Access Token&#10;&#10;    loop&#10;    C-&gt;&gt;MRS: Call MCP API with Access Token&#10;    MRS--&gt;&gt;C: MCP Response with Data&#10;    end</code></pre>

流动的关键方面：

<details class="mcp-en"><summary>英文对照</summary><p>Key aspects of the flow:</p></details>

1. 集中化政策：企业IDP维持一个经批准的 MCP 服务器的注册，以及每个服务器的接入政策。 管理员将这些配置在其现有的身份管理工具中。

<details class="mcp-en"><summary>英文对照</summary><p>1. Centralized policy: The enterprise IdP maintains a registry of approved MCP servers and the access policies for each. Administrators configure these in their existing identity management tools.</p></details>

2. 单签：员工凭公司资质认证一次。 IdP发布令牌，允许访问已核准的 MCP 服务器，无需额外的每服务器授权提示。

<details class="mcp-en"><summary>英文对照</summary><p>2. Single sign-on: Employees authenticate with their corporate credentials once. The IdP issues tokens that grant access to approved MCP servers without additional per-server authorization prompts.</p></details>

3. 政策执行：IdP在发行符前评价访问政策(团体成员，角色分配，有条件访问规则). 缺乏授权的员工会收到适当的错误—— MCP 客户端从未收到过未经授权的服务器的令牌。

<details class="mcp-en"><summary>英文对照</summary><p>3. Policy enforcement: The IdP evaluates access policies (group membership, role assignments, conditional access rules) before issuing tokens. Employees who lack authorization receive an appropriate error — the MCP client never receives a token for unauthorized servers.</p></details>

4. 集中撤销：当管理员撤销员工的准入时，IDP停止向任何客户发放该员工的ID-JAGs MCP . 已经发布的访问令牌一直有效，直到过期或被吊销。

<details class="mcp-en"><summary>英文对照</summary><p>4. Centralized revocation: When an administrator revokes an employee's access, the IdP stops issuing ID-JAGs for that employee to any MCP client. Access tokens already issued keep working until they expire or are revoked.</p></details>

## 执行指南

### MCP 客户

为了支持企业管理授权，客户必须：

<details class="mcp-en"><summary>英文对照</summary><p>To support Enterprise-Managed Authorization, your client must:</p></details>

1. 宣布按要求提供支助：

<details class="mcp-en"><summary>英文对照</summary><p>1. Declare support in its per-request capabilities:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "...",&#10;  "params": {&#10;    // Other fields...&#10;    "_meta": {&#10;      // Other fields...&#10;      "io.modelcontextprotocol/clientCapabilities": {&#10;        "extensions": {&#10;          "io.modelcontextprotocol/enterprise-managed-authorization": {},&#10;        },&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

2. 支持SSO——用户应当使用企业IDP认证给 MCP 客户端。 保存登录时发布的身份验证( OpenID ID Token 或 SAML 断言)，供以后使用。

<details class="mcp-en"><summary>英文对照</summary><p>2. Support SSO — users should authenticate to the MCP Client using the enterprise IdP. Save the Identity Assertion (either an OpenID ID Token or SAML assertion) issued during login for later use.</p></details>

3. 处理ID-JAGs ——使用先前获得的身份识别软件请求企业IDP的标志端点提供ID-JAG. 这是托肯交换( RFC 8693 )请求，有以下参数：

[RFC 8693](https://datatracker.ietf.org/doc/html/rfc8693)

<details class="mcp-en"><summary>英文对照</summary><p>3. Handle ID-JAGs — request an ID-JAG from the enterprise IdP's token endpoint using the previously obtained Identity Assertion. This is a Token Exchange (RFC 8693) request with these parameters:</p></details>

- `requested_token_type`: `urn:ietf:params:oauth:token-type:id-jag`

- `subject_token` 和 `subject_token_type` :身份认同的特征认同及其类型。 SAML客户端可以将断言交换为刷新托肯并发送。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;subject_token&#96; and &#96;subject_token_type&#96;: the Identity Assertion and its type. SAML clients can instead exchange the assertion for a Refresh Token and send that.</p></details>

- `audience` : MCP 授权服务器的发行者标识符

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;audience&#96;: the issuer identifier of the MCP Authorization Server</p></details>

- `resource` : MCP 服务器的资源标识符。 此参数是可选的。 如果包含，为ID-JAG发布的访问符是受该 MCP 服务器限制的受众。 如果省略，行为取决于授权服务器。 例如，授权服务器可以使用默认资源，或者以 `invalid_target` 错误拒绝请求。

[invalid\_target](https://datatracker.ietf.org/doc/html/rfc8707#section-2)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;resource&#96;: the resource identifier of the MCP Server. This parameter is optional. If it is included, the access token issued for the ID-JAG is audience-restricted to that MCP Server. If it is omitted, the behavior depends on the authorization server. For example, the authorization server can use a default resource or reject the request with an &#96;invalid_target&#96; error.</p></details>

将这个ID-JAG交换为来自 MCP 授权服务器的标志端点的访问令，使用 `urn:ietf:params:oauth:grant-type:jwt-bearer` 的授意。 不要将用户重定向到 MCP 授权服务器的授权端点。

<details class="mcp-en"><summary>英文对照</summary><p>Exchange this ID-JAG for an access token from the MCP Authorization Server's token endpoint, using the &#96;urn:ietf:params:oauth:grant-type:jwt-bearer&#96; grant. Do not redirect the user to the MCP Authorization Server's authorization endpoint.</p></details>

4. 支持组织配置——允许管理员配置企业IDP的端点，一般通过组织层面的设置而不是每个用户的设置。

<details class="mcp-en"><summary>英文对照</summary><p>4. Support organization configuration — allow administrators to configure the enterprise IdP's endpoints, typically via organization-level settings rather than per-user settings.</p></details>

5. 尊重符域——企业IDP发布的符域可能具有与标准 MCP 授权不同的范围限制。 处理范围错误优雅。

<details class="mcp-en"><summary>英文对照</summary><p>5. Respect token scopes — tokens issued by enterprise IdPs may have scope restrictions that differ from standard MCP authorization. Handle scope errors gracefully.</p></details>

### MCP 服务器

支持企业管理授权：

<details class="mcp-en"><summary>英文对照</summary><p>To support enterprise-managed authorization:</p></details>

1. 使用接受ID-JAG的授权服务器。 见执行支助。

[Implementation support](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization#implementation-support)

<details class="mcp-en"><summary>英文对照</summary><p>1. Use an authorization server that accepts ID-JAGs. See Implementation support.</p></details>

2. 与 IdP 管理员API 整合(可选) —— 发布您的服务器的资源描述符，企业管理员可以在他们的 IdP 管理员控制台中配置访问策略。

<details class="mcp-en"><summary>英文对照</summary><p>2. Integrate with IdP admin APIs (optional) — publish your server's resource descriptor so enterprise administrators can configure access policies in their IdP admin console.</p></details>

### MCP 授权服务器

1. 广告支持：在您的元数据中，在 `authorization_grant_profiles_supported` 和 `urn:ietf:params:oauth:grant-type:jwt-bearer` 中添加 `urn:ietf:params:oauth:grant-profile:id-jag` 和 `grant_types_supported` .

<details class="mcp-en"><summary>英文对照</summary><p>1. Advertise support: add &#96;urn:ietf:params:oauth:grant-profile:id-jag&#96; to &#96;authorization_grant_profiles_supported&#96; and &#96;urn:ietf:params:oauth:grant-type:jwt-bearer&#96; to &#96;grant_types_supported&#96; in your metadata.</p></details>

2. 验证企业IDP发布的ID-JAG. 这一般是指对照IDP的JWKS端点验证JWT签名，并检查该信物的受众，发行者，以及到期。

<details class="mcp-en"><summary>英文对照</summary><p>2. Validate ID-JAGs issued by the enterprise IdP. This typically means validating JWT signatures against the IdP's JWKS endpoint and checking the token's audience, issuer, and expiration.</p></details>

3. 地图 IdP 声称权限 ——ID-JAG 令牌携带的主张(范围和资源信息)是您的服务器用来确定谁是雇员以及雇员可以访问什么。 根据这些要求定义您的授权逻辑。

<details class="mcp-en"><summary>英文对照</summary><p>3. Map IdP claims to permissions — ID-JAG tokens carry claims (scope and resource information) that your server uses to determine who the employee is and what the employee can access. Define your authorization logic based on these claims.</p></details>

4. 处理账户链接 - ID- JAG 令牌将总是包含一个主题债权，并可能额外包含一个电子邮件债权，可以用来将企业身份与您系统中的某个现有账户连接。 使用主体索赔作为用户的主要稳定标识符，并回到电子邮件索赔，以与企业管理的授权配置之前创建的原有账户相匹配。

<details class="mcp-en"><summary>英文对照</summary><p>4. Handle Account Linking - ID-JAG tokens will always contain a subject claim and may additionally contain an email claim that can be used to link the enterprise identity to an existing account in your system. Use the subject claim as the primary stable identifier for the user, and fall back to the email claim for matching against pre-existing accounts that were created before enterprise-managed authorization was configured.</p></details>

## 客户支持

**说明**

对该扩展的支持因客户端而异。 扩展是选择进入，默认情况下永远不会活动。

<details class="mcp-en"><summary>英文对照</summary><p>Support for this extension varies by client. Extensions are opt-in and never active by default.</p></details>

请检查access-date=中的日期值 (帮助) 客户端矩阵查询当前客户端执行状况 MCP 客户端列表。 企业管理授权一般需要除 MCP 客户端应用程序外，组织IT团队的客户级支持。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>Check the client matrix for current implementation status across MCP clients. Enterprise-Managed Authorization typically requires client-level support from the organization's IT team in addition to the MCP client application.</p></details>

## 执行支助

**说明**

这一清单并不全面。 它只记录有文件证明的支持，所以缺失的产品或空单元格并不意味着一个角色是不支持的。

<details class="mcp-en"><summary>英文对照</summary><p>This list is not comprehensive. It records documented support only, so a missing product or an empty cell does not mean that a role is unsupported.</p></details>

有两个产品除了 MCP 客户端之外还参与流量：发行ID-JAG的企业IDP，以及接受它并返回访问令牌的 MCP 服务器的授权服务器。 一个产品可以同时充任两个角色。 该表列出至少具有一个角色的公共文件的产品，并使用供应商自己的发布标签：可用(在发布前没有发布标签的生产发布中)，早期访问(根据计划，环境，或请求)，以及实验(供应商的发布前标签).

<details class="mcp-en"><summary>英文对照</summary><p>Two products take part in the flow besides the MCP client: the enterprise IdP that issues the ID-JAG, and the MCP server's authorization server that accepts it and returns an access token. One product can fill both roles. The table lists products with public documentation for at least one role and uses the vendor's own release label: Available (in a production release with no pre-release label), Early access (gated by plan, environment, or request), and Experimental (the vendor's pre-release label).</p></details>

IETF OAuth 工作组在草稿-itf-oauth-identity-assertion-authz-grant中定义了ID-JAG. 执行情况跟踪不同的订正草案，检查每个供应商的证件，以便进行它的目标订正。

[参考链接](https://datatracker.ietf.org/doc/draft-ietf-oauth-identity-assertion-authz-grant/)

<details class="mcp-en"><summary>英文对照</summary><p>The IETF OAuth working group defines ID-JAG in draft-ietf-oauth-identity-assertion-authz-grant. Implementations track different draft revisions, so check each vendor's documentation for the revision it targets.</p></details>

| 产品<br><small>Product</small> | 问题 ID-JAG<br><small>Issues ID-JAGs</small> | 接受 ID-JAG 数据<br><small>Accepts ID-JAGs</small> | 页：1<br><small>Notes</small> |
| --- | --- | --- | --- |
| 雅典语Name<br><small>Athenz</small><br>[Athenz](https://github.com/AthenZ/athenz/blob/master/docs/zts_token_exchange_requirements.md) | 可用<br><small>Available</small> | 可用<br><small>Available</small> | 开源。 ZTS通过象征性交换发行ID-JAG，并通过JWT无记名赠款接受。<br><small>Open source. ZTS issues ID-JAGs through token exchange and accepts them through the JWT bearer grant.</small> |
| 自动 0<br><small>Auth0</small><br>[Auth0](https://auth0.com/docs/ai-agents-mcp/cross-app-access) |  | 早期获取<br><small>Early access</small> | Cross App Access for Required Apps，早期在企业号，B2B Pro，和B2B 基本计划上访问。 Auth0从外部的OIDC或SAML企业连接中验证ID-JAG.<br><small>Cross App Access for Resource Apps, early access on Enterprise, B2B Pro, and B2B Essential plans. Auth0 validates ID-JAGs from an external OIDC or SAML enterprise connection.</small> |
| 自动计数器<br><small>AuthPlane</small><br>[AuthPlane](https://github.com/authplane/authserver/blob/main/docs/guides/federation/enterprise-managed-auth-xaa.md) |  | 可用<br><small>Available</small> | 自托管的授权服务器 MCP . 通过JWT无记名赠款接受ID-JAG，自v.2.0起默认允许。<br><small>Self-hosted authorization server for MCP. Accepts ID-JAGs through the JWT bearer grant, enabled by default since v0.2.0.</small> |
| 望远镜<br><small>Descope</small><br>[Descope](https://docs.descope.com/agentic-identity-hub/enterprise-managed-authorization/validate-id-jags) | 可用<br><small>Available</small> | 可用<br><small>Available</small> | 代理身份中心通过交换信物为代理签发ID-JAG. 作为 MCP 服务器的授权服务器，Descope对每百位用户信任的发行方进行ID-JAG验证，并返回Descope访问令牌。<br><small>Agentic Identity Hub issues ID-JAGs for agents through token exchange. As the MCP server&#x27;s authorization server, Descope validates ID-JAGs against per-tenant trusted issuers and returns Descope access tokens.</small><br>[issues ID-JAGs](https://docs.descope.com/agentic-identity-hub/enterprise-managed-authorization/issue-id-jags) |
| 扬森项目<br><small>Janssen Project</small><br>[Janssen Project](https://docs.jans.io/stable/janssen-server/auth-server/endpoints/identity-assertion-authz-grant/) | 可用<br><small>Available</small> | 可用<br><small>Available</small> | 自2.2.0起，默认关闭后 `identity_assertion_authz_grant` 特征旗，针对04号修订稿。<br><small>Since 2.2.0, off by default behind the identity_assertion_authz_grant feature flag, targeting draft revision 04.</small> |
| 键盘<br><small>Keycloak</small><br>[Keycloak](https://www.keycloak.org/securing-apps/identity-assertion-jwt-authorization-grant) |  | 实验<br><small>Experimental</small> | 自26.7.0起接受角色后 `identity-assertion-jwt` 特色旗。 指南针对的是01修订版草案。<br><small>Accepting role since 26.7.0 behind the identity-assertion-jwt feature flag. The guide targets draft revision 01.</small> |
| Okta<br>[Okta](https://developer.okta.com/docs/concepts/xaa/) | 可用<br><small>Available</small> | 可用<br><small>Available</small> | Cross App Access (XAA). 互联网档案馆的存檔，存档日期2013-09-02. 身份引擎或自动识别系统包括发售量，每个用户每个资源应用程序每月最多250个ID-JAG。 高音量需要奥克塔来做人工智能特工 自定义授权服务器接受通过与Okta一起为AI代理公司发放的JWT无记名赠款而发行的ID-JAG.<br><small>Cross App Access (XAA). Issuing is included in Okta SSO for Identity Engine orgs, capped at 250 ID-JAGs per user per resource app per month. Higher volume requires Okta for AI Agents. Custom authorization servers accept Okta-issued ID-JAGs through the JWT bearer grant with Okta for AI Agents.</small><br>[Issuing](https://developer.okta.com/docs/guides/xaa-agent-to-app/main/) · [Custom authorization servers](https://developer.okta.com/docs/guides/ai-agent-token-exchange/authserver/main/) |
| 平身份( 平身份 )<br><small>Ping Identity</small><br>[Ping Identity](https://docs.pingidentity.com/pingfederate/13.1/release_notes/pf_release_notes_131.html#identity-assertion-jwt-authorization-grant-id-jag) | 可用<br><small>Available</small> | 可用<br><small>Available</small> | 平菲达罗13.1及后。 通过一个SP连接上的符号交换来发布ID-JAG，并在一个 OAuth 断言上接受它们给予IDP连接。<br><small>PingFederate 13.1 and later. Issues ID-JAGs through token exchange on an SP connection and accepts them on an OAuth assertion grant IdP connection.</small><br>[accepts them](https://docs.pingidentity.com/pingfederate/13.1/administrators_reference_guide/pf_configuring_oauth_assertion_grant_idp_connection.html) |
| 缩放<br><small>Scalekit</small><br>[Scalekit](https://docs.scalekit.com/mcp/auth-methods/xaa/) |  | 早期获取<br><small>Early access</small> | 企业计划。 Scalekit 可以根据请求使每个工作空间的XAA实现。<br><small>Enterprise plan. Scalekit enables XAA per workspace on request.</small> |
| 斯图奇<br><small>Stytch</small><br>[Stytch](https://stytch.com/docs/connected-apps/guides/cross-app-access) |  | 可用<br><small>Available</small> | B2B项目的连接Apps通过JWT无记名赠款交换来自外部员工的ID-JAG，以换取Stytch访问符。<br><small>Connected Apps in B2B projects exchange an ID-JAG from an external workforce IdP for a Stytch access token through the JWT bearer grant.</small> |
| 雷电<br><small>ThunderID</small><br>[ThunderID](https://thunderid.dev/docs/use-cases/ai-agents/mcp-authorization/enterprise-managed-authorization/) | 可用<br><small>Available</small> | 可用<br><small>Available</small> | LF分散信托的开放源IAM项目，1.0及以后。 船舶是一份专门的企业管理授权指南，涵盖这两种作用。<br><small>Open-source IAM project of LF Decentralized Trust, 1.0 and later. Ships a dedicated Enterprise-Managed Authorization guide covering both roles.</small> |
| 工作操作系统 AuthKit<br><small>WorkOS AuthKit</small><br>[WorkOS AuthKit](https://workos.com/docs/authkit/mcp#cross-app-access) |  | 早期获取<br><small>Early access</small> | WorkOS可以根据请求允许每个环境的Cross App Access，之后不需要服务器代码的修改。 不支持独立 MCP Auth.<br><small>WorkOS enables Cross App Access per environment on request, with no server code changes needed after that. Not supported with Standalone MCP Auth.</small> |

接受ID-JAG的服务器框架包括 Cloudflare 的 `workers-oauth-provider` (自0.7.0起的实验性 `enterpriseManagedAuthorization` 选项)和 FastMCP 4.0及以后(β). oauth.net上的Cross-App Access目录是一个社区列表，它也包含请求应用程序。 MCP 客户端支持，参见客户端矩阵。

[workers-oauth-provider](https://github.com/cloudflare/workers-oauth-provider) · [FastMCP](https://gofastmcp.com/servers/auth/oauth-proxy#identity-assertion-sep-990) · [参考链接](https://oauth.net/cross-app-access/) · [扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>Server frameworks that accept ID-JAGs include Cloudflare's &#96;workers-oauth-provider&#96; (experimental &#96;enterpriseManagedAuthorization&#96; option since 0.7.0) and FastMCP 4.0 and later (beta). The Cross-App Access directory on oauth.net is a community list that also covers requesting applications. For MCP client support, see the client matrix.</p></details>

## 相关资源

#### ext-auth 仓库

[ext-auth repository](https://github.com/modelcontextprotocol/ext-auth)

源代码和参考执行

<details class="mcp-en"><summary>英文对照</summary><p>Source code and reference implementations</p></details>

#### 完整规范

[Full specification](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/stable/enterprise-managed-authorization/2026-07-28/enterprise-managed-authorization.mdx)

具有规范要求的技术规范

<details class="mcp-en"><summary>英文对照</summary><p>Technical specification with normative requirements</p></details>

#### SEP-990

[SEP-990 · 企业身份提供方的 OAuth 策略控制](/mcp/zh/sep-990)

原始提案：启用企业 IDP 政策控制

<details class="mcp-en"><summary>英文对照</summary><p>Original proposal: Enable Enterprise IdP Policy Controls</p></details>

#### MCP 授权

[MCP Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization)

核心 MCP 授权规范

<details class="mcp-en"><summary>英文对照</summary><p>Core MCP authorization specification</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
