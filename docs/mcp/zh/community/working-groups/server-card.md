---
title: "服务器卡片工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 服务器卡片工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/server-card.mdx)

> Server Card Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 服务器卡工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Server Card Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

服务器卡工作组的存在是为了定义通过共同的发现机制促进发现和使用 MCP 服务器的机制，并指导如何将这一点纳入围绕发现的更广泛的AI标准化努力。 具体而言，WG将定义何为 MCP 服务器卡，服务器卡必须遵循的标准化文档格式，以及客户如何为给定服务器发现服务器卡。

<details class="mcp-en"><summary>英文对照</summary><p>The Server Card Working Group exists to define mechanisms that facilitate discovery and usage of MCP servers via common discovery mechanisms, and to provide guidance on how this fits into broader AI standardization efforts around discovery. Concretely, the WG will define what constitutes an MCP Server Card, the standardized document format a Server Card must follow, and how clients discover a Server Card for a given server.</p></details>

## 适用范围

### 范围

- 规范工作： SEPs 或扩展定义何为 MCP 服务器卡和服务器卡文档的具体格式。

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: SEPs or extensions defining what constitutes an MCP Server Card and the specific format of the Server Card document.</p></details>

- 发现机制：如何发现 MCP 服务器卡文档的规范(众所周知的URL，资源化发现等).

<details class="mcp-en"><summary>英文对照</summary><p>- Discovery Mechanism: Specification of how an MCP Server Card document is discovered (well-known URL, resource-based discovery, etc.).</p></details>

- 跨生态系统协调：向AI卡工作推荐如何与 MCP 服务器卡互动。

[AI Card](https://github.com/Agent-Card/ai-card)

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Ecosystem Coordination: A recommendation to the AI Card effort on how to interact with MCP Server Cards.</p></details>

-文件：关于服务器卡的编写和消费的规范和指南。

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: Specification sections and guidance covering Server Card authoring and consumption.</p></details>

### 范围外

- 改变 MCP 初始化握手或传输层。

<details class="mcp-en"><summary>英文对照</summary><p>- Changes to the MCP initialization handshake or transport layer.</p></details>

- 通用 MCP 服务器登记或目录(由登记工作组拥有)。

<details class="mcp-en"><summary>英文对照</summary><p>- A general-purpose MCP server registry or catalog (owned by the Registry WG).</p></details>

- 服务器卡内容的国际化，直到 MCP - 广i18n方法被定义。

<details class="mcp-en"><summary>英文对照</summary><p>- Internationalization of Server Card content until an MCP-wide i18n approach is defined.</p></details>

### 相关团体

- 登记工作组——服务器卡格式应尽可能接近 `server.json` 的子集;需要进行协调以避免分歧。

<details class="mcp-en"><summary>英文对照</summary><p>- Registry WG — Server Card format should stay as close as possible to a subset of &#96;server.json&#96;; coordination required to avoid divergence.</p></details>

- AI Card 努力(外部)——持续讨论AI Catalog是否以及如何直接链接到一个 MCP 服务器卡。

<details class="mcp-en"><summary>英文对照</summary><p>- AI Card effort (external) — ongoing discussion on whether and how an AI Catalog can link directly to an MCP Server Card.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 大卫·索里亚·帕拉<br><small>David Soria Parra</small> | 炭疽<br><small>Anthropic</small> | @dsp-ant<br>[@dsp-ant](https://github.com/dsp-ant) | 6个月(2026年8月14日结束)<br><small>6 months (ends Aug 14, 2026)</small> |
| 铅<br><small>Lead</small> | 萨姆·莫罗鼓<br><small>Sam Morrow Drums</small> | GitHub | @SamMorrowDrums<br>[@SamMorrowDrums](https://github.com/SamMorrowDrums) | 6个月(2026年8月14日结束)<br><small>6 months (ends Aug 14, 2026)</small> |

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
| 大卫·索里亚·帕拉<br><small>David Soria Parra</small> | 炭疽<br><small>Anthropic</small> | @dsp-ant<br>[@dsp-ant](https://github.com/dsp-ant) |  | 铅<br><small>Lead</small> |
| 萨姆·莫罗鼓<br><small>Sam Morrow Drums</small> | GitHub | @SamMorrowDrums<br>[@SamMorrowDrums](https://github.com/SamMorrowDrums) |  | 铅<br><small>Lead</small> |
| 塔达斯·安塔纳维修斯<br><small>Tadas Antanavicius</small> |  | @tadasant<br>[@tadasant](https://github.com/tadasant) |  | 工作组成员<br><small>WG Member</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周活动<br><small>Weekly</small> | 60分钟<br><small>60 min</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

解析器：\# server- card- wg

[\#server-card-wg](https://discord.com/channels/1358869848138059966/1399986204405141534)

<details class="mcp-en"><summary>英文对照</summary><p>Discord: #server-card-wg</p></details>

## 资源

- 实验扩展存储器：模型文本protocol/实验-ext-server-card

[参考链接](https://github.com/modelcontextprotocol/experimental-ext-server-card)

<details class="mcp-en"><summary>英文对照</summary><p>- Experimental extension repository: modelcontextprotocol/experimental-ext-server-card</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| SEP -2127: MCP 服务器卡<br><small>SEP-2127: MCP Server Cards</small><br>[SEP-2127: MCP Server Cards](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2127) | 草案<br><small>Draft</small> | 3月底( 3月底)<br><small>End March</small> | @dsp-ant |
| 一级SDKs参考执行<br><small>Reference implementation in Tier-1 SDKs</small> | — | 4月底(4月底)<br><small>End April</small> | TBD |

### 成功标准

- 核心维护者接受的光谱更改。

<details class="mcp-en"><summary>英文对照</summary><p>- Spec changes accepted by Core Maintainers.</p></details>

- 已有SDK执行程序。

<details class="mcp-en"><summary>英文对照</summary><p>- SDK implementations available.</p></details>

- 执行建议的实际客户。

<details class="mcp-en"><summary>英文对照</summary><p>- Real-world clients with reach implementing the proposal.</p></details>

- 能够执行提案的真人世界服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Real-world servers with reach implementing the proposal.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-03-26 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
