---
title: "Claude Code 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Claude Code 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/claude-code.mdx) · [中文站对照](https://fastmcp.cn/integrations/claude-code)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Claude Code 安装和使用 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install and use FastMCP servers in Claude Code</p></details>

**本地运行**　此集成侧重通过 stdio 运行本地服务。远程 HTTP 或 SSE 服务请使用客户端原生配置。

<p v-pre>Claude Code 支持 MCP 通过包括STIO、SSE和HTTP在内的多种传输方法，服务器可以使您通过自定义工具、资源以及来自您的提示来扩展Claude的能力。 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Code supports MCP servers through multiple transport methods including STDIO, SSE, and HTTP, allowing you to extend Claude's capabilities with custom tools, resources, and prompts from your FastMCP servers.</p></details>

[Claude Code](https://docs.anthropic.com/en/docs/claude-code)

## 所需经费

<p v-pre>此集成使用 STDIO 运算来运行您的 FastMCP 服务器本地化。 对于远程部署，可以使用HTTP或SSE传输运行自己的 FastMCP 服务器，并直接使用 Claude Code 的内置 MCP 管理命令来配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This integration uses STDIO transport to run your FastMCP server locally. For remote deployments, you can run your FastMCP server with HTTP or SSE transport and configure it directly using Claude Code's built-in MCP management commands.</p></details>

## 创建服务器

<p v-pre>本指南中的例子将使用以下简单的骰子滚动服务器，保存为 <code>server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples in this guide will use the following simple dice-rolling server, saved as <code>server.py</code>.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 安装服务器

### FastMCP 国家劳工局

**引入版本**　2.10.3

<p v-pre>Claude Code 中最容易安装一个 FastMCP 服务器的方法是使用 <code>fastmcp install claude-code</code> 命令。 这可以自动处理配置，依赖管理，并调用 Claude Code 的内置 MCP 管理系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to install a FastMCP server in Claude Code is using the <code>fastmcp install claude-code</code> command. This automatically handles the configuration, dependency management, and calls Claude Code's built-in MCP management system.</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py</code></pre>

<p v-pre>安装命令支持与 <code>run</code> 命令相同的 <code>file.py:object</code> 注解。 如果没有指定对象，它将自动查找文件内一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的 FastMCP 服务器对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The install command supports the same <code>file.py:object</code> notation as the <code>run</code> command. If no object is specified, it will automatically look for a FastMCP server object named <code>mcp</code>, <code>server</code>, or <code>app</code> in your file:</p></details>

`bash`

<pre v-pre><code># These are equivalent if your server object is named 'mcp'&#10;fastmcp install claude-code server.py&#10;fastmcp install claude-code server.py:mcp&#10;&#10;# Use explicit object name if your server has a different name&#10;fastmcp install claude-code server.py:my_custom_server</code></pre>

<p v-pre>该命令会自动配置服务器，使用 Claude Code 的 <code>claude mcp add</code> 命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The command will automatically configure the server with Claude Code's <code>claude mcp add</code> command.</p></details>

#### 依赖关系

<p v-pre>FastMCP 为您的 Claude Code 服务器提供灵活的依赖管理选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides flexible dependency management options for your Claude Code servers:</p></details>

<p v-pre>单个包：使用 <code>--with</code> 旗来指定您的服务器需要的包。 您可以多次使用此参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Individual packages: Use the <code>--with</code> flag to specify packages your server needs. You can use this flag multiple times:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py --with pandas --with requests</code></pre>

<p v-pre>要求文件：如果您维护一个带有所有依赖性的文件 <code>requirements.txt</code> ，请使用 <code>--with-requirements</code> 来安装它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requirements file: If you maintain a <code>requirements.txt</code> file with all your dependencies, use <code>--with-requirements</code> to install them:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py --with-requirements requirements.txt</code></pre>

<p v-pre>可编辑软件包：对于正在开发的本地软件包，使用 <code>--with-editable</code> 以可编辑模式安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Editable packages: For local packages under development, use <code>--with-editable</code> to install them in editable mode:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py --with-editable ./my-local-package</code></pre>

<p v-pre>或者，您可以使用一个 <code>fastmcp.json</code> 配置文件(建议):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alternatively, you can use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  }&#10;}</code></pre>

<p v-pre>将配置文件传递到安装命令以取代服务器文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the configuration file to the install command in place of the server file:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code fastmcp.json</code></pre>

#### Python 版本和项目配置

<p v-pre>使用这些选项控制您的服务器的环境 Python :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control the Python environment for your server with these options:</p></details>

<p v-pre>Python 版本：使用 <code>--python</code> 指定您的服务器需要哪个 Python 版本。 当您的服务器需要特定 Python 特性时，这保证了兼容性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Python version: Use <code>--python</code> to specify which Python version your server requires. This ensures compatibility when your server needs specific Python features:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py --python 3.11</code></pre>

