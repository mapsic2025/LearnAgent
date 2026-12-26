---
title: "授权兴趣组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 授权兴趣组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/interest-groups/auth.mdx)

> Authorization Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 授权利益集团章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Authorization Interest Group.</p></details>

## 分组类型

利益集团

<details class="mcp-en"><summary>英文对照</summary><p>Interest Group</p></details>

## 任务说明

授权权益集团是 MCP 授权工作单项特许地点。 将 MCP 执行者、身份提供商、安全从业人员带到一起，解决表面现实世界的授权问题，决定是否值得解决，以及是否属于 MCP ，并给作者一个可靠的位置，来呈现 SEPs , ext-auth草稿，原型， 以及跨专题反馈的部署结果。 章程界定了范围;讨论和粗略的共识在一个渠道和一次反复呼吁中出现，工作产品是草稿和演示，而不是新的常设小组。

[SEP 编写指南](/mcp/zh/community/sep-guidelines) · [ext-auth](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>The Authorization Interest Group is the single chartered venue for MCP authorization work. It brings MCP implementers, identity-provider vendors, and security practitioners together to surface real-world authorization problems, decide whether they are worth solving and whether they belong in MCP, and give authors a reliable place to present SEPs, ext-auth drafts, prototypes, and deployment results for cross-topic feedback. The charter defines the scope; discussion and rough consensus happen in one channel and one recurring call, and the work products are drafts and demos rather than new standing groups.</p></details>

## 适用范围

### 范围

- 部署经验报告：执行者如何将当前授权规范( OAuth 2.1 , RFC 9728 保护资源元数据， RFC 7591 动态客户注册，客户身份元数据文档)与真实授权服务器整合，以及其中的不足之处

[RFC 9728](https://www.rfc-editor.org/rfc/rfc9728) · [RFC 7591](https://www.rfc-editor.org/rfc/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>- Deployment experience reports: how implementers have integrated the current authorization spec (OAuth 2.1, RFC 9728 Protected Resource Metadata, RFC 7591 Dynamic Client Registration, Client ID Metadata Documents) with real authorization servers, and where it falls short</p></details>

- 扩展互操作性报告：将外部自动扩展结束的独立实施对齐的结果(例如，IDP、客户端和通过企业管理授权ID-JAG交换机的授权服务器)，包括IDP能力缺口、工作周旋和符合设想的输入

[ext-auth](https://github.com/modelcontextprotocol/ext-auth) · [企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization)

<details class="mcp-en"><summary>英文对照</summary><p>- Extension interoperability reports: results of pairing independent implementations of the ext-auth extensions end to end (for example IdP, client, and authorization server through the Enterprise-Managed Authorization ID-JAG exchange), including IdP capability gaps, workarounds, and conformance scenario input</p></details>

- 企业身份整合：连接 MCP 服务器与企业IDP(Okta, Entra ID, Ping, Keycloak等)时的要求和摩擦点，包括SSO，租户隔离，以及管理员同意流量

<details class="mcp-en"><summary>英文对照</summary><p>- Enterprise identity integration: requirements and friction points when connecting MCP servers to enterprise IdPs (Okta, Entra ID, Ping, Keycloak, etc.), including SSO, tenant isolation, and admin consent flows</p></details>

- 委托和代理访问：使用案件进行半价交换、下游资源访问、受众限制和同意 MCP 客户通过代理商链或工具行事

<details class="mcp-en"><summary>英文对照</summary><p>- Delegated and agentic access: use cases for on-behalf-of token exchange, downstream resource access, audience restriction, and consent when an MCP client acts through chains of agents or tools</p></details>

- 授权范围与权限粒度。MCP 服务器是否应公开按工具或资源划分的细粒度范围、如何公开、客户端如何申请和展示，以及范围字符串之外的精细授权机制（丰富授权请求、结构化拒绝原因和修复提示）。

<details class="mcp-en"><summary>英文对照</summary><p>- Scope and permission granularity: whether and how MCP servers should advertise fine-grained scopes (per-tool, per-resource) and how clients should request and present them, and authorization granularity beyond scope strings (Rich Authorization Requests, structured denials, remediation hints)</p></details>

-非HTTP传输的证书： stdio 模式，WebSocket，以及未来HTTP授权规范不直接适用的传输

<details class="mcp-en"><summary>英文对照</summary><p>- Credentials for non-HTTP transports: patterns for stdio, WebSocket, and future transports where the HTTP authorization spec does not directly apply</p></details>

- 客户身份和注册：有动态客户注册、客户身份元数据文件、软件报表和预先注册客户的运营经验

<details class="mcp-en"><summary>英文对照</summary><p>- Client identity and registration: operator experience with Dynamic Client Registration, Client ID Metadata Documents, software statements, and pre-registered clients</p></details>

- 威胁建模输入：与授权有关的攻击表面目录(存储混乱、混淆、受众不匹配、重定向处理)，为安保最佳做法文件提供信息

<details class="mcp-en"><summary>英文对照</summary><p>- Threat modelling input: cataloguing authorization-related attack surfaces (token confusion, confused-deputy, audience mismatch, redirect handling) to inform Security Best Practices documentation</p></details>

- SEP 和反馈草案：与授权有关的 SEPs 、ex-auth草稿、参考执行和演示在调用中和 `#auth-ig` 线索中提出，以便在 SEP 进程之前和期间反馈;IG的粗略共识记录在供赞助者和核心维护者借鉴的会议记录中。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>- SEP and draft feedback: authorization-related SEPs, ext-auth drafts, reference implementations, and demos are presented on the call and in &#96;#auth-ig&#96; threads for feedback before and during the SEP process; the IG's rough consensus is recorded in meeting notes for sponsors and Core Maintainers to draw on</p></details>

- 问题陈述与需求。通过 `#auth-ig` 讨论串与 SEP 拉取请求分享用例清单和建议，供提案作者参考。

<details class="mcp-en"><summary>英文对照</summary><p>- Problem statements and requirements: use-case catalogues and recommendations shared in &#96;#auth-ig&#96; threads and on SEP pull requests for consumption by SEP authors</p></details>

### 范围外

- 接受 SEPs 或扩展：IG给出反馈和信号支持。 SEP 赞助遵循 SEP 准则，接受仍由维护者和核心维护者承担

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>- Accepting SEPs or extensions: the IG gives feedback and signals support. SEP sponsorship follows the SEP guidelines, and acceptance remains with Maintainers and Core Maintainers</p></details>

- 最终用户认证给 MCP 客户端：一个宿主应用如何认证自己的用户是一个主机关切，而不是协议关切

<details class="mcp-en"><summary>英文对照</summary><p>- Authentication of end users to MCP clients: how a host application authenticates its own users is a host concern, not a protocol concern</p></details>

- 传输安全(TLS、mTLS、证书处理):属于传输工作组

<details class="mcp-en"><summary>英文对照</summary><p>- Transport security (TLS, mTLS, certificate handling): belongs to the Transports WG</p></details>

- 服务器身份、来源和信任信号：属于服务器卡/登记工作

<details class="mcp-en"><summary>英文对照</summary><p>- Server identity, provenance, and trust signalling: belongs to the Server Card / Registry efforts</p></details>

- 最终用户产品配置走过：IG讨论模式，而不是针对单个IDP产品的一步步设置。 供应商报告的限制，即授权服务器或因特网IP能够或不能执行的“作为部署经验”范围

<details class="mcp-en"><summary>英文对照</summary><p>- End-user product configuration walk-throughs: the IG discusses patterns, not step-by-step setup for individual IdP products. Vendor-reported constraints on what an authorization server or IdP can or cannot implement _are_ in scope as deployment experience</p></details>

- MCP 反托拉斯政策中具有竞争性的敏感或非公共商业信息

[反垄断政策](/mcp/zh/community/antitrust)

<details class="mcp-en"><summary>英文对照</summary><p>- Competitively sensitive or non-public business information, per the MCP Antitrust Policy</p></details>

### 相关团体

- 安全IG:两组之间的边界处有象征性的观众混淆、发行商验证和账户链接风险

[安全兴趣组章程](/mcp/zh/community/interest-groups/security)

<details class="mcp-en"><summary>英文对照</summary><p>- Security IG: token-audience confusion, issuer validation, and account-linking risks sit at the boundary between the two groups</p></details>

- 传输工作组：目前，在HTTP传输一级规定了授权;传输变更影响持证地点

[传输工作组章程](/mcp/zh/community/working-groups/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Transports WG: authorization is currently specified at the HTTP transport level; changes to transports affect where credentials are carried</p></details>

- 代理IG:多代理链的委托/半接触和同意与代理使用案件严重重叠

<details class="mcp-en"><summary>英文对照</summary><p>- Agents IG: delegated/on-behalf-of access and consent for multi-agent chains overlap heavily with agentic use cases</p></details>

- 服务器卡WG/登记：客户和服务器身份、发现元数据以及建立信任与授权服务器和资源服务器的定位和核查方式交叉

[服务器卡片工作组章程](/mcp/zh/community/working-groups/server-card) · [注册表工作组章程](/mcp/zh/community/working-groups/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Server Card WG / Registry: client and server identity, discovery metadata, and trust establishment intersect with how authorization servers and resource servers are located and verified</p></details>

- SDK维护者：SDKs 传输认证客户端的实现;IG 的发现应告知跨SDK认证的ergonomics和默认

<details class="mcp-en"><summary>英文对照</summary><p>- SDK Maintainers: SDKs ship the auth client implementations; IG findings should inform cross-SDK auth ergonomics and defaults</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 主持人<br><small>Facilitator</small> | 亚伦·帕雷基<br><small>Aaron Parecki</small> | Okta | @aaronpk<br>[@aaronpk](https://github.com/aaronpk) | 初次<br><small>Initial</small> |
| 主持人<br><small>Facilitator</small> | 达林·麦克亚当斯<br><small>Darin McAdams</small> | 亚马逊<br><small>Amazon</small> | @D-McAdams<br>[@D-McAdams](https://github.com/D-McAdams) | 初次<br><small>Initial</small> |
| 主持人<br><small>Facilitator</small> | 保罗·卡勒顿<br><small>Paul Carleton</small> | 炭疽<br><small>Anthropic</small> | @pcarleton<br>[@pcarleton](https://github.com/pcarleton) | 初次<br><small>Initial</small> |

## 成员

任何人均可参加;加入频道、参加调用或捐款不需要正式的会员资格或批准步骤。 该集团特别寻求身份提供商供应商， MCP 客户端和服务器执行者运送授权支持，以及运营商将 MCP 与企业IDP整合。

<details class="mcp-en"><summary>英文对照</summary><p>Open to anyone; no formal membership or approval step is required to join the channel, attend calls, or contribute. The group particularly seeks identity-provider vendors, MCP client and server implementers shipping authorization support, and operators integrating MCP with enterprise IdPs.</p></details>

在 MCP 贡献者 Discord 加入 `#auth-ig` 频道，就你的主题创建或加入讨论串。 调用是开放的，出席是可选的——同步参与Discord线索同样受到重视。

[社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Join the &#96;#auth-ig&#96; channel on the MCP Contributors Discord and start or join a thread for your topic. Calls are open and attendance is optional — async participation in Discord threads is equally valued.</p></details>

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| Auth IG 调用<br><small>Auth IG Call</small> | 每两周<br><small>Every 2 weeks</small> | 45分钟<br><small>45 min</small> | 议程驱动：问题投注， SEP 和进度报告、演示、部署报告<br><small>Agenda-driven: problem pitches, SEP and draft progress, demos, deployment reports</small> |

迪斯科：\#auth-ig

[\#auth-ig](https://discord.com/channels/1358869848138059966/1360835991749001368)

<details class="mcp-en"><summary>英文对照</summary><p>Discord: #auth-ig</p></details>

### 每个话题的一条通道和线程

所有授权讨论都发生在 `#auth-ig` ，每个话题有一个Discord线程(例如一个 SEP 数字，一个草稿名称，或者一个部署配对). 没有按专题划分的频道。 会议议程和笔记以频道的逐个调用议程线为主线进行直播，并按小组治理规则的要求，与 GitHub 讨论进行交叉张贴。

[GitHub Discussions](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions) · [工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>All authorization discussion happens in &#96;#auth-ig&#96;, with one Discord thread per topic (for example a SEP number, a draft name, or a deployment pairing). There are no per-topic channels. Meeting agendas and notes live in the channel's per-call agenda thread, with a link cross-posted to GitHub Discussions as the group governance rules require.</p></details>

### 议程驱动的呼声

调用中保留了固定的双周时间档，但每次会议都从其议程中产生：

<details class="mcp-en"><summary>英文对照</summary><p>The call keeps a fixed biweekly slot, but each meeting is built from its agenda:</p></details>

1. `#auth-ig` 主持人在每次通话之前打开议程线条。 任何人可要求时间档，回答专题、要求(反馈、决定、认识)和所需时间。

<details class="mcp-en"><summary>英文对照</summary><p>1. A facilitator opens an agenda thread in &#96;#auth-ig&#96; ahead of each call. Anyone may request a slot by replying with the topic, the ask (feedback, decision, awareness), and the time needed.</p></details>

2. 主持人商定议程，并在通话前发出时间档。

<details class="mcp-en"><summary>英文对照</summary><p>2. Facilitators agree the agenda and hand out time slots before the call.</p></details>

3. 如果议程比较薄，则在线条中取消调用，并保留槽，供下次使用。

<details class="mcp-en"><summary>英文对照</summary><p>3. If the agenda is thin, the call is cancelled in the thread and the slot is kept for next time.</p></details>

典型的槽是问题投注，一个 SEP 或ex-auth草稿的进度更新，一个原型或参考执行的演示，或者一个已运出扩展的执行者提出的部署或互操作性报告。

<details class="mcp-en"><summary>英文对照</summary><p>Typical slots are a problem pitch, a progress update on a SEP or ext-auth draft, a demo of a prototype or reference implementation, or a deployment or interoperability report from implementers of a shipped extension.</p></details>

### 从问题到问题 SEP

在投入精力撰写 SEP 前，每个问题说明都要回答两个固定问题。

<details class="mcp-en"><summary>英文对照</summary><p>Two standing questions are asked of every problem pitch before anyone invests in a SEP:</p></details>

- 这个问题值得解决吗? 是否有实际部署需求，协议中是否有空白，而不是一种产品?

<details class="mcp-en"><summary>英文对照</summary><p>- Is this a problem worth solving? Is there real deployment demand, and is the gap in the protocol rather than in one product?</p></details>

-它属于这里吗? 右侧是核心规范、ex-auth的正式扩展、非正式扩展或上游标准机构?

<details class="mcp-en"><summary>英文对照</summary><p>- Does it belong here? Is the right home the core specification, an official extension in ext-auth, an unofficial extension, or an upstream standards body?</p></details>

当对两者的回答都是是时，提议者通过正常的 SEP 过程起草一个 SEP 或ex-auth拉拉请求，按照 SEP 准则描述获得赞助，并随着草案的成熟回击来介绍进步和演示。 IG不为每个主题设置分组，频道或会议系列。 欢迎已经就某一议题单独开会的捐助者继续这样做，并将结果作为议程档次重新列入呼吁。 当交付品真正需要其自身的决定权时，仍可通过标准程序提议单独设立一个工作组，但这只是例外，而不是默认的路径。

[SEP 编写指南](/mcp/zh/community/sep-guidelines) · [工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>When the answer to both is yes, the proposer drafts a SEP or ext-auth pull request through the normal SEP process, gets sponsorship as the SEP guidelines describe, and returns to the call to present progress and demos as the draft matures. The IG does not charter a sub-group, channel, or meeting series per topic. Contributors who already meet separately on a topic are welcome to keep doing so, and bring outcomes back to the call as agenda slots. A separate Working Group can still be proposed through the standard process when a deliverable genuinely needs its own decision rights, but that is the exception rather than the default path.</p></details>

## 交付成果和成功计量

IG的产出是经过它的草稿和演示：授权 SEPs 和ext-auth规范，并附有IG的反馈记录、参考执行和符合情况、互操作性和部署报告以及已出版的会议说明。 IG管理者模型Contextprotocol/ext-auth，授权扩展规范通过PR登陆。 成功似乎意味着授权提案将提交核心维护者审查，并附有跨专题反馈，同时运出扩展，积累独立可互操作的执行。

[modelcontextprotocol/ext-auth](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>The IG's outputs are the drafts and demos that pass through it: authorization SEPs and ext-auth specifications with recorded IG feedback, reference implementations and conformance scenarios, interoperability and deployment reports, and published meeting notes. The IG stewards modelcontextprotocol/ext-auth, where authorization extension specifications land via PR. Success looks like authorization proposals reaching Core Maintainer review with cross-topic feedback already incorporated, and shipped extensions accumulating independent interoperable implementations.</p></details>

### 综合渠道

以下Discord频道先前托管过授权子组。 其存档(只读)于本次改版时，其话题作为 `#auth-ig` 线程和议程档段继续。 企业-管理授权IG在同样的基础上折叠成这一组：EMA执行者将互操作性和部署进度作为演示文稿的档次，而不是单独一个常设组。

[企业托管授权兴趣组章程](/mcp/zh/community/interest-groups/enterprise-managed-authorization)

<details class="mcp-en"><summary>英文对照</summary><p>The following Discord channels previously hosted authorization sub-groups. They are archived (read-only) as of this re-charter and their topics continue as &#96;#auth-ig&#96; threads and agenda slots. The Enterprise-Managed Authorization IG is folded into this group on the same basis: EMA implementers bring interoperability and deployment progress to the call as presentation slots rather than to a standing separate group.</p></details>

| 前频道<br><small>Former channel</small> | 专题<br><small>Topic</small> | 合并状态<br><small>State at consolidation</small> | 继续作为<br><small>Continues as</small> |
| --- | --- | --- | --- |
| `#auth-wg-client-registration` | 动态客户注册，客户身份元数据文档，软件报表，预注册<br><small>Dynamic Client Registration, Client ID Metadata Documents, software statements, pre-registration</small> | 已完成<br><small>Completed</small> | `#auth-ig` 所需线程<br><small>#auth-ig threads as needed</small> |
| `#auth-wg-mixup-protection` | 授权服务器混合和象征性的观众混淆<br><small>Authorization-server mix-up and token-audience confusion mitigations</small> | 已完成<br><small>Completed</small> | `#auth-ig` 所需线程<br><small>#auth-ig threads as needed</small> |
| `#auth-wg-profiles` | 客户证书、企业管理授权、DPoP、工作量身份联合会扩展<br><small>Client Credentials, Enterprise-Managed Authorization, DPoP, Workload Identity Federation extensions</small> | 已完成<br><small>Completed</small> | `#auth-ig` DPoP和工作负荷身份联合会线程<br><small>#auth-ig DPoP and Workload Identity Federation threads</small> |
| `#auth-wg-tool-scopes` | 工具范围广告，分步授权，客户端范围积累<br><small>Per-tool scope advertisement, step-up authorization, client-side scope accumulation</small> | 活动<br><small>Active</small> | `#auth-ig` 线程<br><small>#auth-ig thread</small> |
| `#auth-wg-fine-grained-authz` | 富授权请求 ( RFC 9396 )，结构化拒绝，补救提示<br><small>Rich Authorization Requests (RFC 9396), structured denials, remediation hints</small><br>[RFC 9396](https://www.rfc-editor.org/rfc/rfc9396) | 活动<br><small>Active</small> | `#auth-ig` SEP -2643 / 细纹授权线<br><small>#auth-ig SEP-2643 / fine-grained authorization thread</small> |
| `#auth-wg-improve-devx` | 规范范围以外的最佳做法指导和辅导<br><small>Best-practices guidance and tutorials beyond the normative spec</small> | 多曼特语Name<br><small>Dormant</small> | `#auth-ig` 所需线程<br><small>#auth-ig threads as needed</small> |
| `#enterprise-managed-auth-ig` | EMA 扩展互操作性( IdP，客户端，授权服务器)<br><small>EMA extension interoperability (IdP, client, authorization server)</small> | 活动<br><small>Active</small> | `#auth-ig` EMA 互通线程和部署报告插槽<br><small>#auth-ig EMA interop thread and deployment-report slots</small> |

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-11-10 | SEP 担保声明遵从 SEP 准则<br><small>SEP sponsorship statements defer to the SEP guidelines</small><br>[SEP 编写指南](/mcp/zh/community/sep-guidelines) |
| 2026-08-17 | 重新包租：单一地点和渠道的授权工作;议程驱动的调用; SEP 范围反馈; `#auth-wg-*` 渠道和企业-管理授权IG折叠在<br><small>Re-charter: single venue and channel for authorization work; agenda-driven calls; SEP feedback in scope; #auth-wg-&#42; channels and the Enterprise-Managed Authorization IG folded in</small> |
| 2026-06-02 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
