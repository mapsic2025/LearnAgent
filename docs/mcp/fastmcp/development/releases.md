---
title: "版本与发布"
editLink: false
prev: false
next: false
outline: 2
---

# 版本与发布

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/development/releases.mdx) · [中文站对照](https://fastmcp.cn/development/releases)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>兼容性决定、发布分支和文件出版</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Compatibility decisions, release branches, and documentation publishing</p></details>

<p v-pre>FastMCP 变化准备时发布。 发行注释描述用户可见的更改和任何需要迁移的。 维护者选择发行范围和版本;仅通过测试并不能解决兼容性决定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP releases when changes are ready. Release notes describe the user-visible changes and any migration required. Maintainers choose the release scope and version; passing tests alone does not settle a compatibility decision.</p></details>

## 版本策略

<p v-pre>补丁发布包含修正和完善，而不打破支持的公众行为。 微量释放增加了能力，可能包括故意打破改变，如果这种改变的好处使中断成为合理。 主要发行内容涵盖框架及其API的较大变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Patch releases contain fixes and refinements without breaking supported public behavior. Minor releases add capabilities and may include deliberate breaking changes when their benefit justifies the disruption. Major releases cover larger changes to the framework and its APIs.</p></details>

### 打破更改

<p v-pre>在决定如何运送更改之前，评估预期行为和受影响的用户。 将移徙成本与保留旧合同将保持的复杂性或不正确行为相比较。 被描述为错误修复的更改仍然需要这种评估;断开的更改并不自动需要等待下一个主要版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Evaluate the intended behavior and the users affected before deciding how to ship a change. Compare the cost of migration with the complexity or incorrect behavior that retaining the old contract would preserve. A change described as a bug fix still needs this assessment; a breaking change does not automatically require waiting for the next major version.</p></details>

<p v-pre>突破小发布变更，需要维护者决定，明确发布说明，并进行迁移指导。 尽可能提前至少一次发出降温警告。 不要仅仅因为回归测试通过而将突破性变化放入补丁释放。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Breaking changes in a minor release require a maintainer decision, clear release notes, and migration guidance. Provide deprecation warnings at least one minor release ahead when possible. Do not put a breaking change into a patch release merely because a regression test passes.</p></details>

<p v-pre>公交兼容合同涵盖 <code>FastMCP</code> , <code>Client</code> , <code>Context</code> ，核心 MCP 组件和传输，以及他们的公交方法和有文件记载的行为。 私人实施细节没有同样的保障。 实验API可能会改变或消失;在依赖它们时，在升级前读取发行注释时，便针版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The public compatibility contract covers <code>FastMCP</code>, <code>Client</code>, <code>Context</code>, core MCP components and transports, and their public methods and documented behavior. Private implementation details do not have the same guarantee. Experimental APIs may change or disappear; pin versions when relying on them and read the release notes before upgrading.</p></details>

<p v-pre>FastMCP 也支持多个 MCP 协议时代。 谈判一个较旧的协议不选择较旧的 FastMCP 执行;参见协议版本支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP also supports multiple MCP protocol eras. Negotiating an older protocol does not select an older FastMCP implementation; see protocol version support.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3)

### 生产升级

<p v-pre>使用锁文件或精确的版本针进行可复制的部署。 检查更改日志，测试您支持的工作流程，并刻意更新。 例如，一种确切的依赖性制约有以下形式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use a lockfile or an exact version pin for reproducible deployments. Review the changelog, test your supported workflows, and update the pin deliberately. For example, an exact dependency constraint has this form:</p></details>

`text`

<pre v-pre><code>fastmcp==4.0.10</code></pre>

<p v-pre>这说明一个钉子，而不是建议继续放放。 检查发布历史以获取可用更新，安全支持和私人报告的安全数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This illustrates a pin, not a recommendation to remain on that release. Check the release history for available updates and SECURITY.md for security support and private reporting.</p></details>

