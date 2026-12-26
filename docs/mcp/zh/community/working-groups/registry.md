---
title: "注册表工作组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 注册表工作组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/working-groups/registry.mdx)

> Registry Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 书记官处工作组章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Registry Working Group.</p></details>

## 分组类型

工作组

<details class="mcp-en"><summary>英文对照</summary><p>Working Group</p></details>

## 任务说明

注册工作组的存在是为了建立和维护官方 MCP 注册——一个公开的 MCP 服务器的开放式目录和API，这样客户端，子注册，以及终端用户可以自信地发现，评价和安装服务器。 WG拥有注册服务， `server.json` 计划，注册API规范，以及进一步分配服务器元数据的子注册生态系统。

<details class="mcp-en"><summary>英文对照</summary><p>The Registry Working Group exists to build and maintain the official MCP Registry — an open catalog and API for publicly available MCP servers — so that clients, sub-registries, and end users can discover, evaluate, and install servers with confidence. The WG owns the registry service, the &#96;server.json&#96; schema, the registry API specification, and the sub-registry ecosystem that further distributes server metadata.</p></details>

## 适用范围

### 范围

- 登记处：托管登记在 `registry.modelcontextprotocol.io` 的运作、可靠性和演变，包括时间、监测和事件反应。

<details class="mcp-en"><summary>英文对照</summary><p>- Registry Service: Operation, reliability, and evolution of the hosted registry at &#96;registry.modelcontextprotocol.io&#96;, including uptime, monitoring, and incident response.</p></details>

- Register API规范：定义任何注册(官方或私人)如何暴露服务器元数据的OpenAPI规范。

<details class="mcp-en"><summary>英文对照</summary><p>- Registry API Specification: The OpenAPI spec defining how any registry (official or private) exposes server metadata.</p></details>

- `server.json` Schema:描述 MCP 服务器身份，软件包，运行时间配置，和能力的标准格式——与服务器卡WG协调，使服务器卡保持一个连贯的子集。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;server.json&#96; Schema: The standardized format for describing MCP server identity, packages, runtime configuration, and capabilities — coordinated with the Server Card WG to keep Server Card a coherent subset.</p></details>

- 客户端 SDKs:生成或手持客户端库，方便客户端和子注册机构与注册API整合。

<details class="mcp-en"><summary>英文对照</summary><p>- Client SDKs: Generated or hand-maintained client libraries that make it easy for clients and sub-registries to integrate with the registry API.</p></details>

- 出版和信托：认证流程( GitHub OAuth , GitHub OIDC,DNS/HTTP验证)，命名空间所有权，节制工具，以及社区驱动的标注。

<details class="mcp-en"><summary>英文对照</summary><p>- Publishing &amp; Trust: Authentication flows (GitHub OAuth, GitHub OIDC, DNS/HTTP verification), namespace ownership, moderation tooling, and community-driven flagging.</p></details>

- 采用和外联：文件、登机指南和外联，以推动目录报道。

<details class="mcp-en"><summary>英文对照</summary><p>- Adoption &amp; Outreach: Documentation, onboarding guides, and outreach to drive catalog coverage.</p></details>

- 发行Triage&amp; Automation:为登记册检索提供标签系统、分解和贡献工作流程。

<details class="mcp-en"><summary>英文对照</summary><p>- Issue Triage &amp; Automation: Labeling system, triage, and contributor workflow for the registry repo.</p></details>

### 范围外

- 任何运行时间相关 MCP 协议规范方面(由核心维护者和其他工作组拥有)。

<details class="mcp-en"><summary>英文对照</summary><p>- Any runtime-related MCP protocol specification aspects (owned by Core Maintainers and other WGs).</p></details>

- 服务器卡格式和发现机制(由服务器卡WG拥有;这个WG坐标在 `server.json` 对齐上).

