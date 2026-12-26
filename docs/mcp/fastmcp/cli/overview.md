---
title: "命令行概览"
editLink: false
prev: false
next: false
outline: 2
---

# 命令行概览

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/overview.mdx) · [中文站对照](https://fastmcp.cn/cli/overview)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>禁用mcp 命令行界面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The fastmcp command-line interface</p></details>

<p v-pre><code>fastmcp</code> CLI 自动安装于 FastMCP . 这是运行，测试，安装，以及与来自您的终端的 MCP 服务器互动的主要方式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp</code> CLI is installed automatically with FastMCP. It's the primary way to run, test, install, and interact with MCP servers from your terminal.</p></details>

`bash`

<pre v-pre><code>fastmcp --help</code></pre>

## 光标时的图标

<table v-pre><tbody><tr><th>命令</th><th>做什麽?</th></tr><tr><td><code>run</code></td><td>运行服务器( 本地文件、 厂房功能、 远程 URL，或配置文件)</td></tr><tr><td><code>dev apps</code></td><td>启动基于浏览器的预览 Prefab App 工具 UI</td></tr><tr><td><code>dev inspector</code></td><td>在 MCP Inspector 内部启动服务器，进行交互式测试</td></tr><tr><td><code>install</code></td><td>将服务器安装到 Claude Code , Claude Desktop , Codex CLI, cursor，双子座 CLI，或 Goose 中</td></tr><tr><td><code>inspect</code></td><td>打印服务器的工具、资源，并提示为摘要或 JSON 报告</td></tr><tr><td><code>list</code></td><td>列出服务器的工具( 以及可选的资源和提示)</td></tr><tr><td><code>call</code></td><td>调用工具、 读取资源或获得提示</td></tr><tr><td><code>discover</code></td><td>查找 MCP 在您的编辑器和工具中配置的服务器</td></tr><tr><td><code>generate-cli</code></td><td>从服务器的工具计程器中打印出一个独立的 CLI</td></tr><tr><td><code>project prepare</code></td><td>将可重复使用的 v项目预先安装依赖性</td></tr><tr><td><code>auth cimd</code></td><td>创建和验证 CIMD 文档 OAuth</td></tr><tr><td><code>login</code></td><td>签名到 FastMCP 带有浏览器设备流的网关</td></tr><tr><td><code>whoami</code></td><td>显示当前 FastMCP 网关账户</td></tr><tr><td><code>logout</code></td><td>撤销当前 FastMCP 网关密钥并删除本地证书</td></tr><tr><td><code>version</code></td><td>打印版本信息 ( <code>--copy</code> 复制到剪贴板)</td></tr></tbody></table>

## 服务器目标

<p v-pre>大多数命令需要知道* 服务器*要和哪个服务器说话。 将"服务器谱"作为第一个参数， FastMCP 自动解决正确的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most commands need to know *which server* to talk to. You pass a "server spec" as the first argument, and FastMCP resolves the right transport automatically.</p></details>

<p v-pre>连接到运行中的 HTTP 服务器的 URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URLs connect to a running HTTP server:</p></details>

`bash`

<pre v-pre><code>fastmcp list http://localhost:8000/mcp&#10;fastmcp call http://localhost:8000/mcp get_forecast city=London</code></pre>

<p v-pre>Python 文件直接装入——没有 <code>mcp.run()</code> 锅炉板需要。 FastMCP 在文件中找到一个名为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> 的服务器实例，或者您可以明确指定一个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Python files are loaded directly — no <code>mcp.run()</code> boilerplate needed. FastMCP finds a server instance named <code>mcp</code>, <code>server</code>, or <code>app</code> in the file, or you can specify one explicitly:</p></details>

`bash`

<pre v-pre><code>fastmcp list server.py&#10;fastmcp list server.py:my_custom_server&#10;fastmcp run server.py:my_custom_server</code></pre>

<p v-pre>配置文件也起作用——既可以使用 FastMCP 自己的 <code>fastmcp.json</code> 格式，也可以使用一个 <code>mcpServers</code> 键配置标准 MCP 文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Config files work too — both FastMCP's own <code>fastmcp.json</code> format and standard MCP config files with an <code>mcpServers</code> key:</p></details>

`bash`

<pre v-pre><code>fastmcp run fastmcp.json&#10;fastmcp list mcp-config.json</code></pre>

<p v-pre>Stdio命令连接到任何 MCP 服务器，它通过标准I/O说话。 使用 <code>--command</code> 而不是位置参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stdio commands connect to any MCP server that speaks over standard I/O. Use <code>--command</code> instead of a positional argument:</p></details>

`bash`

<pre v-pre><code>fastmcp list --command 'npx -y @modelcontextprotocol/server-github'</code></pre>

### 基于名称的分辨率

<p v-pre>如果您的服务器已经配置在一个编辑器或工具中，您可以按名称引用它们。 FastMCP 扫描配置来自 Claude Desktop , Claude Code ,Cursor，双子座CLI,Goose，和一个项目级别 <code>mcp.json</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your servers are already configured in an editor or tool, you can refer to them by name. FastMCP scans configs from Claude Desktop, Claude Code, Cursor, Gemini CLI, Goose, and a project-level <code>mcp.json</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp list weather&#10;fastmcp call weather get_forecast city=London</code></pre>

<p v-pre>当同一名称出现在多个配置中时，使用 <code>source:name</code> 表以具体表示：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the same name appears in multiple configs, use the <code>source:name</code> form to be specific:</p></details>

`bash`

<pre v-pre><code>fastmcp list claude-code:my-server&#10;fastmcp call cursor:weather get_forecast city=London</code></pre>

<p v-pre>运行 <code>fastmcp discover</code> 看什么是可用在你的机器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run <code>fastmcp discover</code> to see what's available on your machine.</p></details>

[客户端命令](/mcp/fastmcp/cli/client)

## 身份认证

### FastMCP 网关账户

<p v-pre>使用顶级账户命令管理证书 FastMCP Gateway.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the top-level account commands to manage the credential for FastMCP Gateway.</p></details>

`bash`

<pre v-pre><code>fastmcp login&#10;fastmcp whoami&#10;fastmcp logout</code></pre>

<p v-pre><code>fastmcp login</code> 最早使用 <code>HORIZON_API_KEY</code> ，或者在有可用时使用有效的存储密钥。 当登录需要新的密钥时，它会显示一个验证的URL和代码。 它在终端支持时打开浏览器。 如果浏览器没有打开，则使用显示的URL和代码在另一个设备上。 要切换账户，运行 <code>fastmcp logout</code> 在你跑之前，我先走一步，然后走一步，然后走一步 <code>fastmcp login</code> 再来一次</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp login</code> first uses <code>HORIZON_API_KEY</code> or a valid stored key when one is available. When login needs a new key, it shows a verification URL and code. It opens a browser when the terminal supports it. If the browser does not open, use the shown URL and code on another device. To switch accounts, run <code>fastmcp logout</code> before you run <code>fastmcp login</code> again.</p></details>

<p v-pre>登录只存储个人 FastMCP Gateway API 密钥。 它不选择或储存部署组织。 <code>fastmcp whoami</code> 获得当前用户来自 FastMCP Gateway. <code>fastmcp logout</code> 试图撤销存储的密钥，并总是取消其本地证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Login stores only the personal FastMCP Gateway API key. It does not select or store a deployment organization. <code>fastmcp whoami</code> gets the current user from FastMCP Gateway. <code>fastmcp logout</code> attempts to revoke the stored key and always removes its local credential.</p></details>

<p v-pre>set <code>HORIZON_API_KEY</code> 以使用环境证书代替。 国家液化物价指数给予这一价值第一优先，并且永远不存储。 当该变量控制会话时，登录不会取消或删除任何证书。 从环境中删除变量以签名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>HORIZON_API_KEY</code> to use an environment credential instead. The CLI gives that value first precedence and never stores it. When this variable controls the session, logout does not revoke or remove any credential. Remove the variable from your environment to sign out.</p></details>

<p v-pre>使用 <code>--json</code> 用于稳定命令结果。 JSON登录期间，核查挑战进入stderr，最终结果进入stdout. JSON模式不打开浏览器或问问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--json</code> for stable command results. During JSON login, the verification challenge goes to stderr and the final result goes to stdout. JSON mode does not open a browser or ask a question.</p></details>

### MCP 服务器认证

<p v-pre>当瞄准一个HTTP URL时，CLI默认允许 OAuth 认证。 如果服务器需要，您会通过流量(通常打开浏览器)来引导。 若不设者，设为寂静无声。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When targeting an HTTP URL, the CLI enables OAuth authentication by default. If the server requires it, you'll be guided through the flow (typically opening a browser). If it doesn't, the setup is a silent no-op.</p></details>

<p v-pre>OAuth 符记默认保存在内存中，命令退出时丢弃。 要在 <code>fastmcp list</code> 和 <code>fastmcp call</code> 之间再使用认证，生成一次 Fernet 密钥，并保存为 <code>FASTMCP_OAUTH_ENCRYPTION_KEY</code> 在您环境中或 <code>.env</code> 文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth tokens are kept in memory by default and discarded when the command exits. To reuse authentication across <code>fastmcp list</code> and <code>fastmcp call</code>, generate a Fernet key once and save it as <code>FASTMCP_OAUTH_ENCRYPTION_KEY</code> in your environment or <code>.env</code> file:</p></details>

`bash`

<pre v-pre><code>python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"</code></pre>

<p v-pre>有了这个设置，CLI加密了硬盘下的符号和客户端注册细节 <code>FASTMCP_HOME</code> . 将关键内容保密，并在所有引用中重复使用相同的值。 更改它会启动一个单独的缓存，并且需要再次签名。 这适用于HTTP和SSE URL，并发现服务器直接通过HTTP或SSE连接;MCConfig文件保留其每服务器认证配置。 Python SDK的存储默认值不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With that setting, the CLI encrypts tokens and client registration details on disk under <code>FASTMCP_HOME</code>. Keep the key secret and reuse the same value across invocations. Changing it starts a separate cache and requires signing in again. This applies to HTTP and SSE URLs and discovered servers that connect directly over HTTP or SSE; MCPConfig files retain their per-server authentication configuration. The Python SDK's storage defaults are unchanged.</p></details>

<p v-pre>要完全跳过认证——对本地开发服务器有用——通过 <code>--auth none</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To skip authentication entirely — useful for local development servers — pass <code>--auth none</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp call http://localhost:8000/mcp my_tool --auth none</code></pre>

<p v-pre>您也可直接通过无记名标志。 单独给出符号值; FastMCP 在构建 <code>Authorization</code> 头时添加 <code>Bearer</code> 前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also pass a bearer token directly. Give the token value on its own; FastMCP adds the <code>Bearer</code> prefix when it builds the <code>Authorization</code> header.</p></details>

`bash`

<pre v-pre><code>fastmcp list http://localhost:8000/mcp --auth "sk-..."</code></pre>

## 传输覆盖

<p v-pre>FastMCP URL目标默认为 Streamable HTTP . 如果服务器只支持服务器发送事件(SSE)，则强制使用旧的传输方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP defaults to Streamable HTTP for URL targets. If the server only supports Server-Sent Events (SSE), force the older transport:</p></details>

`bash`

<pre v-pre><code>fastmcp list http://localhost:8000 --transport sse</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
