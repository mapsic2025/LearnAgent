---
title: "运行服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 运行服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/running.mdx) · [中文站对照](https://fastmcp.cn/cli/running)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从命令行启动、开发并配置服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start, develop, and configure servers from the command line</p></details>

## 正在启动服务器

<p v-pre><code>fastmcp run</code> 启动服务器。 指向一个 Python 文件，厂家函数，远程URL，或配置文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp run</code> starts a server. Point it at a Python file, a factory function, a remote URL, or a config file:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py&#10;fastmcp run server.py:create_server&#10;fastmcp run https://example.com/mcp&#10;fastmcp run fastmcp.json</code></pre>

<p v-pre>默认情况下，服务器会运行过 stdio —— MCP 客户端如 Claude Desktop 所期望的传输。 要通过 HTTP 服务，请指定传输：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, the server runs over stdio — the transport that MCP clients like Claude Desktop expect. To serve over HTTP instead, specify the transport:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http&#10;fastmcp run server.py --transport http --host 0.0.0.0 --port 9000</code></pre>

### 入口

<p v-pre>FastMCP 支持定位和启动服务器的几种方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports several ways to locate and start your server:</p></details>

<p v-pre>推导实例—— FastMCP 导入文件并寻找一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的变量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inferred instance — FastMCP imports the file and looks for a variable named <code>mcp</code>, <code>server</code>, or <code>app</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py</code></pre>

<p v-pre>明确的例子——指特定变量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Explicit instance — point at a specific variable:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py:my_server</code></pre>

<p v-pre>Factory 函数—— FastMCP 调用函数并使用返回的服务器。 当您的服务器需要启动前运行的同步设置或配置时有用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Factory function — FastMCP calls the function and uses the returned server. Useful when your server needs async setup or configuration that runs before startup:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py:create_server</code></pre>

<p v-pre>远程 URL —— 启动本地代理，连接远程服务器。 用于本地开发的 Handy 用于针对已部署的服务器，或连接远程 HTTP 服务器到 stdio :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remote URL — starts a local proxy that bridges to a remote server. Handy for local development against a deployed server, or for bridging a remote HTTP server to stdio:</p></details>

`bash`

<pre v-pre><code>fastmcp run https://example.com/mcp</code></pre>

<p v-pre>FastMCP config— 使用一个 <code>fastmcp.json</code> 文件，其中声明指定服务器，其依赖性，以及部署设置。 当运行 <code>fastmcp run</code> 没有参数时，它会自动检测当前目录中的 <code>fastmcp.json</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP config — uses a <code>fastmcp.json</code> file that declaratively specifies the server, its dependencies, and deployment settings. When you run <code>fastmcp run</code> with no arguments, it auto-detects <code>fastmcp.json</code> in the current directory:</p></details>

`bash`

<pre v-pre><code>fastmcp run&#10;fastmcp run my-config.fastmcp.json</code></pre>

<p v-pre>完整格式的服务器配置参见 <code>fastmcp.json</code> 格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Server Configuration for the full <code>fastmcp.json</code> format.</p></details>

[项目配置](/mcp/fastmcp/deployment/server-configuration)

<p v-pre>MCP 配置——运行标准 MCP 配置文件定义的服务器(任何 <code>.json</code> ，并带有 <code>mcpServers</code> 密钥):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP config — runs servers defined in a standard MCP configuration file (any <code>.json</code> with an <code>mcpServers</code> key):</p></details>

`bash`

<pre v-pre><code>fastmcp run mcp.json</code></pre>

**警告**

<p v-pre><code>fastmcp run</code> 完全忽略了 <code>if __name__ == "__main__"</code> 块。 任何设置代码在那块块里将不会执行。 如果运行需要初始化逻辑，则使用工厂函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp run</code> completely ignores the <code>if __name__ == "__main__"</code> block. Any setup code in that block won't execute. If you need initialization logic to run, use a factory function.</p></details>

