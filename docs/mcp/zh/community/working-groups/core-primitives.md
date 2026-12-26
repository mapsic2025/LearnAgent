---
title: "核心原语工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 核心原语工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/core-primitives.mdx)

> Core Primitives Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 核心先行工作组宪章。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Core Primitives Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

核心原始人工作组协调改进 MCP 核心原始人的提案。 路线图将小组命名为 " 改进的初级项目 " 优先领域。 目前该组关注工具结果：其形状，稳定性，以及受众。

[项目路线图](/mcp/zh/development/roadmap)

<details class="mcp-en"><summary>英文对照</summary><p>The Core Primitives Working Group coordinates proposals that improve MCP's core primitives. The roadmap names the group under its Improved Primitives priority area. The group currently focuses on tool results: their shape, their stability, and their audience.</p></details>

## 适用范围

### 范围

该小组目前侧重于工具成果方面的三个问题：

<details class="mcp-en"><summary>英文对照</summary><p>The group currently focuses on three problems with tool results:</p></details>

- 工具结果形状：结果合同将格式和受众混合到 `content` 、 `structuredContent` 、 `outputSchema` ，受众说明、规范、扩展和主机文件对如何处理结果提供了相互矛盾的指导。 作品涵盖独立于格式的明确结果选择和路由，以及客户在生成代码前可以发现的返回类型。 问题说明正在以核心原始文件-wg\#2审查。

[core-primitives-wg\#2](https://github.com/modelcontextprotocol/core-primitives-wg/pull/2)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool result shape: The result contract mixes format and audience across &#96;content&#96;, &#96;structuredContent&#96;, &#96;outputSchema&#96;, and audience annotations, and specifications, extensions, and host documentation give conflicting guidance on how results are handled. The work covers explicit result selection and routing that is independent of format, and return types that clients can discover before generating code. The problem statement is under review in core-primitives-wg#2.</p></details>

- 工具结果稳定性：客户实施对工具结果类型没有稳定性保障。 同样的工具和投入可以产生不同的结果计划，包括调用、时间和客户。 工作涉及一种结果类型的稳定性意味着什么，客户可以比较和标定该类型的特征，以及如何对兼容和打破的变换方案进行分类和表示。

<details class="mcp-en"><summary>英文对照</summary><p>- Tool result stability: Client implementations have no stability guarantee for tool result types. The same tool and inputs can yield different result schemas across calls, across time, and across clients. The work covers what stability means for a result type, an identity for that type that clients can compare and pin, and how compatible and breaking schema changes are classified and signalled.</p></details>

- 工具结果受众： `content` 和 `structuredContent` 编码一个结果的格式，并离开其目的地。 模型，程序代码，一个 MCP App视图，用户可以各自需要来自同一调用的不同数据。 工作内容包括使受众与结果合同中的格式不同。

<details class="mcp-en"><summary>英文对照</summary><p>- Tool result audience: &#96;content&#96; and &#96;structuredContent&#96; encode a result's format and leave its destination open. The model, programmatic code, an MCP App view, and the user can each need different data from the same call. The work covers keeping audience distinct from format in the result contract.</p></details>

路线图还给组分配了原始的注释：决定内容注释是否适用于工具结果和资源，或者如果内容说明不有用，则被弃用。

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>The roadmap also assigns primitive annotations to the group: deciding whether content annotations apply to tool results and resources, or are deprecated if they are not useful.</p></details>

路线图将优先区域的其他部分留给小组界定。

<details class="mcp-en"><summary>英文对照</summary><p>The roadmap leaves the rest of the priority area open for the group to define.</p></details>

### 范围外

- 逐步发现：由逐步披露工作组处理。

[渐进式披露工作组章程](/mcp/zh/community/working-groups/progressive-disclosure)

<details class="mcp-en"><summary>英文对照</summary><p>- Progressive discovery: Handled by the Progressive Disclosure WG.</p></details>

### 相关团体

- 渐进披露工作组：处理渐进发现，即客户学习服务器工具和资源的同一优先领域的路线图项目。

[渐进式披露工作组章程](/mcp/zh/community/working-groups/progressive-disclosure)

<details class="mcp-en"><summary>英文对照</summary><p>- Progressive Disclosure WG: Handles progressive discovery, the roadmap item in the same priority area on clients learning a server's tools and resources as they need them.</p></details>

-文件上传WG:路线图将其工作放在范围化的文件操作和类似文件系统的资源语义上，放在同一个优先区域。

[文件上传工作组章程](/mcp/zh/community/working-groups/file-uploads)

<details class="mcp-en"><summary>英文对照</summary><p>- File Uploads WG: The roadmap places its work on scoped file operations and filesystem-like resource semantics in the same priority area.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 库蒂斯·范·根特<br><small>Kurtis Van Gent</small> | 谷歌( G)<br><small>Google</small> | @kurtisvg<br>[@kurtisvg](https://github.com/kurtisvg) | 待定<br><small>To be confirmed</small> |
| 铅<br><small>Lead</small> | 大卫·索里亚·帕拉<br><small>David Soria Parra</small> | 炭疽<br><small>Anthropic</small> | @dsp-ant<br>[@dsp-ant](https://github.com/dsp-ant) | 待定<br><small>To be confirmed</small> |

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

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周活动<br><small>Weekly</small> | 60分钟<br><small>60 minutes</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

会议在社区日历上列出。

[community calendar](https://meet.modelcontextprotocol.io/tag/core-primitives-wg)

<details class="mcp-en"><summary>英文对照</summary><p>Meetings are listed on the community calendar.</p></details>

库：模型contextprotocol/core-primitives-wg. 库中：用于设计，使用

[参考链接](https://github.com/modelcontextprotocol/core-primitives-wg)

<details class="mcp-en"><summary>英文对照</summary><p>Repository: modelcontextprotocol/core-primitives-wg.</p></details>

迪斯科德： `#core-primitives-wg` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>Discord: &#96;#core-primitives-wg&#96;.</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| 工具结果形状<br><small>Tool result shape</small> | 问题说明获得批准<br><small>Problem statement approved</small> | 待定<br><small>To be confirmed</small> | 库蒂斯·范·根特<br><small>Kurtis Van Gent</small> |
| 工具结果稳定性<br><small>Tool result stability</small> | 征求反馈意见的问题说明<br><small>Problem statement seeking feedback</small> | 待定<br><small>To be confirmed</small> | 大卫·索里亚·帕拉<br><small>David Soria Parra</small> |
| 工具结果受众<br><small>Tool result audience</small> | 待定<br><small>To be confirmed</small> | 待定<br><small>To be confirmed</small> | 待定<br><small>To be confirmed</small> |

提案是在核心-原始-wg存储库中拟定的。

[core-primitives-wg repository](https://github.com/modelcontextprotocol/core-primitives-wg)

<details class="mcp-en"><summary>英文对照</summary><p>Proposals are developed in the core-primitives-wg repository.</p></details>

### 成功标准

由引证所定。

<details class="mcp-en"><summary>英文对照</summary><p>To be defined by the leads.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-11-11 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
