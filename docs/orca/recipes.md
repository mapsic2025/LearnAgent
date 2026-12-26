# 五种常用操作

## 比较并行方案 {#src-recipes-parallel-agents}

<small>官方文档正文翻译　·　[Race three agents on the same task](https://orca.dev/docs/recipes/parallel-agents)</small>

从同一基准创建三棵树，分别启动 Claude Code、Codex 与 Cursor CLI，发送相同输入。并排查看差异，只交付胜出的一份。完整步骤见 [首次会话](./first.md)。

观察侧栏的运行、等待与完成标记，用 Cmd/Ctrl+K 跳转，各树会保留自己的布局。在最合适的方案上用 Annotate AI Diff 做最后修订，提交、推送并创建 PR。删除剩余工作树前检查未提交文件。已合并分支会随目录删除，未合并的分支保留复核。

并行能减少串行重试的等待时间。不同实现产生分歧时，重点检查边界条件。若任务之间有依赖，改用 [受监督编排](./cli.md#src-cli-orchestration)。

**练习**：对 [健康检查](./lab.md) 的两份答案分别记录测试结果、改动文件数、是否新增依赖。先淘汰未通过测试的方案，再比较维护成本。

## 管理十个工作树 {#src-recipes-jump-worktrees}

<small>官方文档正文翻译　·　[Jump between 10 worktrees](https://orca.dev/docs/recipes/jump-worktrees)</small>

用 Cmd+K 或 Ctrl+K 输入任务、仓库片段或 PR 编号，按 Tab 限定主机或仓库，Enter 跳转。先处理琥珀色问号，再看绿色完成项，让旋转中的任务继续执行。电脑休眠或崩溃导致助手退出时，点标签上的 **Restart**。用通知铃铛或 Agents 动态跳到对应窗格。定期清理已合并的树。

## 逐段复审 {#src-recipes-review-ai-diff}

<small>官方文档正文翻译　·　[Review an AI diff line-by-line](https://orca.dev/docs/recipes/review-ai-diff)</small>

逐块检查变更，给明确的行加批注，集中发送修改请求。助手回复后重新打开差异，确认每条意见都已落实再提交。操作细节见 [批量反馈](./review.md#src-review-annotate-ai-diff)。

逐个文件检查每块修改是否必要、是否足够小、是否符合现有风格。在行旁点 **+** 或按 `c`。检查完成后通过 **Send to agent → Send notes to** 选择原助手或启动新助手。所有未解决意见会附带行位置一起发送。看到问号时先回应，完成后重新打开差异，逐条验证并关闭已解决项，剩余问题继续追问。最后提交并推送。

## 修复页面错位 {#src-recipes-design-mode-fix}

<small>官方文档正文翻译　·　[Fix a UI bug with Design Mode](https://orca.dev/docs/recipes/design-mode-fix)</small>

在内置浏览器打开开发页面，用 Design Mode 选中异常元素，说明当前表现与期望效果。按需附带 DOM 或 CSS，把反馈交给当前助手。等热更新后回到原视口验证。

点击浏览器工具栏的 **Annotate**，选择元素并说明期望，也能粘贴图片或用 **Draw on screenshot** 绘制说明。批注栏的 **Send** 默认包含网址、元素标签、选择器、可用的源码位置、文本片段和意见。勾选 **Include page details** 才附上完整 HTML、DOM 路径与计算样式。

在 Send 中选择聊天或终端助手，也可以新建。提示词送达后已发送的批注会清空。热更新后检查原元素，按 Esc 或点击 Done 退出，再提交和推送。这样无须手工复制选择器。

**练习**：把文档站宽度缩到 390 像素。如果代码块很长，要求只允许代码块内部横向滚动，并在桌面宽度复查。

## 把任务放到远端 {#src-recipes-remote-worktrees}

<small>官方文档正文翻译　·　[Work on a remote machine over SSH](https://orca.dev/docs/recipes/remote-worktrees)</small>

连接开发机或 GPU 主机，在远端仓库建立工作树并启动助手，本机保留编辑、差异和浏览器界面。普通远程文件夹也可用，但没有 Git 工作树的分支隔离。按 [SSH 章节](./remote.md#ssh) 检查端口与主机。
1. 在 **Settings → SSH** 添加目标或导入 SSH 配置，点 Test。确认远端助手已安装并登录，若用 Git 仓库还要确认远端已安装 Git。
2. **Add project** 选择 SSH 主机与远端仓库或文件夹。对 Git 仓库，创建时在 **Run on** 选目标，Orca 在远端执行 `git worktree add`。
3. 启动远端助手。本机编辑时保存内容会写到远端。Git 项目可以照常评审、提交与推送，普通文件夹只能直接编辑其中的文件。
4. 笔记本休眠或网络断开后，托管服务器上的助手仍可继续运行。重连会重新挂接终端并恢复回滚内容。先确认旧任务状态，避免重复启动。
