# 编写技能的最佳实践

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/skill-creation/best-practices.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 从真实经验开始

直接让大模型凭空写技能，往往只能得到它原本就知道的通用建议。关键在于把具体领域的经验交给创建者。

**从实操中提取**。和智能体一起完成一次真实任务，过程中补充背景、纠正偏差、说明偏好。完成后回看有效的步骤及其顺序、你做的纠正（例如换用某个库）、输入输出格式，以及智能体原本不了解的项目事实、惯例和限制。

**从项目资料中归纳**。已有成体系的知识时，可以交给模型综合整理。内部文档、操作手册、风格指南、API 规范、数据模式与配置都很有用。评审意见和工单能体现重复出现的问题与评审者的期待。版本历史尤其是修复补丁能反映真正发生的变化。别遗漏实际故障和解决方法。

## 用实际运行结果改进

把初稿用到真实任务中，再将结果反馈给编写者。即使只做一次「执行、修订」也常能改善质量，复杂领域可以多轮迭代。查看执行轨迹，找出无效操作、反复出错或误解指令的地方。系统的测试方法见[评估技能](./evaluating-skills.md)。

## 节省上下文

激活时，完整正文与对话、其他指令和工具结果共用上下文窗口。

### 补齐智能体缺少的知识

优先写项目约定、领域知识和不易猜出的限制。下面两段对比了介绍 PDF 常识和直接说明提取方法的差别。

````markdown
<!-- Too verbose — the agent already knows what PDFs are -->
## Extract PDF text

PDF (Portable Document Format) files are a common file format that contains
text, images, and other content. To extract text from a PDF, you'll need to
use a library. pdfplumber is recommended because it handles most cases well.

<!-- Better — jumps straight to what the agent wouldn't know on its own -->
## Extract PDF text

Use pdfplumber for text extraction. For scanned documents, fall back to
pdf2image with pytesseract.

```python
import pdfplumber

with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```
````

逐条问自己，去掉这句后智能体会做错吗？如果不会，可以删掉。

### 保持职责完整，细节适中

像设计函数一样，围绕一个完整能力组织内容。范围过大时难以判断相关性，拆得太细又要频繁切换。面面俱到会淹没关键信息，过于简略则无法引导执行。根据实际测试决定详略。

按[格式规范](./specification.md)建议，主文件控制在 500 行以内。详细参考材料单独存放，并说明加载条件，例如「API 返回错误时阅读 `references/api-errors.md`」。单列文件名没有传递这个判断条件。

## 控制到什么程度

### 按出错代价决定写多细

有多种有效方法、允许结果存在差异时，给智能体判断空间。例如代码评审可以规定检查方向。

```markdown
## Code review process

1. Check all database queries for SQL injection (use parameterized queries)
2. Verify authentication checks on every endpoint
3. Look for race conditions in concurrent code paths
4. Confirm error messages don't leak internal details
```

容易出错、要求一致或必须按顺序操作时，明确限制步骤，例如数据库迁移。

````markdown
## Database migration

Run exactly this sequence:

```bash
python scripts/migrate.py --verify --backup
```

Do not modify the command or add additional flags.
````

一个技能可以同时包含这两类步骤，应分别判断。

### 给出默认方案

多种工具都能完成任务时，选一个默认方案，简述何时切换，减少不必要的选择。

````markdown
<!-- Too many options -->
You can use pypdf, pdfplumber, PyMuPDF, or pdf2image...

<!-- Clear default with escape hatch -->
Use pdfplumber for text extraction:

```python
import pdfplumber
```

For scanned PDFs requiring OCR, use pdf2image with pytesseract instead.
````

### 讲清解决过程

教会智能体如何处理一类问题。下面两段分别给出某一次任务的答案和可迁移的处理流程。确实需要一致的输出格式时，仍然可以规定细节。

```markdown
<!-- Specific answer — only useful for this exact task -->
Join the `orders` table to `customers` on `customer_id`, filter where
`region = 'EMEA'`, and sum the `amount` column.

<!-- Reusable method — works for any analytical query -->
1. Read the schema from `references/schema.yaml` to find relevant tables
2. Join tables using the `_id` foreign key convention
3. Apply any filters from the user's request as WHERE clauses
4. Aggregate numeric columns as needed and format as a markdown table
```

## 有效的指令写法

按需选择以下方法。

### 易错点

把本环境中违背通常直觉的事实直接放进主文件，让智能体遇到问题之前就能看到。每当你不得不纠正一次错误，就把经验补进来。

````markdown
## Gotchas

- The `users` table uses soft deletes. Queries must include
  `WHERE deleted_at IS NULL` or results will include deactivated accounts.
- The user ID is `user_id` in the database, `uid` in the auth service,
  and `accountId` in the billing API. All three refer to the same value.
- The `/health` endpoint returns 200 as long as the web server is running,
  even if the database connection is down. Use `/ready` to check full
  service health.
````

### 输出模板

需要特定格式时，提供可套用的模板比纯文字描述更可靠。

````markdown
## Report structure

Use this template, adapting sections as needed for the specific analysis:

```markdown
# [Analysis Title]

## Executive summary
[One-paragraph overview of key findings]

## Key findings
- Finding 1 with supporting data
- Finding 2 with supporting data

## Recommendations
1. Specific actionable recommendation
2. Specific actionable recommendation
```
````

### 多步检查清单

用显式清单记录进度，尤其适合步骤存在依赖、容易遗漏的任务。

```markdown
## Form processing workflow

Progress:
- [ ] Step 1: Analyze the form (run `scripts/analyze_form.py`)
- [ ] Step 2: Create field mapping (edit `fields.json`)
- [ ] Step 3: Validate mapping (run `scripts/validate_fields.py`)
- [ ] Step 4: Fill the form (run `scripts/fill_form.py`)
- [ ] Step 5: Verify output (run `scripts/verify_output.py`)
```

### 验证循环

完成一步就运行校验，发现问题先修复再复查，通过后继续。也可以让智能体对照参考文档逐项检查。

```markdown
## Editing workflow

1. Make your edits
2. Run validation: `python scripts/validate.py output/`
3. If validation fails:
   - Review the error message
   - Fix the issues
   - Run validation again
4. Only proceed when validation passes
```

### 制订计划、验证、执行

批量操作或破坏性操作先生成结构化中间计划，通过检查后再执行。

```markdown
## PDF form filling

1. Extract form fields: `python scripts/analyze_form.py input.pdf` → `form_fields.json`
   (lists every field name, type, and whether it's required)
2. Create `field_values.json` mapping each field name to its intended value
3. Validate: `python scripts/validate_fields.py form_fields.json field_values.json`
   (checks that every field name exists in the form, types are compatible, and
   required fields aren't missing)
4. If validation fails, revise `field_values.json` and re-validate
5. Fill the form: `python scripts/fill_form.py input.pdf field_values.json output.pdf`
```

关键是第三步。脚本先把 `field_values.json` 和实际表单字段对照，让错误在写入前暴露。

### 附带可复用脚本

对比多次执行轨迹。如果智能体每次都重新编写相似代码，把这部分提取成经过测试的脚本，随技能分发。详见[使用脚本](./using-scripts.md)。

下一步分别检查[输出质量](./evaluating-skills.md)与[能否在正确的请求上激活](./optimizing-descriptions.md)。