<details class="mcp-en"><summary>英文对照</summary><p>- Server Card format and discovery mechanism (owned by the Server Card WG; this WG coordinates on &#96;server.json&#96; alignment).</p></details>

-在 MCP 服务器执行之间代表 MCP 客户端或最终用户进行排名/选择。

<details class="mcp-en"><summary>英文对照</summary><p>- Ranking/choosing between MCP server implementations on behalf of MCP clients or end-users.</p></details>

-主机，分发，或执行 MCP 服务器代码或二进制——注册是一个元数据目录，而不是一个软件包注册。

<details class="mcp-en"><summary>英文对照</summary><p>- Hosting, distributing, or executing MCP server code or binaries — the registry is a metadata catalog, not a package registry.</p></details>

- 承诺落实企业准备或可重复使用的登记册。 密码库只支持此实例，并非用于外部部署。

<details class="mcp-en"><summary>英文对照</summary><p>- Any commitment to delivering an enterprise-ready or reusable registry implementation. The codebase supports this instance only and is not intended for external deployments.</p></details>

### 相关团体

- 服务器卡WG— `server.json` 和服务器卡必须保持对齐;注册者会为已公布条目曝光服务器卡+本地包相关元数据。 为了避免计划分歧，需要进行密切协调。

<details class="mcp-en"><summary>英文对照</summary><p>- Server Card WG — &#96;server.json&#96; and Server Card must stay aligned; the registry will expose Server Cards + local package-related metadata for published entries. Tight coordination required to avoid schema divergence.</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 铅<br><small>Lead</small> | 拉多斯拉夫·季米特罗夫(签名)<br><small>Radoslav Dimitrov</small> | 堆栈<br><small>Stacklok</small> | @rdimitrov<br>[@rdimitrov](https://github.com/rdimitrov) | 初次<br><small>Initial</small> |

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

| 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 调色板<br><small>Discord</small> | 职等<br><small>Level</small> | 维护者?<br><small>Maintainer?</small> |
| --- | --- | --- | --- | --- | --- |
| 拉多斯拉夫·季米特罗夫(签名)<br><small>Radoslav Dimitrov</small> | 堆栈<br><small>Stacklok</small> | @rdimitrov<br>[@rdimitrov](https://github.com/rdimitrov) | 双子程序<br><small>dimitrovr</small> | 铅<br><small>Lead</small> | 是<br><small>Yes</small> |
| 塔达斯·安塔纳维修斯<br><small>Tadas Antanavicius</small> | 脉冲MCP<br><small>PulseMCP</small> | @tadasant<br>[@tadasant](https://github.com/tadasant) | tadasant\\\_ | 工作组成员<br><small>WG Member</small> | 是<br><small>Yes</small> |
| 鲍勃·迪金森<br><small>Bob Dickinson</small> | 团队park<br><small>TeamSpark</small> | @BobDickinson<br>[@BobDickinson](https://github.com/BobDickinson) | 3号<br><small>rddthree</small> | 工作组成员<br><small>WG Member</small> | 是<br><small>Yes</small> |
| 普雷蒂·德瓦尼<br><small>Preeti Dewani</small> | 乌鸦邮件<br><small>Ravenmail</small> | @pree-dew<br>[@pree-dew](https://github.com/pree-dew) | pree\_dew | 工作组成员<br><small>WG Member</small> | 否<br><small>No</small> |

## 荣誉会员

| 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 调色板<br><small>Discord</small> | 职等<br><small>Level</small> | 维护者?<br><small>Maintainer?</small> |
| --- | --- | --- | --- | --- | --- |
| 亚当·琼斯<br><small>Adam Jones</small> | 炭疽<br><small>Anthropic</small> | @domdomegg<br>[@domdomegg](https://github.com/domdomegg) | 多姆多米格，你好吗?<br><small>domdomegg</small> | 工作组成员<br><small>WG Member</small> | 是<br><small>Yes</small> |
| 托比·帕迪利亚<br><small>Toby Padilla</small> | GitHub | @toby<br>[@toby](https://github.com/toby) |  | 工作组成员<br><small>WG Member</small> | 是<br><small>Yes</small> |

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 工作会议<br><small>Working Session</small> | 每周活动<br><small>Weekly</small> | 30分钟<br><small>30 min</small> | 技术讨论、分门别类和提案审查<br><small>Technical discussion, triage, and proposal review</small> |

迪斯科德： `#registry-dev` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>Discord: &#96;#registry-dev&#96;</p></details>

## 资源

- 登记服务库：示范文本protocol/登记

[modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry)

<details class="mcp-en"><summary>英文对照</summary><p>- Registry service repository: modelcontextprotocol/registry</p></details>

## 交付成果和成功计量

### 正在工作的项目

| 项目<br><small>Item</small> | 状态<br><small>Status</small> | 目标日期<br><small>Target Date</small> | 冠军<br><small>Champion</small> |
| --- | --- | --- | --- |
| 服务器卡 / `server.json` 对齐<br><small>Server Card / server.json alignment</small> | 执行中<br><small>In Progress</small> | Q2 2026 | @tadasant<br>[@tadasant](https://github.com/tadasant) |
| 超时监测自动化( M)<br><small>Uptime &amp; monitoring automation</small> | 计划<br><small>Planned</small> | Q2 2026 | TBD |
| 发布分解自动化和标签系统<br><small>Issue triage automation &amp; labeling system</small> | 计划<br><small>Planned</small> | Q2 2026 | TBD |
| 向流行服务器维护者推广<br><small>Adoption outreach to popular server maintainers</small> | 设定<br><small>Ideating</small> | Q3 2026 | TBD |
| 客户和子注册产品提供的目录规范支持<br><small>Cataloging specification support by clients and sub-registry products</small> | 设定<br><small>Ideating</small> | Q3 2026 | TBD |
| 客户端 SDK 生成/ 发布<br><small>Client SDK generation / publication</small> | 设定<br><small>Ideating</small> | Q3 2026 | TBD |
| 登记 API v1 GA<br><small>Registry API v1 GA</small> | 设定<br><small>Ideating</small> | TBD | TBD |

### 成功标准

登记时间99.9%，自动监测和警报。

<details class="mcp-en"><summary>英文对照</summary><p>- Registry uptime ≥ 99.9% with automated monitoring and alerting.</p></details>

- `server.json` 与无无意差异一致的图案和服务器卡格式。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;server.json&#96; schema and Server Card format aligned with no unintentional divergence.</p></details>

- 向登记处公布的受欢迎、公开的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Majority of popular, publicly available MCP servers published to the registry.</p></details>

-至少为登记消费者提供一名客户SDK(生成或维护)。

<details class="mcp-en"><summary>英文对照</summary><p>- At least one client SDK (generated or maintained) available for registry consumers.</p></details>

- 登记API v1规范确定并稳定。

<details class="mcp-en"><summary>英文对照</summary><p>- Registry API v1 specification finalized and stable.</p></details>

- 使用官方登记簿的主动次级登记生态系统。

<details class="mcp-en"><summary>英文对照</summary><p>- Active sub-registry ecosystem consuming the official registry API.</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-07-30 | @tadasant stepped down as Lead; @rdimitrov is now sole Lead (@tadasant remains a WG Member) |
| 2026-04-08 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
