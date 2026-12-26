---
title: "通过 MCP 提供技能的工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 通过 MCP 提供技能的工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/skills-over-mcp.mdx)

> Skills Over MCP Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 技能超越 MCP 工作组宪章。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Skills Over MCP Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

"技能over" MCP 工作组定义了"代理技能"——对代理工作流程的丰富，结构化的说明——是如何通过 MCP 发现，分发，消耗的。 主办应用程序中的本土技能支持显示需求强劲，该小组从关于 SEP - 2076— Agent Swills as a First-Class MCP 的讨论中崛起，这引起了关于现有 MCP 原始人是否足够或哪些公约可以标准化的公开问题。 该工作组生产规范扩展、参考执行和协调文物，因为解决方案触及协议的规范、登记计划、SDK执行和客户端行为。

[参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2076)

<details class="mcp-en"><summary>英文对照</summary><p>The Skills Over MCP Working Group defines how "agent skills" — rich, structured instructions for agent workflows — are discovered, distributed, and consumed through MCP. Native skills support in host applications demonstrates strong demand, and the group emerged from discussion on SEP-2076 — Agent Skills as a First-Class MCP Primitive, which raised open questions about whether existing MCP primitives suffice or what conventions to standardize. The WG produces specification extensions, reference implementations, and coordination artifacts because solutions touch the protocol spec, registry schema, SDK implementations, and client behavior.</p></details>

SEP - 2640— 技能扩展为最终。 该工作组维持模型文本protocol/ext-skilling中的正式技能扩展( `io.modelcontextprotocol/skills` ). 目前的工作重点是执行支助、互操作性和已公布的扩展的演变。

