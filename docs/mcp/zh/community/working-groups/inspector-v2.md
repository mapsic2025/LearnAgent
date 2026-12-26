---
title: "Inspector V2 工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# Inspector V2 工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/inspector-v2.mdx)

> Inspector V2 Working Group Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

Inspector V2工作组宪章，一个 模型上下文协议 社区工作组。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the Inspector V2 Working Group, a Working Group of the Model Context Protocol community.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

Inspector V2工作组正在建设 Inspector V2，一个新的基于网络的 MCP 检查员，从地面重新设计，以保持可维护性和可靠性。 该组提供共享 Inspector 核心架构，可以最大限度地实现代码在Web,CLI,TUI的实现再利用，同时提供综合测试设备。 这项工作需要交叉维护者的合作，因为它跨越UI，协议工具，测试今天没有单一维护者拥有的基础设施。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector V2 Working Group is building Inspector V2, a new web-based MCP inspector redesigned from the ground up for maintainability and reliability. The group delivers a shared Inspector Core architecture that maximizes code reuse across Web, CLI, and TUI implementations, together with a comprehensive testing apparatus. This effort requires cross-maintainer collaboration because it spans UI, protocol tooling, and test infrastructure that no single maintainer owns today.</p></details>

## 适用范围

### 范围

- `modelcontextprotocol/inspector` 存储器，包括：

<details class="mcp-en"><summary>英文对照</summary><p>- The &#96;modelcontextprotocol/inspector&#96; repository, including:</p></details>

- Inspector Core——一种新的共享码架构，为所有人提供共同的 MCP 和协议接口 Inspector 前端。

<details class="mcp-en"><summary>英文对照</summary><p>- Inspector Core — a new shared-code architecture that provides common MCP and protocol interfaces for all Inspector front-ends.</p></details>

- Web Inspector UI——基于浏览器的检查员建在曼汀和 TypeScript 上。

<details class="mcp-en"><summary>英文对照</summary><p>- Web Inspector UI — browser-based inspector built on Mantine and TypeScript.</p></details>

-CLI Inspector — 命令行接口共享 Inspector Core.

<details class="mcp-en"><summary>英文对照</summary><p>- CLI Inspector — command-line interface sharing Inspector Core.</p></details>

-TUI Inspector ——终端UI共享 Inspector Core.

<details class="mcp-en"><summary>英文对照</summary><p>- TUI Inspector — terminal UI sharing Inspector Core.</p></details>

- 测试设备——在所有表面共享测试带、固定装置和集成测试 Inspector 。

<details class="mcp-en"><summary>英文对照</summary><p>- Testing apparatus — shared test harnesses, fixtures, and integration tests across all Inspector surfaces.</p></details>

- 现有 Inspector 在 `main` 上弃用和迁移到 `v1.x` 个维护分支。

<details class="mcp-en"><summary>英文对照</summary><p>- Deprecation and migration of the existing Inspector on &#96;main&#96; to a &#96;v1.x&#96; maintenance branch.</p></details>

-通过 MCP TypeScript SDK V2 内部 Inspector 核心一旦可用。

<details class="mcp-en"><summary>英文对照</summary><p>- Adoption of MCP TypeScript SDK V2 inside Inspector Core once available.</p></details>

### 范围外

- 核心 MCP 规范。

<details class="mcp-en"><summary>英文对照</summary><p>- The core MCP specification.</p></details>

- MCP SDK维护( TypeScript , Python )，或任何其他语言 SDK.

<details class="mcp-en"><summary>英文对照</summary><p>- MCP SDK maintenance (TypeScript, Python, or any other language SDK).</p></details>

- MCP 服务器执行。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP server implementations.</p></details>

### 相关团体

- SDK WG— Inspector Core 消耗 TypeScript SDK; SDK V2 的采用需要协调。

<details class="mcp-en"><summary>英文对照</summary><p>- SDK WG — Inspector Core consumes the TypeScript SDK; coordination required for SDK V2 adoption.</p></details>

- MCP Apps WG——围绕客户端/应用人机学和检查工作流程共享表面积。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps WG — shared surface area around client/app ergonomics and inspection workflows.</p></details>

