---
title: "SDK 工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# SDK 工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/sdk.mdx)

> SDK Working Group Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP SDK工作组宪章。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP SDK Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

SDK工作组的存在是为了保持官方 MCP SDKs的一致性，兼容性，并与规范保持一致。 它协调跨语言的新协议版本的实施，管理SDK Tiering系统，并在合理的地方建立共享设计模式，使开发者在SDK之间获得一致的经验，而每个语言仍然与语言相异。

[SDK 分级](/mcp/zh/community/sdk-tiers)

<details class="mcp-en"><summary>英文对照</summary><p>The SDK Working Group exists to keep the official MCP SDKs consistent, conformant, and current with the specification. It coordinates implementation of new protocol versions across languages, governs the SDK Tiering System, and establishes shared design patterns where sensible, so that developers get a coherent experience across SDKs while each remains idiomatic to its language.</p></details>

## 适用范围

### 范围

- SDK 等级：操作SDK等级系统，包括审查等级升级请求、适用降级标准以及维持已公布的等级任务。

[SDK 分级](/mcp/zh/community/sdk-tiers)

<details class="mcp-en"><summary>英文对照</summary><p>- SDK Tiering: Operating the SDK Tiering System, including reviewing tier advancement requests, applying relegation criteria, and maintaining the published tier assignments.</p></details>

- 正式SDK名册：评价关于增加新的官方SDK或将现有SDK退休的建议。

<details class="mcp-en"><summary>英文对照</summary><p>- Official SDK Roster: Evaluating proposals to add new official SDKs or retire existing ones.</p></details>

- 发布协调：将第一级SDK发布计划与规范版本日期相协调，以便协议在它们要求的时限内将SDKs中的陆地作为特征。

<details class="mcp-en"><summary>英文对照</summary><p>- Release Coordination: Aligning Tier-1 SDK release plans with specification version dates so that protocol features land in SDKs on the timelines their tier requires.</p></details>

- 跨SDK设计指导：为SDK API表面、版本、弃用、错误处理和扩展包装推荐共同模式，以便SDK在保持平庸的同时，在语言上保持明显相似。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-SDK Design Guidance: Recommending common patterns for SDK API surface, versioning, deprecation, error handling, and extension packaging, so that SDKs remain recognisably similar across languages while staying idiomatic.</p></details>

- 合规整合：与合规测试项目合作，确保每个SDK官方运行合规套件并公布结果。

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance Integration: Working with the Conformance Testing project to ensure each official SDK runs the conformance suite and publishes results.</p></details>

- 维护者协调：为每个语言的SDK维护者提供一个论坛，以分享执行经验和表面规范模糊之处，并反馈给核心维护者。

<details class="mcp-en"><summary>英文对照</summary><p>- Maintainer Coordination: Providing a forum for per-language SDK maintainers to share implementation experience and surface specification ambiguities back to Core Maintainers.</p></details>

### 范围外

- 个人SDK日常维护：个人SDK的分解、公关审查和释放仍然是MainPainers.md所列SDK的维护者的责任。

[MAINTAINERS.md](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/MAINTAINERS.md)

<details class="mcp-en"><summary>英文对照</summary><p>- Per-SDK day-to-day maintenance: Issue triage, PR review, and releases for an individual SDK remain the responsibility of that SDK's maintainers as listed in MAINTAINERS.md.</p></details>

规范作者：协议修改是通过 SEP 程序提出的，由相关工作组或核心维护者所有。 SDK WG 执行器已接受 SEPs ;它不拥有光谱区段。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>- Specification authorship: Protocol changes are proposed through the SEP process and owned by the relevant working group or Core Maintainers. The SDK WG implements accepted SEPs; it does not own spec sections.</p></details>

- 合规测试作者：合规测试套件本身由合规测试项目拥有。

