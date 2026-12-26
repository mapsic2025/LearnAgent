# 通知与移动端

## 活动列表 {#src-activity}

<small>官方文档选译　·　[Agents feed](https://orca.dev/docs/activity)</small>

侧栏 **Agents** 按会话组织各工作树的完成事件、待回应问题、未读状态与工作树创建记录。焦点在列表时用 Cmd/Ctrl+F 过滤，焦点在内嵌终端时快捷键由终端处理。

开启 **Settings → Experimental → Activity Center** 后，Activity 收件箱按新到旧展示已结束的轮次、等你回应的请求以及需要处理的 Bot 项目。普通 Bot 回复仍应进入原聊天查看。

## 为什么有时没有声音 {#src-notifications}

<small>官方文档选译　·　[Notifications & Inbox](https://orca.dev/docs/notifications)</small>

终端 Agent 从执行转为空闲时可触发系统通知、声音和卡片提示。结构化 Chat 成功结束一轮时只标记标签与工作区未读，失败或取消不会新增该标记。顶部铃铛汇总各树通知，点击跳转到对应窗格，右键可重新标为未读。在 **Settings → Notifications** 分别调整类别。

## 配对手机 {#src-mobile}

<small>官方文档选译　·　[Mobile companion](https://orca.dev/docs/mobile)</small>

iOS 或 Android 客户端可查看状态、聊天记录、近期终端输出，也能输入终端命令并访问文件与源码管理。在桌面账号或状态菜单打开配对流程，手机端选 **Pair**，粘贴配对码或使用深层链接。

可用时优先 Orca Relay，需要登录。局域网配对需要选择地址。配对码是敏感凭据，只交给计划授权的设备，不要贴到工单或本知识库。

## Android 安装 {#src-android-apk}

<small>官方文档选译　·　[Install Orca Mobile on Android](https://orca.dev/docs/android-apk)</small>

优先使用 [Google Play](https://play.google.com/store/apps/details?id=dev.orca.app)。无法使用时，在完整浏览器打开 [官方 APK 下载页](https://orca.dev/download/android)，在 Downloads 里点 `app-release.apk`。若系统提示，仅临时允许对应浏览器或文件管理器安装未知应用，完成后关闭该权限。内嵌浏览器下载失败时，改用完整浏览器。
