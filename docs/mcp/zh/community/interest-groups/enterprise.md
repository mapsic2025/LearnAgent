---
title: "企业应用兴趣组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 企业应用兴趣组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/interest-groups/enterprise.mdx)

> Enterprise Interest Group Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 企业利益集团章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Enterprise Interest Group.</p></details>

## 分组类型

利益集团

<details class="mcp-en"><summary>英文对照</summary><p>Interest Group</p></details>

## 任务说明

企业IG确定并记录企业在部署 MCP 生产时遇到的要求缺口。 由于 MCP 规范行业和大型组织的采用规模，企业团队在认证整合、身份传播、审计和合规、网关行为、可扩展性和复原力以及配置管理等领域一再面临缺口，这些问题尚未在协议一级得到解决。 该小组汇集企业从业人员，将这些差距作为问题说明和结构化建议，并引导给相关工作组进行具体工作。 这些讨论可能会出现治理和最佳做法模式，但工作组的核心任务是提出协议层面的要求，而不是维持一个一般的最佳做法目录。

<details class="mcp-en"><summary>英文对照</summary><p>The Enterprise IG identifies and documents the requirements gaps that enterprises encounter when deploying MCP in production. As MCP adoption scales across regulated industries and large organizations, enterprise teams face recurring gaps in areas such as authentication integration, identity propagation, audit and compliance, gateway behavior, scalability and resilience, and configuration management that are not yet addressed at the protocol level. The group brings together enterprise practitioners to capture these gaps as problem statements and structured recommendations, and to channel them to the relevant Working Groups for specification work. Governance and best-practice patterns may emerge from these discussions, but the group’s core mandate is surfacing protocol-level requirements, not maintaining a general best-practices catalog.</p></details>

所有讨论和会议都以协议为重点，不以供应商为转移。 企业IG并不是产品投放或针对供应商的营销场所。 与会者作为从业人员，而不是作为促进商业解决办法的代表，贡献了分享部署经验和要求。

<details class="mcp-en"><summary>英文对照</summary><p>All discussions and sessions are protocol-focused and vendor-neutral. The Enterprise IG is not a venue for product pitches or vendor-specific marketing. Participants contribute as practitioners sharing deployment experience and requirements, not as representatives promoting commercial solutions.</p></details>

## 适用范围

### 范围

企业要求差距(总体重点):小组的主要任务是确定在 MCP 协议一级没有解决的企业部署要求，并将其变成问题说明和有关工作组的建议。 每项要求都以企业的机会，而不仅仅是痛苦点来体现，因为缩小这些差距是释放更广泛的企业采用和价值的因素。 以下具体领域通过这一视角加以探讨;只有在显示协议一级差距时，才能记录治理和最佳做法模式：

<details class="mcp-en"><summary>英文对照</summary><p>- Enterprise Requirements Gaps (overarching focus): The group’s primary mandate is identifying enterprise deployment requirements that are not addressed at the MCP protocol level today and turning them into problem statements and recommendations for the relevant Working Groups. Each requirement is captured with the enterprise opportunity it represents, not only the pain point, since closing these gaps is what unlocks broader enterprise adoption and value. The specific domains below are explored through that lens; governance and best-practice patterns are documented only where they surface a protocol-level gap:</p></details>

- 企业认证和身份：讨论企业管理认证模式，包括IDP集成(SSO、SAML、OIDC)、代号生命周期管理、On-Beast(OBO)代号交换流量和精细授权请求。 收集要求，以通知授权的IG和相关 SEPs 。

<details class="mcp-en"><summary>英文对照</summary><p>- Enterprise Authentication and Identity: Discussion of enterprise-managed auth patterns including IdP integration (SSO, SAML, OIDC), token lifecycle management, On-Behalf-Of (OBO) token exchange flows, and fine-grained authorization (Rich Authorization Requests). Gathering requirements to inform the Authorization IG and related SEPs.</p></details>

- 身份传播和会话背景：界定如何在 MCP 客户、服务器和下游服务之间浮出并传递经核实的身份，以用于政策执行和审计。 这包括产物代理和授权代理使用案件：身份血统、儿童代理最低特权、后裔撤销和跨多代理链的可审计性，这些与认证相邻，但重点不同。

<details class="mcp-en"><summary>英文对照</summary><p>- Identity Propagation and Session Context: Defines how verified identity is surfaced and conveyed across MCP clients, servers, and downstream services for policy enforcement and audit. This includes spawned-agent and delegated-agent use cases: identity lineage, least-privilege for child agents, descendant revocation, and auditability across multi-agent chains, which is adjacent to authentication but distinct in focus.</p></details>

