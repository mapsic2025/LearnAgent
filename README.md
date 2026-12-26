# LearnAgent

面向 DevOps 工程师的中文 Agent 学习仓库。第一个专题是 [Orca](https://orca.dev/)，一款用 Git 工作树并行运行编程助手的桌面 IDE。

## 第一次学习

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

在 `docs/orca/` 编辑 Markdown。新专题单独建目录，更新 `docs/.vitepress/sidebar.json` 和 `docs/index.md`。检查脚本核对编译后的站内链接、锚点与官方文档数目。上游增删页面时同步更新索引和检查基数。

## GitHub Pages 发布

`main` 保存源码，`gh-pages` 根目录保存已经生成的静态站点。只要托管支持私有仓库，就可以单独发布站点而保留源码仓库的私有状态。

1. 先确认静态内容适合公开。Pages 一旦对外开放，访客可读取文章、搜索索引及构建产物。不要把凭据、内部日志或未脱敏配置放在 docs 下。
2. 在 [Settings → Pages](https://github.com/mapsic2025/LearnAgent/settings/pages) 的 **Build and deployment** 选择 **Deploy from a branch**。
3. 选择 **gh-pages** 和 **/ (root)**，点击 **Save**。等待 Pages 构建部署完成，访问 [https://mapsic2025.github.io/LearnAgent/](https://mapsic2025.github.io/LearnAgent/)。保存前这个地址可能返回 404。

个人私有仓库使用 Pages 需要 GitHub Pro 等支持的方案。若当前账号是 Free，可以升级或另用一个公开仓库只托管产物。后者如改仓库名，需同步修改 `config.mts` 和 `scripts/check.py` 中的站点路径。参阅 [GitHub Pages 说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/what-is-github-pages)。

### 更新站点

提交源码并推送到 main 后，在干净的 main 工作区执行以下脚本。需要 Bash 和对 origin 的推送权限。它会重新安装锁定依赖、构建、校验，仅将 dist 中的内容提交到 gh-pages。常规推送保留历史，构建或检查失败就停止。单独推送 main 不会触发此脚本。

```bash
bash scripts/publish.sh
```

需要回退时，在 main 上撤销有问题的源码提交，重新验证、推送并运行上述脚本。
