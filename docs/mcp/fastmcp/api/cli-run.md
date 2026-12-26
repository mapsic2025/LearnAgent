---
title: "fastmcp.cli.run"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.run

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-run.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-run)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 运行命令执行，并带有增强型号提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP run command implementation with enhanced type hints.</p></details>

## 函数

### `is_url`

`python`

<pre v-pre><code>is_url(path: str) -&gt; bool</code></pre>

<p v-pre>检查字符串是否为 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a string is a URL.</p></details>

### `create_client_server`

`python`

<pre v-pre><code>create_client_server(url: str) -&gt; Any</code></pre>

<p v-pre>从客户端 URL 创建一个 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FastMCP server from a client URL.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>url</code> :要连接的 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>url</code>: The URL to connect to</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- A FastMCP 服务器实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A FastMCP server instance</p></details>

### `create_mcp_config_server`

`python`

<pre v-pre><code>create_mcp_config_server(mcp_config_path: Path) -&gt; FastMCP[None]</code></pre>

<p v-pre>从 MCPConfig 创建一个 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FastMCP server from a MCPConfig.</p></details>

### `load_mcp_server_config`

`python`

<pre v-pre><code>load_mcp_server_config(config_path: Path) -&gt; MCPServerConfig</code></pre>

<p v-pre>从 fastmcp.json文件装入一个 FastMCP 配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load a FastMCP configuration from a fastmcp.json file.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>config_path</code> : fastmcp.json文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config_path</code>: Path to fastmcp.json file</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- MCPServerConfig 对象</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCPServerConfig object</p></details>

### `run_command`

`python`

<pre v-pre><code>run_command(server_spec: str, transport: TransportType | None = None, host: str | None = None, port: int | None = None, path: str | None = None, log_level: LogLevelType | None = None, server_args: list[str] | None = None, show_banner: bool = True, use_direct_import: bool = False, skip_source: bool = False, stateless: bool = False) -&gt; None</code></pre>

<p v-pre>运行一个 MCP 服务器或连接到远程服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run a MCP server or connect to a remote one.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 文件、 对象规范( file\:obj) 、 配置文件或 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file, object specification (file\:obj), config file, or URL</p></details>

<p v-pre>- <code>transport</code> :拟使用的传输协议</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol to use</p></details>

<p v-pre>- <code>host</code> :在使用http transport时要粘合的宿主</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>: Host to bind to when using http transport</p></details>

<p v-pre>- <code>port</code> :使用http 运时需粘合的港</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port to bind to when using http transport</p></details>

<p v-pre>- <code>path</code> :使用http transport时绑定的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: Path to bind to when using http transport</p></details>

<p v-pre>- <code>log_level</code> :日志级别</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>log_level</code>: Log level</p></details>

<p v-pre>- <code>server_args</code> :要传递到服务器的额外参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_args</code>: Additional arguments to pass to the server</p></details>

<p v-pre>- <code>show_banner</code> :是否显示服务器横幅</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>show_banner</code>: Whether to show the server banner</p></details>

<p v-pre>- <code>use_direct_import</code> :是否使用直接导入而不是子进程</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>use_direct_import</code>: Whether to use direct import instead of subprocess</p></details>

<p v-pre>- <code>skip_source</code> :是否跳过源码准备步骤</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>skip_source</code>: Whether to skip source preparation step</p></details>

<p v-pre>- <code>stateless</code> :是否在无状态下运行(无会话)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless</code>: Whether to run in stateless mode (no session)</p></details>

### `run_module_command`

`python`

<pre v-pre><code>run_module_command(module_name: str) -&gt; None</code></pre>

<p v-pre>直接使用 <code>python -m &lt;module&gt;</code> 运行一个 Python 模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run a Python module directly using <code>python -m &lt;module&gt;</code>.</p></details>

<p v-pre>当使用 <code>-m</code> 时，模块管理自己的服务器启动。 没有应用服务器对象的发现或传输覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>-m</code> is used, the module manages its own server startup. No server-object discovery or transport overrides are applied.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>module_name</code> :点缀模块名称(例如。 <code>my_package</code>).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>module_name</code>: Dotted module name (e.g. <code>my_package</code>).</p></details>

<p v-pre>- <code>env_command_builder</code> :可选的调用器，用环境设置来包装命令列表(例如。 <code>UVEnvironment.build_command</code>).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>env_command_builder</code>: An optional callable that wraps a command list with environment setup (e.g. <code>UVEnvironment.build_command</code>).</p></details>

<p v-pre>- <code>extra_args</code> :模块名称后转发的额外参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>extra_args</code>: Extra arguments forwarded after the module name.</p></details>

### `run_v1_server_async`

`python`

<pre v-pre><code>run_v1_server_async(server: SDKServer, host: str | None = None, port: int | None = None, transport: TransportType | None = None, path: str | None = None, stateless: bool = False, log_level: LogLevelType | None = None) -&gt; None</code></pre>

<p v-pre>运行 MCP SDK的高水平 <code>MCPServer</code> 使用Aync方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the MCP SDK's high-level <code>MCPServer</code> using async methods.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : SDK <code>MCPServer</code> 实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: SDK <code>MCPServer</code> instance</p></details>

<p v-pre>- <code>host</code> : 宿主绑定</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>: Host to bind to</p></details>

<p v-pre>- <code>port</code> : 与</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port to bind to</p></details>

<p v-pre>- <code>transport</code> :拟使用的传输协议</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol to use</p></details>

<p v-pre>- <code>path</code> : HTTP 端点的路由路径 ( Streamable HTTP 或 SSE)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: Route path for the HTTP endpoint (Streamable HTTP or SSE)</p></details>

<p v-pre>- <code>stateless</code> :是否在没有会话的情况下运行 Streamable HTTP . SDK的SSE传输没有无状态模式，因此SEE被忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stateless</code>: Whether to run Streamable HTTP without sessions. The SDK's SSE transport has no stateless mode, so it is ignored for SSE.</p></details>

<p v-pre>- <code>log_level</code> :用于服务器设置的日志级别。 <code>MCPServer</code> 只在施工时接受 <code>log_level</code> ，但其HTTP跑车读作 <code>settings.log_level</code> (对于乌维克纳)，所以设置在开始前更新。 stdio 跑者不参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>log_level</code>: Log level to apply to the server settings. <code>MCPServer</code> only accepts <code>log_level</code> at construction time, but its HTTP runners read <code>settings.log_level</code> (for uvicorn), so the setting is updated before starting. The stdio runner does not consult it.</p></details>

### `run_with_reload`

`python`

<pre v-pre><code>run_with_reload(cmd: list[str], reload_dirs: list[Path] | None = None, is_stdio: bool = False) -&gt; None</code></pre>

<p v-pre>运行一个命令，并自动重装文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run a command with file watching and auto-reload.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>cmd</code> :作为子进程运行的命令(应当包括 --不重载)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cmd</code>: Command to run as subprocess (should include --no-reload)</p></details>

<p v-pre>- <code>reload_dirs</code> :用于监视更改的目录(默认\: cwd)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>reload_dirs</code>: Directories to watch for changes (default\: cwd)</p></details>

<p v-pre>- <code>is_stdio</code> :是否为 stdio 传输</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>is_stdio</code>: Whether this is stdio transport</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
