# 什么是 Agent Skills

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/home.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Agent Skills 是一种轻量、开放的格式，用专业知识和工作流程扩展 AI 智能体的能力。

一个 Skill（技能）就是一个包含 `SKILL.md` 的目录。这个文件至少包含 `name` 和 `description` 两项元数据，以及告诉智能体如何完成特定任务的指令。目录里还可以放脚本、参考资料、模板等资源。

```
my-skill/
├── SKILL.md          # Required: metadata + instructions
├── scripts/          # Optional: executable code
├── references/       # Optional: documentation
├── assets/           # Optional: templates, resources
└── ...               # Any additional files or directories
```

## 为什么需要技能

智能体的能力越来越强，但可靠地完成实际工作往往需要它不了解的背景。技能把操作经验和公司、团队、个人特有的上下文打包成可移植、可做版本管理的目录，按需加载。

- **专业知识**。把法律审查流程、数据分析流水线、演示文稿排版等经验写成可复用的指令和资源。
- **可重复的工作流**。让多步任务有一致、可审计的执行程序。
- **跨产品复用**。编写一次，供支持这种格式的智能体使用。

## 如何工作

智能体通过「渐进式披露」分三个阶段加载技能。

1. **发现**。启动时只读取各技能的名称和描述，初步判断什么时候可能用得上。
2. **激活**。任务匹配描述时，才将完整的 `SKILL.md` 指令读入上下文。
3. **执行**。按指令操作，需要时运行附带代码或读取引用文件。

这样可以同时备有很多技能，又只用很少的上下文。可用产品见[客户端一览](./clients.md)。

## 开放开发

这种格式由 [Anthropic](https://www.anthropic.com/) 最初开发，作为开放标准发布，越来越多的智能体产品已经采用。欢迎生态参与者通过 [GitHub](https://github.com/agentskills/agentskills) 或 [Discord](https://discord.gg/MKPE9g8aUy) 参与讨论。

通过[快速入门](./quickstart.md)创建第一个技能，或直接查阅[完整格式规范](./specification.md)。
