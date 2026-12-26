---
title: "MCP JSON Configuration 集成"
editLink: false
prev: false
next: false
outline: 2
---

# MCP JSON Configuration 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/mcp-json-configuration.mdx) · [中文站对照](https://fastmcp.cn/integrations/mcp-json-configuration)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>生成任何兼容客户端的标准 MCP 配置文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate standard MCP configuration files for any compatible client</p></details>

**引入版本**　2.10.3

<p v-pre>FastMCP 可以生成标准 MCP JSON配置文件，与任何 MCP -兼容客户端共事，包括 Claude Desktop ,VS代码，光标，以及支持 Model Context Protocol 的其他应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP can generate standard MCP JSON configuration files that work with any MCP-compatible client including Claude Desktop, VS Code, Cursor, and other applications that support the Model Context Protocol.</p></details>

## MCP JSON 配置标准

<p v-pre>MCP JSON配置格式是跨越 MCP 生态系统发展起来的新兴标准。 这种格式定义了 MCP 客户端应如何配置和发射 MCP 服务器，提供了一条一致的方式来指定服务器命令，参数，以及环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP JSON configuration format is an emergent standard that has developed across the MCP ecosystem. This format defines how MCP clients should configure and launch MCP servers, providing a consistent way to specify server commands, arguments, and environment variables.</p></details>

### 配置结构

<p v-pre>标准使用一个 <code>mcpServers</code> 对象，其中每个密钥代表服务器名称，且值包含服务器的配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The standard uses a <code>mcpServers</code> object where each key represents a server name and the value contains the server's configuration:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "server-name": {&#10;      "command": "executable",&#10;      "args": ["arg1", "arg2"],&#10;      "env": {&#10;        "VAR": "value"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

### 服务器配置字段

#### `command` (本地服务器需要)

<p v-pre>运行 MCP 服务器的可执行命令。 这应该是系统 PATH 中可用的绝对路径或命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The executable command to run the MCP server. This should be an absolute path or a command available in the system PATH.</p></details>

`json`

