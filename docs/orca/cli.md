# CLI 命令与多助手编排

## 先验证运行时 {#src-cli-overview}

<small>官方文档选译　·　[Orca CLI overview](https://orca.dev/docs/cli/overview)</small>

CLI 随桌面应用提供，用于控制运行中的 Orca。在 **Settings → General → Orca CLI** 注册。下文在 Orca 内置终端执行。Linux 外部 Shell 请把 `orca` 换为 `orca-ide`。

```bash
orca status --json
orca host list --json
orca worktree ps --json
orca worktree current --json
orca terminal list --json
```

依次确认运行时、主机、工作树列表、当前树和终端。最后两步请在工作树里执行。返回结构化结果后再考虑自动化。

### 文件、浏览器和模拟器

以下是供脚本选用的命令。打开文件默认不改变焦点，加 `--focus` 才会切过去。当前路径在目标树外时加 `--worktree` 指明目标。

| 任务 | 命令 |
|---|---|
| 打开实验脚本或暂存差异 | `orca file open health.py`、`orca file diff health.py --staged` |
| 打开已改文件 | `orca file open-changed --mode both` |
| 查看浏览器身份 | `orca browser tab profile list --json` |
| 打开演示页并获取元素引用 | `orca browser goto --url https://example.com --json` 后调用 `orca browser snapshot --json` |
| 切换到手机视口并截图 | `orca browser set device --name "iPhone 12" --json` 后调用 `orca browser screenshot --json` |
| 查看当前树关联的 iOS 模拟器 | `orca emulator list --json` |

浏览器自动化遵循「获取快照、交互、重新获取快照」的顺序。使用当次返回的元素引用，如 `@e3`，执行点击或填写。浏览器配置文件隔离 Cookie、本地存储和登录态。模拟器可通过设备名或 UDID 附加，支持归一化坐标点击、输入、手势和旋转。

`orca artifacts` 可以通过已登录的 Orca 账号创建、更新、列出和删除 HTML 或 Markdown 的公开查看链接。到 **Settings → Artifacts → Allow publishing public artifact links** 核对开关。新配置默认开启，旧配置保留原设置。分享前先做脱敏检查。

## 选择目标 {#src-cli-reference}

<small>官方文档选译　·　[Orca CLI reference](https://orca.dev/docs/cli/reference)</small>

`active` 随当前界面变化。脚本可用固定 ID 或绝对路径。以下命令仅用于查询，替换路径、分支或工单号后使用。

```bash
orca worktree show --worktree active --json
orca worktree show --worktree path:/abs/path/to/worktree --json
orca worktree show --worktree branch:feature-name --json
orca worktree show --worktree issue:123 --json
```

创建练习工作树时可用 `orca worktree create --repo id:实际ID --name probe-c --setup skip --json`。使用前确认仓库和基准。`terminal send` 面向 Shell、开发服务和 REPL，给助手发协作消息用 orchestration。

## 写入进度 {#src-cli-worktree-checkpoints}

<small>官方文档正文翻译　·　[Worktree checkpoints](https://orca.dev/docs/cli/worktree-checkpoints)</small>

工作树的 comment 是界面可见的简短进度文字。阶段发生变化时还可以更新卡片状态。下例会改当前卡片，先确认选中的是练习工作树。

可用状态包括 `todo`、`in-progress`、`in-review`、`completed` 和自定义 ID。适合在完成一个功能、验证假设、评审结束、遇到阻塞或阶段切换时更新。第一行写清刚完成的动作、位置与下一步。写入前用 `orca worktree current --json` 读取原文，保留用户仍然有效的目标与约束。

```bash
orca worktree set --worktree active \
  --comment "已复现 503 误报，正在验证退出码" \
  --workspace-status in-progress --json
```

这个检查点记录进度。要保存文件版本，仍需 Git 提交。

## 受监督的编排 {#src-cli-orchestration}

<small>官方文档选译　·　[Orchestration](https://orca.dev/docs/cli/orchestration)</small>

Run 记录共同目标，Task 定义分工，Dispatch 记录一次派工。先创建目标与任务，启动 worker 后用 check 观察，再按派工 ID 读取输出或处理审批。下列是分步模板，逐次替换返回的标识符。启动 worker 会调用模型。

```bash
orca orchestration run-create --objective "复核探针退出码"
orca orchestration task-create --spec "只读检查 503 分支" --task-title "探针评审"
orca orchestration worker-start --task TASK_ID --worktree current --agent codex
orca orchestration check --run RUN_ID
orca orchestration worker-read --dispatch DISPATCH_ID --limit 50
```

`current` 会共享当前目录。需要独立改代码时可选 `--worktree new-child --name probe-review`。审批前逐项确认操作范围和目标，拒绝时说明允许的替代步骤。只需周期性执行单一任务时，参见 [定时巡检](./automation.md)。

## Skills {#src-cli-skills}

<small>官方文档选译　·　[Orca skills registry & MCP](https://orca.dev/docs/cli/skills)</small>

技能目录中的简短 SKILL.md 说明何时使用 Orca，并让助手从运行中的 CLI 加载完整指导，这样参数说明与实际版本匹配。审核来源后可用 `orca skills install --skill orca-cli` 安装。MCP 连接参见 [工具接入](./sessions.md)。

## 桌面操作 {#src-cli-computer-use}

<small>官方文档选译　·　[Computer use](https://orca.dev/docs/cli/computer-use)</small>

`orca computer` 通过辅助功能树与屏幕快照检查原生应用，能点击、输入和滚动。该能力处于 Beta。先执行 `orca computer permissions --json` 和 `orca computer capabilities --json`。需要辅助功能权限，macOS 还需要屏幕录制。只在确有需要时向 Orca Computer Use 授权。每次操作后重新获取界面状态，注意截图中的敏感信息。
