# 按症状排查

## 应用与工作区 {#src-troubleshooting}

<small>官方文档选译　·　[Troubleshooting & FAQ](https://orca.dev/docs/troubleshooting)</small>

先定位失败在哪一层。记录主机、Orca 与 CLI 版本、工作树路径和最小复现步骤。以下按操作顺序排查。

| 症状 | 先做什么 | 下一步 |
|---|---|---|
| 助手打不开 | 在同一主机普通终端运行 CLI | 外部也失败就检查安装与登录。仅 Orca 失败则检查 Agents 中的 PATH、Command，再点 Restart |
| `path must be shorter than SUN_LEN` | 确认是否为 Codex 0.157 或更新版本 | 更新 Orca 到 1.4.212 或更高，由应用调整受影响的账号目录 |
| 提示选择配置副本 | 比较 SQLite 与 JSON 最近保存时间 | 不确定就先 Quit 核对。选择后应用会重新启动 |
| 差异没有刷新 | 点击差异工具栏的刷新按钮 | 核对是否在外部执行过 rebase 或 reset |
| 创建工作树失败 | 在有 origin 的仓库执行 `git fetch origin` | 用 `git worktree list` 检查同一分支是否已检出，换新分支名 |
| 找不到 CLI | General → Orca CLI 注册 | macOS 检查 `~/.local/bin`，Linux 外部终端检查 `orca-ide` |
| SSH 连通却没有终端 | 看 SSH Hosts 下托管服务安装状态 | 核对 Node.js 下载镜像。没有匹配的 node-pty 预编译包时，远端可能需要 make、C++ 工具链和 python3 |
| SSH 能取文件却不能下载目录 | 检查递归 SFTP 支持 | 可改用终端 tar 与 scp |

## GitHub 的 PR、检查或工单不刷新 {#github}

<small>官方文档选译　·　[Troubleshooting GitHub errors](https://orca.dev/docs/github-errors)</small>

Orca 通过实际执行主机上的 GitHub CLI 获取信息。先在对应主机、对应仓库里执行以下只读检查，不要把令牌或完整私有日志发到公共工单。

```bash
gh --version
gh auth status
gh repo view --json nameWithOwner
gh api rate_limit --jq '.resources | {core, graphql, search}'
```

1. 找不到 gh 时先安装 GitHub CLI。登录过期时用 `gh auth login` 重新登录。还要检查环境变量是否覆盖了预期账号。
2. 登录成功但仓库不可见时，核对 owner、名称、私有仓库授权与组织单点登录。404 也可能是权限不足。
3. REST core、GraphQL 和搜索使用不同额度。设置页正常时，PR 面板依赖的额度仍可能用尽。查看 **Settings → Git → GitHub API Budget**，暂停高频轮询，等对应额度重置后复测。
4. 身份和额度都正常时，检查代理、网络以及 [GitHub 服务状态](https://www.githubstatus.com/)。

## 收集日志

| 系统 | 用户数据下的日志目录 |
|---|---|
| macOS | `~/Library/Application Support/Orca/logs` |
| Windows | `%APPDATA%\Orca\logs` |
| Linux | `~/.config/Orca/logs` |

只截取故障发生时间附近的必要内容。提交问题前去掉令牌、会话内容、私有地址和用户信息。

## LearnAgent 自检

- **脚本说 unhealthy 而 CI 仍然通过**。回到 [实验一](./lab.md)，检查实际退出码和 Shell 是否吞掉失败。
- **定时跳过而手动成功**。在 [实验二](./automation.md) 对照预检执行条件和当前目录。
- **本地有密钥，远端没有**。到 [密钥设置](./secrets.md) 切换主机做 Check，重新打开终端。
- **两个助手看到相同页面**。对照开发服务的监听端口与 [转发目标](./remote.md#ssh)，再核对浏览器配置文件。
