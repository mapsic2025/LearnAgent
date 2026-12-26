# Agent Skills 格式规范

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/specification.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 目录结构

一个技能目录至少应包含 `SKILL.md` 文件。

```
skill-name/
├── SKILL.md          # Required: metadata + instructions
├── scripts/          # Optional: executable code
├── references/       # Optional: documentation
├── assets/           # Optional: templates, resources
└── ...               # Any additional files or directories
```

## SKILL.md 格式

文件必须以 YAML 前置元数据（frontmatter）开头，后接 Markdown 正文。

| 字段 | 必填 | 约束 |
|---|---|---|
| `name` | 是 | 1–64 个字符，小写字母、数字和连字符 |
| `description` | 是 | 1–1024 个字符，说明用途和使用时机 |
| `license` | 否 | 许可名称或随附许可文件的引用 |
| `compatibility` | 否 | 1–500 个字符，说明环境要求 |
| `metadata` | 否 | 字符串键到字符串值的映射 |
| `allowed-tools` | 否 | 空格分隔的预批准工具字符串，实验性 |

最小示例与包含选填字段的示例如下。

```markdown SKILL.md
---
name: skill-name
description: A description of what this skill does and when to use it.
---
```

```markdown SKILL.md
---
name: pdf-processing
description: Extract PDF text, fill forms, merge files. Use when handling PDFs.
license: Apache-2.0
metadata:
  author: example-org
  version: "1.0"
---
```

### name

必须与父目录同名。只允许 Unicode 小写字母和数字（原文示例为 `a-z`、`0-9`）以及连字符 `-`。不得以连字符开头或结尾，也不得有连续连字符 `--`。

合法示例

```yaml
name: pdf-processing
```

```yaml
name: data-analysis
```

```yaml
name: code-review
```

以下示例分别包含大写字母、开头的连字符和连续连字符，均不合法。

```yaml
name: PDF-Processing  # uppercase not allowed
```

```yaml
name: -pdf  # cannot start with hyphen
```

```yaml
name: pdf--processing  # consecutive hyphens not allowed
```

### description

描述不得为空，应同时说明技能能做什么、何时使用，并加入帮助智能体识别相关任务的具体关键词。比较下面两例，前者列出提取表格、填表、合并文件等操作和使用场景，后者只说能帮忙处理 PDF。

```yaml
description: Extracts text and tables from PDF files, fills PDF forms, and merges multiple PDFs. Use when working with PDF documents or when the user mentions PDFs, forms, or document extraction.
```

```yaml
description: Helps with PDFs.
```

### license

指定技能适用的许可证。建议简短，可填写许可名称或附带文件名。

```yaml
license: Proprietary. LICENSE.txt has complete terms
```

### compatibility

仅在有特定环境要求时填写。可说明目标产品、系统软件包、网络需求等。多数技能用不到它。

```yaml
compatibility: Designed for Claude Code (or similar products)
```

```yaml
compatibility: Requires git, docker, jq, and access to the internet
```

```yaml
compatibility: Requires Python 3.14+ and uv
```

### metadata

供客户端存储规范尚未定义的附加属性。建议让键名具有足够辨识度，避免意外冲突。

```yaml
metadata:
  author: example-org
  version: "1.0"
```

### allowed-tools

用空格分隔预先批准运行的工具。此字段尚处于实验阶段，不同智能体的支持情况可能不同。

```yaml
allowed-tools: Bash(git:*) Bash(jq:*) Read
```

### 正文

Markdown 正文包含技能指令，格式不限，以有效完成任务为准。建议包含分步说明、输入输出示例和常见边界情况。激活时会加载整个文件，较长的内容可以拆到引用文件中。

## 可选目录

除了必需的 `SKILL.md`，还可以包含任意文件和目录。以下仅是常见内容的组织建议。

- `scripts/` 存放可执行代码。脚本应能独立运行或清楚列出依赖，错误信息要有帮助，妥善处理边界情况。支持语言取决于客户端，常见的有 Python、Bash 和 JavaScript。
- `references/` 存放按需阅读的文档，如技术参考 `REFERENCE.md`、表单模板或结构化格式 `FORMS.md`、领域资料 `finance.md` 和 `legal.md`。让每个文件聚焦单一主题，减少上下文用量。
- `assets/` 存放静态资源，如文档和配置模板、图示、示例图片、查找表和数据模式。

## 渐进式披露

1. **元数据**。启动时加载所有技能的名称和描述，每个约 100 个 token。
2. **指令**。激活时加载完整正文，建议少于 5,000 个 token。主文件建议控制在 500 行以内，详细资料另存。
3. **资源**。需要时才读取脚本、参考资料和素材。

## 文件引用

使用相对技能根目录的路径。从主文件直接引用，尽量只跳一层，避免深层引用链。

```markdown SKILL.md
See [the reference guide](references/REFERENCE.md) for details.

Run the extraction script:
scripts/extract.py
```

## 校验

使用官方 [skills-ref](https://github.com/agentskills/agentskills/tree/main/skills-ref) 参考库检查前置元数据是否合法、命名是否符合约定。

```bash
skills-ref validate ./my-skill
```
