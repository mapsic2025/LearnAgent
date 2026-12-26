---
title: "拦截器工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 拦截器工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/interceptors.mdx)

> Interceptors Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 拦截者工作组宪章。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Interceptors Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

拦截者工作组的存在是为了规范上下文操作在物剂生命周期的关键点被拦截、验证和转变的方式。 这涵盖 MCP ——工具引用，资源访问，即时处理，采样，引领等定义操作，以及塑造代理环境的任何其他操作——包括LLM完成和自定义应用程序专用工作流程。 生态系统正在形成一种无序的侧车、代理车和交叉性关切的通道，这些关切基本上无法重复使用，无法互通，从而造成了M×N一体化问题。 工作组将制作规范扩展和参考执行，将拦截器定义为一种新的 MCP 原始，有两种类型——验证器(检查和返回通过/失效决定)和变异器(转换上下文载荷)——通过 MCP 的现有 JSON-RPC 可以发现和援引。 包括流程中、侧车和远程服务在内的各种部署模式。

<details class="mcp-en"><summary>英文对照</summary><p>The Interceptors Working Group exists to standardize how context operations are intercepted, validated, and transformed at key points in the agentic lifecycle. This covers MCP-defined operations such as tool invocations, resource access, prompt handling, sampling, and elicitation, as well as any other operation that shapes agent context — including LLM completions and custom application-specific workflows. The ecosystem is developing a sprawling landscape of sidecars, proxies, and gateways for cross-cutting concerns that are largely non-reusable and non-interoperable, creating an M × N integration problem. The WG will produce specification extensions and reference implementations that define interceptors as a new MCP primitive with two types — validators (inspect and return pass/fail decisions) and mutators (transform context payloads) — discoverable and invocable through MCP's existing JSON-RPC patterns across deployment models including in-process, sidecar, and remote service.</p></details>

## 适用范围

### 范围

- 规范工作： SEPs 定义截取器原始型——验证器和变异器类型， MCP 操作的生命周期事件钩(工具调用，资源读取，即时获取，采样，引出)，并可扩展至非 MCP 上下文操作(LLM完成，自定义工作流程)，信任边界-意识执行模式， 优先级链式命令，以及审计模式语义。

<details class="mcp-en"><summary>英文对照</summary><p>- Specification Work: SEPs defining the interceptor primitive — validator and mutator types, lifecycle event hooks for MCP operations (tool calls, resource reads, prompt gets, sampling, elicitation) and extensible to non-MCP context operations (LLM completions, custom workflows), trust-boundary-aware execution model, priority-based chain ordering, and audit mode semantics.</p></details>

- 参考执行：用于建筑拦截器的多语言SDK库，样本拦截器(PII 编辑，schema 验证，审计记录)，常见的拦截器侧车/代跑时间，以及用于拦截器引用和测试的CLI客户端。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference Implementations: Multi-language SDK libraries for building interceptors, sample interceptors (PII redaction, schema validation, audit logging), a common interceptor sidecar/proxy runtime, and a CLI client for interceptor invocation and testing.</p></details>

- 交叉关切：传输一级拦截点、基于网关的部署模式以及与路线和政策层的互动(见相关组别)。

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-Cutting Concerns: Transport-level interception points, gateway-based deployment patterns, and interplay with routing and policy layers (see Related Groups).</p></details>

-文件：规范部分，包括拦截器的编写、部署模型(在编、侧车、远程服务)、链式配置和从临时中间软件方式的迁移指导。

<details class="mcp-en"><summary>英文对照</summary><p>- Documentation: Specification sections covering interceptor authoring, deployment models (in-process, sidecar, remote service), chain configuration, and migration guidance from ad-hoc middleware approaches.</p></details>

### 范围外

-客户端特定钩执行细节(如 Claude Code 内部钩执行引擎)——WG规范协议级接口，而非主机内部。