- 授权 IG——在连接到受保护服务器时由 Inspector 行使认证流量。

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization IG — authentication flows exercised by Inspector when connecting to protected servers.</p></details>

- 注册工作组——发现和元数据表面 Inspector 向用户展示。

<details class="mcp-en"><summary>英文对照</summary><p>- Registry WG — discovery and metadata surfaces that Inspector presents to users.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| WG 铅<br><small>WG Lead</small> | 克利夫霍尔<br><small>Cliff Hall</small> | 未来尺度<br><small>Futurescale</small> | @cliffhall<br>[@cliffhall](https://github.com/cliffhall) | 正在进行<br><small>Ongoing</small> |
| WG 铅<br><small>WG Lead</small> | 奥拉·洪格福德<br><small>Ola Hungerford</small> | 诺德斯特罗姆<br><small>Nordstrom</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) | 正在进行<br><small>Ongoing</small> |
| WG 铅<br><small>WG Lead</small> | 鲍勃·迪金森<br><small>Bob Dickinson</small> | TeamSpark.ai | @BobDickinson<br>[@BobDickinson](https://github.com/BobDickinson) | 正在进行<br><small>Ongoing</small> |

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
| 克利夫霍尔<br><small>Cliff Hall</small> | 未来尺度<br><small>Futurescale</small> | @cliffhall<br>[@cliffhall](https://github.com/cliffhall) | 海燕鱼<br><small>seaofarrows</small> | 维护者<br><small>Maintainer</small> |
| 奥拉·洪格福德<br><small>Ola Hungerford</small> | 诺德斯特罗姆<br><small>Nordstrom</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) | 奥拉塞沃<br><small>olaservo</small> | 维护者<br><small>Maintainer</small> |
| 鲍勃·迪金森<br><small>Bob Dickinson</small> | TeamSpark.ai | @BobDickinson<br>[@BobDickinson](https://github.com/BobDickinson) | 3号<br><small>rddthree</small> | 维护者<br><small>Maintainer</small> |
| 南托宾<br><small>Tobin South</small> | 炭疽<br><small>Anthropic</small> | @tobinsouth<br>[@tobinsouth](https://github.com/tobinsouth) | 南图宾<br><small>tobinsouth</small> | 成员<br><small>Member</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周三11:00美国/纽约<br><small>Weekly, Wednesdays 11:00 America/New_York</small> | 60分钟<br><small>60 minutes</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

会议在会议举行。 根据目前的 MCP 会议政策，至少提前7天公布议程。 会议说明将发表在会议记录—— Inspector `modelcontextprotocol/modelcontextprotocol` 存放处的V2工作组讨论类别。

[参考链接](https://meet.modelcontextprotocol.io/tag/inspector-v2-wg) · [参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/categories/meeting-notes-inspector-v2-wg)

<details class="mcp-en"><summary>英文对照</summary><p>Meetings are held at meet.modelcontextprotocol.io/tag/inspector-v2-wg. Agendas are posted at least 7 days in advance per current MCP meeting policy. Meeting notes are published to the Meeting Notes — Inspector V2 WG discussion category in the &#96;modelcontextprotocol/modelcontextprotocol&#96; repository.</p></details>

通讯渠道

<details class="mcp-en"><summary>英文对照</summary><p>Communication channels</p></details>

-主频道： `#inspector-v2-wg` 在 MCP Discord上。

<details class="mcp-en"><summary>英文对照</summary><p>- Primary channel: &#96;#inspector-v2-wg&#96; on the MCP Discord.</p></details>

- Async讨论： GitHub 讨论 `modelcontextprotocol/inspector` .

<details class="mcp-en"><summary>英文对照</summary><p>- Async discussion: GitHub Discussions in &#96;modelcontextprotocol/inspector&#96;.</p></details>

- 季度更新：张贴在工作组 GitHub 讨论类别上。

<details class="mcp-en"><summary>英文对照</summary><p>- Quarterly updates: posted to the WG's GitHub Discussions category.</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 工作项目<br><small>Work Item</small> | 状态<br><small>Status</small> | 拥有者<br><small>Owner(s)</small> |
| --- | --- | --- |
| Web Inspector UI(Mantine / TypeScript )——具有真 MCP /Core接口的哑组件<br><small>Web Inspector UI (Mantine / TypeScript) — dumb components with real MCP/Core interfaces</small> | 执行中<br><small>In Progress</small> | 奥拉·霍格福德克里夫·霍尔<br><small>Cliff Hall, Ola Hungerford</small> |
| Inspector 核心共享代码架构<br><small>Inspector Core shared-code architecture</small> | 执行中<br><small>In Progress</small> | 鲍勃·迪金森<br><small>Bob Dickinson</small> |
| CLI Inspector 和 TUI Inspector (中文(简体) ).<br><small>CLI Inspector and TUI Inspector</small> | 执行中<br><small>In Progress</small> | 鲍勃·迪金森<br><small>Bob Dickinson</small> |
| `main` 上现有 Inspector 迁移到 `v1.x` 维护分支<br><small>Migration of existing Inspector on main to v1.x maintenance branch</small> | 规划<br><small>Planning</small> | WG 铅<br><small>WG Leads</small> |
| 测试仪器跨越核心、网络、CLI和TUI<br><small>Testing apparatus across Core, Web, CLI, and TUI</small> | 规划<br><small>Planning</small> | WG 铅<br><small>WG Leads</small> |
| Inspector 核心通过 MCP TypeScript SDK V2<br><small>Inspector Core adoption of MCP TypeScript SDK V2</small> | 被封禁(由TS SDK工作组提出)<br><small>Blocked (gated by TS SDK WG)</small> | 鲍勃·迪金森<br><small>Bob Dickinson</small> |

### 成功标准

1. Q1的结束——Web UI完成"dumb"组件连接到真实 MCP / Inspector 核心接口。

<details class="mcp-en"><summary>英文对照</summary><p>1. End of Q1 — Web UI complete with "dumb" components wired to real MCP/Inspector Core interfaces.</p></details>

2. Q1结束—— Inspector 核心架构最终确定。

<details class="mcp-en"><summary>英文对照</summary><p>2. End of Q1 — Inspector Core architecture finalized.</p></details>

3. Q2的结束—— Inspector Core合并为 `v2/main` ，并与Web UI进行工作端对端。

<details class="mcp-en"><summary>英文对照</summary><p>3. End of Q2 — Inspector Core merged to &#96;v2/main&#96; and working end-to-end with the Web UI.</p></details>

4. Q2的结束——CLI和TUI的检查员合并为 `v2/main` ，工作端对端与 Inspector Core.

<details class="mcp-en"><summary>英文对照</summary><p>4. End of Q2 — CLI and TUI Inspectors merged to &#96;v2/main&#96; and working end-to-end with Inspector Core.</p></details>

5. Q2的结束—— `main` 上的"存在" Inspector 移到 `v1.x` 分支，正式弃用。

<details class="mcp-en"><summary>英文对照</summary><p>5. End of Q2 — Existing Inspector on &#96;main&#96; moved to the &#96;v1.x&#96; branch and officially deprecated.</p></details>

6. Q2的结束——新 Inspector 家族(Web,CLI,TUI)出版并普遍提供。

<details class="mcp-en"><summary>英文对照</summary><p>6. End of Q2 — New Inspector family (Web, CLI, TUI) published and generally available.</p></details>

7. Q3的结束— Inspector Core运行在 MCP TypeScript SDK V2(由 TypeScript SDK WG的交货时间表来表示).

<details class="mcp-en"><summary>英文对照</summary><p>7. End of Q3 — Inspector Core running on MCP TypeScript SDK V2 (gated by the TypeScript SDK WG's delivery schedule).</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> | 作者<br><small>Author</small> |
| --- | --- | --- |
| 2026-04-11 | 为 SEP -2149合规而通过的初步章程。<br><small>Initial charter adopted for SEP-2149 compliance.</small> | 克利夫厅(联合领衔)<br><small>Cliff Hall (Co-Lead)</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
