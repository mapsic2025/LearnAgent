# 如何评估技能的输出质量

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/skill-creation/evaluating-skills.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

一次提示看起来有效，怎样知道能否稳定复现？用相同输入做对照实验，衡量技能带来的质量变化和成本。

## 设计测试用例

每条用例有三部分。提示词模拟真实用户消息，预期输出用人能读懂的语言说明何谓成功，如有必要再附上输入文件。把用例放在技能目录的 `evals/evals.json` 中。

```json evals/evals.json
{
  "skill_name": "csv-analyzer",
  "evals": [
    {
      "id": 1,
      "prompt": "I have a CSV of monthly sales data in data/sales_2025.csv. Can you find the top 3 months by revenue and make a bar chart?",
      "expected_output": "A bar chart image showing the top 3 months by revenue, with labeled axes and values.",
      "files": ["evals/files/sales_2025.csv"]
    },
    {
      "id": 2,
      "prompt": "there's a csv in my downloads called customers.csv, some rows have missing emails — can you clean it up and tell me how many were missing?",
      "expected_output": "A cleaned CSV with missing emails handled, plus a count of how many were missing.",
      "files": ["evals/files/customers.csv"]
    }
  ]
}
```

先写 2–3 条，看到首轮结果后再投入更多精力。改变措辞、正式程度和细节量，至少包含一条边界情况。加入真实的路径、列名和个人背景。先写清需求和期望，具体的通过条件可以稍后补充。

## 运行评估

每个用例都要在启用技能和未启用技能时分别运行一次，这样才知道智能体原本能做到什么。

### 工作区

在技能目录旁建立结果工作区，逐轮保留结果。通常手工维护的是 `evals/evals.json`，评分、耗时和汇总文件则由评估过程产生。

```
csv-analyzer/
├── SKILL.md
└── evals/
    └── evals.json
csv-analyzer-workspace/
└── iteration-1/
    ├── eval-top-months-chart/
    │   ├── with_skill/
    │   │   ├── outputs/       # Files produced by the run
    │   │   ├── timing.json    # Tokens and duration
    │   │   └── grading.json   # Assertion results
    │   └── without_skill/
    │       ├── outputs/
    │       ├── timing.json
    │       └── grading.json
    ├── eval-clean-missing-emails/
    │   ├── with_skill/
    │   │   ├── outputs/
    │   │   ├── timing.json
    │   │   └── grading.json
    │   └── without_skill/
    │       ├── outputs/
    │       ├── timing.json
    │       └── grading.json
    └── benchmark.json         # Aggregated statistics
```

### 启动运行

每次使用干净的上下文，避免前一次的状态影响结果。可以在独立会话或子智能体中运行。给出技能路径、测试提示、输入文件及输出目录。

```
Execute this task:
- Skill path: /path/to/csv-analyzer
- Task: I have a CSV of monthly sales data in data/sales_2025.csv.
  Can you find the top 3 months by revenue and make a bar chart?
- Input files: evals/files/sales_2025.csv
- Save outputs to: csv-analyzer-workspace/iteration-1/eval-top-months-chart/with_skill/outputs/
```

基线组去掉技能路径，使用相同提示，输出到 `without_skill`。改进已有技能时，先保存上一版快照，用旧版作基线。

### 记录耗时

记录每次运行的 token 总数与耗时，便于比较代价。以 Claude Code 为例，子任务完成通知会给出统计，收到时就保存到 `timing.json`。

```json timing.json
{
  "total_tokens": 84852,
  "duration_ms": 23332
}
```

## 编写断言

断言是对结果的可验证陈述。看到首轮输出后，为各用例补充断言。

| 适合自动检查 | 原因 |
|---|---|
| 输出文件是合法 JSON | 可以解析验证 |
| 柱状图有坐标轴标签 | 具体且可观察 |
| 报告至少有三条建议 | 可以计数 |

「输出很好」太含糊。要求逐字使用「Total Revenue: $X」又过于脆弱，可能误判等价表达。文风、视觉设计和整体实用性可留给人判断。

