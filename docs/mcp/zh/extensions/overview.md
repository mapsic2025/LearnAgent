---
title: "扩展概览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 扩展概览

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/overview.mdx)

> Extensions Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

备选扩展 模型上下文协议

<details class="mcp-en"><summary>英文对照</summary><p>Optional extensions to the Model Context Protocol</p></details>

## MCP 扩展

MCP 扩展是定义核心协议之外的能力的规范的可选添加。 扩展功能可以实现模块化功能(例如认证等不同特征)，特殊功能(例如行业特定逻辑)，或实验功能(例如，为潜在核心包容而孵化的特征).

<details class="mcp-en"><summary>英文对照</summary><p>MCP extensions are optional additions to the specification that define capabilities beyond the core protocol. Extensions enable functionality that may be modular (e.g., distinct features like authentication), specialized (e.g., industry-specific logic), or experimental (e.g., features being incubated for potential core inclusion).</p></details>

扩展使用一个独特的\_extension标识符\_来识别，格式为： `{vendor-prefix}/{extension-name}` ，例如。 `io.modelcontextprotocol/oauth-client-credentials`. 标识符遵循与 `_meta` 键相同的规则，并带有强制前缀。 官方扩展使用 `io.modelcontextprotocol` 供应商前缀。

[基础协议概览](/mcp/zh/specification/draft/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Extensions are identified using a unique _extension identifier_ with the format: &#96;&#123;vendor-prefix&#125;/&#123;extension-name&#125;&#96;, e.g. &#96;io.modelcontextprotocol/oauth-client-credentials&#96;. Identifiers follow the same rules as &#96;_meta&#96; keys, with a mandatory prefix. Official extensions use the &#96;io.modelcontextprotocol&#96; vendor prefix.</p></details>

**提示**

如果您正在构建第三方扩展，则使用你拥有的倒置域名作为供应商前缀，以避免碰撞(类似于Java包命名). 例如，拥有 `example.com` 的公司会使用 `com.example/` 作为它们的前缀(例如 `com.example/my-extension` .

<details class="mcp-en"><summary>英文对照</summary><p>If you're building a third-party extension, use a reversed domain name you own as the vendor prefix to avoid collisions (similar to Java package naming). For example, a company owning &#96;example.com&#96; would use &#96;com.example/&#96; as their prefix (e.g., &#96;com.example/my-extension&#96;).</p></details>

## 延长周期

每个扩展都处于三个阶段之一，以后可能推广到核心规范中。 阶段决定允许哪些修改，谁批准，以及执行者可以预期什么。 详细情况见 SEP -3392:扩展寿命周期。

[SEP-3392 · 扩展生命周期](/mcp/zh/sep-3392)

<details class="mcp-en"><summary>英文对照</summary><p>Every extension is at one of three stages, and may later be promoted into the core specification. The stage decides which changes are allowed, who approves them, and what implementers can expect. For full details, see SEP-3392: Extension Lifecycle.</p></details>

| 阶段<br><small>Stage</small> | 协议变更<br><small>Protocol changes</small> | 核准的变动<br><small>Changes approved by</small> | 条目<br><small>Entry</small> | 执行者可以期待的<br><small>What implementers can expect</small> |
| --- | --- | --- | --- | --- |
| 实验<br><small>Experimental</small> | 任何改变，随时，未经通知<br><small>Any change, at any time, without notice</small> | 扩展维护者<br><small>Extension Maintainer</small> | 扩展维护者添加它，或任何维护者创建一个 `experimental-ext-` 寄存器<br><small>An Extension Maintainer adds it, or any Maintainer creates an experimental-ext- repository</small> | Nothing. 设计可能改变或消失。<br><small>Nothing. The design may change or disappear.</small> |
| 贝塔<br><small>Beta</small> | 任何变化，断开的改变预计很少见<br><small>Any change, with breaking changes expected to be rare</small> | 扩展维护者<br><small>Extension Maintainer</small> | 扩展音轨 SEP<br><small>Extensions Track SEP</small> | 实际使用是受欢迎的。 断除变化有记载。<br><small>Real usage is welcome. Breaking changes are documented.</small> |
| 稳定<br><small>Stable</small> | 只能用新的核心协议修改<br><small>Only with a new core protocol revision</small> | 扩展维护者<br><small>Extension Maintainer</small> | 第二扩展音轨 SEP<br><small>Second Extensions Track SEP</small> | 行为在协议修订中固定下来。<br><small>Behavior is fixed within a protocol revision.</small> |

扩展从实验开始，必须经过Beta，除非核心维护者以记录表决放弃这一要求。 要么从Beta变成Stable，要么是标准轨迹 SEP 将其推广到核心规范。 以后还可以促进稳定的延长。 每个β扩展表示其预定目的地，稳定或核心，在β中时可能会改变。

<details class="mcp-en"><summary>英文对照</summary><p>An extension starts as Experimental and must pass through Beta, unless the Core Maintainers waive that requirement by a recorded vote. From Beta it either becomes Stable, or a Standards Track SEP promotes it into the core specification. A Stable extension can also be promoted later. Each Beta extension states its intended destination, Stable or Core, which may change while it is in Beta.</p></details>

扩展的标识符在阶段变化时不会改变。

<details class="mcp-en"><summary>英文对照</summary><p>An extension's identifier does not change when its stage changes.</p></details>

## 正式扩展仓库

正式扩展在 模型上下文协议 GitHub 组织内部与 `ext-` 前缀一起在寄存器中直播。 一个寄存器可以在不同阶段持有多个相关的扩展。 在寄存器内部，持有扩展规范的目录显示了其阶段： `specification/experimental/` , `specification/beta/` 或 `specification/stable/` . 被提升到核心规范或已经结束移动到 `specification/archived/` 的扩展。

[参考链接](https://github.com/modelcontextprotocol/)

<details class="mcp-en"><summary>英文对照</summary><p>Official extensions live inside the Model Context Protocol GitHub organization in repositories with the &#96;ext-&#96; prefix. One repository can hold several related extensions at different stages. Inside the repository, the directory that holds an extension's specification shows its stage: &#96;specification/experimental/&#96;, &#96;specification/beta/&#96; or &#96;specification/stable/&#96;. Extensions that were promoted to the core specification or have ended move to &#96;specification/archived/&#96;.</p></details>

寿命周期前的存储器仍在向这种布局移动，因此下表是每个扩展当前阶段的参考。

<details class="mcp-en"><summary>英文对照</summary><p>Repositories that predate the lifecycle are still moving to this layout, so the tables below are the reference for each extension's current stage.</p></details>

### MCP 授权扩展

#### modelcontextprotocol/ext-auth

[modelcontextprotocol/ext-auth](https://github.com/modelcontextprotocol/ext-auth)

超出核心规范的补充授权机制的延长。

<details class="mcp-en"><summary>英文对照</summary><p>Extensions for supplementary authorization mechanisms beyond the core specification.</p></details>

| 延长<br><small>Extension</small> | 阶段<br><small>Stage</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| OAuth 客户证书<br><small>OAuth Client Credentials</small><br>[OAuth 客户端凭据](/mcp/zh/extensions/auth/oauth-client-credentials) | 稳定<br><small>Stable</small> | OAuth 2.0 机对机认证客户资格流程。<br><small>OAuth 2.0 client credentials flow for machine-to-machine authentication.</small> |
| 企业管理授权<br><small>Enterprise-Managed Authorization</small><br>[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) | 稳定<br><small>Stable</small> | 企业环境框架需要集中控制出入。<br><small>Framework for enterprise environments requiring centralized access control.</small> |

### MCP Apps

#### modelcontextprotocol/ext-apps

[modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)

对话中交互式UI元素的扩展 MCP 客户端。

<details class="mcp-en"><summary>英文对照</summary><p>Extensions for interactive UI elements in conversational MCP clients.</p></details>

| 延长<br><small>Extension</small> | 阶段<br><small>Stage</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| MCP Apps<br>[MCP Apps 概览](/mcp/zh/extensions/apps/overview) | 稳定<br><small>Stable</small> | 允许 MCP 服务器在对话中内含交互式UI元素(图表，形式，视频播放器).<br><small>Allows MCP Servers to display interactive UI elements (charts, forms, video players) inline within conversations.</small> |

要开始建设 MCP Apps ，请参见快速启动指南或读取完整 MCP Apps 文档。

[构建 MCP 应用](/mcp/zh/extensions/apps/build) · [MCP Apps documentation](https://apps.extensions.modelcontextprotocol.io/api/documents/Quickstart.html)

<details class="mcp-en"><summary>英文对照</summary><p>To get started building MCP Apps, see the quickstart guide or read the full MCP Apps documentation.</p></details>

### MCP 任务

#### modelcontextprotocol/ext-tasks

[modelcontextprotocol/ext-tasks](https://github.com/modelcontextprotocol/ext-tasks)

用于长期运行的扩展。

<details class="mcp-en"><summary>英文对照</summary><p>Extensions for long-running operations.</p></details>

| 延长<br><small>Extension</small> | 阶段<br><small>Stage</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| MCP 任务<br><small>MCP Tasks</small><br>[任务扩展](/mcp/zh/extensions/tasks/overview) | Beta，转到核心<br><small>Beta, to Core</small> | 长期运行的同步任务执行，有投票，中空输入，以及耐用手柄。<br><small>Asynchronous task execution for long-running operations, with polling, mid-flight input, and durable handles.</small> |

### 技能超过 MCP

#### modelcontextprotocol/ext-skills

[参考链接](https://github.com/modelcontextprotocol/ext-skills)

从 MCP 服务器中发现并读取代理技能。

<details class="mcp-en"><summary>英文对照</summary><p>Discover and read Agent Skills from MCP servers.</p></details>

| 延长<br><small>Extension</small> | 阶段<br><small>Stage</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| 技能超过 MCP<br><small>Skills over MCP</small><br>[技能扩展](/mcp/zh/extensions/skills/overview) | Beta，目的地尚未说明<br><small>Beta, destination not yet stated</small> | 发现工作流程指令，并通过 MCP 资源读取支持文件。<br><small>Discover workflow instructions and read supporting files through MCP resources.</small> |

见将启动的技能概况和执行支助的客户端矩阵。

[技能扩展](/mcp/zh/extensions/skills/overview) · [扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>See the Skills overview to get started and the client matrix for implementation support.</p></details>

### MCP 服务器卡

#### modelcontextprotocol/ext-server-card

[参考链接](https://github.com/modelcontextprotocol/ext-server-card)

HTTP发现 MCP 服务器元数据。

<details class="mcp-en"><summary>英文对照</summary><p>HTTP discovery of MCP server metadata.</p></details>

| 延长<br><small>Extension</small> | 阶段<br><small>Stage</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| 服务器卡<br><small>Server Cards</small><br>[SEP-2127 · 通过服务器卡片发现 HTTP 服务](/mcp/zh/sep-2127) | Beta，目的地尚未说明<br><small>Beta, destination not yet stated</small> | 让客户端在连接到服务器前先发现服务器的元数据。<br><small>Lets clients discover a server&#x27;s metadata before connecting to it.</small> |

### MCP 事件

#### modelcontextprotocol/ext-events

[参考链接](https://github.com/modelcontextprotocol/ext-events)

订阅上游系统的事件。

<details class="mcp-en"><summary>英文对照</summary><p>Subscriptions to events in upstream systems.</p></details>

| 延长<br><small>Extension</small> | 阶段<br><small>Stage</small> | 说明<br><small>Description</small> |
| --- | --- | --- |
| 活动<br><small>Events</small><br>[事件扩展](/mcp/zh/extensions/events/overview) | Beta，目的地尚未说明<br><small>Beta, destination not yet stated</small> | 订阅上游活动，通过投票，推或网签接收。<br><small>Subscribe to upstream events and receive them by polling, push or webhook.</small> |

## 实验扩展

实验扩展为工作组和利益集团提供了一种孵化途径，在一项扩展概念之前或与之并列，为设想和扩展概念提供原型合作 SEP 。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>Experimental extensions provide an incubation pathway for Working Groups and Interest Groups to prototype ideas and collaborate on extension concepts before or alongside a SEP.</p></details>

一个实验扩展或生活在 `specification/experimental/` 之下的一个现有 `ext-` 寄存器，或存在于它自己的存存器中，并带有 `experimental-ext-` 前缀(例如 `experimental-ext-interceptors` ). 在一个 `experimental-ext-` 库中的一切都是实验性的。

<details class="mcp-en"><summary>英文对照</summary><p>An Experimental extension lives either under &#96;specification/experimental/&#96; in an existing &#96;ext-&#96; repository, or in its own repository with the &#96;experimental-ext-&#96; prefix (e.g., &#96;experimental-ext-interceptors&#96;). Everything in an &#96;experimental-ext-&#96; repository is Experimental.</p></details>

下列储存库进行实验工作：

<details class="mcp-en"><summary>英文对照</summary><p>The following repositories hold Experimental work:</p></details>

| 代码仓库<br><small>Repository</small> | 说明<br><small>Description</small> |
| --- | --- |
| 实验-超前干扰器<br><small>experimental-ext-interceptors</small><br>[experimental-ext-interceptors](https://github.com/modelcontextprotocol/experimental-ext-interceptors) | 截取，验证，以及转换操作，如工具调用和读取资源。<br><small>Intercepting, validating, and transforming operations such as tool calls and resource reads.</small> |
| 实验-极端变量<br><small>experimental-ext-variants</small><br>[experimental-ext-variants](https://github.com/modelcontextprotocol/experimental-ext-variants) | 让服务器暴露自己几个变体，供客户端选择。<br><small>Lets a server expose several variants of itself for a client to choose from.</small> |
| 实验工具说明<br><small>experimental-ext-tool-annotations</small><br>[参考链接](https://github.com/modelcontextprotocol/experimental-ext-tool-annotations) | 行动元数据和信任工具说明草案。<br><small>Draft tool annotations for action metadata and trust.</small> |
| 实验性文件上载量<br><small>experimental-ext-file-uploads</small><br>[experimental-ext-file-uploads](https://github.com/modelcontextprotocol/experimental-ext-file-uploads) | 将文件移动到客户端和工具之间脱离乐队。<br><small>Moving files between a client and a tool out of band.</small> |
| 实验文件系统<br><small>experimental-ext-filesystems</small><br>[experimental-ext-filesystems](https://github.com/modelcontextprotocol/experimental-ext-filesystems) | 单读以外的资源操作，如上市、搜索和写作。<br><small>Operations on Resources beyond a single read, such as listing, search, and writes.</small> |

### 基本规则

- 每一个试验性延长都需要与工作组或利益小组挂钩

<details class="mcp-en"><summary>英文对照</summary><p>- Every experimental extension needs to be associated with a Working Group or Interest Group</p></details>

- `experimental-ext-` 存储器需要明确显示其实验状态(例如在README)，已发布的包需要名称，以表示它也。

<details class="mcp-en"><summary>英文对照</summary><p>- An &#96;experimental-ext-&#96; repository needs to clearly indicate its experimental status (e.g., in the README), and published packages need names that indicate it too</p></details>

- 执行者应贴上标签或承诺，因为实验扩展的两个修订不需要兼容

<details class="mcp-en"><summary>英文对照</summary><p>- Implementers should pin to a tag or commit, because two revisions of an Experimental extension need not be compatible</p></details>

- 核心维护者保留对实验扩展的监督，包括归档或拆除这些扩展的能力

[贡献者成长路径](/mcp/zh/community/contributor-ladder)

<details class="mcp-en"><summary>英文对照</summary><p>- Core Maintainers retain oversight of experimental extensions, including the ability to archive or remove them</p></details>

## 创建扩展

1. 原型：在 `ext-` 寄存器中添加 `specification/experimental/` 下的扩展，或创建 `experimental-ext-` 寄存器。

<details class="mcp-en"><summary>英文对照</summary><p>1. Prototype: Add the extension under &#96;specification/experimental/&#96; in an &#96;ext-&#96; repository, or create an &#96;experimental-ext-&#96; repository.</p></details>

2. 提议 beta:在主 MCP 创建一个 SEP 寄存器，使用标准 SEP 准则，并带有类型扩展音轨。 说明延长是否打算稳定或晋升为核心。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>2. Propose Beta: Create a SEP in the main MCP repository using the standard SEP guidelines with type Extensions Track. State whether the extension is intended to become Stable or to be promoted to Core.</p></details>

3. 实施：在正式的SDK中至少构建一个参考执行。 在 SEP 进行审查之前，必须这样做。

<details class="mcp-en"><summary>英文对照</summary><p>3. Implement: Build at least one reference implementation in an official SDK. This is required before the SEP can be reviewed.</p></details>

4. 审阅：核心维护者审阅 SEP ，对纳入有最终权威。

[贡献者成长路径](/mcp/zh/community/contributor-ladder)

<details class="mcp-en"><summary>英文对照</summary><p>4. Review: Core Maintainers review the SEP and have final authority over inclusion.</p></details>

5. 发布：一旦接受 SEP ，打开一个将扩展移动到 `specification/beta/` 的PR，在一个 `ext-` 寄存器中。 由一个核心维护者批准移动。

<details class="mcp-en"><summary>英文对照</summary><p>5. Publish: Once the SEP is accepted, open a PR that moves the extension to &#96;specification/beta/&#96; in an &#96;ext-&#96; repository. A Core Maintainer approves the move.</p></details>

6. 收集证据：在Beta期间，保留一份公开的已知执行清单以及从它们收到的反馈。

<details class="mcp-en"><summary>英文对照</summary><p>6. Gather evidence: During Beta, keep a public list of known implementations and the feedback received from them.</p></details>

7. 稳定或促进：第二扩展轨 SEP 将扩展移到稳定轨。 它需要两个独立的，交互的实现(一个客户端，一个服务器端)和一个符合的情景。 或者，标准轨迹 SEP 促进扩展为核心规范。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>7. Stabilize or promote: A second Extensions Track SEP moves the extension to Stable. It needs two independent, interoperating implementations (one client-side, one server-side) and a conformance scenario. Alternatively, a Standards Track SEP promotes the extension into the core specification.</p></details>

### 所需经费

- 扩展规范需要使用 RFC 2119 语言( 必须 , 应该 , 可以 )

<details class="mcp-en"><summary>英文对照</summary><p>- Extension specifications need to use RFC 2119 language (MUST, SHOULD, MAY)</p></details>

- 扩展必须有一个相关的工作组或利益集团，并且至少有一个扩展维护者列入寄存器的 `MAINTAINERS.md`

<details class="mcp-en"><summary>英文对照</summary><p>- Extensions must have an associated working group or interest group, and at least one Extension Maintainer listed in the repository's &#96;MAINTAINERS.md&#96;</p></details>

### SDK 执行

SDKs可以选择执行扩展，但协议兼容性并不需要。 SDK维护者对支持的扩展拥有完全的自主权。 SDK如果确实支持扩展，SDK文档应当列出支持哪个扩展。

<details class="mcp-en"><summary>英文对照</summary><p>SDKs can choose to implement extensions, but it's not required for protocol conformance. SDK maintainers have full autonomy over which extensions they support. Where an SDK does support extensions, SDK documentation should list which extensions are supported.</p></details>

**说明**

扩展总是默认被禁用，并且要求开发者在每个阶段明确选择进入。

<details class="mcp-en"><summary>英文对照</summary><p>Extensions are always disabled by default and require explicit opt-in from the developer, at every stage.</p></details>

### 进化

扩展的更改由它的扩展维护者批准，不需要核心维护者审查。 唯一的例外是阶段变化，由核心维护者批准。 可能的变化取决于舞台：

<details class="mcp-en"><summary>英文对照</summary><p>Changes to an extension are approved by its Extension Maintainers and don't require Core Maintainer review. The one exception is a stage change, which a Core Maintainer approves. What may change depends on the stage:</p></details>

- 实验：任何，随时都可以。

<details class="mcp-en"><summary>英文对照</summary><p>- Experimental: anything, at any time.</p></details>

- Beta:更喜欢添加性改变，如设置对象中新的可选字段或能力标记。 允许进行中断更改，但应当少见和分批，首先在工作组或利益集团中宣布，并记录在变更日志中。

<details class="mcp-en"><summary>英文对照</summary><p>- Beta: prefer additive changes, such as new optional fields or capability flags in the settings object. Breaking changes are allowed but should be rare and batched, announced in the Working Group or Interest Group first, and recorded in a changelog.</p></details>

- 稳定：作为核心协议修订按键的修订发布，如 `specification/stable/<name>/2026-07-28/` . 出版的修订版是不可改变的。 变化累积在一个 `draft/` 目录中，只有在新的核心协议修订后才能生效。 对等对等者扩展的行为是为其谈判的协议修订所定义的行为。

<details class="mcp-en"><summary>英文对照</summary><p>- Stable: published as revisions keyed to core protocol revisions, such as &#96;specification/stable/&lt;name&gt;/2026-07-28/&#96;. A published revision is immutable. Changes accumulate in a &#96;draft/&#96; directory and take effect only with a new core protocol revision. The behavior of the extension for a pair of peers is the behavior defined for the protocol revision they negotiate.</p></details>

中断更改保留扩展标识符。 新的标识符(如 `io.modelcontextprotocol/my-extension-v2` )只有在新旧行为必须在一个协议修订下共存时才使用。

<details class="mcp-en"><summary>英文对照</summary><p>Breaking changes keep the extension's identifier. A new identifier (e.g., &#96;io.modelcontextprotocol/my-extension-v2&#96;) is used only when old and new behavior must coexist under one protocol revision.</p></details>

一个实验或β扩展，进行断裂更改，应该在其设置对象中添加或递增一个 `revision` 字符串，这样对等者就可以检测出不匹配。 缺席 `revision` 是指初始修订，而收到 `revision` 的对等方不知道不应允许扩展。

<details class="mcp-en"><summary>英文对照</summary><p>An Experimental or Beta extension that makes a breaking change should add or increment a &#96;revision&#96; string in its settings object, so that peers can detect a mismatch. An absent &#96;revision&#96; means the initial revision, and a peer that receives a &#96;revision&#96; it does not know should not enable the extension.</p></details>

断断续续的改动是指任何会导致现有执行失败或行为不正确的改动，包括：

<details class="mcp-en"><summary>英文对照</summary><p>A breaking change is any modification that would cause existing implementations to fail or behave incorrectly, including:</p></details>

-删除或重命名字段

<details class="mcp-en"><summary>英文对照</summary><p>- Removing or renaming fields</p></details>

- 改变字段类型

<details class="mcp-en"><summary>英文对照</summary><p>- Changing field types</p></details>

- 改变现有行为的语义

<details class="mcp-en"><summary>英文对照</summary><p>- Altering the semantics of existing behavior</p></details>

- 增加新的所需字段

<details class="mcp-en"><summary>英文对照</summary><p>- Adding new required fields</p></details>

### 晋升为核心

当一个标准轨迹 SEP 在协议修订R中促进扩展到核心规范时，其特征是声明R或稍后的请求的核心行为，无论扩展是否被广告。 对于更早的修订，扩展的最后修订仍然适用，因此支持更早的修订的客户端应当继续将扩展发布广告。 扩展的规范在R发布后移动到 `specification/archived/` .

<details class="mcp-en"><summary>英文对照</summary><p>When a Standards Track SEP promotes an extension into the core specification in protocol revision R, the feature is core behavior for requests that declare R or later, whether or not the extension is advertised. For earlier revisions, the extension's final revision still applies, so a client that supports earlier revisions should keep advertising the extension. The extension's specification moves to &#96;specification/archived/&#96; once R is released.</p></details>

## 协议协商

客户端和服务器在各自的能力申报范围内，为 `extensions` 领域的扩展发布广告。

<details class="mcp-en"><summary>英文对照</summary><p>Clients and servers advertise their support for extensions in the &#96;extensions&#96; field within their respective capability declarations.</p></details>

以下例子使用协议版本 `2026-07-28` ，并随后使用。 关于 `2025-11-25` 和早期，参见初始化-基于版本。

[Initialization-Based Versions](https://modelcontextprotocol.io/extensions/overview#initialization-based-versions)

<details class="mcp-en"><summary>英文对照</summary><p>The examples below use protocol version &#96;2026-07-28&#96; and later. For &#96;2025-11-25&#96; and earlier, see Initialization-Based Versions.</p></details>

### 客户能力

客户在每一份请求中都发布 `_meta["io.modelcontextprotocol/clientCapabilities"]` 中扩展支持的广告：

<details class="mcp-en"><summary>英文对照</summary><p>Clients advertise extension support in &#96;_meta["io.modelcontextprotocol/clientCapabilities"]&#96; within each request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "tools/call",&#10;  "params": {&#10;    "name": "get_weather",&#10;    "arguments": {&#10;      "location": "New York"&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/protocolVersion": "2026-07-28",&#10;      "io.modelcontextprotocol/clientCapabilities": {&#10;        "extensions": {&#10;          "io.modelcontextprotocol/ui": {&#10;            "mimeTypes": ["text/html;profile=mcp-app"]&#10;          }&#10;        }&#10;      },&#10;      "io.modelcontextprotocol/clientInfo": {&#10;        "name": "ExampleClient",&#10;        "version": "1.0.0"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 服务器能力

服务器在 `server/discover` 回应中广告扩展支持：

<details class="mcp-en"><summary>英文对照</summary><p>Servers advertise extension support in the &#96;server/discover&#96; response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "supportedVersions": ["2026-07-28"],&#10;    "capabilities": {&#10;      "tools": {},&#10;      "extensions": {&#10;        "io.modelcontextprotocol/ui": {}&#10;      }&#10;    },&#10;    "_meta": {&#10;      "io.modelcontextprotocol/serverInfo": {&#10;        "name": "ExampleServer",&#10;        "version": "1.0.0"&#10;      }&#10;    },&#10;    "ttlMs": 3600000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

每个扩展名指定其设置对象的设置方案;一个空对象表示没有设置。

<details class="mcp-en"><summary>英文对照</summary><p>Each extension specifies the schema of its settings object; an empty object indicates no settings.</p></details>

### 初始化版本( O)

扩展版在版本 `2026-07-28` 中成为协议的正式部分。 在此之前，许多SDK，客户端，服务器已经就 `2025-11-25` 的扩展进行谈判，并在 `initialize` 握手期间更早，在请求中使用 `params.capabilities.extensions` ，在回应中使用 `result.capabilities.extensions` . 扩展标识符和设置对象遵循与上述相同的规则。

[生命周期](/mcp/zh/specification/2025-11-25/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Extensions became an official part of the protocol in version &#96;2026-07-28&#96;. Before that, many SDKs, clients, and servers already negotiated extensions on &#96;2025-11-25&#96; and earlier during the &#96;initialize&#96; handshake, using &#96;params.capabilities.extensions&#96; in the request and &#96;result.capabilities.extensions&#96; in the response. The extension identifiers and settings objects follow the same rules as above.</p></details>

**说明**

`extensions` 字段不是这些协议版本的已公布的图案的一部分，支持它不需要符合。 鼓励可携带 `capabilities.extensions` 至 `initialize` 的SDKs这样做，以便跨协议版本的扩展工作一致。 请检查date=中的日期值 (帮助) SDK 发送并接收此字段，扩展支持谈判协议版本。 如果对方的能力省略 `extensions` ，或省略了给定的扩展，则将该扩展视为不支持，并跟随Graceful退化。

[Graceful Degradation](https://modelcontextprotocol.io/extensions/overview#graceful-degradation)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;extensions&#96; field is not part of the published schemas for these protocol versions, and supporting it is not required for conformance. SDKs that can carry &#96;capabilities.extensions&#96; through &#96;initialize&#96; are encouraged to do so, so that extensions work consistently across protocol versions. Check that your SDK can send and receive this field, and that the extension supports the negotiated protocol version. If the other side's capabilities omit &#96;extensions&#96;, or omit a given extension, treat that extension as unsupported and follow Graceful Degradation.</p></details>

客户端请求

<details class="mcp-en"><summary>英文对照</summary><p>Client request</p></details>

客户端在 `initialize` 请求中发布扩展支持广告：

<details class="mcp-en"><summary>英文对照</summary><p>Clients advertise extension support in the &#96;initialize&#96; request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "initialize",&#10;  "params": {&#10;    "protocolVersion": "2025-11-25",&#10;    "capabilities": {&#10;      "elicitation": {},&#10;      "extensions": {&#10;        "io.modelcontextprotocol/ui": {&#10;          "mimeTypes": ["text/html;profile=mcp-app"]&#10;        }&#10;      }&#10;    },&#10;    "clientInfo": {&#10;      "name": "ExampleClient",&#10;      "version": "1.0.0"&#10;    }&#10;  }&#10;}</code></pre>

服务器响应

<details class="mcp-en"><summary>英文对照</summary><p>Server response</p></details>

服务器在 `initialize` 回应中广告扩展支持：

<details class="mcp-en"><summary>英文对照</summary><p>Servers advertise extension support in the &#96;initialize&#96; response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "protocolVersion": "2025-11-25",&#10;    "capabilities": {&#10;      "tools": {},&#10;      "extensions": {&#10;        "io.modelcontextprotocol/ui": {}&#10;      }&#10;    },&#10;    "serverInfo": {&#10;      "name": "ExampleServer",&#10;      "version": "1.0.0"&#10;    }&#10;  }&#10;}</code></pre>

### 重大退化

如果一方支持扩展，而另一方则不支持，则支持方需要要么回归核心协议行为，要么在扩展为强制的情况下以适当的错误拒绝请求。

<details class="mcp-en"><summary>英文对照</summary><p>If one side supports an extension but the other doesn't, the supporting side needs to either fall back to core protocol behavior or reject the request with an appropriate error if the extension is mandatory.</p></details>

记录你扩展时的预期退步行为是个很好的做法 例如，一个提供UI增强工具的服务器，应该仍然会返回不支持UI扩展的客户端有意义的文本内容。 另一方面，一个需要特定认证扩展的服务器可以拒绝不支持它的客户端的连接。

<details class="mcp-en"><summary>英文对照</summary><p>It's a good practice to document expected fallback behavior in your extension. For example, a server offering UI-enhanced tools should still return meaningful text content for clients that don't support the UI extension. On the other hand, a server that requires a specific authentication extension can reject connections from clients that don't support it.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
