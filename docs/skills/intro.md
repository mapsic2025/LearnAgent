# 专题三 · Agent Skills

同一份审计记录交给两位同事，一位说「用户昨天登录过」，另一位说「用户昨天访问过生产机」。两句话需要的证据不同。把团队判定证据的步骤写成一个可复用的技能，让智能体每次都检查这一区别。

## 学习路线

| 你想做什么 | 建议顺序 |
|---|---|
| 先理解工作方式 | [认识 Skills](./home.md) → [Skills 还是 MCP](./compare.md) → [选择客户端](./clients.md) |
| 第一次写技能 | [掷骰子入门](./quickstart.md) → [格式规范](./specification.md) → [编写经验](./best-practices.md) |
| 用 Python 做运维 | [使用脚本](./using-scripts.md) → [JumpServer 访问复核](./jumpserver.md) → [AWS 告警实验](../mcp/python.md) |
| 排查技能问题 | 没选对技能看[触发测试](./optimizing-descriptions.md)，选对了却做错看[输出评估](./evaluating-skills.md) |
| 自己开发智能体 | [为客户端添加技能支持](./adding-skills-support.md) |

## 译文来源与许可

本专题按 [Agent Skills 文档快照 83021e2](https://github.com/agentskills/agentskills/tree/83021e2be457a9b6679148719c1f6074f0ad975e/docs) 编译了全部 9 个 MDX 页面。原作者为 Agent Skills 项目贡献者。中文译文沿用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，代码许可见 [Apache 2.0](https://github.com/mapsic2025/LearnAgent/blob/main/AGENT-SKILLS-LICENSE)。本站合并了重复说明、精简了部分段落，将交互卡片和标签页改为表格和分节，保留英文代码示例。仓库首页的概述合并在[认识 Skills](./home.md)中。选型指南和 JumpServer 实验由 LearnAgent 编写。

### 官方站点开发说明

以下译自 [docs/README.md](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/README.md)。[官方文档站](https://agentskills.io/home)用 Mintlify 构建。在上游仓库包含 `docs.json` 的文档根目录执行 `npx mint dev`，在 `http://localhost:3000` 预览。推送到默认分支后，变更自动部署到生产站点。

本站使用 VitePress，发布步骤见 [LearnAgent README](https://github.com/mapsic2025/LearnAgent#readme)。
