---
layout: home
hero:
  name: Orca 中文手册
  text: 从第一个工作树到代码交付
  tagline: 面向 DevOps 工程师。用一个健康检查故障，练习并行运行 Agent、验证改动和提交评审。
  image:
    src: /flow.svg
    alt: 从 main 分出两棵工作树，各自测试，选一份改动提交评审
  actions:
    - theme: brand
      text: 从头阅读 →
      link: /orca/intro
    - theme: alt
      text: 直接做实验
      link: /orca/lab
features:
  - title: 01　搭好环境
    details: 选择安装包，连接自己的编程助手，确认工作树和会话各自负责什么。
    link: /orca/install
    linkText: 安装与升级
  - title: 02　运行与验证
    details: 把同一任务交给多个助手，用退出码和独立测试判断哪个方案可用。
    link: /orca/first
    linkText: 第一次并行会话
  - title: 03　处理故障
    details: 从现象定位问题。检查远程终端、工作树创建、GitHub 授权与 API 配额。
    link: /orca/trouble
    linkText: 按症状排查
---
## 学习地图

| 我想了解 | 推荐阅读 |
|---|---|
| 初始化一套可复用的环境 | [项目配置](./orca/config.md) · [管理密钥](./orca/secrets.md) · [远程主机](./orca/remote.md) |
| 复核助手的每一次修改 | [代码评审](./orca/review.md) · [常用操作](./orca/recipes.md) · [Orca 的 CI](./orca/ci.md) |
| 让助手定期工作 | [命令行](./orca/cli.md) · [定时巡检](./orca/automation.md) · [Bot 授权](./orca/bots.md) |
| 对照英文官网查资料 | [75 篇文档中英索引与翻译范围](./orca/sources.md) |
