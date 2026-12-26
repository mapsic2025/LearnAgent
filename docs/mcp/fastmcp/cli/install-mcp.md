---
title: "安装 MCP 服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 安装 MCP 服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/install-mcp.mdx) · [中文站对照](https://fastmcp.cn/cli/install-mcp)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>安装 MCP 服务器到Claude、 光标、 双子座和其他客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install MCP servers into Claude, Cursor, Gemini, and other clients</p></details>

**引入版本**　2.10.3

<p v-pre><code>fastmcp install</code> 注册一个服务器，并带有 MCP 客户端应用程序，这样客户端就可以自动启动。 MCP 每个客户端在自己孤立的环境中运行服务器，这意味着依赖性需要明确宣布——你不能依赖当地安装的偶然情况。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp install</code> registers a server with an MCP client application so the client can launch it automatically. Each MCP client runs servers in its own isolated environment, which means dependencies need to be explicitly declared — you can't rely on whatever happens to be installed locally.</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py&#10;fastmcp install claude-code server.py --with pandas --with matplotlib&#10;fastmcp install cursor server.py --with-editable .</code></pre>

**警告**

<p v-pre><code>uv</code> 必须安装和可用于您的系统 PATH. Claude Desktop 和Cursor都在 <code>uv</code> 管理的孤立环境中运行服务器。 在macOS上，与Homebrew在全球安装，以 Claude Desktop 兼容性： <code>brew install uv</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>uv</code> must be installed and available in your system PATH. Both Claude Desktop and Cursor run servers in isolated environments managed by <code>uv</code>. On macOS, install it globally with Homebrew for Claude Desktop compatibility: <code>brew install uv</code>.</p></details>

## 支持客户端

<table v-pre><tbody><tr><th>客户端</th><th>安装方法</th></tr><tr><td><code>claude-code</code></td><td>Claude Code 内置 MCP 管理</td></tr><tr><td><code>claude-desktop</code></td><td>直接配置文件修改</td></tr><tr><td><code>codex-cli</code></td><td>Codex CLI的内置 MCP 管理</td></tr><tr><td><code>cursor</code></td><td>打开光标确认的深链接</td></tr><tr><td><code>gemini-cli</code></td><td>双子座CLI的内置 MCP 管理</td></tr><tr><td><code>goose</code></td><td>深链接打开鹅确认(使用 <code>uvx</code> ) Name</td></tr><tr><td><code>mcp-json</code></td><td>生成标准 MCP JSON 配置，供手工使用</td></tr><tr><td><code>stdio</code></td><td>通过 stdio 输出 shell 命令运行</td></tr></tbody></table>

## 宣布附属关系

<p v-pre>因为 MCP 客户端在孤立的情况下运行服务器，所以需要告诉安装命令您服务器需要什么。 有两个办法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because MCP clients run servers in isolation, you need to tell the install command what your server needs. There are two approaches:</p></details>

<p v-pre>命令行旗让您直接指定依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Command-line flags let you specify dependencies directly:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop server.py --with pandas --with "sqlalchemy&gt;=2.0"&#10;fastmcp install cursor server.py --with-editable . --with-requirements requirements.txt</code></pre>

<p v-pre><code>fastmcp.json</code> 配置文件在服务器定义的同时声明依赖性。 当您从配置文件中明确安装时，依赖性会被自动拾取：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.json</code> configuration files declare dependencies alongside the server definition. When you install from a config file explicitly, dependencies are picked up automatically:</p></details>

`bash`

<pre v-pre><code>fastmcp install claude-desktop fastmcp.json</code></pre>

<p v-pre>查看完整配置格式的服务器配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Server Configuration for the full config format.</p></details>

[项目配置](/mcp/fastmcp/deployment/server-configuration)

## 选项

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>服务器名称</td><td><code>--name</code>, <code>-n</code></td><td>自定义服务器的名称</td></tr><tr><td>可编辑软件包</td><td><code>--with-editable</code></td><td>在可编辑模式下安装目录</td></tr><tr><td>额外软件包</td><td><code>--with</code></td><td>附加包(可重用)</td></tr><tr><td>环境变量</td><td><code>--env</code></td><td><code>KEY=VALUE</code> 对(可重复;不是 <code>stdio</code> )</td></tr><tr><td>环境文件</td><td><code>--env-file</code></td><td>从一个 <code>.env</code> 文件装入内存 vars(不是 <code>stdio</code> )</td></tr><tr><td>Python</td><td><code>--python</code></td><td>Python 版本(如 <code>3.11</code> ).</td></tr><tr><td>项目</td><td><code>--project</code></td><td>在 uV项目目录中运行</td></tr><tr><td>所需经费</td><td><code>--with-requirements</code></td><td>从要求文件安装</td></tr><tr><td>配置路径</td><td><code>--config-path</code></td><td>自定义路径 Claude Desktop 配置目录 (仅 <code>claude-desktop</code> )</td></tr><tr><td>工作空间</td><td><code>--workspace</code></td><td>将 <code>.cursor/mcp.json</code> 写入此工作空间目录，而不是打开深链接( <code>cursor</code> 仅此而已)</td></tr><tr><td>复制</td><td><code>--copy</code></td><td>复制生成的输出到剪贴板( E) <code>mcp-json</code> 财务报告和已审计财务报表 <code>stdio</code> 仅限)</td></tr></tbody></table>

