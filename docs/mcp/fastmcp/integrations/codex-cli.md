---
title: "Codex CLI 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Codex CLI 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/codex-cli.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在 Codex CLI 中安装和使用 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install and use FastMCP servers in Codex CLI</p></details>

**本地运行**　此集成侧重通过 stdio 运行本地服务。远程 HTTP 或 SSE 服务请使用客户端原生配置。

<p v-pre>Codex CLI支持 MCP 服务器通过STDIO和 Streamable HTTP ，允许您从您的 FastMCP 服务器中使用自定义工具扩展Codex.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Codex CLI supports MCP servers over STDIO and Streamable HTTP, allowing you to extend Codex with custom tools from your FastMCP servers.</p></details>

[Codex CLI](https://learn.chatgpt.com/docs/codex/cli)

## 所需经费

<p v-pre>此集成使用 STDIO 运算来运行您的 FastMCP 服务器本地化。 对于远程部署，可以使用HTTP传输运行自己的 FastMCP 服务器，并直接使用Codex CLI的内置 MCP 管理命令配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This integration uses STDIO transport to run your FastMCP server locally. For remote deployments, you can run your FastMCP server with HTTP transport and configure it directly using Codex CLI's built-in MCP management commands.</p></details>

## 创建服务器

<p v-pre>本指南中的例子将使用以下简单的骰子滚动服务器，保存为 <code>server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples in this guide will use the following simple dice-rolling server, saved as <code>server.py</code>.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 安装服务器

### FastMCP 国家劳工局

<p v-pre>在 Codex CLI 中安装一个 FastMCP 服务器的最简单的方法是使用 <code>fastmcp install codex-cli</code> 命令。 这可以自动处理配置，依赖管理，并调用Codex CLI的内置 MCP 管理系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to install a FastMCP server in Codex CLI is using the <code>fastmcp install codex-cli</code> command. This automatically handles the configuration, dependency management, and calls Codex CLI's built-in MCP management system.</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli server.py</code></pre>

<p v-pre>安装命令支持与 <code>run</code> 命令相同的 <code>file.py:object</code> 注解。 如果没有指定对象，它将自动查找文件内一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的 FastMCP 服务器对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The install command supports the same <code>file.py:object</code> notation as the <code>run</code> command. If no object is specified, it will automatically look for a FastMCP server object named <code>mcp</code>, <code>server</code>, or <code>app</code> in your file:</p></details>

`bash`

<pre v-pre><code># These are equivalent if your server object is named 'mcp'&#10;fastmcp install codex-cli server.py&#10;fastmcp install codex-cli server.py:mcp&#10;&#10;# Use explicit object name if your server has a different name&#10;fastmcp install codex-cli server.py:my_custom_server</code></pre>

<p v-pre>命令用 Codex CLI 的 <code>codex mcp add</code> 命令注册服务器，它取代任何已经拥有相同名称的服务器。 Codex不接受服务器名称中的空格，因此它们成为连字符：这个服务器被添加为 <code>Dice-Roller</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The command registers the server with Codex CLI's <code>codex mcp add</code> command, which replaces any server that already has the same name. Codex doesn't accept spaces in server names, so they become hyphens: this server is added as <code>Dice-Roller</code>.</p></details>

#### 依赖关系

<p v-pre>使用 <code>--with</code> 旗来指定您的服务器需要的软件包。 您可以多次使用此参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the <code>--with</code> flag to specify packages your server needs. You can use this flag multiple times:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli server.py --with pandas --with requests</code></pre>

<p v-pre>使用 <code>--with-requirements</code> 从要求文件安装，或 <code>--with-editable</code> 用于正在开发的本地软件包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--with-requirements</code> to install from a requirements file, or <code>--with-editable</code> for a local package under development:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli server.py --with-requirements requirements.txt&#10;fastmcp install codex-cli server.py --with-editable ./my-local-package</code></pre>

<p v-pre>或者，您可以使用一个 <code>fastmcp.json</code> 配置文件(建议):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alternatively, you can use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  }&#10;}</code></pre>

