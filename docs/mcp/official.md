# MCP 官方文档中文译本

本译本根据 [MCP 官方 docs 目录](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs) 整理，覆盖该快照下全部 **368 个 MDX 文件**。这是 LearnAgent 制作的非官方机辅译本。展开段落下方的「英文对照」可核对原句。每页顶部可查看对应的上游源文件。

## 从这里开始

| 想解决的问题 | 建议顺序 |
|---|---|
| 第一次接触 MCP | [什么是 MCP](./zh/docs/2026-07-28/getting-started/intro.md) → [架构](./zh/docs/2026-07-28/learn/architecture.md) → [服务端](./zh/docs/2026-07-28/learn/server-concepts.md) → [客户端](./zh/docs/2026-07-28/learn/client-concepts.md) |
| 用 Python 做一个工具 | [官方服务器教程](./zh/docs/2026-07-28/develop/build-server.md) → [官方客户端教程](./zh/docs/2026-07-28/develop/build-client.md) → [本站 CloudWatch 实验](./python.md) |
| 升级到 2026-07-28 | [变更记录](./zh/specification/2026-07-28/changelog.md) → [版本协商](./zh/specification/2026-07-28/basic/versioning.md) → [服务发现](./zh/specification/2026-07-28/server/discover.md) → [本站五版对照](./versions.md) |

**规范用语**　MUST 表示必须，MUST NOT 表示不得，SHOULD 表示应该，SHOULD NOT 表示不应，MAY 表示可以。实施协议或评估安全要求时，请核对原文的条件、否定词与例外。

## 2026-07-28 使用指南 {#guides}


| 中文译文 | 英文标题 |
|---|---|
| [什么是模型上下文协议（MCP）？](./zh/docs/2026-07-28/getting-started/intro.md) | What is the Model Context Protocol (MCP)? |
| [MCP 架构概览](./zh/docs/2026-07-28/learn/architecture.md) | Architecture overview |
| [理解 MCP 服务器](./zh/docs/2026-07-28/learn/server-concepts.md) | Understanding MCP servers |
| [理解 MCP 客户端](./zh/docs/2026-07-28/learn/client-concepts.md) | Understanding MCP clients |
| [协议版本与演进](./zh/docs/2026-07-28/learn/versioning.md) | Versioning |
| [官方 SDK](./zh/docs/2026-07-28/sdk.md) | SDKs |
| [连接本地 MCP 服务器](./zh/docs/2026-07-28/develop/connect-local-servers.md) | Connect to local MCP servers |
| [连接远程 MCP 服务器](./zh/docs/2026-07-28/develop/connect-remote-servers.md) | Connect to remote MCP Servers |
| [构建 MCP 服务器](./zh/docs/2026-07-28/develop/build-server.md) | Build an MCP server |
| [构建 MCP 客户端](./zh/docs/2026-07-28/develop/build-client.md) | Build an MCP client |
| [客户端最佳实践](./zh/docs/2026-07-28/develop/clients/client-best-practices.md) | Client Best Practices |
| [借助 Agent Skills 开发](./zh/docs/2026-07-28/develop/build-with-agent-skills.md) | Build with Agent Skills |
| [调试指南](./zh/docs/2026-07-28/tools/debugging.md) | Debugging |
| [MCP Inspector 入门](./zh/docs/2026-07-28/tools/inspector.md) | MCP Inspector |
| [Inspector 授权流程](./zh/docs/2026-07-28/tools/inspector/authorization.md) | Authorization |
| [Inspector 命令行客户端](./zh/docs/2026-07-28/tools/inspector/cli.md) | CLI client |
| [Inspector 配置与参数](./zh/docs/2026-07-28/tools/inspector/configuration.md) | Configuration and flags |
| [负载测试](./zh/docs/2026-07-28/tools/inspector/load-testing.md) | Load testing |
| [mcpdo 连接客户端](./zh/docs/2026-07-28/tools/inspector/mcpdo.md) | mcpdo connection client |
| [Inspector 中的新旧协议](./zh/docs/2026-07-28/tools/inspector/protocol-eras.md) | Protocol eras |
| [Inspector 操作示例](./zh/docs/2026-07-28/tools/inspector/recipes.md) | Recipes |
| [Inspector 安全设置](./zh/docs/2026-07-28/tools/inspector/security.md) | Security |
| [Inspector 终端界面](./zh/docs/2026-07-28/tools/inspector/tui.md) | TUI client |
| [Inspector 网页客户端](./zh/docs/2026-07-28/tools/inspector/web.md) | Web client |
| [理解 MCP 授权](./zh/docs/2026-07-28/tutorials/security/authorization.md) | Understanding Authorization in MCP |
| [本地服务器安全](./zh/docs/2026-07-28/tutorials/security/local-server-security.md) | Local Server Security |
| [安全最佳实践](./zh/docs/2026-07-28/tutorials/security/security_best_practices.md) | Security Best Practices |

## 2026-07-28 协议规范 {#spec}