[SEP-2640 · 技能扩展](/mcp/zh/sep-2640) · [技能扩展](/mcp/zh/extensions/skills/overview) · [参考链接](https://github.com/modelcontextprotocol/ext-skills)

<details class="mcp-en"><summary>英文对照</summary><p>SEP-2640 — Skills Extension is Final. The WG maintains the official Skills extension (&#96;io.modelcontextprotocol/skills&#96;) in modelcontextprotocol/ext-skills. Current work focuses on implementation support, interoperability, and evolution of the published extension.</p></details>

## 适用范围

### 范围

规范工作：维持和演变技能扩展，在决定日志中跟踪变化;通过 SEP 进程提出相关的核心协议修改

[decision log](https://github.com/modelcontextprotocol/ext-skills/blob/main/docs/decisions.md)

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: Maintain and evolve the Skills extension, with changes tracked in the decision log; propose related core protocol changes through the SEP process</p></details>

- 参考实施：SDK组件和参考服务器，展示技能发现和消费模式

<details class="mcp-en"><summary>英文对照</summary><p>- Reference Implementations: SDK components and reference servers demonstrating skill discovery and consumption patterns</p></details>

- 跨部门关切：与登记工作组(技能发现/分配、登记计划变更)、代理IG(技能激活、服务器元数据消耗)、逐步披露工作组(逐步披露模式)协调， 和外部项目，包括代理技能谱(内容格式和著名的URI发现), FastMCP 和PydanticAI

[渐进式披露工作组章程](/mcp/zh/community/working-groups/progressive-disclosure) · [Agent Skills](https://agentskills.io/)

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Concerns: Coordination with Registry WG (skills discovery/distribution, registry schema changes), Agents IG (skill activation, server metadata consumption), Progressive Disclosure WG (progressive disclosure patterns), and external projects including the Agent Skills spec (content format and well-known URI discovery), FastMCP, and PydanticAI</p></details>

-文件：关于技能编写、发现和消费的规范部分和指南

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: Specification sections and guidance covering skill authoring, discovery, and consumption</p></details>

### 范围外

- 书记官处计划决定：Schema所有权属于书记官处工作组;该工作组提出要求，但并不拥有计划

<details class="mcp-en"><summary>英文对照</summary><p>- Registry schema decisions: Schema ownership belongs to the Registry WG; this WG contributes requirements but does not own the schema</p></details>

- 客户执行任务：我们可以记录模式，但不需要客户的具体行为

<details class="mcp-en"><summary>英文对照</summary><p>- Client implementation mandates: We can document patterns but not require specific client behavior</p></details>

- 插件/捆绑包装：可安装捆绑(技能+服务器+副剂+配置为单一文物)——按使用情况表面，但属于更广泛的包装工作

<details class="mcp-en"><summary>英文对照</summary><p>- Plugin/bundle packaging: Installable bundles (skills + servers + subagents + configuration as a single artifact) — surfaced by use cases but belongs to a broader packaging effort</p></details>

### 相关团体

- Agents IG - 代理如何消耗服务器元数据，技能激活

<details class="mcp-en"><summary>英文对照</summary><p>- Agents IG — How agents consume server metadata, skill activation</p></details>

- 登记工作组——技能发现/分配、登记计划变化

<details class="mcp-en"><summary>英文对照</summary><p>- Registry WG — Skills discovery/distribution, registry schema changes</p></details>

- 逐步披露工作组——逐步披露模式

[渐进式披露工作组章程](/mcp/zh/community/working-groups/progressive-disclosure)

<details class="mcp-en"><summary>英文对照</summary><p>- Progressive Disclosure WG — Progressive disclosure patterns</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 奥拉·洪格福德<br><small>Ola Hungerford</small> | Nordstrom / MCP 维护者<br><small>Nordstrom / MCP Maintainer</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 彼得·亚历山大(英语：Peter Alexander)<br><small>Peter Alexander</small> | 核心维护者<br><small>Core Maintainer</small> | @poita<br>[@poita](https://github.com/poita) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 萨姆哈夫·科塔里<br><small>Sambhav Kothari</small> | 彭博 / MCP 维护者<br><small>Bloomberg / MCP Maintainer</small> | @sambhav<br>[@sambhav](https://github.com/sambhav) | 初次<br><small>Initial</small> |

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
| 奥拉·洪格福德<br><small>Ola Hungerford</small> | Nordstrom / MCP 维护者<br><small>Nordstrom / MCP Maintainer</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) |  | 铅<br><small>Lead</small> |
| 彼得·亚历山大(英语：Peter Alexander)<br><small>Peter Alexander</small> | 核心维护者<br><small>Core Maintainer</small> | @poita<br>[@poita](https://github.com/poita) |  | 铅<br><small>Lead</small> |
| 萨姆哈夫·科塔里<br><small>Sambhav Kothari</small> | 彭博 / MCP 维护者<br><small>Bloomberg / MCP Maintainer</small> | @sambhav<br>[@sambhav](https://github.com/sambhav) |  | 铅<br><small>Lead</small> |
| 于义<br><small>Yu Yi</small> | 谷歌( G)<br><small>Google</small> | @erain<br>[@erain](https://github.com/erain) |  | 参加者<br><small>Participant</small> |
| 苏尼什·谢斯(英语：Sunish Sheth)<br><small>Sunish Sheth</small> | 数据砖<br><small>Databricks</small> | @sunishsheth2009<br>[@sunishsheth2009](https://github.com/sunishsheth2009) |  | 参加者<br><small>Participant</small> |
| 基思·阿·格罗夫斯(Keith A Groves)<br><small>Keith A Groves</small> | 贤<br><small>Hyix</small> | @keithagroves<br>[@keithagroves](https://github.com/keithagroves) |  | 参加者<br><small>Participant</small> |
| 佩德·霍尔德·佩德森(英语：Peder Holdgaard Pedersen).<br><small>Peder Holdgaard Pedersen</small> | Saxo Bank / MCP 维护者<br><small>Saxo Bank / MCP Maintainer</small> | @pederhp<br>[@pederhp](https://github.com/pederhp) |  | 参加者<br><small>Participant</small> |
| 萨姆·莫罗<br><small>Sam Morrow</small> | GitHub | @SamMorrowDrums<br>[@SamMorrowDrums](https://github.com/SamMorrowDrums) |  | 参加者<br><small>Participant</small> |
| 雅各布·麦克唐纳<br><small>Jacob MacDonald</small> | 谷歌( G)<br><small>Google</small> | @jakemac53<br>[@jakemac53](https://github.com/jakemac53) |  | 参加者<br><small>Participant</small> |
| 乔纳森·海夫纳<br><small>Jonathan Hefner</small> | 独立 / MCP 维护者<br><small>Independent / MCP Maintainer</small> | @jonathanhefner<br>[@jonathanhefner](https://github.com/jonathanhefner) |  | 参加者<br><small>Participant</small> |
| 卢嘉昌<br><small>Luca Chang</small> | AWS / MCP 维护者<br><small>AWS / MCP Maintainer</small> | @LucaButBoring<br>[@LucaButBoring](https://github.com/LucaButBoring) |  | 参加者<br><small>Participant</small> |
| 鲍勃·迪金森<br><small>Bob Dickinson</small> | TeamSpark.ai / MCP 维护者<br><small>TeamSpark.ai / MCP Maintainer</small> | @BobDickinson<br>[@BobDickinson](https://github.com/BobDickinson) |  | 参加者<br><small>Participant</small> |
| 拉多斯拉夫·季米特罗夫(签名)<br><small>Radoslav Dimitrov</small> | Stacklok / MCP 维护者<br><small>Stacklok / MCP Maintainer</small> | @rdimitrov<br>[@rdimitrov](https://github.com/rdimitrov) |  | 参加者<br><small>Participant</small> |
| 胡安·安东尼奥·奥索里奥<br><small>Juan Antonio Osorio</small> | 堆栈<br><small>Stacklok</small> | @JAORMX<br>[@JAORMX](https://github.com/JAORMX) |  | 参加者<br><small>Participant</small> |
| 卡西尔·奈克<br><small>Kaxil Naik</small> | 天文学家/阿帕奇气流PMC<br><small>Astronomer / Apache Airflow PMC</small> | @kaxil<br>[@kaxil](https://github.com/kaxil) |  | 参加者<br><small>Participant</small> |
| 克利夫霍尔<br><small>Cliff Hall</small> | 未来尺度<br><small>Futurescale</small> | @cliffhall<br>[@cliffhall](https://github.com/cliffhall) |  | 参加者<br><small>Participant</small> |
| 王豪玉，欧阳<br><small>Haoyu Wang</small> | 谷歌( G)<br><small>Google</small> | @helloeve<br>[@helloeve](https://github.com/helloeve) |  | 参加者<br><small>Participant</small> |
| 内特·巴贝蒂尼<br><small>Nate Barbettini</small> | Arcade.dev | @nbarbettini<br>[@nbarbettini](https://github.com/nbarbettini) |  | 参加者<br><small>Participant</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周(周日)<br><small>Weekly (Tuesdays)</small> | 60分钟<br><small>60 minutes</small> | 技术讨论、模式评价、提案审查;向所有与会者开放<br><small>Technical discussion, pattern evaluation, proposal review; open to all participants</small> |

默认开始时间是9: 00 AM太平洋。 有时可能提前安排会议，以便更好地适应非美国时区。

<details class="mcp-en"><summary>英文对照</summary><p>Default start time is 9:00 AM Pacific. Sessions may occasionally be scheduled earlier to better accommodate non-US time zones.</p></details>

会议在会议上发表。 议程按 MCP 会议政策提前公布。 向《会议说明》——技能超越》 MCP 工作组印发会议说明。

[meet.modelcontextprotocol.io](https://meet.modelcontextprotocol.io) · [参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/categories/meeting-notes-skills-over-mcp-wg)

<details class="mcp-en"><summary>英文对照</summary><p>Meetings are published at meet.modelcontextprotocol.io. Agendas are posted in advance per MCP meeting policy. Meeting notes are published to Meeting Notes — Skills Over MCP WG.</p></details>

解析：\#技能过Mcp-wg

[\#skills-over-mcp-wg](https://discord.com/channels/1358869848138059966/1464745826629976084)

<details class="mcp-en"><summary>英文对照</summary><p>Discord: #skills-over-mcp-wg</p></details>

## 资源

- 技能推广概况和最终 SEP - 2640

[技能扩展](/mcp/zh/extensions/skills/overview) · [SEP-2640 · 技能扩展](/mcp/zh/sep-2640)

<details class="mcp-en"><summary>英文对照</summary><p>- Skills extension overview and Final SEP-2640</p></details>

- 规范和工作组文件：示范文本protocol/ext-技能

[参考链接](https://github.com/modelcontextprotocol/ext-skills)

<details class="mcp-en"><summary>英文对照</summary><p>- Specification and WG documents: modelcontextprotocol/ext-skills</p></details>

- 执行和客户支持

[Implementations](https://github.com/modelcontextprotocol/ext-skills/blob/main/docs/implementations.md) · [扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>- Implementations and client support</p></details>

- 决策记录和存档设计工作

[Decision log](https://github.com/modelcontextprotocol/ext-skills/blob/main/docs/decisions.md) · [archived design work](https://github.com/modelcontextprotocol/ext-skills/tree/main/docs/archive)

<details class="mcp-en"><summary>英文对照</summary><p>- Decision log and archived design work</p></details>

## 交付成果和成功计量

### 已完成的里程碑

- SEP -2640是最终的，于2026年9月13日合并。

[SEP-2640 · 技能扩展](/mcp/zh/sep-2640)

<details class="mcp-en"><summary>英文对照</summary><p>- SEP-2640 is Final, merged on September 13, 2026.</p></details>

- 正式规范以特写技能发布，并附有网站概览。

[ext-skills](https://github.com/modelcontextprotocol/ext-skills/blob/main/specification/beta/skills.mdx) · [技能扩展](/mcp/zh/extensions/skills/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- The official specification is published in ext-skills, with a website overview.</p></details>

- 技能符合情况于2026年9月11日合并。

[Skills conformance scenarios](https://github.com/modelcontextprotocol/conformance/pull/330)

<details class="mcp-en"><summary>英文对照</summary><p>- Skills conformance scenarios were merged on September 11, 2026.</p></details>

### 目前的工作

跟踪建议、执行工作和协调临时技能问题，与执行过程中的SDK或客户问题挂钩。 业主、进步和优先次序由该章程而不是在本章程中加以维护。

[ext-skills issues](https://github.com/modelcontextprotocol/ext-skills/issues)

<details class="mcp-en"><summary>英文对照</summary><p>Track proposals, implementation work, and coordination in ext-skills issues, with links to SDK or client issues where the implementation lives. Owners, progress, and priorities are maintained there rather than in this charter.</p></details>

### 成功标准

- 规范：出版的基于资源的技能扩展——与最终实现 SEP - 2640.

<details class="mcp-en"><summary>英文对照</summary><p>- Specification: A published Resources-based Skills extension — achieved with Final SEP-2640.</p></details>

- 实施：通过适用符合情况实施SDK和主机实施。

<details class="mcp-en"><summary>英文对照</summary><p>- Implementation: SDK and host implementations that pass the applicable conformance scenarios.</p></details>

- 互操作性：独立 MCP 服务器和客户端，能持续发现和加载技能。

<details class="mcp-en"><summary>英文对照</summary><p>- Interoperability: Independent MCP servers and clients that discover and load skills consistently.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-09-15 | 添加@nbarbettini (Arcade.dev)作为参与者<br><small>Added @nbarbettini (Arcade.dev) as Participant</small> |
| 2026-04-25 | 链接 SEP - 2640 活动工作项目; 添加@helloeve (Google)作为参与者<br><small>Linked SEP-2640 in Active Work Items; added @helloeve (Google) as Participant</small> |
| 2026-04-16 | 从利息小组转换为工作组<br><small>Converted from Interest Group to Working Group</small> |
| 2026-04-14 | 初始章程(正式由实验-技能后期再培训README完成，在通过章程程序建立之前，该章程是事实上的章程 SEP -2149\]<br><small>Initial charter (formalized from experimental-ext-skills repo README, which served as the de facto charter before the charter process was established via SEP-2149)</small><br>[experimental-ext-skills](https://github.com/modelcontextprotocol/experimental-ext-skills) · [SEP-2149](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2149) |
| 2026-02-01 | IG 形成; 实验重现创建<br><small>IG formed; experimental repo created</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
