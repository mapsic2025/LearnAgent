---
title: "科学计算兴趣组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 科学计算兴趣组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/interest-groups/scientific-computing.mdx)

> Scientific Computing Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 科学计算利益集团章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Scientific Computing Interest Group.</p></details>

## 分组类型

利益集团

<details class="mcp-en"><summary>英文对照</summary><p>Interest Group</p></details>

## 任务说明

科学计算兴趣小组探索在科学和工程工作流程中将案例用于 MCP . 利益集团收集研究和行业从业人员的案例，以了解任何需要扩展发展或改进协议的漏洞，从而可能导致工作组的成立。

<details class="mcp-en"><summary>英文对照</summary><p>The Scientific Computing Interest Group explores use cases for MCP in scientific and engineering workflows. The interest group gathers use cases from research and industry practitioners to understand any gaps that would warrant extension development or protocol improvements, which may lead to the formation of working groups.</p></details>

## 适用范围

### 范围

- 数量、单位、不确定性：表示物理量，包括计量单位、维度信息、工具投入和产出的不确定性以及数量种类，以便代理人和客户建立保护栏，强制执行物理约束

<details class="mcp-en"><summary>英文对照</summary><p>- Quantities, units, uncertainty: representing physical quantities with units of measure, dimensional information, uncertainty in tool inputs and outputs, and quantity kinds, so that agents and clients can establish guardrails to enforce physical constraints</p></details>

- 复制和来源：获取参数、软件和解析器版本，以及复制通过 MCP 获得的计算结果所需的其他投入

<details class="mcp-en"><summary>英文对照</summary><p>- Reproducibility and provenance: capturing the parameters, software and solver versions, and other inputs needed to reproduce computational results obtained through MCP</p></details>

- 阵列和数字数据集：传送对模型上下文来说太大的阵列、变压器、表列数据和数据集，包括如何将这类载荷参考和传递给工具

<details class="mcp-en"><summary>英文对照</summary><p>- Arrays and numerical datasets: conveying arrays, tensors, tabular data, and datasets that are too large for a model's context, including how such payloads are referenced and passed to tools</p></details>

- 长期运行的计算：模拟、解析器运行、批量或HPC工作提交，以及它们如何映射到 MCP 的任务架构上，以便同步执行、进度和取消机制

<details class="mcp-en"><summary>英文对照</summary><p>- Long-running computation: simulations, solver runs, and batch or HPC job submission, and how they map onto MCP's tasks architecture for asynchronous execution, progress, and cancellation mechanisms</p></details>

- 与现有科学标准互操作性： MCP 应如何与既定域格式、词汇和本体学相联系，而不是重新发明它们

<details class="mcp-en"><summary>英文对照</summary><p>- Interoperability with existing scientific standards: how MCP should relate to established domain formats, vocabularies, and ontologies rather than re-inventing them</p></details>

- 确定跨领域使用情况：收集物理学、化学、生物学、地球和气候科学、天文学和工程方面的要求，并查明经常性要求

<details class="mcp-en"><summary>英文对照</summary><p>- Cross-domain use-case determination: collecting requirements from physics, chemistry, biology, earth and climate science, astronomy, and engineering, and identifying recurring requirements</p></details>

### 范围外

- 界定科学数据格式或词汇：现有标准机构和社区维持单位系统、文件格式和域内肿瘤;这一组讨论 MCP 如何与它们相互操作，而不是如何设计它们

<details class="mcp-en"><summary>英文对照</summary><p>- Defining scientific data formats or vocabularies: unit systems, file formats, and domain ontologies are maintained by existing standards bodies and communities; this group discusses how MCP interoperates with them, not how they should be designed</p></details>

- 构建或维护域 MCP 服务器：用于特定软件包，代码或数据集的单个服务器是组内使用大小写收集的宝贵投入，但构建它们不是协议工作。

<details class="mcp-en"><summary>英文对照</summary><p>- Building or maintaining domain MCP servers: individual servers for a particular software package, code, or dataset are valuable inputs to the group's use-case gathering, but building them is not protocol work</p></details>

- 授权和身份力学： OAuth 流量、范围和象征性处理属于授权IG

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization and identity mechanics: OAuth flows, scopes, and token handling belong to the Authorization IG</p></details>

### 相关团体

- 任务和活动工作组：任务是高性能计算长期模拟和工作提交工作流程的基础

[任务与事件工作组章程](/mcp/zh/community/working-groups/tasks-events)

<details class="mcp-en"><summary>英文对照</summary><p>- Tasks and Events WG: Tasks are the foundation for the long-running simulation and job-submission workflows for high-performance computing</p></details>

- 拦截器WG:拦截器是验证客户端与服务器之间正确性和使单位正常化的潜在执行路径

[拦截器工作组章程](/mcp/zh/community/working-groups/interceptors)

<details class="mcp-en"><summary>英文对照</summary><p>- Interceptors WG: interceptors are a potential implementation path for validating correctness and normalizing units between clients and servers</p></details>

-文件上传WG:输入数据集、网格和几何文件，以及其他大型文件必须加以考虑

[文件上传工作组章程](/mcp/zh/community/working-groups/file-uploads)

<details class="mcp-en"><summary>英文对照</summary><p>- File Uploads WG: input datasets, mesh and geometry files, and other large files must be considered</p></details>

- 逐步披露工作组：科学服务器经常暴露出大型、分级的工具表面，这些表面激励组织超越平面清单

[渐进式披露工作组章程](/mcp/zh/community/working-groups/progressive-disclosure)

<details class="mcp-en"><summary>英文对照</summary><p>- Progressive Disclosure WG: scientific servers often expose large, hierarchical tool surfaces that motivate organization beyond flat lists</p></details>

- 登记册工作组：出版和发现共享科学软件和数据集的服务器与登记册元数据交叉

[注册表工作组章程](/mcp/zh/community/working-groups/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Registry WG: publishing and discovering servers for shared scientific software and datasets intersects with registry metadata</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 主持人<br><small>Facilitator</small> | 科里·金尼(英语：Cory Kinney)<br><small>Cory Kinney</small> | — | @corykinney<br>[@corykinney](https://github.com/corykinney) | 初次<br><small>Initial</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | TBD | TBD | 共享使用个案，技术讨论<br><small>Use-case sharing, technical discussion</small> |

向任何人开放。 加入\#科学-计算-大频道\_ MCP 贡献者Discord.

[\#scientific-computing-ig](https://discord.com/channels/1358869848138059966/1540132675174535228) · [社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Open to anyone. Join the #scientific-computing-ig channel on the MCP Contributors Discord.</p></details>

## 讨论议题

以下主题构成IG的初始议程。 这份清单并非详尽无遗，随着工作组确定新的关注领域，将不断演变。

<details class="mcp-en"><summary>英文对照</summary><p>The following themes form the IG's initial agenda. This list is not exhaustive and will evolve as the group identifies new areas of interest.</p></details>

| 项目<br><small>Item</small> | 名称<br><small>Name</small> | 状态<br><small>Status</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| — | 量的扩展：工具图中的单位、尺寸和语义<br><small>Quantities extension: units, dimensions, and semantics in tool schemas</small> | 打开<br><small>Open</small> | — |
| — | 复制：计算结果的来源和元数据版本<br><small>Reproducibility: provenance and versioning metadata for computed results</small> | 打开<br><small>Open</small> | — |
| — | 标准互操作性：与 MCP 现有科学格式和词汇有关<br><small>Standards interoperability: relating MCP to existing scientific formats and vocabularies</small> | 打开<br><small>Open</small> | — |

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-08-24 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
