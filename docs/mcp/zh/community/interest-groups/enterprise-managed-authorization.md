---
title: "企业托管授权兴趣组章程"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 企业托管授权兴趣组章程

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/interest-groups/enterprise-managed-authorization.mdx)

> Enterprise-Managed Authorization Charter
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 企业管理授权权益集团章程。

<details class="mcp-en"><summary>英文对照</summary><p>Charter for the MCP Enterprise-Managed Authorization Interest Group.</p></details>

**说明**

至 2026-08-17 ，此利益集团被折叠成授权IG. EMA互操作性和部署进度作为Auth IG调用上的议程槽呈现，讨论在 `#auth-ig` 线索中继续， `#enterprise-managed-auth-ig` 存档。 本页为参考文献。

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>As of 2026-08-17 this Interest Group is folded into the Authorization IG. EMA interoperability and deployment progress is presented as agenda slots on the Auth IG call, discussion continues in &#96;#auth-ig&#96; threads, and &#96;#enterprise-managed-auth-ig&#96; is archived. This page is kept for reference.</p></details>

## 分组类型

利益集团

<details class="mcp-en"><summary>英文对照</summary><p>Interest Group</p></details>

## 任务说明

企业-管理授权利益集团为身份提供者供应商、 MCP 客户执行人和 MCP 服务器操作员提供场所，协调现实世界采用企业-管理授权扩展( `io.modelcontextprotocol/enterprise-managed-authorization` )。 扩展的ID-JAG流只有在企业IDP，一个 MCP 客户端和一个 MCP 服务器的授权服务器全部运行结束到结束时才会交付值——这个组存在是为了收集部署经验，独立执行之间的表面兼容性差距， 并反馈验证的问题到授权 IG 和ex-auth 规范。

