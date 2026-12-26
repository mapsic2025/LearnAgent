---
title: "fastmcp.cli.install.claude_code"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.install.claude_code

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-install-claude_code.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-install-claude_code)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Claude Code 集成 FastMCP 使用Cyclopts安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Code integration for FastMCP install using Cyclopts.</p></details>

## 函数

### `find_claude_command`

`python`

<pre v-pre><code>find_claude_command() -&gt; str | None</code></pre>

<p v-pre>寻找 Claude Code CLI命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Find the Claude Code CLI command.</p></details>

<p v-pre>检查常见的安装位置，因为"claude"经常是壳的别名，与子进程调用不起作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Checks common installation locations since 'claude' is often a shell alias that doesn't work with subprocess calls.</p></details>

### `check_claude_code_available`

`python`

<pre v-pre><code>check_claude_code_available() -&gt; bool</code></pre>

<p v-pre>请检查access-date=中的日期值 (帮助) Claude Code CLI是否可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if Claude Code CLI is available.</p></details>

### `install_claude_code`

`python`

<pre v-pre><code>install_claude_code(file: Path, server_object: str | None, name: str) -&gt; bool</code></pre>

<p v-pre>安装 FastMCP 服务器在 Claude Code 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install FastMCP server in Claude Code.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file</code> :服务器文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file</code>: Path to the server file</p></details>

<p v-pre>- <code>server_object</code> :可选服务器对象名称(用于\:object后缀)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_object</code>: Optional server object name (for \:object suffix)</p></details>

<p v-pre>- <code>name</code> : Claude Code 中服务器的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the server in Claude Code</p></details>

<p v-pre>- <code>with_editable</code> :可选目录列表，以可编辑模式安装</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_editable</code>: Optional list of directories to install in editable mode</p></details>

<p v-pre>- <code>with_packages</code> :可选的要安装的附加软件包列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_packages</code>: Optional list of additional packages to install</p></details>

<p v-pre>- <code>env_vars</code> :环境变量的可选词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>env_vars</code>: Optional dictionary of environment variables</p></details>

<p v-pre>- <code>python_version</code> :可选 Python 版本使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>python_version</code>: Optional Python version to use</p></details>

<p v-pre>- <code>with_requirements</code> :从</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_requirements</code>: Optional requirements file to install from</p></details>

<p v-pre>- <code>project</code> :可在内部运行的可选项目目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>project</code>: Optional project directory to run within</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果安装成功，则真实性是真实的，否则是虚伪的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if installation was successful, False otherwise</p></details>

### `claude_code_command`

`python`

<pre v-pre><code>claude_code_command(server_spec: str) -&gt; None</code></pre>

<p v-pre>在 Claude Code 中安装一个 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install an MCP server in Claude Code.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 要安装的文件，可选用\:object后缀</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file to install, optionally with \:object suffix</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
