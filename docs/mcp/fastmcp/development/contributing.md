---
title: "参与贡献"
editLink: false
prev: false
next: false
outline: 2
---

# 参与贡献

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/development/contributing.mdx) · [中文站对照](https://fastmcp.cn/development/contributing)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>选择贡献，设置 FastMCP ，并准备审查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choose a contribution, set up FastMCP, and prepare it for review</p></details>

<p v-pre>找出一个真正的问题，往往是最有价值的贡献，你可以为 FastMCP . 以一个明确的问题开始：一个可复制的bug或一个当前行为不支持的具体使用案例。 该报告是一份独立的贡献，维护者可以处理执行问题。 如果您的发行导致合并更改，由维护者执行，您会得到该更改的出资人信用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Identifying a real problem is often the most valuable contribution you can make to FastMCP. Start with a clear issue: a reproducible bug or a concrete use case that current behavior does not support. That report is a contribution on its own, and maintainers can handle the implementation. If your issue leads to a merged change implemented by a maintainer, you receive contributor credit for that change.</p></details>

<p v-pre>本指南涵盖哪些变化 FastMCP 被接受，捐款如何进入审查，以及如何发展和验证一项变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide covers which changes FastMCP accepts, how contributions enter review, and how to develop and validate a change.</p></details>

<p v-pre>私下通过安全政策报告脆弱性。 社区参与遵循《行为守则》。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Report vulnerabilities privately through the security policy. Community participation follows the Code of Conduct.</p></details>

[security policy](https://github.com/PrefectHQ/fastmcp/blob/main/SECURITY.md) · [Code of Conduct](https://github.com/PrefectHQ/fastmcp/blob/main/CODE_OF_CONDUCT.md)

## 选择贡献

<p v-pre>一个有用的bug报告说明了这个问题，包括一个最小的可复制的例子，并解释了预期的行为。 搜索现有问题并先拉出请求，包括关闭的公关：贡献门可能已经在等待任务时关闭了提案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A useful bug report states the problem, includes a minimal reproducible example, and explains the expected behavior. Search existing issues and pull requests first, including closed PRs: the contribution gate may have closed a proposal while it waits for assignment.</p></details>

<p v-pre>欢迎简单，范围化的bug修正，文档改进，以及认证提供者。 增强工作需要在执行之前的某一问题上得到维护者的核准。 第三方的合并一般属于单独的一揽子。 将拟议中的存储器社区模块改为Contrib模块，并首先讨论其维护模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Simple, scoped bug fixes, documentation improvements, and authentication providers are welcome. Enhancements need a maintainer-approved design in an issue before implementation. Third-party integrations generally belong in a separate package. For a proposed in-repository community module, read Contrib Modules and discuss its maintenance model first.</p></details>

[社区贡献模块](/mcp/fastmcp/patterns/contrib)

<p v-pre>FastMCP 优先可读 Python ，清晰的API，并在问题源头修正。 如果工作执行改变有意的合同或增加框架必须无限期维持的绕行，则仍然可能不合适。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP prioritizes readable Python, clear APIs, and fixes at the source of a problem. A working implementation can still be unsuitable if it changes an intentional contract or adds a workaround that the framework must maintain indefinitely.</p></details>

### 问题与公关格式

<p v-pre>每期都说它是关于哪个库的， Python 或 TypeScript ，以及发生了什么或你想要的。 问题表要求两者兼具。 如果您以另一种方式提交，请复制表格的标题，从 <code>### Library</code> 一节开始。 调用维护者团队以外的请求保留模板的描述部分，并链接其问题。 格式有细节。 缺失部分内容的一个项目获得 <code>needs:format</code> 标签和列出缺失内容的评论;编辑描述同时清除了两者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every issue says which library it is about, Python or TypeScript, and what happened or what you want. The issue forms ask for both. If you file an issue another way, copy the form's headings, starting with a <code>### Library</code> section. Pull requests from outside the maintainer team keep the template's Description section and link their issue. The format has the details. An item missing part of it gets the <code>needs:format</code> label and a comment listing what is missing; editing the description clears both.</p></details>

[format](https://github.com/PrefectHQ/fastmcp/blob/main/CONTRIBUTING.md#issue-and-pr-format)

### 问题和任务

<p v-pre>外部PR必须链接一个问题与自动关闭的关键词，如 <code>Fixes #123</code> . 除非带有 <code>prs welcome</code> 标签，否则也必须指派作者负责这一问题。 不符合两个条件的PR自动关闭。 这个问题随着你的报告而保持开放，一旦链接存在，并且维护者指派你，公关就会自行重新打开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>External PRs must link an issue with an auto-close keyword such as <code>Fixes #123</code>. The author must also be assigned to that issue, unless it carries the <code>prs welcome</code> label. A PR that doesn't meet both conditions is closed automatically. The issue stays open as your report, and the PR reopens on its own once the link is present and a maintainer assigns you.</p></details>

<p v-pre>指定要求维护者审查某项捐款，而不是将其合并。 指定作者会重新运行该门，并可以重新打开他们先前关闭的PR. 更新公关，而不是打开复制件。 问题记者首先声称执行固定办法;一个未决问题本身并不意味着维护者接受了一个拟议的解决办法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Assignment commits maintainers to reviewing a contribution, not to merging it. Assigning an author reruns the gate and can reopen their previously closed PR. Update that PR rather than opening a duplicate. The issue reporter has first claim on implementing the fix; an open issue does not by itself mean a maintainer has accepted a proposed solution.</p></details>

<p v-pre>发表评论时不要仅仅声称问题或要求被指派。 一份简明的报告、范围广泛的关联公关或实质性的设计讨论，使维护者有具体评价之处。 大门免除了任何可以访问寄存器的公关，其中包含维护者和省总部组织成员，以及标注为 <code>trusted-contributor</code> 的公关。 公关草案在标明准备审查时会检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Do not post comments just to claim an issue or ask to be assigned. A concise report, a scoped linked PR, or a substantive design discussion gives maintainers something concrete to evaluate. The gate exempts PRs from anyone with access to the repository, which includes maintainers and PrefectHQ organization members, and PRs labeled <code>trusted-contributor</code>. Draft PRs are checked when marked ready for review.</p></details>

### 捐助者信贷

<p v-pre>这项政策承认社区的贡献。 维护者一般可以免予补充信用检查：报告、审查或回转另一个维护者的变动，并不要求作为贡献者增加这些变动。 例行的后港保留现有的社区归属，而不重复信用审查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This policy recognizes community contributions. Maintainers are generally exempt from supplemental credit checks: reporting, reviewing, or backporting another maintainer's change does not require adding them as a contributor. Routine backports preserve existing community attribution without repeating the credit review.</p></details>

<p v-pre>如果你的问题导致一个维护者执行的合并改变，我们赞扬你为这种改变作出贡献。 这适用于错误报告，增强请求，以及文档问题。 您不需要写代码，诊断根源，或提议执行：识别问题或解释使用大小写是贡献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your issue leads to a merged change implemented by a maintainer, we credit you as a contributor to that change. This applies to bug reports, enhancement requests, and documentation issues. You do not need to write code, diagnose the root cause, or propose an implementation: identifying the problem or explaining the use case is a contribution.</p></details>

<p v-pre>信用包括在发行说明中与公关作者共同撰写合并承诺和归属。 如果这是您对 FastMCP 的第一次贡献，您会被包括在"新贡献者"下，首先包括更改。 维护者和代理者代表他们处理此事，作为编制、合并和释放公关的一部分。 开题不能保证其执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Credit includes co-authorship of the merged commit and attribution alongside the PR author in the release notes. If this is your first contribution to FastMCP, you are included under New Contributors in the release that first includes the change. Maintainers and agents working on their behalf handle this as part of preparing, merging, and releasing the PR. Opening an issue does not guarantee that it will be implemented.</p></details>

<p v-pre>PR作者在"执行承诺"和PR描述中增加了一个 <code>Co-authored-by</code> 预告片，使用与您 GitHub 账户相关的电子邮件。 优先使用您 GitHub - 提供不真实的地址;如果您喜欢的身份不明，请询问而不是猜测电子邮件。 名誉请求忽略归属。 保留任何执行工作继续进行的人的归属，并承认每个报告促成变革的作者。 仅解决一个无关或重复的问题并不能赢得共同起草。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The PR author adds a <code>Co-authored-by</code> trailer to the implementation commit and the PR description, using an email associated with your GitHub account. Prefer your GitHub-provided noreply address; if your preferred identity is unclear, ask rather than guessing an email. Honor requests to omit attribution. Preserve attribution for anyone whose implementation work is carried forward, and credit each issue author whose report contributed to the change. Closing an unrelated or duplicate issue alone does not earn co-authorship.</p></details>

<p v-pre>合并维护者通过选定的合并策略保存这些拖车，并验证着陆承诺。 对于壁球合并，明确将它们包含在最后壁球承诺信息中。 发行者将记录的归属内容附在发行说明中，并核实预览，只有在信用看来缺失或不一致时，才调查个别公关或问题。 同样的完成的注释为 GitHub 发布和docschanglog提供了信息。 公关里单凭感谢并不能实现这个政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The merging maintainer preserves those trailers through the chosen merge strategy and verifies the landed commit. For a squash merge, explicitly include them in the final squash commit message. The release author carries that recorded attribution into the release notes and verifies the preview, investigating individual PRs or issues only when credit appears missing or inconsistent. The same completed notes feed the GitHub release and docs changelog. A thank-you in the PR description alone does not fulfill this policy.</p></details>

### 与代理人合作

<p v-pre>与其他捐款一样，大赦国际的援助也一样受到欢迎。 你仍然负责理解变化，核实其行为，并回应审查。 避免产生掩盖问题或取代投机复制的锅炉板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AI assistance is welcome under the same standards as other contributions. You remain responsible for understanding the change, verifying its behavior, and responding to review. Avoid generated boilerplate that obscures the problem or substitutes speculation for a reproduction.</p></details>

<p v-pre>让你的经纪人读AGENTS.MD。 它包含所需的检查、存储器常规和通往存储器技能的表格路径任务。 在提交申请前，使用您自己的更改的测试和审查程序。 技能直播 <code>.agents/skills/</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Have your agent read AGENTS.md. It contains the required checks, repository conventions, and a table routing tasks to the repository skills. Use the testing and review procedures on your own change before submitting it. Skills live in <code>.agents/skills/</code>.</p></details>

[AGENTS.md](https://github.com/PrefectHQ/fastmcp/blob/main/AGENTS.md) · [repository skills](https://github.com/PrefectHQ/fastmcp/tree/main/.agents/skills)

## 设置仓库

<p v-pre>使用 Python 3.11 或较新和v. 将寄存器分叉用于外部贡献，克隆您的叉，然后安装工作空间依赖性并执行钩子：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use Python 3.11 or newer and uv. Fork the repository for an external contribution, clone your fork, then install the workspace dependencies and commit hooks:</p></details>

[uv](https://docs.astral.sh/uv/)

`bash`

<pre v-pre><code>git clone https://github.com/YOUR-USERNAME/fastmcp.git&#10;cd fastmcp&#10;uv sync&#10;uv run prek install</code></pre>

<p v-pre>工作空间包含多个分布。 大多数框架代码生活在 <code>fastmcp_slim/fastmcp/</code> ; <code>fastmcp_tasks/</code> , <code>fastmcp_events/</code> ，和 <code>fastmcp_remote/</code> 持有任务，事件，和远程包。 测试直播在 <code>tests/</code> 之下，文献来源在 <code>docs/</code> 之下。 将测试扩展至您改变的行为的最近位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The workspace contains several distributions. Most framework code lives in <code>fastmcp_slim/fastmcp/</code>; <code>fastmcp_tasks/</code>, <code>fastmcp_events/</code>, and <code>fastmcp_remote/</code> hold the task, events, and remote packages. Tests live under <code>tests/</code>, and the documentation source lives under <code>docs/</code>. Extend the tests nearest the behavior you change.</p></details>

<p v-pre>目标 <code>main</code> ，用于当前发展。 专门为老支支持线的修补以它们的维护分支为目标，例如 <code>release/3.x</code> 或 <code>release/2.x</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Target <code>main</code> for current development. Fixes specifically for older supported lines target their maintenance branch, such as <code>release/3.x</code> or <code>release/2.x</code>.</p></details>

## 执行和核查

<p v-pre>确定公共API承诺的内容，然后写回溯测试。 对现有代码的测试失败，只能显示差异; 文档、 协议要求、 历史和维护者的决定确定该差异是否为错误。 如果意图行为不明确，则在该问题中解决这一问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Establish what the public API promises before writing a regression test. A test that fails on existing code only demonstrates a difference; docs, protocol requirements, history, and maintainer decisions establish whether that difference is a bug. If the intended behavior is unclear, settle that question in the issue.</p></details>

<p v-pre>将更改范围保持为一个问题，并固定因果代码路径。 避免作出投机性解释，彻底改变无关之处，并产生锅炉;维护者可能关闭不符合这些要求的供款。 追踪那些与它分享的调用者和相邻的行为 特别是，在修改默认时，保留支持的明示覆盖。 使用完整的类型说明，特定例外，以及周围的代码的常规。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keep the change scoped to one problem and fix the causal code path. Avoid speculative explanations, sweeping unrelated changes, and generated boilerplate; maintainers may close contributions that do not meet these requirements. Trace the callers and adjacent behavior that share it. In particular, preserve supported explicit overrides when changing a default. Use full type annotations, specific exceptions, and the surrounding code's conventions.</p></details>

<p v-pre>对于一个bug修复，运行未变代码上的回归，并证实它因报告的原因失败，然后用修复来运行。 确定实际结果和相关类型。 邻居也支持行为 测试指南涵盖定着，协议测试，HTTP帮助器，以及子进程测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a bug fix, run the regression on unchanged code and confirm it fails for the reported reason, then run it with the fix. Assert the actual result and relevant types. Exercise neighboring supported behavior as well. The Testing Guide covers fixtures, protocol tests, HTTP helpers, and subprocess tests.</p></details>

[运行测试](/mcp/fastmcp/development/tests)

<p v-pre>在承诺之前，安装依赖关系，并运行与您变化相关的测试，包括分享其执行的邻里行为。 例如，技能变化可以使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before committing, install dependencies and run the tests relevant to your change, including neighboring behavior that shares its implementation. For example, a skills change can use:</p></details>

`bash`

<pre v-pre><code>uv sync&#10;uv run pytest tests/skills tests/utilities/test_skills.py -n 0&#10;uv run prek run --files path/to/changed_file.py</code></pre>

<p v-pre>Prek运行 lint，格式化，打字，以及其他寄存器检查;pytest是分开的。 虎克也开始行动 在承诺之前先解决失败，并使用新的承诺，而不是修改以修复失败的钩子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prek runs lint, formatting, typing, and other repository checks; pytest is separate. Hooks also run on commit. Fix failures before committing, and use a new commit rather than amending to repair a failed hook.</p></details>

<p v-pre>扩大当地测试范围，当具体依赖或失败需要测试，而且检查是权宜之计。 常规全套装和平台-矩阵运行属于CI;不为每次承诺或堆栈中的PR重复本地操作。 明确要求或调查需要的故障时，在当地运行完整套件。 仓库全局配置的改变也可能需要 <code>uv run prek run --all-files</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Broaden local testing when a concrete dependency or failure warrants it and the check is expedient. Routine full-suite and platform-matrix runs belong in CI; do not repeat them locally for each commit or PR in a stack. Run the full suite locally when explicitly requested or when investigating a failure that requires it. Repository-wide configuration changes may also need <code>uv run prek run --all-files</code>.</p></details>

## 更新文件

<p v-pre>记录新的能力和对公众行为的改变，同时执行。 在代码前解释使用例，包括导入，并保留可运行的实例。 添加新页面到 <code>docs/docs.json</code> ，使其出现在导航中。 当设置改变时，更新 <code>docs/more/settings.mdx</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Document new capabilities and changes to public behavior alongside the implementation. Explain the use case before the code, include imports, and keep examples runnable. Add new pages to <code>docs/docs.json</code> so they appear in navigation. When a setting changes, update <code>docs/more/settings.mdx</code>.</p></details>

### 医生是干什么的

<p v-pre>医生们是用人造的 FastMCP 。 每页都帮助读者对库做一些事情，或者理解其行为方式。 每个例子都是显示这个想法的最小可运行片段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The docs are for people building with FastMCP. Each page helps a reader do something with the library or understand how it behaves. Each example is the smallest runnable snippet that shows the idea.</p></details>

<p v-pre>更多的文件不是更好的文件。 页面通过回答读者实际存在的问题，通常在议题或讨论时出现的问题，来赢得它的位置。 有关 FastMCP 的意见，与其他工具的比较，以及博客上关于谁使用它的故事。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>More documentation is not better documentation. A page earns its place by answering a question readers actually have, usually one that has come up in an issue or discussion. Opinions about FastMCP, comparisons with other tools, and stories about who uses it belong on the blog.</p></details>

<p v-pre>编辑 API 参考修改的源代码串。 不要手动编辑 <code>docs/python-sdk/</code> , <code>docs/public/schemas/</code> ，或生成的 MCP 服务器配置方案;自动化维持这些输出。 <code>docs/v2/</code> 和 <code>docs/v3/</code> 树是冷冻的版本快照，除了维护发布更改日志条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Edit source docstrings for API-reference changes. Do not manually edit <code>docs/python-sdk/</code>, <code>docs/public/schemas/</code>, or the generated MCP server configuration schema; automation maintains those outputs. The <code>docs/v2/</code> and <code>docs/v3/</code> trees are frozen version snapshots, apart from maintenance release changelog entries.</p></details>

<p v-pre>检查文件链接和寄存器根上的例子：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check documentation links and examples from the repository root:</p></details>

`bash`

<pre v-pre><code>just docs-broken-links&#10;uv run pytest tests/docs -n 0</code></pre>

<p v-pre>提供方便命令 没有它，就从 <code>docs/</code> 跑 <code>npx --yes mint@latest broken-links</code> . 预览渲染用 <code>just docs</code> ，或从该目录中运行 <code>npx --yes mint@latest dev</code> . 文档测试检查 Python 语法和 FastMCP 导入; 执行更改的例子，因为这些检查不能证明行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>just provides convenience commands. Without it, run <code>npx --yes mint@latest broken-links</code> from <code>docs/</code>. Preview rendering with <code>just docs</code>, or run <code>npx --yes mint@latest dev</code> from that directory. The docs tests check Python syntax and FastMCP imports; execute changed examples too, since those checks do not prove behavior.</p></details>

[just](https://github.com/casey/just)

<p v-pre>现场网站服务 <code>published-docs</code> ，因此合并一个docs更改为 <code>main</code> ，不会立即发布。 出版物工作流程见新闻稿。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The live site serves <code>published-docs</code>, so merging a docs change into <code>main</code> does not publish it immediately. See Releases for the publication workflow.</p></details>

[版本与发布](/mcp/fastmcp/development/releases)

## 提交并跟踪

<p v-pre>写一个简短的PR描述来解释问题和由此产生的行为，在有帮助时会用一个有重点的例子来说明。 包含问题链接并解释任何兼容性决定。 保持“ 由维护者编辑” 的功能，以便维护者在不替换您的贡献的情况下完成小调整。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Write a short PR description explaining the problem and the resulting behavior, with a focused example when it helps. Include the issue link and explain any compatibility decision. Keep "Allow edits by maintainers" enabled when available so maintainers can finish small adjustments without replacing your contribution.</p></details>

<p v-pre>检查整个diff，不只是你的最新承诺。 一项有益的审查检查了预期的合同、根本原因、支持的行为、测试和文件。 Green CI是检查通过的证据;它并不决定行为变化是否属于 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Review the entire diff, not just your latest commit. A useful review checks the intended contract, root cause, supported behavior, tests, and documentation. Green CI is evidence that checks passed; it does not decide whether a behavior change belongs in FastMCP.</p></details>

<p v-pre>阅读审查-机器人评论和维护者的答复，评价具体结果，并对要求的修改作出回应。 新的推动需要对照该修订案进行核查。 参与到公关解决之前;任务就是承诺继续完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read review-bot comments and maintainer replies, evaluate concrete findings, and respond to requested changes. A new push needs checks against that revision. Stay involved until the PR is resolved; assignment is a commitment to follow through.</p></details>

## 维修和自动化

<p v-pre>公开积压的仪表板图表显示问题和公关、即将开展的工作和关闭结果。 后传日志快照每30分钟更新一次;页面上识别了较旧的重建计数和关闭历史的界限。 维护状况页面每天报告两次自动化健康及贡献者排队。 在将状态视为时态之前，请检查时间戳。 伴随 <code>status.json</code> 使用 <code>fastmcp-maintenance/1</code> 的计; <code>idle</code> 表示无事可做，而 <code>degraded</code> 表示运行失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The public backlog dashboard charts open issues and PRs, incoming work, and closure outcomes. Backlog snapshots update every 30 minutes; older reconstructed counts and the limits of closure history are identified on the page. The maintenance status page reports automation health and the contributor queue twice a day. Check its timestamp before treating a status as current. The accompanying <code>status.json</code> uses the <code>fastmcp-maintenance/1</code> schema; <code>idle</code> means there was nothing to do, while <code>degraded</code> means a run failed.</p></details>

[public backlog dashboard](https://prefecthq.github.io/fastmcp/) · [maintenance status page](https://prefecthq.github.io/fastmcp/operations.html)

<p v-pre>自动化标签问题和PR，指出重复问题，强制实施贡献门，并夜检新的依赖性发布。 标注为重复的问题在三天后自动结束，没有进一步活动，报告在7天后仍没有复制，也没有作者的答复。 单独一个分解代理复制了被举报的bug，审查将请求拉入 <code>main</code> ，张贴一个只评论的复议：一个贡献者的PR与其所修正的问题，一个维护者的PR每次在准备审查时得到新的承诺(草案被跳过). 每一个新的审查都叠叠了以前的审查，所以公关显示的是一次当前的审查。 维护者在最近一次审查之后才合并，涵盖公关的最新承诺。 当其审查发现一个关闸式PR是问题音效固定时，代理指定PR的作者，由PR重新进行PR审查。 它不批准或合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automation labels issues and PRs, points out duplicate issues, enforces the contribution gate, and checks new dependency releases nightly. Issues marked as duplicates close automatically after three days without further activity, and reports still missing a reproduction close after seven days without an author reply. A separate triage agent reproduces reported bugs and reviews pull requests into <code>main</code>, posting a comment-only review: a contributor's PR along with the issue it fixes, and a maintainer's PR each time it gets a new commit while it is ready for review (drafts are skipped). Each new review folds its earlier ones, so a PR shows one current review. Maintainers merge only after its most recent review covers the PR's latest commit. When its review finds a gate-closed PR to be a sound fix for the issue, the agent assigns the PR's author, which reopens the PR for review. It does not approve or merge.</p></details>

<p v-pre>维护者决定任务，合并准备，改变支持的行为或API，发布，安全报告分类。 发布发布和文件部署在相应的维护者动作后自动运行;参见发布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Maintainers decide assignments, merge readiness, changes to supported behavior or APIs, releases, and security-report classification. Release publishing and docs deployment run automatically after the corresponding maintainer actions; see Releases.</p></details>

[版本与发布](/mcp/fastmcp/development/releases)

### 调整和合并决定

<p v-pre>决定 FastMCP 在核实之前是否想要更改。 名称：哪些人在支持的、现实的用法中触及问题，哪些合并使项目承担了责任，以及文件是否固定、 是否在其他地方缩小固定或关闭是更好的答案。 正确，经过测试，绿色的补丁仍可拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decide whether FastMCP wants a change before verifying it. Name who hits the problem in supported, realistic usage, what merging commits the project to carrying, and whether a docs fix, a smaller fix elsewhere, or closing is the better answer. A correct, tested, green patch can still be declined.</p></details>

<p v-pre>标签如 <code>high-priority</code> 和来自bots或评论者的自信诊断是索赔，而不是证据。 在将一个问题当作错误处理之前，确认其当前状态，因为一个定点可能已经合并或恢复，并检查行为是否是在维护者评论，关闭的PR，升级指南，或docs中已经作出的决定。 将一个已解决的决定与历史联系起来;留下一个推迟设计作为追踪器。 当预期的行为让用户惊讶时，要固定docs或行为，而不是添加警告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Labels such as <code>high-priority</code> and confident diagnoses from bots or commenters are claims, not evidence. Before treating an issue as a bug, confirm its current state, since a fix may already be merged or reverted, and check whether the behavior is a decision already made in maintainer comments, closed PRs, upgrade guides, or docs. Close a settled decision with that history linked; leave a deferred design open as its tracker. When intended behavior surprises users, fix the docs or the behavior rather than adding a warning.</p></details>

<p v-pre>当公关竞争一个问题时，更喜欢记者的，然后用真正的回归测试来修补正确的层，然后是较小的层。 在合并多个PR之前，用相关的测试和适用的静态检查来验证其当前 <code>main</code> 的构成，并证实合并修订时实际运行的完整CI. 叉式PR运行可以等待批准，运行时间超过一个月的运行不能重新运行，因此更新分支代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When PRs compete for one issue, prefer the reporter's, then the one fixing the right layer with a real regression test, then the smaller one. Before merging several PRs together, verify their composition on current <code>main</code> with relevant tests and applicable static checks, and confirm full CI actually ran on the combined revision. Fork PR runs can wait for approval, and runs older than a month cannot be re-run, so update the branch instead.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
