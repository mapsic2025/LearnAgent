---
title: "Gemini CLI 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Gemini CLI 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/gemini-cli.mdx) · [中文站对照](https://fastmcp.cn/integrations/gemini-cli)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在双子座 CLI 中安装和使用 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install and use FastMCP servers in Gemini CLI</p></details>

**本地运行**　此集成侧重通过 stdio 运行本地服务。远程 HTTP 或 SSE 服务请使用客户端原生配置。

<p v-pre>双子座CLI通过包括STIO,SSE，和HTTP在内的多种传输方法支持 MCP 服务器，允许您通过自定义工具，资源，以及来自您的 FastMCP 服务器的提示来扩展双子座的能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gemini CLI supports MCP servers through multiple transport methods including STDIO, SSE, and HTTP, allowing you to extend Gemini's capabilities with custom tools, resources, and prompts from your FastMCP servers.</p></details>

[Gemini CLI](https://geminicli.com/)

## 所需经费

<p v-pre>此集成使用 STDIO 运算来运行您的 FastMCP 服务器本地化。 对于远程部署，可以使用HTTP或SSE传输运行自己的 FastMCP 服务器，并直接使用双子座CLI的内置 MCP 管理命令配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This integration uses STDIO transport to run your FastMCP server locally. For remote deployments, you can run your FastMCP server with HTTP or SSE transport and configure it directly using Gemini CLI's built-in MCP management commands.</p></details>

## 创建服务器

<p v-pre>本指南中的例子将使用以下简单的骰子滚动服务器，保存为 <code>server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples in this guide will use the following simple dice-rolling server, saved as <code>server.py</code>.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 安装服务器

### FastMCP 国家劳工局

**引入版本**　2.13.0

<p v-pre>在双子座CLI中安装一个 FastMCP 服务器的最简单方法是使用 <code>fastmcp install gemini-cli</code> 命令。 这自动处理配置，依赖管理，并称双子座CLI的内置 MCP 管理系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to install a FastMCP server in Gemini CLI is using the <code>fastmcp install gemini-cli</code> command. This automatically handles the configuration, dependency management, and calls Gemini CLI's built-in MCP management system.</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py</code></pre>

<p v-pre>安装命令支持与 <code>run</code> 命令相同的 <code>file.py:object</code> 注解。 如果没有指定对象，它将自动查找文件内一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的 FastMCP 服务器对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The install command supports the same <code>file.py:object</code> notation as the <code>run</code> command. If no object is specified, it will automatically look for a FastMCP server object named <code>mcp</code>, <code>server</code>, or <code>app</code> in your file:</p></details>

`bash`

<pre v-pre><code># These are equivalent if your server object is named 'mcp'&#10;fastmcp install gemini-cli server.py&#10;fastmcp install gemini-cli server.py:mcp&#10;&#10;# Use explicit object name if your server has a different name&#10;fastmcp install gemini-cli server.py:my_custom_server</code></pre>

<p v-pre>该命令会自动配置服务器，并配有双子座CLI的 <code>gemini mcp add</code> 命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The command will automatically configure the server with Gemini CLI's <code>gemini mcp add</code> command.</p></details>

#### 依赖关系

<p v-pre>FastMCP 为您的双子座 CLI 服务器提供灵活的依赖管理选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides flexible dependency management options for your Gemini CLI servers:</p></details>

<p v-pre>单个包：使用 <code>--with</code> 旗来指定您的服务器需要的包。 您可以多次使用此参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Individual packages: Use the <code>--with</code> flag to specify packages your server needs. You can use this flag multiple times:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py --with pandas --with requests</code></pre>

<p v-pre>要求文件：如果您维护一个带有所有依赖性的文件 <code>requirements.txt</code> ，请使用 <code>--with-requirements</code> 来安装它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requirements file: If you maintain a <code>requirements.txt</code> file with all your dependencies, use <code>--with-requirements</code> to install them:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py --with-requirements requirements.txt</code></pre>

<p v-pre>可编辑软件包：对于正在开发的本地软件包，使用 <code>--with-editable</code> 以可编辑模式安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Editable packages: For local packages under development, use <code>--with-editable</code> to install them in editable mode:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py --with-editable ./my-local-package</code></pre>

<p v-pre>或者，您可以使用一个 <code>fastmcp.json</code> 配置文件(建议):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alternatively, you can use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  }&#10;}</code></pre>

<p v-pre>将配置文件传递到安装命令以取代服务器文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the configuration file to the install command in place of the server file:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli fastmcp.json</code></pre>

