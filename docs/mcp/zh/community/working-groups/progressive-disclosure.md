---
title: "渐进式披露工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 渐进式披露工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/progressive-disclosure.mdx)

> Progressive Disclosure Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 渐进披露工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Progressive Disclosure Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

渐进披露工作组探讨了 MCP 如何组织协议所保持的单数以外的原始(工具、资源、提示、任务)，以及这种组织如何对 MCP 服务器和客户端都有利。 集团文件记录了客户端，服务器，网关的不同要求，支持不同组织战略的参考扩展，并将建议输入 SEP 进程，而不是及早选择单一的犬形图案。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>The Progressive Disclosure Working Group explores how MCP Primitives (Tools, Resources, Prompts, Tasks) might be organized, beyond the flat lists maintained by the protocol, and how such organization might benefit both MCP servers and clients. The group documents diverse requirements from clients, servers, and gateways, supports reference extensions of varied organization strategies, and feeds recommendations into the SEP process rather than picking a single canonical pattern early.</p></details>

## 适用范围

### 范围

- 收集要求：记录案件和制约因素

<details class="mcp-en"><summary>英文对照</summary><p>- Requirements gathering: documenting use cases and constraints</p></details>

- 模式探索：测试和评价各种办法

<details class="mcp-en"><summary>英文对照</summary><p>- Pattern exploration: testing and evaluating various approaches</p></details>

- 概念证明：维持一个共同的参考执行和实验结果库

<details class="mcp-en"><summary>英文对照</summary><p>- Proof of concepts: maintaining a shared repository of reference implementations and experimental findings</p></details>

### 范围外

- 核准规范更改：本工作组无权核准协议更改;建议贯穿 SEP 进程

<details class="mcp-en"><summary>英文对照</summary><p>- Approving spec changes: this WG does not have authority to approve protocol changes; recommendations flow through the SEP process</p></details>

- 执行任务：小组可以记录模式，但不能要求特定的客户端或服务器行为

<details class="mcp-en"><summary>英文对照</summary><p>- Implementation mandates: the group can document patterns but cannot require specific client or server behavior</p></details>

### 相关团体

- 工具说明 IG -基于注释的筛选和选择原始人与原始人如何组织和浮出水面

[工具注解兴趣组章程](/mcp/zh/community/interest-groups/tool-annotations)

<details class="mcp-en"><summary>英文对照</summary><p>- Tool Annotations IG - annotation-based filtering and selection of primitives intersects with how primitives are organized and surfaced</p></details>

- 技能Over MCP WG - 保持已公布的技能扩展;技能发现和逐步披露与分组重叠

