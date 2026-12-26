---
title: "SDK 分级"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# SDK 分级

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/sdk-tiers.mdx)

> SDK Tiers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

每个SDK级要求什么，如何测量符合性，SDK如何在级之间移动，以及问题标签SDK寄存器必须使用。

<details class="mcp-en"><summary>英文对照</summary><p>What each SDK tier requires, how conformance is measured, how an SDK moves between tiers, and the issue labels SDK repositories must use.</p></details>

本页面定义了三层SDK，每层需要什么，SDK如何在它们之间移动，以及SDK寄存器必须使用的问题标签。 等级由 SEP - 1730通过，一个规范增强提案( SEP )，并被一个过程 SEP 所改变。 SDK工作组操作它们，每个SDK目前的级别都显示在SDKs的页面上。

[SEP-1730](https://modelcontextprotocol.io/seps/1730) · [SDK 工作组章程](/mcp/zh/community/working-groups/sdk) · [SDKs page](https://modelcontextprotocol.io/docs/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>This page defines the three SDK tiers, what each requires, how an SDK moves between them, and the issue labels SDK repositories must use. The tiers were adopted by SEP-1730, a Specification Enhancement Proposal (SEP), and are changed by a Process SEP. The SDK Working Group operates them, and each SDK's current tier is shown on the SDKs page.</p></details>

## 所需水平

第一级SDK得到充分支持，并落实了每一个非实验性特征，包括采样和引申等可选能力。 二级SDK正在积极维护，并努力争取全面规范支持，三级SDK是实验性、部分实施或专门性。 任何一级都不需要实验特性和协议扩展(如任务和 MCP Apps ).

<details class="mcp-en"><summary>英文对照</summary><p>Tier 1 SDKs are fully supported and implement every non-experimental feature, including optional capabilities such as sampling and elicitation. SDKs in Tier 2 are actively maintained and working toward full specification support, and those in Tier 3 are experimental, partially implemented, or specialized. Experimental features and protocol extensions (such as Tasks and MCP Apps) are not required for any tier.</p></details>

| 要求<br><small>Requirement</small> | 第1级：得到充分支持<br><small>Tier 1: Fully Supported</small> | 第二级：承诺提供充分支持<br><small>Tier 2: Commitment to Full Support</small> | 第3级：实验<br><small>Tier 3: Experimental</small> |
| --- | --- | --- | --- |
| 符合性测试<br><small>Conformance Tests</small> | 100%通过率<br><small>100% pass rate</small> | 80%的通过率<br><small>80% pass rate</small> | 无最低限度<br><small>No minimum</small> |
| 新建协议特征<br><small>New Protocol Features</small> | 在新版本发布之前，根据特性复杂度，每个发布的时间范围商定<br><small>Before new spec version release, timeline agreed per release based on feature complexity</small> | 6个月内<br><small>Within 6 months</small> | 无时间表承诺<br><small>No timeline commitment</small> |
| 问题Trage<br><small>Issue Triage</small> | 2个工作日内<br><small>Within 2 business days</small> | 在一个月之内<br><small>Within a month</small> | 无要求<br><small>No requirement</small> |
| 关键错误分辨率<br><small>Critical Bug Resolution</small> | 7天内<br><small>Within 7 days</small> | 两周内<br><small>Within two weeks</small> | 无要求<br><small>No requirement</small> |
| 稳定释放<br><small>Stable Release</small> | 需要清晰的版本<br><small>Required with clear versioning</small> | 至少一次稳定释放<br><small>At least one stable release</small> | 无需<br><small>Not required</small> |
| 文档<br><small>Documentation</small> | 综合，包括所有特征的实例<br><small>Comprehensive with examples for all features</small> | 涉及核心特征的基本文件<br><small>Basic documentation covering core features</small> | 无最低限度<br><small>No minimum</small> |
| 依赖政策<br><small>Dependency Policy</small> | 已发布更新政策<br><small>Published update policy</small> | 已发布更新政策<br><small>Published update policy</small> | 无需<br><small>Not required</small> |
| 路线图<br><small>Roadmap</small> | 已公布的路线图<br><small>Published roadmap</small> | 公布的关于第一级的计划或对其余第二级的解释<br><small>Published plan toward Tier 1 or explanation for remaining Tier 2</small> | 无需<br><small>Not required</small> |

问题Triage是指给一个问题贴上标签，并确定它是否有效，而不是解决它。

<details class="mcp-en"><summary>英文对照</summary><p>Issue Triage means labeling an issue and determining whether it is valid, not resolving it.</p></details>

临界臭虫指在优先标签下定义的 `P0` 个问题。

[Priority labels](https://modelcontextprotocol.io/community/sdk-tiers#priority-only-if-actionable)

<details class="mcp-en"><summary>英文对照</summary><p>Critical Bug means a &#96;P0&#96; issue as defined under Priority labels.</p></details>

稳定发布(Stable Release)是指明确标注为可制作性的已发布版本，例如版本 `1.0.0` 或更高，没有发布前标识符，如 `-alpha` , `-beta` ，或 `-rc` .

<details class="mcp-en"><summary>英文对照</summary><p>Stable Release means a published version explicitly marked as production-ready, for example version &#96;1.0.0&#96; or higher without a pre-release identifier such as &#96;-alpha&#96;, &#96;-beta&#96;, or &#96;-rc&#96;.</p></details>

清晰版是指遵循带有文件记载的断层变换政策，具有平面变换模式。

<details class="mcp-en"><summary>英文对照</summary><p>Clear Versioning means following idiomatic versioning patterns with a documented breaking-change policy.</p></details>

路线图是指一套已公布的具体步骤和工作项目，跟踪所需规范组件的执行情况(非实验性特征和可选能力，范围在符合性测试之下)。

[Conformance testing](https://modelcontextprotocol.io/community/sdk-tiers#conformance-testing)

<details class="mcp-en"><summary>英文对照</summary><p>Roadmap means a published set of concrete steps and work items tracking implementation of the required specification components (non-experimental features and optional capabilities, as scoped under Conformance testing).</p></details>

## 符合性测试

符合度用符合度测试套件进行测量。 每个SDK官方运行套件与默认分支对齐，并公布结果。

[conformance test suite](https://github.com/modelcontextprotocol/conformance)

<details class="mcp-en"><summary>英文对照</summary><p>Conformance is measured with the conformance test suite. Each official SDK runs the suite against its default branch and publishes the results.</p></details>

汇总表中的通过率仅根据适用的所需测试计算：

<details class="mcp-en"><summary>英文对照</summary><p>The pass rates in the matrix are calculated against applicable required tests only:</p></details>

- SDK目标规范版本的测试

<details class="mcp-en"><summary>英文对照</summary><p>- Tests for the specification version the SDK targets</p></details>

- 不包括标为待验或未试的试验

<details class="mcp-en"><summary>英文对照</summary><p>- Excluding tests marked as pending or skipped</p></details>

- 不包括实验性特征的测试

<details class="mcp-en"><summary>英文对照</summary><p>- Excluding tests for experimental features</p></details>

- 不包括遗留的向后兼容性测试(除非SDK声称有遗留支持)

<details class="mcp-en"><summary>英文对照</summary><p>- Excluding legacy backward-compatibility tests (unless the SDK claims legacy support)</p></details>

- 排除在符合物储存库中标注 `disputed` 的测试，直至争议得到解决

<details class="mcp-en"><summary>英文对照</summary><p>- Excluding tests labeled &#96;disputed&#96; in the conformance repository, until the dispute is resolved</p></details>

持续的测试失败在 " 三级降级 " 下处理。

[Tier relegation](https://modelcontextprotocol.io/community/sdk-tiers#tier-relegation)

<details class="mcp-en"><summary>英文对照</summary><p>Sustained test failures are handled under Tier relegation.</p></details>

## 分级推进

要要求更高一层，SDK 的维护者：

<details class="mcp-en"><summary>英文对照</summary><p>To request a higher tier, an SDK's maintainers:</p></details>

1. 对照等级要求自评SDK.

[tier requirements](https://modelcontextprotocol.io/community/sdk-tiers#tier-requirements)

<details class="mcp-en"><summary>英文对照</summary><p>1. Self-assess the SDK against the tier requirements.</p></details>

2. 在模型文本protocol/模型文本protocol存储器中打开一个带有支持证据的版本。

[参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>2. Open an issue in the modelcontextprotocol/modelcontextprotocol repository with the supporting evidence.</p></details>

3. 在最新稳定释放上通过所要求的等级的符合阈值。

<details class="mcp-en"><summary>英文对照</summary><p>3. Pass the conformance threshold for the requested tier on the latest stable release.</p></details>

4. 获得SDK工作组的批准。

<details class="mcp-en"><summary>英文对照</summary><p>4. Obtain approval from the SDK Working Group.</p></details>

SDK工作组作出最后一级指派，并记录其章程中的决定和理由。

[SDK 工作组章程](/mcp/zh/community/working-groups/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>The SDK Working Group makes the final tier assignment and records the decision and rationale as set out in its charter.</p></details>

## 一级下放

如果在最近稳定释放时的现有符合性测试连续4周不成功，SDK可移动到较低一级：

<details class="mcp-en"><summary>英文对照</summary><p>An SDK may be moved to a lower tier if existing conformance tests on its latest stable release fail continuously for 4 weeks:</p></details>

-第1至第2级：任何符合性测试都失败。

<details class="mcp-en"><summary>英文对照</summary><p>- Tier 1 to Tier 2: any conformance test fails.</p></details>

-第2至第3级：20%以上的合格测试失败。

<details class="mcp-en"><summary>英文对照</summary><p>- Tier 2 to Tier 3: more than 20% of conformance tests fail.</p></details>

如果问题在两个月内仍未得到解决，SDK也可以被降级。

<details class="mcp-en"><summary>英文对照</summary><p>An SDK may also be relegated if issues remain unaddressed for two months.</p></details>

SDK工作组同样可以将一贯未能按照《第一级SDK义务》要求表面规范的弃用的SDK降到第一级。 由小组决定每项退职，并按理由加以记录。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>The SDK Working Group may likewise relegate a Tier 1 SDK that consistently fails to surface specification deprecations as required by Tier 1 SDK Obligations. The group decides each relegation and records it with its rationale.</p></details>

## 发布分门别类标签

SDK寄存器必须使用下面的标签。 从它们中计算出两个层次的度量：分解响应时间(问题创建到第一个标签)和关键错误解析时间( `P0` 标签关闭).

<details class="mcp-en"><summary>英文对照</summary><p>SDK repositories must use the labels below. Two tier metrics are computed from them: triage response time (issue creation to first label) and critical bug resolution time (&#96;P0&#96; label to close).</p></details>

### 类型( 选一个)

| 标签<br><small>Label</small> | 说明<br><small>Description</small> |
| --- | --- |
| `bug` | 东西不起作用<br><small>Something isn&#x27;t working</small> |
| `enhancement` | 请求新增功能<br><small>Request for new feature</small> |
| `question` | 要求提供的进一步资料<br><small>Further information requested</small> |

使用 GitHub 的原生问题类型存储满足了这个要求，没有类型标签。

[GitHub's native issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types-in-an-organization)

<details class="mcp-en"><summary>英文对照</summary><p>Repositories using GitHub's native issue types satisfy this requirement without type labels.</p></details>

### 状况(选一个)

在每个寄存器中使用这些精确的标签名称。

<details class="mcp-en"><summary>英文对照</summary><p>Use these exact label names in every repository.</p></details>

| 标签<br><small>Label</small> | 说明<br><small>Description</small> |
| --- | --- |
| `needs confirmation` | 如果还相关，则不明朗<br><small>Unclear if still relevant</small> |
| `needs repro` | 资料不足，无法复制<br><small>Insufficient information to reproduce</small> |
| `ready for work` | 有足够的信息可以启动<br><small>Has enough information to start</small> |
| `good first issue` | 新来的好<br><small>Good for newcomers</small> |
| `help wanted` | 熟悉编码库的人欢迎他们提供捐款<br><small>Contributions welcome from those familiar with codebase</small> |

### 优先权(只有在可诉情况下)

| 标签<br><small>Label</small> | 说明<br><small>Description</small> |
| --- | --- |
| `P0` | 关键：核心功能故障或高临界安全性<br><small>Critical: core functionality failures or high-severity security</small> |
| `P1` | 影响许多用户的重大错误<br><small>Significant bug affecting many users</small> |
| `P2` | 适度问题、有价值的特征请求<br><small>Moderate issues, valuable feature requests</small> |
| `P3` | 不错，有，罕见的边缘病例<br><small>Nice to haves, rare edge cases</small> |

A `P0` 问题要么是：

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;P0&#96; issue is either:</p></details>

- 安全弱点，CVSS分数为7.0或更高(高度或严重性)

<details class="mcp-en"><summary>英文对照</summary><p>- A security vulnerability with a CVSS score of 7.0 or higher (High or Critical severity)</p></details>

- 核心功能故障，阻碍基本 MCP 操作：连接建立，消息交换，或使用核心原始( 工具，资源，提示)

<details class="mcp-en"><summary>英文对照</summary><p>- A core functionality failure that prevents basic MCP operations: connection establishment, message exchange, or use of the core primitives (tools, resources, prompts)</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
