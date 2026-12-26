---
title: "治理与项目管理"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 治理与项目管理

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/governance.mdx)

> Governance and Stewardship
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

了解 模型上下文协议 的治理结构和如何参与社区

<details class="mcp-en"><summary>英文对照</summary><p>Learn about the Model Context Protocol's governance structure and how to participate in the community</p></details>

模型上下文协议 ( MCP )遵循正式治理模式，以确保透明的决策和社区参与。 本文件概述了项目的组织方式和决定方式。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) follows a formal governance model to ensure transparent decision-making and community participation. This document outlines how the project is organized and how decisions are made.</p></details>

## 一般项目政策

模型上下文协议 已建立为 模型上下文协议 LF 系列项目，LLC. 适用于 模型上下文协议 和 模型上下文协议 中的参与者的政策，包括商标使用准则，位于 https://www.lfprojects.org/policies/. 根据本治理文件的规定批准的治理改革，也必须得到LF项目、专卖公司的批准。

[参考链接](https://www.lfprojects.org/policies/)

<details class="mcp-en"><summary>英文对照</summary><p>Model Context Protocol has been established as Model Context Protocol a Series of LF Projects, LLC. Policies applicable to Model Context Protocol and participants in Model Context Protocol, including guidelines on the usage of trademarks, are located at https://www.lfprojects.org/policies/. Governance changes approved as per the provisions of this governance document must also be approved by LF Projects, LLC.</p></details>

模型上下文协议 与会者承认所有新贡献中的版权将被版权持有人保留为独立作者身份的作品，并且无需任何贡献者或版权持有人为项目转让版权。

<details class="mcp-en"><summary>英文对照</summary><p>Model Context Protocol participants acknowledge that the copyright in all new contributions will be retained by the copyright holder as independent works of authorship and that no contributor or copyright holder will be required to assign copyrights to the project.</p></details>

除以下描述外，所有对项目的代码和规范贡献都必须使用Apache许可证，2.0版本(可在此查阅： https://www.apache.org/licenses/LICENSE-2.0 )("项目许可证").

[参考链接](https://www.apache.org/licenses/LICENSE-2.0)

<details class="mcp-en"><summary>英文对照</summary><p>Except as described below, all code and specification contributions to the project must be made using the Apache License, Version 2.0 (available here: https://www.apache.org/licenses/LICENSE-2.0) (the "Project License").</p></details>

所有出入境代码和规范将根据项目许可证提供。 核心维护者可例外地批准使用进出境捐助的另一种开放许可证或许可证。

<details class="mcp-en"><summary>英文对照</summary><p>All outbound code and specifications will be made available under the Project License. The Core Maintainers may approve the use of an alternative open license or licenses for inbound or outbound contributions on an exception basis.</p></details>

所有文件(不包括规范)将依据《创意共同》第4.0条国际许可证提供，可通过以下方式查阅： https://creativecommons.org/licenses/by/4.0.

<details class="mcp-en"><summary>英文对照</summary><p>All documentation (excluding specifications) will be made available under Creative Commons Attribution 4.0 International license, available at: https://creativecommons.org/licenses/by/4.0.</p></details>

## 技术治理

MCP 项目采用类似于 Python ,PyTorch的层次结构，以及其他开源项目：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP project adopts a hierarchical structure, similar to Python, PyTorch, and other open source projects:</p></details>

| 作用<br><small>Role</small> | 适用范围<br><small>Scope</small> |
| --- | --- |
| 首席维护者 (BDFL)<br><small>Lead Maintainers (BDFL)</small> | 最后决定权<br><small>Final decision authority</small> |
| 核心维护者<br><small>Core Maintainers</small> | 项目总方向<br><small>Overall project direction</small> |
| 维护者<br><small>Maintainers</small> | 工作组、SDKs、组件<br><small>Working Groups, SDKs, components</small> |
| 贡献者<br><small>Contributors</small> | 问题、公关、讨论<br><small>Issues, PRs, discussions</small> |

- 贡献者提出问题，提出拉动请求，并为项目作出贡献。

<details class="mcp-en"><summary>英文对照</summary><p>- Contributors file issues, make pull requests, and contribute to the project.</p></details>

- 维护者驱动项目内部的组件 MCP ，如SDKs，文档，和工作组。

<details class="mcp-en"><summary>英文对照</summary><p>- Maintainers drive components within the MCP project, such as SDKs, documentation, and Working Groups.</p></details>

- 核心维护者推动总体项目方向，并监督捐助方和维护者。

<details class="mcp-en"><summary>英文对照</summary><p>- Core Maintainers drive the overall project direction and oversee contributors and maintainers.</p></details>

- 主要的维护者是最终的决策者(又称BDFL-为生命而慈善的独裁者)。

<details class="mcp-en"><summary>英文对照</summary><p>- Lead Maintainers are the final decision makers (also known as BDFL - Benevolent Dictator for Life).</p></details>

共同组成" MCP "指导小组，由维护者，核心维护者，以及主要维护者共同组成。

<details class="mcp-en"><summary>英文对照</summary><p>Together, Maintainers, Core Maintainers, and Lead Maintainers form the MCP Steering Group.</p></details>

所有维护者都有望对 MCP 的设计哲学有强烈的偏差。 技术治理过程的成员是个人，而不是公司。 也就是说，没有为具体公司保留席位，成员资格与雇用该人的公司有关。

<details class="mcp-en"><summary>英文对照</summary><p>All maintainers are expected to have a strong bias towards MCP's design philosophy. Membership in the technical governance process is for individuals, not companies. That is, there are no seats reserved for specific companies, and membership is associated with the person rather than the company employing that person.</p></details>

### 通讯渠道

通过为所有维护者共享Discord服务器，促进了技术治理。 每个维护者组可以选择额外的通信通道，但所有决定及其支持性讨论都必须被记录，并在Discord服务器上透明地提供。

[Discord server](https://discord.gg/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>Technical governance is facilitated through a shared Discord server for all maintainers. Each maintainer group can choose additional communication channels, but all decisions and their supporting discussions must be recorded and made transparently available on the Discord server.</p></details>

### 角色

贡献者梯子(Contrical Ladder)是对每个角色的划一定义——其要求，责任，特权，推进过程，以及不活动政策。 本节概述这些作用与治理的关系。

[贡献者成长路径](/mcp/zh/community/contributor-ladder)

<details class="mcp-en"><summary>英文对照</summary><p>The Contributor Ladder is the canonical definition of each role — its requirements, responsibilities, privileges, advancement process, and inactivity policy. This section gives a conceptual overview of how the roles relate to governance.</p></details>

维护者管理特定领域，如SDKs、文件或工作组。 他们独立决定自己的地区，必要时升级为核心维护者。 维护者可访问各自的存储库。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>Maintainers steward specific areas such as SDKs, documentation, or Working Groups. They make decisions for their area independently and escalate to Core Maintainers when needed. Maintainers have write access to their respective repositories.</p></details>

核心维护者指导 MCP 规范和总体项目方向。 他们可以通过多数表决否决维护者的决定，解决争端，并任命或罢免维护者。 核心维护者可以管理所有 MCP 寄存器，但使用与外部贡献者相同的拉请求工作流程。

<details class="mcp-en"><summary>英文对照</summary><p>Core Maintainers steer the MCP specification and overall project direction. They can veto Maintainer decisions by majority vote, resolve disputes, and appoint or remove Maintainers. Core Maintainers have admin access to all MCP repositories but use the same pull-request workflow as outside contributors.</p></details>

首席维护者拥有最终权威，可以否决核心维护者或维护者的任何决定——通常被称为"慈善生命独裁者(BDFL)"的角色。 主要维护者任命并删除核心维护者，并担任所有项目基础设施的管理员。 他们属于核心维护者小组的一部分，应公开阐明其推理。

<details class="mcp-en"><summary>英文对照</summary><p>Lead Maintainers hold final authority and can veto any decision by Core Maintainers or Maintainers — the role commonly known as Benevolent Dictator for Life (BDFL). Lead Maintainers appoint and remove Core Maintainers, and are administrators on all project infrastructure. They are part of the Core Maintainer group and are expected to publicly articulate their reasoning.</p></details>

贡献者梯子还界定了成员和社区主持人的角色，他们坐落在指导小组之外。

[贡献者成长路径](/mcp/zh/community/contributor-ladder)

<details class="mcp-en"><summary>英文对照</summary><p>The Contributor Ladder also defines the Member and Community Moderator roles, which sit outside the Steering Group.</p></details>

### 决策过程

核心维护者小组每两周举行一次会议，讨论和表决提案，并讨论任何需要讨论的议题。 共享的Discord服务器在必要时可用于讨论和表决较小的提案。

<details class="mcp-en"><summary>英文对照</summary><p>The Core Maintainer group meets every two weeks to discuss and vote on proposals, as well as discuss any topics needed. The shared Discord server can be used to discuss and vote on smaller proposals if needed.</p></details>

首席维护者、核心维护者和维护者小组应设法每三至六个月举行一次面对面的会议。

<details class="mcp-en"><summary>英文对照</summary><p>The Lead Maintainer, Core Maintainer, and Maintainer group should attempt to meet in person every three to six months.</p></details>

### 修正

只有主要维护者才能对这一治理结构提出修正。 修正案在三分之二的核心维护者批准后生效。

<details class="mcp-en"><summary>英文对照</summary><p>Only Lead Maintainers can propose amendments to this governance structure. An amendment takes effect when two-thirds of all Core Maintainers approve it.</p></details>

修正提案必须：

<details class="mcp-en"><summary>英文对照</summary><p>An amendment proposal must:</p></details>

1. 以书面形式提交，并明确作出修改的理由。

<details class="mcp-en"><summary>英文对照</summary><p>1. Be submitted in writing, with a clear rationale for the change.</p></details>

2. 包括修改现有治理条款的具体措辞。

<details class="mcp-en"><summary>英文对照</summary><p>2. Include the specific language that modifies the existing governance provisions.</p></details>

3. 允许至少提前五天在表决前发表评论。

<details class="mcp-en"><summary>英文对照</summary><p>3. Allow a comment period of at least five days before the vote.</p></details>

4. 由核心维护者进行记录表决决定。

<details class="mcp-en"><summary>英文对照</summary><p>4. Be decided by a recorded vote of the Core Maintainers.</p></details>

核准的修正还需要LF项目(LLC)的批准，正如一般项目政策所述。

[General Project Policies](https://modelcontextprotocol.io/community/governance#general-project-policies)

<details class="mcp-en"><summary>英文对照</summary><p>Approved amendments also need the approval of LF Projects, LLC, as described in General Project Policies.</p></details>

## 进程

核心维护者和主要维护者负责 模型上下文协议 的方方面面，包括文件，问题，内容建议，以及 MCP 项目下的所有其他部分。 维护者负责其 MCP 项目领域的文件，问题和建议内容，但被鼓励参与 MCP 项目的一般维护。

[MCP project](https://github.com/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>Core Maintainers and Lead Maintainers are responsible for all aspects of Model Context Protocol, including documentation, issues, suggestions for content, and all other parts under the MCP project. Maintainers are responsible for documentation, issues, and suggestions of content for their area of the MCP project, but are encouraged to partake in general maintenance of the MCP projects.</p></details>

维护者，核心维护者和主要维护者应当使用与外部贡献者相同的贡献过程，而不是直接修改以重新投放。 这使人们能够深入了解意图和讨论的机会。

<details class="mcp-en"><summary>英文对照</summary><p>Maintainers, Core Maintainers, and Lead Maintainers should use the same contribution process as external contributors, rather than making direct changes to repos. This provides insight into intent and opportunity for discussion.</p></details>

### 工作组和利益集团

MCP 协作和贡献围绕两个结构组织：工作组和利益小组。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>MCP collaboration and contributions are organized around two structures: Working Groups and Interest Groups.</p></details>

- 利益集团确定和阐明问题， MCP 应通过公开讨论加以解决

<details class="mcp-en"><summary>英文对照</summary><p>- Interest Groups identify and articulate problems that MCP should address through open discussions</p></details>

-工作组通过产生诸如 SEPs 或执行等可交付成果，制定具体解决办法

<details class="mcp-en"><summary>英文对照</summary><p>- Working Groups develop concrete solutions by producing deliverables like SEPs or implementations</p></details>

关于如何创建、参与和促进这些团体，请参见工作组和利益小组的文件。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>For details on how to create, participate in, and facilitate these groups, see the Working and Interest Groups documentation.</p></details>

### 规范改进建议 ( SEPs )

对规范的拟议修改必须作为规范强化提案提交( SEPs )。 SEPs 是提出重大新特征，收集社区投入，以及记录设计决定的主要机制。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>Proposed changes to the specification must be submitted as Specification Enhancement Proposals (SEPs). SEPs are the primary mechanism for proposing major new features, collecting community input, and documenting design decisions.</p></details>

完整的 SEP 流程，格式要求，以及状态工作流程，参见 SEP 准则。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>For the complete SEP process, format requirements, and status workflow, see the SEP Guidelines.</p></details>

### 抚养责任

没有专用维护者(如文件)的部件由核心维护者负责。 这些系统通过拉动请求遵循标准贡献准则，由维护者处理审查，并升级为核心维护者审查，以便进行任何重大修改。

<details class="mcp-en"><summary>英文对照</summary><p>Components without dedicated maintainers (such as documentation) fall under Core Maintainer responsibility. These follow standard contribution guidelines through pull requests, with maintainers handling reviews and escalating to Core Maintainer review for any significant changes.</p></details>

鼓励核心维护者和维护者改进项目的任何部分 MCP ，而不论正式的维护任务。

<details class="mcp-en"><summary>英文对照</summary><p>Core Maintainers and Maintainers are encouraged to improve any part of the MCP project, regardless of formal maintenance assignments.</p></details>

## 沟通方式

### 核心维护者会议

核心维护者小组每两周举行一次会议，讨论提案和项目。 关于提案的说明应公布于众。 核心维护者小组将努力每3-6个月举行一次面对面的会议。

<details class="mcp-en"><summary>英文对照</summary><p>The Core Maintainer group meets on a bi-weekly basis to discuss proposals and the project. Notes on proposals should be made public. The Core Maintainer group will strive to meet in person every 3-6 months.</p></details>

### 公开聊天

MCP 项目维护一个公共Discord服务器，为利益集团开放聊天。 MCP 项目可能拥有一些通信的私人渠道。

[public Discord server](https://discord.gg/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP project maintains a public Discord server with open chats for interest groups. The MCP project may have private channels for certain communications.</p></details>

## 点名、确认和删除维护者

维护者团体的成员身份在证明具备专门知识并与 MCP 的方向保持一致后，以优异成绩授予个人。 成员资格与个人有关，而不是与雇主有关，而且没有任期限制。

<details class="mcp-en"><summary>英文对照</summary><p>Membership in maintainer groups is given to individuals on a merit basis after demonstrated expertise and alignment with MCP's direction. Membership is associated with the person, not their employer, and has no term limit.</p></details>

提名程序、赞助要求、审查时间表和每个角色的不活动标准在《促进贡献者梯子进程》中界定。

[贡献者成长路径](/mcp/zh/community/contributor-ladder)

<details class="mcp-en"><summary>英文对照</summary><p>The nomination process, sponsorship requirements, review timeline, and inactivity criteria for each role are defined in the Contributor Ladder's Advancement Process.</p></details>

## 当前主要维护者

- 大卫·索里亚·帕拉

<details class="mcp-en"><summary>英文对照</summary><p>- David Soria Parra</p></details>

- 登·德利马尔斯基

<details class="mcp-en"><summary>英文对照</summary><p>- Den Delimarsky</p></details>

## 当前核心维护者

- 彼得·亚历山大

<details class="mcp-en"><summary>英文对照</summary><p>- Peter Alexander</p></details>

-凯蒂·麦卡弗里

<details class="mcp-en"><summary>英文对照</summary><p>- Caitie McCaffrey</p></details>

- 库蒂斯·范·根特

<details class="mcp-en"><summary>英文对照</summary><p>- Kurtis Van Gent</p></details>

- 克莱尔·利古里

<details class="mcp-en"><summary>英文对照</summary><p>- Clare Liguori</p></details>

- 保罗·卡勒顿

<details class="mcp-en"><summary>英文对照</summary><p>- Paul Carleton</p></details>

- 尼克库珀

<details class="mcp-en"><summary>英文对照</summary><p>- Nick Cooper</p></details>

## 荣誉

- 贾斯汀·斯帕赫尔-夏默斯(联合发明人，首席维护者荣誉)

<details class="mcp-en"><summary>英文对照</summary><p>- Justin Spahr-Summers (Co-Inventor, Lead Maintainer Emeritus)</p></details>

- Basil Hosmer(荣誉维护者)

<details class="mcp-en"><summary>英文对照</summary><p>- Basil Hosmer (Core Maintainer Emeritus)</p></details>

- Che Liu(核心维护者荣誉称号)

<details class="mcp-en"><summary>英文对照</summary><p>- Che Liu (Core Maintainer Emeritus)</p></details>

- 尼克·奥尔德里奇(核心维护者荣誉)

<details class="mcp-en"><summary>英文对照</summary><p>- Nick Aldridge (Core Maintainer Emeritus)</p></details>

## 当前维护者和工作组

参见维护者列表。

[the maintainer list](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/MAINTAINERS.md)

<details class="mcp-en"><summary>英文对照</summary><p>Refer to the maintainer list.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