<p v-pre><code>goose</code> 通过一个深链接安装，该链接运行您的服务器与 <code>uvx</code> ，因此它只接受 <code>--name</code> , <code>--with</code> , <code>--python</code> . 取决于当地uv项目—— <code>--with-editable</code> , <code>--project</code> , <code>--with-requirements</code> 的选项在那里是没有的。 深链接也无法携带环境变量：通过 <code>--env</code> 或 <code>--env-file</code> 退出，并错误地引导您到 <code>fastmcp install mcp-json</code> ，这会产生一个配置，您可以和包含的变量一起手动添加到鹅身上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>goose</code> installs through a deeplink that runs your server with <code>uvx</code>, so it accepts only <code>--name</code>, <code>--with</code>, and <code>--python</code>. Options that depend on a local uv project — <code>--with-editable</code>, <code>--project</code>, and <code>--with-requirements</code> — are unavailable there. Deeplinks also cannot carry environment variables: passing <code>--env</code> or <code>--env-file</code> exits with an error directing you to <code>fastmcp install mcp-json</code>, which generates a config you can add to Goose by hand with the variables included.</p></details>

## 示例

`bash`

<pre v-pre><code># Basic install with auto-detected server instance&#10;fastmcp install claude-desktop server.py&#10;&#10;# Install from fastmcp.json&#10;fastmcp install claude-desktop fastmcp.json&#10;&#10;# Explicit entrypoint with dependencies&#10;fastmcp install claude-desktop server.py:my_server \&#10;  --name "My Analysis Server" \&#10;  --with pandas&#10;&#10;# With environment variables&#10;fastmcp install claude-code server.py \&#10;  --env API_KEY=secret \&#10;  --env DEBUG=true&#10;&#10;# With env file&#10;fastmcp install cursor server.py --env-file .env&#10;&#10;# Specific Python version and requirements file&#10;fastmcp install claude-desktop server.py \&#10;  --python 3.11 \&#10;  --with-requirements requirements.txt&#10;&#10;# With custom config path (claude-desktop only)&#10;fastmcp install claude-desktop server.py \&#10;  --config-path "C:\Users\username\AppData\Local\Packages\Claude_xyz\LocalCache\Roaming\Claude"</code></pre>

## 生成 MCP JSON

<p v-pre><code>mcp-json</code> 目标生成标准 MCP 配置JSON，而不是安装到特定的客户端中。 这对客户端 FastMCP 不直接支持，CI/CD环境，或共享服务器配置有用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>mcp-json</code> target generates standard MCP configuration JSON instead of installing into a specific client. This is useful for clients that FastMCP doesn't directly support, for CI/CD environments, or for sharing server configs:</p></details>

`bash`

<pre v-pre><code>fastmcp install mcp-json server.py</code></pre>

<p v-pre>输出遵循 Claude Desktop ,cursor，以及其他 MCP 客户端使用的标准格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The output follows the standard format used by Claude Desktop, Cursor, and other MCP clients:</p></details>

`json`

<pre v-pre><code>{&#10;  "server-name": {&#10;    "command": "uv",&#10;    "args": ["run", "--with", "fastmcp", "fastmcp", "run", "/path/to/server.py"],&#10;    "env": {&#10;      "API_KEY": "value"&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>使用 <code>--copy</code> 将其发送到剪贴板上，而不是stdout。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--copy</code> to send it to your clipboard instead of stdout.</p></details>

## 生成 Stdio 命令

<p v-pre>调用 <code>stdio</code> 目标输出 shell 命令 a MCP 主机将用来启动您的服务器 stdio :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>stdio</code> target outputs the shell command an MCP host would use to start your server over stdio:</p></details>

`bash`

<pre v-pre><code>fastmcp install stdio server.py&#10;# Output: uv run --with fastmcp fastmcp run /absolute/path/to/server.py</code></pre>

<p v-pre>从一个 <code>fastmcp.json</code> 安装时，自配置的依赖自动包含：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When installing from a <code>fastmcp.json</code>, dependencies from the config are included automatically:</p></details>

`bash`

<pre v-pre><code>fastmcp install stdio fastmcp.json&#10;# Output: uv run --with fastmcp --with pillow --with 'qrcode[pil]&gt;=8.0' fastmcp run /path/to/server.py</code></pre>

<p v-pre>使用 <code>--copy</code> 复制到剪贴板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--copy</code> to copy to clipboard.</p></details>

**提示**

<p v-pre><code>fastmcp install</code> 设计为本地服务器文件，配有 stdio 运算。 对于运行在HTTP上的远程服务器，使用您的客户端的本土配置—— FastMCP 这里的值是简化了复杂的本地设置，其中包含 <code>uv</code> ，依赖，以及环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp install</code> is designed for local server files with stdio transport. For remote servers running over HTTP, use your client's native configuration — FastMCP's value here is simplifying the complex local setup with <code>uv</code>, dependencies, and environment variables.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