[Conformance Testing](https://github.com/modelcontextprotocol/conformance)

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance test authoring: The conformance test suite itself is owned by the Conformance Testing project.</p></details>

- 第三方和社区SDK:模型文本protocol组织以外的SDK不受这个集团的管辖。

[modelcontextprotocol](https://github.com/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>- Third-party and community SDKs: SDKs outside the modelcontextprotocol organization are not governed by this group.</p></details>

### 相关团体

- 传输工作组：传输的实施是每个SDK的一大部分。 SDK工作组与传输工作组协调传输时的推出顺序 SEPs .

[传输工作组章程](/mcp/zh/community/working-groups/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Transports WG: Transport implementations are a substantial part of every SDK. The SDK WG coordinates with the Transports WG on rollout sequencing when transport SEPs land.</p></details>

- 合规测试：等级任务取决于合规分数。 SDK工作组消耗符合性结果，反馈测试覆盖面的缺口。

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance Testing: Tier assignments depend on conformance scores. The SDK WG consumes conformance results and feeds back gaps in test coverage.</p></details>

-所有规范生产WG:SDKWG是接受 SEPs 的下游消费者，并与原组协调参考-实施时间。

<details class="mcp-en"><summary>英文对照</summary><p>- All specification-producing WGs: The SDK WG is a downstream consumer of accepted SEPs and coordinates reference-implementation timing with the originating group.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 费利克斯·温伯格<br><small>Felix Weinberger</small> | 炭疽<br><small>Anthropic</small> | @felixweinberger<br>[@felixweinberger](https://github.com/felixweinberger) | 正在进行<br><small>Ongoing</small> |

## 权力和决定权

| 决定类型<br><small>Decision Type</small> | 权力级别<br><small>Authority Level</small> |
| --- | --- |
| 会议后勤及时间安排<br><small>Meeting logistics &amp; scheduling</small> | WG 铅(自主)<br><small>WG Leads (autonomous)</small> |
| 工作组内的建议优先次序<br><small>Proposal prioritization within WG</small> | WG 铅(自主)<br><small>WG Leads (autonomous)</small> |
| SDK 级推进或降级<br><small>SDK tier advancement or relegation</small> | 工作组商定<br><small>WG consensus</small> |
| 跨 SDK 设计指南<br><small>Cross-SDK design guidance</small> | 工作组共识(向每个SDK维护者提供咨询)<br><small>WG consensus (advisory to per-SDK maintainers)</small> |
| Per- SDK 发布、版本、 API 设计<br><small>Per-SDK releases, versioning, API design</small> | SDK的维护者( 自动)<br><small>That SDK&#x27;s maintainers (autonomous)</small> |
| 添加或退出官方 SDK<br><small>Adding or retiring an official SDK</small> | 工作组商定 – 核心维护者核准<br><small>WG consensus → Core Maintainer approval</small> |
| 等级标准的改变<br><small>Changes to the tiering criteria</small> | 工作组商定 – 核心维护者核准<br><small>WG consensus → Core Maintainer approval</small> |
| 扩大范围<br><small>Scope expansion</small> | 需要核心维护者核准<br><small>Core Maintainer approval required</small> |
| 工作组成员核准<br><small>WG Member approval</small> | 工作组成员提案国<br><small>WG Member sponsors</small> |

## 成员

工作组成员是MainPainers.md中记录的每个官方SDK的维护者，以及模型文本protocol/访问中的相应角色。 任何官方SDK的维护者默认都是WG成员。

[MAINTAINERS.md](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/MAINTAINERS.md) · [modelcontextprotocol/access](https://github.com/modelcontextprotocol/access)

<details class="mcp-en"><summary>英文对照</summary><p>WG Members are the maintainers of each official SDK as recorded in MAINTAINERS.md and the corresponding roles in modelcontextprotocol/access. Maintainers of any official SDK are WG Members by default.</p></details>

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每两周<br><small>Biweekly</small> | 45分钟<br><small>45 min</small> | 发布协调、分级审查、跨SDK设计<br><small>Release coordination, tier reviews, cross-SDK design</small> |

交流发生在 `#general-sdk-dev` 迪斯科德频道和SDK工作组类别 GitHub 讨论中。

[GitHub Discussions](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>Communication happens in the &#96;#general-sdk-dev&#96; Discord channel and the SDK Working Group category in GitHub Discussions.</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| 2026-06-30 跨一级 SDKs的光谱支持<br><small>2026-06-30 spec support across Tier-1 SDKs</small> | 规划<br><small>Planning</small> | 2026 Q3 | 平均每名 SDK 维护者<br><small>Per-SDK maintainers</small> |
| 无状态传输收养的跨SDK指南<br><small>Cross-SDK guidance for stateless transport adoption</small> | 进行中<br><small>In progress</small> | 2026 Q2 | WG 铅<br><small>WG Leads</small> |
| 季度分级审查<br><small>Quarterly tier review</small> | 经常性<br><small>Recurring</small> | 季度数<br><small>Quarterly</small> | WG 铅<br><small>WG Leads</small> |

### 成功标准

-所有官方SDK都有公布的等级，并在默认分支上运行过关的符合度。

<details class="mcp-en"><summary>英文对照</summary><p>- All official SDKs have a published tier and a passing conformance run on their default branch.</p></details>

- 等级要求的时间内，第一级SDKs船对每个已释放的规范版本的支持。

<details class="mcp-en"><summary>英文对照</summary><p>- Tier-1 SDKs ship support for each released specification version within the timeline their tier requires.</p></details>

- 将各级晋升和降级决定与理由记录在 GitHub 讨论之中。

<details class="mcp-en"><summary>英文对照</summary><p>- Tier advancement and relegation decisions are recorded with rationale in GitHub Discussions.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-04-28 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
