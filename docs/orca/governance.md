# 设置、隐私与插件

## 查找设置 {#src-settings}

<small>官方文档选译　·　[Settings reference](https://orca.dev/docs/settings)</small>

设置按面板分组。macOS 用 Cmd+, 打开后输入关键词。助手命令与更新查 Agents，工作树初始化查 Repository，终端 Shell 查 Terminal。修改前先看影响范围是全局、项目还是某个执行主机。

## 团队托管 {#src-managed-configuration}

<small>官方文档选译　·　[Managed Configuration (MDM)](https://orca.dev/docs/managed-configuration)</small>

默认以本地运行优先，可选登录。管理员可以用 Jamf Pro、Kandji、Intune、Fleet、组策略或 Linux 的 /etc 等方式部署只读系统配置。例如统一关闭遥测或要求使用批准的身份登录。个人设置无法更改时先核对组织策略。

## 遥测与数据流 {#src-telemetry}

<small>官方文档选译　·　[Privacy & Telemetry](https://orca.dev/docs/telemetry)</small>

打包桌面版的产品用量遥测可在 **Settings → Privacy** 关闭，受支持的启动方式也可使用 `DO_NOT_TRACK=1` 或 `ORCA_TELEMETRY_DISABLED=1`。偏好变更限于允许的布尔或枚举项。账号、移动端连接、通知等在线功能另有数据流，关闭用量遥测仍需分别审查这些功能及模型提供方的数据处理。

## 启用插件 {#src-plugins-overview}

<small>官方文档选译　·　[Install and manage plugins](https://orca.dev/docs/plugins/overview)</small>

插件可提供主题、语法高亮、电子表格编辑器或任务面板。在 **Settings → Plugins** 浏览。若未启用，选择 **Turn on plugins**。团队推广前，在不含敏感数据的环境核对插件来源、版本与权限。

## 团队插件目录 {#src-plugins-catalogs}

<small>官方文档选译　·　[Add a custom catalog](https://orca.dev/docs/plugins/catalogs)</small>

目录是根部包含 `orca-catalog.json` 的 Git 仓库。在 **Settings → Plugins → Add plugin 旁的 ⋯ → Catalog sources…** 填写仓库 HTTPS 或 SSH 克隆地址和 Git 引用，通常为 main。不要粘贴 JSON 文件页面。通过 **Filter by catalog** 筛选。能看到列表却无法安装时，检查成员对目录和实际插件仓库是否都有读取权限。

## 创建主题并发布 {#src-plugins-publish}

<small>官方文档选译　·　[Build a plugin and catalog](https://orca.dev/docs/plugins/publish)</small>

上游以 Dusk 主题和 Acme Plugins 目录为例。准备一个你能推送的专用 Git 仓库，在根目录执行以下命令。

```bash
orca plugin create ./plugins/dusk --template theme --name "Dusk"
orca plugin validate ./plugins/dusk
orca plugin inspect ./plugins/dusk
```

在 `plugins/dusk/orca-plugin.json` 核对 ID、版本和最低 Orca 版本。修改 `themes/dark.json`，从插件设置的 **Development folders…** 添加插件目录，再到 Appearance 选择 Dusk。验证并提交后再生成发行版，因为发布命令从 HEAD 读取文件。后续固定发行版本、更新并校验目录的命令见本节原文。
