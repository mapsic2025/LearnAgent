# 在技能中使用脚本

> [Agent Skills 官方原文](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/docs/skill-creation/using-scripts.mdx) · LearnAgent 中文编译 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

技能可以指示智能体运行 shell 命令，也可以在 `scripts/` 中附带可复用的脚本。先看现成工具能否完成任务。

## 一次性命令

已有合适的软件包时，直接在主文件中给出调用方式即可。

### Python

[uvx](https://docs.astral.sh/uv/guides/tools/) 在隔离环境中运行 Python 包，充分利用缓存，再次运行很快。它需要另行安装。

```bash
uvx ruff@0.8.0 check .
uvx black@24.10.0 .
```

[pipx](https://pipx.pypa.io/) 也提供隔离环境，是成熟的替代方案，需通过系统包管理器等安装。

```bash
pipx run 'black==24.10.0' .
pipx run 'ruff==0.8.0' check .
```

### JavaScript 和 TypeScript

[npx](https://docs.npmjs.com/cli/commands/npx) 随 Node.js 的 npm 提供，按需下载、运行和缓存软件包。用 `包名@版本` 固定依赖。

```bash
npx eslint@9 --fix .
npx create-vite@6 my-app
```

[bunx](https://bun.sh/docs/cli/bunx) 随 Bun 提供，适合用 Bun 的环境，可替代 npx。

```bash
bunx eslint@9 --fix .
bunx create-vite@6 my-app
```

[deno run](https://docs.deno.com/runtime/reference/cli/run/) 能直接运行 URL 或包标识符指定的脚本。文件和网络操作需要 `--allow-read` 等权限参数。用 `--` 隔开运行时和工具自己的参数。

```bash
deno run npm:create-vite@6 my-app
deno run --allow-read npm:eslint@9 -- --fix .
```

### Go

[go run](https://pkg.go.dev/cmd/go#hdr-Compile_and_run_Go_program) 直接编译并运行 Go 包，无需额外工具。明确指定版本或 `@latest`。

```bash
go run golang.org/x/tools/cmd/goimports@v0.28.0 .
go run github.com/golangci/golangci-lint/cmd/golangci-lint@v1.62.0 run
```

为了复现结果，优先固定版本，例如 `npx eslint@9.0.0`。在主文件中写明「需要 Node.js 18+」等前提。调用现有工具、只传几个参数时用单条命令即可，复杂逻辑应移入脚本。

## 在主文件里引用脚本

使用相对技能根目录的路径。先列出脚本让智能体知道有哪些工具。

```markdown SKILL.md
## Available scripts

- **`scripts/validate.sh`** — Validates configuration files
- **`scripts/process.py`** — Processes input data
```

再说明什么时候运行。

````markdown SKILL.md
## Workflow

1. Run the validation script:
   ```bash
   bash scripts/validate.sh "$INPUT_FILE"
   ```

2. Process the results:
   ```bash
   python3 scripts/process.py --input results.json
   ```
````

即使指令写在 `references/*.md`，脚本路径也从技能根目录解析。

## 自包含脚本

把可重用逻辑放进 `scripts/`，在脚本内声明依赖，减少运行前的环境准备。

### Python 与 PEP 723

[PEP 723](https://peps.python.org/pep-0723/) 规定了脚本内元数据的写法。

```python scripts/extract.py
# /// script
# dependencies = [
#   "beautifulsoup4",
# ]
# ///

from bs4 import BeautifulSoup

html = '<html><body><h1>Welcome</h1><p class="info">This is a test.</p></body></html>'
print(BeautifulSoup(html, "html.parser").select_one("p.info").get_text())
```

推荐用 [uv](https://docs.astral.sh/uv/) 运行。

```bash
uv run scripts/extract.py
```

`uv run` 创建隔离环境、安装声明的依赖并运行脚本。用 [PEP 508](https://peps.python.org/pep-0508/) 版本说明符限制包版本，`requires-python` 约束解释器，`uv lock --script` 生成锁文件以便复现。

### Deno

用 `npm:` 导入 npm 包，用 `jsr:` 导入 Deno 原生包。

```typescript scripts/extract.ts
#!/usr/bin/env -S deno run

import * as cheerio from "npm:cheerio@1.0.0";

const html = `<html><body><h1>Welcome</h1><p class="info">This is a test.</p></body></html>`;
const $ = cheerio.load(html);
console.log($("p.info").text());
```

```bash
deno run scripts/extract.ts
```

`@1.0.0` 是精确版本，`@^1.0.0` 表示兼容范围。依赖全局缓存，可用 `--reload` 强制重取。依赖 node-gyp 的原生扩展可能无法工作，优先选有预编译产物的包。

### Bun

找不到 `node_modules` 时，Bun 会在运行时安装缺失的包，直接在导入语句中固定版本。

```typescript scripts/extract.ts
#!/usr/bin/env bun

import * as cheerio from "cheerio@1.0.0";

const html = `<html><body><h1>Welcome</h1><p class="info">This is a test.</p></body></html>`;
const $ = cheerio.load(html);
console.log($("p.info").text());
```

```bash
bun run scripts/extract.ts
```

无需 `package.json`，原生支持 TypeScript，首次下载后全局缓存。当前目录或祖先目录已存在 `node_modules` 时，自动安装会关闭，改用常规解析机制。

### Ruby

Ruby 2.6 起内置 Bundler。用 `bundler/inline` 声明 gem。

```ruby scripts/extract.rb
require 'bundler/inline'

gemfile do
  source 'https://rubygems.org'
  gem 'nokogiri'
end

html = '<html><body><h1>Welcome</h1><p class="info">This is a test.</p></body></html>'
doc = Nokogiri::HTML(html)
puts doc.at_css('p.info').text
```

```bash
ruby scripts/extract.rb
```

没有锁文件，应明确指定版本，例如 `gem 'nokogiri', '~> 1.16'`。注意工作目录的 `Gemfile` 和环境变量 `BUNDLE_GEMFILE` 可能干扰执行。

## 为智能体设计脚本

智能体靠标准输出和标准错误决定下一步。请让接口在非交互式 shell 中也能正常工作。

### 避免交互提示

等待键盘输入会使执行挂起。通过命令行参数、环境变量或标准输入接收数据。

```
# Bad: hangs waiting for input
$ python scripts/deploy.py
Target environment: _

# Good: clear error with guidance
$ python scripts/deploy.py
Error: --env is required. Options: development, staging, production.
Usage: python scripts/deploy.py --env staging --tag v1.2.3
```

### 提供简明的帮助

`--help` 是智能体了解接口的主要方式。包含简介、参数说明和示例即可，过长的输出会占用上下文。

```
Usage: scripts/process.py [OPTIONS] INPUT_FILE

Process input data and produce a summary report.

Options:
  --format FORMAT    Output format: json, csv, table (default: json)
  --output FILE      Write output to FILE instead of stdout
  --verbose          Print progress to stderr

Examples:
  scripts/process.py data.csv
  scripts/process.py --format csv --output report.csv data.csv
```

### 让错误信息能指导下一次尝试

指出错误的输入、允许的格式及修正方法。单写「输入无效」无法指导修复。

```
Error: --format must be one of: json, csv, table.
       Received: "xml"
```

### 输出结构化数据

优先用 JSON、CSV 或 TSV，方便程序处理。结构化结果写到 stdout，进度、警告和诊断写到 stderr。

```
# Whitespace-aligned — hard to parse programmatically
NAME          STATUS    CREATED
my-service    running   2025-01-15

# Delimited — unambiguous field boundaries
{"name": "my-service", "status": "running", "created": "2025-01-15"}
```

### 其他注意事项

- **幂等**。智能体可能重试，优先采用「不存在才创建」。
- **输入约束**。用枚举和明确规则拒绝歧义输入，并解释原因。
- **预演**。有状态或破坏性操作提供 `--dry-run`，先查看影响。
- **退出码**。区分找不到目标、参数错误等失败原因并记录含义。
- **安全默认值**。考虑对破坏性操作要求显式确认参数。
- **输出规模**。客户端可能截断长输出，可提供分页、筛选或摘要，并告知如何获取其余数据。
