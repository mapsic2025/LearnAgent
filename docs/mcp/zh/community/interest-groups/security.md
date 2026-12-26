---
title: "安全兴趣组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 安全兴趣组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/interest-groups/security.mdx)

> Security Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 安全利益集团章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Security Interest Group.</p></details>

## 分组类型

利益集团

<details class="mcp-en"><summary>英文对照</summary><p>Interest Group</p></details>

## 任务说明

安全利益集团是 MCP 的第一站——特定安全话题。 它审查收到的威胁、与安全有关的建议和披露问题，然后将工作交给工作组或 SEP 由工作组负责。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>The Security Interest Group is the first stop for MCP-specific security topics. It vets incoming threats, security-relevant proposals, and disclosure questions, then routes validated work to the Working Group or SEP that owns it.</p></details>

## 适用范围

### 范围

- 线路和路线：接收Discord或 GitHub 上提出的安全专题，并将其交给自有组(Auth IG,Transports WG,Register WG，工具说明 IG,SDK维护者)

<details class="mcp-en"><summary>英文对照</summary><p>- Triage and routing: receiving security topics raised on Discord or GitHub and handing them to the owning group (Auth IG, Transports WG, Registry WG, Tool Annotations IG, SDK maintainers)</p></details>

- 威胁模型：开发和维持一个共享的、分层的 MCP 攻击表面，涵盖承认和身份、调用者治理、运行时间行为、拦截和执行以及可审计性，以便给个别建议一个共同的参照框架

<details class="mcp-en"><summary>英文对照</summary><p>- Threat modeling: developing and maintaining a shared, layered view of MCP attack surfaces spanning admission and identity, caller governance, runtime behavior, interception and enforcement, and auditability, to give individual proposals a common frame of reference</p></details>

- 服务器身份、证明和承认：确定服务器是客户端发送前声称的服务器的要求，包括签名的断言、信任根以及协议一级和登记一级核查之间的界限

<details class="mcp-en"><summary>英文对照</summary><p>- Server identity, attestation, and admission: requirements for establishing that a server is what it claims to be before a client dispatches to it, including signed assertions, trust roots, and the boundary between protocol-level and registry-level verification</p></details>

- 供应链和来源：当地执行的服务器二进制和软件包(配置不当、无固定附属物、无签名文物)的完整性，以及客户如何核实其产物

<details class="mcp-en"><summary>英文对照</summary><p>- Supply chain and provenance: integrity of locally executed server binaries and packages (typosquatting, unpinned dependencies, unsigned artifacts) and how clients can verify what they spawn</p></details>

- 运行时漂移和进入后的变化：服务器获得批准后对工具、计划或行为变化的处理，以及这些变化是否在版本、重新批准或安全事件

<details class="mcp-en"><summary>英文对照</summary><p>- Runtime drift and post-admission change: treatment of tool, schema, or behavior changes after a server has been approved, and whether such changes are versioning, re-approval, or security events</p></details>

- 审计和可观察性：要求篡改关于工具调用所作和在何种授权下所作所为、合规和事件审查的不言自明的记录

<details class="mcp-en"><summary>英文对照</summary><p>- Auditability and observability: requirements for tamper-evident records of what a tool call did and under what authority, for compliance and incident review</p></details>

- 传输邻近安全：秘密处理、流程隔离和未认证的表面积 stdio ，以及不适用HTTP授权规范的其他非HTTP传输

<details class="mcp-en"><summary>英文对照</summary><p>- Transport-adjacent security: secrets handling, process isolation, and unauthenticated surface area for stdio and other non-HTTP transports where the HTTP authorization specification does not apply</p></details>

- 安保最佳做法文件：编写和审查安保最佳做法指南条目，包括就 MCP 具体内容与外部机构如海外安保安全局和海安会联络

