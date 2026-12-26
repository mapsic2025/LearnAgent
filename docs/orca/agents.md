# 选择助手与交互方式

## 内置列表与自定义 CLI {#src-agents-supported}

<small>官方文档选译　·　[Supported agents](https://orca.dev/docs/agents/supported)</small>

Agent 选择器本质上可以在终端启动进程。预配置项提供一键启动或设置，状态钩子、用量和对话界面的支持程度依提供方而异。未列出的 CLI 仍可以在普通终端手工运行。

::: warning DevOps 建议
首次使用先查看启动参数和允许的操作。选择需要逐次确认的权限模式，在练习仓库中验证文件写入范围。CLI 可执行不代表它有权限访问你的 GitHub 私有项目。
:::

## 结构化对话 Chat UI {#src-agents-native-chat}

<small>官方文档选译　·　[Chat UI (native chat)](https://orca.dev/docs/agents/native-chat)</small>

受支持的助手可选 Chat。它直接与助手通信，界面包含历史记录、输入区和助手控制项，可阅读工具调用、内联内容与子任务。还能在当前回复进行中排入后续指令。需要完整终端交互时再选择 CLI。计划模式和可用选项随助手而变。

## OpenAI Codex {#src-agents-codex}

<small>官方文档选译　·　[Codex in Orca](https://orca.dev/docs/agents/codex)</small>

按 [Codex CLI 安装说明](https://developers.openai.com/codex/cli/) 安装并先在终端登录。Orca 会读取 `~/.codex`。从下拉框选 Codex 后，`codex` 的工作目录就是当前工作树，认证使用选中的账号。首次可让它只报告当前分支与测试入口，再自行核对。

## Codex 账号切换 {#src-agents-codex-hot-swap}

<small>官方文档选译　·　[Hot-swap Codex accounts](https://orca.dev/docs/agents/codex-hot-swap)</small>

**Settings → AI Provider Accounts → Codex → Add Account** 会打开浏览器登录。不添加时用 **System default**。额外账号各有独立登录上下文，可以通过状态栏切换。

| 手动切换后 | 使用哪一个身份 |
|---|---|
| 新开会话 | 新选中的账号 |
| 已打开的 Chat | 当前回复完成后，下一条消息使用新账号 |
| 运行中的终端会话 | 重启前仍使用原账号 |

账号各自计费。进行公司与个人任务切换时，特别注意已打开的 Chat。

## Claude Code {#src-agents-claude-code}

<small>官方文档选译　·　[Claude Code in Orca](https://orca.dev/docs/agents/claude-code)</small>

在终端运行 `claude` 登录。Orca 自动发现 `~/.claude`。若没有显示，刷新 **Settings → Agents**，必要时填入命令绝对路径。在工作树启动后，状态钩子驱动侧栏状态。设置中 Claude Code 一行的 Chat 或 CLI 控制新会话界面。

## Cursor CLI {#src-agents-cursor-cli}

<small>官方文档选译　·　[Cursor CLI in Orca](https://orca.dev/docs/agents/cursor-cli)</small>

按 [Cursor 指南](https://cursor.com/cli) 安装，运行 `cursor-agent login`。刷新助手列表，选择 Cursor。可切换 Chat/CLI，观察运行、等待和完成状态。退出后可从标签重启。

## Antigravity 与 agy {#src-agents-antigravity}

<small>官方文档选译　·　[Antigravity CLI setup](https://orca.dev/docs/agents/antigravity)</small>

Orca 启动的是 Google 的 `agy`。只安装 Antigravity 桌面应用不会提供这个命令，`gemini` 也属于另一个助手。在 WSL 或远端使用时，到真正运行助手的环境里检查 `agy`。

## Antigravity 登录范围 {#src-agents-antigravity-accounts}

<small>官方文档选译　·　[Antigravity accounts](https://orca.dev/docs/agents/antigravity-accounts)</small>

可保存多个账号，在设置里切换机器上的共享登录并查看各自用量。同一机器切换登录会影响共享这个身份的使用场景，不能套用 Codex 独立账号目录的规则。

## 使用 GLM {#src-agents-glm-agent}

<small>官方文档选译　·　[How to use GLM-5.2 in Orca](https://orca.dev/docs/agents/glm-agent)</small>

GLM-5.2 通过现有 Agent 工具接入。先在 Claude Code、OpenCode、Cline 等兼容工具中配置模型，再从 Orca 选择对应工具。排查时先在外部 CLI 确认实际模型和服务端点。

## Hermes Agent {#src-agents-hermes}

<small>官方文档选译　·　[Hermes Agent setup](https://orca.dev/docs/agents/hermes)</small>

Hermes 可在终端或 Chat 中运行。Chat 通过 `hermes acp` 和它的 Agent Client Protocol 服务通信。终端可用而 Chat 失败时，单独核对 Hermes 版本、登录与 ACP 支持。
