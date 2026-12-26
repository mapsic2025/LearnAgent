---
title: "fastmcp.cli.cli"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.cli

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-cli.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-cli)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP CLI工具使用Cyclopts.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP CLI tools using Cyclopts.</p></details>

## 函数

### `with_argv`

`python`

<pre v-pre><code>with_argv(args: list[str] | None)</code></pre>

<p v-pre>临时替换sys.argv，如果提供参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Temporarily replace sys.argv if args provided.</p></details>

<p v-pre>此上下文管理器在CLI边界上用于在需要时注入服务器参数，而不会在源加载逻辑中深处发生sys.argv的突变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This context manager is used at the CLI boundary to inject server arguments when needed, without mutating sys.argv deep in the source loading logic.</p></details>

<p v-pre>提供args时没有脚本名称，因此保留sys.argv[0]，并替换其余部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args are provided without the script name, so we preserve sys.argv[0] and replace the rest.</p></details>

### `version`

`python`

<pre v-pre><code>version()</code></pre>

<p v-pre>显示版本信息和平台细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Display version information and platform details.</p></details>

### `inspector`

`python`

<pre v-pre><code>inspector(server_spec: str | None = None) -&gt; None</code></pre>

<p v-pre>运行一个 MCP 服务器，与 MCP Inspector 一起用于开发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run an MCP server with the MCP Inspector for development.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 文件要运行，可选用\:object后缀，或无文件可以自动检测 fastmcp.json</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file to run, optionally with \:object suffix, or None to auto-detect fastmcp.json</p></details>

### `apps`

`python`

<pre v-pre><code>apps(server_spec: str) -&gt; None</code></pre>

<p v-pre>在浏览器中预览一个 FastMCPAP UI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Preview a FastMCPApp UI in the browser.</p></details>

<p v-pre>开始 MCP 服务器，从 SERVER_SPEC 上在 --mcp-port 上，在 --dev-port上发射本地的 dev UI，并带有工具拾取器和 Appbridge主机，然后自动打开浏览器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Starts the MCP server from SERVER_SPEC on --mcp-port, launches a local dev UI on --dev-port with a tool picker and AppBridge host, then opens the browser automatically.</p></details>

<p v-pre>需要安装 fastmcp[apps] (prefab-ui).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires fastmcp[apps] to be installed (prefab-ui).</p></details>

### `run`

`python`

<pre v-pre><code>run(server_spec: str | None = None, *server_args: str) -&gt; None</code></pre>

<p v-pre>运行一个 MCP 服务器或连接到远程服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run an MCP server or connect to a remote one.</p></details>

<p v-pre>服务器可以有几种方式指定：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server can be specified in several ways:</p></details>

<p v-pre>1. 模块方法：“ server.py” - 直接运行模块，寻找一个名为“mcp” 、 “ server” 或“ app” 的对象</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Module approach: "server.py" - runs the module directly, looking for an object named 'mcp', 'server', or 'app'</p></details>

<p v-pre>2. 导入方法：“ server.py: app ” - 导入并运行指定的服务器对象</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Import approach: "server.py:app" - imports and runs the specified server object</p></details>

<p v-pre>3. URL 方法：" http://server-url" - 连接到远程服务器并创建代理服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. URL approach: "http://server-url" - connects to a remote server and creates a proxy</p></details>

<p v-pre>4. MCPConfig文件："mcp.json" -作为代理服务器运行 MCP 服务器在MCPConfig文件中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. MCPConfig file: "mcp.json" - runs as a proxy server for the MCP Servers in the MCPConfig file</p></details>

<p v-pre>5. FastMCP 配置："fastmcp.json" - 使用 FastMCP 配置运行服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. FastMCP config: "fastmcp.json" - runs server using FastMCP configuration</p></details>

<p v-pre>6. 无参数：在当前目录中查找 fastmcp.json</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. No argument: looks for fastmcp.json in current directory</p></details>

<p v-pre>7. 模块模式：“-m my_module” - 直接通过 python -m 运行模块</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>7. Module mode: "-m my_module" - runs the module directly via python -m</p></details>

<p v-pre>服务器参数可以在 -- -- 之后通过 -- --: fastmcp 运行服务器。py -- -- config config.json --debug</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server arguments can be passed after -- : fastmcp run server.py -- --config config.json --debug</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 文件、对象规范(file\:obj)、配置文件、 URL 或无自动检测</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file, object specification (file\:obj), config file, URL, or None to auto-detect</p></details>

### `inspect`

`python`

<pre v-pre><code>inspect(server_spec: str | None = None) -&gt; None</code></pre>

<p v-pre>检查一个 MCP 服务器，并显示信息或生成一个JSON报告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inspect an MCP server and display information or generate a JSON report.</p></details>

<p v-pre>此命令分析一个 MCP 服务器。 不含参数，则显示文字摘要。 使用 --format来输出完成JSON数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This command analyzes an MCP server. Without flags, it displays a text summary. Use --format to output complete JSON data.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>fastmcp 检查服务器。py</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp inspect server.py</p></details>

<p v-pre>fastmcp 检查服务器。py --format fastmcp</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp inspect server.py --format fastmcp</p></details>

<p v-pre>fastmcp 检查服务器。py --formatmcp -o explement.json 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp inspect server.py --format mcp -o manifest.json</p></details>

<p v-pre>fastmcp检查 fastmcp.json fastmcp检查#自动检测 fastmcp.json</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>fastmcp inspect fastmcp.json fastmcp inspect # auto-detect fastmcp.json</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 文件检查，可选用\:object后缀，或fastmcp.json</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file to inspect, optionally with \:object suffix, or fastmcp.json</p></details>

### `prepare`

`python`

<pre v-pre><code>prepare(config_path: Annotated[str | None, cyclopts.Parameter(help='Path to fastmcp.json configuration file')] = None, output_dir: Annotated[str | None, cyclopts.Parameter(help='Directory to create the persistent environment in')] = None, skip_source: Annotated[bool, cyclopts.Parameter(help='Skip source preparation (e.g., git clone)')] = False) -&gt; None</code></pre>

<p v-pre>创建一个持久的uv环境，以准备一个 FastMCP 项目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare a FastMCP project by creating a persistent uv environment.</p></details>

<p v-pre>此命令创建一个持久的 uV 工程，并安装所有依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This command creates a persistent uv project with all dependencies installed:</p></details>

<p v-pre>- 创建 pyproject.toml，由配置的依赖关系</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Creates a pyproject.toml with dependencies from the config</p></details>

<p v-pre>- 将所有 Python 包安装到。venv 中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Installs all Python packages into a .venv</p></details>

<p v-pre>- 准备源(git克隆、下载等)，除非 --skip- source</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prepares the source (git clone, download, etc.) unless --skip-source</p></details>

<p v-pre>运行此命令后，您可以使用：fastmcp 运行&lt; config&gt; -- project&lt;output- dir&gt;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After running this command, you can use: fastmcp run &lt;config&gt; --project &lt;output-dir&gt;</p></details>

<p v-pre>这对于：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for:</p></details>

<p v-pre>- 具有单独建造和运行阶段的CI/CD管道</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- CI/CD pipelines with separate build and run stages</p></details>

<p v-pre>- 建构时准备的嵌入图像</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Docker images where you prepare during build</p></details>

<p v-pre>- 生产部署，以便快速启动时间</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Production deployments where you want fast startup times</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
