---
title: "Goose 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Goose 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/goose.mdx) · [中文站对照](https://fastmcp.cn/integrations/goose)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>在鹅中安装和使用 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install and use FastMCP servers in Goose</p></details>

**本地运行**　此集成侧重通过 stdio 运行本地服务。远程 HTTP 或 SSE 服务请使用客户端原生配置。

<p v-pre>鹅是Block的开源AI代理，支持 MCP 服务器作为扩展。 FastMCP 可以使用其深链协议将您的服务器直接安装到鹅身上——一个命令打开鹅，并有一个安装对话框准备进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose is an open-source AI agent from Block that supports MCP servers as extensions. FastMCP can install your server directly into Goose using its deeplink protocol — one command opens Goose with an install dialog ready to go.</p></details>

[Goose](https://block.github.io/goose/)

## 所需经费

<p v-pre>这个集成利用了Goose的深链协议来注册您的服务器，作为运行于 <code>uvx</code> 的STDIO扩展。 一定是Goose安装在你的系统上深链路才能自动打开</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This integration uses Goose's deeplink protocol to register your server as a STDIO extension running via <code>uvx</code>. You must have Goose installed on your system for the deeplink to open automatically.</p></details>

<p v-pre>对于远程部署，请配置您的 FastMCP 服务器，并使用 HTTP 传输，直接使用 <code>goose configure</code> 或配置文件添加到 Goose 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For remote deployments, configure your FastMCP server with HTTP transport and add it to Goose directly using <code>goose configure</code> or the config file.</p></details>

## 创建服务器

<p v-pre>本指南中的例子将使用以下简单的骰子滚动服务器，保存为 <code>server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples in this guide will use the following simple dice-rolling server, saved as <code>server.py</code>.</p></details>

`python server.py`

<pre v-pre><code>import random&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="Dice Roller")&#10;&#10;@mcp.tool&#10;def roll_dice(n_dice: int) -&gt; list[int]:&#10;    """Roll `n_dice` 6-sided dice and return the results."""&#10;    return [random.randint(1, 6) for _ in range(n_dice)]&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 安装服务器

### FastMCP 国家劳工局

**引入版本**　3.0.0

<p v-pre>在鹅身上安装一个 FastMCP 服务器的最简单的方法是使用 <code>fastmcp install goose</code> 命令。 这会产生一个 <code>goose://</code> 深链接并打开，促使鹅安装服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The easiest way to install a FastMCP server in Goose is using the <code>fastmcp install goose</code> command. This generates a <code>goose://</code> deeplink and opens it, prompting Goose to install the server.</p></details>

`bash`

<pre v-pre><code>fastmcp install goose server.py</code></pre>

<p v-pre>安装命令支持与 <code>run</code> 命令相同的 <code>file.py:object</code> 注解。 如果没有指定对象，它将自动查找文件内一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的 FastMCP 服务器对象：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The install command supports the same <code>file.py:object</code> notation as the <code>run</code> command. If no object is specified, it will automatically look for a FastMCP server object named <code>mcp</code>, <code>server</code>, or <code>app</code> in your file:</p></details>

`bash`

<pre v-pre><code># These are equivalent if your server object is named 'mcp'&#10;fastmcp install goose server.py&#10;fastmcp install goose server.py:mcp&#10;&#10;# Use explicit object name if your server has a different name&#10;fastmcp install goose server.py:my_custom_server</code></pre>

<p v-pre>在引擎盖下，生成的命令使用 <code>uvx</code> 在孤立的环境中运行您的服务器。 Goose要求 <code>uvx</code> 而不是 <code>uv run</code> ，所以安装会产生一个命令，比如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under the hood, the generated command uses <code>uvx</code> to run your server in an isolated environment. Goose requires <code>uvx</code> rather than <code>uv run</code>, so the install produces a command like:</p></details>

`bash`

<pre v-pre><code>uvx --with pandas fastmcp run /path/to/server.py</code></pre>

#### 依赖关系

<p v-pre>使用 <code>--with</code> 旗来指定您服务器需要的额外软件包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the <code>--with</code> flag to specify additional packages your server needs:</p></details>

`bash`

<pre v-pre><code>fastmcp install goose server.py --with pandas --with requests</code></pre>

<p v-pre>或者，您可以使用一个 <code>fastmcp.json</code> 配置文件(建议):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Alternatively, you can use a <code>fastmcp.json</code> configuration file (recommended):</p></details>

`json fastmcp.json`

