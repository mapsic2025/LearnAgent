---
title: "生成命令行工具"
editLink: false
prev: false
next: false
outline: 2
---

# 生成命令行工具

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/generate-cli.mdx) · [中文站对照](https://fastmcp.cn/cli/generate-cli)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从任何服务器中打印出独立的 CLI MCP 脚手架</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scaffold a standalone typed CLI from any MCP server</p></details>

**引入版本**　3.0.0

<p v-pre><code>fastmcp list</code> 和 <code>fastmcp call</code> 是通用的——你总是从头就指定服务器，工具名称，以及参数。 <code>fastmcp generate-cli</code> 更进一步：它连接到服务器，读取其工具的图案，并写出一个独立的 Python 脚本，每个工具都是一个合适的子命令，上面有打过的参数，帮助文字。 结果就是CLI 感觉为特定服务器手写。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp list</code> and <code>fastmcp call</code> are general-purpose — you always specify the server, the tool name, and the arguments from scratch. <code>fastmcp generate-cli</code> goes further: it connects to a server, reads its tool schemas, and writes a standalone Python script where every tool is a proper subcommand with typed flags and help text. The result is a CLI that feels hand-written for that specific server.</p></details>

<p v-pre>MCP 工具计划已经包含一个CLI框架需要的一切——参数名称，类型，描述，要求/可选状态，以及默认。 <code>generate-cli</code> 地图中进入百科全书命令，因此 JSON Schema 类型变为 Python 类型说明，描述变为 <code>--help</code> 文本，所需参数成为强制参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP tool schemas already contain everything a CLI framework needs — parameter names, types, descriptions, required/optional status, and defaults. <code>generate-cli</code> maps that into cyclopts commands, so JSON Schema types become Python type annotations, descriptions become <code>--help</code> text, and required parameters become mandatory flags.</p></details>

[cyclopts](https://cyclopts.readthedocs.io/)

## 生成脚本

<p v-pre>将命令指向任何服务器目标，它会写一个 CLI 脚本：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Point the command at any server target and it writes a CLI script:</p></details>

[命令行概览](/mcp/fastmcp/cli/overview)

`bash`

<pre v-pre><code>fastmcp generate-cli weather&#10;fastmcp generate-cli http://localhost:8000/mcp&#10;fastmcp generate-cli server.py my_weather_cli.py</code></pre>

<p v-pre>第二个位置参数设置输出路径(默认为 <code>cli.py</code> ). 如果文件已经存在，将通过 <code>-f</code> 覆盖：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The second positional argument sets the output path (defaults to <code>cli.py</code>). If the file already exists, pass <code>-f</code> to overwrite:</p></details>

`bash`

<pre v-pre><code>fastmcp generate-cli weather -f</code></pre>

## 得到什么，你得到什么

<p v-pre>生成的脚本是常规 Python 文件——可执行，可编辑，还有你的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated script is a regular Python file — executable, editable, and yours:</p></details>

`text`

<pre v-pre><code>$ python cli.py call-tool --help&#10;Usage: weather call-tool COMMAND&#10;&#10;Call a tool on the server&#10;&#10;╭─ Commands ──────────────────────────────────────────────────╮&#10;│ get_forecast  Get the weather forecast for a city.          │&#10;│ search_city   Search for a city by name.                    │&#10;╰─────────────────────────────────────────────────────────────╯</code></pre>

<p v-pre>每个工具都有直接从服务器的模式中提取帮助文本的输入参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each tool has typed parameters with help text pulled directly from the server's schema:</p></details>

`text`

<pre v-pre><code>$ python cli.py call-tool get_forecast --help&#10;Usage: weather call-tool get_forecast --city STR [OPTIONS]&#10;&#10;Get the weather forecast for a city.&#10;&#10;╭─ Parameters ────────────────────────────────────────────────╮&#10;│ *  --city  City name [required]                             │&#10;│    --days  Number of forecast days [default: 3]             │&#10;╰─────────────────────────────────────────────────────────────╯</code></pre>

<p v-pre>除了工具命令，脚本还包括通用的 MCP 操作—— <code>list-tools</code> , <code>list-resources</code> , <code>read-resource</code> , <code>list-prompts</code> ，以及 <code>get-prompt</code> ——这些都总是反映服务器的当前状态，即使工具自生成以来已经发生变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Beyond tool commands, the script includes generic MCP operations — <code>list-tools</code>, <code>list-resources</code>, <code>read-resource</code>, <code>list-prompts</code>, and <code>get-prompt</code> — that always reflect the server's current state, even if tools have changed since generation.</p></details>

## 参数处理

<p v-pre>参数名称被消化成CLI旗。 仅包含ASCII字母和数字以外的下划线或字符(如 <code>城市</code> )的名称使用 <code>--arg</code> . 拼接旗接收不同的拼写，显示于 <code>--help</code> 和生成的 <code>SKILL.md</code> ;调用仍然将原始参数名称发送到服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameter names are sanitized into CLI flags. Names containing only underscores or characters outside ASCII letters and digits (such as <code>城市</code>) use <code>--arg</code>. Colliding flags receive distinct spellings, shown in <code>--help</code> and the generated <code>SKILL.md</code>; calls still send the original parameter names to the server.</p></details>

<p v-pre>参数的映射基于其 JSON Schema 类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters are mapped based on their JSON Schema type:</p></details>

<p v-pre>简单类型 ( <code>string</code> , <code>integer</code> , <code>number</code> , <code>boolean</code> ) 成为打入的参数，类似 <code>str | None</code> 这样的可选字符串也一样：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Simple types (<code>string</code>, <code>integer</code>, <code>number</code>, <code>boolean</code>) become typed flags, as does an optional string such as <code>str | None</code>:</p></details>

`bash`

<pre v-pre><code>python cli.py call-tool get_forecast --city London --days 3</code></pre>

<p v-pre>简单类型的阵列成为可重复的参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Arrays of simple types become repeatable flags:</p></details>

`bash`

<pre v-pre><code>python cli.py call-tool tag_items --tags python --tags fastapi --tags mcp</code></pre>

<p v-pre>复杂类型(对象，嵌套阵列，以及 <code>bool | None</code> 或 <code>str | int</code> 等其他结合)接受JSON字符串。 <code>--help</code> 输出显示全程计划，这样你就知道要通过什么结构：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complex types (objects, nested arrays, and other unions such as <code>bool | None</code> or <code>str | int</code>) accept JSON strings. The <code>--help</code> output shows the full schema so you know what structure to pass:</p></details>

`bash`

<pre v-pre><code>python cli.py call-tool create_user \&#10;  --name John \&#10;  --metadata '{"role": "admin", "dept": "engineering"}'</code></pre>

<p v-pre>对于其计划允许 <code>null</code> 的JSON-encoded参数，通过 <code>--parameter null</code> 发送一个明确的无效值。 同样的效果在 Pydantic 的 <code>anyOf</code> 形式中对于一个可选字符串是有效的，这就是 FastMCP 如何描述 <code>str | None</code> . 它的参数也解码了一个JSON字符串，因此 <code>--parameter '"null"'</code> 发送文本本身 <code>null</code> . 选择参数的标志仍然不同，允许其默认适用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For JSON-encoded parameters whose schema permits <code>null</code>, pass <code>--parameter null</code> to send an explicit null value. The same works for an optional string in Pydantic's <code>anyOf</code> form, which is how FastMCP describes <code>str | None</code>. Its flag also decodes a JSON string, so <code>--parameter '"null"'</code> sends the text <code>null</code> itself. Omitting an optional flag remains distinct and allows its default to apply.</p></details>

## 特技探员

<p v-pre>除了CLI脚本， <code>generate-cli</code> 还写着一个 <code>SKILL.md</code> 文件——一种 Claude Code 代理技能，记录每个工具准确的引用语法，参数旗，类型，和描述。 一个特工可以立即接取CLI，而无需运行 <code>--help</code> 或实验旗名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alongside the CLI script, <code>generate-cli</code> writes a <code>SKILL.md</code> file — a Claude Code agent skill that documents every tool's exact invocation syntax, parameter flags, types, and descriptions. An agent can pick up the CLI immediately without running <code>--help</code> or experimenting with flag names.</p></details>

[Claude Code agent skill](https://code.claude.com/docs/en/skills)

<p v-pre>跳过技能生成：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To skip skill generation:</p></details>

`bash`

<pre v-pre><code>fastmcp generate-cli weather --no-skill</code></pre>

## 工作原理

<p v-pre>生成的脚本是一个*客户端*，而不是服务器——它在每个引用上连接到服务器，而不是捆绑它。 A <code>CLIENT_SPEC</code> 变量在顶端持有解析的传输(一个URL字符串或 <code>StdioTransport</code> ，并带有烤入指令和参数).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated script is a *client*, not a server — it connects to the server on every invocation rather than bundling it. A <code>CLIENT_SPEC</code> variable at the top holds the resolved transport (a URL string or <code>StdioTransport</code> with baked-in command and arguments).</p></details>

<p v-pre>最常见的编辑是改变 <code>CLIENT_SPEC</code> ——例如，将一个由dev服务器生成的脚本指向生产。 除此之外，帮助器的功能( <code>_call_tool</code> , <code>_print_tool_result</code> )是细薄的包围绕 <code>fastmcp.Client</code> ，易于适应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The most common edit is changing <code>CLIENT_SPEC</code> — for example, pointing a script generated from a dev server at production. Beyond that, the helper functions (<code>_call_tool</code>, <code>_print_tool_result</code>) are thin wrappers around <code>fastmcp.Client</code> that are easy to adapt.</p></details>

<p v-pre>剧本要求 <code>fastmcp</code> 作为依赖。 如果它生活在已经安装 FastMCP 的项目之外：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The script requires <code>fastmcp</code> as a dependency. If it lives outside a project that already has FastMCP installed:</p></details>

`bash`

<pre v-pre><code>uv run --with fastmcp python cli.py call-tool get_forecast --city London</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
