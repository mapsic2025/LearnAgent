# 工作树、项目与会话

## 工作树的生命周期 {#src-model-worktrees}

<small>官方文档选译　·　[Worktrees](https://orca.dev/docs/model/worktrees)</small>

项目有默认基准，工作树有自己的实际起点。创建时可关联 GitHub、Linear、Jira 或 GitLab 任务。创建过程在后台进行。每棵树有独立分支、文件、终端和布局，评审默认以实际起点为准。提交并推送后等待检查，合并后再归档或删除。

Git 删除检出失败时，工作区仍在列表里，方便重试。若分支可能还有未合并提交，可以保留复核。谨慎使用 **Always force delete**，它会影响后续删除。

::: tip DevOps 检查
工作树共用 Git 对象库，也可能共用主机网络、缓存、用户身份和外部服务。两个项目同时启动时给它们分配不同端口、测试库名和临时目录。需要系统级隔离时另选独立虚拟机。
:::

### 自动清理与误删风险

**Settings → Workspace Cleanup** 默认关闭。先执行 `orca workspace cleanup preview`，检查每棵树保留或删除的理由，再决定是否启用。启用后可能几秒内删除匹配项。清理执行的是删除，无法自动归档。`orca workspace cleanup report` 可查看历史和下次运行时间。

项目可继承主机规则、停用或自定义。自定义从全局规则开始，可能不会重复显示全局确认。普通文件夹项目不参与自动清理。可选的聊天清理会波及以前已删除的工作区，且无法恢复。批量删除后出现 **Review N Branches** 时，留下的只是未合并分支，目录不会因此恢复。

## 多仓库项目 {#src-model-multi-repo-projects}

<small>官方文档选译　·　[Multi-repo projects & task folders](https://orca.dev/docs/model/multi-repo-projects)</small>

**Multi-Repo Project** 可以组合 Git 仓库与普通文件夹。创建本地工作区时，挑选本任务需要的仓库，统一放在任务目录下协调工作。每个仓库分别管理源码变更。前端与 API 一起改时，分别确认两个分支、两份测试结果与两个 PR 的依赖顺序。

## Agent 与会话 {#src-model-agents-sessions}

<small>官方文档选译　·　[Agents & sessions](https://orca.dev/docs/model/agents-sessions)</small>

工作树代表文件上下文，Agent 会话代表一次交互。一个工作树中可以开多个终端。侧栏用状态标识区分执行中、等待回应与完成。同一树中的助手可能改到同一个文件，比较互斥方案时应另建工作树。

## 标签与分屏 {#src-model-tabs-panes-splits}

<small>官方文档选译　·　[Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits)</small>

标签放进窗格，窗格拼成布局。把编辑器、差异、浏览器或终端标签拖向边缘可分屏。建议左侧跟踪 Agent，右侧打开差异，下方用独立终端跑验证。

## 查找文件与切换任务 {#src-model-quick-open}

<small>官方文档选译　·　[Quick Open & Jump Palette](https://orca.dev/docs/model/quick-open)</small>

Quick Open 用 Cmd+P 或 Ctrl+P 查找文件。新标签的统一输入框可搜索标签、历史记录和网址。跨工作树用 Cmd+K 或 Ctrl+K 打开 Jump Palette。

## 恢复上次工作 {#src-model-session-restore}

<small>官方文档选译　·　[Session restore](https://orca.dev/docs/model/session-restore)</small>

重新打开时，Orca 会重建工作树、终端分屏、各窗格回滚内容以及之前聚焦的标签。历史文字仍在屏幕上并不能证明上次启动的服务依然存活。检查进程或访问健康检查地址后，再决定是否重启。

## 从 Conductor 迁移 {#src-migrate-from-conductor}

<small>官方文档选译　·　[Migrate from Conductor](https://orca.dev/docs/migrate-from-conductor)</small>

Conductor 工作区本身使用标准 Git 工作树。Orca 可以直接在原位置打开，无需复制或搬迁，未提交内容仍留在原处。迁移前后比较 `git worktree list` 和 `git status --short`，避免同时让两个客户端编辑同一目录。