<p v-pre>项目目录：使用 <code>--project</code> 来选择包含您 MCP 服务器的目录 <code>pyproject.toml</code> . FastMCP 将此传递给 <code>uv run --project</code> ，它发现了项目的配置，并将其依赖性安装到项目环境中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Project directory: Use <code>--project</code> to select the directory containing your MCP server's <code>pyproject.toml</code>. FastMCP passes this to <code>uv run --project</code>, which discovers the project's configuration and installs its dependencies into the project environment:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code /path/to/mcp-server/server.py --project /path/to/mcp-server</code></pre>

<p v-pre><code>--project</code> 选择 Python 环境而不改变服务器的工作目录。 如果您的服务器读取了本地文件，请使用绝对路径或相对于服务器文件解决它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--project</code> selects the Python environment without changing the server's working directory. If your server reads local files, use absolute paths or resolve them relative to the server file.</p></details>

#### 环境变量

<p v-pre>如果您的服务器需要环境变量(如 API 密钥)，您必须包含它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server needs environment variables (like API keys), you must include them:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py --name "Weather Server" \&#10;  --env API_KEY=your-api-key \&#10;  --env DEBUG=true</code></pre>

<p v-pre>或者从一个 <code>.env</code> 文件装入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or load them from a <code>.env</code> file:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-code server.py --name "Weather Server" --env-file .env</code></pre>

**警告**

<p v-pre>Claude Code 必须安装。 集成在您的 <code>PATH</code> 上寻找 <code>claude</code> 可执行文件，然后在常见的安装位置，如 <code>~/.claude/local/claude</code> ，并使用 <code>claude mcp add</code> 命令来注册服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Code must be installed. The integration looks for the <code>claude</code> executable on your <code>PATH</code>, then in common install locations such as <code>~/.claude/local/claude</code>, and uses the <code>claude mcp add</code> command to register servers.</p></details>

### 手动配置

<p v-pre>对于更多的配置控制，可以手动使用 Claude Code 的内置 MCP 管理命令。 这可以直接控制您的服务器的启动方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control over the configuration, you can manually use Claude Code's built-in MCP management commands. This gives you direct control over how your server is launched:</p></details>

`bash`

<pre v-pre><code># Add a server with custom configuration&#10;claude mcp add dice-roller -- uv run --with fastmcp fastmcp run server.py&#10;&#10;# Add with environment variables&#10;claude mcp add weather-server -e API_KEY=secret -e DEBUG=true -- uv run --with fastmcp fastmcp run server.py&#10;&#10;# Add with specific scope (local, user, or project)&#10;claude mcp add my-server --scope user -- uv run --with fastmcp fastmcp run server.py</code></pre>

<p v-pre>您也可以手动指定 Python 版本和工程目录在您的 Claude Code 命令中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also manually specify Python versions and project directories in your Claude Code commands:</p></details>

`bash`

<pre v-pre><code># With specific Python version&#10;claude mcp add ml-server -- uv run --python 3.11 --with fastmcp fastmcp run server.py&#10;&#10;# Within a project directory&#10;claude mcp add project-server -- uv run --project /path/to/project --with fastmcp fastmcp run server.py</code></pre>

## 使用服务器

<p v-pre>一旦安装了您的服务器，您就可以开始使用您的 FastMCP 服务器，并配有 Claude Code .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once your server is installed, you can start using your FastMCP server with Claude Code.</p></details>

<p v-pre>试着问Claude一些类似的东西：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try asking Claude something like:</p></details>

<p v-pre>"给我掷骰子"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; "Roll some dice for me"</p></details>

<p v-pre>Claude会自动检测到你的 <code>roll_dice</code> 工具，并使用它来满足你的要求，还原一些诸如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude will automatically detect your <code>roll_dice</code> tool and use it to fulfill your request, returning something like:</p></details>

<p v-pre>我会为你掷骰子! 结果是：[4,2,6]</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; I'll roll some dice for you! Here are your results: [4, 2, 6]</p></details>

<p v-pre>&gt;</p>

<p v-pre>你掷了三骰子，得到一个4，一个2，一个6!</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; You rolled three dice and got a 4, a 2, and a 6!</p></details>

<p v-pre>Claude Code 现在可以访问所有工具，资源，并提示您在您的 FastMCP 服务器中定义的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Claude Code can now access all the tools, resources, and prompts you've defined in your FastMCP server.</p></details>

<p v-pre>如果您的服务器提供了资源，您可以用 <code>@</code> 引用它们，使用格式 <code>@server:protocol://resource/path</code> 。 如果您的服务器提供了提示，您可以用它们作为斜线命令 <code>/mcp__servername__promptname</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server provides resources, you can reference them with <code>@</code> mentions using the format <code>@server:protocol://resource/path</code>. If your server provides prompts, you can use them as slash commands with <code>/mcp__servername__promptname</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