[release history](https://github.com/PrefectHQ/fastmcp/releases) · [SECURITY.md](https://github.com/PrefectHQ/fastmcp/blob/main/SECURITY.md)

## 创建释放

<p v-pre>只有维护者会切断释放 使用寄存器的释放技能来进行命令和验证步骤。 这是保持的程序;以下顺序解释了各部分如何组合在一起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only maintainers cut releases. Use the repository's release skill for the commands and verification steps. It is the maintained procedure; the sequence below explains how the pieces fit together.</p></details>

[release skill](https://github.com/PrefectHQ/fastmcp/blob/main/.agents/skills/release/SKILL.md)

<p v-pre>1. 审查目标线上上一次稳定发布以来的变化，并商定版本，标题，以及手写笔记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Review changes since the last stable release on the target line and agree on the version, title, and handwritten notes.</p></details>

<p v-pre>2. 将更改日志文档 PR 合并为 <code>main</code> ，每条发布行。 生成从上一个稳定标记开始的注释，所以介入的预释不会切换日志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Merge the changelog documentation PR into <code>main</code>, for every release line. Generate notes starting at the last stable tag, so intervening prereleases do not truncate the changelog.</p></details>

<p v-pre>3. 合并后起草 GitHub 从该更改log条目中释放，瞄准 <code>main</code> 或拥有该版本的维护分支。 维护者审查并公布草案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. The merge drafts the GitHub release from that changelog entry, targeting <code>main</code> or the maintenance branch that owns the version. A maintainer reviews and publishes the draft.</p></details>

<p v-pre>4. 核查成套出版物，并核对目前主要的稳定发行文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Verify package publication and, for a current-major stable release, complete documentation publication.</p></details>

<p v-pre>目前主要释放来自 <code>main</code> 。 维护释放来自拥有其线路的分支，例如 <code>release/3.x</code> 或 <code>release/2.x</code> . 分支的存在本身并不保证提供持续的安全支助;而应参考安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Current-major releases come from <code>main</code>. Maintenance releases come from the branch that owns their line, such as <code>release/3.x</code> or <code>release/2.x</code>. A branch's existence does not by itself promise ongoing security support; consult the security policy.</p></details>

<p v-pre>发布一个发布会触发软件包的工作流程，其他的都无法：它们没有手动发送。 <code>fastmcp-slim</code> 工作在 <code>pypi</code> 环境中等待维护者批准;谁剪辑发布会，谁就发送维护者直接链接到等待运行，而不是Actions上市。 在当前线上， <code>fastmcp-slim</code> 先发布，后依附者 <code>fastmcp-tasks</code> , <code>fastmcp-events</code> , <code>fastmcp-remote</code> , <code>fastmcp</code> 发行。 验证PyPI上的相关工作流程和软件包版本，而不是将 GitHub 发布单独视为完成。 已出版的版本是不可改变的;更正需要新的发行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Publishing a release triggers the package workflows, and nothing else can: they have no manual dispatch. The <code>fastmcp-slim</code> job waits in the <code>pypi</code> environment until a maintainer approves it; whoever cuts the release sends that maintainer a direct link to the waiting run, not to the Actions listing. On the current line, <code>fastmcp-slim</code> publishes first, followed by the dependent <code>fastmcp-tasks</code>, <code>fastmcp-events</code>, <code>fastmcp-remote</code>, and <code>fastmcp</code> distributions. Verify the relevant workflows and package versions on PyPI rather than treating the GitHub release alone as completion. Published versions are immutable; a correction needs a new release.</p></details>

## 出版文件

<p v-pre><code>https://gofastmcp.com/docs</code> 的文档由Mintlife从 <code>docs/</code> 在 <code>published-docs</code> 上建造; <code>main</code> 是作者来源。 单独的 <code>PrefectHQ/gofastmcp-website</code> 寄存器将其 <code>main</code> 分支部署到Vercel，用于根登陆页和 <code>/docs</code> 代理。 默认分支线条的稳定释放打开了将精确释放树复制到 <code>published-docs</code> 的PR，在包发布成功后。 一个维护者合并了PR，然后验证 <code>Deploy docs</code> 工作流程成功完成，并检查了已更改的公开文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The documentation at <code>https://gofastmcp.com/docs</code> is built by Mintlify from <code>docs/</code> on <code>published-docs</code>; <code>main</code> is the authoring source. The separate <code>PrefectHQ/gofastmcp-website</code> repository deploys its <code>main</code> branch to Vercel for the root landing page and <code>/docs</code> proxy. A stable release from the default-branch lineage opens a PR that copies the exact release tree to <code>published-docs</code> after package publishing succeeds. A maintainer merges that PR, then verifies the <code>Deploy docs</code> workflow completed successfully and checks the changed public docs.</p></details>

<p v-pre>预发版不会自动打开该出版物的PR. 仅通过一个将 <code>main</code> 同步到 <code>published-docs</code> 的PR发布版本之间的Docs-extracts变化;遵循发行技能的人工发布程序和出版检查，包括保存候选树上的 <code>/docs</code> 元数据。 不直接推向出版分行。 普通的发布不会改变域或Mintlife的 <code>/docs</code> 基础路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prereleases do not open that publication PR automatically. Docs-only changes between releases can be published through a PR that synchronizes <code>main</code> to <code>published-docs</code>; follow the release skill's manual publication procedure and publication checks, including preservation of <code>/docs</code> metadata in the candidate tree. Do not push directly to the publication branch. Ordinary publication does not change domains or Mintlify's <code>/docs</code> base path.</p></details>

<p v-pre>维护发布在 <code>main</code> 上添加他们的更改日志条目，并发布包，而不重新定位目前的文档网站。 <code>docs/v2/</code> 和 <code>docs/v3/</code> 树木保存历史文献;除其发行的变换日志外，它们都是被冻结的快照。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Maintenance releases add their changelog entry on <code>main</code> and publish packages without repointing the current documentation site. The <code>docs/v2/</code> and <code>docs/v3/</code> trees preserve historical documentation; outside their release changelogs, they are frozen snapshots.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
