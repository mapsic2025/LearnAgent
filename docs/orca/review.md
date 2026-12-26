# 从差异到合并请求

## 确定比较范围 {#src-review-diff-viewer}

<small>官方文档选译　·　[Diff viewer](https://orca.dev/docs/review/diff-viewer)</small>

默认与工作树的起点比较。在工具栏也可切换到指定提交、分支或项目基准。组合视图覆盖暂存、未暂存与未跟踪的文件。打开 **Show Whitespace** 检查空格与制表符，特别适合 YAML。长行可用 **⋯ → Word Wrap**，会同步影响全局设置。

图片可并排、滑动或叠加查看。组合视图中仍在工作树里的 HTML 可点眼睛图标侧栏预览。合并冲突可以用三方视图处理。折叠未改区域与自动换行适用于文件差异，组合视图有自己的控制项。

## 批量反馈 {#src-review-annotate-ai-diff}

<small>官方文档正文翻译　·　[Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff)</small>

1. 悬停在差异行，点击边栏 **+** 或按 `c`。拖动或按住 Shift 扩选，范围限制在当前变更块。
2. 输入 Markdown 意见。按 Enter 或 Cmd/Ctrl+Enter 保存，Shift+Enter 换行，Esc 取消。
3. 检查所有批注后点击 **Send to agent**。在 **Send notes to** 中选择当前工作树的助手或新建助手。
4. Orca 把行位置和意见合成一条提示词。代码移动时它会尽量跟踪对应行。复核修订后再解决批注。

::: tip DevOps 批注示例
这里打印了 unhealthy，但脚本仍返回 0。请让所有非 200 状态返回 1，保持原输出，补充 404 和 503 的测试证据。不要通过修改断言消除失败。
:::

在 **Settings → Shortcuts** 可给 **Send Review Notes to Agent** 设置快捷键，默认没有绑定。批量发送可以让助手在同一轮处理相互影响的意见。修复后点 **Resolve** 折叠已解决的讨论。下次发送仍会包含未解决项。

## 变更归属 {#src-review-attribution}

<small>官方文档选译　·　[Attribution](https://orca.dev/docs/review/attribution)</small>

Orca 对观察到的助手修改记录行级来源，帮助辨别哪些行与 AI 编辑有关。这个记录适合定位需要复核的代码。追踪发布责任时仍应核对 Git 提交、评审记录和流水线结果。

## 暂存、提交、推送 {#src-review-commit-push}

<small>官方文档选译　·　[Commit & push from Orca](https://orca.dev/docs/review/commit-push)</small>

从 **Source Control** 暂存选中文件，在底部填写说明或用 **Generate with AI** 根据暂存区起草。焦点在源码管理且主操作是 Commit 时，按 Cmd+Enter 或 Ctrl+Enter 提交。仓库的 pre-commit 钩子照常运行。

失败时可查看钩子输出。**Fix with AI** 将失败输出、尝试的提交消息与暂存文件列表交给当前工作树的助手修复。提示词不会要求它绕过钩子或代为发布。若输出含敏感信息，先手动排查。

**Push** 推送当前分支到 origin，首次设置上游。落后于远端时不会静默强推。修改历史后可能出现独立的 **Force push with lease** 操作。它会标明分支和受影响提交数，若远端与本地预期不符会拒绝覆盖。共享分支先与协作者确认。

## GitHub 与 GitLab {#src-review-github}

<small>官方文档选译　·　[Hosted reviews, issues & Actions](https://orca.dev/docs/review/github)</small>

工作树能关联 PR 或 MR，并在应用内显示评审状态和检查结果。推送后创建托管评审，核对目标分支、源分支、标题和描述。遇到刷新异常，先看 [GitHub 排障](./trouble.md#github)。

## Linear {#src-review-linear}

<small>官方文档选译　·　[Linear items drawer](https://orca.dev/docs/review/linear)</small>

从任务抽屉浏览、创建或更新工单。**Has Workspace** 筛选已有工作区的任务。从工单新建工作树会预填关联 ID，尽可能使用 Linear 建议的分支名。也能通过 **Edit Worktree Details → Issue** 改绑。GitHub 和 Linear 共用该字段，新关联会替换旧关联。

## Jira {#src-review-jira}

<small>官方文档选译　·　[Jira items drawer](https://orca.dev/docs/review/jira)</small>

在 **Tasks** 中选择 **Jira → Connect Jira**，按 Jira Cloud 或自建 Server/Data Center 选择连接类型。连接后可浏览、更新任务并从工单创建工作树。提交前对照工单验收条件逐项注明验证方法。