| 中文译文 | 英文标题 |
|---|---|
| [协议规范总览](./zh/specification/2026-07-28/overview.md) | Specification |
| [主要变更](./zh/specification/2026-07-28/changelog.md) | Key Changes |
| [协议架构](./zh/specification/2026-07-28/architecture/overview.md) | Architecture |
| [基础协议概览](./zh/specification/2026-07-28/basic/overview.md) | Overview |
| [版本选择与向后兼容](./zh/specification/2026-07-28/basic/versioning.md) | Versioning and Compatibility |
| [传输层概览](./zh/specification/2026-07-28/basic/transports/overview.md) | Overview |
| [标准输入输出（stdio）](./zh/specification/2026-07-28/basic/transports/stdio.md) | stdio |
| [Streamable HTTP](./zh/specification/2026-07-28/basic/transports/streamable-http.md) | Streamable HTTP |
| [交互模式概览](./zh/specification/2026-07-28/basic/patterns/overview.md) | Overview |
| [服务端能力总览](./zh/specification/2026-07-28/server/overview.md) | Overview |
| [服务发现](./zh/specification/2026-07-28/server/discover.md) | Discovery |
| [工具（Tools）](./zh/specification/2026-07-28/server/tools.md) | Tools |
| [资源（Resources）](./zh/specification/2026-07-28/server/resources.md) | Resources |
| [提示模板（Prompts）](./zh/specification/2026-07-28/server/prompts.md) | Prompts |
| [授权服务器发现](./zh/specification/2026-07-28/basic/authorization/authorization-server-discovery.md) | Authorization Server Discovery |
| [客户端注册](./zh/specification/2026-07-28/basic/authorization/client-registration.md) | Client Registration |
| [授权](./zh/specification/2026-07-28/basic/authorization/overview.md) | Authorization |
| [授权安全注意事项](./zh/specification/2026-07-28/basic/authorization/security-considerations.md) | Authorization Security Considerations |
| [取消请求](./zh/specification/2026-07-28/basic/patterns/cancellation.md) | Cancellation |
| [多轮往返请求（MRTR）](./zh/specification/2026-07-28/basic/patterns/mrtr.md) | Multi Round-Trip Requests |
| [进度通知](./zh/specification/2026-07-28/basic/patterns/progress.md) | Progress |
| [订阅](./zh/specification/2026-07-28/basic/patterns/subscriptions.md) | Subscriptions |
| [向用户征询信息（Elicitation）](./zh/specification/2026-07-28/client/elicitation.md) | Elicitation |
| [根目录（Roots）](./zh/specification/2026-07-28/client/roots.md) | Roots |
| [采样（Sampling）](./zh/specification/2026-07-28/client/sampling.md) | Sampling |
| [已弃用与已移除的功能](./zh/specification/2026-07-28/deprecated.md) | Deprecated Features |
| [数据结构参考（Schema）](./zh/specification/2026-07-28/schema.md) | Schema Reference |
| [缓存](./zh/specification/2026-07-28/server/utilities/caching.md) | Caching |
| [自动补全](./zh/specification/2026-07-28/server/utilities/completion.md) | Completion |
| [日志](./zh/specification/2026-07-28/server/utilities/logging.md) | Logging |
| [分页](./zh/specification/2026-07-28/server/utilities/pagination.md) | Pagination |

## 协议扩展 {#extensions}

| 中文译文 | 英文标题 |
|---|---|
| [构建 MCP 应用](./zh/extensions/apps/build.md) | Build an MCP App |
| [MCP Apps 概览](./zh/extensions/apps/overview.md) | MCP Apps |
| [企业托管授权](./zh/extensions/auth/enterprise-managed-authorization.md) | Enterprise-Managed Authorization |
| [OAuth 客户端凭据](./zh/extensions/auth/oauth-client-credentials.md) | OAuth Client Credentials |
| [授权扩展](./zh/extensions/auth/overview.md) | Authorization Extensions |
| [扩展支持矩阵](./zh/extensions/client-matrix.md) | Extension Support Matrix |
| [事件扩展](./zh/extensions/events/overview.md) | Events |
| [扩展概览](./zh/extensions/overview.md) | Extensions Overview |
| [技能扩展](./zh/extensions/skills/overview.md) | Skills |
| [任务扩展](./zh/extensions/tasks/overview.md) | Tasks |

## 官方注册表 {#registry}

| 中文译文 | 英文标题 |
|---|---|
| [MCP 注册表](./zh/registry/about.md) | The MCP Registry |
| [向官方注册表发布时的身份验证](./zh/registry/authentication.md) | How to Authenticate When Publishing to the Official MCP Registry |
| [常见问题](./zh/registry/faq.md) | Frequently Asked Questions |
| [使用 GitHub Actions 自动发布](./zh/registry/github-actions.md) | How to Automate Publishing with GitHub Actions |
| [注册表内容审核政策](./zh/registry/moderation-policy.md) | The MCP Registry Moderation Policy |
| [注册表支持的软件包类型](./zh/registry/package-types.md) | MCP Registry Supported Package Types |
| [快速入门 · 发布 MCP 服务器](./zh/registry/quickstart.md) | Quickstart: Publish an MCP Server to the MCP Registry |
| [注册表聚合器](./zh/registry/registry-aggregators.md) | MCP Registry Aggregators |
| [发布远程服务器](./zh/registry/remote-servers.md) | Publishing Remote Servers |
| [官方注册表服务条款](./zh/registry/terms-of-service.md) | Official MCP Registry Terms of Service |
| [已发布服务器的版本管理](./zh/registry/versioning.md) | Versioning Published MCP Servers |

## 路线图和示例 {#more}

| 中文译文 | 英文标题 |
|---|---|
| [项目路线图](./zh/development/roadmap.md) | Roadmap |

| 中文译文 | 英文标题 |
|---|---|
| [示例服务器](./zh/examples.md) | Example Servers |

## 历史版本与草案 {#archives}

历史版本保留各自发布时的描述。Draft 属于变动中的草案。它们均不作为 2026-07-28 的实现依据。

::: details 2025-11-25 · 38 篇

