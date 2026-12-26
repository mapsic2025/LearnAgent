# 历史、用量与工具接入

## 检索旧任务 {#src-agents-session-history}

<small>官方文档选译　·　[Agent session history](https://orca.dev/docs/agents/session-history)</small>

侧栏的 **Agent Session History** 读取支持的 CLI 留在磁盘上的会话记录。搜索历史，选中目标后点击 **Resume**，由工具执行恢复。先确认主机与目标工作树，尤其在多个项目有同名分支时。

## 后台休眠 {#src-agents-hibernation}

<small>官方文档选译　·　[Agent hibernation](https://orca.dev/docs/agents/hibernation)</small>

大量工作树中的空闲伪终端会长期占用内存。休眠默认关闭，可在 **Settings → Experimental** 开启。后台助手完成任务且一段时间无人操作时，Orca 可终止相应终端，回到标签时恢复同一会话。恢复会话与重新运行失败的构建是两件事。

## 用量与重置时间 {#src-agents-usage-tracking}

<small>官方文档选译　·　[Usage & rate-limit tracking](https://orca.dev/docs/agents/usage-tracking)</small>

状态栏可显示支持服务的速率上限、额度和重置时间。很多提供方通过已有登录联网查询，也有工具直接读取本机会话日志。**Settings → Stats & Usage** 可打开部分 API 登录的当日估算。价格未知时可能只显示 Token 数。最终计费应查提供方账单。

## 钩子和项目记忆 {#src-agents-hooks-memory}

<small>官方文档选译　·　[Agent hooks & memory](https://orca.dev/docs/agents/hooks-memory)</small>

Orca 保留 Claude Code 与 Codex 的配置约定，沿用 `.claude/` 和 `.codex/`，保留 `CLAUDE.md` 与 `AGENTS.md`，并接入可跨重启工作的状态钩子。仓库 setup 是工作区初始化动作，助手自身钩子则与会话事件相关。

**DevOps 写法**：把「用什么命令跑测试、哪些文件禁止手改、交付需附哪些证据」放进项目说明。访问控制由操作系统、令牌权限和 CI 策略执行。

## MCP 服务 {#src-agents-mcp-servers}

<small>官方文档选译　·　[MCP servers](https://orca.dev/docs/agents/mcp-servers)</small>

MCP（模型上下文协议）允许助手使用额外工具，例如工单系统、数据库或文档查询。在 **Settings → MCP servers** 给目标主机添加并登录服务，随后在该主机新开的助手会话中使用。接入前先看哪些会话可以获得工具，先用只读的测试项目验证。

从零接入可参考 [MCP 专题](../mcp/intro.md) 和 [Python 告警服务](../mcp/python.md)。
