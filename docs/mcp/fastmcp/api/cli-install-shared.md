---
title: "fastmcp.cli.install.shared"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.install.shared

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-install-shared.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-install-shared)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>共享安装命令的公用设施。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Shared utilities for install commands.</p></details>

## 函数

### `validate_server_name`

`python`

<pre v-pre><code>validate_server_name(name: str) -&gt; str</code></pre>

<p v-pre>验证服务器名称是否安全，用作子进程参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate that a server name is safe for use as a subprocess argument.</p></details>

<p v-pre>如果名称包含 shell 元字符，则提高系统Exit。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises SystemExit if the name contains shell metacharacters.</p></details>

### `quote_windows_batch_argument`

`python`

<pre v-pre><code>quote_windows_batch_argument(argument: str) -&gt; str</code></pre>

<p v-pre>引用一个参数来表示运行一个 <code>.cmd</code> 或 <code>.bat</code> 文件的命令行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Quote one argument for a command line that runs a <code>.cmd</code> or <code>.bat</code> file.</p></details>

<p v-pre>结果到达了批量文件作为原始字串发射的程序。 本文沿用Rust标准库中引用的批量文件参数：参数被双引文包，所以cmd.exe将 <code>&amp;</code> , <code>|</code> , <code>&lt;</code> , <code>&gt;</code> , <code>^</code> ，括号和类似字符作为文本，包括批量文件通过 <code>%*</code> 再次扩展时。 嵌入式引文翻倍，既cmd.exe，又将微软C的运行时间读作字面引文。 每个 <code>%</code> 都重写到这样cmd.exe不会扩展环境变量。 延迟 <code>!</code> 扩展被命令处理器选项禁用在 <code>windows_batch_command_line</code> 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The result reaches the program that the batch file launches as the original literal string. This follows the batch file argument quoting in Rust's standard library: arguments are wrapped in double quotes so cmd.exe treats <code>&amp;</code>, <code>|</code>, <code>&lt;</code>, <code>&gt;</code>, <code>^</code>, parentheses and similar characters as text, including when the batch file expands them again through <code>%*</code>. Embedded quotes are doubled, which both cmd.exe and the Microsoft C runtime read as a literal quote. Each <code>%</code> is rewritten so cmd.exe does not expand environment variables. Delayed <code>!</code> expansion is disabled by the command processor options in <code>windows_batch_command_line</code>.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果参数包含换行符。cmd.exe在换行符时结束命令，因此无法按字面通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If the argument contains a line break. cmd.exe ends the command at a line break, so it cannot be passed literally.</p></details>

### `windows_batch_command_line`

`python`

<pre v-pre><code>windows_batch_command_line(command: Sequence[str]) -&gt; str</code></pre>

<p v-pre>构建一个 cmd.exe 命令行，以文字参数运行批量文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build a cmd.exe command line that runs a batch file with literal arguments.</p></details>

<p v-pre><code>command[0]</code> 是批量文件路径，其余项目是其论据。 返回的字符串被逐字传递到 <code>CreateProcess</code> ，以 cmd.exe作为可执行文件。 命令扩展被启用用于 <code>%</code> 处理，延迟扩展和自动运行命令被禁用， <code>/s</code> 使cmd.exe完全删除外对引文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>command[0]</code> is the batch file path and the remaining items are its arguments. The returned string is passed verbatim to <code>CreateProcess</code> with cmd.exe as the executable. Command extensions are enabled for the <code>%</code> handling, delayed expansion and AutoRun commands are disabled, and <code>/s</code> makes cmd.exe remove exactly the outer pair of quotes.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果批量文件路径或一个参数无法通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If the batch file path or an argument cannot be passed.</p></details>

### `run_cli_command`

`python`

<pre v-pre><code>run_cli_command(command: list[str]) -&gt; subprocess.CompletedProcess[str]</code></pre>

<p v-pre>运行客户端 CLI，以便它从字面上接收每个参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run a client CLI so that it receives each argument literally.</p></details>

<p v-pre>在Windows上，一个 <code>.cmd</code> 或 <code>.bat</code> 文件总是通过cmd.exe运行，否则会解释运算符和 <code>%</code> 在参数中的扩展。 对这些文件，命令行是用 <code>windows_batch_command_line</code> 构建的。 其他可执行文件，以及其他平台上的每个可执行文件，都直接收到引号列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On Windows, a <code>.cmd</code> or <code>.bat</code> file always runs through cmd.exe, which would otherwise interpret operators and <code>%</code> expansions in the arguments. For those files the command line is built with <code>windows_batch_command_line</code>. Other executables, and every executable on other platforms, receive the argument list directly.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>subprocess.CalledProcessError</code> :如果命令有错误退出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>subprocess.CalledProcessError</code>: If the command exits with an error.</p></details>

<p v-pre>- <code>ValueError</code> :如果一个论证不能传递到批量文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If an argument cannot be passed to a batch file.</p></details>

### `parse_env_var`

`python`

<pre v-pre><code>parse_env_var(env_var: str) -&gt; tuple[str, str]</code></pre>

<p v-pre>以格式Kucar=VALUE分析环境变量字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse environment variable string in format KEY=VALUE.</p></details>

### `process_common_args`

`python`

<pre v-pre><code>process_common_args(server_spec: str, server_name: str | None, with_packages: list[str] | None, env_vars: list[str] | None, env_file: Path | None) -&gt; tuple[Path, str | None, str, list[str], dict[str, str] | None]</code></pre>

<p v-pre>处理所有安装命令共享的常见参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Process common arguments shared by all install commands.</p></details>

<p v-pre>处理 fastmcp.json 配置文件和传统文件。py:object语法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handles both fastmcp.json config files and traditional file.py:object syntax.</p></details>

### `open_deeplink`

`python`

<pre v-pre><code>open_deeplink(url: str) -&gt; bool</code></pre>

<p v-pre>尝试使用系统的默认处理器打开深链接 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attempt to open a deeplink URL using the system's default handler.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>url</code> :要打开的深链接URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>url</code>: The deeplink URL to open.</p></details>

<p v-pre>- <code>expected_scheme</code> :用于验证的URL方案(如"cursor","goose").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expected_scheme</code>: The URL scheme to validate (e.g. "cursor", "goose").</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果命令成功，则属实，否则就是假。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if the command succeeded, False otherwise.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
