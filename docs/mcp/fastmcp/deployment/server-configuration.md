---
title: "项目配置"
editLink: false
prev: false
next: false
outline: 2
---

# 项目配置

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/deployment/server-configuration.mdx) · [中文站对照](https://fastmcp.cn/deployment/server-configuration)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 fastmcp.json 来进行便携式、 声明性的项目配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use fastmcp.json for portable, declarative project configuration</p></details>

**引入版本**　2.12.0

<p v-pre>FastMCP 通过 <code>fastmcp.json</code> 文件支持声明配置。 这是用于配置 FastMCP 项目的条理和首选方法，为服务器设置，依赖，以及替换复杂命令行参数的部署选项提供单一的真伪源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports declarative configuration through <code>fastmcp.json</code> files. This is the canonical and preferred way to configure FastMCP projects, providing a single source of truth for server settings, dependencies, and deployment options that replaces complex command-line arguments.</p></details>

<p v-pre><code>fastmcp.json</code> 文件的设计是作为您服务器配置的可移植描述，可以跨环境和团队共享。 在运行一个 <code>fastmcp.json</code> 文件时，可以使用CLI参数来覆盖任何配置值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp.json</code> file is designed to be a portable description of your server configuration that can be shared across environments and teams. When running from a <code>fastmcp.json</code> file, you can override any configuration values using CLI arguments.</p></details>

## 概览

<p v-pre><code>fastmcp.json</code> 配置文件允许您以结构化，可共享的格式定义您的 FastMCP 服务器的所有方面。 与其记住命令行参数或写入 shell 脚本，不如一次声明服务器的配置，并到处使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp.json</code> configuration file allows you to define all aspects of your FastMCP server in a structured, shareable format. Instead of remembering command-line arguments or writing shell scripts, you declare your server's configuration once and use it everywhere.</p></details>

<p v-pre>当您有 <code>fastmcp.json</code> 文件时，运行您的服务器会变得像：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you have a <code>fastmcp.json</code> file, running your server becomes as simple as:</p></details>

`bash`

<pre v-pre><code># Run the server using the configuration&#10;fastmcp run fastmcp.json&#10;&#10;# Or if fastmcp.json exists in the current directory&#10;fastmcp run</code></pre>

<p v-pre>这种配置方法确保从本地开发到生产服务器等不同环境中的可复制部署。 它与 Claude Desktop ,VS代码扩展，以及任何 MCP -兼容客户端无缝工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This configuration approach ensures reproducible deployments across different environments, from local development to production servers. It works seamlessly with Claude Desktop, VS Code extensions, and any MCP-compatible client.</p></details>

## 文件结构

<p v-pre><code>fastmcp.json</code> 配置解答了您服务器的三个基本问题：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp.json</code> configuration answers three fundamental questions about your server:</p></details>

<p v-pre>- 源代码=您的服务器代码是在哪里?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Source = WHERE does your server code live?</p></details>

<p v-pre>- 环境 = 环境设置需要什么?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Environment = WHAT environment setup does it require?</p></details>

<p v-pre>- 部署=服务器应如何运行?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deployment = HOW should the server run?</p></details>

<p v-pre>这个概念模型帮助您理解每个配置部分的目的，并有效地组织您的设置。 配置文件地图直接针对这三种关切：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This conceptual model helps you understand the purpose of each configuration section and organize your settings effectively. The configuration file maps directly to these three concerns:</p></details>

<p v-pre><code>source</code> 是**, <code>environment</code> ,***, <code>deployment</code> ,* 如何*:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>source</code> is the *where*, <code>environment</code> the *what*, and <code>deployment</code> the *how*:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "type": "filesystem",&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "type": "uv",&#10;    "python": "&gt;=3.11",&#10;    "dependencies": ["pandas", "numpy"]&#10;  },&#10;  "deployment": {&#10;    "transport": "stdio",&#10;    "log_level": "INFO"&#10;  }&#10;}</code></pre>

<p v-pre>只要求 <code>source</code> 字段。 <code>environment</code> 和 <code>deployment</code> 两节是可选的，在需要时提供额外配置。 以上 <code>type</code> 字段均为可选，默认分别为 <code>"filesystem"</code> 和 <code>"uv"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only the <code>source</code> field is required. The <code>environment</code> and <code>deployment</code> sections are optional and provide additional configuration when needed. Both <code>type</code> fields shown above are optional too, defaulting to <code>"filesystem"</code> and <code>"uv"</code> respectively.</p></details>

**警告**

<p v-pre><code>fastmcp.json</code> 被解为严格的JSON，因此它不接受任何评论或后缀逗号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.json</code> is parsed as strict JSON, so it accepts no comments or trailing commas.</p></details>

### JSON Schema 支持

<p v-pre>FastMCP 提供JSON的计程器用于IDE自动完成和验证。 添加您 <code>fastmcp.json</code> 的参考计划，用于增强开发者的经验：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides JSON schemas for IDE autocomplete and validation. Add the schema reference to your <code>fastmcp.json</code> for enhanced developer experience:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  }&#10;}</code></pre>

