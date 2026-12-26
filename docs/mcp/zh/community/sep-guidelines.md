---
title: "SEP 编写指南"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# SEP 编写指南

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/sep-guidelines.mdx)

> SEP Guidelines
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

当要求规范改进建议和程序时，从拉动请求到最后请求都遵循建议。

<details class="mcp-en"><summary>英文对照</summary><p>When a Specification Enhancement Proposal is required and the procedure a proposal follows from pull request to Final.</p></details>

规范增强建议( SEP )是一份设计文件，其中具体指明了一个特征或过程，并解释了其原理。 其作者负责建立共识，并记录不同意见。

<details class="mcp-en"><summary>英文对照</summary><p>A Specification Enhancement Proposal (SEP) is a design document that specifies a feature or process and explains its rationale. Its author is responsible for building consensus and recording dissenting opinions.</p></details>

SEP 进程的改变需要一个进程 SEP .

<details class="mcp-en"><summary>英文对照</summary><p>Changes to the SEP process require a Process SEP.</p></details>

## 当您需要一个 SEP

写一个 SEP ，用于：

<details class="mcp-en"><summary>英文对照</summary><p>Write a SEP for:</p></details>

- 新的、更改的或删除的协议特征或方法(新的RPC方法，如 `tools/execute` ，新的能力谈判领域，改为传输)

