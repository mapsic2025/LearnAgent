# 实验二 · 定时巡检

<small>官方文档选译　·　[Scheduled automations](https://orca.dev/docs/cli/automations)</small>

自动化任务按计划把提示词交给 Agent。先把任务设为停用，确认目标和提示词后再启用。以下练习复用 [健康检查仓库](./lab.md)，要求桌面 Orca 正在运行，已配置 Codex。命令在 Orca 内的 Bash 终端执行。

## 1. 选定运行目标

`--repo` 选择仓库，适合每轮创建或选择工作区。`--workspace` 指定现有工作树或文件夹。还可以用 `orca project list` 和 `orca host list` 查找项目与主机，再配对使用 `--project` 和 `--host`。一个项目有多个主机时，应明确选择，例如 `local` 或 `ssh:<target-id>`。

## 2. 创建停用的任务

把 `my-repo` 换成已注册的练习仓库名。下面的提示词和检查条件是为本实验编写的。先在可信目录中运行 `test -f health.py` 并检查退出码。

```bash
orca automations create \
  --name "工作日巡检" \
  --trigger weekdays --time 09:00 --timezone Asia/Shanghai \
  --provider codex --repo my-repo \
  --precheck "test -f health.py" --precheck-timeout 15 \
  --prompt "只读检查 health.py 的异常退出逻辑。输出提交号、证据和风险，不改文件，不发送消息。" \
  --disabled --json
orca automations list --json
```

除 hourly、daily、weekdays、weekly 等预设外，也能使用 cron 或部分 RRULE。RRULE 支持小时、日、周频率，周规则可用 BYDAY，日、周可用 BYHOUR，也支持 BYMINUTE。不接收 INTERVAL、COUNT 等字段。不指定 IANA 时区则沿用运行环境。

## 3. 区分手动和定时

把下面的 ID 换成列表里的实际值。手动运行会调用模型并产生用量。先核对主机、项目、权限与费用。

```bash
id='替换为实际任务ID'
orca automations show "$id" --json
orca automations run "$id" --json
orca automations runs --id "$id" --json
```

| 入口 | 行为 |
|---|---|
| 定时触发 | 预检成功返回 0 才运行。失败、超时或异常记为 `skipped_precheck`，超时默认 60 秒 |
| Run now 或 `automations run` | 跳过预检，按当前时间新建运行 |
| Rerun | 对打开工作区或重连之前失败的运行，可沿用原定时间、时区与事件重试 |

### 跨主机与上下文

桌面端 **Automations** 汇总本机与已连接主机的任务。**Host** 表示存储与调度位置。创建时先选 **Create on**，再从目标主机的项目列表选项目。如果看到 **Update server**，先升级目标端。用 `orca automations edit "$id" --missed-run-grace-minutes 30 --json` 可把错过触发时间的宽限期设为 30 分钟。

已有工作区上的任务可以加 `--reuse-session`，让后续运行延续上次仍存活的终端。用 `--fresh-session` 改回每轮新建。只想给单个任务调整模型或推理强度时，使用 **Advanced → Extra agent arguments** 或 `--extra-agent-args="--model opus"`（Claude 示例）。额外参数以字面量传递，不支持 Shell 展开，不能覆盖权限、提示词、会话或配置项，也不能与会话复用一起用。

## 4. 验收与停用

在 Runs 中核对结论，回到仓库用 `git status --short` 确认没有改动。希望连续运行时才执行 `orca automations edit "$id" --enabled --json`。在桌面列表按 Host、状态、最近结果或 Agent 过滤。实验结束暂停任务。`remove` 会连历史一起删除。

::: warning DevOps 注意
提示词和预检都无法强制只读。给巡检任务独立的低权限账号。用真实定时触发验证预检分支，手动成功无法证明定时条件正确。
:::
