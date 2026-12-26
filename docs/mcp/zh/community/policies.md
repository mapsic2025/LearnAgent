---
title: "项目政策"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 项目政策

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/policies.mdx)

> Project Policies
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

适用于参与 MCP 项目的每个人的常备政策，以及每个项目的定义。

<details class="mcp-en"><summary>英文对照</summary><p>The standing policies that apply to everyone who takes part in the MCP project, and where each one is defined.</p></details>

本页面列出适用于参与 MCP 项目的每个人的政策：在会议，Discord上，以及 `modelcontextprotocol` 组织下的所有寄存处。 集团领导和调解人将其与会议议程联系起来。

[modelcontextprotocol](https://github.com/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>This page lists the policies that apply to everyone who takes part in the MCP project: in meetings, on Discord, and in every repository under the &#96;modelcontextprotocol&#96; organization. Group Leads and Facilitators link it from meeting agendas.</p></details>

## 行为守则

《行为守则》规范了每一渠道、存放处和会议。 将报告发送到mcp-coc@harmoic.com. 社区主持人在捐助者梯子下处理这些事务，并在需要时升级为核心维护者。

[Code of Conduct](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/CODE_OF_CONDUCT.md) · [Community Moderators](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/MAINTAINERS.md#community-moderators) · [贡献者成长路径](/mcp/zh/community/contributor-ladder)

<details class="mcp-en"><summary>英文对照</summary><p>The Code of Conduct governs every channel, repository and meeting. Send reports to mcp-coc@anthropic.com. The Community Moderators handle them under the Contributor Ladder and escalate to Core Maintainers when needed.</p></details>

## 反托拉斯

与会者经常为竞争的组织工作。 MCP 组织形式为 模型上下文协议 LF项目系列，LLC，因此 LF项目政策，包括其反托拉斯政策，适用于所有参与者。 该项目自己的反托拉斯政策规定了如何举行会议和制定标准的讨论。

[LF Projects policies](https://www.lfprojects.org/policies/) · [反垄断政策](/mcp/zh/community/antitrust)

<details class="mcp-en"><summary>英文对照</summary><p>Participants often work for competing organizations. MCP is organized as Model Context Protocol a Series of LF Projects, LLC, so the LF Projects policies, including its antitrust policy, apply to all participants. The project's own Antitrust Policy sets out how meetings and standard-setting discussions are conducted.</p></details>

## 许可证发放和知识产权

代码和规范贡献根据Apache许可证2.0和其他文件根据CC-BY-4.0提供，没有版权转让。 指导性案文是一般项目政策。

[治理与项目管理](/mcp/zh/community/governance)

<details class="mcp-en"><summary>英文对照</summary><p>Code and specification contributions are made under the Apache License 2.0 and other documentation under CC-BY-4.0, with no copyright assignment. The governing text is General Project Policies.</p></details>

## AI援助捐款

AI贡献政策规定了在为项目贡献时使用AI的规则。

[AI 辅助贡献政策](/mcp/zh/community/ai-policy)

<details class="mcp-en"><summary>英文对照</summary><p>The AI Contribution Policy sets out the rules for using AI when contributing to the project.</p></details>

## 报告脆弱性

**警告**

不在公共议题中报告安全问题，不进行讨论，不拉动请求。

<details class="mcp-en"><summary>英文对照</summary><p>Do not report security issues in public issues, discussions or pull requests.</p></details>

在 `github.com/modelcontextprotocol/<repo>/security/advisories/new` 打开受影响的存储器的私人咨询。 可在规范储存库和每个正式SDK和项目储存库上进行私人脆弱性报告。 备案前，请读Security.md:它说明要包含什么，描述信任模式和故意而非易失的行为( stdio 命令执行，拒绝一个 stdio 对等方提供服务，服务器副作用，LLM驱动工具引用)，并列出仍然在范围中的内容。

[SECURITY.md](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md) · [what to include](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md#what-to-include) · [参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md#intended-behaviors-and-trust-model) · [what remains in scope](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md#what-remains-in-scope)

<details class="mcp-en"><summary>英文对照</summary><p>Open a private advisory on the affected repository at &#96;github.com/modelcontextprotocol/&lt;repo&gt;/security/advisories/new&#96;. Private vulnerability reporting is enabled on the specification repository and on every official SDK and project repository. Before filing, read SECURITY.md: it says what to include, describes the trust model and the behaviors that are intentional rather than vulnerabilities (stdio command execution, denial of service by a stdio peer, server side effects, LLM-driven tool invocation), and lists what remains in scope.</p></details>

私人咨询也是该项目的紧急安全报告机制。 通过对受影响储存库的私人咨询，报告积极利用脆弱性和严重事件。 报告开头曾指出，脆弱性正在被积极利用，或者正在发生事故。

<details class="mcp-en"><summary>英文对照</summary><p>A private advisory is also the project's emergency security reporting mechanism. Report actively exploited vulnerabilities and severe incidents through a private advisory on the affected repository. State at the start of the report that the vulnerability is being actively exploited or that an incident is under way.</p></details>

收到报告的人协调每个受影响的SDK的固定和咨询，以便一并发布咨询意见，并在说明中说明根源时与规范维护者一起提出咨询意见(见SDK脆弱性披露)。 CVES通过 GitHub 的CNA分配。 本身不是报告的问题，包括要提交哪一个存储库的问题，请到安全利益小组 `#security-ig` 。

[SDK Vulnerability Disclosure](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md#sdk-vulnerability-disclosure) · [安全兴趣组章程](/mcp/zh/community/interest-groups/security)

<details class="mcp-en"><summary>英文对照</summary><p>The maintainers who receive a report coordinate the fix and advisory across every affected SDK so that advisories are released together, and raise it with the specification maintainers when the root cause is in the specification (see SDK Vulnerability Disclosure). CVEs are assigned through GitHub's CNA. Questions that are not themselves a report, including which repository to file against, go to the Security Interest Group in &#96;#security-ig&#96;.</p></details>

## 欧盟网络复原力法(CRA)管理

模型上下文协议 项目发布软件，包括官方SDK，最终打算用于商业活动。 该项目在Linux基金会CRA管理框架下得到支持。 参见Linux基金会的CRA指南，开放源代码项目更多关于CRA要求的项目，

[参考链接](https://www.linuxfoundation.org/security) · [参考链接](https://bestpractices.linuxfoundation.org/regulatory/cra/index.html)

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol project publishes software, including the official SDKs, that is ultimately intended for commercial activities. The project is supported under the Linux Foundation CRA stewardship framework. See the Linux Foundation's CRA guidance for open source projects for more on what the CRA asks of projects like this one.</p></details>

了解积极利用的脆弱或严重事件，如解禁过程妥协的维护者，必须在Discord上立即通知一个核心维护者或铅维护者 `#security-disclosures` ，同时他们解决问题，永远不要代替解决问题。 核心维护者或领头维护者与Linux基金会CRA管理员联系，地址是：aircraft@linuxfoundation.org，从那时起与管理员合作，因此项目用一个声音向管理员说话。 中央审计和调查委员会为管理者的报告设定了较短的期限，从24小时内发出预警开始，72小时内发出更充分的通知。 如果有，咨询记录项目何时首次得知问题，何时通知了管理人。

[社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Maintainers who learn of an actively exploited vulnerability or a severe incident, such as a compromise of the release process, must notify a Core Maintainer or Lead Maintainer immediately in &#96;#security-disclosures&#96; on Discord, while they fix the problem and never instead of fixing it. That Core Maintainer or Lead Maintainer contacts the Linux Foundation CRA steward at steward@linuxfoundation.org and works with the steward from then on, so the project speaks to the steward with one voice. The CRA sets short deadlines for the steward's reports, starting with an early warning within 24 hours and a fuller notification within 72 hours. The advisory, if there is one, records when the project first learned of the problem and when the steward was notified.</p></details>

没有剥削证据的脆弱程度不是CRA升级事件。 其他维护者不直接与服务员联系，记者必须使用私人咨询。

<details class="mcp-en"><summary>英文对照</summary><p>A vulnerability with no evidence of exploitation is not a CRA escalation event. Other maintainers do not contact the steward directly, and reporters must use a private advisory.</p></details>

## 通讯和记录

通信规定了哪个渠道是用于什么，当一个渠道可能是私人的，以及记录决定的地点。

[社区沟通](/mcp/zh/community/communication)

<details class="mcp-en"><summary>英文对照</summary><p>Communication sets out which channel is for what, when a channel may be private, and where decisions are recorded.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
