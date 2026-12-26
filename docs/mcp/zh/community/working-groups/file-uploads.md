---
title: "文件上传工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 文件上传工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/file-uploads.mdx)

> File Uploads Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 文件上传工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP File Uploads Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

文件上传工作组的存在是为了定义 MCP 工具和引申请求如何声明文件输入，以便主机可以呈现本地文件拾取器，并将用户选择的文件内容传递给服务器。 今天，需要用户文件的服务器会求助于传言指令，要求获得基础64字符串或本地路径，这会产生不一致的UX，并将编码细节推向终端用户。 该工作组将在 SEP -2356的基础上，为文件输入和传送文件的线条格式的申报规定一个最低限度的、计划级别的机制。 作为次要目标，WG覆盖了工具如何返回一个对一个 JSON-RPC 消息来说太大的文件或者需要授权才能获取的文件。

[SEP-2356](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2356)

<details class="mcp-en"><summary>英文对照</summary><p>The File Uploads Working Group exists to define how MCP tools and elicitation requests declare file inputs so that hosts can present native file pickers and pass user-selected file content to servers. Today, servers that need a file from the user resort to prose instructions asking for base64 strings or local paths, which produces inconsistent UX and pushes encoding details onto end users. This WG will specify a minimal, schema-level mechanism for declaring file inputs and the wire format for delivering them, anchored on SEP-2356. As a secondary goal, the WG covers how a tool returns a file that is too large for a JSON-RPC message or that needs authorization to fetch.</p></details>

## 适用范围

### 范围

- 规范工作： SEPs 定义工具输入计划上的声明文件输入描述符和引申请求计划，文件内容的线条编码，以及主机侧处理要求。

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: SEPs defining declarative file input descriptors on tool input schemas and elicitation request schemas, the wire encoding for file content, and host-side handling requirements.</p></details>

-文件下载(二级):工具如何返回一个对一个 JSON-RPC 消息来说太大的文件或需要授权才能获取的文件。 上传工作要优先进行。

<details class="mcp-en"><summary>英文对照</summary><p>- File Downloads (secondary): How a tool returns a file that is too large for a JSON-RPC message or that needs authorization to fetch. Upload work takes priority.</p></details>

- 参考执行：SDK类型和帮助器用于 `FileInputDescriptor` ，数据URI编码，以及显示采摘器引用和值替代的样本主机流。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference Implementations: SDK types and helpers for &#96;FileInputDescriptor&#96;, data URI encoding, and a sample host flow demonstrating picker invocation and value substitution.</p></details>

- 交叉式关切：与 MCP Apps 工作组协调，其中嵌入式UI表面呈现自己的文件拾取器，与安全IG协调主机侧面验证要求。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Concerns: Coordination with the MCP Apps WG where embedded UI surfaces present their own file pickers, and with the Security IG on host-side validation requirements.</p></details>

文件：涵盖文件输入声明的规范部分，以及目前使用临时用户基础64指令的服务器的迁移指南。

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: Specification sections covering file input declaration and a migration guide for servers currently using ad-hoc base64 instructions.</p></details>

### 范围外

- 服务器对客户发送小文件，资源 `BlobResourceContents` 已经覆盖。

<details class="mcp-en"><summary>英文对照</summary><p>- Server-to-client delivery of small files, which Resources and &#96;BlobResourceContents&#96; already cover.</p></details>

- 改变传输层或会话模式。

<details class="mcp-en"><summary>英文对照</summary><p>- Changes to the transport layer or session model.</p></details>

该工作组可以评价诸如流线、块状转移或预先签名的上传URL等方法，作为其设计工作的一部分;这些土地在初始 SEP 或后续是工作组的决定，而不是宪章限制。

<details class="mcp-en"><summary>英文对照</summary><p>The WG may evaluate approaches such as streaming, chunked transfer, or presigned upload URLs as part of its design work; whether those land in the initial SEP or a follow-up is a WG decision rather than a charter constraint.</p></details>

### 相关团体