<p v-pre>有两个方案 URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Two schema URLs are available:</p></details>

<p v-pre>- 特定版本： <code>https://gofastmcp.com/public/schemas/fastmcp.json/v1.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Version-specific: <code>https://gofastmcp.com/public/schemas/fastmcp.json/v1.json</code></p></details>

<p v-pre>- 最新版本： <code>https://gofastmcp.com/public/schemas/fastmcp.json/latest.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Latest version: <code>https://gofastmcp.com/public/schemas/fastmcp.json/latest.json</code></p></details>

<p v-pre>VS代码等现代IDE在指定了计划时会自动提供自动完成的建议，验证，以及内置文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Modern IDEs like VS Code will automatically provide autocomplete suggestions, validation, and inline documentation when the schema is specified.</p></details>

### 源配置

<p v-pre>源配置决定了您的服务器代码的地址。 它告诉 FastMCP 如何找到和加载您的服务器，无论是本地 Python 文件，远程寄存器，还是主机在云中。 需要此部分，并构成您的配置的基础。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The source configuration determines WHERE your server code lives. It tells FastMCP how to find and load your server, whether it's a local Python file, a remote repository, or hosted in the cloud. This section is required and forms the foundation of your configuration.</p></details>

#### 来源

<p v-pre><code>ParamField body="source" type="object" required</code></p>

<p v-pre>决定您服务器代码所在位置的服务器源配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server source configuration that determines where your server code lives.</p></details>

<p v-pre><code>ParamField body="type" type="string" default="filesystem"</code></p>

<p v-pre>确定要使用哪种执行的源类型标识符。 目前支持 <code>"filesystem"</code> 本地文件。 未来发布会增加支持 <code>"git"</code> 和 <code>"cloud"</code> 源类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The source type identifier that determines which implementation to use. Currently supports <code>"filesystem"</code> for local files. Future releases will add support for <code>"git"</code> and <code>"cloud"</code> source types.</p></details>

<p v-pre><code>Expandable title="FileSystemSource"</code></p>

<p v-pre>当 <code>type</code> 是 <code>"filesystem"</code> (或省略)时，来源指一个包含您 FastMCP 服务器的本地 Python 文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>type</code> is <code>"filesystem"</code> (or omitted), the source points to a local Python file containing your FastMCP server:</p></details>

<p v-pre><code>ParamField body="path" type="string" required</code></p>

<p v-pre>包含您 FastMCP 服务器的文件路径 Python 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path to the Python file containing your FastMCP server.</p></details>

<p v-pre><code>ParamField body="entrypoint" type="string"</code></p>

<p v-pre>模块内服务器实例或厂家函数的名称：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Name of the server instance or factory function within the module:</p></details>