#### Python 版本和项目配置

<p v-pre>使用这些选项控制您的服务器的环境 Python :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control the Python environment for your server with these options:</p></details>

<p v-pre>Python 版本：使用 <code>--python</code> 指定您的服务器需要哪个 Python 版本。 当您的服务器需要特定 Python 特性时，这保证了兼容性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Python version: Use <code>--python</code> to specify which Python version your server requires. This ensures compatibility when your server needs specific Python features:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py --python 3.11</code></pre>

<p v-pre>项目目录：使用 <code>--project</code> 来选择包含您 MCP 服务器的目录 <code>pyproject.toml</code> . FastMCP 将此传递给 <code>uv run --project</code> ，它发现了项目的配置，并将其依赖性安装到项目环境中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Project directory: Use <code>--project</code> to select the directory containing your MCP server's <code>pyproject.toml</code>. FastMCP passes this to <code>uv run --project</code>, which discovers the project's configuration and installs its dependencies into the project environment:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli /path/to/mcp-server/server.py --project /path/to/mcp-server</code></pre>

<p v-pre><code>--project</code> 选择 Python 环境而不改变服务器的工作目录。 如果您的服务器读取了本地文件，请使用绝对路径或相对于服务器文件解决它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--project</code> selects the Python environment without changing the server's working directory. If your server reads local files, use absolute paths or resolve them relative to the server file.</p></details>

#### 环境变量

<p v-pre>如果您的服务器需要环境变量(如 API 密钥)，您必须包含它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server needs environment variables (like API keys), you must include them:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py --name "Weather Server" \&#10;  --env API_KEY=your-api-key \&#10;  --env DEBUG=true</code></pre>

<p v-pre>或者从一个 <code>.env</code> 文件装入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or load them from a <code>.env</code> file:</p></details>

`bash`

<pre v-pre><code>fastmcp install gemini-cli server.py --name "Weather Server" --env-file .env</code></pre>

**警告**

<p v-pre>双子座CLI必须安装。 集成时寻找双子座CLI，并使用 <code>gemini mcp add</code> 命令来注册服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gemini CLI must be installed. The integration looks for the Gemini CLI and uses the <code>gemini mcp add</code> command to register servers.</p></details>

### 手动配置

<p v-pre>对于配置的更多控制，可以手动使用双子座CLI的内置 MCP 管理命令。 这可以直接控制您的服务器的启动方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control over the configuration, you can manually use Gemini CLI's built-in MCP management commands. This gives you direct control over how your server is launched:</p></details>

`bash`

<pre v-pre><code># Add a server with custom configuration&#10;gemini mcp add dice-roller uv -- run --with fastmcp fastmcp run server.py&#10;&#10;# Add with environment variables&#10;gemini mcp add weather-server -e API_KEY=secret -e DEBUG=true uv -- run --with fastmcp fastmcp run server.py&#10;&#10;# Add with specific scope (user, or project)&#10;gemini mcp add my-server --scope user uv -- run --with fastmcp fastmcp run server.py</code></pre>

<p v-pre>您也可以手动指定您的双子座 CLI 命令中的 Python 版本和工程目录：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also manually specify Python versions and project directories in your Gemini CLI commands:</p></details>

`bash`

<pre v-pre><code># With specific Python version&#10;gemini mcp add ml-server uv -- run --python 3.11 --with fastmcp fastmcp run server.py&#10;&#10;# Within a project directory&#10;gemini mcp add project-server uv -- run --project /path/to/project --with fastmcp fastmcp run server.py</code></pre>

## 使用服务器

<p v-pre>一旦安装了您的服务器，就可以开始使用你的 FastMCP 服务器，并配有双子座CLI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once your server is installed, you can start using your FastMCP server with Gemini CLI.</p></details>

<p v-pre>试着问双子座之类的问题：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try asking Gemini something like:</p></details>

<p v-pre>"给我掷骰子"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; "Roll some dice for me"</p></details>

<p v-pre>双子座会自动检测你的 <code>roll_dice</code> 工具，并使用它来满足你的要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gemini will automatically detect your <code>roll_dice</code> tool and use it to fulfill your request.</p></details>

<p v-pre>双子座CLI现在可以访问所有工具，并提示您在您的 FastMCP 服务器中定义的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gemini CLI can now access all the tools and prompts you've defined in your FastMCP server.</p></details>

<p v-pre>如果您的服务器提供了提示，您可以用它们作为斜线命令 <code>/prompt_name</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server provides prompts, you can use them as slash commands with <code>/prompt_name</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
