---
title: "fastmcp.utilities.mcp_server_config.v1.mcp_server_config"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.mcp_server_config.v1.mcp_server_config

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-mcp_server_config-v1-mcp_server_config.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-mcp_server_config-v1-mcp_server_config)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 配置文件支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Configuration File Support.</p></details>

<p v-pre>这个模块为steatmcp.json配置文件提供支持，允许用户以声明格式指定服务器设置，而不是使用命令行参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides support for fastmcp.json configuration files that allow users to specify server settings in a declarative format instead of using command-line arguments.</p></details>

## 函数

### `generate_schema`

`python`

<pre v-pre><code>generate_schema(output_path: Path | str | None = None) -&gt; dict[str, Any] | None</code></pre>

<p v-pre>生成JSON schema for fastmcp.json文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate JSON schema for fastmcp.json files.</p></details>

<p v-pre>用于创建用于验证和自动补全的IDE的schema文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is used to create the schema file that IDEs can use for validation and auto-completion.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>output_path</code> :可选路径，将计划写成。 如果提供了，请写下计划并返回 None。 如果未提供，则返回该图案为词典。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_path</code>: Optional path to write the schema to. If provided, writes the schema and returns None. If not provided, returns the schema as a dictionary.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- JSON 计划作为词典，如果输出_路径是无，否则没有</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JSON schema as a dictionary if output_path is None, otherwise None</p></details>

## 类

### `Deployment`

<p v-pre>服务器部署和运行时间设置的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for server deployment and runtime settings.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `apply_runtime_settings`

`python`

<pre v-pre><code>apply_runtime_settings(self, config_path: Path | None = None) -&gt; None</code></pre>

<p v-pre>应用运行时间设置，如环境变量和工作目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply runtime settings like environment variables and working directory.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>config_path</code> :用于解决相对路径的配置文件路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config_path</code>: Path to config file for resolving relative paths</p></details>

<p v-pre>环境变量支持以$&#123;VAR_NAME&#125; 语法插图。 例如："API_URL":" https://api.$&#123;ENVIRONMENT&#125;.example.com" 会在运行时取代环境变量的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Environment variables support interpolation with $&#123;VAR_NAME&#125; syntax. For example: "API_URL": "https://api.$&#123;ENVIRONMENT&#125;.example.com" will substitute the value of the ENVIRONMENT variable at runtime.</p></details>

### `MCPServerConfig`

<p v-pre>a FastMCP 服务器配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for a FastMCP server.</p></details>

