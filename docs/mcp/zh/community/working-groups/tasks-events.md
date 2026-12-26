---
title: "任务与事件工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 任务与事件工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/tasks-events.mdx)

> Tasks and Events Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 任务和活动工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Tasks and Events Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

任务与事件工作组的存在是为了继续开发Tasks, MCP 持久同步执行的现有基础，并定义服务器如何主动向客户端通报状态变化。 今天，客户通过投票或持有SSE连接打开来了解服务器侧更新。 这个工作组将指定一种标准化的召回机制——webhooks或类似机制——在获得新数据时，服务器可以按下通知，并有所有传输工具都有明确的订购保证。

<details class="mcp-en"><summary>英文对照</summary><p>The Tasks and Events Working Group exists to continue the development of Tasks, MCP's existing foundation for durable asynchronous execution, and to define how servers proactively notify clients of state changes. Today, clients learn about server-side updates by polling or holding an SSE connection open. This WG will specify a standardized callback mechanism—webhooks or similar—that lets servers push notifications when new data is available, with defined ordering guarantees that hold across all transports.</p></details>

## 适用范围

### 范围

- 任务：稳定 `io.modelcontextprotocol/tasks` 扩展并推广其成为核心 MCP 协议，包括收集执行反馈，解决模糊之处，以及评价其生命周期的拟议变化。

[io.modelcontextprotocol/tasks](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2663)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks: Stabilization of the &#96;io.modelcontextprotocol/tasks&#96; extension and its promotion into the core MCP protocol, including collecting implementation feedback, resolving ambiguities, and evaluating proposed changes to its lifecycle.</p></details>

- 规范工作： SEPs 定义触发/召回机制，订阅生命周期，交付语义，以及事件订购保证。

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: SEPs defining the trigger/callback mechanism, subscription lifecycle, delivery semantics, and event ordering guarantees.</p></details>

- 参考执行：SDK组件显示服务器启动的通知和客户端回调处理。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference Implementations: SDK components demonstrating server-initiated notifications and client-side callback handling.</p></details>

- 交叉关切：与传输工作组协调传输特定交付行为，与代理IG协调因任务或事件触发而由代理人支持的使用案件。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Concerns: Coordination with the Transports WG on transport-specific delivery behavior, and with the Agents IG on agent-backed use cases that depend on Tasks or event triggers.</p></details>

-文件：任务说明和具体要求各节，包括事件驱动的模式和基于投票的移徙指导。

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: The Tasks specification, and specification sections covering event-driven patterns and migration guidance from polling-based approaches.</p></details>

### 范围外

- 改变传输线格式或会话模式(由传输工作组拥有)。

<details class="mcp-en"><summary>英文对照</summary><p>- Changes to the transport wire format or session model (owned by the Transports WG).</p></details>

- 通用酒吧/子基础设施，超出 MCP 协议要求的范围。

<details class="mcp-en"><summary>英文对照</summary><p>- General-purpose pub/sub infrastructure beyond what the MCP protocol requires.</p></details>

- 修改与主动服务器启动的交付无关的现有通知原始( `notifications/resources/updated` , `notifications/tools/list_changed` 等).

