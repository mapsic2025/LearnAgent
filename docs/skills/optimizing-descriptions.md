# 如何优化技能描述

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/skill-creation/optimizing-descriptions.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

只有被激活的技能才能发挥作用。本篇测试 `SKILL.md` 前置元数据中的 `description` 能否让智能体在适当的请求上选择技能。

## 触发原理

按[渐进式披露](./specification.md)的设计，选择技能之前，模型通常只有名称和描述可看。若描述含糊，正文写得再好也可能用不上。模型常在任务需要额外知识或多步操作时才查阅技能，简单问题可能直接回答。

## 写出有效的描述

用指令式措辞明确告诉智能体何时使用。围绕用户想完成的事情写，少讲内部实现。主动列出适用场景，避免遗漏用户不熟悉专业术语时的说法。保持简短，通常几句话到一小段即可。

## 设计触发测试

准备约 20 条真实风格的请求，预先标记期望。应触发和不应触发各 8–10 条。

```json eval_queries.json
[
  { "query": "I've got a spreadsheet in ~/data/q4_results.xlsx with revenue in col C and expenses in col D — can you add a profit margin column and highlight anything under 10%?", "should_trigger": true },
  { "query": "whats the quickest way to convert this json file to yaml", "should_trigger": false }
]
```

### 应触发

混合正式、口语、缩写和错别字。既有「分析这个 CSV」这样的直接表述，也有只暗示目标的间接请求。改变细节量、步骤数量和决策复杂度。最有价值的是技能确实能帮忙、但关联不明显的请求。

### 不应触发

优先选择共享关键词但意图不同的相邻任务。测试 CSV 分析技能时，写斐波那契函数或查天气都太容易区分。以下两例更能检验边界。

- 「帮我修改 Excel 预算表里的公式。」提到了表格，实际需要编辑公式。
- 「写个 Python 脚本，读 CSV 并逐行导入 PostgreSQL。」提到了 CSV，目标是实现导入。

为了贴近实际，可加入 `~/Downloads/report_final_v2.xlsx` 这样的路径、「经理让我……」等背景、具体列名、公司、数值、简称和偶尔的拼写错误。

## 测试是否触发

安装技能后逐条发送请求。通过执行日志、工具调用历史或客户端事件检查技能是否真正被调用。`should_trigger` 为真时应调用，为假时应跳过。两种预期都满足才表明边界正确。

### 重复运行

模型行为有随机性。对每条请求运行多次，用触发次数除以运行次数得到触发率。可从 0.5 的阈值开始，正例应高于阈值，负例应低于阈值。20 条各执行 3 次就是 60 次调用，适合脚本化。下面使用 Claude Code 的 JSON 输出，其他客户端请替换检测逻辑。

```bash
#!/bin/bash
QUERIES_FILE="${1:?Usage: $0 <queries.json>}"
SKILL_NAME="my-skill"
RUNS=3

# This example uses Claude Code's JSON output to check for Skill tool calls.
# Replace this function with detection logic for your agent client.
# Should return 0 (success) if the skill was invoked, 1 otherwise.
check_triggered() {
  local query="$1"
  claude -p "$query" --output-format json 2>/dev/null \
    | jq -e --arg skill "$SKILL_NAME" \
      'any(.messages[].content[]; .type == "tool_use" and .name == "Skill" and .input.skill == $skill)' \
      > /dev/null 2>&1
}

count=$(jq length "$QUERIES_FILE")
for i in $(seq 0 $((count - 1))); do
  query=$(jq -r ".[$i].query" "$QUERIES_FILE")
  should_trigger=$(jq -r ".[$i].should_trigger" "$QUERIES_FILE")
  triggers=0

  for run in $(seq 1 $RUNS); do
    check_triggered "$query" && triggers=$((triggers + 1))
  done

  jq -n \
    --arg query "$query" \
    --argjson should_trigger "$should_trigger" \
    --argjson triggers "$triggers" \
    --argjson runs "$RUNS" \
    '{query: $query, should_trigger: $should_trigger, triggers: $triggers, runs: $runs, trigger_rate: ($triggers / $runs)}'
done | jq -s '.'
```

如果客户端支持，一旦能确定是否触发即可提前结束，节约时间和费用。

## 划分训练集与验证集

针对全部问题反复修订会让描述过度贴合这批样本。用约 60% 的请求识别失败、指导修改，余下约 40% 仅用于验证效果。两组保持相近的正负例比例。使用脚本时可拆成两个查询文件分别运行。

## 优化循环

1. 用当前描述评估两组请求，记录初始结果。
2. 仅分析训练集中的漏触发和误触发。即使交给模型修改，也只提供训练集的失败案例。
3. 漏触发时扩大对意图的覆盖，误触发时界定适用范围。归纳任务类别，避免逐个粘贴失败样本的关键词。如果多轮停滞，可换一种表达结构。描述不得超过 1,024 个字符。
4. 重复前三步，直到训练集全部通过或改进不再明显。
5. 按验证集通过率选择最佳版本，未必是最后一次。

通常五轮就够了。如果没有改善，应重新审视测试问题和技能边界。可参考 [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator)。

## 应用结果

更新 `SKILL.md` 的 `description`，复核长度，再手动用几条提示做快速验证。对照下面的前后版本，改写后明确了统计汇总等任务，也给出了用户可能使用的说法。

```yaml
# Before
description: Process CSV files.

# After
description: >
  Analyze CSV and tabular data files — compute summary statistics,
  add derived columns, generate charts, and clean messy data. Use this
  skill when the user has a CSV, TSV, or Excel file and wants to
  explore, transform, or visualize the data, even if they don't
  explicitly mention "CSV" or "analysis."
```

能可靠触发之后，再[评估输出质量](./evaluating-skills.md)。