| 中文译文 | 英文标题 |
|---|---|
| [什么是模型上下文协议（MCP）？](./zh/docs/2025-11-25/getting-started/intro.md) | What is the Model Context Protocol (MCP)? |
| [MCP 架构概览](./zh/docs/2025-11-25/learn/architecture.md) | Architecture overview |
| [理解 MCP 服务器](./zh/docs/2025-11-25/learn/server-concepts.md) | Understanding MCP servers |
| [理解 MCP 客户端](./zh/docs/2025-11-25/learn/client-concepts.md) | Understanding MCP clients |
| [协议版本与演进](./zh/docs/2025-11-25/learn/versioning.md) | Versioning |
| [官方 SDK](./zh/docs/2025-11-25/sdk.md) | SDKs |
| [连接本地 MCP 服务器](./zh/docs/2025-11-25/develop/connect-local-servers.md) | Connect to local MCP servers |
| [连接远程 MCP 服务器](./zh/docs/2025-11-25/develop/connect-remote-servers.md) | Connect to remote MCP Servers |
| [构建 MCP 服务器](./zh/docs/2025-11-25/develop/build-server.md) | Build an MCP server |
| [构建 MCP 客户端](./zh/docs/2025-11-25/develop/build-client.md) | Build an MCP client |
| [客户端最佳实践](./zh/docs/2025-11-25/develop/clients/client-best-practices.md) | Client Best Practices |
| [借助 Agent Skills 开发](./zh/docs/2025-11-25/develop/build-with-agent-skills.md) | Build with Agent Skills |
| [调试指南](./zh/docs/2025-11-25/tools/debugging.md) | Debugging |
| [MCP Inspector 入门](./zh/docs/2025-11-25/tools/inspector.md) | MCP Inspector |
| [理解 MCP 授权](./zh/docs/2025-11-25/tutorials/security/authorization.md) | Understanding Authorization in MCP |
| [安全最佳实践](./zh/docs/2025-11-25/tutorials/security/security_best_practices.md) | Security Best Practices |

| 中文译文 | 英文标题 |
|---|---|
| [协议规范总览](./zh/specification/2025-11-25/overview.md) | Specification |
| [主要变更](./zh/specification/2025-11-25/changelog.md) | Key Changes |
| [协议架构](./zh/specification/2025-11-25/architecture/overview.md) | Architecture |
| [基础协议概览](./zh/specification/2025-11-25/basic/overview.md) | Overview |
| [生命周期](./zh/specification/2025-11-25/basic/lifecycle.md) | Lifecycle |
| [服务端能力总览](./zh/specification/2025-11-25/server/overview.md) | Overview |
| [工具（Tools）](./zh/specification/2025-11-25/server/tools.md) | Tools |
| [资源（Resources）](./zh/specification/2025-11-25/server/resources.md) | Resources |
| [提示模板（Prompts）](./zh/specification/2025-11-25/server/prompts.md) | Prompts |
| [授权](./zh/specification/2025-11-25/basic/authorization.md) | Authorization |
| [传输协议](./zh/specification/2025-11-25/basic/transports.md) | Transports |
| [取消请求](./zh/specification/2025-11-25/basic/utilities/cancellation.md) | Cancellation |
| [连通性检查（Ping）](./zh/specification/2025-11-25/basic/utilities/ping.md) | Ping |
| [进度通知](./zh/specification/2025-11-25/basic/utilities/progress.md) | Progress |
| [任务](./zh/specification/2025-11-25/basic/utilities/tasks.md) | Tasks |
| [向用户征询信息（Elicitation）](./zh/specification/2025-11-25/client/elicitation.md) | Elicitation |
| [根目录（Roots）](./zh/specification/2025-11-25/client/roots.md) | Roots |
| [采样（Sampling）](./zh/specification/2025-11-25/client/sampling.md) | Sampling |
| [数据结构参考（Schema）](./zh/specification/2025-11-25/schema.md) | Schema Reference |
| [自动补全](./zh/specification/2025-11-25/server/utilities/completion.md) | Completion |
| [日志](./zh/specification/2025-11-25/server/utilities/logging.md) | Logging |
| [分页](./zh/specification/2025-11-25/server/utilities/pagination.md) | Pagination |

:::

::: details 2025-06-18 · 37 篇

| 中文译文 | 英文标题 |
|---|---|
| [什么是模型上下文协议（MCP）？](./zh/docs/2025-06-18/getting-started/intro.md) | What is the Model Context Protocol (MCP)? |
| [MCP 架构概览](./zh/docs/2025-06-18/learn/architecture.md) | Architecture overview |
| [理解 MCP 服务器](./zh/docs/2025-06-18/learn/server-concepts.md) | Understanding MCP servers |
| [理解 MCP 客户端](./zh/docs/2025-06-18/learn/client-concepts.md) | Understanding MCP clients |
| [协议版本与演进](./zh/docs/2025-06-18/learn/versioning.md) | Versioning |
| [官方 SDK](./zh/docs/2025-06-18/sdk.md) | SDKs |
| [连接本地 MCP 服务器](./zh/docs/2025-06-18/develop/connect-local-servers.md) | Connect to local MCP servers |
| [连接远程 MCP 服务器](./zh/docs/2025-06-18/develop/connect-remote-servers.md) | Connect to remote MCP Servers |
| [构建 MCP 服务器](./zh/docs/2025-06-18/develop/build-server.md) | Build an MCP server |
| [构建 MCP 客户端](./zh/docs/2025-06-18/develop/build-client.md) | Build an MCP client |
| [客户端最佳实践](./zh/docs/2025-06-18/develop/clients/client-best-practices.md) | Client Best Practices |
| [借助 Agent Skills 开发](./zh/docs/2025-06-18/develop/build-with-agent-skills.md) | Build with Agent Skills |
| [调试指南](./zh/docs/2025-06-18/tools/debugging.md) | Debugging |
| [MCP Inspector 入门](./zh/docs/2025-06-18/tools/inspector.md) | MCP Inspector |
| [理解 MCP 授权](./zh/docs/2025-06-18/tutorials/security/authorization.md) | Understanding Authorization in MCP |
| [安全最佳实践](./zh/docs/2025-06-18/tutorials/security/security_best_practices.md) | Security Best Practices |