### 选项

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>传输方式</td><td><code>--transport</code>, <code>-t</code></td><td><code>stdio</code> (默认), <code>http</code> / <code>streamable-http</code> ，或 <code>sse</code></td></tr><tr><td>东道主</td><td><code>--host</code></td><td>HTTP 的绑定地址( 默认： <code>127.0.0.1</code> )</td></tr><tr><td>端口( T)</td><td><code>--port</code>, <code>-p</code></td><td>HTTP 绑定端口( 默认： <code>8000</code> )</td></tr><tr><td>路径</td><td><code>--path</code></td><td>HTTP 的 URL 路径( 默认： <code>/mcp</code> for <code>http</code> , <code>/sse</code> for <code>sse</code> )</td></tr><tr><td>日志级别</td><td><code>--log-level</code>, <code>-l</code></td><td><code>DEBUG</code>, <code>INFO</code>, <code>WARNING</code>, <code>ERROR</code>, <code>CRITICAL</code></td></tr><tr><td>无横幅</td><td><code>--no-banner</code></td><td>压制启动横幅</td></tr><tr><td>无状态</td><td><code>--stateless</code></td><td>运行时不包含会话，用于无服务器和多工作部署</td></tr><tr><td>模块模式</td><td><code>--module</code>, <code>-m</code></td><td>通过 <code>python -m</code> 运行一个 Python 模块，而不是文件路径</td></tr><tr><td>跳过源代码</td><td><code>--skip-source</code></td><td>跳过源文件准备(当源文件已经准备时使用)</td></tr><tr><td>自动重新装入</td><td><code>--reload</code> / <code>--no-reload</code></td><td>监视文件更改并自动重新启动</td></tr><tr><td>重新装入 Dirs</td><td><code>--reload-dir</code></td><td>需要查看的目录(可重复)</td></tr><tr><td>跳过信封</td><td><code>--skip-env</code></td><td>不要设置一个 uv 环境( 已经使用在其中)</td></tr><tr><td>Python</td><td><code>--python</code></td><td>Python 要使用的版本(例如， <code>3.11</code> )</td></tr><tr><td>额外软件包</td><td><code>--with</code></td><td>需要安装的附加软件包(可重用)</td></tr><tr><td>项目</td><td><code>--project</code></td><td>在特定的 uV项目目录中运行</td></tr><tr><td>所需经费</td><td><code>--with-requirements</code></td><td>从要求文件安装</td></tr></tbody></table>

### 扶养管理

<p v-pre>默认情况下， <code>fastmcp run</code> 直接使用您当前 Python 的环境。 当您通过 <code>--python</code> , <code>--with</code> , <code>--project</code> ，或 <code>--with-requirements</code> 时，它会切换为通过 <code>uv run</code> 在子程序中运行，自动处理依赖隔离。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, <code>fastmcp run</code> uses your current Python environment directly. When you pass <code>--python</code>, <code>--with</code>, <code>--project</code>, or <code>--with-requirements</code>, it switches to running via <code>uv run</code> in a subprocess, which handles dependency isolation automatically.</p></details>

<p v-pre><code>--skip-env</code> 参数在您已经进入一个激活的venv，一个预安装依赖的Docker容器，或者一个uv管理的项目——它阻止uv尝试设置另一个环境层时有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>--skip-env</code> flag is useful when you're already inside an activated venv, a Docker container with pre-installed dependencies, or a uv-managed project — it prevents uv from trying to set up another environment layer.</p></details>

## 预览应用程序

**引入版本**　3.2.0

<p v-pre><code>fastmcp dev apps</code> 推出基于浏览器的预览UI，用于使用Prefab App工具的服务器。 它在一端口启动您的服务器 MCP ，在另一端口启动本地的dev UI——给你一个活的，交互式的拾取器，在那里你可以调用应用工具，并看到其输出，而不需要一个完整的 MCP 主机客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp dev apps</code> launches a browser-based preview UI for servers with Prefab App tools. It starts your MCP server on one port and a local dev UI on another — giving you a live, interactive picker where you can call app tools and see their rendered output without needing a full MCP host client.</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab)

`bash`

<pre v-pre><code>fastmcp dev apps server.py&#10;fastmcp dev apps server.py:mcp --mcp-port 9000 --dev-port 9090</code></pre>

<p v-pre>采摘器自动生成了每个工具输入图中的表单。 提交表单，结果以新标签打开，作为已渲染的 Prefab UI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The picker auto-generates a form from each tool's input schema. Submit the form and the result opens in a new tab as a rendered Prefab UI.</p></details>

<p v-pre>自动重载默认情况下——保存一个文件， MCP 服务器自动重启。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auto-reload is on by default — save a file and the MCP server restarts automatically.</p></details>

**提示**

<p v-pre><code>fastmcp dev apps</code> 需要 <code>fastmcp[apps]</code> – 安装与 <code>pip install "fastmcp[apps]"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp dev apps</code> requires <code>fastmcp[apps]</code> — install with <code>pip install "fastmcp[apps]"</code>.</p></details>

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>MCP 端口</td><td><code>--mcp-port</code></td><td>服务器端口 MCP (默认： <code>8000</code> )</td></tr><tr><td>德文端口</td><td><code>--dev-port</code></td><td>dev UI 的端口( 默认： <code>8080</code> )</td></tr><tr><td>东道主</td><td><code>--host</code></td><td>两个服务器的绑定地址( 默认 <code>127.0.0.1</code> )</td></tr><tr><td>自动重新装入</td><td><code>--reload</code> / <code>--no-reload</code></td><td>监视文件更改( 默认：开)</td></tr><tr><td>日志小组</td><td><code>--log-panel</code> / <code>--no-log-panel</code></td><td>显示一个日志 MCP 流量的面板，显示在 dev UI (默认：打开)</td></tr></tbody></table>

## 与《公约》有关的发展 Inspector

