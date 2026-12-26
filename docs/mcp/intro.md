# MCP 入门

凌晨值班时，群里有人问：「checkout 的 5xx 告警还在吗？刚才的发布是不是原因？」模型能解释 HTTP 5xx，却不知道你的 AWS 账号里此刻发生了什么。本专题从这条消息开始，带你把**查询事实、解释证据、决定行动**分开。

[FastMCP 中文站](https://fastmcp.cn/getting-started/welcome) · [FastMCP 4.2.11 中文目录与 Python 示例](./fastmcp.md)

[阅读官方文档中文译本](./official.md) · [2026-07-28 协议规范](./official.md#spec) · [历史版本与草案](./official.md#archives)

需要把排障步骤交给智能体反复使用？参见[什么时候用 Skills，什么时候用 MCP](../skills/compare.md)。

## 一次调用中谁负责什么

MCP（Model Context Protocol，模型上下文协议）规定 AI 应用如何发现外部能力、取回上下文并调用工具。它用 JSON-RPC 2.0 表达请求、结果和错误。写一个符合约定的服务后，不同宿主就有机会复用它。

| 角色 | 在这个案例里的工作 |
|---|---|
| Host 宿主 | Orca 中使用的助手或其他 AI 应用。组织对话，控制哪些工具能交给模型，向用户请求批准 |
| Client 客户端 | 宿主里的协议组件。查服务能力和工具清单，构造请求，检查响应 |
| Server 服务端 | 本专题的 Python 程序。把允许的业务操作暴露为 MCP 能力，验证输入 |
| AWS 服务 | CloudWatch 根据执行身份的 IAM 权限返回告警数据 |

```text
值班人员 → 宿主内的助手 → MCP Client
                          │  tools/call
                          ▼
                     Python Server
                          │  boto3.describe_alarms
                          ▼
                       CloudWatch
```

模型可建议调用 `alarm_snapshot`。宿主检查授权后才由客户端发起请求。服务端将 `checkout` 映射为固定告警名。最终结果原路返回。**MCP 负责传递请求，AWS 身份与访问管理决定云端操作权限。** 本地实验用 Botocore 模拟最后一步，不需要模型、密钥或云账号。

## 三类服务能力怎么选

| 能力 | 常见调用 | 本专题示例 |
|---|---|---|
| Tools 工具 | `tools/list`、`tools/call` | 给出服务名，实时查询告警状态 |
| Resources 资源 | `resources/list`、`resources/read` | 用 `runbook://checkout/5xx` 读取排障手册 |
| Prompts 提示模板 | `prompts/list`、`prompts/get` | 用 `triage` 生成按证据分类的排障提问 |

工具通常由模型建议使用，资源通常由应用选择，提示模板通常由用户主动选取。这是常见的交互设计，三者都要经过访问控制。获取提示模板只会拿到消息内容，不会自动执行查询。

## 该怎样读一次告警

假设工具返回 `{"state":"ALARM","source":"stub"}`。你可以确认测试数据中的告警处于 ALARM。你还不知道线上是否故障、哪次发布导致了故障，也没有得到回滚授权。把这个判断写进值班记录，比一句「应该是发布引起的」更有用。

## 按你的起点选择路线

- **第一次接触协议**。先看 [五版差异](./versions.md)，再拆解 [2026-07-28 报文](./protocol.md)。
- **想先动手**。直接运行 [Python 离线实验](./python.md)，再用 [HTTP 实验](./http.md) 制造一个可以解释的 400。
- **准备接 AWS**。先用 [AWS Knowledge 查公开文档](./aws.md)，再核对 [真实凭据与 IAM](./iam.md)，最后练习 [CloudWatch 排障](./incident.md)。
- **已有旧服务**。从 [迁移与兼容](./migration.md) 开始。搭配 [Orca 的 MCP 设置](../orca/sessions.md#src-agents-mcp-servers) 使用。

本专题依据 [官方入门](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) 和 [协议规范](https://modelcontextprotocol.io/specification/2026-07-28) 编写。规范要求、SDK 实测与 LearnAgent 的运维建议分别标明。
