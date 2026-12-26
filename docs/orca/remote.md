# 本机、SSH、WSL 与服务器

## 选择运行位置 {#src-ways-to-run}

<small>官方文档选译　·　[Ways to run Orca](https://orca.dev/docs/ways-to-run)</small>

先回答「文件、Git、模型账号和计算资源应该放在哪里」。

| 模式 | 适合的任务 | 先确认 |
|---|---|---|
| 本地桌面 | 学习、单机脚本、小型项目 | 本机 CLI、依赖和磁盘 |
| SSH | 已有开发机、GPU 或长构建 | 主机身份、远端工具链 |
| Remote Orca Server | 从不同客户端接入同一常驻环境 | 私网、配对权限和服务可用性 |
| 每工作区云 VM | 希望任务有独立临时环境 | 云账号、环境配方、费用和回收 |

## SSH 工作树 {#ssh}

<small>官方文档选译　·　[SSH worktrees](https://orca.dev/docs/ssh)</small>

1. 打开 **Settings → SSH → Add Target**。输入主机、用户、端口与可选身份文件。也可以通过 **OpenSSH config** 从 `~/.ssh/config` 及 Include 文件选择主机。
2. 首次使用加密私钥时按提示解锁。点 **Test** 检查连接，再 **Save**。
3. 创建项目或工作树时确认运行目标，选择远端路径。从工作树终端执行 `hostname`、`pwd`、`git status --short`，核对执行位置。
4. 打开右侧 **Ports → Detected** 查看工作区所在主机的监听端口。选择 **Forward**，按显示的本地端口访问。远端 80 可能映射到本地 10080。用完停止转发。

内置 SSH 会检查实际生效的 known_hosts 和已保存的密钥。默认首次连接接受并记住主机，严格策略会拒绝未知主机。用管理员提供的可信指纹比对。密钥变更时先确认是否重建了服务器。

配置导入识别具体 Host 别名，忽略通配模式。可用 `ssh -G` 时，按解析后的主机、端口、用户与跳板或代理去重。已删除的导入主机可在 **Restore removed hosts…** 找回。托管主机可在重连后恢复已保存的转发。

## 远程 Orca 服务器 {#src-remote-servers}

<small>官方文档选译　·　[Remote Orca Servers](https://orca.dev/docs/remote-servers)</small>

服务器保存仓库、工作树、终端、标签、提供方账号与会话。客户端显示界面并传递输入。本机登录不会自动迁到远端。该功能在本文对应版本中处于 Beta，使用受控私网，例如同一 Tailscale 网络或局域网。

- 两端都安装桌面版时，服务器打开 **Settings → Remote Orca Servers → This computer → Share**，选择 **Another device** 和私网地址，创建访问链接。
- 客户端进入同一设置页，选择 **Add server**，粘贴访问链接、命名并添加。此路径无需另开 `orca serve`。
- 无桌面环境可按官方服务指南启动 `orca serve`。Linux 首次使用 `orca-ide serve`。先核对监听地址、防火墙和配对范围，勿向公网直接开放控制端口。

## Windows 使用 WSL 2 {#src-wsl-hosts}

<small>官方文档选译　·　[WSL Hosts](https://orca.dev/docs/wsl-hosts)</small>

Orca 可在 WSL 2 发行版内运行小型服务器，让 Git、文件操作和终端在 Linux 原生环境执行。进入 **Settings → Remote Orca servers → WSL hosts → Add WSL distro**，选择标有 Running 或 Stopped 的发行版，点击 **Add host**。在发行版内检查工具和登录。

::: tip DevOps 验收
可在远端新建一个只含测试文本的空目录，在其中运行 `python3 -m http.server 8080 --bind 127.0.0.1`。转发后访问界面显示的本地地址。结束时按 Ctrl+C 并关闭转发。不要用包含配置和密钥的项目根目录做文件服务。
:::
