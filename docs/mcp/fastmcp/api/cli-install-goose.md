---
title: "fastmcp.cli.install.goose"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.install.goose

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-install-goose.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-install-goose)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>鹅集成 FastMCP 使用Cyclopts安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose integration for FastMCP install using Cyclopts.</p></details>

## 函数

### `generate_goose_deeplink`

`python`

<pre v-pre><code>generate_goose_deeplink(name: str, command: str, args: list[str]) -&gt; str</code></pre>

<p v-pre>生成鹅深链路用于安装一个 MCP 扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a Goose deeplink for installing an MCP extension.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :扩展部分的可人读显示名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Human-readable display name for the extension.</p></details>

<p v-pre>- <code>command</code> :可执行命令(如"uv").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>command</code>: The executable command (e.g. "uv").</p></details>

<p v-pre>- <code>args</code> :指向命令的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>args</code>: Arguments to the command.</p></details>

<p v-pre>- <code>description</code> :鹅显示的简短描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Short description shown in Goose.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 鹅的延伸?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A goose://extension?... deeplink URL.</p></details>

### `install_goose`

`python`

<pre v-pre><code>install_goose(file: Path, server_object: str | None, name: str) -&gt; bool</code></pre>

<p v-pre>通过深链路在鹅中安装 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install FastMCP server in Goose via deeplink.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file</code> :服务器文件的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file</code>: Path to the server file.</p></details>

<p v-pre>- <code>server_object</code> :可选服务器对象名称(用于\:object后缀).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_object</code>: Optional server object name (for \:object suffix).</p></details>

<p v-pre>- <code>name</code> :鹅的扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the extension in Goose.</p></details>

<p v-pre>- <code>with_packages</code> :可选的要安装的附加包列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>with_packages</code>: Optional list of additional packages to install.</p></details>

<p v-pre>- <code>python_version</code> :可选 Python 版本使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>python_version</code>: Optional Python version to use.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果安装成功，就是真的，否则就是假的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if installation was successful, False otherwise.</p></details>

### `goose_command`

`python`

<pre v-pre><code>goose_command(server_spec: str) -&gt; None</code></pre>

<p v-pre>在鹅身上安装一个 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install an MCP server in Goose.</p></details>

<p v-pre>使用 uvx 运行服务器。 深链路中不包括环境变量;使用 <code>fastmcp install mcp-json</code> 生成一个完整的配置，用于人工安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses uvx to run the server. Environment variables are not included in the deeplink; use <code>fastmcp install mcp-json</code> to generate a full config for manual installation.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 要安装的文件，可选用\:object后缀</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file to install, optionally with \:object suffix</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