[通过 MCP 提供技能的工作组章程](/mcp/zh/community/working-groups/skills-over-mcp) · [技能扩展](/mcp/zh/extensions/skills/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Skills Over MCP WG - maintains the published Skills extension; skill discovery and progressive disclosure overlap with grouping</p></details>

## 问题说明

MCP 的平面列表可以长而繁琐，以几个原因与之合作。 许多此类问题属于这一组的范围，但有些则不属于。

<details class="mcp-en"><summary>英文对照</summary><p>Flat lists of MCP primitives can be long and cumbersome to work with for several reasons. Many such problems are within the scope of this group, but some are not.</p></details>

范围

<details class="mcp-en"><summary>英文对照</summary><p>Within Scope</p></details>

- 上下文超载 -当装入 LLM 上下文时，原始列表会覆盖模型，导致混乱和选择不当

<details class="mcp-en"><summary>英文对照</summary><p>- Context overload - when loaded into the context of an LLM, a primitive list can overwhelm the model and lead to confusion and poor selection</p></details>

- 操作效率低下 -- -- 上下文的长清单消耗许多符物，增加了处理成本和反应延迟性

<details class="mcp-en"><summary>英文对照</summary><p>- Inefficient operations - long lists in the context consume many tokens, which increases processing cost and response latency</p></details>

- 开发者经验差 -- -- 原始人缺乏组织工具，使他们更难管理和保养

<details class="mcp-en"><summary>英文对照</summary><p>- Poor developer experience - the lack of organizational tools for primitives makes them harder to manage and maintain</p></details>

范围以外

<details class="mcp-en"><summary>英文对照</summary><p>Beyond Scope</p></details>

- 安全组织——根据客户的特权级别组织和披露原始信息是一个重要问题，但超出了这一群体的任务范围。

<details class="mcp-en"><summary>英文对照</summary><p>- Organization for security - organizing and disclosing primitives to clients based on their privilege level is an important problem but beyond this group's mandate</p></details>

- 组织 MCP 服务器 -- -- 服务器发现和登记计划决定属于登记工作组，技能分配要求由技能Over MCP 工作组提供

[注册表工作组章程](/mcp/zh/community/working-groups/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Organizing MCP servers - server discovery and registry schema decisions belong to the Registry WG, with skill-distribution requirements contributed by the Skills Over MCP WG</p></details>

## 目标

1. 记录要求和经验 -- -- 记录不同客户端、服务器和执行这些扩展的网关的不同要求。 我们不会试图尽早达成共识，而是根据现实世界经验的反馈记录权衡结果。

<details class="mcp-en"><summary>英文对照</summary><p>1. Documenting requirements and experiences - document diverse requirements for the different clients, servers, and gateways that implement these extensions. We will not try to find consensus early on, but aim to document the trade-offs based on feedback from real-world experience.</p></details>

2. 参考扩展 -许多可能的组织机制正在出现，选择一个规范模式可能为时过早。 不同的服务器正在采用类似的功能，但缺乏标准化限制了客户有效杠杆的能力。 这个小组将支持各种组织战略的参考扩展，例如分组、工具搜索、代码模式。

<details class="mcp-en"><summary>英文对照</summary><p>2. Reference extensions - many possible organization mechanisms are emerging, and it may be too early to select one canonical pattern. Different servers are implementing similar features, but the lack of standardization limits clients' ability to leverage them effectively. This group will support reference extensions of varied organization strategies, e.g., grouping, tool-search, code-mode.</p></details>

3. 宣传标准——请大型 MCP 服务器的开发者和维护者反馈，客户端从点名执行转向标准化扩展。

<details class="mcp-en"><summary>英文对照</summary><p>3. Evangelizing standards - invite feedback from developers and maintainers of large MCP servers and clients to migrate away from bespoke implementations toward standardized extensions.</p></details>

## 组织战略

每项战略的详细描述，包括前述艺术、实例和讨论联系，见方法。

[Approaches](https://github.com/modelcontextprotocol/progressive-disclosure-wg/blob/main/docs/approaches.md)

<details class="mcp-en"><summary>英文对照</summary><p>See Approaches for detailed descriptions of each strategy, including prior art, examples, and discussion links.</p></details>

## 工作小组原则

1. 文件讨论----工作组的目的是记录权衡和讨论，而不是规定具体执行。 首选 GitHub 讨论关于工作组寄存器的关于长条Discord线的讨论。 同步工作组的调用发出的会议说明也被上传到 GitHub 讨论，供今后参考。

<details class="mcp-en"><summary>英文对照</summary><p>1. Document discussions - the WG aims to document the trade-offs and discussions rather than dictate one specific implementation. Prefer GitHub Discussions on the WG repository over prolonged Discord threads. Meeting notes from synchronous WG calls are also uploaded to GitHub Discussions for future reference.</p></details>

2. 实验扩展——存储库内有不同方法的实验扩展。 应该 扩展支持至少 Python 和 TypeScript 执行，包括(1)端到端工作演示和(2)关于其他人如何融入的详细指示。

<details class="mcp-en"><summary>英文对照</summary><p>2. Experimental extensions - the repository houses experimental extensions for different approaches. Extensions SHOULD support at least Python and TypeScript implementations and include (1) end-to-end working demonstrations and (2) detailed instructions for how others can integrate with them.</p></details>

3. 从部署中得到的反馈 -- --工作组征求部署经验和用户对扩展的反馈，以优先安排特征开发和变化。

<details class="mcp-en"><summary>英文对照</summary><p>3. Feedback from deployments - the WG solicits deployment experiences and feedback from users of extensions to prioritize feature development and changes.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 主持人<br><small>Facilitator</small> | 塔潘·楚格<br><small>Tapan Chugh</small> | 华盛顿大学<br><small>University of Washington</small> | @chughtapan<br>[@chughtapan](https://github.com/chughtapan) | 初次<br><small>Initial</small> |
| 主持人<br><small>Facilitator</small> | 萨姆·莫罗<br><small>Sam Morrow</small> | GitHub | @SamMorrowDrums<br>[@SamMorrowDrums](https://github.com/SamMorrowDrums) | 初次<br><small>Initial</small> |
| 维护者<br><small>Maintainer</small> | 克利夫霍尔<br><small>Cliff Hall</small> | 未来尺度<br><small>Futurescale</small> | @cliffhall<br>[@cliffhall](https://github.com/cliffhall) | 初次<br><small>Initial</small> |
| 核心维护者<br><small>Core Maintainer</small> | 库蒂斯·范·根特<br><small>Kurtis Van Gent</small> | 谷歌( G)<br><small>Google</small> | @kurtisvg<br>[@kurtisvg](https://github.com/kurtisvg) | 初次<br><small>Initial</small> |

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
| 讨论情况<br><small>Discussion</small> | 每周活动<br><small>Weekly</small> | TBD | 要求的调整、方法审查、试验结论<br><small>Requirements alignment, approach review, experimental findings</small> |

会议在会议上发表。 向任何人开放。 加入 MCP 贡献者Discord上的\#进步-披露-wg频道。

[meet.modelcontextprotocol.io](https://meet.modelcontextprotocol.io/tag/progressive-disclosure-wg) · [\#progressive-disclosure-wg](https://discord.com/channels/1358869848138059966/1425903819186770064) · [社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Meetings are published at meet.modelcontextprotocol.io. Open to anyone. Join the #progressive-disclosure-wg channel on the MCP Contributors Discord.</p></details>

## 讨论议题

以下项目构成工作组目前的工作议程。 这份清单并非详尽无遗，随着工作组确定新的关注领域，将不断演变。

<details class="mcp-en"><summary>英文对照</summary><p>The following items form the WG's current work agenda. This list is not exhaustive and will evolve as the group identifies new areas of interest.</p></details>

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 冠军<br><small>Champion</small> | 页：1<br><small>Notes</small> |
| --- | --- | --- | --- |
| 需求调整<br><small>Requirements alignment</small> | 执行中<br><small>In Progress</small> | 所有主持人<br><small>All facilitators</small> | 审查办法，确定共同要求和差距<br><small>Review approaches, identify common requirements and gaps</small> |
| 实验结果回波部分<br><small>Experimental findings repo section</small> | 拟议数<br><small>Proposed</small> | TBD | 专门关于执行和评价结果的重新分发部分<br><small>Dedicated repo section for implementations and evaluation results</small> |
| MCP 《分组公约》v0.1<br><small>MCP Grouping Convention v0.1</small> | 拟议数<br><small>Proposed</small> | TBD | 原始人组的有文件记录的图案(非 spec)<br><small>Documented pattern (not spec) for grouping of primitives</small> |

## 生命周期

目前状况：积极探索

<details class="mcp-en"><summary>英文对照</summary><p>Current Status: Active Exploration</p></details>

### 退休标准

- 解决问题空间(订立公约，并入其他工作组)

<details class="mcp-en"><summary>英文对照</summary><p>- Problem space resolved (conventions established, absorbed into other WGs)</p></details>

- 参与不足，无法保持势头

<details class="mcp-en"><summary>英文对照</summary><p>- Insufficient participation to maintain momentum</p></details>

- 社区共识，认为分组不属于 MCP 协议范围

<details class="mcp-en"><summary>英文对照</summary><p>- Community consensus that grouping doesn't belong in MCP protocol scope</p></details>

## 交付成果和成功计量

### 成功标准

- 短期：就要求达成有文件记载的共识，评价现有办法

<details class="mcp-en"><summary>英文对照</summary><p>- Short-term: documented consensus on requirements and evaluation of existing approaches</p></details>

- 中期：明确建议(公约与议定书的延伸与两者)

<details class="mcp-en"><summary>英文对照</summary><p>- Medium-term: clear recommendation (convention vs. protocol extension vs. both)</p></details>

- 长期：跨 MCP 服务器和客户的互操作分组会议

<details class="mcp-en"><summary>英文对照</summary><p>- Long-term: interoperable grouping convention across MCP servers and clients</p></details>

## 资源

-工作组收回 -- -- 逐步披露工作组的孵化空间

[Working group repo](https://github.com/modelcontextprotocol/progressive-disclosure-wg)

<details class="mcp-en"><summary>英文对照</summary><p>- Working group repo - incubation space for the Progressive Disclosure Working Group</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-09-21 | 从初步分组改为逐步披露，从利益小组改为工作组(会议说明)<br><small>Renamed from Primitive Grouping to Progressive Disclosure and converted from Interest Group to Working Group (meeting notes)</small><br>[meeting notes](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/3375) |
| 2026-06-18 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
