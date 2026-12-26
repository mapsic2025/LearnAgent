---
title: "基础设施工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 基础设施工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/infrastructure.mdx)

> Infrastructure Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 基础设施工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Infrastructure Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

基础设施工作组建设和维护 MCP 共享基础设施和自动化。 它使维护者和贡献者能够进行日常的行政管理。 治理界定了谁可以做什么;

<details class="mcp-en"><summary>英文对照</summary><p>The Infrastructure Working Group builds and maintains MCP's shared infrastructure and automation. It makes routine administration self-service for maintainers and contributors. Governance defines who can do what; Infra implements those decisions through standard tools and workflows.</p></details>

## 适用范围

### 范围

- 访问和账户：组织邀请、团队成员、权限和账户提供。 这包括允许授权的 MCP 工作组的线索邀请捐助方参加组织，并管理其自己的团体的访问，包括尚未打开拉动请求的捐助方。

<details class="mcp-en"><summary>英文对照</summary><p>- Access and accounts: Organization invitations, team membership, permissions, and account provisioning. This includes letting authorized leads of MCP working groups invite contributors to the organization and manage access for their own groups, including contributors who cannot yet open pull requests.</p></details>

- GitHub 行政管理：建立和配置存储库，管理团队和访问，以及自动化共同的行政任务。

<details class="mcp-en"><summary>英文对照</summary><p>- GitHub administration: Creating and configuring repositories, managing teams and access, and automating common administrative tasks.</p></details>

- 组群设置：为已核准的 MCP 组群建立寄存器，权限，电子邮件，会议等资源。

<details class="mcp-en"><summary>英文对照</summary><p>- Group setup: Setting up repositories, permissions, email, meetings, and other resources for approved MCP groups.</p></details>

-会议和通信：谷歌工作空间账户、别名、邮件列表、日历、时间安排、议程和通知。 分解整合和 MCP 重要项目活动的桥梁。

<details class="mcp-en"><summary>英文对照</summary><p>- Meetings and communication: Google Workspace accounts, aliases, mailing lists, calendars, scheduling, agendas, and notifications. Discord integrations and MCP bridges for important project events.</p></details>

- 共享服务：改进 MCP 与现有所有人之间的规划、投票和会议服务。