```json evals/evals.json highlight={9-14}
{
  "skill_name": "csv-analyzer",
  "evals": [
    {
      "id": 1,
      "prompt": "I have a CSV of monthly sales data in data/sales_2025.csv. Can you find the top 3 months by revenue and make a bar chart?",
      "expected_output": "A bar chart image showing the top 3 months by revenue, with labeled axes and values.",
      "files": ["evals/files/sales_2025.csv"],
      "assertions": [
        "The output includes a bar chart image file",
        "The chart shows exactly 3 months",
        "Both axes are labeled",
        "The chart title or caption mentions revenue"
      ]
    }
  ]
}
```

## 评分

对照实际产物为每条断言记录通过或失败，并写下证据。可以把产物和断言交给模型逐项判断，确定性检查尽量用程序完成。

```json grading.json
{
  "assertion_results": [
    {
      "text": "The output includes a bar chart image file",
      "passed": true,
      "evidence": "Found chart.png (45KB) in outputs directory"
    },
    {
      "text": "The chart shows exactly 3 months",
      "passed": true,
      "evidence": "Chart displays bars for March, July, and November"
    },
    {
      "text": "Both axes are labeled",
      "passed": false,
      "evidence": "Y-axis is labeled 'Revenue ($)' but X-axis has no label"
    },
    {
      "text": "The chart title or caption mentions revenue",
      "passed": true,
      "evidence": "Chart title reads 'Top 3 Months by Revenue'"
    }
  ],
  "summary": {
    "passed": 3,
    "failed": 1,
    "total": 4,
    "pass_rate": 0.75
  }
}
```

判通过需要具体证据。检查时也要审视断言本身，注意它是否真的能区分质量。比较两个版本时可匿名展示两组产物，让评审者在不知道版本的情况下盲评。

## 汇总结果

一轮全部评分完成后，按配置汇总通过率、耗时和 token 用量。

```json benchmark.json
{
  "run_summary": {
    "with_skill": {
      "pass_rate": { "mean": 0.83, "stddev": 0.06 },
      "time_seconds": { "mean": 45.0, "stddev": 12.0 },
      "tokens": { "mean": 3800, "stddev": 400 }
    },
    "without_skill": {
      "pass_rate": { "mean": 0.33, "stddev": 0.10 },
      "time_seconds": { "mean": 32.0, "stddev": 8.0 },
      "tokens": { "mean": 2100, "stddev": 300 }
    },
    "delta": {
      "pass_rate": 0.50,
      "time_seconds": 13.0,
      "tokens": 1700
    }
  }
}
```

`delta` 体现质量收益及额外代价。每个用例重复运行多次时，标准差 `stddev` 才有意义。早期每组只运行一次，可先看原始记录。

## 从结果中找规律

- 两组总能通过的断言区分度低，可以删除或替换。
- 两组总失败时，检查要求是否合理、输入是否充分，或任务是否超出现有能力。
- 只有启用技能才通过的项目，最能体现技能贡献。
- 相同输入时好时坏，检查指令是否有歧义，把关键步骤说得更明确。
- 留意耗时和用量异常值。某次耗时达到其他用例的三倍时，回看执行记录。

## 请人审阅

断言只能覆盖事先想到的检查点。请人检查实际输出，逐例记录反馈，存入工作区。

```json feedback.json
{
  "eval-top-months-chart": "The chart is missing axis labels and the months are in alphabetical order instead of chronological.",
  "eval-clean-missing-emails": ""
}
```

「图表缺少坐标轴标签」能指导修改，「不好看」则很难落实。没有意见时可以留空。

## 迭代技能

失败断言揭示遗漏或含糊的步骤，人工反馈能指出选错方法、整体质量不足等问题，执行轨迹帮助解释智能体为什么忽略某条指令。把三者和当前主文件一起交给模型分析。

修改要能推广到其他问题。删去无效规则，解释某条限制防范什么错误。若每次运行都重新编写相似辅助程序，就把脚本随技能分发。

1. 让模型结合评估信号和当前 `SKILL.md` 提出修改。
2. 审查并应用修改。
3. 在新的 `iteration-<N+1>/` 下重跑全部用例。
4. 评分并汇总新结果。
5. 由人复核，再决定是否继续。

结果令人满意、反馈持续为空或改进趋于停滞时可以结束。可参考 [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) 的实现。