<details class="mcp-en"><summary>英文对照</summary><p>- A new, changed or removed protocol feature or method (a new RPC method such as &#96;tools/execute&#96;, a new capability negotiation field, a change to a transport)</p></details>

- 任何不向后兼容的更改

<details class="mcp-en"><summary>英文对照</summary><p>- Any change that is not backward compatible</p></details>

- 更改消息格式或计划结构

<details class="mcp-en"><summary>英文对照</summary><p>- A change to message formats or schema structure</p></details>

-在核心规范之外支持一项互操作性公约

<details class="mcp-en"><summary>英文对照</summary><p>- An interoperability convention supported outside the core specification</p></details>

- 治理或进程变革

<details class="mcp-en"><summary>英文对照</summary><p>- A governance or process change</p></details>

- 任何有争议的或有几种可能的设计，例如改变授权方式

<details class="mcp-en"><summary>英文对照</summary><p>- Anything controversial or with several plausible designs, such as a change to how authorization works</p></details>

错误修正，澄清，编辑修改，现有特性的新例，不改变行为的计划修正，测试在普通的拉力请求中进行。 对治理文件本身的修正遵循的是修正程序，而不是这一程序。 若不决断先问于异色。

[治理与项目管理](/mcp/zh/community/governance) · [社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Bug fixes, clarifications, editorial changes, new examples for existing features, schema fixes that do not change behavior, and tests go in an ordinary pull request. Amendments to the governance document itself follow the amendment procedure, not this process. If unsure, ask in Discord first.</p></details>

## SEP 类型

- 标准跟踪：在核心规范之外支持的一个新的协议特征或执行，或互操作性标准。

<details class="mcp-en"><summary>英文对照</summary><p>- Standards Track: a new protocol feature or implementation, or an interoperability standard supported outside the core specification.</p></details>

- 信息：社区设计问题或指导，没有新的特点。

<details class="mcp-en"><summary>英文对照</summary><p>- Informational: a design issue or guidance for the community, with no new feature.</p></details>

- 过程：一个围绕 MCP 的过程，或改为一个。

<details class="mcp-en"><summary>英文对照</summary><p>- Process: a process surrounding MCP, or a change to one.</p></details>

- 扩展音轨：协议扩展。 其接受的审查和接受程度与标准轨道相同。 被接受的扩展音轨 SEP 将扩展音轨移动到Beta，第二则将其移动到Stable(各阶段的扩展寿命周期参见).

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Extensions Track: a protocol extension. It receives the same review and acceptance as Standards Track. An accepted Extensions Track SEP moves the extension to Beta, and a second one moves it to Stable (see Extension Lifecycle for the stages).</p></details>

## 在你写之前

A SEP 在正式审查之前需要工作组或核心维护者小组的赞助(见赞助者)。 大多数建议从一个工作组开始。

[Sponsors](https://modelcontextprotocol.io/community/sep-guidelines#sponsors)

<details class="mcp-en"><summary>英文对照</summary><p>A SEP needs sponsorship from a working group or the Core Maintainer group before formal review (see Sponsors). Most proposals start with a working group.</p></details>

为了获得工作组的赞助：

<details class="mcp-en"><summary>英文对照</summary><p>To get a working group's sponsorship:</p></details>

1. 检查该想法是否符合路线图当前的重点。 SEPs 其优先区域外面临更长的排队时间和更高的栏(参见 SEP 优先级).

[项目路线图](/mcp/zh/development/roadmap)

<details class="mcp-en"><summary>英文对照</summary><p>1. Check whether the idea fits the current focus on the roadmap. SEPs outside its priority areas face a longer queue and a higher bar (see SEP Prioritization).</p></details>

2. 将这一想法带到涵盖该地区的工作组，在其Discord频道或会议上(见加入一个小组)。 利益集团可以帮助先设定问题框架，而工作组则赞助 SEP .

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>2. Bring the idea to the working group that covers the area, in its Discord channel or at a meeting (see Joining a group). An interest group can help frame the problem first, and a working group sponsors the SEP.</p></details>

3. 在工作组中达成共识，然后起草一个工作组希望提出的提案 SEP 。 读取设计原理，先在形状允许的地方尝试作为扩展，并建造符合原型要求的原型。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups) · [sponsor](https://modelcontextprotocol.io/community/sep-guidelines#sponsors) · [设计原则](/mcp/zh/community/design-principles) · [扩展概览](/mcp/zh/extensions/overview) · [Prototype Requirements](https://modelcontextprotocol.io/community/sep-guidelines#prototype-requirements)

<details class="mcp-en"><summary>英文对照</summary><p>3. Reach consensus in the working group, then draft a SEP that the group wants to sponsor. Read the design principles, try the idea as an extension first where its shape allows, and build a prototype that meets the Prototype Requirements.</p></details>

4. 工作组将 SEP 提交核心维护者，通过工作流程进行审查。

[Workflow](https://modelcontextprotocol.io/community/sep-guidelines#workflow)

<details class="mcp-en"><summary>英文对照</summary><p>4. The working group brings the SEP to the Core Maintainers for review through the Workflow.</p></details>

如果利益集团涵盖这一领域，而工作组没有这样做，利益集团可以通过组建集团进程为这一想法成立一个工作组，该工作组则发起 SEP 。 这是利益集团拥有的地区的正常路径。 如果没有工作组或利益集团负责这一领域，则建议通过组建一个工作组的进程设立一个新的工作组。 在Discord上的一个线程 `#general` 可以帮助寻找人加入一个新的工作组。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>If an interest group covers the area and no working group does, the interest group can start a working group for the idea through the forming a group process, and that working group sponsors the SEP. This is the normal path for areas an interest group owns. If no working or interest group covers the area, propose a new working group through the forming a group process. A thread in &#96;#general&#96; on Discord can help find people to join a new working group.</p></details>

## 工作流程

*mermaid*

<pre v-pre><code>flowchart TD&#10;    Idea["Idea"]&#10;    DraftPR["Draft pull request&lt;br/&gt;(not yet in the SEP process)"]&#10;    Draft["draft status&lt;br/&gt;(pull request ready for review)"]&#10;    Dormant["dormant"]&#10;    Withdrawn["withdrawn"]&#10;    InReview["in-review"]&#10;    Decision{"Core Maintainers decide"}&#10;    Accepted["accepted"]&#10;    Rejected["rejected"]&#10;    Final["final"]&#10;    Superseded["superseded"]&#10;&#10;    Idea --&gt;|"Developed in the open,&lt;br/&gt;no sponsor yet"| DraftPR&#10;    Idea --&gt;|"Working group or Core Maintainers&lt;br/&gt;agree to sponsor"| Draft&#10;    DraftPR --&gt;|"Working group or Core Maintainers&lt;br/&gt;agree to sponsor"| Draft&#10;    DraftPR --&gt;|"180 days without a sponsor"| Dormant&#10;    Dormant --&gt;|"Sponsor found, PR reopened"| Draft&#10;    Draft --&gt; Withdrawn&#10;    Draft --&gt;|"Sponsor sets in-review"| InReview&#10;    InReview --&gt; Decision&#10;    Decision --&gt; Accepted&#10;    Decision --&gt; Rejected&#10;    Decision --&gt;|"Returned with feedback"| Draft&#10;    Accepted --&gt;|"Specification text, reference implementation&lt;br/&gt;and conformance test complete"| Final&#10;    Final --&gt;|"Replaced by a newer SEP"| Superseded</code></pre>

1. 抄 `seps/TEMPLATE.md` 至 `seps/0000-<slug>.md` 并填。

[seps/TEMPLATE.md](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/seps/TEMPLATE.md)

<details class="mcp-en"><summary>英文对照</summary><p>1. Copy &#96;seps/TEMPLATE.md&#96; to &#96;seps/0000-&lt;slug&gt;.md&#96; and fill it in.</p></details>

2. 打开一个针对规范存储器的拉动请求，标题为 `sep: <description>` ，如 `sep: propose task cancellation` ，遵循拉动请求标题准则。 非 `modelcontextprotocol` GitHub 组织成员的作者要求工作组的线索或发起人打开拉力请求，并命名为作者。

[specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol) · [pull request title guidelines](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/CONTRIBUTING.md#pull-request-titles) · [sponsor](https://modelcontextprotocol.io/community/sep-guidelines#sponsors)

<details class="mcp-en"><summary>英文对照</summary><p>2. Open a pull request against the specification repository, titled &#96;sep: &lt;description&gt;&#96; as in &#96;sep: propose task cancellation&#96;, following the pull request title guidelines. Authors who are not members of the &#96;modelcontextprotocol&#96; GitHub organization ask the working group's leads or the sponsor to open the pull request and name them as the author.</p></details>

3. SEP 号是PR号。 重命名文件(PR\#1850 becomes `seps/1850-<slug>.md` )，更新头，运行 `npm run generate:seps` ，或 `check:seps` CI 任务失败。 将拉动请求重命名为 `sep(SEP-1850): <description>` . 后续承诺就够了，没有修正或强行推进。 后来关于这个 SEP 的拉动请求，保留 `SEP-1850` 作为描述中的范围和与之的链接。

<details class="mcp-en"><summary>英文对照</summary><p>3. The SEP number is the PR number. Rename the file (PR #1850 becomes &#96;seps/1850-&lt;slug&gt;.md&#96;), update the header, and run &#96;npm run generate:seps&#96;, or the &#96;check:seps&#96; CI job fails. Rename the pull request to &#96;sep(SEP-1850): &lt;description&gt;&#96;. A follow-up commit is enough, with no amend or force-push. Later pull requests about this SEP keep &#96;SEP-1850&#96; as their scope and link to it in the description.</p></details>

4. 在工作组或核心维护者同意赞助 SEP 之前，它保留一个拉动请求草案。 一项拉动请求草案是公开拟订一项提案。 它尚未进入 SEP 进程， SEP 中的 `Status` 头保持未定， `wg-support-needed` 标签标注了它。

<details class="mcp-en"><summary>英文对照</summary><p>4. Until a working group or the Core Maintainers agree to sponsor the SEP, it stays a draft pull request. A draft pull request is for developing a proposal in the open. It is not yet in the SEP process, the &#96;Status&#96; header in the SEP stays unset, and the &#96;wg-support-needed&#96; label marks it.</p></details>

5. 一旦一个团体同意赞助 SEP ，拉力请求就被标记为准备接受审查。 `Sponsor` 标题中标出代表赞助团体行事的人，那个人设置 `draft` . 审查在公关评论中进行。

[sponsor](https://modelcontextprotocol.io/community/sep-guidelines#sponsors)

<details class="mcp-en"><summary>英文对照</summary><p>5. Once a group has agreed to sponsor the SEP, the pull request is marked ready for review. The &#96;Sponsor&#96; header names the person who acts on the sponsoring group's behalf, and that person sets &#96;draft&#96;. Review takes place in PR comments.</p></details>

6. SEP 准备好后，发起人将验证赞助决定和之前的讨论在拉力请求描述中被链接，然后设定 `in-review` . WG 牵头或赞助核心维护者将其提交至 SEP 审查队列。 发行管理者在发行周期的审查窗口中安排审查。 提案人和提案人可提出提案。

[SEP review queue](https://voting.modelcontextprotocol.io/p/seps) · [发布周期](/mcp/zh/community/release-cycle)

<details class="mcp-en"><summary>英文对照</summary><p>6. When the SEP is ready, the sponsor verifies that the sponsorship decision and prior discussion are linked in the pull request description, then sets &#96;in-review&#96;. The WG Lead or sponsoring Core Maintainer submits it to the SEP review queue. Release managers schedule reviews during the release cycle's review window. The author and sponsor may present the proposal.</p></details>

7. 核心维护者决定接受审查和接受。 主办方在PR和 SEP 标题上记录结果， `accepted` 或 `rejected` .

[Review and acceptance](https://modelcontextprotocol.io/community/sep-guidelines#review-and-acceptance)

<details class="mcp-en"><summary>英文对照</summary><p>7. Core Maintainers decide under Review and acceptance. The sponsor records the outcome, &#96;accepted&#96; or &#96;rejected&#96;, on the PR and in the SEP header.</p></details>

8. 对于一个被接受的 SEP ，作者添加到同一个PR:规范的旁白， `schema.ts` 带有再生成输出的更改(见Conformation.md)，一个更改日志条目，以及任何需要的文档编辑(对于一个贬损，在贬损特性下的四处编辑). 参考执行在其所居住的地点完成：SDK分支，叉或独立的寄存器(见Prototype Requists). 对于一个标准轨迹 SEP ，具有可观测协议行为，符合情景和 `sep-NNNN.yaml` 被合并(参见Conformance Test Requiredment). 最终决定不需要SDK执行。

[CONTRIBUTING.md](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/CONTRIBUTING.md#schema-changes) · [功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [Prototype Requirements](https://modelcontextprotocol.io/community/sep-guidelines#prototype-requirements) · [Conformance Test Requirement](https://modelcontextprotocol.io/community/sep-guidelines#conformance-test-requirement)

<details class="mcp-en"><summary>英文对照</summary><p>8. For an accepted SEP, the author adds to the same PR: the specification prose, the &#96;schema.ts&#96; changes with regenerated output (see CONTRIBUTING.md), a changelog entry, and any required documentation edits (for a deprecation, the four edits under Deprecating a Feature). The reference implementation is completed where it lives: an SDK branch, a fork or a standalone repository (see Prototype Requirements). For a Standards Track SEP with observable protocol behavior, the conformance scenario and &#96;sep-NNNN.yaml&#96; are merged (see Conformance Test Requirement). SDK implementations are not required for Final.</p></details>

9. 赞助商验证这些文物和成套 `final` . 公关随后合并。

<details class="mcp-en"><summary>英文对照</summary><p>9. The sponsor verifies these artifacts and sets &#96;final&#96;. The PR is then merged.</p></details>

8 `Status` 值，在 SEP 指数上也定义了：

[规范改进提案（SEP）](/mcp/zh/sep-index)

<details class="mcp-en"><summary>英文对照</summary><p>The eight &#96;Status&#96; values, also defined on the SEP index:</p></details>

| 状态<br><small>Status</small> | 含义<br><small>Meaning</small> | 设定<br><small>Set by</small> |
| --- | --- | --- |
| `draft` | 是否有提案国，拉动请求准备就绪，供审查，在公共关系评论中接受非正式审查<br><small>Has a sponsor, pull request ready for review, under informal review in PR comments</small> | 提案支持人<br><small>Sponsor</small> |
| `in-review` | SEP 评审队列或正式审查的核心维护者议程<br><small>In the SEP review queue or on the Core Maintainer agenda for formal review</small> | 提案支持人<br><small>Sponsor</small> |
| `accepted` | 核准，等待规范文本、参考执行和遵守<br><small>Approved, awaiting specification text, reference implementation and conformance</small> | 发起人，在核心维护者决定之后<br><small>Sponsor, after the Core Maintainer decision</small> |
| `rejected` | 核心维护者减少<br><small>Declined by Core Maintainers</small> | 发起人，在核心维护者决定之后<br><small>Sponsor, after the Core Maintainer decision</small> |
| `withdrawn` | 提交人撤回<br><small>Withdrawn by the author</small> | 作者或提案国<br><small>Author or sponsor</small> |
| `final` | 所有文物都完成，公关合并<br><small>All artifacts complete and the PR merged</small> | 提案支持人<br><small>Sponsor</small> |
| `superseded` | 由较新的 SEP 取代<br><small>Replaced by a newer SEP</small> | 提案支持人<br><small>Sponsor</small> |
| `dormant` | 180天后，任何赞助者，公关关闭，不得恢复活动<br><small>No sponsor after 180 days, PR closed, may be revived</small> | 核心维护者<br><small>Core Maintainers</small> |

A SEP 在180天后无赞助商的标注 `dormant` ，其PR关闭。 Dormant不被拒绝：通过找到赞助商并重新打开公关，恢复休眠状态 SEP ，公关恢复了公关状态，公关恢复为 `draft` .

<details class="mcp-en"><summary>英文对照</summary><p>A SEP that has no sponsor after 180 days is marked &#96;dormant&#96; and its PR is closed. Dormant is not rejected: a dormant SEP is revived by finding a sponsor and reopening the PR, which returns it to &#96;draft&#96;.</p></details>

## 发起人

由工作组赞助a SEP 。 核心维护者也可以赞助一个。 两种途径都导致相同的审查要求和相同的接受要求。

<details class="mcp-en"><summary>英文对照</summary><p>A working group sponsors a SEP. The Core Maintainers can also sponsor one. Both paths lead to the same review and the same acceptance requirements.</p></details>

-工作组赞助：范围为 SEP 的工作组通过其决策过程予以核准。 「撰写之前」介绍工作组如何成为一项 SEP 的支持方。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups) · [Before you write](https://modelcontextprotocol.io/community/sep-guidelines#before-you-write)

<details class="mcp-en"><summary>英文对照</summary><p>- Working group sponsorship: the working group whose scope the SEP falls in approves it through its decision-making process. Before you write covers how a working group comes to sponsor a SEP.</p></details>

- 核心维护者赞助：核心维护者同意赞助 SEP 并指定一个核心维护者代表他们。 无需另行的工作组批准，指定的核心维护者会征求有关工作组的意见。 注意此路径是例外。 一般来说，核心维护者不会赞助 SEPs . 通常的情况是，一个直接来自核心维护者的提案。

<details class="mcp-en"><summary>英文对照</summary><p>- Core Maintainer sponsorship: the Core Maintainers agree to sponsor the SEP and designate a Core Maintainer to represent them. No separate working group approval is required, and the designated Core Maintainer consults the relevant working groups. Note that this path is the exception. In general Core Maintainers will not sponsor SEPs. The usual case is a proposal that comes from the Core Maintainers directly.</p></details>

`Sponsor` 标题中将代表赞助集团行事的维护者或核心维护者命名为 `Name (@handle), on behalf of the Transports Working Group` 或 `Name (@handle), on behalf of the Core Maintainers` . 合格的工作组牵头人可以担任工作组的这一职务。 对于核心维护者，指定的核心维护者会这样做。 本页其余部分称此人为赞助人。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;Sponsor&#96; header names the Maintainer or Core Maintainer who acts on the sponsoring group's behalf, as in &#96;Name (@handle), on behalf of the Transports Working Group&#96; or &#96;Name (@handle), on behalf of the Core Maintainers&#96;. A qualified WG Lead may fill this role for a working group. For the Core Maintainers, the designated Core Maintainer does. The rest of this page calls this person the sponsor.</p></details>

发起人负责 SEP 的状态和标签，并跟踪其执行情况。 提案人审查提案和要求修改，向作者介绍，提交核心维护者审查，核实最终文物，并对工作流程进行每处状况变化。 覆盖 SEP 文件中的 `Status` 字段，属于规范，以及匹配的PR标签，用于过滤。 赞助商没有写到分支的权限，通过作者设置了字段。 作者不编辑 `Status` 或自己标注。 他们问赞助商。

[Workflow](https://modelcontextprotocol.io/community/sep-guidelines#workflow)

<details class="mcp-en"><summary>英文对照</summary><p>The sponsor is responsible for the SEP's status and labels and for tracking its implementation. The sponsor reviews the proposal and requests changes, presents it with the author, brings it to the Core Maintainers for review, verifies the Final artifacts, and makes every status change in the Workflow. That covers the &#96;Status&#96; field in the SEP file, which is canonical, and the matching PR label, which is for filtering. A sponsor without write access to the branch sets the field through the author. Authors do not edit &#96;Status&#96; or labels themselves. They ask their sponsor.</p></details>

发起人组，发起人和作者负责推进 SEP . 当作者无法打开寄存器上的拉动请求时，工作组的线索之一或赞助方打开拉动请求并给作者取名。 SEP 照常从拉力请求中编号。

<details class="mcp-en"><summary>英文对照</summary><p>The sponsoring group, the sponsor and the author are responsible for moving the SEP forward. When the author cannot open pull requests on the repository, one of the working group's leads or the sponsor opens the pull request and names the author. The SEP is numbered from that pull request as usual.</p></details>

WG铅也可以在领导之下进行分解和关闭内距 SEPs ，但需向核心维护者上诉。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>A WG Lead may also triage and close in-scope SEPs under Leadership, subject to appeal to Core Maintainers.</p></details>

## 原型要求

A SEP 需要工作原型才能被接受：在官方SDK中作为分支或叉子执行，对关键力学概念的独立证明，进行拟议行为的集成测试，或者参考服务器或客户端。 原型应显示核心功能如所述发挥作用，API设计实用，具有人工工程学，表面边缘案例和实施问题，可由审查人员从包含的设置指令中运行。 单是Pseudicode，或者说没有代码的设计文件是不够的。 生产质量不要求。

<details class="mcp-en"><summary>英文对照</summary><p>A SEP needs a working prototype before it can be accepted: an implementation in an official SDK as a branch or fork, a standalone proof of concept of the key mechanics, integration tests that exercise the proposed behavior, or a reference server or client. The prototype should show that the core functionality works as described and that the API design is practical and ergonomic, surface edge cases and implementation problems, and be runnable by reviewers from included setup instructions. Pseudocode alone, or a design document without code, is not sufficient. Production quality is not required.</p></details>

## 审查和接受

核心维护者在发布周期的审查窗口中审查 `in-review` SEPs ，从发布前6个月到软冻结日。 发行管理人员在每次会议前两周公布议程和提案。 审查考虑了工作原型、对生态系统的惠益 MCP 、社区支持和共识，并符合路线图和设计原则。

[发布周期](/mcp/zh/community/release-cycle) · [项目路线图](/mcp/zh/development/roadmap) · [设计原则](/mcp/zh/community/design-principles)

<details class="mcp-en"><summary>英文对照</summary><p>Core Maintainers review &#96;in-review&#96; SEPs during the release cycle's review window, from 6 months before release until the soft freeze date. Release managers publish the agenda and proposal links 2 weeks before each meeting. Review considers the working prototype, benefit to the MCP ecosystem, community support and consensus, and fit with the roadmap and design principles.</p></details>

发布管理者通过路线图调整命令 SEP 审查队列，然后在每条建议准备审查的日期前完成。

[发布周期](/mcp/zh/community/release-cycle)

<details class="mcp-en"><summary>英文对照</summary><p>Release managers order the SEP review queue by roadmap alignment and then by the date each proposal became ready for review.</p></details>

介绍结束后，提案国开启了七节计时日的录音投票，并将记录与 SEP PR链接。 接受要求超过半数的"核心维护者"投赞成票。 投票时间为所有7天，必须在软冻结日期前结束。

<details class="mcp-en"><summary>英文对照</summary><p>After the presentation, the sponsor opens a recorded seven-calendar-day vote and links the record from the SEP PR. Acceptance requires more than half of the Core Maintainers to vote in favor. The vote stays open for all seven days and must conclude before the soft freeze date.</p></details>

发起人记录了计票，决定，理由，以及PR和 SEP 审查排行榜的后续工作。 如果超过半数的Core维护者投票反对一个 SEP ，则标注 `rejected` ，不以目前的形式前进。 作者可以根据反馈修改提案，并重新提交审查。 既未达到阈值的提案返回 `draft` 进行修改或稍后审查。

<details class="mcp-en"><summary>英文对照</summary><p>The sponsor records the tally, decision, rationale, and follow-up on the PR and in the SEP review queue. If more than half of the Core Maintainers vote against a SEP, it is marked &#96;rejected&#96; and does not move forward in its current form. The author can revise the proposal based on the feedback and resubmit it for review. A proposal that reaches neither threshold returns to &#96;draft&#96; for revision or later review.</p></details>

所有现任核心维护者，包括首席维护者，均有资格投票。 荣誉会员不是。 投票记录列出合格选民名单和正在表决的修订案。 弃权和缺席不等于赞成票，出席会议的大多数维护者本身是不够的。

<details class="mcp-en"><summary>英文对照</summary><p>All current Core Maintainers, including Lead Maintainers, are eligible to vote. Emeritus members are not. The voting record lists the eligible voters and the revision being voted on. Abstentions and absences do not count as votes in favor, and a majority of the maintainers attending a meeting is not sufficient on its own.</p></details>

如果提案在表决期间发生重大变化，则重新进行审查，对先前修订案的投票不会延期。 在审查窗口关闭前无法结束的表决推迟到下一个窗口进行。

<details class="mcp-en"><summary>英文对照</summary><p>If the proposal changes materially during the vote, it returns to review, and votes cast for the earlier revision do not carry over. A vote that cannot conclude before the review window closes is deferred to the next window.</p></details>

领队维护者保留其现有权威。 修正治理的提案还必须符合治理修正程序的更严格要求。

[治理与项目管理](/mcp/zh/community/governance)

<details class="mcp-en"><summary>英文对照</summary><p>Lead Maintainers keep their existing authority. A proposal that amends governance also has to meet the stricter requirements of the governance amendment procedure.</p></details>

## 符合要求

引入或修改可观察到的协议行为的标准跟踪 SEP 无法达到 `final` ，除非符合性寄存器具备：

[conformance repository](https://github.com/modelcontextprotocol/conformance)

<details class="mcp-en"><summary>英文对照</summary><p>A Standards Track SEP that introduces or modifies observable protocol behavior cannot reach &#96;final&#96; until the conformance repository has:</p></details>

- 一种与 SEP 号标记的情景，针对寄存器的草稿 spec-version标签。

<details class="mcp-en"><summary>英文对照</summary><p>- A scenario tagged with the SEP number, targeting the repository's draft spec-version tag.</p></details>

- 追踪文件 `sep-NNNN.yaml` ，将 SEP 规范部分中的每 必须 , 不得 , 应该 和 不应 绘图到一个检查ID或有文件证明的排除，其中的排除是框架漏洞的追踪问题。

<details class="mcp-en"><summary>英文对照</summary><p>- A traceability file, &#96;sep-NNNN.yaml&#96;, mapping every MUST, MUST NOT, SHOULD and SHOULD NOT in the SEP's Specification section to a check ID or to a documented exclusion, with a tracking issue where the exclusion is a framework gap.</p></details>

- 与 SEP 参考执行相左的情景。

<details class="mcp-en"><summary>英文对照</summary><p>- The scenario passing against the SEP's reference implementation.</p></details>

流程 SEPs ，信息 SEPs ，以及标准轨迹 SEPs 没有可观察到的协议行为(文件澄清，计划说明不改变验证，执行加固建议)，则免责。

<details class="mcp-en"><summary>英文对照</summary><p>Process SEPs, Informational SEPs, and Standards Track SEPs with no observable protocol behavior (documentation clarifications, schema annotations that do not change validation, implementation-hardening recommendations) are exempt.</p></details>

任何人都可以写下这个情景： SEP 作者，SDK维护者，或任何其他贡献者。 主办方确认其存在，且 `sep-NNNN.yaml` 涵盖每个规范声明，合规存储库的维护者审查情景PR技术正确性。 在鼓励而非要求核心维护者审查之前写入该设想。 SEP -2484定义了可追溯性格式和争议过程。

[SEP-2484](https://modelcontextprotocol.io/seps/2484)

<details class="mcp-en"><summary>英文对照</summary><p>Anyone may write the scenario: the SEP author, an SDK maintainer, or any other contributor. The sponsor confirms that it exists and that &#96;sep-NNNN.yaml&#96; covers every normative statement, and the conformance repository's maintainers review the scenario PR for technical correctness. Writing the scenario before Core Maintainer review is encouraged, not required. SEP-2484 defines the traceability format and the dispute process.</p></details>

## 决定之后

拒绝的 SEP 可以根据记录的反馈进行修改，并重新提交，或与竞争对手 SEP 进行回答。

<details class="mcp-en"><summary>英文对照</summary><p>A rejected SEP may be revised against the recorded feedback and resubmitted, or answered with a competing SEP.</p></details>

在最终决定前，在 SEP 的公关上提出问题。 A Final SEP 是一份被接受的设计的冻结记录。 说明中如果此后的规范有分歧，则说明：报告问题作为问题，而不是编辑到 SEP 。

<details class="mcp-en"><summary>英文对照</summary><p>Before Final, raise problems on the SEP's PR. A Final SEP is a frozen record of the design as accepted. Where the specification has since diverged, the specification governs: report problems as issues against it, not as edits to the SEP.</p></details>

A SEP 应提交人的要求撤回。 作者或赞助商设定 `withdrawn` . A SEP 取代一个较早的，在标题中带有 `Supersedes:` 行，而早期的 SEP 设 `superseded` .

<details class="mcp-en"><summary>英文对照</summary><p>A SEP is withdrawn at the author's request. The author or the sponsor sets &#96;withdrawn&#96;. A SEP that replaces an earlier one carries a &#96;Supersedes:&#96; line in its header, and the earlier SEP is set &#96;superseded&#96;.</p></details>

SEP 当原作者不再有时间或无法联系时，所有权可以转给新作者。 原作者如果愿意，仍作为共同作者继续工作。 不同意提交人的指示不是转移的理由。 写一个竞争 SEP 代替。

<details class="mcp-en"><summary>英文对照</summary><p>Ownership of a SEP may pass to a new author when the original author no longer has time for it or cannot be reached. The original author stays on as co-author if they wish. Disagreement with the author's direction is not grounds for transfer. Write a competing SEP instead.</p></details>

## 模板和工具

SEP 文件在 `seps/` 中直播，每个文件的git历史是提案的记录。 `seps/TEMPLATE.md` 给出了结构：序言，然后是摘要，动机，规范，理由，向后兼容性，安全影响和参考执行。 "文摘"约200个字。 动机不足本身就是拒绝的理由。 规范必须足够详细，以便独立、可互操作的执行。 在理由说明中，记录考虑的备选办法、提出的反对意见和协商一致的证据。 向后兼容性在 SEP 引入不相容时是强制性的，并说明了其严重程度和迁移路径。 安全影响得到明确阐述，包括不存在安全影响的情况。

[seps/](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/main/seps) · [seps/TEMPLATE.md](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/seps/TEMPLATE.md)

<details class="mcp-en"><summary>英文对照</summary><p>SEP files live in &#96;seps/&#96;, and each file's git history is the record of the proposal. &#96;seps/TEMPLATE.md&#96; gives the structure: a preamble, then Abstract, Motivation, Specification, Rationale, Backward Compatibility, Security Implications and Reference Implementation. The Abstract is about 200 words. Insufficient Motivation is by itself grounds for rejection. The Specification must be detailed enough for independent, interoperable implementations. In the Rationale, record the alternatives considered, the objections raised and the evidence of consensus. Backward Compatibility is mandatory whenever the SEP introduces an incompatibility, and states its severity and the migration path. Security Implications are stated explicitly, including when there are none.</p></details>

`npm run generate:seps` 使文件成为 `docs/seps/` , `npm run check:seps` 验证提供的文件页是时尚的。 例如，见 SEP -2567，最近的最后标准轨 SEP 。

[SEP-2567](https://modelcontextprotocol.io/seps/2567)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;npm run generate:seps&#96; renders the files into &#96;docs/seps/&#96;, and &#96;npm run check:seps&#96; verifies that the rendered pages are current. For a worked example, see SEP-2567, a recent Final Standards Track SEP.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
