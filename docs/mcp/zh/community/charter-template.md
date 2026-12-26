---
title: "工作组章程模板"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 工作组章程模板

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/charter-template.mdx)

> Group Charter Template
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

如何提交 MCP 工作组或利益集团的章程，并附模板链接。

<details class="mcp-en"><summary>英文对照</summary><p>How to submit a charter for an MCP working group or interest group, with a link to the template.</p></details>

这个页面链接到每个工作组和利益集团必须遵循的章程模板，并解释如何提交章程。 该模板由 SEP -2149号规范改进建议( SEP )通过，并连同工作组和利益集团的规则一起由一个进程 SEP 加以修改。 每个章程都住在 `docs/community/working-groups/<name>.mdx` 或 `docs/community/interest-groups/<name>.mdx` 模型文本protocol存储处，只记录集团的任务，范围，领导，会员和业务，不重复适用于每个集团的这些规则。 工作组需要标明的章节(仅包括工作组)，利益集团则需要可选的章节。 要启动一个组，请参见Forming a group.

[SEP-2149](https://modelcontextprotocol.io/seps/2149) · [工作组与兴趣组](/mcp/zh/community/working-interest-groups) · [参考链接](https://github.com/modelcontextprotocol/modelcontextprotocol)

<details class="mcp-en"><summary>英文对照</summary><p>This page links to the charter template that every working group and interest group must follow and explains how to submit a charter. The template was adopted by SEP-2149, a Specification Enhancement Proposal (SEP), and is changed, together with the rules in Working Groups and Interest Groups, by a Process SEP. Each charter lives at &#96;docs/community/working-groups/&lt;name&gt;.mdx&#96; or &#96;docs/community/interest-groups/&lt;name&gt;.mdx&#96; in the modelcontextprotocol repository, records only the group's mission, scope, leadership, membership and operations, and does not restate those rules, which apply to every group. Sections marked (WG only) are required for working groups and optional for interest groups. To start a group, see Forming a group.</p></details>

## 提交章程

- 组织组织必须已经赞助了

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>- The group must already be sponsored under Forming a group.</p></details>

- 复制 `.github/CHARTER_TEMPLATE.mdx` 到包机文件，并替换占位符。 删除横跨行的` ` guidance comments or leave them as written: HTML comments break the MDX build, and ` npm运行格式 ` corrupts a ` ' 注释。

[.github/CHARTER\_TEMPLATE.mdx](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/.github/CHARTER_TEMPLATE.mdx)

<details class="mcp-en"><summary>英文对照</summary><p>- Copy &#96;.github/CHARTER_TEMPLATE.mdx&#96; into the charter file and replace the placeholders. Delete the &#96;&#96; guidance comments or leave them as written: HTML comments break the MDX build, and &#96;npm run format&#96; corrupts a &#96;&#96; comment that spans lines.</p></details>

- 跑 `npm run prep` 然后推。

<details class="mcp-en"><summary>英文对照</summary><p>- Run &#96;npm run prep&#96;, then push.</p></details>

- 打开一个拉动请求，增加包机文件，在工作组或利益集团下的一个导航条目 `docs/docs.json` ，在当代集团下的一个行。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>- Open a pull request that adds the charter file, a navigation entry under Working Groups or Interest Groups in &#96;docs/docs.json&#96;, and a line under Current groups.</p></details>

- 核心维护者将审查修改或退休组群要求中概述的拉动请求。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>- A Core Maintainer will review the pull request, as outlined in the Amending or retiring a group requirements.</p></details>

- 其后的修改是修改或退休一个团体，并在章程的Changlog中添加一行。

[工作组与兴趣组](/mcp/zh/community/working-interest-groups)

<details class="mcp-en"><summary>英文对照</summary><p>- Later changes follow Amending or retiring a group and add a row to the charter's Changelog.</p></details>

**说明**

传输和安全是工作组和利益集团的填报实例。

[传输工作组章程](/mcp/zh/community/working-groups/transports) · [安全兴趣组章程](/mcp/zh/community/interest-groups/security)

<details class="mcp-en"><summary>英文对照</summary><p>Transports and Security are filled-in examples, for a working group and an interest group respectively.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
