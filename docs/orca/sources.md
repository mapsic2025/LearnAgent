# 中英对照索引与许可

本手册为 LearnAgent 编写的非官方中文学习资料。依据 [Orca 官网](https://orca.dev/) 及 [上游文档快照 e0699172](https://github.com/stablyai/orca/tree/e0699172e45696b3c95866df3626f6f81a8c9310/docs/site/content/docs) 整理。表中列出该版本全部 75 篇用户文档。英文标题跳到官网当前版本，可能与快照不同。

**正文翻译**保留文章主要行文与操作步骤，省略视频及部分延伸导航。**选译**按 DevOps 工作任务摘译、压缩和重排，完整参数、平台特例与版本限制请核对英文原文。实验、验收、提示词和运维建议由 LearnAgent 补充。上游开发记录、性能数据、其他语种副本与插件 API 参考不在这张表中。

## 入门与桌面使用

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [活动列表](./mobile.md#src-activity) | [Agents feed](https://orca.dev/docs/activity) | 选译 |
| [Android 安装](./mobile.md#src-android-apk) | [Install Orca Mobile on Android](https://orca.dev/docs/android-apk) | 选译 |
| [第一次并行运行三个 Agent](./first.md) | [Your first 3-agent session](https://orca.dev/docs/first-session) | 正文翻译 |
| [GitHub 的 PR、检查或工单不刷新](./trouble.md#github) | [Troubleshooting GitHub errors](https://orca.dev/docs/github-errors) | 选译 |
| [认识 Orca](./intro.md) | [What is Orca?](https://orca.dev/docs) | 正文翻译 |
| [安装与升级](./install.md) | [Install](https://orca.dev/docs/install) | 选译 |
| [团队托管](./governance.md#src-managed-configuration) | [Managed Configuration (MDM)](https://orca.dev/docs/managed-configuration) | 选译 |
| [从 Conductor 迁移](./workspace.md#src-migrate-from-conductor) | [Migrate from Conductor](https://orca.dev/docs/migrate-from-conductor) | 选译 |
| [配对手机](./mobile.md#src-mobile) | [Mobile companion](https://orca.dev/docs/mobile) | 选译 |
| [为什么有时没有声音](./mobile.md#src-notifications) | [Notifications & Inbox](https://orca.dev/docs/notifications) | 选译 |
| [远程 Orca 服务器](./remote.md#src-remote-servers) | [Remote Orca Servers](https://orca.dev/docs/remote-servers) | 选译 |
| [查找设置](./governance.md#src-settings) | [Settings reference](https://orca.dev/docs/settings) | 选译 |
| [SSH 工作树](./remote.md#ssh) | [SSH worktrees](https://orca.dev/docs/ssh) | 选译 |
| [遥测与数据流](./governance.md#src-telemetry) | [Privacy & Telemetry](https://orca.dev/docs/telemetry) | 选译 |
| [终端](./editor.md#src-terminal) | [Terminal](https://orca.dev/docs/terminal) | 选译 |
| [应用与工作区](./trouble.md#src-troubleshooting) | [Troubleshooting & FAQ](https://orca.dev/docs/troubleshooting) | 选译 |
| [选择运行位置](./remote.md#src-ways-to-run) | [Ways to run Orca](https://orca.dev/docs/ways-to-run) | 选译 |
| [Windows 使用 WSL 2](./remote.md#src-wsl-hosts) | [WSL Hosts](https://orca.dev/docs/wsl-hosts) | 选译 |

## 助手与账号

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [Antigravity 与 agy](./agents.md#src-agents-antigravity) | [Antigravity CLI setup](https://orca.dev/docs/agents/antigravity) | 选译 |
| [Antigravity 登录范围](./agents.md#src-agents-antigravity-accounts) | [Antigravity accounts](https://orca.dev/docs/agents/antigravity-accounts) | 选译 |
| [Claude Code](./agents.md#src-agents-claude-code) | [Claude Code in Orca](https://orca.dev/docs/agents/claude-code) | 选译 |
| [OpenAI Codex](./agents.md#src-agents-codex) | [Codex in Orca](https://orca.dev/docs/agents/codex) | 选译 |
| [Codex 账号切换](./agents.md#src-agents-codex-hot-swap) | [Hot-swap Codex accounts](https://orca.dev/docs/agents/codex-hot-swap) | 选译 |
| [Cursor CLI](./agents.md#src-agents-cursor-cli) | [Cursor CLI in Orca](https://orca.dev/docs/agents/cursor-cli) | 选译 |
| [使用 GLM](./agents.md#src-agents-glm-agent) | [How to use GLM-5.2 in Orca](https://orca.dev/docs/agents/glm-agent) | 选译 |
| [Hermes Agent](./agents.md#src-agents-hermes) | [Hermes Agent setup](https://orca.dev/docs/agents/hermes) | 选译 |
| [后台休眠](./sessions.md#src-agents-hibernation) | [Agent hibernation](https://orca.dev/docs/agents/hibernation) | 选译 |
| [钩子和项目记忆](./sessions.md#src-agents-hooks-memory) | [Agent hooks & memory](https://orca.dev/docs/agents/hooks-memory) | 选译 |
| [MCP 服务](./sessions.md#src-agents-mcp-servers) | [MCP servers](https://orca.dev/docs/agents/mcp-servers) | 选译 |
| [结构化对话 Chat UI](./agents.md#src-agents-native-chat) | [Chat UI (native chat)](https://orca.dev/docs/agents/native-chat) | 选译 |
| [检索旧任务](./sessions.md#src-agents-session-history) | [Agent session history](https://orca.dev/docs/agents/session-history) | 选译 |
| [内置列表与自定义 CLI](./agents.md#src-agents-supported) | [Supported agents](https://orca.dev/docs/agents/supported) | 选译 |
| [用量与重置时间](./sessions.md#src-agents-usage-tracking) | [Usage & rate-limit tracking](https://orca.dev/docs/agents/usage-tracking) | 选译 |

## 机器人

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [连接器的三种用途](./bots.md#src-bots-connectors) | [Bot connectors](https://orca.dev/docs/bots/connectors) | 选译 |
| [迁移已有 Bot](./bots.md#src-bots-import) | [Import a bot](https://orca.dev/docs/bots/import) | 选译 |
| [创建第一个 Bot](./bots.md#src-bots-index) | [Bots quickstart](https://orca.dev/docs/bots) | 选译 |
| [哪些人能发任务](./bots.md#src-bots-security) | [Bot security](https://orca.dev/docs/bots/security) | 选译 |
| [工单分流练习](./bots.md#src-bots-use-cases) | [Bot use cases](https://orca.dev/docs/bots/use-cases) | 选译 |

## 浏览器

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [设计模式](./editor.md#src-browser-design-mode) | [Design Mode](https://orca.dev/docs/browser/design-mode) | 选译 |
| [工作树中的浏览器](./editor.md#src-browser-overview) | [Per-worktree browser](https://orca.dev/docs/browser/overview) | 选译 |
| [身份与 Cookie](./editor.md#src-browser-profiles) | [Browser-use profiles](https://orca.dev/docs/browser/profiles) | 选译 |

## 命令行

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [实验二 · 定时巡检](./automation.md) | [Scheduled automations](https://orca.dev/docs/cli/automations) | 选译 |
| [桌面操作](./cli.md#src-cli-computer-use) | [Computer use](https://orca.dev/docs/cli/computer-use) | 选译 |
| [受监督的编排](./cli.md#src-cli-orchestration) | [Orchestration](https://orca.dev/docs/cli/orchestration) | 选译 |
| [先验证运行时](./cli.md#src-cli-overview) | [Orca CLI overview](https://orca.dev/docs/cli/overview) | 选译 |
| [选择目标](./cli.md#src-cli-reference) | [Orca CLI reference](https://orca.dev/docs/cli/reference) | 选译 |
| [Skills](./cli.md#src-cli-skills) | [Orca skills registry & MCP](https://orca.dev/docs/cli/skills) | 选译 |
| [写入进度](./cli.md#src-cli-worktree-checkpoints) | [Worktree checkpoints](https://orca.dev/docs/cli/worktree-checkpoints) | 正文翻译 |

## 编辑器

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [文件树](./editor.md#src-editing-file-explorer) | [File explorer & external drag-drop](https://orca.dev/docs/editing/file-explorer) | 选译 |
| [Markdown](./editor.md#src-editing-markdown) | [Rich markdown editor](https://orca.dev/docs/editing/markdown) | 选译 |
| [Monaco 编辑器](./editor.md#src-editing-monaco) | [Monaco editor & autosave](https://orca.dev/docs/editing/monaco) | 选译 |
| [内置预览器](./editor.md#src-editing-viewers) | [HTML, Mermaid, PDF & image viewers](https://orca.dev/docs/editing/viewers) | 选译 |

## 工作区模型

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [Agent 与会话](./workspace.md#src-model-agents-sessions) | [Agents & sessions](https://orca.dev/docs/model/agents-sessions) | 选译 |
| [多仓库项目](./workspace.md#src-model-multi-repo-projects) | [Multi-repo projects & task folders](https://orca.dev/docs/model/multi-repo-projects) | 选译 |
| [orca.yaml 与文件共享](./config.md) | [orca.yaml & .worktreeinclude](https://orca.dev/docs/model/orca-yaml) | 选译 |
| [查找文件与切换任务](./workspace.md#src-model-quick-open) | [Quick Open & Jump Palette](https://orca.dev/docs/model/quick-open) | 选译 |
| [环境变量与密钥](./secrets.md) | [Environment variables & secrets](https://orca.dev/docs/model/secrets-and-environment) | 正文翻译 |
| [恢复上次工作](./workspace.md#src-model-session-restore) | [Session restore](https://orca.dev/docs/model/session-restore) | 选译 |
| [标签与分屏](./workspace.md#src-model-tabs-panes-splits) | [Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits) | 选译 |
| [工作树的生命周期](./workspace.md#src-model-worktrees) | [Worktrees](https://orca.dev/docs/model/worktrees) | 选译 |

## 插件

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [团队插件目录](./governance.md#src-plugins-catalogs) | [Add a custom catalog](https://orca.dev/docs/plugins/catalogs) | 选译 |
| [启用插件](./governance.md#src-plugins-overview) | [Install and manage plugins](https://orca.dev/docs/plugins/overview) | 选译 |
| [创建主题并发布](./governance.md#src-plugins-publish) | [Build a plugin and catalog](https://orca.dev/docs/plugins/publish) | 选译 |

## 操作指南

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [修复页面错位](./recipes.md#src-recipes-design-mode-fix) | [Fix a UI bug with Design Mode](https://orca.dev/docs/recipes/design-mode-fix) | 正文翻译 |
| [管理十个工作树](./recipes.md#src-recipes-jump-worktrees) | [Jump between 10 worktrees](https://orca.dev/docs/recipes/jump-worktrees) | 正文翻译 |
| [比较并行方案](./recipes.md#src-recipes-parallel-agents) | [Race three agents on the same task](https://orca.dev/docs/recipes/parallel-agents) | 正文翻译 |
| [把任务放到远端](./recipes.md#src-recipes-remote-worktrees) | [Work on a remote machine over SSH](https://orca.dev/docs/recipes/remote-worktrees) | 正文翻译 |
| [逐段复审](./recipes.md#src-recipes-review-ai-diff) | [Review an AI diff line-by-line](https://orca.dev/docs/recipes/review-ai-diff) | 正文翻译 |

## 代码评审

| 中文章节 | 官网原文 | 范围 |
|---|---|---|
| [批量反馈](./review.md#src-review-annotate-ai-diff) | [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff) | 正文翻译 |
| [变更归属](./review.md#src-review-attribution) | [Attribution](https://orca.dev/docs/review/attribution) | 选译 |
| [暂存、提交、推送](./review.md#src-review-commit-push) | [Commit & push from Orca](https://orca.dev/docs/review/commit-push) | 选译 |
| [确定比较范围](./review.md#src-review-diff-viewer) | [Diff viewer](https://orca.dev/docs/review/diff-viewer) | 选译 |
| [GitHub 与 GitLab](./review.md#src-review-github) | [Hosted reviews, issues & Actions](https://orca.dev/docs/review/github) | 选译 |
| [Jira](./review.md#src-review-jira) | [Jira items drawer](https://orca.dev/docs/review/jira) | 选译 |
| [Linear](./review.md#src-review-linear) | [Linear items drawer](https://orca.dev/docs/review/linear) | 选译 |

## 许可

Orca 原文及其译文遵循上游 MIT 许可。

```text
MIT License

Copyright (c) 2026 Lovecast Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
