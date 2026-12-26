# 为智能体添加 Skills 支持

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/client-implementation/adding-skills-support.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

本指南面向智能体和开发工具的实现者。先阅读[格式规范](./specification.md)，然后确定两件事。技能是来自本地文件系统，还是需要在远程沙箱中提供？模型能否直接读文件，还是需要专门的激活工具？根据自己的架构选择合适的路径即可。

## 核心原则是渐进式披露

| 层次 | 加载内容 | 时机 | 上下文成本 |
|---|---|---|---|
| 目录 | 名称和描述 | 会话开始 | 每个约 50–100 个 token |
| 指令 | 完整主文件正文 | 选中技能时 | 建议少于 5,000 个 token |
| 资源 | 脚本、参考材料和素材 | 指令需要时 | 随内容而变 |

模型一开始就能看到可选能力，只有确定需要某项专业知识时才付出加载它的代价。

## 第一步：发现技能

会话启动时查找可用技能并读取元数据。

### 扫描范围

本地智能体通常同时扫描项目目录和用户目录。前者用于特定仓库，后者跨项目生效。也可以有管理员分发的组织级技能和产品内置技能。

| 范围 | 客户端自己的目录 | 跨客户端约定 |
|---|---|---|
| 项目 | `<project>/.<your-client>/skills/` | `<project>/.agents/skills/` |
| 用户 | `~/.<your-client>/skills/` | `~/.agents/skills/` |

规范定义目录内的内容，不规定存储位置。`.agents/skills/` 是广泛采用的共享约定。有些实现也会兼容项目或用户的 `.claude/skills/`。

### 扫描目标

查找包含文件名恰为 `SKILL.md` 的子目录。

```
~/.agents/skills/
├── pdf-processing/
│   ├── SKILL.md          ← discovered
│   └── scripts/
│       └── extract.py
├── data-analysis/
│   └── SKILL.md          ← discovered
└── README.md             ← ignored (not a skill directory)
```

跳过 `.git/`、`node_modules/` 等无关目录。可以遵守 `.gitignore` 来避开构建产物。限制搜索范围，例如深度 4–6 层，最多遍历 2,000 个目录，避免在大目录树中失控。

### 同名和信任问题

同名时采用确定的优先级。现有实现通常让项目级覆盖用户级。同一范围内可选择先发现或后发现的版本，保持一致，并记录警告，方便用户定位被遮蔽的技能。

刚克隆的仓库可能不可信。可以只加载用户标记为可信的项目中的技能，避免第三方仓库静默注入指令。

### 云端和沙箱

远程服务器或容器看不到用户本机文件。项目级技能通常随仓库克隆而来。用户和组织级技能需要另行提供，例如启动时挂载或同步。内置技能可以打包进部署产物。文件就位后，解析、展示和激活的流程相同。

## 第二步：解析 SKILL.md

### 提取前置元数据

找到文件开头的 `---` 及后一个分隔行。把两者之间的内容按 YAML 解析，读取必填的 `name`、`description` 及可选字段。结束分隔行之后的内容去掉首尾空白，就是 Markdown 正文。

### 处理不规范的 YAML

其他客户端的解析器可能接受不严格的写法，例如下面这个未加引号的值包含冒号和空格。

```yaml
# Technically invalid YAML — the colon breaks parsing
description: Use this skill when: the user asks about PDFs
```

可以尝试给这类值补上引号，或转换为 YAML 块标量后重新解析。

### 宽松校验

以下是客户端为兼容已有文件可采用的容错策略。创作和发布仍应遵循严格规范。

- 名称和父目录不符或超过 64 个字符时，发出警告，仍尝试加载。
- 缺少描述或描述为空时跳过，因为模型需要它判断相关性。
- YAML 完全无法解析时跳过并记录错误。

通过调试命令、日志或界面展示诊断情况，避免单个文件导致整个加载过程失败。

### 保存哪些字段

至少保存名称、描述和 `location`（主文件的绝对路径）。用名称作键建立内存映射，便于激活时查找。正文可在发现时缓存，也可等激活时再读。记录文件的父目录，用作后续相对路径的基准。

