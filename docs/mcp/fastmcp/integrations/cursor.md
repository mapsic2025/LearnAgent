---
title: "Cursor 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Cursor 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/cursor.mdx) · [中文站对照](https://fastmcp.cn/integrations/cursor)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在光标中安装和使用 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install and use FastMCP servers in Cursor</p></details>

**本地运行**　此集成侧重通过 stdio 运行本地服务。远程 HTTP 或 SSE 服务请使用客户端原生配置。

<p v-pre>Cursor通过包括STDIO,SSE，和 Streamable HTTP 在内的多种传输方法支持 MCP 服务器，允许您用自定义的工具，资源，以及来自您的 FastMCP 服务器的提示来扩展Cursor的AI助手。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor supports MCP servers through multiple transport methods including STDIO, SSE, and Streamable HTTP, allowing you to extend Cursor's AI assistant with custom tools, resources, and prompts from your FastMCP servers.</p></details>

[Cursor](https://www.cursor.com/)

## 所需经费

<p v-pre>此集成使用 STDIO 运算来运行您的 FastMCP 服务器本地化。 对于远程部署，您可以用HTTP或SSE传输运行您的 FastMCP 服务器，并在光标的设置中直接配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This integration uses STDIO transport to run your FastMCP server locally. For remote deployments, you can run your FastMCP server with HTTP or SSE transport and configure it directly in Cursor's settings.</p></details>

## 创建服务器

<p v-pre>本指南中的例子将使用以下简单的骰子滚动服务器，保存为 <code>server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples in this guide will use the following simple dice-rolling server, saved as <code>server.py</code>.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 安装服务器

### FastMCP 国家劳工局

**引入版本**　2.10.3

<p v-pre>在 Cursor 中安装一个 FastMCP 服务器的最简单的方法是使用 <code>fastmcp install cursor</code> 命令。 这可以自动处理配置，依赖管理，并打开Cursor，并带有深链接以安装服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to install a FastMCP server in Cursor is using the <code>fastmcp install cursor</code> command. This automatically handles the configuration, dependency management, and opens Cursor with a deeplink to install the server.</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py</code></pre>

#### 工作空间安装

**引入版本**　2.12.0

<p v-pre>默认情况下， FastMCP 为Cursor在全球安装服务器。 您也可以使用 <code>--workspace</code> 旗向项目特定的工作空间安装服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP installs servers globally for Cursor. You can also install servers to project-specific workspaces using the <code>--workspace</code> flag:</p></details>

`bash`

<pre v-pre><code># Install to current directory's .cursor/ folder&#10;fastmcp install cursor server.py --workspace .&#10;&#10;# Install to specific workspace&#10;fastmcp install cursor server.py --workspace /path/to/project</code></pre>

<p v-pre>这在指定的工作空间目录中创建了 <code>.cursor/mcp.json</code> 配置文件，允许不同的项目拥有自己的 MCP 服务器配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This creates a <code>.cursor/mcp.json</code> configuration file in the specified workspace directory, allowing different projects to have their own MCP server configurations.</p></details>

<p v-pre>安装命令支持与 <code>run</code> 命令相同的 <code>file.py:object</code> 注解。 如果没有指定对象，它将自动查找文件内一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的 FastMCP 服务器对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The install command supports the same <code>file.py:object</code> notation as the <code>run</code> command. If no object is specified, it will automatically look for a FastMCP server object named <code>mcp</code>, <code>server</code>, or <code>app</code> in your file:</p></details>

`bash`

<pre v-pre><code># These are equivalent if your server object is named 'mcp'&#10;fastmcp install cursor server.py&#10;fastmcp install cursor server.py:mcp&#10;&#10;# Use explicit object name if your server has a different name&#10;fastmcp install cursor server.py:my_custom_server</code></pre>

<p v-pre>在运行命令后，光标会自动打开并提示您安装服务器。 命令将是 <code>uv</code> ，由于这是 Python STIO服务器，预计会这样。 点击“ 安装” 以确认：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After running the command, Cursor will open automatically and prompt you to install the server. The command will be <code>uv</code>, which is expected as this is a Python STDIO server. Click "Install" to confirm:</p></details>

<p v-pre>Cursor's Antround MCP 用于 Dice Roller 的服务器对话框，类型为 stdio ，命令 uv，以及安装按钮</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor's Install MCP Server dialog for Dice Roller with type stdio, command uv, and an Install button</p></details>

#### 依赖关系

<p v-pre>FastMCP 为您的光标服务器提供多种管理依赖性的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP offers multiple ways to manage dependencies for your Cursor servers:</p></details>

<p v-pre>如果您的服务器在 <code>pyproject.toml</code> 中声明其依赖性，请使用 <code>--project</code> 选项来选择 Python 工程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server declares its dependencies in <code>pyproject.toml</code>, use the <code>--project</code> option to select that Python project.</p></details>

<p v-pre>单个包：使用 <code>--with</code> 旗来指定您的服务器需要的包。 您可以多次使用此参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Individual packages: Use the <code>--with</code> flag to specify packages your server needs. You can use this flag multiple times:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py --with pandas --with requests</code></pre>

<p v-pre>要求文件：对于有 <code>requirements.txt</code> 文件的项目，使用 <code>--with-requirements</code> 一次安装所有依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requirements file: For projects with a <code>requirements.txt</code> file, use <code>--with-requirements</code> to install all dependencies at once:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py --with-requirements requirements.txt</code></pre>

<p v-pre>可编辑软件包：开发本地软件包时，使用 <code>--with-editable</code> 在可编辑模式下安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Editable packages: When developing local packages, use <code>--with-editable</code> to install them in editable mode:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py --with-editable ./my-local-package</code></pre>

<p v-pre>或者，您可以使用一个 <code>fastmcp.json</code> 配置文件(建议):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alternatively, you can use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  }&#10;}</code></pre>