- 审计、可观察性和合规性：探索标准化审计线索格式 MCP 工具引用、与企业SIEM和可观察性平台的整合以及合规框架的证据生成(SOC 2、HIPAA、GDPR、欧盟AI法)。 包括特定部门的遵守模式，如卫生保健环境中的PHI处理和BAA范围的数据流动。

<details class="mcp-en"><summary>英文对照</summary><p>- Audit, Observability, and Compliance: Exploration of standardized audit trail formats for MCP tool invocations, integration with enterprise SIEM and observability platforms, and evidence generation for compliance frameworks (SOC 2, HIPAA, GDPR, EU AI Act). Includes sector-specific compliance patterns such as PHI handling and BAA-scoped data flows in healthcare environments.</p></details>

- 网关和代理行为：记录企业部署模式，其中 MCP 通过API网关的交通路线，装载平衡器，逆向代理，以及安全代理。 随着 2026-07-28 版中向无状态协议核心的移动，焦点从会话亲和转移到无状态模式中持续存在的空白：头条和背景传播，授权跨代理的交接，以及网关的政策执行。

<details class="mcp-en"><summary>英文对照</summary><p>- Gateway and Proxy Behavior: Documentation of enterprise deployment patterns where MCP traffic routes through API gateways, load balancers, reverse proxies, and security proxies. With the move to a stateless protocol core in the 2026-07-28 release, the focus shifts from session affinity to gaps that persist in a stateless model: header and context propagation, authorization handoff across proxies, and policy enforcement at the gateway.</p></details>

- 规模和复原力：在跨区域和供应区企业规模上运行 MCP 。 无状态的核心使水平缩放没有粘滞的会话，重点是故障、负载分配和对任务至关重要的部署的可靠性。

<details class="mcp-en"><summary>英文对照</summary><p>- Scalability and Resilience: Running MCP at enterprise scale across regions and availability zones. With the stateless core enabling horizontal scaling without sticky sessions, the focus is on failover, load distribution, and reliability for mission-critical deployments.</p></details>

- MCP 在企业架构中的定位。明确 MCP 如何融入更完整的企业架构，包括与现有中间件、数据平台和智能体编排层的集成。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP in Enterprise Architecture: Definition of how MCP fits into broader enterprise architecture, including integration with existing middleware, data platforms, and agent orchestration layers.</p></details>

- 配置便携性和部署：讨论在部署 MCP 服务器时遇到的挑战，涉及不同的客户环境、多租户配置模式和企业规模推出做法。

<details class="mcp-en"><summary>英文对照</summary><p>- Configuration Portability and Deployment: Discussion of challenges in deploying MCP servers across heterogeneous client environments, multi-tenant configuration patterns, and enterprise-scale rollout practices.</p></details>

- 拦截器和中件：探索请求/响应拦截管道的使用案例 MCP ，包括PII编辑、合规验证、内容过滤和幻觉检测。 收集可能为今后关于中间软件模式的规范工作提供参考的要求。

<details class="mcp-en"><summary>英文对照</summary><p>- Interceptors and Middleware: Exploration of use cases for request/response interception in MCP pipelines, including PII redaction, compliance validation, content filtering, and hallucination detection. Gathering requirements that may inform future specification work on middleware patterns.</p></details>

- 问题说明和使用案例：记录企业疼痛点和生产故障情况(匿名)，为确定规范工作的优先次序建立证据基础。

<details class="mcp-en"><summary>英文对照</summary><p>- Problem Statements and Use Cases: Documentation of enterprise pain points and production failure scenarios (anonymized) to build an evidence base for prioritizing specification work.</p></details>

- 向工作组提出的建议：企业从业人员向授权国际小组、安全国际小组、门户国际小组和其他小组提供关于企业特定要求的结构化投入。

<details class="mcp-en"><summary>英文对照</summary><p>- Recommendations to Working Groups: Providing structured input from enterprise practitioners to the Authorization IG, Security IG, Gateways IG, and other groups on enterprise-specific requirements.</p></details>

### 范围外

- 写作或拥有 SEPs . 企业IG制作问题说明，使用案例，以及建议。 具体规范的改变是通过适当的工作组推动的。

<details class="mcp-en"><summary>英文对照</summary><p>- Writing or owning SEPs. The Enterprise IG produces problem statements, use cases, and recommendations. Concrete specification changes are driven through the appropriate Working Groups.</p></details>

- 讨论针对具体产品或针对供应商的解决方案。 讨论必须保持供应商中立，并侧重于协议一级模式。

<details class="mcp-en"><summary>英文对照</summary><p>- Discussion of product-specific or vendor-specific solutions. Discussions must remain vendor-neutral and focused on protocol-level patterns.</p></details>

- 将军 MCP 支持或登机。 该集团侧重于企业部署挑战，而不是介绍性 MCP 专题。

