# LearnAgent

面向 DevOps 工程师的中文 Agent 学习仓库。第一个专题是 [Orca](https://orca.dev/)，一款用 Git 工作树并行运行编程助手的桌面 IDE。

在线阅读 [LearnAgent](https://mapsic2025.github.io/LearnAgent/)。

## 专题三 · Agent Skills

[在线手册](https://mapsic2025.github.io/LearnAgent/skills/intro.html) · [官方文档中文编译与许可](docs/skills/intro.md) · [Skills 与 MCP 选型](docs/skills/compare.md) · [JumpServer 实例](docs/skills/jumpserver.md) · [离线复核技能](examples/skills/access-review/SKILL.md)

## 专题二 · MCP、Python 与 AWS

以 CloudWatch 告警为例，从五版协议差异到只读接入。以 2026-07-28 为基线，正文按章标注官方出处。

1. [认识 MCP](docs/mcp/intro.md) · [五个版本差异](docs/mcp/versions.md) · [在线切换报文](https://mapsic2025.github.io/LearnAgent/mcp/versions.html)
2. [协议报文](docs/mcp/protocol.md) · [多轮输入、订阅与任务](docs/mcp/interaction.md) · [迁移与实测](docs/mcp/migration.md)
3. [Python 服务](docs/mcp/python.md) · [HTTP 调试](docs/mcp/http.md) · [可运行源码](examples/mcp/)
4. [AWS 服务选择](docs/mcp/aws.md) · [IAM](docs/mcp/iam.md) · [5xx 演练](docs/mcp/incident.md)
5. [运维排障](docs/mcp/operations.md) · [官方资料](docs/mcp/sources.md)

### FastMCP

[中文站](https://fastmcp.cn/getting-started/welcome) · [FastMCP 4.2.11 中文译文与版本说明](docs/mcp/fastmcp.md) · [Python 示例](https://mapsic2025.github.io/LearnAgent/mcp/fastmcp.html)

### MCP 官方文档中文译本

[在线阅读中英对照](https://mapsic2025.github.io/LearnAgent/mcp/official.html) · [译文目录](docs/mcp/official.md) · [上游许可](MCP-LICENSE)

基于[上游快照 aa5ff743](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs) 的 368 个 MDX 文件，按版本和主题分组。优先阅读 2026-07-28 的 27 篇使用指南和 31 篇规范。站内全文搜索收录这一版的译文（不含 Schema 长表），其他版本、草案和提案可在译文目录中查找。译文由本地机器翻译辅助完成，部分章节经过校订，实施时请对照英文原文。

## 专题一 · Orca

1. [认识 Orca](docs/orca/intro.md) → [安装与升级](docs/orca/install.md) → [第一次并行会话](docs/orca/first.md)
2. [修复会误报成功的健康检查](docs/orca/lab.md) → [审查变更并交付](docs/orca/review.md)
3. [工作树](docs/orca/workspace.md) → [项目初始化](docs/orca/config.md) → [密钥管理](docs/orca/secrets.md) → [远程执行](docs/orca/remote.md)
4. [CLI 与编排](docs/orca/cli.md) → [定时巡检](docs/orca/automation.md) → [Bot 权限](docs/orca/bots.md)
5. [按症状排查](docs/orca/trouble.md) · [中英对照索引](docs/orca/sources.md) · [上游 CI 实例](docs/orca/ci.md)

参考 [阿里云 AI Agent Handbook](https://aliyun.github.io/ai-agent-handbook/) 的系统阅读、实验与问题检索方式。本站为非官方学习资料。上游 [Orca 用户文档快照](https://github.com/stablyai/orca/tree/e0699172e45696b3c95866df3626f6f81a8c9310/docs/site/content/docs) 共 75 篇，索引标出 10 篇正文翻译和 65 篇选译。保留 [Orca 的 MIT 许可](ORCA-LICENSE)。英文链接指向实时网站，版本差异请以快照及本机帮助为准。

## 本地阅读与校验

使用 Node.js 22 或 24、npm、Python 3。运行开发服务器后打开终端显示的 /LearnAgent/ 地址。

```bash
npm ci
npm run dev
```

```bash
npm run build
python3 scripts/check.py
npm run preview
```

在 `docs/orca/` 编辑 Markdown。新专题单独建目录，更新 `docs/.vitepress/` 下的导航配置与 `docs/index.md`。Orca 用 `sidebar.json`，MCP 用 `mcp.json`，译本用 `translations.json`。译文放在 `docs/mcp/zh/`，原图放在 `docs/public/mcp-images/`。检查脚本核对编译后的站内链接、锚点与官方文档数目。上游增删页面时同步更新索引和检查基数。

## GitHub Pages 发布

`main` 保存源码，`gh-pages` 根目录保存已经生成的静态站点。当前公开仓库使用 GitHub Pages 的 Deploy from a branch，分支为 gh-pages，目录为 / (root)。只提交适合公开的内容，切勿提交凭据或未脱敏日志。

### 更新站点

提交源码并推送到 main 后，在干净的 main 工作区执行以下脚本。需要 Bash 和对 origin 的推送权限。它会重新安装锁定依赖、构建、校验，仅将 dist 中的内容提交到 gh-pages。常规推送保留历史，构建或检查失败就停止。单独推送 main 不会触发此脚本。

```bash
bash scripts/publish.sh
```

需要回退时，在 main 上撤销有问题的源码提交，重新验证、推送并运行上述脚本。
