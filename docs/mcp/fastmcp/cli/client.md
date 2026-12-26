---
title: "客户端命令"
editLink: false
prev: false
next: false
outline: 2
---

# 客户端命令

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/client.mdx) · [中文站对照](https://fastmcp.cn/cli/client)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>列出工具，调用它们，并发现配置的服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List tools, call them, and discover configured servers</p></details>

**引入版本**　3.0.0

<p v-pre>CLI可以作为一个 MCP 客户端——连接到任何服务器(本地或远程)，列出它暴露的内容，直接调用其工具。 这对开发，调试，脚本，以及给予可以 shell capaly LLM 代理访问 MCP 服务器都有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The CLI can act as an MCP client — connecting to any server (local or remote) to list what it exposes and call its tools directly. This is useful for development, debugging, scripting, and giving shell-capable LLM agents access to MCP servers.</p></details>

## 列出工具

<p v-pre><code>fastmcp list</code> 连接到服务器，并打印其工具作为函数签名，显示参数名称，类型和描述的一览：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp list</code> connects to a server and prints its tools as function signatures, showing parameter names, types, and descriptions at a glance:</p></details>

`bash`

<pre v-pre><code>fastmcp list http://localhost:8000/mcp&#10;fastmcp list server.py&#10;fastmcp list weather  # name-based resolution</code></pre>

<p v-pre>A Python 文件被搜索到一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的服务器。 要使用不同的服务器对象，请以冒号命名：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Python file is searched for a server named <code>mcp</code>, <code>server</code>, or <code>app</code>. To use a different server object, name it after a colon:</p></details>

`bash`

<pre v-pre><code>fastmcp list server.py:my_server</code></pre>

<p v-pre>当需要完整 JSON Schema 用于工具输入或输出时——用于理解嵌套对象，enum约束，或复杂类型——选择与 <code>--input-schema</code> 或 <code>--output-schema</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you need the full JSON Schema for a tool's inputs or outputs — for understanding nested objects, enum constraints, or complex types — opt in with <code>--input-schema</code> or <code>--output-schema</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp list server.py --input-schema</code></pre>

### 资源和提示

<p v-pre>默认情况下，只显示工具。 添加 <code>--resources</code> 或 <code>--prompts</code> ，包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, only tools are shown. Add <code>--resources</code> or <code>--prompts</code> to include those:</p></details>

`bash`

<pre v-pre><code>fastmcp list server.py --resources --prompts</code></pre>

**引入版本**　4.2.0

<p v-pre><code>--skills</code> 列出服务器的技能扩展条目，其中包含每个技能的文件。 一个不发布扩展广告的服务器没有显示技能，并说原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--skills</code> lists the server's Skills extension entries with each skill's files. A server that doesn't advertise the extension shows no skills and says why.</p></details>

[通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

`bash`

<pre v-pre><code>fastmcp list server.py --skills</code></pre>

### 机器可读输出

<p v-pre><code>--json</code> 旗切换为结构化的JSON，包含全图案。 这是在将工具定义输入LLM或建筑物自动化时使用的格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>--json</code> flag switches to structured JSON with full schemas included. This is the format to use when feeding tool definitions to an LLM or building automation:</p></details>

`bash`

<pre v-pre><code>fastmcp list server.py --json</code></pre>

### 选项

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>命令</td><td><code>--command</code></td><td>通过 stdio (例如 <code>'npx -y @mcp/server'</code> )连接。</td></tr><tr><td>传输方式</td><td><code>--transport</code>, <code>-t</code></td><td>URL 目标强制 <code>http</code> 或 <code>sse</code></td></tr><tr><td>资源</td><td><code>--resources</code></td><td>将资源纳入产出</td></tr><tr><td>提示模板</td><td><code>--prompts</code></td><td>输出中包含提示</td></tr><tr><td>技能</td><td><code>--skills</code></td><td>输出中包含技能扩展项</td></tr><tr><td>输入Schema</td><td><code>--input-schema</code></td><td>显示完整的输入方案</td></tr><tr><td>输出Schema</td><td><code>--output-schema</code></td><td>显示完整输出计划</td></tr><tr><td>JSON</td><td><code>--json</code></td><td>结构化的JSON输出</td></tr><tr><td>超时</td><td><code>--timeout</code></td><td>连接超时数( 秒)</td></tr><tr><td>身份认证与授权</td><td><code>--auth</code></td><td><code>oauth</code> (HTTP的默认)，无记名符号，或 <code>none</code></td></tr></tbody></table>

## 调用工具

<p v-pre><code>fastmcp call</code> 引用服务器上的单一工具。 将参数作为 <code>key=value</code> 对数传递—— CLI 获取工具的策略，并自动将您的字符串值强制到正确的类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp call</code> invokes a single tool on a server. Pass arguments as <code>key=value</code> pairs — the CLI fetches the tool's schema and coerces your string values to the right types automatically:</p></details>

`bash`

<pre v-pre><code>fastmcp call server.py greet name=World&#10;fastmcp call server.py:my_server greet name=World&#10;fastmcp call http://localhost:8000/mcp search query=hello limit=5</code></pre>

<p v-pre>类型强制是按计划驱动的： <code>"5"</code> 当计划预期一个整数时，就成为整数 <code>5</code> . 布尔人接受 <code>true</code> / <code>false</code> , <code>yes</code> / <code>no</code> ，以及 <code>1</code> / <code>0</code> . 阵列和对象被解析为JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Type coercion is schema-driven: <code>"5"</code> becomes the integer <code>5</code> when the schema expects an integer. Booleans accept <code>true</code>/<code>false</code>, <code>yes</code>/<code>no</code>, and <code>1</code>/<code>0</code>. Arrays and objects are parsed as JSON.</p></details>

### 复杂参数

<p v-pre>对于有巢或结构参数的工具， <code>key=value</code> 语法会变得尴尬。 递一个JSON对象代替：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For tools with nested or structured parameters, <code>key=value</code> syntax gets awkward. Pass a single JSON object instead:</p></details>

`bash`

<pre v-pre><code>fastmcp call server.py create_item '{"name": "Widget", "tags": ["sale"], "metadata": {"color": "blue"}}'</code></pre>

<p v-pre>或使用 <code>--input-json</code> 提供基础词典，然后用 <code>key=value</code> 对来覆盖单个密钥：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or use <code>--input-json</code> to provide a base dictionary, then override individual keys with <code>key=value</code> pairs:</p></details>

`bash`

<pre v-pre><code>fastmcp call server.py search --input-json '{"query": "hello", "limit": 5}' limit=10</code></pre>

### 错误处理

<p v-pre>如果错失工具名称，CLI 则建议通过模糊匹配进行校正。 缺少必要的参数会产生一个明确的信息，并带有工具的签名作为提醒。 工具执行错误用非零退出代码打印，使得CLI可以直接用于脚本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you misspell a tool name, the CLI suggests corrections via fuzzy matching. Missing required arguments produce a clear message with the tool's signature as a reminder. Tool execution errors are printed with a non-zero exit code, making the CLI straightforward to use in scripts.</p></details>

### 结构化输出

<p v-pre><code>--json</code> 释放原始结果，包括内容块，错误状态，以及结构化内容：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--json</code> emits the raw result including content blocks, error status, and structured content:</p></details>

`bash`

<pre v-pre><code>fastmcp call server.py get_weather city=London --json</code></pre>

### 交互式以利

<p v-pre>一些工具通过 MCP 的引申机制请求执行期间的额外投入。 当这种情况发生时，CLI会提示您在终端中——显示每个字段的名称，类型，以及是否需要。 您可以输入 <code>decline</code> 以跳过一个问题，或者 <code>cancel</code> 以完全中止调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some tools request additional input during execution through MCP's elicitation mechanism. When this happens, the CLI prompts you in the terminal — showing each field's name, type, and whether it's required. You can type <code>decline</code> to skip a question or <code>cancel</code> to abort the call entirely.</p></details>

### 选项

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>命令</td><td><code>--command</code></td><td>通过 stdio 连接</td></tr><tr><td>传输方式</td><td><code>--transport</code>, <code>-t</code></td><td>强制 <code>http</code> 或 <code>sse</code></td></tr><tr><td>提示模板</td><td><code>--prompt</code></td><td>将目标视为一个提示名称而不是工具/资源</td></tr><tr><td>输入 JSON</td><td><code>--input-json</code></td><td>基础参数为JSON(与 <code>key=value</code> 合并)</td></tr><tr><td>JSON</td><td><code>--json</code></td><td>原始 JSON 输出</td></tr><tr><td>超时</td><td><code>--timeout</code></td><td>连接超时数( 秒)</td></tr><tr><td>身份认证与授权</td><td><code>--auth</code></td><td><code>oauth</code> ，无记名符号，或 <code>none</code></td></tr></tbody></table>

## 读取资源和获得提示

<p v-pre><code>fastmcp call</code> 也可以读取资源并渲染提示。 如果目标包含 <code>://</code> ,CLI则视其为资源URI，并称 <code>read_resource</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp call</code> can also read resources and render prompts. If the target contains <code>://</code>, the CLI treats it as a resource URI and calls <code>read_resource</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp call server.py resource://docs/readme&#10;fastmcp call server.py file:///tmp/example.txt --json</code></pre>

<p v-pre>要获得一个快速，pass <code>--prompt</code> ; 快速参数使用相同的 <code>key=value</code> 和 <code>--input-json</code> 表格作为工具调用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To get a prompt, pass <code>--prompt</code>; prompt arguments use the same <code>key=value</code> and <code>--input-json</code> forms as tool calls:</p></details>

`bash`

<pre v-pre><code>fastmcp call server.py summarize --prompt topic=weather&#10;fastmcp call server.py summarize --prompt --input-json '{"topic": "weather"}'</code></pre>

## 观看活动

<p v-pre><code>fastmcp experimental events</code> 订阅终端服务器事件。 和"事件"支持它所基于的一样，指令是实验性的，可能改变，它需要 <code>events</code> 的额外( <code>pip install "fastmcp[events]"</code> ). 这是最快的方法来查看事件服务器是否有效。 <code>fastmcp experimental events list</code> 显示服务器提供的事件类型，以及每个支持的传送模式及其订阅参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp experimental events</code> subscribes to a server's events from the terminal. Like the Events support it is built on, the command is experimental and may change, and it needs the <code>events</code> extra (<code>pip install "fastmcp[events]"</code>). It is the quickest way to see whether an events server works. <code>fastmcp experimental events list</code> shows the event types a server offers, with the delivery modes each supports and its subscription arguments:</p></details>

[事件](/mcp/fastmcp/servers/events)

`bash`

<pre v-pre><code>fastmcp experimental events list server.py&#10;fastmcp experimental events list http://localhost:8000/mcp --json</code></pre>

<p v-pre><code>fastmcp experimental events watch</code> 订阅一个事件类型，并在每次事件到达时打印。 订阅参数使用相同的 <code>key=value</code> 和 <code>--input-json</code> 表作为工具调用，用事件类型输入的计数方式胁迫。 观察从现在开始，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp experimental events watch</code> subscribes to one event type and prints each event as it arrives. Subscription arguments use the same <code>key=value</code> and <code>--input-json</code> forms as tool calls, coerced with the event type's input schema. The watch starts from now; it uses push when the event type offers it and polls otherwise:</p></details>

`bash`

<pre v-pre><code>fastmcp experimental events watch server.py alert.fired severity=high&#10;fastmcp experimental events watch http://localhost:8000/mcp alert.fired --delivery poll --json</code></pre>

<p v-pre>当表结束时，在Ctrl-C或事件 <code>--count</code> 之后，它会打印它所到达的光标。 与 <code>--cursor</code> 一起递回以取回你留下的地方，并添加 <code>--max-age</code> (以秒计) 以绑定服务器重播的后退多远。 与 <code>--json</code> ，每个事件都是每行一个JSON对象，包含要从光标恢复，因此输出可以被管道到另一个程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the watch ends, on Ctrl-C or after <code>--count</code> events, it prints the cursor it reached. Pass it back with <code>--cursor</code> to pick up where you left off, and add <code>--max-age</code> (in seconds) to bound how far back the server replays. With <code>--json</code>, each event is one JSON object per line that includes the cursor to resume from, so the output can be piped to another program.</p></details>

## 发现配置服务器

<p v-pre><code>fastmcp discover</code> 扫描了在编辑器和工具中配置的 MCP 服务器的机器。 它检查这些来源，以您在 <code>--source</code> 和 <code>source:name</code> 中使用的源名列出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp discover</code> scans your machine for MCP servers configured in editors and tools. It checks these sources, listed with the source name you use in <code>--source</code> and <code>source:name</code>:</p></details>

<p v-pre>- Claude Desktop (<code>claude-desktop</code>) — <code>claude_desktop_config.json</code></p>

<p v-pre>- Claude Code ( <code>claude-code</code> )—— <code>~/.claude.json</code> 和 <code>./.mcp.json</code> ;局部范围条目覆盖共享的项目条目，该条目覆盖用户条目</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Claude Code (<code>claude-code</code>) — <code>~/.claude.json</code> and <code>./.mcp.json</code>; local-scoped entries override shared project entries, which override user entries</p></details>

<p v-pre>- cursor ( <code>cursor</code> ) - <code>~/.cursor/mcp.json</code> 与最近的工作空间 <code>.cursor/mcp.json</code> 合并(从当前目录上行); 工作空间条目覆盖同名全局条目</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cursor (<code>cursor</code>) — <code>~/.cursor/mcp.json</code> merged with the nearest workspace <code>.cursor/mcp.json</code> (walks up from the current directory); workspace entries override same-name global entries</p></details>

<p v-pre>- 双子座CLI ( <code>gemini</code> )— <code>~/.gemini/settings.json</code> 和 <code>.gemini/settings.json</code> 在目前的目录中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Gemini CLI (<code>gemini</code>) — <code>~/.gemini/settings.json</code> and <code>.gemini/settings.json</code> in the current directory</p></details>

<p v-pre>- 鹅 ( <code>goose</code> )—— <code>~/.config/goose/config.yaml</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Goose (<code>goose</code>) — <code>~/.config/goose/config.yaml</code></p></details>

<p v-pre>-项目 ( <code>project</code> )—— <code>./mcp.json</code> 当前目录中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Project (<code>project</code>) — <code>./mcp.json</code> in the current directory</p></details>

<p v-pre>鹅的发现包括了已启用的 <code>stdio</code> 和 <code>streamable_http</code> 扩展，以及遗产 <code>sse</code> 条目。 Streamable HTTP 扩展在按名称解决时保留其配置的 <code>headers</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose discovery includes enabled <code>stdio</code> and <code>streamable_http</code> extensions, as well as legacy <code>sse</code> entries. Streamable HTTP extensions retain their configured <code>headers</code> when resolved by name.</p></details>

<p v-pre>如果一个光标或项目 <code>mcp.json</code> 无效的UTF-8，发现会发出警告并继续检查其他来源。 将文件保存为 UTF-8 以包含其服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a Cursor or project <code>mcp.json</code> isn't valid UTF-8, discovery warns and continues checking other sources. Save the file as UTF-8 to include its servers.</p></details>

`bash`

<pre v-pre><code>fastmcp discover</code></pre>

<p v-pre>输出按源代码分组服务器，显示每个服务器的名称和传输。 按源过滤或获得机器可读输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The output groups servers by source, showing each server's name and transport. Filter by source or get machine-readable output:</p></details>

`bash`

<pre v-pre><code>fastmcp discover --source claude-code&#10;fastmcp discover --source cursor --source gemini --json</code></pre>

<p v-pre>这里出现的任何服务器都可以使用名称，使用 <code>list</code> , <code>call</code> ，以及其他命令——这样你就可以从" Claude Code 中有我服务器"开始查询，而无需复制URL或路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Any server that appears here can be used by name with <code>list</code>, <code>call</code>, and other commands — so you can go from "I have a server in Claude Code" to querying it without copying URLs or paths.</p></details>

## LLM 代理整合

<p v-pre>对于能够执行 shell 命令但无原生 MCP 支持的LLM代理，CLI提供了干净的桥。 代理机调用 <code>fastmcp list --json</code> ，以发现有完整计划的现有工具，然后 <code>fastmcp call --json</code> ，以结构化结果引用这些工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For LLM agents that can execute shell commands but don't have native MCP support, the CLI provides a clean bridge. The agent calls <code>fastmcp list --json</code> to discover available tools with full schemas, then <code>fastmcp call --json</code> to invoke them with structured results.</p></details>

<p v-pre>由于CLI处理内部的连接管理，传输选择，以及类型强制，代理不需要理解 MCP 协议细节——它只是读JSON，构建 shell命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because the CLI handles connection management, transport selection, and type coercion internally, the agent doesn't need to understand MCP protocol details — it just reads JSON and constructs shell commands.</p></details>

## 远程斯德奥桥

<p v-pre>对于 MCP 期望本地 stdio 命令但需要连接到远程 HTTP 服务器的主机，使用 <code>fastmcp-remote</code> . 它为主机配置提供了一条小的独立桥，而 <code>fastmcp list</code> 和 <code>fastmcp call</code> 仍然专注于直接检查和从终端引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For MCP hosts that expect a local stdio command but need to connect to a remote HTTP server, use <code>fastmcp-remote</code>. It provides a small standalone bridge for host configuration, while <code>fastmcp list</code> and <code>fastmcp call</code> remain focused on direct inspection and invocation from the terminal.</p></details>

[fastmcp-remote](/mcp/fastmcp/clients/fastmcp-remote)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