<pre v-pre><code>{&#10;  "$schema": "https://gofastmcp.com/public/schemas/fastmcp.json/v1.json",&#10;  "source": {&#10;    "path": "server.py",&#10;    "entrypoint": "mcp"&#10;  },&#10;  "environment": {&#10;    "dependencies": ["pandas", "requests"]&#10;  }&#10;}</code></pre>

<p v-pre>将配置文件传递到安装命令以取代服务器文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the configuration file to the install command in place of the server file:</p></details>

`bash`

<pre v-pre><code>fastmcp install goose fastmcp.json</code></pre>

#### Python 版本(简体中文)

<p v-pre>使用( U) <code>--python</code> 指定哪些 Python 您的服务器应该使用版本：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--python</code> to specify which Python version your server should use:</p></details>

`bash`

<pre v-pre><code>fastmcp install goose server.py --python 3.11</code></pre>

**说明**

<p v-pre>鹅安装使用 <code>uvx</code> ，不支持 <code>--project</code> , <code>--with-requirements</code> ，或 <code>--with-editable</code> . 如果需要这些选项，使用 <code>fastmcp install mcp-json</code> 生成完整的配置，并手动添加到Goose中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Goose install uses <code>uvx</code>, which does not support <code>--project</code>, <code>--with-requirements</code>, or <code>--with-editable</code>. If you need these options, use <code>fastmcp install mcp-json</code> to generate a full configuration and add it to Goose manually.</p></details>

#### 环境变量

<p v-pre>鹅的深链协议不支持环境变量。 如果您的服务器需要它们(如 API 密钥)，您有两种选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose's deeplink protocol does not support environment variables. If your server needs them (like API keys), you have two options:</p></details>

<p v-pre>1. 安装后配置：运行 <code>goose configure</code> 并在扩展中添加环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Configure after install: Run <code>goose configure</code> and add environment variables to the extension.</p></details>

<p v-pre>2. 手动配置：使用 <code>fastmcp install mcp-json</code> 生成完整的配置，然后与 <code>envs</code> 字段一起添加到 <code>~/.config/goose/config.yaml</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Manual config: Use <code>fastmcp install mcp-json</code> to generate the full configuration, then add it to <code>~/.config/goose/config.yaml</code> with the <code>envs</code> field.</p></details>

### 手动配置

<p v-pre>更多控制，您可以在 <code>~/.config/goose/config.yaml</code> 手动编辑 Goose 的配置文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control, you can manually edit Goose's configuration file at <code>~/.config/goose/config.yaml</code>:</p></details>

`yaml`

<pre v-pre><code>extensions:&#10;  dice-roller:&#10;    name: Dice Roller&#10;    cmd: uvx&#10;    args: [fastmcp, run, /path/to/server.py]&#10;    enabled: true&#10;    type: stdio&#10;    timeout: 300</code></pre>

#### 依赖关系

<p v-pre>手动配置时，在参数中使用 <code>--with</code> 旗添加包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When manually configuring, add packages using <code>--with</code> flags in the args:</p></details>

`yaml`

<pre v-pre><code>extensions:&#10;  dice-roller:&#10;    name: Dice Roller&#10;    cmd: uvx&#10;    args: [--with, pandas, --with, requests, fastmcp, run, /path/to/server.py]&#10;    enabled: true&#10;    type: stdio&#10;    timeout: 300</code></pre>

#### 环境变量

<p v-pre>环境变量可以在 <code>envs</code> 字段中指定：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Environment variables can be specified in the <code>envs</code> field:</p></details>

`yaml`

<pre v-pre><code>extensions:&#10;  weather-server:&#10;    name: Weather Server&#10;    cmd: uvx&#10;    args: [fastmcp, run, /path/to/weather_server.py]&#10;    enabled: true&#10;    envs:&#10;      API_KEY: your-api-key&#10;      DEBUG: "true"&#10;    type: stdio&#10;    timeout: 300</code></pre>

<p v-pre>也可以使用 <code>goose configure</code> 交互添加扩展，它会提示环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also use <code>goose configure</code> to add extensions interactively, which prompts for environment variables.</p></details>

**警告**

<p v-pre><code>uvx</code> (来自 <code>uv</code> )必须安装和提供在您的系统 PATH. 鹅用 <code>uvx</code> 运行 Python - 孤立环境中的基于扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>uvx</code> (from <code>uv</code>) must be installed and available in your system PATH. Goose uses <code>uvx</code> to run Python-based extensions in isolated environments.</p></details>

## 使用服务器

<p v-pre>服务器安装完毕后，可以开始使用与"鹅"的" FastMCP "服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once your server is installed, you can start using your FastMCP server with Goose.</p></details>

<p v-pre>试着问鹅的东西，比如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try asking Goose something like:</p></details>

<p v-pre>"给我掷骰子"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; "Roll some dice for me"</p></details>

<p v-pre>鹅会自动检测你的 <code>roll_dice</code> 工具，并使用它来满足你的要求，还原一些诸如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose will automatically detect your <code>roll_dice</code> tool and use it to fulfill your request, returning something like:</p></details>

<p v-pre>* 此处为您的骰子卷：4, 6, 4</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; 🎲 Here are your dice rolls: 4, 6, 4</p></details>

<p v-pre>&gt;</p>

<p v-pre>!你以14个总比分掷了3个骰子!</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; You rolled 3 dice with a total of 14!</p></details>

<p v-pre>鹅现在可以访问所有的工具，资源，并提示您在您的服务器中定义了 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Goose can now access all the tools, resources, and prompts you've defined in your FastMCP server.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