<details class="mcp-en"><summary>英文对照</summary><p>- Client-specific hook implementation details (e.g., Claude Code's internal hook execution engine) — the WG standardizes the protocol-level interface, not host internals.</p></details>

- 传输层电线格式或会话模型变化(由传输工作组拥有)。

<details class="mcp-en"><summary>英文对照</summary><p>- Transport-layer wire format or session model changes (owned by the Transports WG).</p></details>

- 通用中件或代理基础设施超出 MCP 协议要求的范围。

<details class="mcp-en"><summary>英文对照</summary><p>- General-purpose middleware or proxy infrastructure beyond what the MCP protocol requires.</p></details>

### 相关团体

- 传输WG——拦截器运行在 MCP 信息流上，其交付行为取决于传输;传输级别拦截点需要协调。

[传输工作组章程](/mcp/zh/community/working-groups/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Transports WG — interceptors operate on MCP message flows whose delivery behavior depends on the transport; coordination needed on transport-level interception points.</p></details>

- 网关——网关是拦截器的关键部署模式;需要协调网关拦截器模式，并就路线、政策和可观察性问题共同关切。

<details class="mcp-en"><summary>英文对照</summary><p>- Gateways IG — gateways are a key deployment model for interceptors; coordination needed on gateway-based interceptor patterns and shared concerns around routing, policy, and observability.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 萨姆哈夫·科塔里<br><small>Sambhav Kothari</small> | 彭博社<br><small>Bloomberg</small> | @sambhav<br>[@sambhav](https://github.com/sambhav) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 佩德·霍尔德·佩德森(英语：Peder Holdgaard Pedersen).<br><small>Peder Holdgaard Pedersen</small> | 萨克索银行<br><small>Saxo Bank</small> | @PederHP<br>[@PederHP](https://github.com/PederHP) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 库尔特·德吉奥里奥<br><small>Kurt Degiorgio</small> | 彭博社<br><small>Bloomberg</small> | @degiorgio<br>[@degiorgio](https://github.com/degiorgio) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 吴杰贞<br><small>Uk-Jae Jeong</small> | 彭博社<br><small>Bloomberg</small> | @jeongukjae<br>[@jeongukjae](https://github.com/jeongukjae) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 奥拉·洪格福德<br><small>Ola Hungerford</small> | 诺德斯特罗姆<br><small>Nordstrom</small> | @olaservo<br>[@olaservo](https://github.com/olaservo) | 初次<br><small>Initial</small> |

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
| 工作会议<br><small>Working Session</small> | 每两周<br><small>Biweekly</small> | 60分钟<br><small>60 minutes</small> | 技术讨论、提案审查<br><small>Technical discussion, proposal review</small> |

## 资源

- 实验扩展存储器：模型文本protocol/实验-ext-internessors

[参考链接](https://github.com/modelcontextprotocol/experimental-ext-interceptors)

<details class="mcp-en"><summary>英文对照</summary><p>- Experimental extension repository: modelcontextprotocol/experimental-ext-interceptors</p></details>

- 动机： SEP - 1763

[SEP-1763](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1763)

<details class="mcp-en"><summary>英文对照</summary><p>- Motivation: SEP-1763</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| SEP - 1763: 截击器<br><small>SEP-1763: Interceptors</small> | 草案<br><small>Draft</small> |  | TBD |
| 抽样拦截器(PII编辑、计划验证、审计记录)<br><small>Sample interceptors (PII redaction, schema validation, audit logging)</small> | 执行中<br><small>In Progress</small> |  | TBD |
| 常见的拦截器侧车运行时间<br><small>Common interceptor sidecar runtime</small> | 设定<br><small>Ideating</small> |  | TBD |
| 用于拦截和测试的 CLI 客户端<br><small>CLI client for interceptor invocation and testing</small> | 设定<br><small>Ideating</small> |  | TBD |
| GO SDK的参考执行<br><small>Reference implementation in Go SDK</small> | 执行中<br><small>In Progress</small> |  | TBD |
| C\# SDK 参考执行<br><small>Reference implementation in C# SDK</small> | 执行中<br><small>In Progress</small> |  | TBD |

### 成功标准

- 被接受 SEP 定义拦截器原始(验证器，变异器)，生命周期事件钩，以及信任-边界-意识链执行。

<details class="mcp-en"><summary>英文对照</summary><p>- An accepted SEP defining the interceptor primitive (validators, mutators), lifecycle event hooks, and trust-boundary-aware chain execution.</p></details>

-至少两个一级SDK的参考执行(Go,C\#)。

<details class="mcp-en"><summary>英文对照</summary><p>- Reference implementations in at least two Tier-1 SDKs (Go, C#).</p></details>

- 普通的截击机侧车运行时间，使平台小组能够在不修改个人 MCP 服务器的情况下部署截击机。

<details class="mcp-en"><summary>英文对照</summary><p>- A common interceptor sidecar runtime enabling platform teams to deploy interceptors without modifying individual MCP servers.</p></details>

- 拦截器引用和测试的CLI工具。

<details class="mcp-en"><summary>英文对照</summary><p>- CLI tooling for interceptor invocation and testing.</p></details>

- 展示各种部署模式(在编、侧车、远程服务)的互操作性。

<details class="mcp-en"><summary>英文对照</summary><p>- Demonstrated interoperability across deployment models (in-process, sidecar, remote service).</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-04-21 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
