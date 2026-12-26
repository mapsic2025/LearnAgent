# 官方资料与实验代码

本专题是面向 Python 和 AWS 用户的中文讲解，结合规范选读、SDK 实测与 LearnAgent 自编演练。版本基线为 **2026-07-28**。官网 Draft 的变动不自动计入本专题。

[打开官方文档中文译本](./official.md) · [2026-07-28 使用指南](./official.md#guides) · [协议规范](./official.md#spec) · [翻译与许可说明](./official.md#license)

## 按问题查规范

| 需要确认 | 一手资料 |
|---|---|
| 哪些属于宿主、客户端和服务端 | [官方入门](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) · [架构](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture) |
| 历史版本变化 | [2024-11-05 规范](https://modelcontextprotocol.io/specification/2024-11-05) · [2025-03-26](https://modelcontextprotocol.io/specification/2025-03-26/changelog) · [2025-06-18](https://modelcontextprotocol.io/specification/2025-06-18/changelog) · [2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/changelog) |
| 新版迁移 | [2026-07-28 变更](https://modelcontextprotocol.io/specification/2026-07-28/changelog) · [弃用列表](https://modelcontextprotocol.io/specification/2026-07-28/deprecated) · [生命周期](https://modelcontextprotocol.io/specification/2026-07-28/basic/lifecycle) |
| 消息字段 | [Schema](https://modelcontextprotocol.io/specification/2026-07-28/schema) · [工具](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) · [服务发现](https://modelcontextprotocol.io/specification/2026-07-28/server/discover) |
| 运行机制 | [HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) · [MRTR](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr) · [订阅](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/subscriptions) · [Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) |

## 从文档进入代码

- [官方 Python SDK](https://github.com/modelcontextprotocol/python-sdk) 与 [PyPI 固定版本](https://pypi.org/project/mcp/2.4.1/)。阅读时核对包版本，主分支可能已经演进。
- [AWS Labs MCP](https://github.com/awslabs/mcp)。查看各子目录 README，确认连接方式、调用范围和身份要求。
- [AWS Knowledge](https://github.com/awslabs/mcp/tree/main/src/aws-knowledge-mcp-server) · [CloudWatch MCP](https://github.com/awslabs/mcp/tree/main/src/cloudwatch-mcp-server) · [AWS API MCP](https://github.com/awslabs/mcp/tree/main/src/aws-api-mcp-server)。
- [LearnAgent 实验目录](https://github.com/mapsic2025/LearnAgent/tree/main/examples/mcp)。包含 server.py、client.py、五版探测、HTTP 请求与单元测试。

## 验证边界

本地测试覆盖模拟 boto3 响应、有效和无效工具参数、资源与模板读取、五个版本的 stdio 调用和新版 HTTP 头不匹配。真实账号权限、AWS Labs 端点、任务扩展和多副本部署需要在各自目标环境单独验证。站内的 5xx 演练使用虚构数据。
