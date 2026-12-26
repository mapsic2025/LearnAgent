---
title: "fastmcp.cli.install.mcp_json"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.install.mcp_json

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-install-mcp_json.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-install-mcp_json)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>MCP 配置 JSON 生成用于 FastMCP 使用 Cyclopts 安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP configuration JSON generation for FastMCP install using Cyclopts.</p></details>

## 函数

### `install_mcp_json`

`python`

<pre v-pre><code>install_mcp_json(file: Path, server_object: str | None, name: str) -&gt; bool</code></pre>

<p v-pre>生成 MCP 配置 JSON 用于手动安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate MCP configuration JSON for manual installation.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file</code> :服务器文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file</code>: Path to the server file</p></details>

<p v-pre>- <code>server_object</code> :可选服务器对象名称(用于\:object后缀)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_object</code>: Optional server object name (for \:object suffix)</p></details>

<p v-pre>- <code>name</code> : MCP 配置中服务器的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the server in MCP config</p></details>

<p v-pre>- <code>with_editable</code> :可选目录列表，以可编辑模式安装</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_editable</code>: Optional list of directories to install in editable mode</p></details>

<p v-pre>- <code>with_packages</code> :可选的要安装的附加软件包列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_packages</code>: Optional list of additional packages to install</p></details>

<p v-pre>- <code>env_vars</code> :环境变量的可选词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>env_vars</code>: Optional dictionary of environment variables</p></details>

<p v-pre>- <code>copy</code> :如果True，复制到剪贴板，而不是打印到stdout</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>copy</code>: If True, copy to clipboard instead of printing to stdout</p></details>

<p v-pre>- <code>python_version</code> :可选 Python 版本使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>python_version</code>: Optional Python version to use</p></details>

<p v-pre>- <code>with_requirements</code> :从</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_requirements</code>: Optional requirements file to install from</p></details>

<p v-pre>- <code>project</code> :可在内部运行的可选项目目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>project</code>: Optional project directory to run within</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果一代成功，那么就是真的，否则就是假的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if generation was successful, False otherwise</p></details>

### `mcp_json_command`

`python`

<pre v-pre><code>mcp_json_command(server_spec: str) -&gt; None</code></pre>

<p v-pre>生成 MCP 配置 JSON 用于手动安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate MCP configuration JSON for manual installation.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 要安装的文件，可选用\:object后缀</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file to install, optionally with \:object suffix</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
