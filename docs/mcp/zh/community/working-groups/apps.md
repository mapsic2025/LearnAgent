---
title: "MCP Apps 工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# MCP Apps 工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/apps.mdx)

> MCP Apps Working Group Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP Apps 工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Apps Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

MCP Apps 工作组定义，演化，并维持了 MCP 以上交互式用户界面的官方扩展。 工作组监督扩展规范，SDK，参考执行，安全模型，兼容性工作，以及指导，以便应用能够安全而一致地运行于独立 MCP 主机。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Apps Working Group defines, evolves, and maintains the official extension for interactive user interfaces over MCP. The working group oversees the extension specification, SDK, reference implementations, security model, conformance work, and guidance so that apps can run safely and consistently across independent MCP hosts.</p></details>

## 适用范围

### 范围

- 规范工作： MCP Apps 扩展规范及相关的 SEPs ，涵盖 `io.modelcontextprotocol/ui` 命名空间下的以下区域。

[参考链接](https://github.com/modelcontextprotocol/ext-apps/tree/main/specification)

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: The MCP Apps extension specification and related SEPs, covering the areas below under the &#96;io.modelcontextprotocol/ui&#96; namespace.</p></details>

- App Liecycle:如何宣布、初始化、持续化和拆卸应用软件，包括UI资源申报和工具元数据。

<details class="mcp-en"><summary>英文对照</summary><p>- App Lifecycle: How apps are declared, initialized, persisted, and torn down, including UI resource declaration and tool metadata.</p></details>

- App 互动模型：用户，应用和主机之间的互动协议，如双向消息，应用工具等。

<details class="mcp-en"><summary>英文对照</summary><p>- App Interaction Model: The interaction protocol between user, app, and host, such as bi-directional messaging, app tools, etc.</p></details>

- 内容类型和渲染目标：支持基因UI等不同内容类型和方法，与A2UI和AG-UI等外部协议互操作。

[A2UI](https://a2ui.org/) · [AG-UI](https://ag-ui.com/)

<details class="mcp-en"><summary>英文对照</summary><p>- Content Types and Rendering Targets: Support for different content types and methodologies like generative UI, with interoperability with external protocols such as A2UI and AG-UI.</p></details>

- 安全模式：威胁模式、沙箱、安全政策、许可和对UI发起的行动的可审计性。

<details class="mcp-en"><summary>英文对照</summary><p>- Security Model: The threat model, sandboxing, security policy, permissions, and auditability of UI-initiated actions.</p></details>

- SDKs和Reference Advisions: The `@modelcontextprotocol/ext-apps` SDK，参考主机，实例服务器，以及主机集成实例。

[@modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)

<details class="mcp-en"><summary>英文对照</summary><p>- SDKs and Reference Implementations: The &#96;@modelcontextprotocol/ext-apps&#96; SDK, reference host, example servers, and host integration examples.</p></details>

符合性：兼容性测试，应用验证，以及应用和主机的符合性要求的定义。

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance: Compatibility tests, app validation, and the definition of conformance requirements for apps and hosts.</p></details>

- 交叉调试协调：应用发现和元数据(与登记工作组)、代理流动中的UI(与代理IG)和每语言SDK(与SDK工作组)的支持。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Coordination: App discovery and metadata (with the Registry WG), UI in agentic flows (with the Agents IG), and per-language SDK support (with the SDK WG).</p></details>

文献：API参考文献，作者指导，主机集成指导，启动资源，以及实例。

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: API references, authoring guidance, host integration guidance, starter resources, and examples.</p></details>

### 范围外

- 核心协议所有权：修改基础 MCP 语义，传输，或生命周期是通过 SEP 程序提出的，由相关组或核心维护者所有。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>- Core protocol ownership: Changes to base MCP semantics, transports, or lifecycle are proposed through the SEP process and owned by the relevant group or Core Maintainers.</p></details>

——主机特定产品和设计决定：主机控制其用户体验和外观设计。 工作组将互操作性和安全合同标准化。

<details class="mcp-en"><summary>英文对照</summary><p>- Host-specific product and design decisions: Hosts control their user experience and visual design. The WG standardizes the interoperability and security contract.</p></details>

- 个人应用程序的实施：扩展后开发的应用程序仍然是其作者的责任。

<details class="mcp-en"><summary>英文对照</summary><p>- Individual app implementations: Apps built on the extension remain the responsibility of their authors.</p></details>

-一般代理组织：代理环路和代理协调属于代理IG，任务管理属于任务和活动工作组。 这个工作组只涵盖交互式UI表面及其集成点。

<details class="mcp-en"><summary>英文对照</summary><p>- General agent orchestration: Agent loops and sub-agent coordination belong to the Agents IG, and task management belongs to the Tasks and Events WG. This WG covers only the interactive UI surface and its integration points.</p></details>

### 相关团体

- 代理 IG:代理流和任务生命周期内的互动UI。

<details class="mcp-en"><summary>英文对照</summary><p>- Agents IG: Interactive UI within agentic flows and task lifecycles.</p></details>

- 注册工作组：App发现、分发和元数据。

[注册表工作组章程](/mcp/zh/community/working-groups/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Registry WG: App discovery, distribution, and metadata.</p></details>

- 安全IG:沙箱、许可和审查UI发起的行动。

[安全兴趣组章程](/mcp/zh/community/interest-groups/security)

<details class="mcp-en"><summary>英文对照</summary><p>- Security IG: Sandboxing, permissions, and review of UI-initiated actions.</p></details>

- SDK WG:SDK一致性与支持在 TypeScript 参考执行之外。

[SDK 工作组章程](/mcp/zh/community/working-groups/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>- SDK WG: SDK consistency and support outside the TypeScript reference implementation.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 伊藤·萨洛蒙<br><small>Ido Salomon</small> | MCP-UI | @idosal<br>[@idosal](https://github.com/idosal) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 利亚德·约瑟夫(英语：Liad Yosef)<br><small>Liad Yosef</small> | MCP - UI / Ora 数据<br><small>MCP-UI / Ora</small> | @liady<br>[@liady](https://github.com/liady) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 奧利維亞·查菲克(英语：Olivier Chafik)<br><small>Olivier Chafik</small> | 炭疽<br><small>Anthropic</small> | @ochafik<br>[@ochafik](https://github.com/ochafik) | 初次<br><small>Initial</small> |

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

| 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 调色板<br><small>Discord</small> | 职等<br><small>Level</small> |
| --- | --- | --- | --- | --- |
| 伊藤·萨洛蒙<br><small>Ido Salomon</small> | MCP-UI | @idosal<br>[@idosal](https://github.com/idosal) |  | 铅<br><small>Lead</small> |
| 利亚德·约瑟夫(英语：Liad Yosef)<br><small>Liad Yosef</small> | MCP - UI / Ora 数据<br><small>MCP-UI / Ora</small> | @liady<br>[@liady](https://github.com/liady) |  | 铅<br><small>Lead</small> |
| 奧利維亞·查菲克(英语：Olivier Chafik)<br><small>Olivier Chafik</small> | 炭疽<br><small>Anthropic</small> | @ochafik<br>[@ochafik](https://github.com/ochafik) |  | 铅<br><small>Lead</small> |
| 安东·皮德库亚科<br><small>Anton Pidkuiko</small> | 炭疽<br><small>Anthropic</small> | @antonpk1<br>[@antonpk1](https://github.com/antonpk1) |  | 工作组成员<br><small>WG Member</small> |
| 马克斯·斯图伊伯( Max Stoiber)<br><small>Max Stoiber</small> | OpenAI 打开自动自动交换器<br><small>OpenAI</small> | @mstoiber-oai<br>[@mstoiber-oai](https://github.com/mstoiber-oai) |  | 工作组成员<br><small>WG Member</small> |
| 多米尼克·法罗利诺<br><small>Dominic Farolino</small> | 谷歌( G)<br><small>Google</small> | @domfarolino<br>[@domfarolino](https://github.com/domfarolino) |  | 工作组成员<br><small>WG Member</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周三(周五，08:00太平洋)<br><small>Tri-weekly (Wednesday, 08:00 Pacific)</small> | 60分钟<br><small>60 minutes</small> | 规范审查、路线图讨论以及应用程序/主机反馈<br><small>Specification review, roadmap discussion, and app/host feedback</small> |

会议会以 `#mcp-apps-wg` 标签发布到 MCP 社区日历。 议程和说明在公众中保留 MCP Apps 工作组议程，并与日历条目链接。

[MCP community calendar](https://meet.modelcontextprotocol.io/tag/mcp-apps-wg) · [MCP Apps Working Group agenda](https://docs.google.com/document/d/103S6IjN9D80ntbPIcK3mP_ZWdeFom2Mq8qpkpIsXRVI/edit)

<details class="mcp-en"><summary>英文对照</summary><p>Meetings are published on the MCP community calendar under the &#96;#mcp-apps-wg&#96; tag. Agendas and notes are maintained in the public MCP Apps Working Group agenda and linked from calendar entries.</p></details>

迪斯科德： `#mcp-apps-wg` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>Discord: &#96;#mcp-apps-wg&#96;</p></details>

## 资源

- 规范和SDK:模型文本protocol/ex-apps ( `@modelcontextprotocol/ext-apps` )

[modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)

<details class="mcp-en"><summary>英文对照</summary><p>- Specification and SDK: modelcontextprotocol/ext-apps (&#96;@modelcontextprotocol/ext-apps&#96;)</p></details>

- 基础建议： SEP - 1865年

[SEP-1865 · MCP Apps 交互式用户界面](/mcp/zh/sep-1865)

<details class="mcp-en"><summary>英文对照</summary><p>- Foundational proposal: SEP-1865</p></details>

- 指南： MCP Apps 综述和构建 MCP App

[MCP Apps 概览](/mcp/zh/extensions/apps/overview) · [构建 MCP 应用](/mcp/zh/extensions/apps/build)

<details class="mcp-en"><summary>英文对照</summary><p>- Guides: MCP Apps overview and Build an MCP App</p></details>

- API文档：apps.extensions.modelcontextprotocol.io

[参考链接](https://apps.extensions.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>- API documentation: apps.extensions.modelcontextprotocol.io</p></details>

- 工作跟踪：分机处理问题和调取请求

[ext-apps issues](https://github.com/modelcontextprotocol/ext-apps/issues) · [pull requests](https://github.com/modelcontextprotocol/ext-apps/pulls)

<details class="mcp-en"><summary>英文对照</summary><p>- Work tracking: ext-apps issues and pull requests</p></details>

## 交付成果和成功计量

### 正在工作的项目

现场工作在分机的跟踪和拉动请求中跟踪。 头条工作流程为：

[issue tracker](https://github.com/modelcontextprotocol/ext-apps/issues) · [pull requests](https://github.com/modelcontextprotocol/ext-apps/pulls)

<details class="mcp-en"><summary>英文对照</summary><p>Live work is tracked in the ext-apps issue tracker and pull requests. Headline workstreams are:</p></details>

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| 规范和SDK演化：协议的对齐，能力谈判，版本化，维护 `@modelcontextprotocol/ext-apps`<br><small>Specification and SDK evolution: protocol alignment, capability negotiation, versioning, and maintenance of @modelcontextprotocol/ext-apps</small> | 执行中<br><small>In Progress</small> |  | @idosal, @liady, @ochafik<br>[@idosal](https://github.com/idosal) · [@liady](https://github.com/liady) · [@ochafik](https://github.com/ochafik) |
| 地址视图横跨工具和服务器(可重复使用和独立视图)<br><small>Address view sprawl across tools and servers (reusable and independent views)</small> | 执行中<br><small>In Progress</small> |  | @mstoiber-oai, @idosal, @liady<br>[@mstoiber-oai](https://github.com/mstoiber-oai) · [@idosal](https://github.com/idosal) · [@liady](https://github.com/liady) |
| 使安全模式正规化，并延长沙箱和许可证<br><small>Formalize security model and extend sandboxing and permissions</small> | 执行中<br><small>In Progress</small> |  | @idosal<br>[@idosal](https://github.com/idosal) |
| 应用工具互动模型(WebMCP方法)的实验<br><small>Experiment with the app tools interaction model (WebMCP approach)</small> | 执行中<br><small>In Progress</small> |  | @ochafik<br>[@ochafik](https://github.com/ochafik) |
| 处理动态资源内容和非 HTML主机<br><small>Address dynamic resource content and non-HTML hosts</small> | 草案<br><small>Draft</small> |  | @liady, @idosal<br>[@liady](https://github.com/liady) · [@idosal](https://github.com/idosal) |
| 合规和跨主机互操作性：正式验证器，公共平台测试，以及兼容性报告<br><small>Conformance and cross-host interoperability: official validator, public platform tests, and compatibility reporting</small> | 执行中<br><small>In Progress</small> |  | @idosal<br>[@idosal](https://github.com/idosal) |
| 开发者经验和生态系统的采用：参考主机、作者工具、实例、文件、可获取性和发现协调<br><small>Developer experience and ecosystem adoption: reference host, authoring tools, examples, documentation, accessibility, and discovery coordination</small> | 维护<br><small>Maintained</small> |  | @idosal<br>[@idosal](https://github.com/idosal) |

### 成功标准

- 积极维护扩展规范、SDK、参考主机和实例，对规范和SDK问题进行响应性分类。

<details class="mcp-en"><summary>英文对照</summary><p>- The extension specification, SDK, reference host, and examples are actively maintained, with responsive triage of specification and SDK issues.</p></details>

- MCP Apps 可以跨多个主要主机运行未修改。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps can run unmodified across multiple major hosts.</p></details>

- 合规主机执行有文件记载的沙箱、权限、内容安全政策和可审计性要求，并由合规套件加以核实。

<details class="mcp-en"><summary>英文对照</summary><p>- Conforming hosts implement the documented sandboxing, permissions, content security policy, and auditability requirements, verified by the conformance suite.</p></details>

- 断裂变化很少见，有文件记载，而且在此之前，还有适当的弃用和迁移路径。

<details class="mcp-en"><summary>英文对照</summary><p>- Breaking changes are rare, documented, and preceded by an appropriate deprecation and migration path.</p></details>

- MCP Apps 是代理网络的标准UI层。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps is the standard UI layer of the agentic web.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2025-11-21 | SEP - 1865 提议，统一 MCP - UI 和 OpenAI Apps SDK 方法<br><small>SEP-1865 proposed, unifying the MCP-UI and OpenAI Apps SDK approaches</small> |
| 2025-12-17 | MCP Apps 第一次工作组会议<br><small>First MCP Apps Working Group meeting</small> |
| 2026-01-26 | 发布初始稳定 MCP Apps 扩展规范<br><small>Initial stable MCP Apps extension specification published</small> |
| 2026-01-28 | SEP - 1865 标记为最终<br><small>SEP-1865 marked Final</small> |
| 2026-05-21 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