<p v-pre><code>fastmcp dev inspector</code> 将您的服务器在 MCP Inspector 内发射，一个基于浏览器的工具，用于交互测试 MCP 服务器。 自动重载默认情况下，您的服务器在保存更改时会重新启动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp dev inspector</code> launches your server inside the MCP Inspector, a browser-based tool for interactively testing MCP servers. Auto-reload is on by default, so your server restarts when you save changes.</p></details>

[MCP Inspector](https://github.com/modelcontextprotocol/inspector)

`bash`

<pre v-pre><code>fastmcp dev inspector server.py&#10;fastmcp dev inspector server.py:create_server&#10;fastmcp dev inspector server.py --with-editable . --with pandas</code></pre>

**警告**

<p v-pre>当您通过一个 Python 文件时， <code>fastmcp dev inspector</code> 不执行 <code>if __name__ == "__main__"</code> 块就导入它。 设置在那个街区不会运行，所以在那里注册的工具不会出现在 Inspector 中。 使用厂家函数在服务器启动前运行初始化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you pass a Python file, <code>fastmcp dev inspector</code> imports it without executing the <code>if __name__ == "__main__"</code> block. Setup in that block won't run, so tools registered there won't appear in the Inspector. Use a factory function to run initialization before the server starts.</p></details>

**提示**

<p v-pre>Inspector 以 <code>fastmcp run</code> 启动您的服务器，在一个子进程中。 当指定与 <code>--with</code> , <code>--with-editable</code> , <code>--with-requirements</code> , <code>--python</code> , <code>--project</code> 或 <code>fastmcp.json</code> 环境的依赖关系时，该子进程会贯穿 <code>uv run</code> ;否则它会使用您当前的环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Inspector starts your server with <code>fastmcp run</code> in a subprocess. When you specify dependencies with <code>--with</code>, <code>--with-editable</code>, <code>--with-requirements</code>, <code>--python</code>, <code>--project</code>, or a <code>fastmcp.json</code> environment, that subprocess runs through <code>uv run</code>; otherwise it uses your current environment.</p></details>

**警告**

<p v-pre>Inspector 连接度超过 stdio . 当它发射时，可能需要从传输滴放中选择"STDIO"并点击连接。 要测试一个服务器在HTTP上，请用 <code>fastmcp run server.py --transport http</code> 单独启动，并在URL上点出 Inspector .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Inspector connects over stdio only. When it launches, you may need to select "STDIO" from the transport dropdown and click connect. To test a server over HTTP, start it separately with <code>fastmcp run server.py --transport http</code> and point the Inspector at the URL.</p></details>

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>可编辑软件包</td><td><code>--with-editable</code></td><td>在可编辑模式下安装目录</td></tr><tr><td>额外软件包</td><td><code>--with</code></td><td>附加包(可重用)</td></tr><tr><td>Inspector 版本(简体中文)</td><td><code>--inspector-version</code></td><td>MCP Inspector 要使用的版本</td></tr><tr><td>UI 端口</td><td><code>--ui-port</code></td><td>Inspector 用户界面端口</td></tr><tr><td>服务器端口</td><td><code>--server-port</code></td><td>Inspector 代理端口</td></tr><tr><td>自动重新装入</td><td><code>--reload</code> / <code>--no-reload</code></td><td>文件监视( 默认：打开)</td></tr><tr><td>重新装入 Dirs</td><td><code>--reload-dir</code></td><td>需要查看的目录(可重复)</td></tr><tr><td>Python</td><td><code>--python</code></td><td>Python 版本</td></tr><tr><td>项目</td><td><code>--project</code></td><td>在 uV项目目录中运行</td></tr><tr><td>所需经费</td><td><code>--with-requirements</code></td><td>从要求文件安装</td></tr><tr><td>模块模式</td><td><code>--module</code>, <code>-m</code></td><td>通过 <code>python -m</code> 运行一个 Python 模块，而不是文件路径</td></tr></tbody></table>

## 建筑前环境

<p v-pre><code>fastmcp project prepare</code> 从一个 <code>fastmcp.json</code> 文件创建一个持久的 uv项目，预置包含所有依赖性。 这把环境设置与服务器执行区分开来——安装一次，运行多次。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp project prepare</code> creates a persistent uv project from a <code>fastmcp.json</code> file, pre-installing all dependencies. This separates environment setup from server execution — install once, run many times.</p></details>

`bash`

<pre v-pre><code># Step 1: Build the environment (slow, does dependency resolution)&#10;fastmcp project prepare fastmcp.json --output-dir ./env&#10;&#10;# Step 2: Run using the prepared environment (fast, no install step)&#10;fastmcp run fastmcp.json --project ./env</code></pre>

<p v-pre>已准备的目录包含一个 <code>pyproject.toml</code> ，一个装有所有包的 <code>.venv</code> ，以及一个 <code>uv.lock</code> ，用于复制。 这在部署时特别有用，因为你需要确定性、预建环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The prepared directory contains a <code>pyproject.toml</code>, a <code>.venv</code> with all packages installed, and a <code>uv.lock</code> for reproducibility. This is particularly useful in deployment scenarios where you want deterministic, pre-built environments.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
