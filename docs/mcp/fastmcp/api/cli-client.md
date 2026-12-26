---
title: "fastmcp.cli.client"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.client

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-client.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-client)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>客户端的CLI命令用于查询和引用 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-side CLI commands for querying and invoking MCP servers.</p></details>

## 函数

### `resolve_server_spec`

`python`

<pre v-pre><code>resolve_server_spec(server_spec: str | None) -&gt; str | dict[str, Any] | ClientTransport</code></pre>

<p v-pre>将CLI输入变成某种东西 <code>Client()</code> 接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Turn CLI inputs into something <code>Client()</code> accepts.</p></details>

<p v-pre>应当提供 <code>server_spec</code> 或 <code>command</code> 中的完全之一。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exactly one of <code>server_spec</code> or <code>command</code> should be provided.</p></details>

<p v-pre><code>server_spec</code> 决议令：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolution order for <code>server_spec</code>:</p></details>

<p v-pre>1. URLs ( <code>http://</code> , <code>https://</code> )——按原样通过，除非选择明确的传输方式。 在这种情况下，所选的传输直接构建;SSE URL被重写为以 <code>/sse</code> 结尾，同时保留其查询和片段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. URLs (<code>http://</code>, <code>https://</code>) — passed through as-is unless an explicit transport is selected. In that case, the selected transport is constructed directly; SSE URLs are rewritten to end with <code>/sse</code> while preserving their query and fragment.</p></details>

<p v-pre>2. 现有文件路径，或字符串以 <code>.py</code> / <code>.js</code> / <code>.json</code> 结尾。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Existing file paths, or strings ending in <code>.py</code>/<code>.js</code>/<code>.json</code>.</p></details>

<p v-pre>3. 其他任何——通过名称化的分辨率 <code>resolve_name</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Anything else — name-based resolution via <code>resolve_name</code>.</p></details>

<p v-pre>当 <code>command</code> 提供时，字符串是 shell-spilt 成 <code>StdioTransport(command, args)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>command</code> is provided, the string is shell-split into a <code>StdioTransport(command, args)</code>.</p></details>

### `coerce_value`

`python`

<pre v-pre><code>coerce_value(raw: str, schema: dict[str, Any]) -&gt; Any</code></pre>

<p v-pre>根据JSON-Schema类型的提示，强迫字符串 CLI 值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Coerce a string CLI value according to a JSON-Schema type hint.</p></details>

### `parse_tool_arguments`

`python`

<pre v-pre><code>parse_tool_arguments(raw_args: tuple[str, ...], input_json: str | None, input_schema: dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>从 CLI 输入中构建一个工具调用参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build a tool-call argument dict from CLI inputs.</p></details>

<p v-pre>JSON 对象参数被视为完全参数。 <code>--input-json</code> 提供基础dict; <code>key=value</code> 对重置。 价值是用工具的 <code>inputSchema</code> 来胁迫的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A single JSON object argument is treated as the full argument dict. <code>--input-json</code> provides the base dict; <code>key=value</code> pairs override. Values are coerced using the tool's <code>inputSchema</code>.</p></details>

### `format_tool_signature`

`python`

<pre v-pre><code>format_tool_signature(tool: mcp_types.Tool) -&gt; str</code></pre>

<p v-pre>Build <code>name(param: type, ...) -&gt; return_type</code> from a tooltiple's JSON schemas. 建置 <code>name(param: type, ...) -&gt; return_type</code> 从工具的JSON 计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build <code>name(param: type, ...) -&gt; return_type</code> from a tool's JSON schemas.</p></details>

### `list_command`

`python`

<pre v-pre><code>list_command(server_spec: Annotated[str | None, cyclopts.Parameter(help='Server URL, Python file, MCPConfig JSON, or .js file')] = None) -&gt; None</code></pre>

<p v-pre>列出一个 MCP 服务器上可用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List tools available on an MCP server.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>satmcp list http://localhost:8000/mcp stamcp list 服务器。py stamcp listmcp.json -json stamcp list -command 'npx -y@mcp/server' -resources stamcp list 服务器。py -技能 stamcp list http://server/mcp - transport sse</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp list http://localhost:8000/mcp fastmcp list server.py fastmcp list mcp.json --json fastmcp list --command 'npx -y @mcp/server' --resources fastmcp list server.py --skills fastmcp list http://server/mcp --transport sse</p></details>

### `call_command`

`python`

<pre v-pre><code>call_command(server_spec: Annotated[str | None, cyclopts.Parameter(help='Server URL, Python file, MCPConfig JSON, or .js file')] = None, target: Annotated[str, cyclopts.Parameter(help='Tool name, resource URI, or prompt name (with --prompt)')] = '', *arguments: str) -&gt; None</code></pre>

<p v-pre>调用工具，读取资源，或获得一个 MCP 服务器上的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a tool, read a resource, or get a prompt on an MCP server.</p></details>

<p v-pre>默认情况下，目标被作为工具名称处理。 如果目标包含 <code>://</code> ，则被视为资源URI. pass <code>--prompt</code> 以作为即时名称处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default the target is treated as a tool name. If the target contains <code>://</code> it is treated as a resource URI. Pass <code>--prompt</code> to treat it as a prompt name.</p></details>

<p v-pre>参数作为键=值对传递。 用于复杂或嵌入式参数的 -- input-json。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Arguments are passed as key=value pairs. Use --input-json for complex or nested arguments.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<pre v-pre><code>fastmcp call server.py greet name=World&#10;fastmcp call server.py resource://docs/readme&#10;fastmcp call server.py analyze --prompt data='[1,2,3]'&#10;fastmcp call http://server/mcp create --input-json '{"tags": ["a","b"]}'</code></pre>

### `discover_command`

`python`

<pre v-pre><code>discover_command() -&gt; None</code></pre>

<p v-pre>发现 MCP 服务器配置在编辑器和项目配置中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discover MCP servers configured in editor and project configs.</p></details>

<p v-pre>扫描 Claude Desktop , Claude Code , cursor，双子座CLI,Goose，以及项目级mcp.json文件用于 MCP 服务器定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scans Claude Desktop, Claude Code, Cursor, Gemini CLI, Goose, and project-level mcp.json files for MCP server definitions.</p></details>

<p v-pre>发现的服务器名称可以直接与 <code>fastmcp list</code> 和 <code>fastmcp call</code> 使用，而不是指定一个URL或文件路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discovered server names can be used directly with <code>fastmcp list</code> and <code>fastmcp call</code> instead of specifying a URL or file path.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>fastmcp 发现 fastmcp 发现 - source claude-code fastmcp 发现 - source - source - source gemini -json fastmcp 列表天气 fastmcp 调用 suncp 光标：weather get_forecast city=London</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp discover fastmcp discover --source claude-code fastmcp discover --source cursor --source gemini --json fastmcp list weather fastmcp call cursor:weather get_forecast city=London</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
