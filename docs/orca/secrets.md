# 环境变量与密钥

<small>官方文档正文翻译　·　[Environment variables & secrets](https://orca.dev/docs/model/secrets-and-environment)</small>

从 **Project Settings → Secrets & environment** 配置。Orca 在实际执行的主机上解析项目值，通过环境传给符合条件的子进程，不把值写入 .env 文件。工作树终端和其中启动的 setup 会得到运行时变量。即使缺少必需值，终端也可能正常打开。

## 普通变量

`APP_ENV`、`LOG_LEVEL` 和测试地址等非敏感内容可按 KEY=VALUE 存入项目配置。命令显式传入的值优先。使用 **+ Add variable** 添加，键输入框按 Enter 跳到值，再按 Enter 保存并继续。点击已有值就地编辑，也可粘贴整段或用 **Import .env** 导入。导入前先移除凭据。

## 密钥名称与绑定

在设置中或 `orca.yaml` 的 `secrets` 下声明名称。值按主机分别绑定，如 **This device** 和已配对服务器。终端或助手启动时在对应主机解析。

| 来源 | 解析方式 | 存储位置 |
|---|---|---|
| Value (This device) | 创建进程前在内存解密 | 当前机器的系统钥匙串或 Electron safeStorage，不同步到其他主机 |
| AWS Secrets Manager | 用已登录的 aws CLI 调用 `aws secretsmanager get-secret-value`，可从 JSON 提取指定键 | AWS，Orca 无需保存长期 AWS 密钥 |
| 1Password | 用已登录的 op CLI 执行 `op read --no-newline op://vault/item/field` | 1Password，Orca 不保留静态令牌或明文值 |

## 缓存、超时和就绪检查

外部查询在内存短暂缓存，启动查询有 3.5 秒超时限制。先在 **Secret providers** 配好 AWS 区域和可选 profile，或 1Password 默认保险库和可选账号。用 **Verify CLI connection** 获取身份检查命令，分别为 `aws sts get-caller-identity` 和 `op whoami`。

在 **Secrets** 标题旁选对主机，点击 **Check** 重新做端到端解析。每行会显示 Ready 或 Failed 及对应 CLI 错误。修复后新开终端验证。

## 归档时的例外

仅当命令完全来自本地项目设置时，原生本地 archive 钩子才获得这些值。注入后 Orca 隐藏钩子输出，失败时仍提供退出码。共享脚本、组合脚本、WSL 和远程归档钩子不在注入范围内。

::: tip DevOps 验收
用测试值绑定 `LAB_TOKEN`。在 Bash 中执行 `test -n "${LAB_TOKEN:-}" && echo ready || echo missing`，只检查是否非空。避免打印环境变量全集。能读取环境的子进程仍然可以接触到密钥。
:::
