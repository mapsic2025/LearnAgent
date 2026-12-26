---
title: "Claude Desktop 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Claude Desktop 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/claude-desktop.mdx) · [中文站对照](https://fastmcp.cn/integrations/claude-desktop)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>连接 FastMCP 服务器到 Claude Desktop</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connect FastMCP servers to Claude Desktop</p></details>

**本地运行**　此集成侧重通过 stdio 运行本地服务。远程 HTTP 或 SSE 服务请使用客户端原生配置。

<p v-pre>Claude Desktop 通过本地的STIO连接和远程服务器(β)支持 MCP 服务器，允许您用自定义的工具，资源扩展Claude的能力，并从您的 FastMCP 服务器中发出提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Desktop supports MCP servers through local STDIO connections and remote servers (beta), allowing you to extend Claude's capabilities with custom tools, resources, and prompts from your FastMCP servers.</p></details>

[Claude Desktop](https://www.claude.com/download)

**说明**

<p v-pre>远程 MCP 服务器支持目前为β，并可在Claude·Pro,Max,Team和企业号计划中提供给用户(截至2025年6月). 大多数用户仍然需要使用本地的STIO连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remote MCP server support is currently in beta and available for users on Claude Pro, Max, Team, and Enterprise plans (as of June 2025). Most users will still need to use local STDIO connections.</p></details>

**说明**

<p v-pre>本指南特别侧重于使用 FastMCP 服务器，并配有 Claude Desktop . 有关一般 Claude Desktop MCP 设置和官方例子，参见官方 Claude Desktop 快速启动指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide focuses specifically on using FastMCP servers with Claude Desktop. For general Claude Desktop MCP setup and official examples, see the official Claude Desktop quickstart guide.</p></details>

[official Claude Desktop quickstart guide](https://modelcontextprotocol.io/quickstart/user)

## 所需经费

<p v-pre>Claude Desktop 传统上要求 MCP 服务器使用STDIO传输方式在当地运行，在那里，你的服务器通过标准输入/输出而不是HTTP与Claude进行通信。 然而，某些计划中的用户现在也能够使用远程服务器支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Desktop traditionally requires MCP servers to run locally using STDIO transport, where your server communicates with Claude through standard input/output rather than HTTP. However, users on certain plans now have access to remote server support as well.</p></details>

**提示**

<p v-pre>如果您无法访问远程服务器支持或需要连接到远程服务器，可以创建通过STIO本地运行的代理服务器，并将请求转发到远程HTTP服务器。 参见下面的远程服务器部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you don't have access to remote server support or need to connect to remote servers, you can create a proxy server that runs locally via STDIO and forwards requests to remote HTTP servers. See the Remote Servers section below.</p></details>

## 创建服务器

<p v-pre>本指南中的例子将使用以下简单的骰子滚动服务器，保存为 <code>server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples in this guide will use the following simple dice-rolling server, saved as <code>server.py</code>.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 安装服务器

### FastMCP 国家劳工局

**引入版本**　2.10.3

<p v-pre>Claude Desktop 中最容易安装一个 FastMCP 服务器的方法是使用 <code>fastmcp install claude-desktop</code> 命令。 这可以自动处理配置和依赖管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to install a FastMCP server in Claude Desktop is using the <code>fastmcp install claude-desktop</code> command. This automatically handles the configuration and dependency management.</p></details>

**提示**

<p v-pre>在2.10.3版本之前， Claude Desktop 可以通过运行 <code>fastmcp install &lt;path&gt;</code> 来管理，而无需指定客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prior to version 2.10.3, Claude Desktop could be managed by running <code>fastmcp install &lt;path&gt;</code> without specifying the client.</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py</code></pre>

<p v-pre>安装命令支持与 <code>run</code> 命令相同的 <code>file.py:object</code> 注解。 如果没有指定对象，它将自动查找文件内一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的 FastMCP 服务器对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The install command supports the same <code>file.py:object</code> notation as the <code>run</code> command. If no object is specified, it will automatically look for a FastMCP server object named <code>mcp</code>, <code>server</code>, or <code>app</code> in your file:</p></details>

`bash`

<pre v-pre><code># These are equivalent if your server object is named 'mcp'&#10;fastmcp install claude-desktop server.py&#10;fastmcp install claude-desktop server.py:mcp&#10;&#10;# Use explicit object name if your server has a different name&#10;fastmcp install claude-desktop server.py:my_custom_server</code></pre>

<p v-pre>安装后，重新启动 Claude Desktop 完全启动。 您应当在输入框左下方看到锤子图标(QQ)，表示 MCP 工具可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After installation, restart Claude Desktop completely. You should see a hammer icon (🔨) in the bottom left of the input box, indicating that MCP tools are available.</p></details>

#### 依赖关系

<p v-pre>FastMCP 提供了几种方法，在安装 Claude Desktop 时管理您的服务器的依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides several ways to manage your server's dependencies when installing in Claude Desktop:</p></details>

<p v-pre>如果您的服务器在 <code>pyproject.toml</code> 中声明其依赖性，请使用 <code>--project</code> 选项来选择 Python 工程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server declares its dependencies in <code>pyproject.toml</code>, use the <code>--project</code> option to select that Python project.</p></details>

<p v-pre>单个包：使用 <code>--with</code> 旗来指定您的服务器需要的包。 您可以多次使用此参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Individual packages: Use the <code>--with</code> flag to specify packages your server needs. You can use this flag multiple times:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --with pandas --with requests</code></pre>

<p v-pre>要求文件：如果您有 <code>requirements.txt</code> 文件列出您的所有依赖，请使用 <code>--with-requirements</code> 立即安装全部依赖文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requirements file: If you have a <code>requirements.txt</code> file listing all your dependencies, use <code>--with-requirements</code> to install them all at once:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --with-requirements requirements.txt</code></pre>

<p v-pre>可编辑软件包：对于正在开发的本地软件包，使用 <code>--with-editable</code> 在可编辑模式下安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Editable packages: For local packages in development, use <code>--with-editable</code> to install them in editable mode:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --with-editable ./my-local-package</code></pre>

<p v-pre>或者，您可以使用一个 <code>fastmcp.json</code> 配置文件(建议):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alternatively, you can use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  }&#10;}</code></pre>

<p v-pre>将配置文件传递到安装命令以取代服务器文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the configuration file to the install command in place of the server file:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop fastmcp.json</code></pre>

#### Python 版本和项目目录

<p v-pre>FastMCP 允许您控制您的服务器的 Python 环境：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP allows you to control the Python environment for your server:</p></details>

<p v-pre>Python 版本：使用 <code>--python</code> 来指定您的服务器应该运行的版本 Python . 当您的服务器需要特定版本 Python 时，这特别有用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Python version: Use <code>--python</code> to specify which Python version your server should run with. This is particularly useful when your server requires a specific Python version:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --python 3.11</code></pre>

<p v-pre>项目目录：使用 <code>--project</code> 来选择包含您 MCP 服务器的目录 <code>pyproject.toml</code> . FastMCP 将此传递给 <code>uv run --project</code> ，它发现了项目的配置，并将其依赖性安装到项目环境中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Project directory: Use <code>--project</code> to select the directory containing your MCP server's <code>pyproject.toml</code>. FastMCP passes this to <code>uv run --project</code>, which discovers the project's configuration and installs its dependencies into the project environment:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop /path/to/mcp-server/server.py --project /path/to/mcp-server</code></pre>

<p v-pre><code>--project</code> 选择 Python 环境而不改变服务器的工作目录。 如果您的服务器读取了本地文件，请使用绝对路径或相对于服务器文件解决它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--project</code> selects the Python environment without changing the server's working directory. If your server reads local files, use absolute paths or resolve them relative to the server file.</p></details>

#### 环境变量

**警告**

<p v-pre>Claude Desktop 在完全隔离的环境中运行服务器，无法访问您的 shell 环境或本地安装的应用程序。 您必须明确通过您服务器需要的任何环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Desktop runs servers in a completely isolated environment with no access to your shell environment or locally installed applications. You must explicitly pass any environment variables your server needs.</p></details>

<p v-pre>如果您的服务器需要环境变量(如 API 密钥)，您必须包含它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server needs environment variables (like API keys), you must include them:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --name "Weather Server" \&#10;  --env API_KEY=your-api-key \&#10;  --env DEBUG=true</code></pre>

<p v-pre>或者从一个 <code>.env</code> 文件装入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or load them from a <code>.env</code> file:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --name "Weather Server" --env-file .env</code></pre>

**警告**

<p v-pre>- <code>uv</code> 必须安装和提供在您的系统 PATH。 Claude Desktop 运行在自己的孤立环境和需要 <code>uv</code> 管理依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uv</code> must be installed and available in your system PATH. Claude Desktop runs in its own isolated environment and needs <code>uv</code> to manage dependencies.</p></details>

<p v-pre>-在macOS上，建议在全球安装 <code>uv</code> 与Homebrew，这样 Claude Desktop 就可以检测到： <code>brew install uv</code> . 安装 <code>uv</code> 与其他方法可能无法使其 Claude Desktop 访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- On macOS, it is recommended to install <code>uv</code> globally with Homebrew so that Claude Desktop will detect it: <code>brew install uv</code>. Installing <code>uv</code> with other methods may not make it accessible to Claude Desktop.</p></details>

### 手动配置

<p v-pre>对于配置的更多控制，可以手动编辑 Claude Desktop 配置文件。 您可以从Claude的开发者设置中打开配置文件，或者在以下位置找到它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control over the configuration, you can manually edit Claude Desktop's configuration file. You can open the configuration file from Claude's developer settings, or find it in the following locations:</p></details>

<p v-pre>- macOS: <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> (中文(简体) ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- macOS: <code>~/Library/Application Support/Claude/claude_desktop_config.json</code></p></details>

<p v-pre>- 视窗： <code>%APPDATA%\Claude\claude_desktop_config.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Windows: <code>%APPDATA%\Claude\claude_desktop_config.json</code></p></details>

<p v-pre>配置文件是一个带有 <code>mcpServers</code> 键的JSON对象，包含每个 MCP 服务器的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configuration file is a JSON object with a <code>mcpServers</code> key, which contains the configuration for each MCP server.</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice-roller": {&#10;      "command": "python",&#10;      "args": ["path/to/your/server.py"]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>在更新配置文件后，重新启动 Claude Desktop 完全启动。 查找锤子图标( QQ) 以确认您的服务器已装入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After updating the configuration file, restart Claude Desktop completely. Look for the hammer icon (🔨) to confirm your server is loaded.</p></details>

#### 依赖关系

<p v-pre>如果您的服务器有依赖性，您可以使用 <code>uv</code> 或另一个软件包管理器来设置环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server has dependencies, you can use <code>uv</code> or another package manager to set up the environment.</p></details>

<p v-pre>当手动配置依赖时，建议的方法是使用 <code>uv</code> 与 FastMCP . 配置使用 <code>uv run</code> 创建一个与您指定的软件包相隔离的环境：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When manually configuring dependencies, the recommended approach is to use <code>uv</code> with FastMCP. The configuration uses <code>uv run</code> to create an isolated environment with your specified packages:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice-roller": {&#10;      "command": "uv",&#10;      "args": [&#10;        "run",&#10;        "--with", "fastmcp",&#10;        "--with", "pandas",&#10;        "--with", "requests", &#10;        "fastmcp",&#10;        "run",&#10;        "path/to/your/server.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>在配置中也可以手动指定 Python 版本和项目目录。 添加 <code>--python</code> 以使用特定的 Python 版本，或 <code>--project</code> 在项目目录内运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also manually specify Python versions and project directories in your configuration. Add <code>--python</code> to use a specific Python version, or <code>--project</code> to run within a project directory:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice-roller": {&#10;      "command": "uv",&#10;      "args": [&#10;        "run",&#10;        "--python", "3.11",&#10;        "--project", "/path/to/project",&#10;        "--with", "fastmcp",&#10;        "fastmcp",&#10;        "run",&#10;        "path/to/your/server.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>参数的顺序很重要： Python 版本和项目设置在软件包规范之前，在实际命令运行之前。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The order of arguments matters: Python version and project settings come before package specifications, which come before the actual command to run.</p></details>

**警告**

<p v-pre>- <code>uv</code> 必须安装和提供在您的系统 PATH。 Claude Desktop 运行在自己的孤立环境和需要 <code>uv</code> 管理依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uv</code> must be installed and available in your system PATH. Claude Desktop runs in its own isolated environment and needs <code>uv</code> to manage dependencies.</p></details>

<p v-pre>-在macOS上，建议在全球安装 <code>uv</code> 与Homebrew，这样 Claude Desktop 就可以检测到： <code>brew install uv</code> . 安装 <code>uv</code> 与其他方法可能无法使其 Claude Desktop 访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- On macOS, it is recommended to install <code>uv</code> globally with Homebrew so that Claude Desktop will detect it: <code>brew install uv</code>. Installing <code>uv</code> with other methods may not make it accessible to Claude Desktop.</p></details>

#### 环境变量

<p v-pre>您也可以在配置中指定环境变量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also specify environment variables in the configuration:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather-server": {&#10;      "command": "python",&#10;      "args": ["path/to/weather_server.py"],&#10;      "env": {&#10;        "API_KEY": "your-api-key",&#10;        "DEBUG": "true"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

**警告**

<p v-pre>Claude Desktop 在完全隔离的环境中运行服务器，无法访问您的 shell 环境或本地安装的应用程序。 您必须明确通过您服务器需要的任何环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Desktop runs servers in a completely isolated environment with no access to your shell environment or locally installed applications. You must explicitly pass any environment variables your server needs.</p></details>

## 远程服务器

<p v-pre>Claude·Pro,Max,Team，和企业号计划中的用户通过集成，拥有一流的远程服务器支持。 对于其他用户，或作为替代方法， FastMCP 可以创建代理服务器，将请求转发到远程的HTTP服务器。 您可以在 Claude Desktop 中安装代理服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Users on Claude Pro, Max, Team, and Enterprise plans have first-class remote server support via integrations. For other users, or as an alternative approach, FastMCP can create a proxy server that forwards requests to a remote HTTP server. You can install the proxy server in Claude Desktop.</p></details>

<p v-pre>创建连接到远程 HTTP 服务器的代理服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a proxy server that connects to a remote HTTP server:</p></details>

`python proxy_server.py`

<pre v-pre><code>from fastmcp.server import create_proxy&#10;&#10;# Create a proxy to a remote server&#10;proxy = create_proxy(&#10;    "https://example.com/mcp",&#10;    name="Remote Server Proxy"&#10;)&#10;&#10;if __name__ == "__main__":&#10;    proxy.run()  # Runs via STDIO for Claude Desktop</code></pre>

### 身份认证

<p v-pre>对于认证的远程服务器，请按照客户端认证文档中的引导创建认证客户端，并将其传递给代理服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For authenticated remote servers, create an authenticated client following the guidance in the client auth documentation and pass it to the proxy:</p></details>

[Bearer 令牌认证](/mcp/fastmcp/clients/auth/bearer)

`python auth_proxy_server.py`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import BearerAuth&#10;from fastmcp.server import create_proxy&#10;&#10;# Create authenticated client&#10;client = Client(&#10;    "https://api.example.com/mcp",&#10;    auth=BearerAuth(token="your-access-token")&#10;)&#10;&#10;# Create proxy using the authenticated client&#10;proxy = create_proxy(client, name="Authenticated Proxy")&#10;&#10;if __name__ == "__main__":&#10;    proxy.run()</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
