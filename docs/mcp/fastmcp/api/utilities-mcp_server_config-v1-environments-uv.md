---
title: "fastmcp.utilities.mcp_server_config.v1.environments.uv"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.mcp_server_config.v1.environments.uv

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-mcp_server_config-v1-environments-uv.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-mcp_server_config-v1-environments-uv)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.utilities.mcp_server_config.v1. 环境。uv 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.mcp_server_config.v1.environments.uv module.</p></details>

## 类

### `UVEnvironment`

<p v-pre>Python 环境设置的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for Python environment setup.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `build_command`

`python`

<pre v-pre><code>build_command(self, command: list[str]) -&gt; list[str]</code></pre>

<p v-pre>以环境参数和命令构建完整的 uv 运行命令以执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build complete uv run command with environment args and command to execute.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>command</code> :执行命令(例如，["快闪cp","运行","server.py"]).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>command</code>: Command to execute (e.g., ["fastmcp", "run", "server.py"])</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 完整命令准备用于子进程。运行，包括必要时的“uv”前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Complete command ready for subprocess.run, including "uv" prefix if needed.</p></details>

<p v-pre>-如果没有设置环境配置，则返回未更改的命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- If no environment configuration is set, returns the command unchanged.</p></details>

#### `prepare`

`python`

<pre v-pre><code>prepare(self, output_dir: Path | None = None) -&gt; None</code></pre>

<p v-pre>利用uv来准备环境 Python .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare the Python environment using uv.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>output_dir</code> :将创建持久v项目所在的目录。 如果无，则创建临时目录，供麻黄素使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_dir</code>: Directory where the persistent uv project will be created. If None, creates a temporary directory for ephemeral use.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
