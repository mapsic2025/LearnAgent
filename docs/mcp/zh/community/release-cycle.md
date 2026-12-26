---
title: "发布周期"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 发布周期

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/release-cycle.mdx)

> Release Cycle
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

发布里程碑和期限 SEP 作者和SDK维护者。

<details class="mcp-en"><summary>英文对照</summary><p>Release milestones and deadlines for SEP authors and SDK maintainers.</p></details>

MCP 规范发布每六个月发布一次，一般在3月和9月的最后星期二发布。

<details class="mcp-en"><summary>英文对照</summary><p>MCP specification releases are published every six months, generally on the last Tuesday of March and September.</p></details>

## 时间表

每一次发布周期为8个月。 下一次发行的规划在本期发行发布前两个月开始。 发行管理者在规划开始时在发行页上公布每期的具体里程碑日期。 里程碑间隔按日历月计算。

[贡献者成长路径](/mcp/zh/community/contributor-ladder) · [releases page](https://voting.modelcontextprotocol.io/p/releases)

<details class="mcp-en"><summary>英文对照</summary><p>Each release has an eight-month cycle. Planning for the next release starts 2 months before the current release is published. Release managers publish the exact milestone dates for each release on the releases page at the start of planning. Milestone intervals are measured in calendar months.</p></details>

规范版本使用 `YYYY-MM-DD` 格式的发布日期。

[YYYY-MM-DD format](https://modelcontextprotocol.io/docs/learn/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>Specification versions use the release date in &#96;YYYY-MM-DD&#96; format.</p></details>

![示意图](/mcp-images/release-cycle-timeline-light.svg)

![示意图](/mcp-images/release-cycle-timeline-dark.svg)

## 里程碑

| 里程碑<br><small>Milestone</small> | 释放前<br><small>Before release</small> | 结果<br><small>Outcome</small> |
| --- | --- | --- |
| 规划开始<br><small>Planning begins</small> | 8个月<br><small>8 months</small> | 核心维护者提出路线图，并收集维护者和工作组的反馈。<br><small>Core Maintainers propose a roadmap and gather feedback from maintainers and working groups.</small> |
| 打开核心维护者审查<br><small>Core Maintainer review opens</small> | 6个月<br><small>6 months</small> | 优先事项公布并安排 SEP 审查开始。<br><small>Priorities are published and scheduled SEP reviews begin.</small> |
| 软冷冻<br><small>Soft freeze</small> | 2.5个月<br><small>2.5 months</small> | 审结。 包含 SEPs 必须最终并合并。<br><small>Review closes. Included SEPs must be Final and merged.</small><br>[SEP 编写指南](/mcp/zh/community/sep-guidelines) |
| 下一个周期规划开始<br><small>Next-cycle planning begins</small> | 2个月<br><small>2 months</small> | 计划如下：开始发布。<br><small>Planning for the following release starts.</small> |
| SDK β 数据<br><small>SDK beta</small> | 1.5个月<br><small>1.5 months</small> | 第一级SDK发布支持冷冻规范的β.<br><small>Tier 1 SDKs publish betas supporting the frozen specification.</small> |
| 硬冻<br><small>Hard freeze</small> | 1个月<br><small>1 month</small> | 规范变化仅限于关键修正。<br><small>Specification changes are restricted to critical fixes.</small> |
| 发布<br><small>Release</small> | 0个月<br><small>0 months</small> | 规范、发布说明、实施和迁移指南以及SDK准备情况摘要已经公布。<br><small>The specification, release notes, implementation and migration guidance, and SDK readiness summary are published.</small> |

在规划期间，核心维护者在路线图中公布今后6至12个月的优先事项，以及各工作组和SDKs的依赖关系。 与路线图一致的建议得到审查的优先考虑，但路线图中的位置并不能保证接受或纳入某一版。

[项目路线图](/mcp/zh/development/roadmap)

<details class="mcp-en"><summary>英文对照</summary><p>During planning, Core Maintainers publish priorities for the next six to twelve months in the roadmap, along with dependencies across working groups and SDKs. Proposals that align with the roadmap receive review priority, but a place on the roadmap does not guarantee acceptance or inclusion in a particular release.</p></details>

### 软冷冻

在软冻结时，释放前2.5个月，释放范围固定：

<details class="mcp-en"><summary>英文对照</summary><p>At soft freeze, 2.5 months before release, the release scope is fixed:</p></details>

- 发行管理人员公布冻结范围和延期建议书清单。

<details class="mcp-en"><summary>英文对照</summary><p>- Release managers publish the frozen scope and the list of deferred proposals.</p></details>

- 直至硬冻，只有bug修正，光线，以及该范围内的澄清才能合并。

<details class="mcp-en"><summary>英文对照</summary><p>- Until hard freeze, only bug fixes, polish, and clarifications within that scope can be merged.</p></details>

- 新的特点和实质性重新设计转向后一个周期。

<details class="mcp-en"><summary>英文对照</summary><p>- New features and substantial redesigns move to a later cycle.</p></details>

### 硬冻

在硬冻时，即发布前一个月，规范仅对关键修正有所改变：

<details class="mcp-en"><summary>英文对照</summary><p>At hard freeze, 1 month before release, the specification changes only for critical fixes:</p></details>

- 关键固定装置处理关键的安全弱点或阻碍释放的正确性或互操作性缺陷。

<details class="mcp-en"><summary>英文对照</summary><p>- A critical fix addresses a critical security vulnerability or a defect in correctness or interoperability that blocks the release.</p></details>

-每件固定都遵循关键固定程序。

[critical fix procedure](https://modelcontextprotocol.io/community/release-cycle#critical-fixes)

<details class="mcp-en"><summary>英文对照</summary><p>- Each fix follows the critical fix procedure.</p></details>

- 一半以上的《核心维护者》必须在记录表决中批准每条固定规则。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>- More than half of the Core Maintainers must approve each fix in a recorded vote.</p></details>

## SEP 审查和列入

赞助、提交和定稿遵循 SEP 工作流程。 一个工作组牵头或核心维护者向 SEP 审查队列提交提案。 队列全年接受提交文件。 提交建议书并不能保证审查时间或纳入释放内容。

[SEP 编写指南](/mcp/zh/community/sep-guidelines) · [SEP review queue](https://voting.modelcontextprotocol.io/p/seps)

<details class="mcp-en"><summary>英文对照</summary><p>Sponsorship, submission, and finalization follow the SEP workflow. A working group lead or Core Maintainer submits proposals to the SEP review queue. The queue accepts submissions year-round. Submitting a proposal does not guarantee review time or inclusion in a release.</p></details>

### SEP 审查队列

发行管理器维持 SEP 审查队列。 每个条目记录：

<details class="mcp-en"><summary>英文对照</summary><p>Release managers maintain the SEP review queue. Each entry records:</p></details>

- 与提案的联系

<details class="mcp-en"><summary>英文对照</summary><p>- A link to the proposal</p></details>

- 赞助集团及其代表

<details class="mcp-en"><summary>英文对照</summary><p>- The sponsoring group and its representative</p></details>

- 赞助商，如果一个被指派

<details class="mcp-en"><summary>英文对照</summary><p>- The sponsor, if one is assigned</p></details>

- 请求是正式审查还是预先审查

<details class="mcp-en"><summary>英文对照</summary><p>- Whether the request is for formal review or pre-review</p></details>

- 准备日期、路线图的调整和目标审查周期

<details class="mcp-en"><summary>英文对照</summary><p>- The readiness date, roadmap alignment, and target review cycle</p></details>

用于与 SEP 规范存储库中的拉请求进行正式审查链接的条目。 这包括扩展音轨 SEPs ，这些音轨是在规范存储器中而不是在扩展存储器中建议的。 进行预先审查的条目可以链接到任何地方的早期提案，如工作组或扩展存储处。 该提案目前不需要 SEP 个号码或赞助集团的批准。

[specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol) · [SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>An entry for formal review links to the SEP pull request in the specification repository. This includes Extensions Track SEPs, which are proposed in the specification repository and not in an extension repository. An entry for pre-review can link to an early proposal anywhere, such as a working group or extension repository. That proposal does not need a SEP number or the sponsoring group's approval yet.</p></details>

牵头工作组或核心维护者可要求进行预先审查，以便在完成提案之前讨论提案的方向、依赖性和主要关切。 预审查会给作者反馈，但不批准提案，或在发布稿中保留位置。

<details class="mcp-en"><summary>英文对照</summary><p>A working group lead or Core Maintainer can request a pre-review to discuss a proposal's direction, dependencies, and major concerns before the proposal is complete. A pre-review gives authors feedback but does not approve the proposal or reserve a place in a release.</p></details>

### 审查时间安排

正式审查在审查窗口期间的定期核心维护者会议上进行。 发行管理器从 SEP 的评审队列中构建每个会议议程，顺序如下：

<details class="mcp-en"><summary>英文对照</summary><p>Formal reviews take place at regular Core Maintainer meetings during the review window. Release managers build each meeting agenda from the SEP review queue in this order:</p></details>

1. 准备正式审查的建议是在预先审查之前提出的。

<details class="mcp-en"><summary>英文对照</summary><p>1. Proposals that are ready for formal review come before pre-reviews.</p></details>

2. 在这两个小组中，首先提出路线图一致的建议。

<details class="mcp-en"><summary>英文对照</summary><p>2. Within each of those two groups, roadmap-aligned proposals come first.</p></details>

3. 在同样符合路线图的建议中，最古老的准备日期的建议是第一位的。

<details class="mcp-en"><summary>英文对照</summary><p>3. Among proposals with the same roadmap alignment, the proposal with the oldest readiness date comes first.</p></details>

发行管理器在队列中记录此顺序的任何例外的原因。 推迟的只是因为议程已完全做好了准备。 退回实质性修订的提案在重新提交时，会得到一个新的准备日期。

<details class="mcp-en"><summary>英文对照</summary><p>Release managers record the reason for any exception to this order in the queue. A proposal that is deferred only because the agenda was full keeps its readiness date. A proposal that was returned for substantive revision receives a new readiness date when it is resubmitted.</p></details>

### 正式审查

![示意图](/mcp-images/sep-review-timeline-light.svg)

![示意图](/mcp-images/sep-review-timeline-dark.svg)

1. 在会议召开前两周：发行管理人员与核心维护者一起选择准备就绪的提案，并公布议程和提案链接。 他们邀请每个提案的作者及其工作组牵头或赞助核心维护者参加会议。

<details class="mcp-en"><summary>英文对照</summary><p>1. 2 weeks before the meeting: Release managers select ready proposals with the Core Maintainers and publish the agenda and proposal links. They invite each proposal's authors and its working group lead or sponsoring Core Maintainer to the meeting.</p></details>

2. 会前一周：本周，审查人员对拉力请求留下评论。 作者和提案国答复和确定需要讨论的问题。

<details class="mcp-en"><summary>英文对照</summary><p>2. 1 week before the meeting: During this week, reviewers leave comments on the pull request. Authors and sponsors respond and identify the questions that need discussion.</p></details>

3. 在会上：作者、工作组牵头或赞助核心维护者介绍提案、其余问题以及任何执行反馈。

<details class="mcp-en"><summary>英文对照</summary><p>3. At the meeting: The author, working group lead, or sponsoring Core Maintainer presents the proposal, the remaining questions, and any implementation feedback.</p></details>

4. 介绍后：提案国开始接受表决，接受表决将开放7个日历日。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>4. After the presentation: The sponsor opens the acceptance vote, which remains open for 7 calendar days.</p></details>

### 包含在释放中

A SEP 当其赞助方已核实所有所需文物，包括规范变更，参考执行，以及任何所需符合性测试，即达到最终地位。 要列入发行，一个 SEP 必须达到Final，并在软冻结日期之前将其拉动请求合并。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>A SEP reaches Final status when its sponsor has verified all required artifacts, including the specification changes, reference implementation, and any required conformance tests. To be included in a release, a SEP must reach Final and have its pull request merged by the soft freeze date.</p></details>

发布日期对未完成的提案不动。 SEPs 错过软冻结的，考虑以后释放：

<details class="mcp-en"><summary>英文对照</summary><p>The release date does not move for unfinished proposals. SEPs that miss soft freeze are considered for later releases:</p></details>

- 接受 SEPs 保留其地位，除非重新设计后需要再次审查。

<details class="mcp-en"><summary>英文对照</summary><p>- Accepted SEPs keep their status unless a substantial redesign requires another review.</p></details>

- 等待决定的提案保持其地位，并回到 SEP 审查排队。

<details class="mcp-en"><summary>英文对照</summary><p>- Proposals awaiting a decision keep their status and return to the SEP review queue.</p></details>

是否列入以后的发行取决于提案的准备程度和周期范围。 今后发布时的修改仍保留在提案分支或拉动请求中，直到当前发布时才公布。

<details class="mcp-en"><summary>英文对照</summary><p>Inclusion in a later release depends on the proposal's readiness and that cycle's scope. Changes for future releases remain in proposal branches or pull requests until the current release is published.</p></details>

冻结适用于一切尚未合并的开始。 A SEP 已被接受，或者当时投票仍然开放的，必须像任何其他变化一样在冻结之后进行。

<details class="mcp-en"><summary>英文对照</summary><p>A freeze applies to everything that is not yet merged when it starts. A SEP that was already accepted, or whose vote was still open at that point, has to follow the freeze like any other change.</p></details>

审查窗口适用于所有 SEP 类型。 过程和信息 SEPs 在接受和执行后生效，独立于规范公布。 扩展是根据其出版周期进行的。

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The review window applies to all SEP types. Process and Informational SEPs take effect after acceptance and implementation, independently of specification publication. Extensions follow their publication lifecycle.</p></details>

## SDK 最后期限

SDK维护者应在接受一个 SEP 后立即开始执行。 它们应向作者和赞助者报告具体内容不明确，而各种补救办法仍可合并。 SDK的实现不需要 SEP 才能达到最终地位。

<details class="mcp-en"><summary>英文对照</summary><p>SDK maintainers should begin implementation as soon as a SEP is accepted. They should report specification ambiguities to the author and sponsor while fixes can still be merged. SDK implementations are not required for a SEP to reach Final status.</p></details>

第一级SDKs发布β版本在发布前1.5个月发布，并在发布规范前发布稳定版本。 β给予客户端和服务器开发者半个月在硬冻结前报告问题。

[SDK 分级](/mcp/zh/community/sdk-tiers)

<details class="mcp-en"><summary>英文对照</summary><p>Tier 1 SDKs publish beta versions 1.5 months before the release and stable versions before the specification is published. The beta gives client and server developers half a month to report issues before hard freeze.</p></details>

这些期限涵盖分级政策所要求的特征，而不是实验特征或扩展特征。 鼓励其他等级的SDK在同一时间表上发布β.

<details class="mcp-en"><summary>英文对照</summary><p>These deadlines cover the features required by the tiering policy, not experimental features or extensions. SDKs in other tiers are encouraged to publish betas on the same schedule.</p></details>

Beta发布注释确定目标规范发布，可用的功能，已知的漏洞，以及报告反馈的地方。 SDK维护者与发行管理者合作，使公众准备情况摘要与SDK版本、符合结果、差距、所有者以及预期解决日期保持同步。

<details class="mcp-en"><summary>英文对照</summary><p>Beta release notes identify the target specification release, the available functionality, known gaps, and where to report feedback. SDK maintainers work with release managers to keep the public readiness summary up to date with SDK versions, conformance results, gaps, owners, and expected resolution dates.</p></details>

发行管理器将一个错过的β或稳定的里程碑升级到核心维护者和SDK工作组，并在发行指南中报告。 SDK延迟不会推迟规范发布或者自动更改SDK的等级。

[SDK 工作组章程](/mcp/zh/community/working-groups/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>Release managers escalate a missed beta or stable milestone to the Core Maintainers and the SDK Working Group and report it in the release guidance. SDK delays do not postpone the specification release or automatically change an SDK's tier.</p></details>

## 关键修正

在硬冻后，主释放管理器通过常规拉动请求来协调每个关键固定。 关键修补不需要单独 SEP ，赞助者，或会议介绍。

<details class="mcp-en"><summary>英文对照</summary><p>After hard freeze, the primary release manager coordinates each critical fix through a regular pull request. A critical fix does not need a separate SEP, a sponsor, or a meeting presentation.</p></details>

1. 初版发行管理器确认变更符合硬冻标准。 拉力请求记录了缺陷，为什么固定无法等待下一次发布，修复缺陷的最小变化，以及对SDKs和释放文物的影响。

[hard-freeze criteria](https://modelcontextprotocol.io/community/release-cycle#hard-freeze)

<details class="mcp-en"><summary>英文对照</summary><p>1. The primary release manager confirms that the change meets the hard-freeze criteria. The pull request documents the defect, why the fix cannot wait for the next release, the smallest change that fixes the defect, and the effect on SDKs and release artifacts.</p></details>

2. 初版发行管理器对所有符合条件的核心维护者开始记录表决。 表决可在审查窗口外进行。 初版发行管理器可以缩短7天的投票时间，但必须通知所有符合条件的核心维护者截止日期和原因。

<details class="mcp-en"><summary>英文对照</summary><p>2. The primary release manager opens a recorded vote of all eligible Core Maintainers. The vote can take place outside the review window. The primary release manager can shorten the seven-day voting period, but must notify all eligible Core Maintainers of the deadline and the reason.</p></details>

3. 受影响执行的维护者审查变化，并进行相关的回归和合规检查。 如果修改改变了可观察到的协议行为，则更新符合性测试。

<details class="mcp-en"><summary>英文对照</summary><p>3. Maintainers of the affected implementations review the change, and the relevant regression and conformance checks are run. If the change alters observable protocol behavior, the conformance tests are updated.</p></details>

4. 经批准和审定后，拉力请求合并。 主发行管理器记录投票，决定，和验证结果，通知受影响的SDK维护者，并更新准备情况摘要和发行说明。

<details class="mcp-en"><summary>英文对照</summary><p>4. After approval and validation, the pull request is merged. The primary release manager records the vote, decision, and validation results, notifies the affected SDK maintainers, and updates the readiness summary and release notes.</p></details>

如果在放行前无法安全地修复缺陷，则受影响的特征和取决于它的改变可以从放行中去除。 罢免遵循同样的程序和表决。 其余规范按期发布。

<details class="mcp-en"><summary>英文对照</summary><p>If a defect cannot be fixed safely before the release, the affected feature and the changes that depend on it can be removed from the release. Removal follows the same procedure and vote. The rest of the specification is released on schedule.</p></details>

安全敏感的细节是安全披露程序之后的。 封锁期间，决定和审定记录仍保留在限制渠道内，并在披露许可时公布。

[项目政策](/mcp/zh/community/policies)

<details class="mcp-en"><summary>英文对照</summary><p>Security-sensitive details follow the security disclosure process. The decision and validation record stays in a restricted channel during an embargo and is published when disclosure permits.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
