---
title: "fastmcp.cli.generate"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.generate

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-generate.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-generate)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从一个 MCP 服务器中生成独立的CLI脚本和代理技能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a standalone CLI script and agent skill from an MCP server.</p></details>

## 函数

### `serialize_transport`

`python`

<pre v-pre><code>serialize_transport(resolved: str | dict[str, Any] | ClientTransport) -&gt; tuple[str, set[str]]</code></pre>

<p v-pre>将解析的传输串串为 Python 表达式字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Serialize a resolved transport to a Python expression string.</p></details>

<p v-pre>返回 <code>(expression, extra_imports)</code> 其中，*tra_imports*是表达式所需的一组导入行。 升 <code>ValueError</code> ，用于不能写成 Python 表达式的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns <code>(expression, extra_imports)</code> where *extra_imports* is a set of import lines needed by the expression. Raises <code>ValueError</code> for a transport that cannot be written as a Python expression.</p></details>

### `generate_cli_script`

`python`

<pre v-pre><code>generate_cli_script(server_name: str, server_spec: str, transport_code: str, extra_imports: set[str], tools: list[mcp_types.Tool]) -&gt; str</code></pre>

<p v-pre>生成完整的 CLI 脚本源代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate the full CLI script source code.</p></details>

### `generate_skill_content`

`python`

<pre v-pre><code>generate_skill_content(server_name: str, cli_filename: str, tools: list[mcp_types.Tool]) -&gt; str</code></pre>

<p v-pre>生成生成的 CLI 脚本的 SKILL.md文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a SKILL.md file for a generated CLI script.</p></details>

### `generate_cli_command`

`python`

<pre v-pre><code>generate_cli_command(server_spec: Annotated[str, cyclopts.Parameter(help='Server URL, Python file, MCPConfig JSON, discovered name, or .js file')], output: Annotated[str, cyclopts.Parameter(help='Output file path (default: cli.py)')] = 'cli.py') -&gt; None</code></pre>

<p v-pre>从一个 MCP 服务器生成一个独立的CLI脚本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a standalone CLI script from an MCP server.</p></details>

<p v-pre>连接到服务器，读取其工具/资源/瞬间，并写出 Python 脚本，可以直接引用。 生成 SKILL.md 代理技能文件，除非 -- no- skill 被通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connects to the server, reads its tools/resources/prompts, and writes a Python script that can invoke them directly. Also generates a SKILL.md agent skill file unless --no-skill is passed.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>fastmcp生成-cli天气 fastmcp生成-cli天气 my_cli.py fastmcp生成-cli http://localhost:8000/mcp fastmcp生成-cli服务器。py输出。py -f fastmcp生成-cli天气 - no-skill</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp generate-cli weather fastmcp generate-cli weather my_cli.py fastmcp generate-cli http://localhost:8000/mcp fastmcp generate-cli server.py output.py -f fastmcp generate-cli weather --no-skill</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