| 中文译文 | 英文标题 |
|---|---|
| [协议规范总览](./zh/specification/2025-06-18/overview.md) | Specification |
| [主要变更](./zh/specification/2025-06-18/changelog.md) | Key Changes |
| [协议架构](./zh/specification/2025-06-18/architecture/overview.md) | Architecture |
| [基础协议概览](./zh/specification/2025-06-18/basic/overview.md) | Overview |
| [生命周期](./zh/specification/2025-06-18/basic/lifecycle.md) | Lifecycle |
| [服务端能力总览](./zh/specification/2025-06-18/server/overview.md) | Overview |
| [工具（Tools）](./zh/specification/2025-06-18/server/tools.md) | Tools |
| [资源（Resources）](./zh/specification/2025-06-18/server/resources.md) | Resources |
| [提示模板（Prompts）](./zh/specification/2025-06-18/server/prompts.md) | Prompts |
| [授权](./zh/specification/2025-06-18/basic/authorization.md) | Authorization |
| [传输协议](./zh/specification/2025-06-18/basic/transports.md) | Transports |
| [取消请求](./zh/specification/2025-06-18/basic/utilities/cancellation.md) | Cancellation |
| [连通性检查（Ping）](./zh/specification/2025-06-18/basic/utilities/ping.md) | Ping |
| [进度通知](./zh/specification/2025-06-18/basic/utilities/progress.md) | Progress |
| [向用户征询信息（Elicitation）](./zh/specification/2025-06-18/client/elicitation.md) | Elicitation |
| [根目录（Roots）](./zh/specification/2025-06-18/client/roots.md) | Roots |
| [采样（Sampling）](./zh/specification/2025-06-18/client/sampling.md) | Sampling |
| [数据结构参考（Schema）](./zh/specification/2025-06-18/schema.md) | Schema Reference |
| [自动补全](./zh/specification/2025-06-18/server/utilities/completion.md) | Completion |
| [日志](./zh/specification/2025-06-18/server/utilities/logging.md) | Logging |
| [分页](./zh/specification/2025-06-18/server/utilities/pagination.md) | Pagination |

:::

::: details 2025-03-26 · 35 篇

| 中文译文 | 英文标题 |
|---|---|
| [什么是模型上下文协议（MCP）？](./zh/docs/2025-03-26/getting-started/intro.md) | What is the Model Context Protocol (MCP)? |
| [MCP 架构概览](./zh/docs/2025-03-26/learn/architecture.md) | Architecture overview |
| [理解 MCP 服务器](./zh/docs/2025-03-26/learn/server-concepts.md) | Understanding MCP servers |
| [理解 MCP 客户端](./zh/docs/2025-03-26/learn/client-concepts.md) | Understanding MCP clients |
| [协议版本与演进](./zh/docs/2025-03-26/learn/versioning.md) | Versioning |
| [官方 SDK](./zh/docs/2025-03-26/sdk.md) | SDKs |
| [连接本地 MCP 服务器](./zh/docs/2025-03-26/develop/connect-local-servers.md) | Connect to local MCP servers |
| [连接远程 MCP 服务器](./zh/docs/2025-03-26/develop/connect-remote-servers.md) | Connect to remote MCP Servers |
| [构建 MCP 服务器](./zh/docs/2025-03-26/develop/build-server.md) | Build an MCP server |
| [构建 MCP 客户端](./zh/docs/2025-03-26/develop/build-client.md) | Build an MCP client |
| [客户端最佳实践](./zh/docs/2025-03-26/develop/clients/client-best-practices.md) | Client Best Practices |
| [借助 Agent Skills 开发](./zh/docs/2025-03-26/develop/build-with-agent-skills.md) | Build with Agent Skills |
| [调试指南](./zh/docs/2025-03-26/tools/debugging.md) | Debugging |
| [MCP Inspector 入门](./zh/docs/2025-03-26/tools/inspector.md) | MCP Inspector |
| [理解 MCP 授权](./zh/docs/2025-03-26/tutorials/security/authorization.md) | Understanding Authorization in MCP |
| [安全最佳实践](./zh/docs/2025-03-26/tutorials/security/security_best_practices.md) | Security Best Practices |

| 中文译文 | 英文标题 |
|---|---|
| [协议规范总览](./zh/specification/2025-03-26/overview.md) | Specification |
| [主要变更](./zh/specification/2025-03-26/changelog.md) | Key Changes |
| [协议架构](./zh/specification/2025-03-26/architecture/overview.md) | Architecture |
| [基础协议概览](./zh/specification/2025-03-26/basic/overview.md) | Overview |
| [生命周期](./zh/specification/2025-03-26/basic/lifecycle.md) | Lifecycle |
| [服务端能力总览](./zh/specification/2025-03-26/server/overview.md) | Overview |
| [工具（Tools）](./zh/specification/2025-03-26/server/tools.md) | Tools |
| [资源（Resources）](./zh/specification/2025-03-26/server/resources.md) | Resources |
| [提示模板（Prompts）](./zh/specification/2025-03-26/server/prompts.md) | Prompts |
| [授权](./zh/specification/2025-03-26/basic/authorization.md) | Authorization |
| [传输协议](./zh/specification/2025-03-26/basic/transports.md) | Transports |
| [取消请求](./zh/specification/2025-03-26/basic/utilities/cancellation.md) | Cancellation |
| [连通性检查（Ping）](./zh/specification/2025-03-26/basic/utilities/ping.md) | Ping |
| [进度通知](./zh/specification/2025-03-26/basic/utilities/progress.md) | Progress |
| [根目录（Roots）](./zh/specification/2025-03-26/client/roots.md) | Roots |
| [采样（Sampling）](./zh/specification/2025-03-26/client/sampling.md) | Sampling |
| [自动补全](./zh/specification/2025-03-26/server/utilities/completion.md) | Completion |
| [日志](./zh/specification/2025-03-26/server/utilities/logging.md) | Logging |
| [分页](./zh/specification/2025-03-26/server/utilities/pagination.md) | Pagination |

