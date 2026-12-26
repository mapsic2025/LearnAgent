# 安装与升级

<small>官方文档选译　·　[Install](https://orca.dev/docs/install)</small>

从 [GitHub Releases 最新稳定版](https://github.com/stablyai/orca/releases/latest) 选择与系统、处理器匹配的文件。手机用户也需要先准备桌面环境。

## macOS

要求 macOS 13.4 或更高。Apple 芯片选 `orca-macos-arm64.dmg`，Intel 选 `orca-macos-x64.dmg`。应用已签名并通过公证，首次启动仍可能要求确认。旧系统的应用内更新停在最后一个兼容版本，13.0 至 13.3 用户应先升级系统。

也可用 Homebrew。必须保留完整名称，简写 `orca` 会装到 Plotly 的同名工具。该渠道只跟踪稳定版。

```bash
brew install --cask stablyai/orca/orca
# 日后升级
brew upgrade --cask stablyai/orca/orca
```

## Windows

x64 选 `orca-windows-setup.exe`，Arm 选 `orca-windows-setup-arm64.exe`，后者在更新时继续跟踪 ARM64。到 **Settings → Terminal** 选择 PowerShell 或 CMD。内置命令是原生程序，无需另装 Visual C++ Redistributable。

安装器允许选择目录。若目标已有文件，会放进其中的 Orca 子目录。更新保留位置，要搬迁请重新运行安装器。静默安装时 `/D=` 必须放在末尾，路径含空格也不加引号。

```powershell
.\orca-windows-setup.exe /S /D=D:\Apps\Orca
```

设置、更新下载和终端宿主的副本仍留在 Windows 用户配置目录。

## Linux

三种包都有 x64 和 arm64 版本，应用相同，更新方式不同。

| 格式 | 架构标记 | 升级方式 |
|---|---|---|
| AppImage | x64 用 `orca-linux.AppImage`，Arm 用 `orca-linux-arm64.AppImage` | 应用原地替换 |
| Debian / Ubuntu 的 .deb | amd64、arm64 | 通过 apt 或 dpkg 安装 |
| .rpm | x86_64、aarch64 | 通过 zypper、dnf、yum 或 rpm 安装 |

AppImage 下载后没有执行权限。在下载目录中执行以下命令，Arm 用户换成自己的文件名。

```bash
chmod +x orca-linux.AppImage
./orca-linux.AppImage
```

系统包文件名含版本号，需要到发布页查找。升级时应用下载包并提供 **Copy command**。命令使用绝对路径并为包路径加引号。检查命令后，**先退出 Orca**，再用包管理器执行，完成后重新打开。下载缓存遵循 `XDG_CACHE_HOME`，默认为 `~/.cache`。Orca 不自行提权。AUR、Nix 等重新打包版本只提示更新，由原渠道管理。

### Linux 上的命令名

外部 Shell 用 `orca-ide`，因为 `/usr/bin/orca` 可能是 GNOME 屏幕阅读器。系统包安装到 `/usr/bin/orca-ide`，AppImage 在 **Settings → General → Orca CLI** 注册到 `~/.local/bin/orca-ide`。Orca 自己的终端内可用 `orca`。无桌面主机第一次启动服务用 `orca-ide serve`，启动过程中才可能写入短命令。

## 首次启动与更新

首次打开会请求访问主目录，以便添加仓库。如存在 `~/.claude`、`~/.codex` 或 Ghostty 终端设置，可以选择导入，随后在空白页添加项目。

在 **Settings → General → Updates** 中选择检查策略。**Check** 只检查，**Install** 自动下载、安装并重启，**Off** 停止后台检查，通常仍允许手动检查。团队策略可限制或强制更新。若安装会终止进程内终端、WSL 正在迁移或窗口状态无法保存，Orca 会等待。Agent CLI 的更新开关单独位于 **Settings → Agents**。状态栏可查看需恢复的会话与待更新组件。

默认走稳定渠道。RC 是更早交付新功能的候选版。应用内没有长期订阅 RC 的选项。点击 **Check for Updates** 时按住 Shift 可包含 RC，按住 Cmd 或 Ctrl 可查 perf 预发布版，macOS 的 Option 可选通过兼容检查的本机构建。历史版本见 [发布记录](https://github.com/stablyai/orca/releases)，回退程序不会强制降级工作树数据。

::: tip DevOps 验收
保持应用运行，注册 CLI 后在外部终端执行 `orca status --json`，Linux 用 `orca-ide status --json`。能获取运行状态后，再按 [首次会话](./first.md) 验证助手登录。两项检查分别验证不同的连接。
:::