<p v-pre>此配置文件允许您指定以声明格式运行一个 FastMCP 服务器所需的所有设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This configuration file allows you to specify all settings needed to run a FastMCP server in a declarative format.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_source`

`python`

<pre v-pre><code>validate_source(cls, v: dict | Source) -&gt; SourceType</code></pre>

<p v-pre>验证源并转换成适当的格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate and convert source to proper format.</p></details>

<p v-pre>支持：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports:</p></details>

<p v-pre>- 命令格式： <code>&#123;"path": "server.py", "entrypoint": "app"&#125;</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dict format: <code>&#123;"path": "server.py", "entrypoint": "app"&#125;</code></p></details>

<p v-pre>-文件系统源实例(通过)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FileSystemSource instance (passed through)</p></details>

<p v-pre>这里没有进行字符串分析，只在CLI边界上进行。 MCPServerConfig只工作于正确打字的对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No string parsing happens here - that's only at CLI boundaries. MCPServerConfig works only with properly typed objects.</p></details>

#### `validate_environment`

`python`

<pre v-pre><code>validate_environment(cls, v: dict | Any) -&gt; EnvironmentType</code></pre>

<p v-pre>确保环境具有歧视类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ensure environment has a type field for discrimination.</p></details>

<p v-pre>对于向后兼容性，如果没有指定类型，则默认为"uv".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For backward compatibility, if no type is specified, default to "uv".</p></details>

#### `validate_deployment`

`python`

<pre v-pre><code>validate_deployment(cls, v: dict | Deployment) -&gt; Deployment</code></pre>

<p v-pre>核实部署并转为部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate and convert deployment to Deployment.</p></details>

<p v-pre>接受：接受请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts:</p></details>

<p v-pre>- 部署案例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deployment instance</p></details>

<p v-pre>- 命令可转为部署</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- dict that can be converted to Deployment</p></details>

#### `from_file`

`python`

<pre v-pre><code>from_file(cls, file_path: Path) -&gt; MCPServerConfig</code></pre>

<p v-pre>从 JSON文件装入配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load configuration from a JSON file.</p></details>

<p v-pre>相对 <code>source.path</code> 和 <code>environment.requirements</code> 值被锁定到配置文件的目录(参见 <code>anchor_paths</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Relative <code>source.path</code> and <code>environment.requirements</code> values are anchored to the configuration file's directory (see <code>anchor_paths</code>).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file_path</code> :配置文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file_path</code>: Path to the configuration file</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- MCPServerConfig 实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCPServerConfig instance</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>FileNotFoundError</code> :如果文件不存在</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>FileNotFoundError</code>: If the file doesn't exist</p></details>

<p v-pre>- <code>json.JSONDecodeError</code> :如果文件无效JSON</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>json.JSONDecodeError</code>: If the file is not valid JSON</p></details>

<p v-pre>- <code>pydantic.ValidationError</code> :如果配置无效</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>pydantic.ValidationError</code>: If the configuration is invalid</p></details>

#### `anchor_paths`

`python`

<pre v-pre><code>anchor_paths(self, config_dir: Path) -&gt; None</code></pre>

<p v-pre>相对于配置文件目录，设定相对文件路径绝对值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Make relative file paths absolute against the config file's directory.</p></details>

<p v-pre>Anchors <code>source.path</code> and <code>environment.requirements</code> ，所以从另一个工作目录上装入的配置仍然能找到其文件。 路径在不遵循共键的情况下被设定为绝对，因此一个共键链接 <code>fastmcp.json</code> 解决了链接旁的路径。 其他路径，如 <code>deployment.cwd</code> ，保持自己的解析规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Anchors <code>source.path</code> and <code>environment.requirements</code>, so a config loaded from another working directory still finds its files. Paths are made absolute without following symlinks, so a symlinked <code>fastmcp.json</code> resolves paths beside the link. Other paths, such as <code>deployment.cwd</code>, keep their own resolution rules.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>config_dir</code> :包含配置文件的目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config_dir</code>: Directory containing the configuration file</p></details>

#### `from_cli_args`

`python`

<pre v-pre><code>from_cli_args(cls, source: FileSystemSource, transport: Literal['stdio', 'http', 'sse', 'streamable-http'] | None = None, host: str | None = None, port: int | None = None, path: str | None = None, log_level: Literal['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'] | None = None, python: str | None = None, dependencies: list[str] | None = None, requirements: str | None = None, project: str | None = None, editable: str | None = None, env: dict[str, str] | None = None, cwd: str | None = None, args: list[str] | None = None) -&gt; MCPServerConfig</code></pre>

<p v-pre>从 CLI 参数创建配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a config from CLI arguments.</p></details>

<p v-pre>这使得我们有一个单一的代码路径，让一切通过一个配置对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows us to have a single code path where everything goes through a config object.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>source</code> :服务器源(FileSystem Source实例)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>source</code>: Server source (FileSystemSource instance)</p></details>

<p v-pre>- <code>transport</code> :传输协议</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transport</code>: Transport protocol</p></details>

<p v-pre>- <code>host</code> :HTTP传输主机</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>host</code>: Host for HTTP transport</p></details>

<p v-pre>- <code>port</code> :HTTP传输的港口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: Port for HTTP transport</p></details>

<p v-pre>- <code>path</code> :服务器的URL路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>path</code>: URL path for server</p></details>

<p v-pre>- <code>log_level</code> :日志记录水平</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>log_level</code>: Logging level</p></details>

<p v-pre>- <code>python</code> : Python 版本</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>python</code>: Python version</p></details>

<p v-pre>- <code>dependencies</code> :安装的 Python 包</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>dependencies</code>: Python packages to install</p></details>

<p v-pre>- <code>requirements</code> : 要求文件的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>requirements</code>: Path to requirements file</p></details>

<p v-pre>- <code>project</code> :项目目录路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>project</code>: Path to project directory</p></details>

<p v-pre>- <code>editable</code> :在可编辑模式下安装的路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>editable</code>: Path to install in editable mode</p></details>

<p v-pre>- <code>env</code> :环境变量</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>env</code>: Environment variables</p></details>

<p v-pre>- <code>cwd</code> :工作目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cwd</code>: Working directory</p></details>

<p v-pre>- <code>args</code> :服务器参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>args</code>: Server arguments</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- MCPServerConfig 实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCPServerConfig instance</p></details>

#### `find_config`

`python`

<pre v-pre><code>find_config(cls, start_path: Path | None = None) -&gt; Path | None</code></pre>

<p v-pre>在指定的目录中查找 fastmcp.json文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Find a fastmcp.json file in the specified directory.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>start_path</code> : 查看目录( 默认为当前目录)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>start_path</code>: Directory to look in (defaults to current directory)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 配置文件的路径，如果没有找到，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path to the configuration file, or None if not found</p></details>

#### `prepare`

`python`

<pre v-pre><code>prepare(self, skip_source: bool = False, output_dir: Path | None = None) -&gt; None</code></pre>

<p v-pre>准备环境和执行源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare environment and source for execution.</p></details>

<p v-pre>当提供输出_ dir 时，创建一个持久的 uv项目。 当输出_ dir是 None 时，时进行 ephemeral 缓存( 用于向后兼容)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When output_dir is provided, creates a persistent uv project. When output_dir is None, does ephemeral caching (for backwards compatibility).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>skip_source</code> :如果True 则跳过源代码准备</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>skip_source</code>: Skip source preparation if True</p></details>

<p v-pre>- <code>output_dir</code> :创建持久 v项目目录 in(可选)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_dir</code>: Directory to create the persistent uv project in (optional)</p></details>

#### `prepare_environment`

`python`

<pre v-pre><code>prepare_environment(self, output_dir: Path | None = None) -&gt; None</code></pre>

<p v-pre>准备 Python 环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare the Python environment.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>output_dir</code> :如果提供，在本目录中创建一个持久的uv项目。 如果无，只需充斥 uv 的缓存，用于麻黄。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_dir</code>: If provided, creates a persistent uv project in this directory. If None, just populates uv's cache for ephemeral use.</p></details>

<p v-pre>环境准备方法的代表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegates to the environment's prepare() method</p></details>

#### `prepare_source`

`python`

<pre v-pre><code>prepare_source(self) -&gt; None</code></pre>

<p v-pre>准备装货源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare the source for loading.</p></details>

<p v-pre>代表来源编制方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegates to the source's prepare() method.</p></details>

#### `run_server`

`python`

<pre v-pre><code>run_server(self, **kwargs: Any) -&gt; None</code></pre>

<p v-pre>以此配置装入并运行服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load and run the server with this configuration.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>kwargs</code> :要传递到服务器。run_async()这些覆盖配置设置的额外参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>kwargs</code>: Additional arguments to pass to server.run_async() These override config settings</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
