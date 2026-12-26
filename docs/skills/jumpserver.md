# JumpServer 实战：复核访问权限

[JumpServer Skills](https://github.com/jumpserver/skills/tree/579cfdfec2355f6de6ce3e4fe38339c3835568a8) 面向 JumpServer V4.10。打开它的 [SKILL.md](https://github.com/jumpserver/skills/blob/579cfdfec2355f6de6ce3e4fe38339c3835568a8/SKILL.md)，先看描述里的任务词，再看正文如何选择 Python 入口。这个项目直接使用 JumpServer API，无需先部署 MCP 服务器。

## 同一个用户，三个问题

| 用户问法 | 入口与子命令 | 能证明什么 |
|---|---|---|
| example.user 在 Default 下现在能访问哪些资产？ | `jms_diagnose.py user-assets` | 指定组织中该用户的当前有效访问范围 |
| 近七天有登录记录吗？ | `jms_query.py audit-list --audit-type login` | 查询范围内的堡垒机登录事件 |
| 上周整体使用情况如何？ | `jms_report.py daily-usage` | 按时间段聚合并输出 HTML 使用报告 |

授权规则列出的主体可能是用户组。核对个人当前可访问范围要查有效访问。登录堡垒机也不代表已连接某台主机，追查特定资产访问还需要相应的会话证据。

## 不连服务器也能练习

LearnAgent 提供了一个独立的[教学技能 access-review](https://github.com/mapsic2025/LearnAgent/blob/main/examples/skills/access-review/SKILL.md)，只处理给定的模拟记录。它与上游的在线查询技能分开安装。用 VS Code 时，在可信的 LearnAgent 项目根目录执行以下命令，将示例放到项目技能目录。

```bash
mkdir -p .agents/skills
cp -Rn examples/skills/access-review .agents/skills/
```

新建会话，按[快速入门](./quickstart.md)确认技能已被发现，然后输入下面的模拟数据。

```text
请复核当前权限与历史登录证据，列出仍需核实的事项。
组织 Default，用户 user-A，时区 UTC。
2026-08-02 09:00 的有效访问快照中只有 app-01。
2026-08-01 00:00 至 2026-08-02 00:00（不含结束时刻）的审计摘要中，
user-A 于 08:20 成功登录堡垒机一次。未提供资产会话明细。
```

**验收**。应分别写出当前可访问 app-01、窗口内一次堡垒机登录成功、无法确定是否连接过 app-01。把快照组织改成 Ops，审计组织仍为 Default，应该停止合并。换成「请给 user-A 新增生产权限」，该技能不应触发。

## 核对上游脚本接口

以下命令适用于 Bash，在独立目录中检出上游快照。先审查来源和脚本，再安装依赖。帮助命令无需提供 JumpServer 凭据。

```bash
git clone https://github.com/jumpserver/skills.git jumpserver-skills
cd jumpserver-skills
git checkout --detach 579cfdfec2355f6de6ce3e4fe38339c3835568a8
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/jumpserver_api/jms_diagnose.py user-assets --help
python scripts/jumpserver_api/jms_query.py audit-list --help
python scripts/jumpserver_api/jms_report.py daily-usage --help
```

若要让智能体使用完整技能，按客户端约定注册已审查的 `jumpserver-skills` 目录，保留脚本和参考文件。示例路径均相对技能根目录。按[上游配置说明](https://github.com/jumpserver/skills/blob/579cfdfec2355f6de6ce3e4fe38339c3835568a8/README.md)在受控环境准备只读身份，核对组织，开启 TLS 验证。凭据留在私有环境，不要把真实密钥、`.env`、会话记录或报告提交到公开 Wiki。

在获准的测试环境中，明确要求「只查 Default 组织中 example.user 当前能访问的资产」。核对拟运行的命令及实际返回的组织。

```bash
python scripts/jumpserver_api/jms_diagnose.py user-assets --org-name Default --username example.user
```

若组织不明确、查询失败或结果不完整，先记录限制。上游默认不做 JumpServer 业务写入，但配置、组织选择和生成报告仍可能写本地文件。用只读账号限制真实权限。

## 什么时候再加 MCP

如果多个客户端都需要查询，而运维团队希望集中保管凭据，可设计一个只读 MCP 工具，让服务端校验调用者可访问的组织、限制查询范围、返回脱敏结果。技能仍负责区分权限快照和历史证据。这是可选的架构设计，上游示例使用的是三个 Python 入口。

[回到 Skills 与 MCP 选型](./compare.md)
