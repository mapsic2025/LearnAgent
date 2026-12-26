---
title: "功能生命周期与弃用"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 功能生命周期与弃用

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/feature-lifecycle.mdx)

> Feature Lifecycle and Deprecation
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

个人 MCP 规范特征如何通过Active,Depressed，和removed状态移动，时间表执行者可以计划对阵。

<details class="mcp-en"><summary>英文对照</summary><p>How individual MCP specification features move through Active, Deprecated, and Removed states, and the timeline implementers can plan against.</p></details>

本页面定义了 MCP 规范的特征如何被弃用，后来被移除，以及SDKs随后的义务。 它由 SEP -2596通过，一项规范增强提案( SEP )，并被一个过程 SEP 所修改。 目前已弃用或计划删除的特征在弃用登记册中列出。

[SEP-2596](https://modelcontextprotocol.io/seps/2596) · [已弃用与已移除的功能](/mcp/zh/specification/draft/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>This page defines how a feature of the MCP specification is deprecated and later removed, and the obligations that follow for SDKs. It was adopted by SEP-2596, a Specification Enhancement Proposal (SEP), and is changed by a Process SEP. Features currently Deprecated or scheduled for removal are listed in the Deprecated registry.</p></details>

## 适用范围

这项政策管辖 MCP 核心规范的特征：协议信息，能力，传输，计划类型，以及规范的行为要求。 规范文件本身(草案、当前、最终)的修订寿命周期在版本指南中界定。

[versioning guide](https://modelcontextprotocol.io/docs/learn/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>This policy governs features of the MCP core specification: protocol messages, capabilities, transports, schema types, and normative behavioral requirements. The revision lifecycle of the specification document itself (Draft, Current, Final) is defined in the versioning guide.</p></details>

## 功能状态

具体特征是三个州中的一个：

<details class="mcp-en"><summary>英文对照</summary><p>A specification feature is in exactly one of three states:</p></details>

| 状态<br><small>State</small> | 含义<br><small>Meaning</small> | 执行者期望<br><small>Implementer expectation</small> |
| --- | --- | --- |
| 活动<br><small>Active</small> | 该特征是当前规范修订的一部分。<br><small>The feature is part of the Current specification revision.</small> | 执行每个特征的规范要求。<br><small>Implement per the feature&#x27;s normative requirements.</small> |
| 已弃用<br><small>Deprecated</small> | 其特征仍保留在规范中，但已安排去除。 移徙路径有文件记载(见下文)。<br><small>The feature remains in the specification but is scheduled for removal. A migration path is documented (see below).</small> | 新的执行不应采用这一特点。 现有执行应在最早的清除日期之前迁移。<br><small>New implementations should not adopt the feature. Existing implementations should migrate before the earliest removal date.</small> |
| 已移除<br><small>Removed</small> | 该功能已从 `draft` 中删除，并将在下一期"当前"修订中缺席。 其最后订正本中仍有记录。<br><small>The feature has been deleted from draft and will be absent from the next Current revision. It remains documented in the Final revision it last appeared in.</small> | 针对下一次修订的执行情况不得取决于特征。<br><small>Implementations targeting that next Current revision must not depend on the feature.</small> |

使用一个 SEP 可以恢复已弃用的特性，以取代该弃用 SEP ，并记录已改变的情况。 恢复与弃用遵循同样的批准办法。 如果该特性后来再次弃用，则从新弃用生效的修订中重新测量一个特性的最小弃用窗口。

[Deprecating a Feature](https://modelcontextprotocol.io/community/feature-lifecycle#deprecating-a-feature)

<details class="mcp-en"><summary>英文对照</summary><p>A Deprecated feature may be restored to Active by a SEP that supersedes the deprecation SEP and documents the changed circumstances. Restoration follows the same approval path as deprecation. If the feature is later deprecated again, the minimum deprecation window in Deprecating a Feature is measured afresh from the revision in which the new deprecation takes effect.</p></details>

### 自动启动Ks

从规范中删除并不要求SDK从释放中放弃特性。 时限由SDK自己的修订支持政策来规定。

<details class="mcp-en"><summary>英文对照</summary><p>Removal from the specification does not oblige an SDK to drop the feature from releases. That timeline is governed by the SDK's own revision-support policy.</p></details>

## 折叠一个特性

在下列情况下，可建议对特性进行弃用：

<details class="mcp-en"><summary>英文对照</summary><p>A feature may be proposed for deprecation when:</p></details>

- 已被涵盖同样使用情况的另一个特征所取代，

<details class="mcp-en"><summary>英文对照</summary><p>- it has been superseded by another feature that covers the same use cases,</p></details>

- 存在安全、隐私或互操作性风险，无法加以缓解，

<details class="mcp-en"><summary>英文对照</summary><p>- it presents a security, privacy, or interoperability risk that cannot be mitigated in place,</p></details>

- 生态系统遥测或SDK维护者共识表明，相对于其维护成本而言，采用率微不足道，

<details class="mcp-en"><summary>英文对照</summary><p>- ecosystem telemetry or SDK maintainer consensus indicates negligible adoption relative to its maintenance cost,</p></details>

- 核心维护者认为出于任何其他原因是适当的。

<details class="mcp-en"><summary>英文对照</summary><p>- the Core Maintainers deem it appropriate for any other reason.</p></details>

弃用要求有 SEP (见 SEP 准则)。 弃用 SEP 必须：

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>Deprecation requires a SEP (see SEP Guidelines). The deprecation SEP must:</p></details>

1. 按名称和与 `schema.ts` 中的定义的链接来识别特征(如适用)和规范的旁白。

<details class="mcp-en"><summary>英文对照</summary><p>1. Identify the feature by name and link to its definition in &#96;schema.ts&#96; (where applicable) and the specification prose.</p></details>

2. 说明根据上述标准提出的理由。

<details class="mcp-en"><summary>英文对照</summary><p>2. State the rationale against the criteria above.</p></details>

3. 记录迁移路径，或明确表示不需要任何路径。 如果迁移路径命名为替换特征，该特征必须积极进行弃用生效的修改;替换和弃用可能在同一修改中着陆。

<details class="mcp-en"><summary>英文对照</summary><p>3. Document the migration path, or state explicitly that none is required. If the migration path names a replacement feature, that feature must be Active in the revision in which the deprecation takes effect; the replacement and the deprecation may land in the same revision.</p></details>

4. 指定最小弃用窗口：该特性必须保持弃用的月数，至少12个月。 该特性最早的去除是窗口起落时或之后作为Excurance发行的首个规范修订。

<details class="mcp-en"><summary>英文对照</summary><p>4. Specify the minimum deprecation window: the number of months, at least twelve, that the feature must remain Deprecated. The feature's earliest removal is the first specification revision released as Current on or after the window elapses.</p></details>

当该弃用 SEP 被接受时，其作者在 SEP 的拉力请求中对规范草案作如下修改，发起人在设定 `final` 前对其进行核实(见 SEP 准则):.

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>When the deprecation SEP is accepted, its author makes the following changes to the draft specification in the SEP's pull request, and the sponsor verifies them before setting &#96;final&#96; (see SEP Guidelines):</p></details>

-在 `schema.ts` 中添加一个 `@deprecated` JSDoc 标记，引用该特性的条目，引用该弃用 SEP 和该弃用生效的修订。

<details class="mcp-en"><summary>英文对照</summary><p>- Add a &#96;@deprecated&#96; JSDoc tag to the feature's entry in &#96;schema.ts&#96;, referencing the deprecation SEP and the revision in which the deprecation takes effect.</p></details>

-在特征的规范旁白中增加一份带有同样信息的弃用通知。

<details class="mcp-en"><summary>英文对照</summary><p>- Add a deprecation notice with the same information to the feature's specification prose.</p></details>

-在修改的 `changelog.mdx` 中，将弃用记录在“弃用”标题下。“弃用”和“撤消”与“少校/米诺尔/其他”标题一起，是固定的更改日志标题。

<details class="mcp-en"><summary>英文对照</summary><p>- Record the deprecation in that revision's &#96;changelog.mdx&#96; under a "Deprecated" heading. "Deprecated" and "Removed" are standing changelog headings alongside Major/Minor/Other.</p></details>

- 列出已弃用的登记册中的特征，并列明其已弃用 SEP 、已弃用的修订、其迁移路径以及最早的删除。

[deprecated registry](https://modelcontextprotocol.io/community/feature-lifecycle#the-deprecated-registry)

<details class="mcp-en"><summary>英文对照</summary><p>- List the feature in the deprecated registry with its deprecation SEP, the revision in which it became Deprecated, its migration path, and its earliest removal.</p></details>

当带有这些编辑内容的修订版作为Extension(参见版本指南)发布时，功能就变成了弃用，最小弃用窗口从该发布开始计算，而不是从 SEP 到达Final的日期开始计算。 SEP -2577是弃用的效法例子 SEP .

[versioning guide](https://modelcontextprotocol.io/docs/learn/versioning) · [SEP-2577](https://modelcontextprotocol.io/seps/2577)

<details class="mcp-en"><summary>英文对照</summary><p>The feature becomes Deprecated when the revision carrying these edits is released as Current (see versioning guide), and the minimum deprecation window is counted from that release, not from the date the SEP reaches Final. SEP-2577 is a worked example of a deprecation SEP.</p></details>

## 已弃用的书记官处

`docs/specification/draft/deprecated.mdx` 是已弃用或已删除状态中每个特性的单列表。

[已弃用与已移除的功能](/mcp/zh/specification/draft/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;docs/specification/draft/deprecated.mdx&#96; is the single list of every feature in a Deprecated or Removed state.</p></details>

## 第一级 SDK 义务

一旦一个特性被弃用的版本作为Excess, Tier 1 SDKs发布：

<details class="mcp-en"><summary>英文对照</summary><p>Once the revision in which a feature becomes Deprecated is released as Current, Tier 1 SDKs:</p></details>

-在下次发布时，必须使用语言的原生机制(例如：Java中的 `@Deprecated` , `[Obsolete]` ,.NET中的 `@deprecated` JSDoc中的 TypeScript , `Deprecated:` doc convention in Go)标记相应的API表面弃用， 参照弃用 SEP 和机制允许的最早清除日期。

<details class="mcp-en"><summary>英文对照</summary><p>- Must mark the corresponding API surface deprecated using the language's native mechanism (for example &#96;@Deprecated&#96; in Java, &#96;[Obsolete]&#96; in .NET, &#96;@deprecated&#96; JSDoc in TypeScript, the &#96;Deprecated:&#96; doc convention in Go) in their next release, referencing the deprecation SEP and the earliest removal date where the mechanism permits.</p></details>

-当一个变质特征被行使时，应该发出运行时的警告，使用语言的异构机制(例如 Python 's `DeprecationWarning` ,Node.js's `process.emitWarning` ，或可配置的日志).

<details class="mcp-en"><summary>英文对照</summary><p>- Should emit a runtime warning when a deprecated feature is exercised, using the language's idiomatic mechanism (for example Python's &#96;DeprecationWarning&#96;, Node.js's &#96;process.emitWarning&#96;, or a configurable logger).</p></details>

一级SDK如果始终未能表面显示已弃用的特性，则须进行分级折返。

[SDK 分级](/mcp/zh/community/sdk-tiers)

<details class="mcp-en"><summary>英文对照</summary><p>A Tier 1 SDK that consistently fails to surface a Deprecated feature is subject to tier relegation.</p></details>

## 删除一个特性

在最小的弃用窗口过后，Core维护者在准备发布时可以移除该功能。 移除内容在 `changelog.mdx` "删除"标题下记录，并在登记册中记录。 对原弃用或去除的任何更改，如延长或缩短时间(Exped removement)或将该特性恢复为Active(Featurestates)，都需要一个 SEP . 一个特征可能无限期地被消耗。

[registry](https://modelcontextprotocol.io/community/feature-lifecycle#the-deprecated-registry) · [Expedited removal](https://modelcontextprotocol.io/community/feature-lifecycle#expedited-removal) · [Feature states](https://modelcontextprotocol.io/community/feature-lifecycle#feature-states)

<details class="mcp-en"><summary>英文对照</summary><p>After the minimum deprecation window has elapsed, Core Maintainers may remove the feature when preparing a release. The removal is recorded in &#96;changelog.mdx&#96; under the "Removed" heading and in the registry. Any change to the original deprecation or removal, such as extending or shortening the timeline (Expedited removal) or restoring the feature to Active (Feature states), requires a SEP. A feature may remain Deprecated indefinitely.</p></details>

## 快速删除

当该特征构成主动安全风险时，即存在发表安全咨询或有记录的无源开采的脆弱性，而不存在现场缓解措施时，最低12个月的窗口可以缩短。 缩短窗口需要核心维护者在治理决定程序下获得批准，记录在弃用 SEP 中，或者，如果此后的风险浮出水面 SEP 已经是最终的，则在简短的快速清除 SEP 中，该信息会提及该信息。 缩短的窗口必须至少提供九十天的时间，从该特性被弃用到其被提前清除。

[治理与项目管理](/mcp/zh/community/governance)

<details class="mcp-en"><summary>英文对照</summary><p>The twelve-month minimum window may be shortened when the feature presents an active security risk, meaning a vulnerability with a published security advisory or documented in-the-wild exploitation for which no in-place mitigation exists. Shortening the window requires Core Maintainer approval under the governance decision process, recorded in the deprecation SEP or, where the risk surfaces after that SEP is already Final, in a short expedited-removal SEP that references it. The shortened window must still provide at least ninety days between the feature becoming Deprecated and its earliest removal.</p></details>

## 角色

任何捐助方均可通过 SEP 与赞助方提议弃用、展期或恢复(见 SEP 准则)。 核心维护者根据治理决定程序核准弃用、清除时间、延期、恢复和快速清除，但需由牵头维护者否决(见治理)。

[SEP 编写指南](/mcp/zh/community/sep-guidelines) · [治理与项目管理](/mcp/zh/community/governance)

<details class="mcp-en"><summary>英文对照</summary><p>Any contributor may propose a deprecation, extension, or restoration through a SEP with a sponsor (see SEP Guidelines). Core Maintainers approve deprecations, removal timing, extensions, restorations, and expedited removals under the governance decision process, subject to Lead Maintainer veto (see Governance).</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