<details class="mcp-en"><summary>英文对照</summary><p>- Modifications to existing notification primitives (&#96;notifications/resources/updated&#96;, &#96;notifications/tools/list_changed&#96;, etc.) that do not relate to proactive server-initiated delivery.</p></details>

-评价代理人支持 MCP 使用案件和可能属于IG代理人的代理人扩展。

<details class="mcp-en"><summary>英文对照</summary><p>- Evaluation of agent-backed MCP use cases and of a possible Agents Extension, which belongs to the Agents IG.</p></details>

### 相关团体

- 传输工作组——交货和订购担保取决于传输能力;召回语义必须贯穿 stdio , Streamable HTTP ，以及未来的传输。

[传输工作组章程](/mcp/zh/community/working-groups/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Transports WG — delivery and ordering guarantees depend on transport capabilities; callback semantics must be coherent across stdio, Streamable HTTP, and future transports.</p></details>

- IG代理——代理-工具、远程代理和主管/副代理模式取决于任务和任务完成通知。 IG提供使用大小写和要求，这个工作组拥有协议表面。

[智能体兴趣组章程](/mcp/zh/community/interest-groups/agents)

<details class="mcp-en"><summary>英文对照</summary><p>- Agents IG — agent-as-tool, remote-agent, and supervisor/sub-agent patterns depend on Tasks and on task completion notifications. The IG provides use cases and requirements, and this WG owns the protocol surface.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 克莱尔·利古里<br><small>Clare Liguori</small> | 亚马逊网络服务<br><small>Amazon Web Services</small> | @clareliguori<br>[@clareliguori](https://github.com/clareliguori) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 彼得·亚历山大(英语：Peter Alexander)<br><small>Peter Alexander</small> | - | @poita<br>[@poita](https://github.com/poita) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 卢嘉昌<br><small>Luca Chang</small> | 亚马逊网络服务<br><small>Amazon Web Services</small> | @LucaButBoring<br>[@LucaButBoring](https://github.com/LucaButBoring) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 凯蒂·麦卡弗里<br><small>Caitie McCaffrey</small> | 微软<br><small>Microsoft</small> | @CaitieM20<br>[@CaitieM20](https://github.com/CaitieM20) | 初次<br><small>Initial</small> |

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
| 克莱尔·利古里<br><small>Clare Liguori</small> | 亚马逊网络服务<br><small>Amazon Web Services</small> | @clareliguori<br>[@clareliguori](https://github.com/clareliguori) |  | 铅<br><small>Lead</small> |
| 彼得·亚历山大(英语：Peter Alexander)<br><small>Peter Alexander</small> | - | @poita<br>[@poita](https://github.com/poita) |  | 铅<br><small>Lead</small> |
| 卢嘉昌<br><small>Luca Chang</small> | 亚马逊网络服务<br><small>Amazon Web Services</small> | @LucaButBoring<br>[@LucaButBoring](https://github.com/LucaButBoring) |  | 铅<br><small>Lead</small> |
| 凯蒂·麦卡弗里<br><small>Caitie McCaffrey</small> | 微软<br><small>Microsoft</small> | @CaitieM20<br>[@CaitieM20](https://github.com/CaitieM20) |  | 铅<br><small>Lead</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周活动<br><small>Weekly</small> | 30分钟<br><small>30 min</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

会议在会议上发表。

[meet.modelcontextprotocol.io](https://meet.modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>Meetings are published at meet.modelcontextprotocol.io.</p></details>

## 资源

- 孵化存储器：模型文本protocol/实验-ext-intergers-events

[参考链接](https://github.com/modelcontextprotocol/experimental-ext-triggers-events)

<details class="mcp-en"><summary>英文对照</summary><p>- Incubation repository: modelcontextprotocol/experimental-ext-triggers-events</p></details>

- 任务扩展寄存器：模式文本protocol/ext-tasks

[modelcontextprotocol/ext-tasks](https://github.com/modelcontextprotocol/ext-tasks)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks extension repository: modelcontextprotocol/ext-tasks</p></details>

- 任务规范： SEP - 2663: 任务扩展

[SEP-2663 · 任务扩展](/mcp/zh/sep-2663)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks specification: SEP-2663: Tasks Extension</p></details>

- 事件扩展存储器：模型文本protocol/ext-events

[参考链接](https://github.com/modelcontextprotocol/ext-events)

<details class="mcp-en"><summary>英文对照</summary><p>- Events extension repository: modelcontextprotocol/ext-events</p></details>

- 事件规范： SEP - 3415:事件扩展

[SEP-3415 · 事件扩展](/mcp/zh/sep-3415)

<details class="mcp-en"><summary>英文对照</summary><p>- Events specification: SEP-3415: Events Extension</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| 任务稳定和核心协议促进<br><small>Tasks stabilization and core protocol promotion</small> | 执行中<br><small>In Progress</small> |  | @LucaButBoring<br>[@LucaButBoring](https://github.com/LucaButBoring) |
| SEP -3415:事件扩展<br><small>SEP-3415: Events Extension</small><br>[SEP-3415 · 事件扩展](/mcp/zh/sep-3415) | 定稿<br><small>Final</small> |  | @poita<br>[@poita](https://github.com/poita) |
| 一级SDKs参考执行<br><small>Reference implementation in Tier-1 SDKs</small> | — | 4月底(4月底)<br><small>End April</small> | TBD |

### 成功标准

- 任务根据执行反馈得到完全稳定，并从扩展到核心 MCP 协议得到推广。

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks is fully stabilized based on implementation feedback and promoted from an extension into the core MCP protocol.</p></details>

- 解决或明确解决阻碍任务稳定化的生命周期模糊不清和合规差距。

<details class="mcp-en"><summary>英文对照</summary><p>- Lifecycle ambiguities and conformance gaps that block Tasks stabilization are resolved or explicitly dispositioned.</p></details>

- 被接受 SEP 定义触发/召回机制及其订阅生命周期。

<details class="mcp-en"><summary>英文对照</summary><p>- An accepted SEP defining the trigger/callback mechanism and its subscription lifecycle.</p></details>

-至少两个一级SDK的参考执行。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference implementations in at least two Tier-1 SDKs.</p></details>

——新原始人遵义测试覆盖。

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance test coverage for the new primitives.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-03-24 | 初始章程(作为触发和事件工作组)<br><small>Initial charter (as the Triggers and Events WG)</small> |
| 2026-10-16 | 改名为任务与事件工作组。 任务范围及其线索从特工工作组移到这里。<br><small>Renamed to Tasks and Events WG. Tasks scope and its leads moved here from the Agents WG.</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