[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) · [授权兴趣组章程](/mcp/zh/community/interest-groups/auth) · [ext-auth](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>The Enterprise-Managed Authorization Interest Group provides a venue for identity-provider vendors, MCP client implementers, and MCP server operators to coordinate on real-world adoption of the Enterprise-Managed Authorization extension (&#96;io.modelcontextprotocol/enterprise-managed-authorization&#96;). The extension's ID-JAG flow only delivers value when an enterprise IdP, an MCP client, and an MCP server's authorization server all interoperate end to end — this group exists to gather deployment experience, surface compatibility gaps between independent implementations, and feed validated problems back to the Authorization IG and the ext-auth specification.</p></details>

## 适用范围

### 范围

- 互操作性报告：通过完整的ID-JAG交换，将特定IP、 MCP 客户端和 MCP 授权服务器对齐的记载结果，包括哪些有效、哪些需要变通、哪些失败

<details class="mcp-en"><summary>英文对照</summary><p>- Interoperability reports: documented results of pairing specific IdPs, MCP clients, and MCP authorization servers through the full ID-JAG exchange, including what worked, what required workarounds, and what failed</p></details>

- 合规设想投入：确定EMA合规套件应作的断言(ID-JAG验证、受众和发行方检查、索赔摸底、账户连接、错误处理)，并向合规存储库提供情景

[conformance](https://github.com/modelcontextprotocol/conformance)

<details class="mcp-en"><summary>英文对照</summary><p>- Conformance scenario input: identifying the assertions an EMA conformance suite should make (ID-JAG validation, audience and issuer checks, claim mapping, account linking, error handling) and contributing scenarios to the conformance repository</p></details>

- 部署模式：比较关于租户隔离、行政同意流量、联合信息技术服务供应、索赔到许可绘图和在生产推出过程中观察到的象征性寿命选择的说明

<details class="mcp-en"><summary>英文对照</summary><p>- Deployment patterns: comparing notes on tenant isolation, admin-consent flows, JIT provisioning, claim-to-permission mapping, and token-lifetime choices observed in production rollouts</p></details>

- 因特网伙伴关系方案能力差距：对现有的因特网伙伴关系方案产品尚不能按规定发布或验证因特网伙伴关系方案的目录进行分类，因此执行者知道预期会是什么，因特网伙伴关系方案供应商有共同的积压

<details class="mcp-en"><summary>英文对照</summary><p>- IdP capability gaps: cataloguing where existing IdP products cannot yet issue or validate ID-JAGs as specified, so implementers know what to expect and IdP vendors have a shared backlog</p></details>

- 要求作出澄清：收集在执行过程中发现的含糊不清和不够具体的行为，并将其作为问题或公关文件送往外部保存库

[ext-auth](https://github.com/modelcontextprotocol/ext-auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Spec clarification requests: collecting ambiguities and underspecified behaviour discovered during implementation and routing them to the ext-auth repository as issues or PRs</p></details>

### 范围外

-其他授权配置：客户证书、DPoP、工作负荷身份联合会和核心 OAuth 2.1 流程属于授权IG

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Other authorization profiles: Client Credentials, DPoP, Workload Identity Federation, and the core OAuth 2.1 flow belong to the Authorization IG</p></details>

-一般企业部署专题：网络、包装和不具体针对ID-JAG流量的东道主应用推出关切

<details class="mcp-en"><summary>英文对照</summary><p>- General enterprise deployment topics: networking, packaging, and host-application rollout concerns that are not specific to the ID-JAG flow</p></details>

- 最终用户产品配置走过：IG讨论模式，而不是针对单个IDP或客户端产品的一步步设置。 供应商报告的综合政策规划在部署经验中可或不能执行的范围方面受到的限制

<details class="mcp-en"><summary>英文对照</summary><p>- End-user product configuration walk-throughs: the IG discusses patterns, not step-by-step setup for individual IdP or client products. Vendor-reported constraints on what an IdP can or cannot implement _are_ in scope as deployment experience</p></details>

- MCP 反托拉斯政策中具有竞争性的敏感或非公共商业信息

[反垄断政策](/mcp/zh/community/antitrust)

<details class="mcp-en"><summary>英文对照</summary><p>- Competitively sensitive or non-public business information, per the MCP Antitrust Policy</p></details>

### 相关团体

- 授权 IG:所有 MCP 授权工作的母组;EMA的光谱变化在那里孵化，这个IG的研究结果为它的议程提供了依据

[授权兴趣组章程](/mcp/zh/community/interest-groups/auth)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization IG: parent group for all MCP authorization work; EMA spec changes are incubated there and this IG's findings feed its agenda</p></details>

- 安全IG:信号-听众混淆、发行方验证和账户连接风险位于两个组之间的边界上

[安全兴趣组章程](/mcp/zh/community/interest-groups/security)

<details class="mcp-en"><summary>英文对照</summary><p>- Security IG: token-audience confusion, issuer validation, and account-linking risks in the ID-JAG flow sit at the boundary between the two groups</p></details>

- SDK维护者：SDKs将EMA客户端的实现;交互结果为跨SDK行为和默认提供信息

<details class="mcp-en"><summary>英文对照</summary><p>- SDK Maintainers: SDKs ship the EMA client implementation; interop findings inform cross-SDK behaviour and defaults</p></details>

## 领导

| 作用<br><small>Role</small> | 名称<br><small>Name</small> | 组织<br><small>Organization</small> | GitHub | 任期<br><small>Term</small> |
| --- | --- | --- | --- | --- |
| 主持人<br><small>Facilitator</small> | 保罗·卡勒顿<br><small>Paul Carleton</small> | 炭疽<br><small>Anthropic</small> | @pcarleton<br>[@pcarleton](https://github.com/pcarleton) | 初次<br><small>Initial</small> |
| 主持人<br><small>Facilitator</small> | 亚伦·帕雷基<br><small>Aaron Parecki</small> | Okta | @aaronpk<br>[@aaronpk](https://github.com/aaronpk) | 初次<br><small>Initial</small> |

由Den Delimarsky(@localden，首席维护者)赞助。

[@localden](https://github.com/localden)

<details class="mcp-en"><summary>英文对照</summary><p>Sponsored by Den Delimarsky (@localden, Lead Maintainer).</p></details>

## 成员

任何人均可参加;加入频道、参加调用或捐款不需要正式的会员资格或批准步骤。 集团特别寻求企业IDP供应商的参与者， MCP 客户执行者运送EMA支持，以及 MCP 服务器运营商与企业IDP整合。

<details class="mcp-en"><summary>英文对照</summary><p>Open to anyone; no formal membership or approval step is required to join the channel, attend calls, or contribute. The group particularly seeks participants from enterprise IdP vendors, MCP client implementers shipping EMA support, and MCP server operators integrating with an enterprise IdP.</p></details>

加入 MCP 撰稿人Discord上的 `#enterprise-managed-auth-ig` 频道，或打开 GitHub 讨论的授权类中的一条线程。 调用是开放的，出席是可选的——通过Discord和 GitHub 进行同步参与同样受到重视。

[社区沟通](/mcp/zh/community/communication) · [GitHub Discussions](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>Join the &#96;#enterprise-managed-auth-ig&#96; channel on the MCP Contributors Discord or open a thread in the Authorization category of GitHub Discussions. Calls are open and attendance is optional — async participation via Discord and GitHub is equally valued.</p></details>

## 业务

| 会议<br><small>Meeting</small> | 频率<br><small>Frequency</small> | 会期<br><small>Duration</small> | 用途<br><small>Purpose</small> |
| --- | --- | --- | --- |
| 中断调用<br><small>Interop Call</small> | 每两周<br><small>Every 2 weeks</small> | 45分钟<br><small>45 min</small> | 部署报告、兼容性-矩阵审查、光谱反馈分解<br><small>Deployment reports, compatibility-matrix review, spec-feedback triage</small> |

议程在每次呼吁之前共享 `#enterprise-managed-auth-ig` 。 会议说明在 GitHub 讨论中张贴在授权类别中。

[GitHub Discussions](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>An agenda is shared in &#96;#enterprise-managed-auth-ig&#96; ahead of each call. Meeting notes are posted to the Authorization category in GitHub Discussions.</p></details>

迪斯科德：\#企业管理-Auth-ig ——邀请

[\#enterprise-managed-auth-ig](https://discord.com/channels/1358869848138059966/1516754292294287360) · [invite](https://discord.gg/xw55W9Sw5s)

<details class="mcp-en"><summary>英文对照</summary><p>Discord: #enterprise-managed-auth-ig · invite</p></details>

## 更改日志

| 日期<br><small>Date</small> | 变动<br><small>Change</small> |
| --- | --- |
| 2026-08-17 | 已覆盖到授权 IG; 频道存档<br><small>Folded into the Authorization IG; channel archived</small> |
| 2026-06-16 | 最初章程<br><small>Initial charter</small> |

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