<p v-pre>将配置文件传递到安装命令以取代服务器文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the configuration file to the install command in place of the server file:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor fastmcp.json</code></pre>

#### Python 版本和项目配置

<p v-pre>控制您的服务器 Python 环境，并使用这些选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control your server's Python environment with these options:</p></details>

<p v-pre>Python 版本：使用 <code>--python</code> 指定您的服务器应该使用哪个 Python 版本。 当您的服务器需要特定 Python 特性时，这一点至关重要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Python version: Use <code>--python</code> to specify which Python version your server should use. This is essential when your server requires specific Python features:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py --python 3.11</code></pre>

<p v-pre>项目目录：使用 <code>--project</code> 来选择包含您 MCP 服务器的目录 <code>pyproject.toml</code> . FastMCP 将此传递给 <code>uv run --project</code> ，它发现了项目的配置，并将其依赖性安装到项目环境中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Project directory: Use <code>--project</code> to select the directory containing your MCP server's <code>pyproject.toml</code>. FastMCP passes this to <code>uv run --project</code>, which discovers the project's configuration and installs its dependencies into the project environment:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor /path/to/mcp-server/server.py --project /path/to/mcp-server</code></pre>

<p v-pre><code>--project</code> 选择服务器的 Python 环境。 <code>--workspace</code> 选择 FastMCP 写 <code>.cursor/mcp.json</code> 的光标工作空间。 当您 MCP 服务器和编辑工作空间在不同目录中运行时，既使用它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--project</code> selects the server's Python environment. <code>--workspace</code> selects the Cursor workspace where FastMCP writes <code>.cursor/mcp.json</code>. Use both when your MCP server and editor workspace live in different directories:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor /path/to/mcp-server/server.py \&#10;    --project /path/to/mcp-server \&#10;    --workspace /path/to/editor-workspace</code></pre>

<p v-pre><code>--project</code> 服务器的工作目录不更改。 如果您的服务器读取了本地文件，请使用绝对路径或相对于服务器文件解决它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--project</code> does not change the server's working directory. If your server reads local files, use absolute paths or resolve them relative to the server file.</p></details>

#### 环境变量

**警告**

<p v-pre>cursor在完全孤立的环境中运行服务器，无法访问您的 shell 环境或本地安装的应用程序。 您必须明确通过您服务器需要的任何环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor runs servers in a completely isolated environment with no access to your shell environment or locally installed applications. You must explicitly pass any environment variables your server needs.</p></details>

<p v-pre>如果您的服务器需要环境变量(如 API 密钥)，您必须包含它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server needs environment variables (like API keys), you must include them:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py --name "Weather Server" \&#10;  --env API_KEY=your-api-key \&#10;  --env DEBUG=true</code></pre>

<p v-pre>或者从一个 <code>.env</code> 文件装入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or load them from a <code>.env</code> file:</p></details>

`bash`

<pre v-pre><code>fastmcp install cursor server.py --name "Weather Server" --env-file .env</code></pre>

**警告**

<p v-pre><code>uv</code> 必须安装和可用于您的系统 PATH. 光标运行在自己的孤立环境中，需要 <code>uv</code> 管理依赖性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>uv</code> must be installed and available in your system PATH. Cursor runs in its own isolated environment and needs <code>uv</code> to manage dependencies.</p></details>

### 生成 MCP JSON

**说明**

<p v-pre>利用上面的一流的集成来获得最佳经验。 MCP JSON生成对于高级使用案例，手动配置，或与其他工具的集成，都是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the first-class integration above for the best experience. The MCP JSON generation is useful for advanced use cases, manual configuration, or integration with other tools.</p></details>

<p v-pre>您可以生成 MCP JSON 配置，用于手动使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can generate MCP JSON configuration for manual use:</p></details>

`bash`