## 第三步：向模型展示目录

列出名称、描述，必要时附位置。位置既方便直接读文件，也能为相对路径提供依据。

```xml
<available_skills>
  <skill>
    <name>pdf-processing</name>
    <description>Extract PDF text, fill forms, merge files. Use when handling PDFs.</description>
    <location>/home/user/.agents/skills/pdf-processing/SKILL.md</location>
  </skill>
  <skill>
    <name>data-analysis</name>
    <description>Analyze datasets, generate charts, and create summary reports.</description>
    <location>/home/user/project/.agents/skills/data-analysis/SKILL.md</location>
  </skill>
</available_skills>
```

每个条目约 50–100 个 token，几十个技能也能保持紧凑。

### 放置位置和行为说明

可以在系统提示词中划出有标题的区域，先简述用法再列目录，简单且兼容性好。另一种做法是放进专用激活工具的描述，让模型选择工具时同时看到技能列表。

使用文件读取方式时，可这样说明何时和如何加载。

```
The following skills provide specialized instructions for specific tasks.
When a task matches a skill's description, use your file-read tool to load
the SKILL.md at the listed location before proceeding.
When a skill references relative paths, resolve them against the skill's
directory (the parent of SKILL.md) and use absolute paths in tool calls.
```

使用专用工具时，换成对应的调用说明。

```
The following skills provide specialized instructions for specific tasks.
When a task matches a skill's description, call the activate_skill tool
with the skill's name to load its full instructions.
```

说明尽量简短，详细流程留在技能正文里。

### 过滤和空目录

用户已禁用、权限系统拒绝访问或明确关闭模型自主调用（例如客户端支持 `disable-model-invocation`）的技能应从模型目录移除。不要等模型选中后才拦截。没有可用技能时，连同目录和相关行为说明一起省略。

## 第四步：激活技能

### 模型选择

通常让模型依据请求与描述判断相关性。可以让它用标准读文件工具打开目录中的路径，也可注册 `activate_skill` 等工具，按名称取回指令。专用工具能控制是否返回前置元数据、包装内容、列出附带资料、检查权限、请求同意并记录激活事件。把名称参数限制在有效技能集合中。

### 用户显式指定

宿主也可拦截 `/skill-name` 或 `$skill-name` 等命令或提及语法，直接查找并注入技能内容，省去模型自行发起激活的步骤。输入时显示候选列表能帮助用户发现技能。语法由客户端决定。

### 返回内容与结构

直接读文件通常会带上 YAML。专用工具也可去掉元数据，只返回正文。两种方式都可行。用标记包装内容能让模型区分技能与对话，方便宿主压缩上下文时识别，也能展示可用资源而无需全部读入。

```xml
<skill_content name="pdf-processing">
# PDF Processing

## When to use this skill
Use this skill when the user needs to work with PDF files...

[rest of SKILL.md body]

Skill directory: /home/user/.agents/skills/pdf-processing
Relative paths in this skill are relative to the skill directory.

<skill_resources>
  <file>scripts/extract.py</file>
  <file>scripts/merge.py</file>
  <file>references/pdf-spec-summary.md</file>
</skill_resources>
</skill_content>
```

可在正文旁列出辅助文件。目录很大时限制条目数，并说明清单可能不完整。如果客户端有文件访问控制，为已获授权的技能目录配置相应的读取许可，确保主文件和引用资料可访问。

## 第五步：管理长期上下文

### 避免压缩时丢失指令

窗口满时，宿主可能截断或总结旧消息。把技能工具的输出标记为受保护，或识别上面的结构化标签，压缩时保留仍然需要的指令。

### 避免重复激活

记录本会话已激活的技能。再次请求相同技能时，若原指令仍在上下文中，可提示已经加载，避免重复注入。

### 可选的子智能体委派

部分客户端支持在独立子会话中加载技能、完成任务，再把摘要返回主会话。复杂工作流需要专注执行或会产生大量中间内容时，这样能减少主会话的负担。