<p v-pre>将配置文件传递到安装命令以取代服务器文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the configuration file to the install command in place of the server file:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli fastmcp.json</code></pre>

#### Python 版本和项目配置

<p v-pre>使用 <code>--python</code> 指定您的服务器需要的 Python 版本：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--python</code> to specify which Python version your server requires:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli server.py --python 3.11</code></pre>

<p v-pre>使用 <code>--project</code> 来选择包含您 MCP 服务器的 <code>pyproject.toml</code> 的目录：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--project</code> to select the directory containing your MCP server's <code>pyproject.toml</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli /path/to/mcp-server/server.py --project /path/to/mcp-server</code></pre>

<p v-pre><code>--project</code> 选择 Python 环境而不改变服务器的工作目录。 如果您的服务器读取了本地文件，请使用绝对路径或相对于服务器文件解决它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>--project</code> selects the Python environment without changing the server's working directory. If your server reads local files, use absolute paths or resolve them relative to the server file.</p></details>

#### 环境变量

<p v-pre>如果您的服务器需要环境变量(如 API 密钥)，您必须包含它们：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server needs environment variables (like API keys), you must include them:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli server.py --name weather-server \&#10;  --env API_KEY=your-api-key \&#10;  --env DEBUG=true</code></pre>

<p v-pre>或者从一个 <code>.env</code> 文件装入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or load them from a <code>.env</code> file:</p></details>

`bash`

<pre v-pre><code>fastmcp install codex-cli server.py --name weather-server --env-file .env</code></pre>

**警告**

<p v-pre>代码CLI必须安装。 集成在您的 <code>PATH</code> 上寻找 <code>codex</code> 可执行文件，并使用 <code>codex mcp add</code> 命令来注册服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Codex CLI must be installed. The integration looks for the <code>codex</code> executable on your <code>PATH</code> and uses the <code>codex mcp add</code> command to register servers.</p></details>

### 手动配置

<p v-pre>对于配置的更多控制，可以手动使用Codex CLI的内置 MCP 管理命令。 这可以直接控制您的服务器的启动方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control over the configuration, you can manually use Codex CLI's built-in MCP management commands. This gives you direct control over how your server is launched:</p></details>

`bash`

<pre v-pre><code># Add a server with custom configuration&#10;codex mcp add dice-roller -- uv run --with fastmcp fastmcp run /path/to/server.py&#10;&#10;# Add with environment variables&#10;codex mcp add weather-server --env API_KEY=secret --env DEBUG=true -- uv run --with fastmcp fastmcp run /path/to/server.py</code></pre>

<p v-pre>您也可以手动指定 Python 版本和工程目录在您的 Codex CLI 命令中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also manually specify Python versions and project directories in your Codex CLI commands:</p></details>

`bash`

<pre v-pre><code># With specific Python version&#10;codex mcp add ml-server -- uv run --python 3.11 --with fastmcp fastmcp run /path/to/server.py&#10;&#10;# Within a project directory&#10;codex mcp add project-server -- uv run --project /path/to/project --with fastmcp fastmcp run /path/to/server.py</code></pre>

## 使用服务器

<p v-pre>一旦安装了您的服务器，就可以开始使用带有Codex CLI的您的 FastMCP 服务器。 在 Codex会话中运行 <code>/mcp</code> 以查看您正在运行的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once your server is installed, you can start using your FastMCP server with Codex CLI. Run <code>/mcp</code> in a Codex session to see your active servers.</p></details>

<p v-pre>试着问一下Codex之类的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try asking Codex something like:</p></details>

<p v-pre>"给我掷骰子"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; "Roll some dice for me"</p></details>

<p v-pre>Codex会自动检测到您的 <code>roll_dice</code> 工具，并使用它来满足您的请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Codex will automatically detect your <code>roll_dice</code> tool and use it to fulfill your request.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