:::

::: details 2024-11-05 · 34 篇

| 中文译文 | 英文标题 |
|---|---|
| [什么是模型上下文协议（MCP）？](./zh/docs/2024-11-05/getting-started/intro.md) | What is the Model Context Protocol (MCP)? |
| [MCP 架构概览](./zh/docs/2024-11-05/learn/architecture.md) | Architecture overview |
| [理解 MCP 服务器](./zh/docs/2024-11-05/learn/server-concepts.md) | Understanding MCP servers |
| [理解 MCP 客户端](./zh/docs/2024-11-05/learn/client-concepts.md) | Understanding MCP clients |
| [协议版本与演进](./zh/docs/2024-11-05/learn/versioning.md) | Versioning |
| [官方 SDK](./zh/docs/2024-11-05/sdk.md) | SDKs |
| [连接本地 MCP 服务器](./zh/docs/2024-11-05/develop/connect-local-servers.md) | Connect to local MCP servers |
| [连接远程 MCP 服务器](./zh/docs/2024-11-05/develop/connect-remote-servers.md) | Connect to remote MCP Servers |
| [构建 MCP 服务器](./zh/docs/2024-11-05/develop/build-server.md) | Build an MCP server |
| [构建 MCP 客户端](./zh/docs/2024-11-05/develop/build-client.md) | Build an MCP client |
| [客户端最佳实践](./zh/docs/2024-11-05/develop/clients/client-best-practices.md) | Client Best Practices |
| [借助 Agent Skills 开发](./zh/docs/2024-11-05/develop/build-with-agent-skills.md) | Build with Agent Skills |
| [调试指南](./zh/docs/2024-11-05/tools/debugging.md) | Debugging |
| [MCP Inspector 入门](./zh/docs/2024-11-05/tools/inspector.md) | MCP Inspector |
| [理解 MCP 授权](./zh/docs/2024-11-05/tutorials/security/authorization.md) | Understanding Authorization in MCP |
| [安全最佳实践](./zh/docs/2024-11-05/tutorials/security/security_best_practices.md) | Security Best Practices |

| 中文译文 | 英文标题 |
|---|---|
| [协议规范总览](./zh/specification/2024-11-05/overview.md) | Specification |
| [协议架构](./zh/specification/2024-11-05/architecture/overview.md) | Architecture |
| [基础协议概览](./zh/specification/2024-11-05/basic/overview.md) | Overview |
| [生命周期](./zh/specification/2024-11-05/basic/lifecycle.md) | Lifecycle |
| [服务端能力总览](./zh/specification/2024-11-05/server/overview.md) | Overview |
| [工具（Tools）](./zh/specification/2024-11-05/server/tools.md) | Tools |
| [资源（Resources）](./zh/specification/2024-11-05/server/resources.md) | Resources |
| [提示模板（Prompts）](./zh/specification/2024-11-05/server/prompts.md) | Prompts |
| [消息](./zh/specification/2024-11-05/basic/messages.md) | Messages |
| [传输协议](./zh/specification/2024-11-05/basic/transports.md) | Transports |
| [取消请求](./zh/specification/2024-11-05/basic/utilities/cancellation.md) | Cancellation |
| [连通性检查（Ping）](./zh/specification/2024-11-05/basic/utilities/ping.md) | Ping |
| [进度通知](./zh/specification/2024-11-05/basic/utilities/progress.md) | Progress |
| [根目录（Roots）](./zh/specification/2024-11-05/client/roots.md) | Roots |
| [采样（Sampling）](./zh/specification/2024-11-05/client/sampling.md) | Sampling |
| [自动补全](./zh/specification/2024-11-05/server/utilities/completion.md) | Completion |
| [日志](./zh/specification/2024-11-05/server/utilities/logging.md) | Logging |
| [分页](./zh/specification/2024-11-05/server/utilities/pagination.md) | Pagination |

:::

::: details 草案 Draft · 58 篇