[planning](https://plan.modelcontextprotocol.io) · [voting](https://voting.modelcontextprotocol.io) · [meeting](https://meet.modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>- Shared services: Improving MCP's planning, voting, and meeting services with their current owners.</p></details>

- 主办和出版：网站、文件托管、CI/CD、部署、软件包出版访问、域、DNS和证书。

<details class="mcp-en"><summary>英文对照</summary><p>- Hosting and publishing: Websites, documentation hosting, CI/CD, deployment, package publishing access, domains, DNS, and certificates.</p></details>

支持资源：计算、存储、证书和其他基础设施 MCP 现在需要或以后采用。

<details class="mcp-en"><summary>英文对照</summary><p>- Supporting resources: Compute, storage, credentials, and other infrastructure MCP needs now or adopts later.</p></details>

- 维持：监测、升级、恢复、所有权改变和去除未使用资源。

<details class="mcp-en"><summary>英文对照</summary><p>- Maintenance: Monitoring, upgrades, recovery, ownership changes, and removal of unused resources.</p></details>

基础设施工作组应首先处理空白和重复的手工工作。 良好运作的基础设施应保持原位。 现有机构或其所有权的变更应与所有人商定。

<details class="mcp-en"><summary>英文对照</summary><p>The Infrastructure WG should start with gaps and repeated manual work. Infrastructure that works well should stay in place. Changes to an existing setup or its ownership should be agreed with its owners.</p></details>

基础设施工作组应利用现有的储存库和工具。 共享的工作流程应使资源易于创建、管理和删除。 配置和更改应记录下来，以便加以审查和复制。

<details class="mcp-en"><summary>英文对照</summary><p>The Infrastructure WG should build on existing repositories and tools. Shared workflows should make resources easy to create, manage, and remove. Configuration and changes should be recorded so they can be reviewed and reproduced.</p></details>

### 范围外

- 制定治理政策，决定谁应发挥作用，或改变批准要求。

<details class="mcp-en"><summary>英文对照</summary><p>- Setting governance policy, deciding who holds a role, or changing approval requirements.</p></details>

- 制定投票规则、节制政策或交流政策。

<details class="mcp-en"><summary>英文对照</summary><p>- Setting voting rules, moderation policy, or communications policy.</p></details>

- 协议和SDK设计、发布决定、网站内容和其他团体的路线图。

<details class="mcp-en"><summary>英文对照</summary><p>- Protocol and SDK design, release decisions, website content, and other groups' roadmaps.</p></details>

- 未经房主同意而接管服务或要求移民。

<details class="mcp-en"><summary>英文对照</summary><p>- Taking over services or requiring migrations without agreement from their owners.</p></details>

- 个人、公司或第三方基础设施 MCP 部署。

<details class="mcp-en"><summary>英文对照</summary><p>- Infrastructure for individuals, companies, or third-party MCP deployments.</p></details>

### 相关团体

- SDK WG和SDK维护者：基础设施工作组为仓库设置、访问、CI和出版提供共享工具。 SDK维护者负责他们的SDK和释放。

<details class="mcp-en"><summary>英文对照</summary><p>- SDK WG and SDK maintainers: The Infrastructure WG provides shared tools for repository setup, access, CI, and publishing. SDK maintainers keep responsibility for their SDKs and releases.</p></details>

-其他工作组和政府间专家组：基础设施工作组为小组的设立、成员、通信和基础设施提供工具。 每个小组都对其工作和服务负责。

<details class="mcp-en"><summary>英文对照</summary><p>- Other WGs and IGs: The Infrastructure WG provides tools for group setup, membership, communication, and infrastructure. Each group keeps responsibility for its work and services.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 大卫·索里亚·帕拉(DSP)<br><small>David Soria Parra (DSP)</small> | 炭疽<br><small>Anthropic</small> | @dsp, @dsp-ant<br>[@dsp](https://github.com/dsp) · [@dsp-ant](https://github.com/dsp-ant) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 登·德利马尔斯基<br><small>Den Delimarsky</small> | 炭疽<br><small>Anthropic</small> | @localden<br>[@localden](https://github.com/localden) | 初次<br><small>Initial</small> |
| 铅<br><small>Lead</small> | 萨姆哈夫·科塔里<br><small>Sambhav Kothari</small> | 彭博社<br><small>Bloomberg</small> | @sambhav<br>[@sambhav](https://github.com/sambhav) | 初次<br><small>Initial</small> |

## 权力和决定权

本表涵盖关于基础设施工作组自身工作的决定。

<details class="mcp-en"><summary>英文对照</summary><p>This table covers decisions about the Infrastructure WG's own work.</p></details>

| 决定类型<br><small>Decision Type</small> | 权力级别<br><small>Authority Level</small> |
| --- | --- |
| 会议后勤和时间安排<br><small>Meeting logistics and scheduling</small> | 基础设施工作组铅(自主)<br><small>Infrastructure WG Leads (autonomous)</small> |
| 基础设施工作组的优先事项<br><small>Infrastructure WG priorities</small> | 基础设施工作组铅(自主)<br><small>Infrastructure WG Leads (autonomous)</small> |
| 范围内的基础设施和自动化设计<br><small>Infrastructure and automation design within scope</small> | 基础设施工作组的共识<br><small>Infrastructure WG consensus</small> |
| 基础设施工作组拥有的基础设施的例行维护<br><small>Routine maintenance of Infrastructure WG-owned infrastructure</small> | 基础设施维护者，在商定政策范围内<br><small>Infrastructure maintainers, within agreed policy</small> |
| 另一小组基础设施的改变<br><small>Changes to another team&#x27;s infrastructure</small> | 与责任所有人达成的协议<br><small>Agreement with the responsible owners</small> |
| 基础设施工作组扩大范围<br><small>Infrastructure WG scope expansion</small> | 需要核心维护者核准<br><small>Core Maintainer approval required</small> |
| 基础设施工作组<br><small>Infrastructure WG Member approval</small> | 基础设施工作组成员赞助者<br><small>Infrastructure WG Member sponsors</small> |

## 成员

初期铅的列表如下。 基础设施工作组将在加入时记录更多的成员及其参与程度。 访问用模型Contextprotocol/访问管理。

[modelcontextprotocol/access](https://github.com/modelcontextprotocol/access)

<details class="mcp-en"><summary>英文对照</summary><p>The initial Leads are listed above. The Infrastructure WG will record additional members and their participation levels as they join. Access is managed in modelcontextprotocol/access.</p></details>

## 业务

基础设施工作组在相关存储库中跟踪 GitHub 个问题中的任务。 共享 GitHub 项目委员会将跟踪优先事项、所有者、状况和目标日期。 董事会一旦创建，将在这里被链接。 贡献者可以根据他们是否可用来承担任务。

<details class="mcp-en"><summary>英文对照</summary><p>The Infrastructure WG tracks tasks in GitHub issues in the relevant repositories. A shared GitHub Project board will track priorities, owners, status, and target dates. The board will be linked here once created. Contributors can take on tasks based on their availability.</p></details>

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working session</small> | 最初需要时<br><small>As needed initially</small> | 待定<br><small>To be agreed</small> | 审查优先事项、设计和进行中的工作<br><small>Review priorities, designs, and ongoing work</small> |

协调始于基础设施工作组关于 MCP 的Discord的讨论。 与基础设施工作组频道的链接和会议说明一旦确认后将予以增加。 会议将在会议上发表。

[meet.modelcontextprotocol.io](https://meet.modelcontextprotocol.io)

<details class="mcp-en"><summary>英文对照</summary><p>Coordination starts in the Infrastructure Working Group discussion on MCP's Discord. Links to the Infrastructure WG channel and meeting notes will be added once confirmed. Meetings will be published at meet.modelcontextprotocol.io.</p></details>

适用工作组和利益集团的治理规则。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>The Working and Interest Groups governance rules apply.</p></details>

## 交付成果和成功计量

### 正在工作的项目

基础设施工作组的可交付成果是工作基础设施、自动化储存库以及使用和维护这些设施的文件。 初步工作应建立在模型文本protocol/存取和现有服务存储库的基础上。

[modelcontextprotocol/access](https://github.com/modelcontextprotocol/access)

<details class="mcp-en"><summary>英文对照</summary><p>The Infrastructure WG's deliverables are working infrastructure, automation repositories, and documentation for using and maintaining them. Initial work should build on modelcontextprotocol/access and the existing service repositories.</p></details>

最初的优先事项来自创始讨论：获取和提供账户、组织邀请、规划和投票工具、会议、迪斯科德通知和 MCP 桥梁。 初步交付品如下。 任务、所有者、日期和进展将在董事会上跟踪。

<details class="mcp-en"><summary>英文对照</summary><p>The first priorities come from the founding discussion: access and account provisioning, organization invitations, planning and voting tools, meetings, and Discord notifications and MCP bridges. The initial deliverables are listed below. Tasks, owners, dates, and progress will be tracked on the board.</p></details>

-让授权的 MCP 工作组领导邀请组织捐助者，并管理他们自己的小组的准入

<details class="mcp-en"><summary>英文对照</summary><p>- Let authorized leads of MCP working groups invite contributors to the organization and manage access for their own groups</p></details>

- 改善账户、电子邮件和提供许可

<details class="mcp-en"><summary>英文对照</summary><p>- Improve account, email, and permission provisioning</p></details>

- 改进规划、投票和会议服务

<details class="mcp-en"><summary>英文对照</summary><p>- Improve planning, voting, and meeting services</p></details>

- 自动安排会议、日历、议程和通知

<details class="mcp-en"><summary>英文对照</summary><p>- Automate meeting setup, calendars, agendas, and notifications</p></details>

- 添加Discord通知和 MCP 重要事件的桥桥支持

<details class="mcp-en"><summary>英文对照</summary><p>- Add Discord notifications and MCP bridge support for important events</p></details>

- 自动组设置和日常存储处管理

<details class="mcp-en"><summary>英文对照</summary><p>- Automate group setup and routine repository administration</p></details>

-为托管、部署、DNS和支助资源提供共享工作流程

<details class="mcp-en"><summary>英文对照</summary><p>- Provide shared workflows for hosting, deployment, DNS, and supporting resources</p></details>

- 记录现有基础设施、所有者以及剩余手工任务

<details class="mcp-en"><summary>英文对照</summary><p>- Document existing infrastructure, its owners, and remaining manual tasks</p></details>

### 成功标准

- 维护者和贡献者可以通过自助工作流程完成日常的行政任务，并由项目治理确定批准。

<details class="mcp-en"><summary>英文对照</summary><p>- Maintainers and contributors can complete routine administrative tasks through self-service workflows, with approvals defined by project governance.</p></details>

- 例行请求需要的时间较少，手工步骤也较少。 基础设施工作组在自动化前后均进行计量。

<details class="mcp-en"><summary>英文对照</summary><p>- Routine requests take less time and require fewer manual steps. The Infrastructure WG measures both before and after automation.</p></details>

- 同样的作用和批准规则在支助的系统中一致适用。

<details class="mcp-en"><summary>英文对照</summary><p>- The same roles and approval rules are applied consistently across supported systems.</p></details>

- 维护者使用共享工作流程执行共同任务。 基础设施工作组跟踪收养和失败情况。

<details class="mcp-en"><summary>英文对照</summary><p>- Maintainers use shared workflows for common tasks. The Infrastructure WG tracks adoption and failures.</p></details>

- 基础设施工作组管理的资源有一个名牌所有人、记录的配置以及维护、恢复和清除的指示。

<details class="mcp-en"><summary>英文对照</summary><p>- Resources managed by the Infrastructure WG have a named owner, recorded configuration, and instructions for maintenance, recovery, and removal.</p></details>

- 自动化支持访问权的更改、所有权转让、清理以及初步设置。 仍需要人工采取行动的步骤已记录在案。

<details class="mcp-en"><summary>英文对照</summary><p>- Automation supports access changes, ownership transfers, and cleanup as well as initial setup. Steps that still need manual action are documented.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-09-22 | 最初的草案由大卫·索里亚·帕拉，萨姆巴夫·科塔里，登德利马尔斯基担任领队。<br><small>Initial draft with David Soria Parra, Sambhav Kothari, and Den Delimarsky as Leads.</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
