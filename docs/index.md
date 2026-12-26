---
layout: home
hero:
  name: LearnAgent
  text: DevOps 工程师的 Agent 手册
  tagline: 在 Orca 中并行验证代码，用 Python 和 MCP 连接 AWS。从一次失败的健康检查，走到一场 5xx 告警排查。
  image:
    src: /flow.svg
    alt: 从 main 分出两棵工作树，各自测试，选一份改动提交评审
  actions:
    - theme: brand
      text: 专题三 · 学习 Skills →
      link: /skills/intro
    - theme: alt
      text: 专题二 · 学习 MCP
      link: /mcp/intro
    - theme: alt
      text: 专题一 · 阅读 Orca
      link: /orca/intro
features:
  - title: 01　Orca 并行开发
    details: 创建独立工作树，比较多个助手的补丁，审查差异并提交合并请求。
    link: /orca/first
    linkText: 第一次并行会话
  - title: 02　MCP 五版对照
    details: 切换协议日期，观察第一条请求的变化，了解 2026-07-28 如何处理无状态调用。
    link: /mcp/versions
    linkText: 打开版本对照实验
  - title: 03　Agent Skills
    details: 用 JumpServer 审计案例学习技能编写，判断什么时候用 Skills，什么时候接入 MCP。
    link: /skills/compare
    linkText: 对比 Skills 与 MCP
  - title: 实验　Python 与 AWS
    details: 在本地模拟 CloudWatch 告警。无需云账号，使用官方 SDK 验证工具、资源和提示模板。
    link: /mcp/python
    linkText: 运行 Python 示例
---

## 学习地图

| 目标 | 推荐阅读 |
|---|---|
| 配置 Orca | [安装](./orca/install.md) · [工作树](./orca/workspace.md) · [密钥](./orca/secrets.md) · [远程主机](./orca/remote.md) |
| 验证与交付 | [健康检查实验](./orca/lab.md) · [代码评审](./orca/review.md) · [定时巡检](./orca/automation.md) |
| 理解新版 MCP | [请求结构](./mcp/protocol.md) · [多轮输入](./mcp/interaction.md) · [版本迁移](./mcp/migration.md) |
| 查询 AWS | [服务选型](./mcp/aws.md) · [IAM 授权](./mcp/iam.md) · [5xx 告警演练](./mcp/incident.md) |
| 按症状排查 | [Orca 问题库](./orca/trouble.md) · [HTTP 400 实验](./mcp/http.md) · [MCP 运维](./mcp/operations.md) |
| 复用运维流程 | [Skills 手册](./skills/intro.md) · [JumpServer 访问复核](./skills/jumpserver.md) |
| 查原文 | [Orca 中英索引](./orca/sources.md) · [MCP 官方文档中文译本](./mcp/official.md) · [MCP 规范与代码](./mcp/sources.md) |
