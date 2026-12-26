# orca.yaml 与文件共享

<small>官方文档选译　·　[orca.yaml & .worktreeinclude](https://orca.dev/docs/model/orca-yaml)</small>

把 `orca.yaml` 和 `.worktreeinclude` 放在仓库根目录并提交，让团队复用规则。前者保存项目默认值，后者列出新树需要复制的忽略文件。下面适用于本地 Git 工作树。普通文件夹工作区不建立检出，也不会执行这些复制和共享步骤。

## 示例与执行顺序

官方的 pnpm 示例需要主检出中已存在且被 Git 忽略的 `.cache` 目录。只在信任项目并审查过依赖脚本后运行。

```yaml
scripts:
  setup: |
    pnpm install
  archive: |
    echo Workspace archived
setupAgentStartupPolicy: wait-for-setup
defaultTabs:
  - title: Agent
  - title: Git status
    command: git status --short
worktree:
  sharedDirectories:
    - .cache
```

默认是 `start-immediately`。YAML 或本地设置任一要求 `wait-for-setup`，助手就等待初始化成功。是否执行初始化由 **Settings → Repository** 或 CLI 的 `--setup run|skip|inherit` 决定。桌面启动器会优先占用首个标签，忽略该标签的模板命令。后续标签的命令不会等待依赖装完。

## 配置从哪里读取

主检出指注册到 Orca 的仓库目录。它与新建工作树可以处在不同分支。

| 行为 | 配置来源 |
|---|---|
| setup、启动策略、默认标签 | 新工作树的 `orca.yaml` |
| 共享目录与复制规则 | 主检出的 `orca.yaml` 和 `.worktreeinclude`，源文件也来自主检出 |
| archive | 从主检出读取，在待移除的工作树执行 |
| issueCommand | 先读主检出的 `.orca/issue-command`，再看 YAML |

**Command source & orca.yaml** 可选只执行 YAML、只执行本地，或两者都执行（先 YAML 后本地）。未指定来源时，有非空本地钩子就优先只用本地钩子。共享目录不受此项影响。`setupRunPolicy` 与 `commandSourcePolicy` 属于设置项，写进 YAML 不生效。

macOS/Linux 的 setup 用开启 `set -e` 的 Bash。Windows 原生默认用 .cmd 语法，终端选 PowerShell 也不会改变脚本解释器。主目录、新树和名称分别从 `ORCA_ROOT_PATH`、`ORCA_WORKTREE_PATH`、`ORCA_WORKSPACE_NAME` 获取。CLI 删除时需显式启用 `--run-hooks` 才会运行归档钩子，未处理的错误可能阻止移除。

## 复制与链接

按下表从上到下处理，已有目标保留。链接意味着写入会影响源目录。

| 配置 | 结果 |
|---|---|
| Settings → Repository → Worktree Shared Paths | macOS 尽可能用 APFS 独立克隆，否则链接 |
| `worktree.sharedDirectories` | 只链接已存在且被 Git 忽略的目录，Windows 优先尝试目录联接 |
| `.worktreeinclude` | 对已存在且被忽略的文件或目录创建独立副本，不退回链接 |

`.worktreeinclude` 每行一项。忽略空行和以 # 开头的行，行尾注释会被当作路径的一部分。不含通配符的普通路径以仓库根为起点。模式按 Git 忽略规则匹配，`!` 能排除先前模式选中的路径，无法撤销显式列出的普通路径。

```text
# .worktreeinclude
.vscode/settings.json
**/generated-src/jooq/**
```

### 为什么某些文件没有复制

只在模式明确写出被忽略目录或其父级时，Orca 才会进入对应范围。`node_modules` 必须被明确点名。按模式复制时会排除包含另一个工作树的目录。`.worktreeinclude` 本身须为不超过 256 KiB 的普通文件，至多考虑 1,000 个有效字面路径，至多复制 10,000 个模式匹配项。

每棵新树普通复制的预算为 2 GiB、50,000 个文件系统条目。APFS 克隆只占条目额度，若退回普通复制仍受字节限制。超预算的项会被跳过并产生警告。复制顶层符号链接时取目标内容，内部嵌套的符号链接仍是链接，沿链接写入可能修改原文件。

## 为什么配置被忽略

非法 YAML、重复键、非映射根、别名展开超限或超过 256 KiB 的文件可使整份配置失效。单个字符串超过 64 KiB 会被丢弃。默认标签和环境配方各最多 256 项，超限整组丢弃。共享目录只考察前 100 个输入项。检查主检出中的 `git check-ignore -v .cache/`，再用新树复测，因为已有工作区不会自动同步这些规则。

::: warning DevOps 建议
不要把带凭据的文件放进共享缓存或默认复制列表。上面的 pnpm 示例来自 Orca 文档，LearnAgent 本身用 npm。
:::