<pre v-pre><code># Generate configuration and output to stdout&#10;fastmcp install mcp-json server.py --name "Dice Roller" --with pandas&#10;&#10;# Copy configuration to clipboard for easy pasting&#10;fastmcp install mcp-json server.py --name "Dice Roller" --copy</code></pre>

<p v-pre>这会产生标准 <code>mcpServers</code> 配置格式，可以和任何 MCP - 兼容客户端使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This generates the standard <code>mcpServers</code> configuration format that can be used with any MCP-compatible client.</p></details>

### 手动配置

<p v-pre>对于配置的更多控制，可以手动编辑光标的配置文件。 配置文件位于：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control over the configuration, you can manually edit Cursor's configuration file. The configuration file is located at:</p></details>

<p v-pre>-所有平台： <code>~/.cursor/mcp.json</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- All platforms: <code>~/.cursor/mcp.json</code></p></details>

<p v-pre>配置文件是一个带有 <code>mcpServers</code> 键的JSON对象，包含每个 MCP 服务器的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configuration file is a JSON object with a <code>mcpServers</code> key, which contains the configuration for each MCP server.</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice-roller": {&#10;      "command": "python",&#10;      "args": ["path/to/your/server.py"]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>更新配置文件后，您的服务器应该在 Cursor 中可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After updating the configuration file, your server should be available in Cursor.</p></details>

#### 依赖关系

<p v-pre>如果您的服务器有依赖性，您可以使用 <code>uv</code> 或另一个软件包管理器来设置环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server has dependencies, you can use <code>uv</code> or another package manager to set up the environment.</p></details>

<p v-pre>当手动配置依赖时，建议的方法是使用 <code>uv</code> 与 FastMCP . 配置应该使用 <code>uv run</code> 创建一个与您指定的软件包相隔的环境：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When manually configuring dependencies, the recommended approach is to use <code>uv</code> with FastMCP. The configuration should use <code>uv run</code> to create an isolated environment with your specified packages:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice-roller": {&#10;      "command": "uv",&#10;      "args": [&#10;        "run",&#10;        "--with", "fastmcp",&#10;        "--with", "pandas",&#10;        "--with", "requests", &#10;        "fastmcp",&#10;        "run",&#10;        "path/to/your/server.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>您也可以手动指定配置中的 Python 版本和工程目录：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also manually specify Python versions and project directories in your configuration:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "dice-roller": {&#10;      "command": "uv",&#10;      "args": [&#10;        "run",&#10;        "--python", "3.11",&#10;        "--project", "/path/to/project",&#10;        "--with", "fastmcp",&#10;        "fastmcp",&#10;        "run",&#10;        "path/to/your/server.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>注意论证顺序很重要： Python 版本和项目设置应先于包规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note that the order of arguments is important: Python version and project settings should come before package specifications.</p></details>

**警告**

<p v-pre><code>uv</code> 必须安装和可用于您的系统 PATH. 光标运行在自己的孤立环境中，需要 <code>uv</code> 管理依赖性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>uv</code> must be installed and available in your system PATH. Cursor runs in its own isolated environment and needs <code>uv</code> to manage dependencies.</p></details>

#### 环境变量

<p v-pre>您也可以在配置中指定环境变量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also specify environment variables in the configuration:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather-server": {&#10;      "command": "python",&#10;      "args": ["path/to/weather_server.py"],&#10;      "env": {&#10;        "API_KEY": "your-api-key",&#10;        "DEBUG": "true"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

**警告**

<p v-pre>cursor在完全孤立的环境中运行服务器，无法访问您的 shell 环境或本地安装的应用程序。 您必须明确通过您服务器需要的任何环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor runs servers in a completely isolated environment with no access to your shell environment or locally installed applications. You must explicitly pass any environment variables your server needs.</p></details>

## 使用服务器

<p v-pre>一旦安装了您的服务器，您就可以开始使用您的 FastMCP 服务器，配有Cursor的AI助手。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once your server is installed, you can start using your FastMCP server with Cursor's AI assistant.</p></details>

<p v-pre>试试问Cursor之类的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try asking Cursor something like:</p></details>

<p v-pre>"给我掷骰子"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; "Roll some dice for me"</p></details>

<p v-pre>光标会自动检测您的 <code>roll_dice</code> 工具，并使用它来满足您的请求，返回一些诸如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cursor will automatically detect your <code>roll_dice</code> tool and use it to fulfill your request, returning something like:</p></details>

<p v-pre>* 此处为您的骰子卷：4, 6, 4</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; 🎲 Here are your dice rolls: 4, 6, 4</p></details>

<p v-pre>&gt;</p>

<p v-pre>!你以14个总比分掷了3个骰子! 6号车的车价很高</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; You rolled 3 dice with a total of 14! The 6 was a nice high roll there!</p></details>

<p v-pre>AI助手现在可以访问所有的工具，资源，并提示您在您的 FastMCP 服务器中定义的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The AI assistant can now access all the tools, resources, and prompts you've defined in your FastMCP server.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