| 中文译文 | 英文标题 |
|---|---|
| [什么是模型上下文协议（MCP）？](./zh/docs/draft/getting-started/intro.md) | What is the Model Context Protocol (MCP)? |
| [MCP 架构概览](./zh/docs/draft/learn/architecture.md) | Architecture overview |
| [理解 MCP 服务器](./zh/docs/draft/learn/server-concepts.md) | Understanding MCP servers |
| [理解 MCP 客户端](./zh/docs/draft/learn/client-concepts.md) | Understanding MCP clients |
| [协议版本与演进](./zh/docs/draft/learn/versioning.md) | Versioning |
| [官方 SDK](./zh/docs/draft/sdk.md) | SDKs |
| [连接本地 MCP 服务器](./zh/docs/draft/develop/connect-local-servers.md) | Connect to local MCP servers |
| [连接远程 MCP 服务器](./zh/docs/draft/develop/connect-remote-servers.md) | Connect to remote MCP Servers |
| [构建 MCP 服务器](./zh/docs/draft/develop/build-server.md) | Build an MCP server |
| [构建 MCP 客户端](./zh/docs/draft/develop/build-client.md) | Build an MCP client |
| [客户端最佳实践](./zh/docs/draft/develop/clients/client-best-practices.md) | Client Best Practices |
| [借助 Agent Skills 开发](./zh/docs/draft/develop/build-with-agent-skills.md) | Build with Agent Skills |
| [调试指南](./zh/docs/draft/tools/debugging.md) | Debugging |
| [MCP Inspector 入门](./zh/docs/draft/tools/inspector.md) | MCP Inspector |
| [Inspector 授权流程](./zh/docs/draft/tools/inspector/authorization.md) | Authorization |
| [Inspector 命令行客户端](./zh/docs/draft/tools/inspector/cli.md) | CLI client |
| [Inspector 配置与参数](./zh/docs/draft/tools/inspector/configuration.md) | Configuration and flags |
| [负载测试](./zh/docs/draft/tools/inspector/load-testing.md) | Load testing |
| [mcpdo 连接客户端](./zh/docs/draft/tools/inspector/mcpdo.md) | mcpdo connection client |
| [Inspector 中的新旧协议](./zh/docs/draft/tools/inspector/protocol-eras.md) | Protocol eras |
| [Inspector 操作示例](./zh/docs/draft/tools/inspector/recipes.md) | Recipes |
| [Inspector 安全设置](./zh/docs/draft/tools/inspector/security.md) | Security |
| [Inspector 终端界面](./zh/docs/draft/tools/inspector/tui.md) | TUI client |
| [Inspector 网页客户端](./zh/docs/draft/tools/inspector/web.md) | Web client |
| [理解 MCP 授权](./zh/docs/draft/tutorials/security/authorization.md) | Understanding Authorization in MCP |
| [本地服务器安全](./zh/docs/draft/tutorials/security/local-server-security.md) | Local Server Security |
| [安全最佳实践](./zh/docs/draft/tutorials/security/security_best_practices.md) | Security Best Practices |

| 中文译文 | 英文标题 |
|---|---|
| [协议规范总览](./zh/specification/draft/overview.md) | Specification |
| [主要变更](./zh/specification/draft/changelog.md) | Changelog |
| [协议架构](./zh/specification/draft/architecture/overview.md) | Architecture |
| [基础协议概览](./zh/specification/draft/basic/overview.md) | Overview |
| [版本选择与向后兼容](./zh/specification/draft/basic/versioning.md) | Versioning and Compatibility |
| [传输层概览](./zh/specification/draft/basic/transports/overview.md) | Overview |
| [标准输入输出（stdio）](./zh/specification/draft/basic/transports/stdio.md) | stdio |
| [Streamable HTTP](./zh/specification/draft/basic/transports/streamable-http.md) | Streamable HTTP |
| [交互模式概览](./zh/specification/draft/basic/patterns/overview.md) | Overview |
| [服务端能力总览](./zh/specification/draft/server/overview.md) | Overview |
| [服务发现](./zh/specification/draft/server/discover.md) | Discovery |
| [工具（Tools）](./zh/specification/draft/server/tools.md) | Tools |
| [资源（Resources）](./zh/specification/draft/server/resources.md) | Resources |
| [提示模板（Prompts）](./zh/specification/draft/server/prompts.md) | Prompts |
| [授权服务器发现](./zh/specification/draft/basic/authorization/authorization-server-discovery.md) | Authorization Server Discovery |
| [客户端注册](./zh/specification/draft/basic/authorization/client-registration.md) | Client Registration |
| [授权](./zh/specification/draft/basic/authorization/overview.md) | Authorization |
| [授权安全注意事项](./zh/specification/draft/basic/authorization/security-considerations.md) | Authorization Security Considerations |
| [取消请求](./zh/specification/draft/basic/patterns/cancellation.md) | Cancellation |
| [多轮往返请求（MRTR）](./zh/specification/draft/basic/patterns/mrtr.md) | Multi Round-Trip Requests |
| [进度通知](./zh/specification/draft/basic/patterns/progress.md) | Progress |
| [订阅](./zh/specification/draft/basic/patterns/subscriptions.md) | Subscriptions |
| [向用户征询信息（Elicitation）](./zh/specification/draft/client/elicitation.md) | Elicitation |
| [根目录（Roots）](./zh/specification/draft/client/roots.md) | Roots |
| [采样（Sampling）](./zh/specification/draft/client/sampling.md) | Sampling |
| [已弃用与已移除的功能](./zh/specification/draft/deprecated.md) | Deprecated Features |
| [数据结构参考（Schema）](./zh/specification/draft/schema.md) | Schema Reference |
| [缓存](./zh/specification/draft/server/utilities/caching.md) | Caching |
| [自动补全](./zh/specification/draft/server/utilities/completion.md) | Completion |
| [日志](./zh/specification/draft/server/utilities/logging.md) | Logging |
| [分页](./zh/specification/draft/server/utilities/pagination.md) | Pagination |

:::

## 规范改进提案 {#seps}

SEP 记录协议设计的提案与讨论过程。后续规范可能调整或替换其中的做法，请按目标版本核对。

