---
title: "fastmcp.cli.install.cursor"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.install.cursor

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-install-cursor.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-install-cursor)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 光标集成使用Cyclopts安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor integration for FastMCP install using Cyclopts.</p></details>

## 函数

### `generate_cursor_deeplink`

`python`

<pre v-pre><code>generate_cursor_deeplink(server_name: str, server_config: StdioMCPServer) -&gt; str</code></pre>

<p v-pre>生成一个光标深链接，用于安装 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a Cursor deeplink for installing the MCP server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_name</code> :服务器名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_name</code>: Name of the server</p></details>

<p v-pre>- <code>server_config</code> :服务器配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_config</code>: Server configuration</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 能够点击安装服务器的深链接 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deeplink URL that can be clicked to install the server</p></details>

### `open_deeplink`

`python`

<pre v-pre><code>open_deeplink(deeplink: str) -&gt; bool</code></pre>

<p v-pre>尝试使用系统默认处理器打开光标深链接 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attempt to open a Cursor deeplink URL using the system's default handler.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>deeplink</code> :要打开的深链接 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>deeplink</code>: The deeplink URL to open</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果命令成功，则事实成立，否则</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if the command succeeded, False otherwise</p></details>

### `install_cursor_workspace`

`python`

<pre v-pre><code>install_cursor_workspace(file: Path, server_object: str | None, name: str, workspace_path: Path) -&gt; bool</code></pre>

<p v-pre>安装 FastMCP 服务器以工作空间特定光标配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install FastMCP server to workspace-specific Cursor configuration.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file</code> :服务器文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file</code>: Path to the server file</p></details>

<p v-pre>- <code>server_object</code> :可选服务器对象名称(用于\:object后缀)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_object</code>: Optional server object name (for \:object suffix)</p></details>

<p v-pre>- <code>name</code> :光标中服务器的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the server in Cursor</p></details>

<p v-pre>- <code>workspace_path</code> :工作空间目录的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>workspace_path</code>: Path to the workspace directory</p></details>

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

### `install_cursor`

`python`

<pre v-pre><code>install_cursor(file: Path, server_object: str | None, name: str) -&gt; bool</code></pre>

<p v-pre>在 Cursor 中安装 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install FastMCP server in Cursor.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file</code> :服务器文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file</code>: Path to the server file</p></details>

<p v-pre>- <code>server_object</code> :可选服务器对象名称(用于\:object后缀)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_object</code>: Optional server object name (for \:object suffix)</p></details>

<p v-pre>- <code>name</code> :光标中服务器的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the server in Cursor</p></details>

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

<p v-pre>- <code>workspace</code> :用于特定项目安装的可选工作空间目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>workspace</code>: Optional workspace directory for project-specific installation</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果安装成功，则真实性是真实的，否则是虚伪的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if installation was successful, False otherwise</p></details>

### `cursor_command`

`python`

<pre v-pre><code>cursor_command(server_spec: str) -&gt; None</code></pre>

<p v-pre>在 Cursor 中安装一个 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install an MCP server in Cursor.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 要安装的文件，可选用\:object后缀</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file to install, optionally with \:object suffix</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
