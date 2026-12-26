# 快速入门：让智能体掷骰子

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/skill-creation/quickstart.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

本教程让智能体借助随机数生成器掷骰子。准备安装了 [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) 的 [VS Code](https://code.visualstudio.com/)。Agent Skills 是开放格式，这个技能也可用于 Claude Code 和 OpenAI Codex 等兼容产品。

## 创建技能

技能是含有 `SKILL.md` 的文件夹。VS Code 默认会查找 `.agents/skills/`。在项目根目录下新建 `.agents/skills/roll-dice/SKILL.md`，填入下面的内容。

````markdown .agents/skills/roll-dice/SKILL.md
---
name: roll-dice
description: Roll dice using a random number generator. Use when asked to roll a die (d6, d20, etc.), roll dice, or generate a random dice roll.
---

To roll a die, use the following command that generates a random number from 1
to the given number of sides:

```bash
echo $((RANDOM % <sides> + 1))
```

```powershell
Get-Random -Minimum 1 -Maximum (<sides> + 1)
```

Replace `<sides>` with the number of sides on the die (e.g., 6 for a standard
die, 20 for a d20).
````

整个文件不到 20 行。`name` 是简短标识，必须和文件夹同名。`description` 说明何时使用，供智能体判断是否激活。正文是在激活后执行的指令。这里要求用终端命令生成随机数，把 `<sides>` 换成用户要求的面数，如普通骰子的 6 或 d20 的 20。

## 试一试

1. 用 VS Code 打开项目，再打开 Copilot Chat 面板。
2. 在面板底部的模式菜单中选择 **Agent**。
3. 输入 `/skills`，确认列表中有 `roll-dice`。若找不到，检查文件相对项目根目录的位置。
4. 输入「Roll a d20」（掷一次二十面骰子）。

智能体应该激活该技能。若请求运行终端命令，核对后允许执行。结果应为 1 到 20 之间的随机整数。不同模型使用工具的可靠性有差异。如果模型直接给出数字，没运行命令，可在下拉列表中换一个模型再试。

## 背后发生了什么

会话启动时，智能体扫描默认目录，发现技能，只读名称和描述。收到掷骰请求后，描述匹配，完整正文才进入上下文。执行时，它按用户要求调整命令里的面数。这就是渐进式披露，无需预先加载所有指令。

接下来可学习[如何界定技能范围](./best-practices.md)、[优化触发描述](./optimizing-descriptions.md)、查阅[规范](./specification.md)或浏览 [GitHub 示例](https://github.com/anthropics/skills)。