[Security Best Practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Security Best Practices documentation: authoring and reviewing entries in the Security Best Practices guidance, including liaising with external bodies such as OWASP GenAI and CoSAI on MCP-specific content</p></details>

- 脆弱性披露路径：为向一个 MCP 存储处提交私人安全咨询并需要帮助的记者提供已知的联络点，并联系到适当的维护者

<details class="mcp-en"><summary>英文对照</summary><p>- Vulnerability disclosure routing: providing a known point of contact for reporters who have filed a private security advisory against an MCP repository and need help reaching the right maintainer</p></details>

### 范围外

- 授权协议机制： OAuth 属于授权国际小组及其组建的工作组的流动、范围、客户登记和象征性处理

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization protocol mechanics: OAuth flows, scopes, client registration, and token handling belong to the Authorization IG and its spawned Working Groups</p></details>

- 传输线安全：TLS、mTLS和证书处理属于传输工作组

<details class="mcp-en"><summary>英文对照</summary><p>- Transport wire security: TLS, mTLS, and certificate handling belong to the Transports WG</p></details>

- 工具注释设计：注释模型本身属于工具说明IG. 该组提供安全要求作为输入

[工具注解兴趣组章程](/mcp/zh/community/interest-groups/tool-annotations)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool annotation design: the annotation model itself belongs to the Tool Annotations IG. This group provides security requirements as input</p></details>

- 书记官处服务业务：管理和维护托管的书记官处服务属于书记官处工作组。 这个小组对来源和出版提供威胁性投入

[注册表工作组章程](/mcp/zh/community/working-groups/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Registry service operation: running and securing the hosted Registry service belongs to the Registry WG. This group provides threat input on provenance and publishing</p></details>

- 产品专用硬化指南：针对单个宿主应用或云平台的逐步配置是这些产品的文献，而不是协议工作

<details class="mcp-en"><summary>英文对照</summary><p>- Product-specific hardening guides: step-by-step configuration for individual host applications or cloud platforms is documentation for those products rather than protocol work</p></details>

- MCP 反托拉斯政策中具有竞争性的敏感或非公共商业信息

[反垄断政策](/mcp/zh/community/antitrust)

<details class="mcp-en"><summary>英文对照</summary><p>- Competitively sensitive or non-public business information, per the MCP Antitrust Policy</p></details>

### 相关团体

- 授权 IG: 元数据发现中的符号混淆、受众不匹配和SSF位于两个组之间的边界

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization IG: token confusion, audience mismatch, and SSRF in metadata discovery sit at the boundary between the two groups</p></details>

- 工具说明 IG: 信任和敏感性说明( SEP -1913\] 横跨两个组

[工具注解兴趣组章程](/mcp/zh/community/interest-groups/tool-annotations) · [SEP-1913](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1913)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool Annotations IG: trust and sensitivity annotations (SEP-1913) span both groups</p></details>

- 拦截者工作组：拦截者是出现在这里的运行时间安全决定的主要执行点

[拦截器工作组章程](/mcp/zh/community/working-groups/interceptors)

<details class="mcp-en"><summary>英文对照</summary><p>- Interceptors WG: interceptors are the primary enforcement point for runtime security decisions surfaced here</p></details>

- 服务器卡WG/登记WG:服务器身份、来源和发现元数据与准入和供应链问题交叉

[服务器卡片工作组章程](/mcp/zh/community/working-groups/server-card) · [注册表工作组章程](/mcp/zh/community/working-groups/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Server Card WG / Registry WG: server identity, provenance, and discovery metadata intersect with admission and supply-chain concerns</p></details>

- 传输工作组： stdio 工艺隔离和未经认证的方法表面

[传输工作组章程](/mcp/zh/community/working-groups/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Transports WG: stdio process isolation and unauthenticated method surface</p></details>

- SDK维护者：协调处理SDK安全建议和交叉SDK安全默认

<details class="mcp-en"><summary>英文对照</summary><p>- SDK Maintainers: coordinated handling of SDK security advisories and cross-SDK security defaults</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 主持人<br><small>Facilitator</small> | 登·德利马尔斯基<br><small>Den Delimarsky</small> | 炭疽<br><small>Anthropic</small> | @localden<br>[@localden](https://github.com/localden) | 初次<br><small>Initial</small> |
| 主持人<br><small>Facilitator</small> | 保罗·卡勒顿<br><small>Paul Carleton</small> | 炭疽<br><small>Anthropic</small> | @pcarleton<br>[@pcarleton](https://github.com/pcarleton) | 初次<br><small>Initial</small> |

## 成员

| 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 调色板<br><small>Discord</small> | 职等<br><small>Level</small> |
| --- | --- | --- | --- | --- |
| 萨姆·莫罗<br><small>Sam Morrow</small> | GitHub | @SamMorrowDrums<br>[@SamMorrowDrums](https://github.com/SamMorrowDrums) | `sammorrowdrums` | 参加者<br><small>Participant</small> |
| 奥拉·洪格福德<br><small>Ola Hungerford</small> | 诺德斯特罗姆<br><small>Nordstrom</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) | `olaservo` | 参加者<br><small>Participant</small> |
| 佩德·霍尔德·佩德森(英语：Peder Holdgaard Pedersen).<br><small>Peder Holdgaard Pedersen</small> | 萨克索银行<br><small>Saxo Bank</small> | @PederHP<br>[@PederHP](https://github.com/PederHP) | `pederhp` | 参加者<br><small>Participant</small> |
| 斯特凡诺·奥托拉尼<br><small>Stefano Ortolani</small> | 宽度<br><small>Broadcom</small> | @ostefano<br>[@ostefano](https://github.com/ostefano) | `ostefano.` | 参加者<br><small>Participant</small> |

向任何人开放。 加入 MCP "交友Discord"上的 `#security-ig` 频道。 讨论在通话的渠道中同步进行，每个月的通话日程都在那里集合。 该小组正在寻找将参与提案的捐助者，帮助推动工作而不是观察。

[社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Open to anyone. Join the &#96;#security-ig&#96; channel on the MCP Contributors Discord. Discussion runs asynchronously in the channel between calls, and the agenda for each monthly call is assembled there. The group is looking for contributors who will engage with proposals and help drive work forward rather than observe.</p></details>

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 论坛呼吁<br><small>Forum call</small> | 每月<br><small>Monthly</small> | 45分钟<br><small>45 min</small> | 已公布议程专题的调整和路线，工作组建议的范围界定<br><small>Triage and routing of topics on the published agenda, WG proposal scoping</small> |
| 文摘<br><small>Digest</small> | 每月<br><small>Monthly</small> | n/a | 路由项目、未讨论议题和咨询意见摘要<br><small>Summary of routed items, open topics, and advisories</small> |

主持人在每一次月召之前都张贴议程呼吁 `#security-ig` ，任何人都可以加入其中的话题。

<details class="mcp-en"><summary>英文对照</summary><p>The facilitators post a call for agenda in &#96;#security-ig&#96; ahead of each monthly call, and anyone can add topics to it.</p></details>

解析：\# 安全 - ig

[\#security-ig](https://discord.com/channels/1358869848138059966/1379811011669921883)

<details class="mcp-en"><summary>英文对照</summary><p>Discord: #security-ig</p></details>

会议说明张贴在会议记录中 -- -- 讨论的安全信息组类别 GitHub 。

[Meeting Notes - Security IG](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/categories/meeting-notes-security-ig)

<details class="mcp-en"><summary>英文对照</summary><p>Meeting notes are posted to the Meeting Notes - Security IG category in GitHub Discussions.</p></details>

## 讨论议题

以下项目构成国际小组目前的讨论议程。 这份清单并非详尽无遗，随着工作组确定新的关注领域，将不断演变。

<details class="mcp-en"><summary>英文对照</summary><p>The following items form the IG's current discussion agenda. This list is not exhaustive and will evolve as the group identifies new areas of interest.</p></details>

| 项目<br><small>Item</small> | 名称<br><small>Name</small> | 状态<br><small>Status</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| — | SDK 脆弱性披露<br><small>SDK vulnerability disclosure</small> | 进行中<br><small>In progress</small> | 主持人<br><small>Facilitators</small> |
| — | 运行时漂移： `list_changed` 批准后语义<br><small>Runtime drift: list_changed semantics after approval</small> | 打开<br><small>Open</small> | — |
| — | 供应链完整性：协议、登记或配套标准<br><small>Supply-chain integrity: protocol, registry, or companion standard</small> | 打开<br><small>Open</small> | — |
| — | 跨服务器的工具身份<br><small>Tool identity across servers</small> | 打开<br><small>Open</small> | — |
| — | 能力声明：提示或合同(与工具说明IG联合)<br><small>Capability declarations: hints or contracts (joint with Tool Annotations IG)</small><br>[工具注解兴趣组章程](/mcp/zh/community/interest-groups/tool-annotations) | 打开<br><small>Open</small> | — |

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-08-26 | 调整为线路组，双周办公时间改为每月按议程要求的调用和摘要(核心维护者会议，讨论\#3316)<br><small>Restructured as a routing group, replaced biweekly office hours with a monthly agenda-driven call and digest (core maintainer meeting, discussion #3316)</small><br>[discussion \#3316](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/3316) |
| 2026-06-13 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
