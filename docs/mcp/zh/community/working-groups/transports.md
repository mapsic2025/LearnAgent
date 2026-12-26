---
title: "传输工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 传输工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/transports.mdx)

> Transports Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 传输工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Transports Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

传输工作组正在逐步形成 MCP 传输捆绑和传输相邻的协议架构，因此，实施工作仍然可以互操作、可扩展、可靠，并易于在局部和远程部署之间运作。 工作组提出传输建议 SEPs 、执行证据和指导。 工作组的储存库维持工作组目前的技术重点、建议战略以及这些范围内的支持细节。

[working group repository](https://github.com/modelcontextprotocol/transports-wg)

<details class="mcp-en"><summary>英文对照</summary><p>The Transports Working Group evolves MCP transport bindings and transport-adjacent protocol architecture so implementations remain interoperable, scalable, reliable, and easy to operate across local and remote deployments. The WG produces transport proposals, SEPs, implementation evidence, and guidance. The working group repository maintains the WG's current technical focus, proposal strategy, and supporting detail within these boundaries.</p></details>

## 适用范围

### 范围

- 传输绑定：Framing，交付，请求和信封元数据，取消和终止，连接生命周期，向后兼容，以及现有和未来的行为 MCP 传输。 目前规范的传输概况定义了传输约束与核心协议语义之间的界限。

[传输层概览](/mcp/zh/specification/draft/basic/transports/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Transport Bindings: Framing, delivery, request and envelope metadata, cancellation and termination, connection lifecycle, backward compatibility, and the behavior of existing and future MCP transports. The current specification's transport overview defines the boundary between a transport binding and core protocol semantics.</p></details>

-可扩展性和可靠性：传输级连接管理、资源效率、多路、载荷分配、错误处理、重联、恢复、以及装订保证提供的交付和订购保证。

<details class="mcp-en"><summary>英文对照</summary><p>- Scalability and Reliability: Transport-level connection management, resource efficiency, multiplexing, load distribution, error handling, reconnection, resumption, and the delivery and ordering guarantees offered by a binding.</p></details>

- 传输-邻近协议架构：可扩展、互操作的约束力，包括请求关联、按请求元数据、无状态操作以及从遗留初始化和传输-会话模式迁移出去所需的全议定书信息流关切。

<details class="mcp-en"><summary>英文对照</summary><p>- Transport-Adjacent Protocol Architecture: Protocol-wide message-flow concerns required for scalable, interoperable bindings, including request association, per-request metadata, stateless operation, and migration from legacy initialization and transport-session models.</p></details>

- 传输安全：与安全局协调，装订和封装安全要求，如Origin验证、TLS、mTLS和证书处理。 证书车厢与Auth IG协调。

<details class="mcp-en"><summary>英文对照</summary><p>- Transport Security: Binding and envelope security requirements such as Origin validation, TLS, mTLS, and certificate handling, coordinated with the Security IG. Credential carriage is coordinated with the Auth IG.</p></details>

- 验证和指导：评价提案和帮助执行者采用商定的传输行为所需的参考实施、实验、执行证据和文件。 上游建议书目录中保留了辅助材料。 工作组为合规测试项目提供传输设想和要求，该项目的维护者拥有合规套房。

[proposals directory](https://github.com/modelcontextprotocol/transports-wg/tree/main/proposals)

<details class="mcp-en"><summary>英文对照</summary><p>- Validation and Guidance: Reference implementations, experiments, implementation evidence, and documentation needed to evaluate proposals and help implementers adopt agreed transport behavior. Supporting material is maintained in the upstream proposals directory. The WG contributes transport scenarios and requirements to the Conformance Testing project, whose maintainers own the conformance suite.</p></details>

- 交叉协作：其他 MCP 组拥有的工作的传输影响，但不掌握其应用层特征。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Coordination: Transport implications of work owned by other MCP groups, without taking ownership of their application-layer features.</p></details>

上游任务说明提供了支持性背景，但不能扩大本宪章中的界限。

[mission statement](https://github.com/modelcontextprotocol/transports-wg#mission)

<details class="mcp-en"><summary>英文对照</summary><p>The upstream mission statement provides supporting context but cannot expand the boundaries in this charter.</p></details>

### 范围外

- 应用程序层行为 MCP 原始的，如工具，资源，提示，任务，代理，或事件，包括应用程序状态，应用程序会话含义，任务生命周期，以及事件或订阅语义。 WG在这些特征取决于绑定或消息流行为的地方进行坐标。

<details class="mcp-en"><summary>英文对照</summary><p>- Application-layer behavior for MCP primitives such as tools, resources, prompts, tasks, agents, or events, including application state, application-session meaning, task lifecycle, and event or subscription semantics. The WG coordinates where those features depend on binding or message-flow behavior.</p></details>

- 特定领域的扩展和执行方面的特定产品或业务。

<details class="mcp-en"><summary>英文对照</summary><p>- Domain-specific extensions and implementation-specific product or business concerns.</p></details>

- SDK API和与传输无关的实施细节。

<details class="mcp-en"><summary>英文对照</summary><p>- SDK APIs and implementation details unrelated to transports.</p></details>

- 授权协议力学、证书和符号语义、应用身份和授权政策。 工作组与相关小组协调，商讨约束力如何携带商定的授权数据。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization protocol mechanics, credential and token semantics, application identity, and authorization policy. The WG coordinates with the relevant groups on how bindings carry agreed authorization data.</p></details>

- 拥有 MCP 符合套房。 工作组与维护者协调，提出传输要求和设想。

<details class="mcp-en"><summary>英文对照</summary><p>- Ownership of the MCP conformance suite. The WG contributes transport requirements and scenarios in coordination with its maintainers.</p></details>

### 相关团体

- SDK工作组：官方SDK执行传输变化;各小组协调可行性、参考执行和推出顺序。

[SDK 工作组章程](/mcp/zh/community/working-groups/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>- SDK WG: Official SDKs implement transport changes; the groups coordinate on feasibility, reference implementations, and rollout sequencing.</p></details>

- 任务与事件工作组：任务与事件工作组拥有任务与持久执行;在任务与事件取决于多轮旅行请求、请求联系、无状态操作或约束行为的情况下，各小组进行协调。 事件召回、订阅和应用级的交付语义由该组拥有; 传输拥有具有约束力的特定传输和担保。

[任务与事件工作组章程](/mcp/zh/community/working-groups/tasks-events)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks and Events WG: The Tasks and Events WG owns Tasks and durable execution; the groups coordinate where these depend on multi-round-trip requests, request association, stateless operation, or binding behavior. Event callbacks, subscriptions, and application-level delivery semantics are owned by that group; Transports owns binding-specific carriage and guarantees.</p></details>

- Auth IG和安全IG:各小组协调证书传输和电线安全，而授权机械和更广泛的安全要求则由各该IG协调。

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth) · [安全兴趣组章程](/mcp/zh/community/interest-groups/security)

<details class="mcp-en"><summary>英文对照</summary><p>- Auth IG and Security IG: The groups coordinate on credential carriage and transport wire security while authorization mechanics and broader security requirements remain with the respective IGs.</p></details>

## 领导

目前的WG领先是库蒂斯·范·根特和邵史密斯。

[Kurtis Van Gent](https://github.com/kurtisvg) · [Shaun Smith](https://github.com/evalstate)

<details class="mcp-en"><summary>英文对照</summary><p>The current WG Leads are Kurtis Van Gent and Shaun Smith.</p></details>

## 权力和决定权

| 决定类型<br><small>Decision Type</small> | 权力级别<br><small>Authority Level</small> |
| --- | --- |
| 会议后勤及时间安排<br><small>Meeting logistics &amp; scheduling</small> | WG 铅(自主)<br><small>WG Leads (autonomous)</small> |
| 工作组内的建议优先次序<br><small>Proposal prioritization within WG</small> | WG 铅(自主)<br><small>WG Leads (autonomous)</small> |
| SEP 分数和关闭(范围)<br><small>SEP triage &amp; closure (in scope)</small> | 领导(自主，有文件证明的理由)<br><small>WG Leads (autonomous, with documented rationale)</small> |
| 范围内的技术设计<br><small>Technical design within scope</small> | 工作组商定<br><small>WG consensus</small> |
| 光谱变化( 附加)<br><small>Spec changes (additive)</small> | 工作组商定 – 核心维护者核准<br><small>WG consensus → Core Maintainer approval</small> |
| 光谱变化(破碎/基本)<br><small>Spec changes (breaking/fundamental)</small> | 工作组商定 + 核心维护者核准 + 更广泛的审查<br><small>WG consensus → Core Maintainer approval + wider review</small> |
| 扩大范围<br><small>Scope expansion</small> | 需要核心维护者核准<br><small>Core Maintainer approval required</small> |
| 工作组成员核准<br><small>WG Member approval</small> | 工作组成员提案国<br><small>WG Member sponsors</small> |

## 成员

现任工作组成员列在上游组成员名册上。

[group membership roster](https://github.com/modelcontextprotocol/transports-wg/blob/main/GOVERNANCE.md#members)

<details class="mcp-en"><summary>英文对照</summary><p>Current WG Members are listed in the upstream group membership roster.</p></details>

## 业务

该工作组每周定期举行会议，时间和细节列于会议。 MCP Discord上同步讨论话题 `#transports-wg` .

[meet.modelcontextprotocol.io](https://meet.modelcontextprotocol.io) · [MCP Discord](https://discord.gg/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>The WG holds a regular weekly meeting, with the current time and joining details listed at meet.modelcontextprotocol.io. Topics are discussed asynchronously in &#96;#transports-wg&#96; on the MCP Discord.</p></details>

工作遵循问题第一工作流程：

<details class="mcp-en"><summary>英文对照</summary><p>Work follows a problem-first workflow:</p></details>

1. 在工作组存储处创建核心问题说明，使工作组对问题及其要求保持一致。

[working group repository](https://github.com/modelcontextprotocol/transports-wg)

<details class="mcp-en"><summary>英文对照</summary><p>1. Create a core problem statement in the working group repository to align the WG on the problem and its requirements.</p></details>

2. 与其他感兴趣的参与者合作，确定解决办法。

<details class="mcp-en"><summary>英文对照</summary><p>2. Work with other interested participants to define a solution.</p></details>

3. 审查并逐步研究解决工作组反馈问题的办法。

<details class="mcp-en"><summary>英文对照</summary><p>3. Review and iterate on the solution to address WG feedback.</p></details>

4. 在工作组在其决策过程中达成共识后，通过 SEP 进程，将解决方案作为 SEP 向核心维护者提出。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>4. After the WG reaches consensus under its decision-making process, present the solution to Core Maintainers as an SEP through the SEP process.</p></details>

## 资源

- 模型文本protocol/传输-wg

[参考链接](https://github.com/modelcontextprotocol/transports-wg)

<details class="mcp-en"><summary>英文对照</summary><p>- modelcontextprotocol/transports-wg</p></details>

- 提案和决定记录

[Proposals and decision records](https://github.com/modelcontextprotocol/transports-wg/tree/main/proposals)

<details class="mcp-en"><summary>英文对照</summary><p>- Proposals and decision records</p></details>

-会议说明

[Meeting notes](https://github.com/modelcontextprotocol/transports-wg/tree/main/meetings)

<details class="mcp-en"><summary>英文对照</summary><p>- Meeting notes</p></details>

## 交付成果和成功计量

### 正在工作的项目

参见开放拉请求和 `roadmaps/` 目录。

[open pull requests](https://github.com/modelcontextprotocol/transports-wg/pulls) · [roadmaps/ directory](https://github.com/modelcontextprotocol/transports-wg/tree/main/roadmaps)

<details class="mcp-en"><summary>英文对照</summary><p>See open pull requests and the &#96;roadmaps/&#96; directory.</p></details>

### 成功标准

- 采用传输不可知协议的行为在各传输过程中保持一致，而具体约束力的差异则明确无误，并经过执行证据和适用符合情况验证。

<details class="mcp-en"><summary>英文对照</summary><p>- Adopted transport-agnostic protocol behavior remains consistent across transports, while binding-specific differences are explicit and validated by implementation evidence and applicable conformance scenarios.</p></details>

- 影响官方SDK的传输变化与SDK工作组协调，并有明确的执行指导。

<details class="mcp-en"><summary>英文对照</summary><p>- Transport changes that affect official SDKs are coordinated with the SDK WG and have clear implementation guidance.</p></details>

- 各项决定、提案状况和支持理由仍然可在工作组存放处公开发现或与工作组存放处相关联。

<details class="mcp-en"><summary>英文对照</summary><p>- Decisions, proposal status, and supporting rationale remain publicly discoverable in or linked from the working group repository.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-11-06 | WG名册上将邵史密斯和库蒂斯·范·根特列为WG领队。<br><small>The WG roster lists Shaun Smith and Kurtis Van Gent as WG Leads.</small><br>[WG roster](https://github.com/modelcontextprotocol/transports-wg/pull/71) |
| 2026-08-23 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