<pre v-pre><code>{&#10;  "command": "python"&#10;}</code></pre>

#### `args` (可选)

<p v-pre>一系列命令行参数传递给服务器可执行文件。 辩才传之以序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An array of command-line arguments passed to the server executable. Arguments are passed in order.</p></details>

`json`

<pre v-pre><code>{&#10;  "args": ["server.py", "--verbose", "--port", "8080"]&#10;}</code></pre>

#### `env` (可选)

<p v-pre>一个在启动服务器时包含环境变量的天体。 所有值必须是字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An object containing environment variables to set when launching the server. All values must be strings.</p></details>

`json`

<pre v-pre><code>{&#10;  "env": {&#10;    "API_KEY": "secret-key",&#10;    "DEBUG": "true",&#10;    "PORT": "8080"&#10;  }&#10;}</code></pre>

### 远程服务器

<p v-pre>已经运行在 HTTP 上的服务器配置为 <code>url</code> 而不是 <code>command</code> 。 并不是每个客户端都接受此文件中的远程条目; FastMCP 的 <code>Client</code> 与任何支持远程服务器的客户端一起接受：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server that is already running over HTTP is configured with a <code>url</code> instead of <code>command</code>. Not every client accepts remote entries in this file; FastMCP's <code>Client</code> does, along with any client that supports remote servers:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "url": "https://weather.example.com/mcp",&#10;      "transport": "http",&#10;      "headers": {&#10;        "X-Api-Key": "your-key"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre><code>transport</code> 是可选的; FastMCP 从URL推断出来。 结束于 <code>/sse</code> 的URL使用SSE，其他任何东西使用 Streamable HTTP . 客户端，例如： Claude Code 和 VS 代码将传输命名为 <code>type</code> 字段改为( <code>"type": "sse"</code> )，其中，请说明 FastMCP 读取时间 <code>transport</code> 未设置。 <code>headers</code> 随每件请求一起发送。 参见客户端传输的完整一组选项，包括 <code>auth</code> 和每服务器超时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>transport</code> is optional; FastMCP infers it from the URL. A URL ending in <code>/sse</code> uses SSE, and anything else uses Streamable HTTP. Clients such as Claude Code and VS Code name the transport in a <code>type</code> field instead (<code>"type": "sse"</code>), which FastMCP reads when <code>transport</code> is not set. <code>headers</code> is sent with every request. See client transports for the full set of options, including <code>auth</code> and per-server timeouts.</p></details>

[客户端传输方式](/mcp/fastmcp/clients/transports)

### 客户收养

<p v-pre>这一格式在 MCP 生态系统中得到广泛采用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This format is widely adopted across the MCP ecosystem:</p></details>

<p v-pre>- Claude Desktop :在macOS上使用 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> ，在Windows上使用 <code>%APPDATA%\Claude\claude_desktop_config.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Claude Desktop: Uses <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> on macOS, <code>%APPDATA%\Claude\claude_desktop_config.json</code> on Windows</p></details>

<p v-pre>- 光标：用途 <code>~/.cursor/mcp.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cursor: Uses <code>~/.cursor/mcp.json</code></p></details>

<p v-pre>- VS代码：使用工作空间 <code>.vscode/mcp.json</code> ，服务器在顶级 <code>servers</code> 键下，而不是 <code>mcpServers</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- VS Code: Uses workspace <code>.vscode/mcp.json</code>, with servers under a top-level <code>servers</code> key instead of <code>mcpServers</code></p></details>

<p v-pre>-其他客户端：许多 MCP - 兼容应用程序遵循这个标准</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Other clients: Many MCP-compatible applications follow this standard</p></details>

## 概览

**说明**

<p v-pre>对于最佳经验，使用 FastMCP 的一流融合： <code>fastmcp install claude-code</code> , <code>fastmcp install claude-desktop</code> ，或 <code>fastmcp install cursor</code> . 使用 MCP JSON 生成用于高级使用案例和不支持的客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For the best experience, use FastMCP's first-class integrations: <code>fastmcp install claude-code</code>, <code>fastmcp install claude-desktop</code>, or <code>fastmcp install cursor</code>. Use MCP JSON generation for advanced use cases and unsupported clients.</p></details>

[Claude Code 集成](/mcp/fastmcp/integrations/claude-code) · [Claude Desktop 集成](/mcp/fastmcp/integrations/claude-desktop) · [Cursor 集成](/mcp/fastmcp/integrations/cursor)

<p v-pre><code>fastmcp install mcp-json</code> 命令生成了整个 MCP 生态系统所使用的标准 <code>mcpServers</code> 格式的配置。 这一点在下列情况下是有用的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp install mcp-json</code> command generates configuration in the standard <code>mcpServers</code> format used across the MCP ecosystem. This is useful when:</p></details>

<p v-pre>- 与不支持的客户合作 - 任何 MCP 客户端没有直接与 FastMCP 合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Working with unsupported clients - Any MCP client not directly integrated with FastMCP</p></details>

<p v-pre>- 计算机/光盘环境 -- -- 部署的自动配置生成</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- CI/CD environments - Automated configuration generation for deployments</p></details>

<p v-pre>- 配置共享 - 向团队成员轻松分发服务器配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Configuration sharing - Easy distribution of server setups to team members</p></details>

<p v-pre>-自定义工具 - 与自己的 MCP 管理工具整合</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom tooling - Integration with your own MCP management tools</p></details>

<p v-pre>手动设置 -当您喜欢手动配置您的客户端 MCP 时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Manual setup - When you prefer to manually configure your MCP client</p></details>

## 基本用法

<p v-pre>生成配置和输出到stdout( 用于管道):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate configuration and output to stdout (useful for piping):</p></details>

`bash`

<pre v-pre><code>fastmcp install mcp-json server.py</code></pre>

<p v-pre>输出服务器配置 JSON，以服务器名称为根键：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This outputs the server configuration JSON with the server name as the root key:</p></details>

`json`

<pre v-pre><code>{&#10;  "My Server": {&#10;    "command": "uv",&#10;    "args": [&#10;      "run",&#10;      "--with",&#10;      "fastmcp", &#10;      "fastmcp",&#10;      "run",&#10;      "/absolute/path/to/server.py"&#10;    ]&#10;  }&#10;}</code></pre>

<p v-pre>要在客户端配置文件中使用此功能，请添加到客户端配置中的 <code>mcpServers</code> 对象中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use this in a client configuration file, add it to the <code>mcpServers</code> object in your client's configuration:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "My Server": {&#10;      "command": "uv",&#10;      "args": [&#10;        "run",&#10;        "--with",&#10;        "fastmcp", &#10;        "fastmcp",&#10;        "run",&#10;        "/absolute/path/to/server.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

**说明**

<p v-pre>当使用 <code>--python</code> , <code>--project</code> ，或 <code>--with-requirements</code> 时，生成的配置会将这些选项包含在 <code>uv run</code> 命令中，确保您的服务器运行时使用正确的 Python 版本和依赖性。 当您通过 <code>--project</code> , <code>--python</code> 被省略，因为项目定义了自己的 Python .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using <code>--python</code>, <code>--project</code>, or <code>--with-requirements</code>, the generated configuration will include these options in the <code>uv run</code> command, ensuring your server runs with the correct Python version and dependencies. When you pass <code>--project</code>, <code>--python</code> is omitted because the project defines its own Python.</p></details>

**说明**

<p v-pre>不同的 MCP 客户端可能具有特定的配置要求或格式化需求。 随时查阅客户端的证件，确保妥善整合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Different MCP clients may have specific configuration requirements or formatting needs. Always consult your client's documentation to ensure proper integration.</p></details>

## 配置选项

### 服务器命名

`bash`

<pre v-pre><code># Use server's built-in name (from FastMCP constructor)&#10;fastmcp install mcp-json server.py&#10;&#10;# Override with custom name&#10;fastmcp install mcp-json server.py --name "Custom Server Name"</code></pre>

### 依赖关系

<p v-pre>添加 Python 软件包您的服务器需求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add Python packages your server needs:</p></details>

`bash`

<pre v-pre><code># Single package&#10;fastmcp install mcp-json server.py --with pandas&#10;&#10;# Multiple packages  &#10;fastmcp install mcp-json server.py --with pandas --with requests --with httpx&#10;&#10;# Editable local package&#10;fastmcp install mcp-json server.py --with-editable ./my-package&#10;&#10;# From requirements file&#10;fastmcp install mcp-json server.py --with-requirements requirements.txt</code></pre>

<p v-pre>您也可以使用一个 <code>fastmcp.json</code> 配置文件(推荐):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "matplotlib", "seaborn"]&#10;  }&#10;}</code></pre>

<p v-pre>然后简单地安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then simply install with:</p></details>

`bash`

<pre v-pre><code>fastmcp install mcp-json fastmcp.json</code></pre>

### 环境变量

`bash`

<pre v-pre><code># Individual environment variables&#10;fastmcp install mcp-json server.py \&#10;  --env API_KEY=your-secret-key \&#10;  --env DEBUG=true&#10;&#10;# Load from .env file&#10;fastmcp install mcp-json server.py --env-file .env</code></pre>

### Python 版本和项目目录

<p v-pre>指定 Python 版本或在具体项目内运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Specify Python version or run within a specific project:</p></details>

`bash`

<pre v-pre><code># Use specific Python version&#10;fastmcp install mcp-json server.py --python 3.11&#10;&#10;# Run within a project directory&#10;fastmcp install mcp-json server.py --project /path/to/project</code></pre>

### 服务器对象选择

<p v-pre>使用相同的 <code>file.py:object</code> 注解和其他 FastMCP 命令：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the same <code>file.py:object</code> notation as other FastMCP commands:</p></details>

`bash`

<pre v-pre><code># Auto-detects server object (looks for 'mcp', 'server', or 'app')&#10;fastmcp install mcp-json server.py&#10;&#10;# Explicit server object&#10;fastmcp install mcp-json server.py:my_custom_server</code></pre>

## 剪贴板集成

<p v-pre>直接复制配置到剪贴板，以便于粘贴：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Copy configuration directly to your clipboard for easy pasting:</p></details>

`bash`

<pre v-pre><code>fastmcp install mcp-json server.py --copy</code></pre>

**说明**

<p v-pre><code>--copy</code> 使用 <code>pyperclip</code> 包，包装有 FastMCP . 在Linux上， <code>pyperclip</code> 还需要一个系统剪贴板工具，比如 <code>xclip</code> , <code>xsel</code> ，或 <code>wl-clipboard</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--copy</code> uses the <code>pyperclip</code> package, which installs with FastMCP. On Linux, <code>pyperclip</code> also needs a system clipboard tool such as <code>xclip</code>, <code>xsel</code>, or <code>wl-clipboard</code>.</p></details>

## 用法实例

### 基本服务器

`bash`

<pre v-pre><code>fastmcp install mcp-json dice_server.py</code></pre>

<p v-pre>输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Output:</p></details>

`json`

<pre v-pre><code>{&#10;  "Dice Server": {&#10;    "command": "uv",&#10;    "args": [&#10;      "run",&#10;      "--with",&#10;      "fastmcp",&#10;      "fastmcp", &#10;      "run",&#10;      "/home/user/dice_server.py"&#10;    ]&#10;  }&#10;}</code></pre>

### 具有依赖关系的制作服务器

`bash`

<pre v-pre><code>fastmcp install mcp-json api_server.py \&#10;  --name "Production API Server" \&#10;  --with requests \&#10;  --with python-dotenv \&#10;  --env API_BASE_URL=https://api.example.com \&#10;  --env TIMEOUT=30</code></pre>

<p v-pre>输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Output:</p></details>

`json`

<pre v-pre><code>{&#10;  "Production API Server": {&#10;    "command": "uv",&#10;    "args": [&#10;      "run",&#10;      "--with",&#10;      "fastmcp",&#10;      "--with",&#10;      "python-dotenv", &#10;      "--with",&#10;      "requests",&#10;      "fastmcp",&#10;      "run", &#10;      "/home/user/api_server.py"&#10;    ],&#10;    "env": {&#10;      "API_BASE_URL": "https://api.example.com",&#10;      "TIMEOUT": "30"&#10;    }&#10;  }&#10;}</code></pre>

### 高级配置

`bash`

<pre v-pre><code>fastmcp install mcp-json ml_server.py \&#10;  --name "ML Analysis Server" \&#10;  --with-requirements requirements.txt \&#10;  --project /home/user/ml-project \&#10;  --env GPU_DEVICE=0</code></pre>

<p v-pre>高级配置示例生成：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The advanced configuration example generates:</p></details>

`json`

<pre v-pre><code>{&#10;  "ML Analysis Server": {&#10;    "command": "uv",&#10;    "args": [&#10;      "run",&#10;      "--project",&#10;      "/home/user/ml-project",&#10;      "--with",&#10;      "fastmcp",&#10;      "--with-requirements",&#10;      "/home/user/requirements.txt",&#10;      "fastmcp",&#10;      "run",&#10;      "/home/user/ml_server.py"&#10;    ],&#10;    "env": {&#10;      "GPU_DEVICE": "0"&#10;    }&#10;  }&#10;}</code></pre>

### 管道使用量

<p v-pre>保存配置到文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Save configuration to file:</p></details>

`bash`

<pre v-pre><code>fastmcp install mcp-json server.py &gt; mcp-config.json</code></pre>

<p v-pre>在 shell 脚本中使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use in shell scripts:</p></details>

`bash`

<pre v-pre><code>#!/bin/bash&#10;CONFIG=$(fastmcp install mcp-json server.py --name "CI Server")&#10;echo "$CONFIG" | jq '."CI Server".command'&#10;# Output: "uv"</code></pre>

### 无人驾驶管理项目

<p v-pre>对于生活在一个由UV管理的项目(与 <code>pyproject.toml</code> )内的服务器，使用 <code>--project</code> 旗在该项目的环境内运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For servers that live inside a uv-managed project (with <code>pyproject.toml</code>), use the <code>--project</code> flag to run within that project's environment:</p></details>

`bash`

<pre v-pre><code>fastmcp install mcp-json server.py --project .</code></pre>

<p v-pre>输出：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Output:</p></details>

`json`

<pre v-pre><code>{&#10;  "My Server": {&#10;    "command": "uv",&#10;    "args": [&#10;      "run",&#10;      "--project",&#10;      "/absolute/path/to/project",&#10;      "--with",&#10;      "fastmcp",&#10;      "fastmcp",&#10;      "run",&#10;      "/absolute/path/to/project/server.py"&#10;    ]&#10;  }&#10;}</code></pre>

<p v-pre>从一个 <code>fastmcp.json</code> 文件安装时， <code>fastmcp install mcp-json</code> 读到它的 <code>source</code> 和 <code>environment.dependencies</code> ，忽略了 <code>environment</code> 的其余部分。 在命令行上传 <code>--project</code> ，即使文件设置 <code>environment.project</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you install from a <code>fastmcp.json</code> file, <code>fastmcp install mcp-json</code> reads its <code>source</code> and <code>environment.dependencies</code> and ignores the rest of <code>environment</code>. Pass <code>--project</code> on the command line even when the file sets <code>environment.project</code>.</p></details>

<p v-pre>如果您的服务器需要超出 <code>pyproject.toml</code> 的附加包，请通过 <code>dependencies</code> 阵列或 <code>--with</code> 添加它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server needs additional packages beyond those in <code>pyproject.toml</code>, add them via the <code>dependencies</code> array or <code>--with</code>.</p></details>

### 发布软件包，附 `uvx`

<p v-pre>如果您的团队发布 MCP 服务器作为pip包，您可以配置客户端，以 <code>uvx</code> 直接运行，而不是 <code>uv run</code> . 例如，如果您的软件包名为 <code>my-mcp-server</code> ，并提供同名的 CLI 入口：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your team publishes MCP servers as pip packages, you can configure clients to run them with <code>uvx</code> directly instead of <code>uv run</code>. For example, if your package is called <code>my-mcp-server</code> and provides a CLI entry point of the same name:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "My Server": {&#10;      "command": "uvx",&#10;      "args": ["my-mcp-server"]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>如果包名与CLI命令(例如包 <code>weather-mcp</code> 与命令 <code>weather-server</code> )不同：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the package name differs from the CLI command (e.g., package <code>weather-mcp</code> with command <code>weather-server</code>):</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "Weather": {&#10;      "command": "uvx",&#10;      "args": ["--from", "weather-mcp", "weather-server"]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>也可以标注 Python 版本或添加额外的依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also pin Python versions or add extra dependencies:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "My Server": {&#10;      "command": "uvx",&#10;      "args": [&#10;        "--python", "3.12",&#10;        "--with", "requests",&#10;        "my-mcp-server"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

**说明**

<p v-pre><code>fastmcp install mcp-json</code> 生成 <code>uv run</code> 配置用于本地发展。 对于已发布的软件包，一般会手动写入 <code>uvx</code> 配置，或通过自己的包装工作流程生成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp install mcp-json</code> generates <code>uv run</code> configurations for local development. For published packages, you'll typically write the <code>uvx</code> configuration manually or generate it through your own packaging workflow.</p></details>

## 与 MCP 客户端整合

<p v-pre>生成的配置与任意 MCP - 兼容应用程序工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated configuration works with any MCP-compatible application:</p></details>

### Claude Desktop

**说明**

<p v-pre>优先安装 <code>fastmcp install claude-desktop</code> 自动安装。 用于高级配置需求使用 MCP JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefer <code>fastmcp install claude-desktop</code> for automatic installation. Use MCP JSON for advanced configuration needs.</p></details>

[Claude Desktop 集成](/mcp/fastmcp/integrations/claude-desktop)

<p v-pre>复制 <code>mcpServers</code> 对象为 Claude Desktop 'config文件 (英语： <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 上马科斯， <code>%APPDATA%\Claude\claude_desktop_config.json</code> 窗口上)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Copy the <code>mcpServers</code> object into Claude Desktop's config file (<code>~/Library/Application Support/Claude/claude_desktop_config.json</code> on macOS, <code>%APPDATA%\Claude\claude_desktop_config.json</code> on Windows)</p></details>

### 光标

**说明**

<p v-pre>优先安装 <code>fastmcp install cursor</code> 自动安装。 用于高级配置需求使用 MCP JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefer <code>fastmcp install cursor</code> for automatic installation. Use MCP JSON for advanced configuration needs.</p></details>

[Cursor 集成](/mcp/fastmcp/integrations/cursor)

<p v-pre>添加到 <code>~/.cursor/mcp.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add to <code>~/.cursor/mcp.json</code></p></details>

### VS 代码

<p v-pre>在您工作空间的 <code>.vscode/mcp.json</code> 文件中将服务器对象添加到顶级 <code>servers</code> 密钥中。 VS代码不读 <code>mcpServers</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add the server object to the top-level <code>servers</code> key in your workspace's <code>.vscode/mcp.json</code> file. VS Code does not read <code>mcpServers</code>.</p></details>

### 自定义应用程序

<p v-pre>使用 JSON 配置，并带有支持 MCP 协议的任何应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the JSON configuration with any application that supports the MCP protocol</p></details>

## 配置格式

<p v-pre>生成的配置输出一个服务器对象，以服务器名称为根键：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The generated configuration outputs a server object with the server name as the root key:</p></details>

`json`

<pre v-pre><code>{&#10;  "&lt;server-name&gt;": {&#10;    "command": "&lt;executable&gt;",&#10;    "args": ["&lt;arg1&gt;", "&lt;arg2&gt;", "..."],&#10;    "env": {&#10;      "&lt;ENV_VAR&gt;": "&lt;value&gt;"&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>要在 MCP 客户端中使用此功能，请添加到客户端的 <code>mcpServers</code> 配置对象中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use this in an MCP client, add it to the client's <code>mcpServers</code> configuration object.</p></details>

<p v-pre>字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fields:</p></details>

<p v-pre>- <code>command</code> :运行的可执行文件(总是 <code>uv</code> ，用于 FastMCP 服务器)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>command</code>: The executable to run (always <code>uv</code> for FastMCP servers)</p></details>

<p v-pre>- <code>args</code> :命令行参数，包括依赖性和服务器路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>args</code>: Command-line arguments including dependencies and server path</p></details>

<p v-pre>- <code>env</code> :环境变量(如果指定，仅包含)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>env</code>: Environment variables (only included if specified)</p></details>

**警告**

<p v-pre>生成配置中的所有文件路径都是绝对路径。 这确保了配置不管工作目录在 MCP 客户端启动服务器时如何工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All file paths in the generated configuration are absolute paths. This ensures the configuration works regardless of the working directory when the MCP client starts the server.</p></details>

## 所需经费

<p v-pre>- uv:必须在您的系统中安装和提供路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- uv: Must be installed and available in your system PATH</p></details>

<p v-pre>- 系统剪贴板工具(仅限Linux，可选): <code>--copy</code> 需要 <code>xclip</code> , <code>xsel</code> ，或 <code>wl-clipboard</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A system clipboard tool (Linux only, optional): <code>--copy</code> needs <code>xclip</code>, <code>xsel</code>, or <code>wl-clipboard</code></p></details>

<p v-pre>安装 uv(如果还没有可用 ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install uv if not already available:</p></details>

`bash`

<pre v-pre><code># macOS&#10;brew install uv&#10;&#10;# macOS/Linux&#10;curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre>

`powershell`

<pre v-pre><code># Windows&#10;powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