| 中文译文 | 英文标题 |
|---|---|
| [SEP-1024 · 本地服务器安装的客户端安全要求](./zh/sep-1024.md) | SEP-1024: MCP Client Security Requirements for Local Server Installation |
| [SEP-1034 · 征询表单的基础类型默认值](./zh/sep-1034.md) | SEP-1034: Support default values for all primitive types in elicitation schemas |
| [SEP-1036 · 通过 URL 安全地进行带外交互](./zh/sep-1036.md) | SEP-1036: URL Mode Elicitation for secure out-of-band interactions |
| [SEP-1046 · 在授权中支持 OAuth 客户端凭据](./zh/sep-1046.md) | SEP-1046: Support OAuth client credentials flow in authorization |
| [SEP-1302 · 工作组和兴趣组的正式治理](./zh/sep-1302.md) | SEP-1302: Formalize Working Groups and Interest Groups in MCP Governance |
| [SEP-1303 · 将输入校验错误归为工具执行错误](./zh/sep-1303.md) | SEP-1303: Input Validation Errors as Tool Execution Errors |
| [SEP-1319 · 请求载荷与 RPC 方法定义解耦](./zh/sep-1319.md) | SEP-1319: Decouple Request Payload from RPC Methods Definition |
| [SEP-1330 · 改进枚举输入及标准兼容性](./zh/sep-1330.md) | SEP-1330: Elicitation Enum Schema Improvements and Standards Compliance |
| [SEP-1577 · 采样中的工具调用](./zh/sep-1577.md) | SEP-1577: Sampling With Tools |
| [SEP-1613 · 默认采用 JSON Schema 2020-12](./zh/sep-1613.md) | SEP-1613: Establish JSON Schema 2020-12 as Default Dialect for MCP |
| [SEP-1686 · 任务](./zh/sep-1686.md) | SEP-1686: Tasks |
| [SEP-1699 · 服务端断流与 SSE 轮询](./zh/sep-1699.md) | SEP-1699: Support SSE polling via server-side disconnect |
| [SEP-1730 · SDK 分级体系](./zh/sep-1730.md) | SEP-1730: SDKs Tiering System |
| [SEP-1850 · 基于 PR 的提案流程](./zh/sep-1850.md) | SEP-1850: PR-Based SEP Workflow |
| [SEP-1865 · MCP Apps 交互式用户界面](./zh/sep-1865.md) | SEP-1865: MCP Apps - Interactive User Interfaces for MCP |
| [SEP-2085 · 治理交接与修订流程](./zh/sep-2085.md) | SEP-2085: Governance Succession and Amendment Procedures |
| [SEP-2106 · 工具输入输出与 JSON Schema 2020-12](./zh/sep-2106.md) | SEP-2106: Tools `inputSchema` &amp; `outputSchema` Conform to JSON Schema 2020-12 |
| [SEP-2127 · 通过服务器卡片发现 HTTP 服务](./zh/sep-2127.md) | SEP-2127: MCP Server Cards - HTTP Server Discovery |
| [SEP-2133 · 扩展](./zh/sep-2133.md) | SEP-2133: Extensions |
| [SEP-2148 · MCP 贡献者成长路径](./zh/sep-2148.md) | SEP-2148: MCP Contributor Ladder |
| [SEP-2149 · 小组治理和章程模板](./zh/sep-2149.md) | SEP-2149: MCP Group Governance and Charter Template |
| [SEP-2164 · 统一资源不存在的错误码](./zh/sep-2164.md) | SEP-2164: Standardize Resource Not Found Error Code |
| [SEP-2207 · 遵循 OIDC 的刷新令牌建议](./zh/sep-2207.md) | SEP-2207: OIDC-Flavored Refresh Token Guidance |
| [SEP-2243 · Streamable HTTP 请求头标准化](./zh/sep-2243.md) | SEP-2243: HTTP Header Standardization for Streamable HTTP Transport |
| [SEP-2260 · 服务端请求关联客户端请求](./zh/sep-2260.md) | SEP-2260: Require Server requests to be associated with a Client request. |
| [SEP-2322 · 多轮往返请求](./zh/sep-2322.md) | SEP-2322: Multi Round-Trip Requests |
| [SEP-2468 · 在授权响应中使用发行方参数](./zh/sep-2468.md) | SEP-2468: Recommend Issuer (iss) Parameter in MCP Auth Responses |
| [SEP-2484 · 标准类提案定稿前的一致性测试](./zh/sep-2484.md) | SEP-2484: Require Conformance Tests for Standards Track SEPs to Reach Final Status |
| [SEP-2549 · 列表结果的有效期](./zh/sep-2549.md) | SEP-2549: TTL for List Results |
| [SEP-2567 · 通过显式状态句柄消除会话](./zh/sep-2567.md) | SEP-2567: Sessionless MCP via Explicit State Handles |
| [SEP-2575 · 将 MCP 改为无状态协议](./zh/sep-2575.md) | SEP-2575: Make MCP Stateless |
| [SEP-2577 · 弃用根目录、采样和日志](./zh/sep-2577.md) | SEP-2577: Deprecate Roots, Sampling, and Logging |
| [SEP-2596 · 规范功能生命周期与弃用政策](./zh/sep-2596.md) | SEP-2596: Specification Feature Lifecycle and Deprecation Policy |
| [SEP-2640 · 技能扩展](./zh/sep-2640.md) | SEP-2640: Skills Extension |
| [SEP-2663 · 任务扩展](./zh/sep-2663.md) | SEP-2663: Tasks Extension |
| [SEP-3392 · 扩展生命周期](./zh/sep-3392.md) | SEP-3392: Extension Lifecycle |
| [SEP-3398 · 发布周期调整](./zh/sep-3398.md) | SEP-3398: Release Cycle Updates |
| [SEP-3415 · 事件扩展](./zh/sep-3415.md) | SEP-3415: Events Extension |
| [SEP-414 · OpenTelemetry 追踪上下文传播约定](./zh/sep-414.md) | SEP-414: Document OpenTelemetry Trace Context Propagation Conventions |
| [SEP-932 · 模型上下文协议治理](./zh/sep-932.md) | SEP-932: Model Context Protocol Governance |
| [SEP-973 · 实现、资源、工具和提示模板的额外元数据](./zh/sep-973.md) | SEP-973: Expose additional metadata for Implementations, Resources, Tools and Prompts |
| [SEP-985 · 对齐 OAuth 受保护资源元数据与 RFC 9728](./zh/sep-985.md) | SEP-985: Align OAuth 2.0 Protected Resource Metadata with RFC 9728 |
| [SEP-986 · 工具名称格式](./zh/sep-986.md) | SEP-986: Specify Format for Tool Names |
| [SEP-990 · 企业身份提供方的 OAuth 策略控制](./zh/sep-990.md) | SEP-990: Enable enterprise IdP policy controls during MCP OAuth flows |
| [SEP-991 · 通过客户端 ID 元数据文档注册客户端](./zh/sep-991.md) | SEP-991: Enable URL-based Client Registration using OAuth Client ID Metadata Documents |
| [SEP-994 · 社区沟通实践与指南](./zh/sep-994.md) | SEP-994: Shared Communication Practices/Guidelines |
| [规范改进提案（SEP）](./zh/sep-index.md) | Specification Enhancement Proposals (SEPs) |

