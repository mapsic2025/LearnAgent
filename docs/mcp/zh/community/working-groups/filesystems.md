---
title: "文件系统工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 文件系统工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/filesystems.mdx)

> Filesystems Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 文件系统工作组宪章。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Filesystems Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

Filesystems工作组的存在是为了将 MCP 资源与一般文件系统语义一致，这样 MCP 客户端就有一个接口，用于发现，检索和修改跨源的文件系统形状资源，并且可以高效地做到这一点。 Agent平台正在聚合，将服务作为文件系统向模型展示，资源已经根据一个 `file://` 方案处理URI的内容，规范定义为识别"行为类似文件系统的资源". WG将确定哪个文件系统语义适合 MCP ，并产生一个或多个将这些语义一致应用到资源中的扩展音轨 SEPs .

[资源（Resources）](/mcp/zh/specification/draft/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>The Filesystems Working Group exists to align MCP Resources with general filesystem semantics, so that MCP clients have one interface for discovering, retrieving and modifying filesystem-shaped resources across sources, and can do so efficiently. Agent platforms are converging on presenting services to models as filesystems, and Resources already addresses content by URI under a &#96;file://&#96; scheme the specification defines as identifying "resources that behave like a filesystem". The WG will determine which filesystem semantics fit MCP and produce one or more Extensions Track SEPs that apply those semantics consistently to Resources.</p></details>

## 适用范围

### 范围

- 规范工作：一个或多个扩展音轨 SEPs 定义资源操作，涵盖：

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: One or more Extensions Track SEPs defining resource operations, covering:</p></details>

1. 范围化的列表和目录的横贯。 调查范围为URI的层次意识列表，包括一个列出URI以下一个级别，类似于 `readdir` ，整个亚树的转动，以及两者与现有平面 `resources/list` 操作的关系。

<details class="mcp-en"><summary>英文对照</summary><p>1. Scoped listing and directory traversal. Investigate hierarchy-aware listing scoped to a URI, including an operation that enumerates one level below a URI, analogous to &#96;readdir&#96;, traversal of a whole subtree, and how both relate to the existing flat &#96;resources/list&#96; operation.</p></details>

2. 服务器侧搜索。 调查服务器评价的搜索和 glob 匹配，这样客户端就可以在不列出和读取每个资源的情况下找到内容。 这超出了资源模板，它描述了服务器接受的URIs. 与范围化的上市和 traversal 一起，它涵盖了客户端如何在服务器上发现内容。

<details class="mcp-en"><summary>英文对照</summary><p>2. Server-side search. Investigate search and glob matching evaluated by the server, so a client can find content without listing and reading every resource. This goes beyond resource templates, which describe the URIs a server accepts. Together with scoped listing and traversal, this covers how a client discovers content on a server.</p></details>

3. 读语义。 调查哪个文件系统读取语义适合 MCP ，包括一个请求中数个URI的批量读取，以及协议是否能够支持一个 `seek` 操作。

<details class="mcp-en"><summary>英文对照</summary><p>3. Read semantics. Investigate which filesystem read semantics fit MCP, including bulk reads of several URIs in one request and whether the protocol can support a &#96;seek&#96; operation.</p></details>

4. 写作和元数据操作。 定义创建，更新，删除，并定义一个元数据读作( `stat` )，该元数据在不获取正文的情况下，为一个URI回答存在，大小和最后修改。

<details class="mcp-en"><summary>英文对照</summary><p>4. Write and metadata operations. Define create, update, delete, and a metadata read (&#96;stat&#96;) that answers existence, size and last-modified for one URI without fetching the body.</p></details>

5. 乐观的货币控制。 指定两个作者如何避免丢失更新，以及客户端如何在创建或默认前提下创建资源。

<details class="mcp-en"><summary>英文对照</summary><p>5. Optimistic concurrency control. Specify how two writers avoid a lost update, and how a client creates a resource under a create-if-absent precondition.</p></details>

6. 输入错误。 定义资源操作的错误，例如找不到，已经存在，先决条件失败和权限被拒绝，因此客户端在服务器之间处理失败。 目前，一个缺失的资源返回通用 `-32602` (Invalid Params).

<details class="mcp-en"><summary>英文对照</summary><p>6. Typed errors. Define errors for resource operations, e.g. not found, already exists, precondition failed and permission denied, so a client handles a failure the same way across servers. Currently, a missing resource returns the generic &#96;-32602&#96; (Invalid Params).</p></details>

7. 更改通知和缓冲 指定文件系统操作如何与 `notifications/resources/updated` ，时间到存在和缓存范围字段 `ttlMs` 和 `cacheScope` ，以及 `lastModified` 注释相互作用。

<details class="mcp-en"><summary>英文对照</summary><p>7. Change notification and caching. Specify how filesystem operations interact with &#96;notifications/resources/updated&#96;, the time-to-live and cache scope fields &#96;ttlMs&#96; and &#96;cacheScope&#96;, and the &#96;lastModified&#96; annotation.</p></details>

- 交叉关切：协调将这种原始内容扩展为一种连贯设计的建议。 SEP - 2571，代理协调资源提交建议 `resources/create` 和 `resources/delete` . SEP - 2532，二进制内容交付的资源流建议 `resources/stream` . SEP -1708, MCP 客户端-Brokeyed Files System Access 提出 `files/*` 方法家族站在资源旁，并于2026年1月23日关闭。

[参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2571) · [参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2532) · [参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1708)

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Concerns: Reconcile the proposals that extend this primitive into one coherent design. SEP-2571, Resource Submission for Agent Coordination proposes &#96;resources/create&#96; and &#96;resources/delete&#96;. SEP-2532, Resource Streaming for Binary Content Delivery proposes &#96;resources/stream&#96;. SEP-1708, MCP Client-Brokered Filesystem Access proposed a &#96;files/*&#96; method family standing beside Resources, and closed on 23 January 2026.</p></details>

- 文档：在规范中记录所采纳的文件系统语义，并为服务器作者在资源操作和基于工具的操作之间作出选择提供指导。

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: Document the adopted filesystem semantics in the specification, and give server authors guidance on choosing between a resource operation and a tool-based one.</p></details>

### 范围外

- 平行 `files/*` 原始站在资源旁边。 该工作组扩大了现有的原始资源。

<details class="mcp-en"><summary>英文对照</summary><p>- A parallel &#96;files/*&#96; primitive standing beside Resources. The WG broadens the existing Resources primitive.</p></details>

- POSIX或另一个操作系统的文件系统API的完整映射。 WG将选择符合客户端-服务器协议的语义，并记录任何排除的理由。

<details class="mcp-en"><summary>英文对照</summary><p>- A complete mapping of POSIX or another operating system's filesystem API. The WG will select the semantics that fit a client-server protocol and document the rationale for any exclusions.</p></details>

- 东道方沙盒和本地磁盘语义学。 WG使客户端和服务器的线条格式标准化。 寄存器如何将资源实现到文件系统中，因为模型仍然会成为寄存器的关心事项。

<details class="mcp-en"><summary>英文对照</summary><p>- Host-side sandbox and local-disk semantics. The WG standardizes the client and server wire format. How a host materializes resources into a filesystem for the model stays a host concern.</p></details>

-文件系统操作的授权政策，除了说明现有 MCP 授权规范适用的地方外。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization policy for filesystem operations, beyond stating where the existing MCP authorization specification applies.</p></details>

### 相关团体

-文件上传WG 两种组合都将内容传输到服务器。 需要协调上传导向的流程结束和资源写入操作开始的地方。 发现，搜索，元数据以及小内线写法并不依赖于大内容的传输，可以独立地进行进展。 工具已经返回资源链接，因此各组还应商定一个获取文件的工具输入是否能够引用资源。

<details class="mcp-en"><summary>英文对照</summary><p>- File Uploads WG. Both groups transfer content to a server. Coordination is needed on where an upload-oriented flow ends and a resource write operation begins. Discovery, search, metadata and small inline writes do not depend on large-content transfer, and can progress independently of it. Tools already return resource links, so the groups should also agree on whether a tool input that takes a file can take a reference to a Resource.</p></details>

- 技能超越 MCP 工作组。 已出版的"技能扩展"使用资源读取文件，并定义可选目录读取。 它不依赖于文件系统写入操作;协调未来影响技能的资源操作。

[通过 MCP 提供技能的工作组章程](/mcp/zh/community/working-groups/skills-over-mcp) · [技能扩展](/mcp/zh/extensions/skills/overview)

<details class="mcp-en"><summary>英文对照</summary><p>- Skills Over MCP WG. The published Skills extension uses Resources for file reads and defines optional directory reading. It does not depend on filesystem write operations; coordinate on future resource operations that affect skills.</p></details>

- 探员IG。 多代理和工作协调系统是共享文件系统语义学的驱动消费者。

<details class="mcp-en"><summary>英文对照</summary><p>- Agents IG. Multi-agent and job orchestration systems are the motivating consumers of shared filesystem semantics.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 萨姆哈夫·科塔里<br><small>Sambhav Kothari</small> | 彭博社<br><small>Bloomberg</small> | @sambhav<br>[@sambhav](https://github.com/sambhav) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 奥拉·洪格福德<br><small>Ola Hungerford</small> | 诺德斯特罗姆<br><small>Nordstrom</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 丹尼尔·特梅斯根<br><small>Daniel Temesgen</small> | 彭博社<br><small>Bloomberg</small> | @DanielTemesgen<br>[@DanielTemesgen](https://github.com/DanielTemesgen) | 初次<br><small>Initial</small> |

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
| 迈克尔·查赫(Michael Cheh)<br><small>Michael Cheah</small> | 彭博社<br><small>Bloomberg</small> | @michaelcheah<br>[@michaelcheah](https://github.com/michaelcheah) |  | 工作组成员<br><small>WG Member</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每两周<br><small>Biweekly</small> | 60分钟<br><small>60 minutes</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

迪斯科德： `#filesystems-wg` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>Discord: &#96;#filesystems-wg&#96;.</p></details>

注意：以上为暂定。 一旦第一次工作会议确定，就可改变这一规定。

<details class="mcp-en"><summary>英文对照</summary><p>Note The cadence above is provisional. This is subject to change once the first working session sets it.</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| SEP :资源的文件系统操作<br><small>SEP: Filesystem Operations for Resources</small> | 设定<br><small>Ideating</small> |  | TBD |
| 与作者一起接受 SEP - 2571<br><small>Take up SEP-2571 with its author</small> | 设定<br><small>Ideating</small> |  | TBD |

该团体的第一部作品是与其作者一起着手 SEP -2571，因为其已经涵盖创作和删除。

<details class="mcp-en"><summary>英文对照</summary><p>The group's first act is to take up SEP-2571 with its author, since it already covers create and delete.</p></details>

### 成功标准

- 一个或多个被接受的扩展音轨 SEPs 定义范围化的列表和目录 traversal，服务器侧搜索，以及支持的读，写和元数据语义，包括批量读取。 被接受的工作必须记录工作组关于 `seek` 的结论，定义乐观的货币控制机制和一组打出的误差，并具体说明与 `notifications/resources/updated` , `ttlMs` , `cacheScope` 和 `lastModified` 的相互作用。

<details class="mcp-en"><summary>英文对照</summary><p>- One or more accepted Extensions Track SEPs defining scoped listing and directory traversal, server-side search, and the supported read, write and metadata semantics, including bulk reads. The accepted work must record the WG's conclusion on &#96;seek&#96;, define an optimistic concurrency control mechanism and a set of typed errors, and specify the interaction with &#96;notifications/resources/updated&#96;, &#96;ttlMs&#96;, &#96;cacheScope&#96; and &#96;lastModified&#96;.</p></details>

- 每一个建议都解决了 SEP -2571和 SEP -2532在撰写时是开放的，每个最终都应折叠成叠，替换，或明确范围化。

<details class="mcp-en"><summary>英文对照</summary><p>- Each proposal in this space resolved. SEP-2571 and SEP-2532 are open at time of writing, and each should end up folded in, superseded, or explicitly scoped out.</p></details>

-至少两个一级SDK的参考执行。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference implementations in at least two Tier 1 SDKs.</p></details>

- 两项独立的服务器执行，针对一个普通客户端执行所通过的文件系统操作。

<details class="mcp-en"><summary>英文对照</summary><p>- Two independent server implementations exercising the adopted filesystem operations against a common client.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-10-27 | 在资源范围中添加搜索、批量读取和输入错误<br><small>Add search, bulk reads and typed errors to resource scope</small> |
| 2026-09-10 | 扩展文件系统语义范围<br><small>Broaden scope to filesystem semantics</small> |
| 2026-08-24 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