- MCP Apps WG——嵌入式app UI可能表面显示自己的文件拾取器;描述器格式应该可以在此上下文中重新使用。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps WG — embedded app UIs may surface their own file pickers; the descriptor format should be reusable in that context.</p></details>

- Security IG——用户提供的文件内容( SEP 参考OWASP ASVS V5用于一般上传卫生)的主机侧验证要求。

[安全兴趣组章程](/mcp/zh/community/interest-groups/security) · [OWASP ASVS V5](https://owasp.org/projects/asvs)

<details class="mcp-en"><summary>英文对照</summary><p>- Security IG — host-side validation requirements for user-supplied file content (the SEP references OWASP ASVS V5 for general upload hygiene).</p></details>

- 工具说明 IG——文件输入描述符是输入参数元数据的一种形式，应该与更广泛的注释分类学保持一致。

<details class="mcp-en"><summary>英文对照</summary><p>- Tool Annotations IG — file input descriptors are a form of input-parameter metadata and should remain consistent with the broader annotation taxonomy.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 登·德利马尔斯基<br><small>Den Delimarsky</small> | 炭疽<br><small>Anthropic</small> | @localden<br>[@localden](https://github.com/localden) | 初次<br><small>Initial</small> |

由Den Delimarsky(@localden)和Nick Cooper(@nickcoai)赞助。

[@localden](https://github.com/localden) · [@nickcoai](https://github.com/nickcoai)

<details class="mcp-en"><summary>英文对照</summary><p>Sponsored by Den Delimarsky (@localden) and Nick Cooper (@nickcoai).</p></details>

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
| 登·德利马尔斯基<br><small>Den Delimarsky</small> | 炭疽<br><small>Anthropic</small> | @localden<br>[@localden](https://github.com/localden) |  | 铅<br><small>Lead</small> |
| 尼克·库珀<br><small>Nick Cooper</small> | OpenAI 打开自动自动交换器<br><small>OpenAI</small> | @nickcoai<br>[@nickcoai](https://github.com/nickcoai) |  | 工作组成员<br><small>WG Member</small> |
| 奧利維亞·查菲克(英语：Olivier Chafik)<br><small>Olivier Chafik</small> | 炭疽<br><small>Anthropic</small> | @ochafik<br>[@ochafik](https://github.com/ochafik) |  | 工作组成员<br><small>WG Member</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每两周<br><small>Biweekly</small> | 30分钟<br><small>30 min</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

迪斯科德： `#file-uploads-wg` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>Discord: &#96;#file-uploads-wg&#96;</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| SEP - 2356: 声明文件输入<br><small>SEP-2356: Declarative file inputs</small><br>[参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2356) | 草案<br><small>Draft</small> | 5月底<br><small>End May</small> | @ochafik<br>[@ochafik](https://github.com/ochafik) |
| TypeScript SDK 参考执行<br><small>TypeScript SDK reference implementation</small> | — | 5月底<br><small>End May</small> | @ochafik<br>[@ochafik](https://github.com/ochafik) |
| 第二层参考实施<br><small>Reference implementation in a second Tier-1 SDK</small> | — | 6月底<br><small>End June</small> | TBD |

### 成功标准

- 被接受 SEP 定义文件输入描述符和线编码。

<details class="mcp-en"><summary>英文对照</summary><p>- An accepted SEP defining the file input descriptor and wire encoding.</p></details>

-至少两个一级SDK的参考执行。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference implementations in at least two Tier-1 SDKs.</p></details>

-至少一个制作主机从描述器中制作本地文件拾取器。

<details class="mcp-en"><summary>英文对照</summary><p>- At least one production host rendering a native file picker from the descriptor.</p></details>

- 新的计划关键词的合规测试覆盖。

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance test coverage for the new schema keyword.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-04-23 | 最初章程<br><small>Initial charter</small> |
| 2026-10-21 | 将文件下载添加到范围中作为次要项目<br><small>Add file downloads to scope as a secondary item</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