## 社区与治理 {#community}

| 中文译文 | 英文标题 |
|---|---|
| [SDK 工作组章程](./zh/community/working-groups/sdk.md) | SDK Working Group Charter |
| [AI 辅助贡献政策](./zh/community/ai-policy.md) | AI Contribution Policy |
| [反垄断政策](./zh/community/antitrust.md) | Antitrust Policy |
| [工作组章程模板](./zh/community/charter-template.md) | Group Charter Template |
| [社区沟通](./zh/community/communication.md) | Communication |
| [参与 MCP 贡献](./zh/community/contributing.md) | Contributing to MCP |
| [贡献者成长路径](./zh/community/contributor-ladder.md) | Contributor Ladder |
| [设计原则](./zh/community/design-principles.md) | Design Principles |
| [功能生命周期与弃用](./zh/community/feature-lifecycle.md) | Feature Lifecycle and Deprecation |
| [治理与项目管理](./zh/community/governance.md) | Governance and Stewardship |
| [智能体兴趣组章程](./zh/community/interest-groups/agents.md) | Agents Charter |
| [授权兴趣组章程](./zh/community/interest-groups/auth.md) | Authorization Charter |
| [企业应用兴趣组章程](./zh/community/interest-groups/enterprise.md) | Enterprise Interest Group Charter |
| [企业托管授权兴趣组章程](./zh/community/interest-groups/enterprise-managed-authorization.md) | Enterprise-Managed Authorization Charter |
| [金融服务兴趣组章程](./zh/community/interest-groups/financial-services.md) | Financial Services Charter |
| [科学计算兴趣组章程](./zh/community/interest-groups/scientific-computing.md) | Scientific Computing Charter |
| [安全兴趣组章程](./zh/community/interest-groups/security.md) | Security Charter |
| [工具注解兴趣组章程](./zh/community/interest-groups/tool-annotations.md) | Tool Annotations Charter |
| [项目政策](./zh/community/policies.md) | Project Policies |
| [发布周期](./zh/community/release-cycle.md) | Release Cycle |
| [SDK 分级](./zh/community/sdk-tiers.md) | SDK Tiers |
| [SEP 编写指南](./zh/community/sep-guidelines.md) | SEP Guidelines |
| [MCP Apps 工作组章程](./zh/community/working-groups/apps.md) | MCP Apps Working Group Charter |
| [核心原语工作组章程](./zh/community/working-groups/core-primitives.md) | Core Primitives Charter |
| [文件上传工作组章程](./zh/community/working-groups/file-uploads.md) | File Uploads Charter |
| [文件系统工作组章程](./zh/community/working-groups/filesystems.md) | Filesystems Charter |
| [治理工作组章程](./zh/community/working-groups/governance.md) | Governance Working Group Charter |
| [基础设施工作组章程](./zh/community/working-groups/infrastructure.md) | Infrastructure Charter |
| [Inspector V2 工作组章程](./zh/community/working-groups/inspector-v2.md) | Inspector V2 Working Group Charter |
| [拦截器工作组章程](./zh/community/working-groups/interceptors.md) | Interceptors Charter |
| [工作组概览](./zh/community/working-groups/overview.md) | Working Groups Overview |
| [渐进式披露工作组章程](./zh/community/working-groups/progressive-disclosure.md) | Progressive Disclosure Charter |
| [注册表工作组章程](./zh/community/working-groups/registry.md) | Registry Charter |
| [服务器卡片工作组章程](./zh/community/working-groups/server-card.md) | Server Card Charter |
| [通过 MCP 提供技能的工作组章程](./zh/community/working-groups/skills-over-mcp.md) | Skills Over MCP Charter |
| [任务与事件工作组章程](./zh/community/working-groups/tasks-events.md) | Tasks and Events Charter |
| [传输工作组章程](./zh/community/working-groups/transports.md) | Transports Charter |
| [工作组与兴趣组](./zh/community/working-interest-groups.md) | Working Groups and Interest Groups |

## 许可与校订说明 {#license}

原作来自 Model Context Protocol 项目及其贡献者，基于 [aa5ff743](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs)。LearnAgent 将英文文本译成简体中文，重排了 MDX 标签页、图表、交叉引用及页面导航。代码、协议字段、类型签名和图中原有文字保留原文。上游页面中的「当前」按对应版本理解。

本目录采用本地 Argos Translate 英中模型 1.9（基于 Jörg Tiedemann 与 Santhosh Thottingal 的 OPUS-MT）辅助翻译。重点校订了入门、版本协商、服务发现、2026 年变更记录与部分 Python 教程。其余内容未经逐句人工审校，技术术语、规范性措辞、长句和代码附近的指代可能有误。英文对照为提取的正文，完整排版与上下文请看各页英文源文件。

依据 [上游许可全文](/mcp-license.txt)，普通文档（规范除外）及其中文译文采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。代码、规范等遵循上游 Apache-2.0 与 MIT 许可过渡条款，具体归属以上游声明为准。此译本未获官方背书。