<details class="mcp-en"><summary>英文对照</summary><p>- General MCP support or onboarding. The group focuses on enterprise deployment challenges, not introductory MCP topics.</p></details>

- 与授权IG的规范工作直接重叠。 企业IG收集企业认证要求，并将其提供给授权IG，而不是提出认证协议修改。

<details class="mcp-en"><summary>英文对照</summary><p>- Overlapping directly with the Authorization IG's specification work. The Enterprise IG gathers enterprise auth requirements and feeds them to the Authorization IG rather than proposing auth protocol changes.</p></details>

### 相关团体

#### 工作组

- 传输工作组——传输层面的企业支助需求(不起作用的要求，如延迟和横向规模)被捆绑起来，并作为投入提供给传输工作组。

[传输工作组章程](/mcp/zh/community/working-groups/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Transports WG — Transport-level needs for enterprise support (non-functional requirements such as latency and horizontal scaling) are bundled and provided as input to the Transports WG.</p></details>

- 扩展工作组——除授权外，对扩展的要求是捆绑的，并作为输入提供给扩展工作组的。

<details class="mcp-en"><summary>英文对照</summary><p>- Extensions WG — Requirements for extensions other than authorization are bundled and provided as input to the Extensions WG.</p></details>

#### 利益集团

- 授权IG——收集企业认证要求(IDP集成，OBO流量，RAR)，并作为授权IG规范工作的投入提供。

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization IG — Enterprise auth requirements (IdP integration, OBO flows, RAR) are gathered and provided as input to the Authorization IG's specification work.</p></details>

- 安全IG——对运行时安全、工具中毒和证书管理的兴趣重叠。 企业信息小组侧重于组织和治理层面;安全信息小组侧重于威胁模型和协议层面的缓解。

<details class="mcp-en"><summary>英文对照</summary><p>- Security IG — Overlapping interest in runtime security, tool poisoning, and credential management. The Enterprise IG focuses on the organizational and governance dimensions; the Security IG focuses on threat models and protocol-level mitigations.</p></details>

- Gateways IG——在网关/代理行为模式上直接重叠。 企业IG提供企业部署背景;Gateways IG专注于技术网关规范。

<details class="mcp-en"><summary>英文对照</summary><p>- Gateways IG — Direct overlap on gateway/proxy behavior patterns. The Enterprise IG provides enterprise deployment context; the Gateways IG focuses on technical gateway specifications.</p></details>

- 金融服务国际集团——若干企业关切(合规、审计、监管环境)与金融服务国际集团重叠。 将酌情协调交叉张贴和联席会议。

<details class="mcp-en"><summary>英文对照</summary><p>- Financial Services IG — Several enterprise concerns (compliance, audit, regulated environments) overlap with the FS-IG. Cross-posting and joint sessions will be coordinated where appropriate.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 主持人<br><small>Facilitator</small> | 拉胡·钱德拉<br><small>Raghu Chandra</small> | 独立<br><small>Independent</small> | @raghu-chandra-mcp<br>[@raghu-chandra-mcp](https://github.com/raghu-chandra-mcp) | 6个月<br><small>6 months</small> |
| 主持人<br><small>Facilitator</small> | Yannj\_Fr | MCPApps 构建器<br><small>MCPApps Builders</small> | @yannj-fr<br>[@yannj-fr](https://github.com/yannj-fr) | 6个月<br><small>6 months</small> |

## 成员

| 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 调色板<br><small>Discord</small> | 职等<br><small>Level</small> |
| --- | --- | --- | --- | --- |
| 拉胡·钱德拉<br><small>Raghu Chandra</small> | 独立<br><small>Independent</small> | @raghu-chandra-mcp<br>[@raghu-chandra-mcp](https://github.com/raghu-chandra-mcp) | raghu.chandra | 主持人<br><small>Facilitator</small> |
| Yannj\_Fr | MCPApps 构建器<br><small>MCPApps Builders</small> | @yannj-fr<br>[@yannj-fr](https://github.com/yannj-fr) | yannj\_fr | 主持人<br><small>Facilitator</small> |
| 彼得·H·P<br><small>Peder H P</small> | 萨克索银行<br><small>Saxo Bank</small> | @pederhp<br>[@pederhp](https://github.com/pederhp) |  | 参加者<br><small>Participant</small> |
| 德里克·刘易斯<br><small>Derek Lewis</small> | Silex 数据解决方案<br><small>Silex Data Solutions</small> | @derekelewis<br>[@derekelewis](https://github.com/derekelewis) | dlewis.io | 参加者<br><small>Participant</small> |
| 阿曼斯语Name<br><small>Aman s</small> | 独立研究员;加利福尼亚蓝盾<br><small>Independent Researcher; Blue Shield of California</small> | @aman210122<br>[@aman210122](https://github.com/aman210122) |  | 参加者<br><small>Participant</small> |
| 奥拉<br><small>Ola</small> | Nordstrom / MCP 维护者<br><small>Nordstrom / MCP Maintainer</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) |  | 参加者<br><small>Participant</small> |
| 瓦伦<br><small>Varun</small> | 追踪部队<br><small>TraceForce</small> | @vawadhwa88<br>[@vawadhwa88](https://github.com/vawadhwa88) |  | 参加者<br><small>Participant</small> |
| 马库斯·穆勒<br><small>Markus Mueller</small> | Boomi | @mquadrat<br>[@mquadrat](https://github.com/mquadrat) |  | 参加者<br><small>Participant</small> |
| 亚伦·帕雷基<br><small>Aaron Parecki</small> | Okta | @aaronpk<br>[@aaronpk](https://github.com/aaronpk) |  | 参加者<br><small>Participant</small> |
| 门厅<br><small>cayerbe</small> | GNS-基金会<br><small>GNS-Foundation</small> | @GNS-Foundation<br>[@GNS-Foundation](https://github.com/GNS-Foundation) | 门厅<br><small>cayerbe</small> | 参加者<br><small>Participant</small> |
| 阿尼什玛<br><small>Anishma</small> | 授权ID<br><small>EmpowerID</small> | @anishma<br>[@anishma](https://github.com/anishma) |  | 参加者<br><small>Participant</small> |
| 林晨( 林晨 (编)).<br><small>Lin Sun</small> | Solo.io | @linsun<br>[@linsun](https://github.com/linsun) |  | 参加者<br><small>Participant</small> |
| 乔伊·奥兰多<br><small>Joey Orlando</small> | 阿尔切斯特拉<br><small>Archestra</small> | @joeyorlando<br>[@joeyorlando](https://github.com/joeyorlando) |  | 参加者<br><small>Participant</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每月<br><small>Monthly</small> | 60分钟<br><small>60 min</small> | 使用病例讨论、疼痛点目录、跨组协调<br><small>Use case discussion, pain point cataloging, cross-group coordination</small> |

迪斯科德：\# 企业- ig

<details class="mcp-en"><summary>英文对照</summary><p>Discord: #enterprise-ig</p></details>

### 建议的决定程序

企业集团IG制作无约束力的使用案例，问题说明，以及功能性和非功能性要求。 为确保明确性，避免下游进程辩论，适用以下规定：

<details class="mcp-en"><summary>英文对照</summary><p>The Enterprise IG produces non-binding use cases, problem statements, and functional and non-functional requirements. To ensure clarity and avoid downstream process debates, the following applies:</p></details>

-通过 GitHub 讨论或迪斯科德线索同步提供问题说明和使用案例，并在每月会议期间进行审查。

<details class="mcp-en"><summary>英文对照</summary><p>- Problem statements and use cases are contributed asynchronously via GitHub Discussions or Discord threads and reviewed during monthly meetings.</p></details>

-通过与会者的懒惰共识，最后确定对工作组的建议，在 GitHub 上公布7天的审查期。 如果没有异议，则该建议视为已核准。

<details class="mcp-en"><summary>英文对照</summary><p>- Recommendations to Working Groups are finalized through lazy consensus among participants, with a 7-day review period posted on GitHub. If no objections are raised, the recommendation is considered approved.</p></details>

- 调解人负责将已批准的建议包装起来，并将其交给有关工作组或利益集团。

<details class="mcp-en"><summary>英文对照</summary><p>- Facilitators are responsible for packaging approved recommendations and delivering them to the relevant Working Group or Interest Group.</p></details>

## 可交付成果(可选)

作为一个利益集团，企业IG不产生具有约束力的可交付品。 计划的讨论产出如下：

<details class="mcp-en"><summary>英文对照</summary><p>As an Interest Group, the Enterprise IG does not produce binding deliverables. The following are planned discussion outputs:</p></details>

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| 企业疼痛点目录<br><small>Enterprise Pain Points Catalog</small> | 计划<br><small>Planned</small> | Q2 2026 | 拉胡·钱德拉<br><small>Raghu Chandra</small> |
| 保健和遵守规定使用病例(菲律宾、澳大利亚)<br><small>Healthcare &amp; Compliance Use Cases (PHI, BAA)</small> | 计划<br><small>Planned</small> | Q3 2026 | 阿曼斯语Name<br><small>Aman s</small> |
| 企业授权要求(对授权的输入)<br><small>Enterprise Auth Requirements (input to Authorization IG)</small> | 计划<br><small>Planned</small> | Q3 2026 | TBD |
| 网关部署模式文档<br><small>Gateway Deployment Patterns Document</small> | 计划<br><small>Planned</small> | Q3 2026 | TBD |

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-04-13 | 初始租借地存档<br><small>Initial charter filed</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