<p v-pre>- 可以是 FastMCP 服务器实例(例如 <code>mcp = FastMCP("MyServer")</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Can be a FastMCP server instance (e.g., <code>mcp = FastMCP("MyServer")</code>)</p></details>

<p v-pre>- 可以是没有参数返回一个 FastMCP 服务器的函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Can be a function with no arguments that returns a FastMCP server</p></details>

<p v-pre>-如未具体说明， FastMCP 搜索常见名称： <code>mcp</code> 、 <code>server</code> 或 <code>app</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- If not specified, FastMCP searches for common names: <code>mcp</code>, <code>server</code>, or <code>app</code></p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`json`

<pre v-pre><code>"source": {&#10;  "type": "filesystem",&#10;  "path": "src/server.py",&#10;  "entrypoint": "mcp"&#10;}</code></pre>

<p v-pre>注意：文件路径相对于配置文件的位置被解析。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: File paths are resolved relative to the configuration file's location.</p></details>

**说明**

<p v-pre>未来源类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Future Source Types</p></details>

<p v-pre>今后的释放将支持其他来源类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Future releases will support additional source types:</p></details>

<p v-pre>- Git projects ( <code>type: "git"</code> ) 用于从版本控制直接装入服务器代码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Git repositories (<code>type: "git"</code>) for loading server code directly from version control</p></details>

<p v-pre>- FastMCP 自动缩放和管理的主机服务器的网关( <code>type: "cloud"</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP Gateway (<code>type: "cloud"</code>) for hosted servers with automatic scaling and management</p></details>

### 环境配置

<p v-pre>环境配置决定您服务器需要什么样的环境设置。 它控制了您的 Python 环境的构建时间设置，确保您的服务器运行时符合它所需要的精确的 Python 版本和依赖性。 本节在不同系统之间创造孤立，可复制的环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The environment configuration determines WHAT environment setup your server requires. It controls the build-time setup of your Python environment, ensuring your server runs with the exact Python version and dependencies it requires. This section creates isolated, reproducible environments across different systems.</p></details>

<p v-pre>FastMCP 使用具有基础 <code>Environment</code> 类的可扩展环境系统，可以由不同的环境提供者实施。 目前， FastMCP 支持 <code>UVEnvironment</code> 的 Python 环境管理，使用 <code>uv</code> 的强大依赖解析器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP uses an extensible environment system with a base <code>Environment</code> class that can be implemented by different environment providers. Currently, FastMCP supports the <code>UVEnvironment</code> for Python environment management using <code>uv</code>'s powerful dependency resolver.</p></details>

#### 环境

<p v-pre><code>ParamField body="environment" type="object"</code></p>

<p v-pre>可选环境配置。 指定时， FastMCP 使用适当的环境执行设置您的服务器运行时间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional environment configuration. When specified, FastMCP uses the appropriate environment implementation to set up your server's runtime.</p></details>

<p v-pre><code>ParamField body="type" type="string" default="uv"</code></p>

<p v-pre>环境类型标识符，用于决定要使用哪种执行。 目前支持 <code>"uv"</code> ，用于由v管理的环境 Python . 如果省略，则默认为 <code>"uv"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The environment type identifier that determines which implementation to use. Currently supports <code>"uv"</code> for Python environments managed by uv. If omitted, defaults to <code>"uv"</code>.</p></details>

<p v-pre><code>Expandable title="UVEnvironment"</code></p>

<p v-pre>当 <code>type</code> 是 <code>"uv"</code> (或省略)时，环境使用uv来管理 Python 依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>type</code> is <code>"uv"</code> (or omitted), the environment uses uv to manage Python dependencies:</p></details>

<p v-pre><code>ParamField body="python" type="string"</code></p>

<p v-pre>Python 版本约束。 实例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Python version constraint. Examples:</p></details>

<p v-pre>- 准确版本： <code>"3.12"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Exact version: <code>"3.12"</code></p></details>

<p v-pre>- 最小版本： <code>"&gt;=3.11"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Minimum version: <code>"&gt;=3.11"</code></p></details>

<p v-pre>- 版本范围： <code>"&gt;=3.11,&lt;3.14"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Version range: <code>"&gt;=3.11,&lt;3.14"</code></p></details>

<p v-pre><code>ParamField body="dependencies" type="list[str]"</code></p>

<p v-pre>带有可选版本规范的pip包列表(PEP 508格式).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of pip packages with optional version specifiers (PEP 508 format).</p></details>

`json`

<pre v-pre><code>"dependencies": ["pandas&gt;=2.0", "requests", "httpx"]</code></pre>

<p v-pre></p>

<p v-pre><code>ParamField body="requirements" type="string"</code></p>

<p v-pre>要求的路径，相对于配置文件位置已解析。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path to a requirements.txt file, resolved relative to the config file location.</p></details>

`json`

<pre v-pre><code>"requirements": "requirements.txt"</code></pre>

<p v-pre></p>

<p v-pre><code>ParamField body="project" type="string"</code></p>

<p v-pre>包含 pyproject.toml 的项目目录用于v项目管理路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path to a project directory containing pyproject.toml for uv project management.</p></details>

`json`

<pre v-pre><code>"project": "."</code></pre>

<p v-pre></p>

<p v-pre><code>ParamField body="editable" type="list[string]"</code></p>

<p v-pre>列出在可编辑/开发模式下安装的软件包的路径。 需要立即反映变化时，对本地发展有用。 支持多个软件包用于单列集设置或共享库。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of paths to packages to install in editable/development mode. Useful for local development when you want changes to be reflected immediately. Supports multiple packages for monorepo setups or shared libraries.</p></details>

`json`

<pre v-pre><code>"editable": ["."]</code></pre>

<p v-pre>或有多个包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or with multiple packages:</p></details>

`json`

<pre v-pre><code>"editable": [".", "../shared-lib", "/path/to/another-package"]</code></pre>

<p v-pre></p>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`json`

<pre v-pre><code>"environment": {&#10;  "type": "uv",&#10;  "python": "&gt;=3.11",&#10;  "dependencies": ["pandas", "numpy"],&#10;  "editable": ["."]&#10;}</code></pre>

<p v-pre>注意：当指定任何紫外环境域时， FastMCP 在运行您的服务器前，使用 <code>uv</code> 自动创建孤立的环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: When any UVEnvironment field is specified, FastMCP automatically creates an isolated environment using <code>uv</code> before running your server.</p></details>

<p v-pre>当环境配置提供时， FastMCP :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When environment configuration is provided, FastMCP:</p></details>

<p v-pre>1. 检测环境类型(如果未指定默认为 <code>"uv"</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Detects the environment type (defaults to <code>"uv"</code> if not specified)</p></details>

<p v-pre>2. 使用适当的提供者创建孤立的环境</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Creates an isolated environment using the appropriate provider</p></details>

<p v-pre>3. 安装指定的依赖关系</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Installs the specified dependencies</p></details>

<p v-pre>4. 在此干净的环境中运行您的服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Runs your server in this clean environment</p></details>

<p v-pre>这种构建时间设置确保了您的服务器总是拥有它所需要的依赖性，同时不会污染您的系统 Python 或者与其他项目冲突。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This build-time setup ensures your server always has the dependencies it needs, without polluting your system Python or conflicting with other projects.</p></details>

**说明**

<p v-pre>未来环境类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Future Environment Types</p></details>

<p v-pre>与源类型类似，未来发布可能会支持额外的环境类型，满足不同的运行时间要求，例如Docker容器或语言特定环境超出 Python .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Similar to source types, future releases may support additional environment types for different runtime requirements, such as Docker containers or language-specific environments beyond Python.</p></details>

### 部署配置

<p v-pre>部署配置控制您的服务器运行方式。 它定义了运行时间行为，包括网络设置，环境变量，以及执行上下文。 这些设置决定了您的服务器执行时的操作方式，从传输协议到日志级别。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The deployment configuration controls HOW your server runs. It defines the runtime behavior including network settings, environment variables, and execution context. These settings determine how your server operates when it executes, from transport protocols to logging levels.</p></details>

<p v-pre>环境变量被包含在本节中，因为它们是运行时间配置，影响您服务器执行时的行为，而不是其环境的构建。 每次服务器启动时，部署配置都会被应用，控制其操作特性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Environment variables are included in this section because they're runtime configuration that affects how your server behaves when it executes, not how its environment is built. The deployment configuration is applied every time your server starts, controlling its operational characteristics.</p></details>

#### 部署地点

<p v-pre><code>ParamField body="deployment" type="object"</code></p>

<p v-pre>服务器的可选运行时间配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional runtime configuration for the server.</p></details>

<p v-pre><code>Expandable title="Deployment Fields"</code></p>

<p v-pre>客户端通讯协议。 <code>"http"</code> 和 <code>"streamable-http"</code> 两者都选择 FastMCP 的 Streamable HTTP 传输：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protocol for client communication. <code>"http"</code> and <code>"streamable-http"</code> both select FastMCP's Streamable HTTP transport:</p></details>

<p v-pre>- <code>"stdio"</code> :桌面客户端的标准输入/输出</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"stdio"</code>: Standard input/output for desktop clients</p></details>

<p v-pre>- <code>"http"</code> :网络可访问 Streamable HTTP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"http"</code>: Network-accessible Streamable HTTP server</p></details>

<p v-pre>- <code>"streamable-http"</code> :明确别名用于 Streamable HTTP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"streamable-http"</code>: Explicit alias for Streamable HTTP</p></details>

<p v-pre>- <code>"sse"</code> :服务器发送事件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"sse"</code>: Server-sent events</p></details>

<p v-pre><code>ParamField body="host" type="string" default="127.0.0.1"</code></p>

<p v-pre>要绑定的网络接口( 仅传送 HTTP ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Network interface to bind (HTTP transport only):</p></details>

<p v-pre>- <code>"127.0.0.1"</code> :仅连接本地</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"127.0.0.1"</code>: Local connections only</p></details>

<p v-pre>- <code>"0.0.0.0"</code> :所有网络接口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"0.0.0.0"</code>: All network interfaces</p></details>

<p v-pre><code>ParamField body="port" type="integer" default="8000"</code></p>

<p v-pre>HTTP传输的端口编号。 如果省略， FastMCP 使用服务器运行时默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Port number for HTTP transport. If omitted, FastMCP uses the server runtime default.</p></details>

<p v-pre><code>ParamField body="path" type="string" default="/mcp"</code></p>

<p v-pre>MCP 使用HTTP传输时的端点的URL路径。 默认值为 <code>/mcp</code> ，为 Streamable HTTP , <code>/sse</code> ，为SSE.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URL path for the MCP endpoint when using HTTP transport. The default is <code>/mcp</code> for Streamable HTTP and <code>/sse</code> for SSE.</p></details>

<p v-pre><code>ParamField body="log_level" type="string" default="INFO"</code></p>

<p v-pre>服务器日志动词。 选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server logging verbosity. Options:</p></details>

<p v-pre>- <code>"DEBUG"</code> :详细调试信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"DEBUG"</code>: Detailed debugging information</p></details>

<p v-pre>- <code>"INFO"</code> :一般信息信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"INFO"</code>: General informational messages</p></details>

<p v-pre>- <code>"WARNING"</code> :警告信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"WARNING"</code>: Warning messages</p></details>

<p v-pre>- <code>"ERROR"</code> :仅错误消息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"ERROR"</code>: Error messages only</p></details>

<p v-pre>- <code>"CRITICAL"</code> :仅发生重大错误</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>"CRITICAL"</code>: Critical errors only</p></details>

<p v-pre><code>ParamField body="env" type="object"</code></p>

<p v-pre>运行服务器时设置的环境变量。 支持 <code>$&#123;VAR_NAME&#125;</code> 运行时插值的语法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Environment variables to set when running the server. Supports <code>$&#123;VAR_NAME&#125;</code> syntax for runtime interpolation.</p></details>

`json`

<pre v-pre><code>"env": {&#10;  "API_KEY": "secret-key",&#10;  "DATABASE_URL": "postgres://${DB_USER}@${DB_HOST}/mydb"&#10;}</code></pre>

<p v-pre></p>

<p v-pre><code>ParamField body="cwd" type="string"</code></p>

<p v-pre>服务器进程的工作目录。 相对路径从配置文件位置解析。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Working directory for the server process. Relative paths are resolved from the config file location.</p></details>

<p v-pre><code>ParamField body="args" type="list[str]"</code></p>

<p v-pre>命令行参数传递给服务器，在 <code>--</code> 后传递给服务器的参数解析器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Command-line arguments to pass to the server, passed after <code>--</code> to the server's argument parser.</p></details>

`json`

<pre v-pre><code>"args": ["--config", "server-config.json"]</code></pre>

<p v-pre></p>

#### 环境变量内插

<p v-pre><code>env</code> 部署配置中的字段支持使用 <code>$&#123;VAR_NAME&#125;</code> 语法对环境变量进行运行时间插值。 这使得您能够根据部署环境进行动态配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>env</code> field in deployment configuration supports runtime interpolation of environment variables using <code>$&#123;VAR_NAME&#125;</code> syntax. This enables dynamic configuration based on your deployment environment:</p></details>

`json`

<pre v-pre><code>{&#10;  "deployment": {&#10;    "env": {&#10;      "API_URL": "https://api.${ENVIRONMENT}.example.com",&#10;      "DATABASE_URL": "postgres://${DB_USER}:${DB_PASS}@${DB_HOST}/myapp",&#10;      "CACHE_KEY": "myapp_${ENVIRONMENT}_${VERSION}"&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>当服务器启动时， FastMCP 以您系统环境变量的值取代 <code>$&#123;ENVIRONMENT&#125;</code> , <code>$&#123;DB_USER&#125;</code> 等。 如果变量不存在，则占位符被保存为正数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the server starts, FastMCP replaces <code>$&#123;ENVIRONMENT&#125;</code>, <code>$&#123;DB_USER&#125;</code>, etc. with values from your system's environment variables. If a variable doesn't exist, the placeholder is preserved as-is.</p></details>

<p v-pre>例如，假设你的系统有 <code>ENVIRONMENT=production</code> 和 <code>DB_HOST=db.example.com</code> ，而你的配置包含：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, suppose your system has <code>ENVIRONMENT=production</code> and <code>DB_HOST=db.example.com</code>, and your configuration contains:</p></details>

`json`

<pre v-pre><code>{&#10;  "deployment": {&#10;    "env": {&#10;      "API_URL": "https://api.${ENVIRONMENT}.example.com",&#10;      "DB_HOST": "${DB_HOST}"&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>然后服务器进程从这些值开始：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server process then starts with these values:</p></details>

`json`

<pre v-pre><code>{&#10;  "API_URL": "https://api.production.example.com",&#10;  "DB_HOST": "db.example.com"&#10;}</code></pre>

<p v-pre>这一特点对下列各方特别有用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This feature is particularly useful for:</p></details>

<p v-pre>-在发展、中转和生产方面部署同样的配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deploying the same configuration across development, staging, and production</p></details>

<p v-pre>- 将敏感值保留在配置文件之外</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Keeping sensitive values out of configuration files</p></details>

<p v-pre>- 构建动态URL和连接字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Building dynamic URLs and connection strings</p></details>

<p v-pre>- 创建环境专用前缀或后缀</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Creating environment-specific prefixes or suffixes</p></details>

## 使用 CLI 命令

<p v-pre>FastMCP 在当前目录中自动检测和使用一个专门命名为 <code>fastmcp.json</code> 的文件，使服务器执行简单一致。 带有 FastMCP 配置格式但不同名称的文件不自动检测，必须明确指定：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically detects and uses a file specifically named <code>fastmcp.json</code> in the current directory, making server execution simple and consistent. Files with FastMCP configuration format but different names are not auto-detected and must be specified explicitly:</p></details>

`bash`

<pre v-pre><code># Auto-detect fastmcp.json in current directory&#10;cd my-project&#10;fastmcp run  # No arguments needed!&#10;&#10;# Or specify a configuration file explicitly&#10;fastmcp run prod.fastmcp.json&#10;&#10;# Skip environment setup when already in a uv environment&#10;fastmcp run fastmcp.json --skip-env&#10;&#10;# Skip source preparation when source is already prepared&#10;fastmcp run fastmcp.json --skip-source&#10;&#10;# Skip both environment and source preparation&#10;fastmcp run fastmcp.json --skip-env --skip-source</code></pre>

### 建筑前环境

<p v-pre>您可以使用 <code>fastmcp project prepare</code> 创建一个持久的 uv项目，并预先安装所有依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can use <code>fastmcp project prepare</code> to create a persistent uv project with all dependencies pre-installed:</p></details>

`bash`

<pre v-pre><code># Create a persistent environment&#10;fastmcp project prepare fastmcp.json --output-dir ./env&#10;&#10;# Use the pre-built environment to run the server&#10;fastmcp run fastmcp.json --project ./env</code></pre>

<p v-pre>这种模式将环境设置(慢)与服务器执行(快)区分开来，对部署情景有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern separates environment setup (slow) from server execution (fast), useful for deployment scenarios.</p></details>

### 利用现有环境

<p v-pre>默认情况下， FastMCP 根据您的配置创建一个孤立的环境，其中 <code>uv</code> . 当您已经拥有合适的 Python 环境时，请使用 <code>--skip-env</code> 旗来跳过环境创建：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP creates an isolated environment with <code>uv</code> based on your configuration. When you already have a suitable Python environment, use the <code>--skip-env</code> flag to skip environment creation:</p></details>

`bash`

<pre v-pre><code>fastmcp run fastmcp.json --skip-env</code></pre>

<p v-pre>当您已经有一个环境时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you already have an environment:</p></details>

<p v-pre>-你处于一个激活的虚拟环境，所有依赖性都安装了</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're in an activated virtual environment with all dependencies installed</p></details>

<p v-pre>-你在一个多克容器里上面有预先安装的附属物</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're inside a Docker container with pre-installed dependencies</p></details>

<p v-pre>-你在CI/CD管道中预建环境</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're in a CI/CD pipeline that pre-builds the environment</p></details>

<p v-pre>-你正在使用一个全系统的安装，所有需要的软件包</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're using a system-wide installation with all required packages</p></details>

<p v-pre>-你处在一个由U管理的环境(预防无限的重复)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're in a uv-managed environment (prevents infinite recursion)</p></details>

<p v-pre>这面参数告诉 FastMCP :"我已经安装了所有设备，只是运行服务器".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This flag tells FastMCP: "I already have everything installed, just run the server."</p></details>

### 使用已有源

<p v-pre>当与需要准备的源类型(git probase 或云源的未来支持)合作时，当您已经具备源代码时使用 <code>--skip-source</code> 旗：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When working with source types that require preparation (future support for git repositories or cloud sources), use the <code>--skip-source</code> flag when you already have the source code available:</p></details>

`bash`

<pre v-pre><code>fastmcp run fastmcp.json --skip-source</code></pre>

<p v-pre>当您已经拥有源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you already have the source:</p></details>

<p v-pre>-你以前克隆过一个Git仓库不需要再调试</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You've previously cloned a git repository and don't need to re-fetch</p></details>

<p v-pre>-你有一份云端服务器的缓存副本</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You have a cached copy of a cloud-hosted server</p></details>

<p v-pre>-你在CI/CD管道里源头检查是另外一步</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're in a CI/CD pipeline where source checkout is a separate step</p></details>

<p v-pre>-你用已经下载的代码在本地延展</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You're iterating locally on already-downloaded code</p></details>

<p v-pre>这面参数告诉 FastMCP :"我已经有源代码，跳过任何下载/杂音步骤".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This flag tells FastMCP: "I already have the source code, skip any download/clone steps."</p></details>

<p v-pre>注意：对于文件系统源(local Python 文件)，此参数没有效果，因为它们不需要准备。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: For filesystem sources (local Python files), this flag has no effect since they don't require preparation.</p></details>

<p v-pre>配置文件与服务器加载命令配合，明确接受 FastMCP 配置文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configuration file works with server-loading commands that explicitly accept FastMCP config files:</p></details>

<p v-pre><code>run</code> - 启动服务器的生产模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run</code> - Start the server in production mode</p></details>

<p v-pre>- <code>dev inspector</code> - 与 Inspector UI一起发射，促进发展</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>dev inspector</code> - Launch with the Inspector UI for development</p></details>

<p v-pre><code>inspect</code> - 查看服务器的能力和配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>inspect</code> - View server capabilities and configuration</p></details>

<p v-pre>- <code>install</code> - 安装到 Claude Desktop , cursor，或另一个 MCP 客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>install</code> - Install to Claude Desktop, Cursor, or another MCP client</p></details>

<p v-pre><code>run</code> , <code>dev inspector</code> ，以及 <code>inspect</code> 在不通过文件参数时搜索一个完全被命名为 <code>fastmcp.json</code> 的文件的当前目录，这样您就可以导航到您的项目目录并运行 <code>fastmcp run</code> ，以启动您的服务器，同时启动它所有配置的设置。 <code>install</code> 需要一条明确的配置文件路径——它从不搜索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>run</code>, <code>dev inspector</code>, and <code>inspect</code> search the current directory for a file named exactly <code>fastmcp.json</code> when you don't pass a file argument, so you can navigate to your project directory and run <code>fastmcp run</code> to start your server with all its configured settings. <code>install</code> requires an explicit path to the config file — it never searches.</p></details>

### CLI 覆盖行为

<p v-pre>命令行参数优先于配置文件值，允许不修改文件而进行临时调整：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Command-line arguments take precedence over configuration file values, allowing ad-hoc adjustments without modifying the file:</p></details>

`bash`

<pre v-pre><code># Config specifies port 8000, CLI overrides to 8080&#10;fastmcp run fastmcp.json --port 8080&#10;&#10;# Config specifies stdio, CLI overrides to HTTP&#10;fastmcp run fastmcp.json --transport http&#10;&#10;# Add extra dependencies not in config&#10;fastmcp run fastmcp.json --with requests --with httpx</code></pre>

<p v-pre>此优先级令可以：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This precedence order enables:</p></details>

<p v-pre>- 快速测试不同的设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Quick testing of different settings</p></details>

<p v-pre>- 部署脚本中环境特有的超标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Environment-specific overrides in deployment scripts</p></details>

<p v-pre>- 调试日志级别提高的调试</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Debugging with increased log levels</p></details>

<p v-pre>- 临时配置变化</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Temporary configuration changes</p></details>

### 自定义命名模式

<p v-pre>您可以对不同的环境使用不同的配置文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can use different configuration files for different environments:</p></details>

<p v-pre>- <code>fastmcp.json</code> - 默认配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fastmcp.json</code> - Default configuration</p></details>

<p v-pre>- <code>dev.fastmcp.json</code> - 开发设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>dev.fastmcp.json</code> - Development settings</p></details>

<p v-pre><code>prod.fastmcp.json</code> - 生产设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prod.fastmcp.json</code> - Production settings</p></details>

<p v-pre><code>test_fastmcp.json</code> - 测试配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>test_fastmcp.json</code> - Test configuration</p></details>

<p v-pre>只有一个完全 <code>fastmcp.json</code> 的名字的文件在省略路径时被自动检测。 其他 FastMCP 配置文件可以使用任何 <code>.json</code> 名称，但必须明确通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only a file named exactly <code>fastmcp.json</code> is auto-detected when you omit the path. Other FastMCP configuration files can use any <code>.json</code> name, but you must pass them explicitly.</p></details>

## 示例

#### 基本配置

<p v-pre>简单服务器的最小配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A minimal configuration for a simple server:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  }&#10;}</code></pre>

<p v-pre>这种配置明确指定了服务器的入口( <code>mcp</code> )，使其明确了要使用的服务器实例或厂家功能。 使用所有默认：STIO传输，无特殊依赖性，标准记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This configuration explicitly specifies the server entrypoint (<code>mcp</code>), making it clear which server instance or factory function to use. Uses all defaults: STDIO transport, no special dependencies, standard logging.</p></details>

#### 开发配置

<p v-pre>优化本地开发的配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A configuration optimized for local development:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "src/server.py",&#10;    "entrypoint": "app"&#10;  },&#10;  "environment": {&#10;    "type": "uv",&#10;    "python": "3.12",&#10;    "dependencies": ["fastmcp"],&#10;    "editable": ["."]&#10;  },&#10;  "deployment": {&#10;    "transport": "http",&#10;    "host": "127.0.0.1",&#10;    "port": 8000,&#10;    "log_level": "DEBUG",&#10;    "env": {&#10;      "DEBUG": "true",&#10;      "ENV": "development"&#10;    }&#10;  }&#10;}</code></pre>

#### 生产配置

<p v-pre>具有全面依赖管理的制作准备配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A production-ready configuration with full dependency management:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "app/main.py",&#10;    "entrypoint": "mcp_server"&#10;  },&#10;  "environment": {&#10;    "python": "3.11",&#10;    "requirements": "requirements/production.txt",&#10;    "project": "."&#10;  },&#10;  "deployment": {&#10;    "transport": "http",&#10;    "host": "0.0.0.0",&#10;    "port": 3000,&#10;    "path": "/api/mcp",&#10;    "log_level": "INFO",&#10;    "env": {&#10;      "ENV": "production",&#10;      "API_BASE_URL": "https://api.example.com",&#10;      "DATABASE_URL": "postgresql://user:pass@db.example.com/prod"&#10;    },&#10;    "cwd": "/app",&#10;    "args": ["--workers", "4"]&#10;  }&#10;}</code></pre>

#### 数据科学服务器

<p v-pre>带有科学软件包的数据分析服务器配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for a data analysis server with scientific packages:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "analysis_server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "python": "3.11",&#10;    "dependencies": [&#10;      "pandas&gt;=2.0",&#10;      "numpy",&#10;      "scikit-learn",&#10;      "matplotlib",&#10;      "jupyterlab"&#10;    ]&#10;  },&#10;  "deployment": {&#10;    "transport": "stdio",&#10;    "env": {&#10;      "MATPLOTLIB_BACKEND": "Agg",&#10;      "DATA_PATH": "./datasets"&#10;    }&#10;  }&#10;}</code></pre>

#### 多环境设置

<p v-pre>您可以为不同的环境维护多个配置文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can maintain multiple configuration files for different environments:</p></details>

<p v-pre>德夫·法斯特姆茨普·杰森：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>dev.fastmcp.json:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "deployment": {&#10;    "transport": "http",&#10;    "log_level": "DEBUG"&#10;  }&#10;}</code></pre>

<p v-pre>普罗德。fastmcp.json: :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>prod.fastmcp.json:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "requirements": "requirements/production.txt"&#10;  },&#10;  "deployment": {&#10;    "transport": "http",&#10;    "host": "0.0.0.0",&#10;    "log_level": "WARNING"&#10;  }&#10;}</code></pre>

<p v-pre>运行不同的配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run different configurations:</p></details>

`bash`

<pre v-pre><code>fastmcp run dev.fastmcp.json   # Development&#10;fastmcp run prod.fastmcp.json  # Production</code></pre>

## 从 CLI 参数中移动

<p v-pre>如果目前使用命令行参数或 shell 脚本，迁移到 <code>fastmcp.json</code> 简化工作流程。 以下是常见的 CLI 模式映射配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you're currently using command-line arguments or shell scripts, migrating to <code>fastmcp.json</code> simplifies your workflow. Here's how common CLI patterns map to configuration:</p></details>

<p v-pre>CLI 命令：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CLI Command:</p></details>

`bash`

<pre v-pre><code>uv run --with pandas --with requests \&#10;  fastmcp run server.py \&#10;  --transport http \&#10;  --port 8000 \&#10;  --log-level INFO</code></pre>

<p v-pre>等效的快递( fastmcp.json):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Equivalent fastmcp.json:</p></details>

`json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  },&#10;  "deployment": {&#10;    "transport": "http",&#10;    "port": 8000,&#10;    "log_level": "INFO"&#10;  }&#10;}</code></pre>

<p v-pre>现在只要运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now simply run:</p></details>

`bash`

<pre v-pre><code>fastmcp run  # Automatically finds and uses fastmcp.json</code></pre>

<p v-pre>配置文件方法提供了更好的文件，更容易共享，并且在不同环境中一致执行，同时保持了在必要时推翻设置的灵活性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configuration file approach provides better documentation, easier sharing, and consistent execution across different environments while maintaining the flexibility to override settings when needed.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
