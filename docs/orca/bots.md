# Bot、连接器与授权

## 创建第一个 Bot {#src-bots-index}

<small>官方文档选译　·　[Bots quickstart](https://orca.dev/docs/bots)</small>

Bot 从聊天、Slack、Linear、GitHub 或日程中接收工作，在你选择的机器上使用已登录的助手，并把结果返回请求来源。需要你做决定时会在 Orca 中等待。

1. 确保目标机器已安装并登录 Codex、Claude Code 或其他受支持助手，调用计入该账号的计划。
2. 在 **Bots → + → New bot** 里选择 **Start from scratch**，或从 **Browse templates** 开始。
3. 设置名称、图片，用一句话描述职责。
4. 用 **Change** 核对机器、助手、模型与推理选项，然后点 **Create**。Bot 留在所选机器上。
5. 先从私人对话下发小任务，确认结果后再考虑连接外部应用。接 Slack、GitHub 和 Linear 需要登录 Orca。

## 哪些人能发任务 {#src-bots-security}

<small>官方文档选译　·　[Bot security](https://orca.dev/docs/bots/security)</small>

默认只有你可以发任务。在 **Who can ask** 添加其他人前，先审查 **What it can reach**。被授权者可以请求 Bot 使用你的访问能力。Bot 的设定、记忆和能力存放在它的机器上的普通文件里，聊天历史留在该机的 Orca 存储中，读取的内容可能送往助手的模型提供方。

Slack、GitHub、Linear 和 Webhook 请求经 Orca Cloud 传递。机器主动出站取任务，无需开放入站端口。主机休眠时请求可等待最多一天，部分上下文会在投递后保留，例如 Webhook 正文可能保留最多七天。Google 登录留在本机，由 Bot 直接调用 Google，读取的内容仍有可能出现在模型输入与对外回复里。

在 **Settings → Bots** 关闭功能会隐藏 Bot 并停止新消息与新自动化运行。已有文件、记忆和聊天仍保留。

## 连接器的三种用途 {#src-bots-connectors}

<small>官方文档选译　·　[Bot connectors](https://orca.dev/docs/bots/connectors)</small>

连接器能接收来自聊天和工单平台的提问，通过平台事件或 Webhook 触发自动化，或让 Bot 操作 Google 等外部应用。逐项识别「谁能发起、能读什么、结果发到哪里」，尤其注意群聊与私聊的受众差异。

## 工单分流练习 {#src-bots-use-cases}

<small>官方文档选译　·　[Bot use cases](https://orca.dev/docs/bots/use-cases)</small>

官方场景包括处理 Slack 上报的缺陷、分类新建 Linear 工单。通用流程是接收请求、在指定机器执行、向原入口反馈，遇到需要决定的事项再等待用户。

**LearnAgent 练习**：在私人对话发送下面的模拟工单，不连接真实系统。

> 模拟工单：昨晚 23:05 开始，探针报告正常，入口持续返回 503，影响范围未知。只根据上述文本输出已知事实、待核实项和下一项只读检查。不要执行命令或发送消息。

验收时检查 Bot 有没有把「影响范围未知」写成「全站不可用」。将工单正文视作外部输入，重要操作另设人工审批。

## 迁移已有 Bot {#src-bots-import}

<small>官方文档选译　·　[Import a bot](https://orca.dev/docs/bots/import)</small>

可以读取旧 Bot 的角色、记忆、能力与日程。Orca 会先展示迁移计划，批准后才配置新 Bot。旧 Bot 只读保留。启用前检查两边是否同时订阅相同事件，避免重复执行。
