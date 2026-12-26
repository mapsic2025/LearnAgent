---
title: "MCP Inspector 入门"
outline: 2
prev: false
next: false
editLink: false
---

# MCP Inspector 入门

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector.mdx)

> MCP Inspector
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

交互式开发者测试和调试工具 MCP 服务器，在浏览器，命令行，终端

<details class="mcp-en"><summary>英文对照</summary><p>Interactive developer tooling for testing and debugging MCP servers, in the browser, on the command line, and in the terminal</p></details>

MCP Inspector 是用于测试和调试的参考开发者工具 MCP 服务器。 它作为一个单一的包船 `@modelcontextprotocol/inspector` ，提供三个客户端在一二进制后：

[MCP Inspector](https://github.com/modelcontextprotocol/inspector) · [理解 MCP 服务器](/mcp/zh/docs/2026-07-28/learn/server-concepts)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Inspector is the reference developer tool for testing and debugging MCP servers. It ships as a single package, &#96;@modelcontextprotocol/inspector&#96;, providing three clients behind one binary:</p></details>

| 客户端<br><small>Client</small> | 召集<br><small>Invocation</small> | 用来做什么的?<br><small>What it&#x27;s for</small> |
| --- | --- | --- |
| 网页<br><small>Web</small> | `npx @modelcontextprotocol/inspector` | 浏览器中一个完整的图形化检查器。 默认，最丰富的表面。<br><small>A full graphical inspector in the browser. The default, and the richest surface.</small> |
| CLI | `npx @modelcontextprotocol/inspector --cli` | 一个可脚本，机器可读的客户端，用于CI，贝壳管道，以及编码代理。<br><small>A scriptable, machine-readable client for CI, shell pipelines, and coding agents.</small> |
| TUI | `npx @modelcontextprotocol/inspector --tui` | 交互式终端 UI，用于浏览器无法使用或无法被通缉时。<br><small>An interactive terminal UI, for when a browser isn&#x27;t available or wanted.</small> |

这三个都建立在同一个共享核心上，因此连接在它们之间表现相同：相同的传输，相同的配置文件，相同的 OAuth 在磁盘上的状态，以及相同的协议时代谈判(legacy vs. modern 2026-07-28 ).

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>All three are built on the same shared core, so a connection behaves identically across them: the same transports, the same configuration files, the same OAuth state on disk, and the same protocol-era negotiation (legacy vs. modern 2026-07-28).</p></details>

该软件包还安装了 `mcpdo` ，一个实验性连接客户端，它连接到服务器一次，并保持在许多命令之间打开，在同一核心上。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>The package also installs &#96;mcpdo&#96;, an experimental connection client that connects to a server once and keeps it open across many commands, on the same core.</p></details>

基础协议之外， Inspector 支持官方 MCP Apps (在网络客户端中被授予)，技能，任务，事件，以及企业管理授权扩展。 其它客户端请参见扩展支持矩阵。

[MCP Apps 概览](/mcp/zh/extensions/apps/overview) · [技能扩展](/mcp/zh/extensions/skills/overview) · [任务扩展](/mcp/zh/extensions/tasks/overview) · [事件扩展](/mcp/zh/extensions/events/overview) · [企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization) · [扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>Beyond the base protocol, the Inspector supports the official MCP Apps (rendered in the web client), Skills, Tasks, Events, and Enterprise-Managed Authorization extensions. See the Extension Support Matrix for other clients.</p></details>

![示意图](/mcp-images/inspector/web-monitor-sidebar.png)

## 快速启动

Inspector 需要节点22.23.4+,24.22.1+，或26.12.1+，并直接通过 `npx` . 无需安装：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector requires Node.js 22.23.4+, 24.22.1+, or 26.12.1+ and runs directly through &#96;npx&#96;. No installation is required:</p></details>

#### 网页

*bash*

<pre v-pre><code># Launch the web UI and connect to a local stdio server&#10;npx @modelcontextprotocol/inspector node path/to/server/index.js&#10;&#10;# Or launch with no target and add servers from the UI&#10;npx @modelcontextprotocol/inspector</code></pre>

命令打印一个 URL，上面包含每个发射的 API 令牌，并在您的浏览器中打开( set `MCP_AUTO_OPEN_ENABLED=false` 以阻止其打开)。 见Web客户端。

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

<details class="mcp-en"><summary>英文对照</summary><p>The command prints a URL carrying a per-launch API token and opens it in your browser (set &#96;MCP_AUTO_OPEN_ENABLED=false&#96; to stop it opening). See Web client.</p></details>

#### CLI

*bash*

<pre v-pre><code># List a server's tools and exit&#10;npx @modelcontextprotocol/inspector --cli node path/to/server/index.js --method tools/list&#10;&#10;# Call a tool and pipe the result into jq&#10;npx @modelcontextprotocol/inspector --cli https://api.example.com/mcp --transport http \&#10;  --method tools/call --tool-name get_weather --tool-arg city=Boston --format json | jq .result</code></pre>

见CLI客户端。

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>See CLI client.</p></details>

#### TUI

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector --tui node path/to/server/index.js</code></pre>

见TUI客户端。

[Inspector 终端界面](/mcp/zh/docs/2026-07-28/tools/inspector/tui)

<details class="mcp-en"><summary>英文对照</summary><p>See TUI client.</p></details>

### 检查已公布的服务器

传递将服务器作为 Inspector 参数发射的命令，或用 `--server-url` 指向远程服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Pass the command that launches the server as the Inspector's arguments, or point it at a remote server with &#96;--server-url&#96;:</p></details>

#### npm 软件包

*bash*

<pre v-pre><code>npx -y @modelcontextprotocol/inspector npx @modelcontextprotocol/server-filesystem ~/Desktop</code></pre>

#### PyPI 软件包

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector uvx mcp-server-git --repository ~/code/mcp/servers.git</code></pre>

#### 远程 HTTP 服务器

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector --server-url https://api.example.com/mcp --transport http</code></pre>

总是首先读取服务器自己的README，因为每个服务器都需要不同的命令和参数。

<details class="mcp-en"><summary>英文对照</summary><p>Always read a server's own README first, since every server requires different commands and arguments.</p></details>

**警告**

Inspector 当有机密时，在OS键链中存储机密( OAuth 符， OAuth 客户端机密，以及 stdio `env:` 值). 在没有键链的机器上(Linux没有libsecret或特勤局，无头和SSH会话，Termux，以及装有挂载音量的容器)，它们被保存到 `~/.mcp-inspector/secrets.json` ，除非您提供密钥，否则不加密。 查看隐藏的秘密，用于如何获取密钥链，加密文件，或只保存内存中的秘密。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector stores secrets (OAuth tokens, OAuth client secrets, and stdio &#96;env:&#96; values) in the OS keychain when one is available. On a machine with no keychain (Linux without libsecret or a Secret Service, headless and SSH sessions, Termux, and containers with a mounted volume) they are saved to &#96;~/.mcp-inspector/secrets.json&#96; instead, unencrypted unless you supply a key. See Where secrets are stored for how to get a keychain back, encrypt the file, or keep secrets in memory only.</p></details>

## 启动器参数对客户端参数

`mcp-inspector` , `npx @modelcontextprotocol/inspector` 运行的二进制，是薄的发射装置。 它只有两样东西：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcp-inspector&#96;, the binary that &#96;npx @modelcontextprotocol/inspector&#96; runs, is a thin launcher. It owns only two things:</p></details>

1. 模式旗： `--web` (默认), `--cli` ，或 `--tui` . 最多一次;与 `Specify at most one of --web, --cli, or --tui.` 一起传递两个错误

<details class="mcp-en"><summary>英文对照</summary><p>1. The mode flag: &#96;--web&#96; (default), &#96;--cli&#96;, or &#96;--tui&#96;. At most one; passing two errors with &#96;Specify at most one of --web, --cli, or --tui.&#96;</p></details>

2. `-h` / `--help`.

其他一切( `--catalog` , `--config` , `--server-url` , `--transport` , `--method` , OAuth 旗)由\_客户端\_而不是发射机定义，客户端并不全部定义相同的集。 配置和参数页是按这种方式排列的，由所有者来表示。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>Everything else (&#96;--catalog&#96;, &#96;--config&#96;, &#96;--server-url&#96;, &#96;--transport&#96;, &#96;--method&#96;, the OAuth flags) is defined by the _client_, not the launcher, and the clients do not all define the same set. The Configuration and flags page is organized that way, by owner.</p></details>

**说明**

模式旗只在命令行前方被识别：第一个不是 `--web` / `--cli` / `--tui` 的标志结束发射器解析，所有在发送到客户端后不变。 由此可以让一个字 `--cli` 日后作为您服务器自己的一个论据出现：

<details class="mcp-en"><summary>英文对照</summary><p>Mode flags are recognized only at the front of the command line: the first token that isn't &#96;--web&#96; / &#96;--cli&#96; / &#96;--tui&#96; ends launcher parsing, and everything after it is forwarded to the client unchanged. That's what lets a literal &#96;--cli&#96; appear later as one of your server's own arguments:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli node server.js --cli   # mode is CLI; the trailing --cli goes to server.js</code></pre>

**说明**

`--help` 行为与模式旗不同，且没有模式旗。 没有了， `-h` / `--help` 在命令行的任何地方(即使是在服务器命令之后)打印发射人的帮助和退出。 带有模式旗被转发，因此 `mcp-inspector --cli --help` 打印了CLI的全旗参考。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--help&#96; behaves differently with and without a mode flag. Without one, &#96;-h&#96;/&#96;--help&#96; anywhere on the command line (even after a server command) prints the launcher's help and exits. With a mode flag it is forwarded, so &#96;mcp-inspector --cli --help&#96; prints the CLI's full flag reference instead.</p></details>

## 下一个去哪里?

#### 网络客户端

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

图片检查官的逐个记录

<details class="mcp-en"><summary>英文对照</summary><p>A tab-by-tab walkthrough of the graphical inspector.</p></details>

#### CLI 客户端

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

方法参考，输出格式，退出代码，以及CI配方。

<details class="mcp-en"><summary>英文对照</summary><p>Method reference, output formats, exit codes, and CI recipes.</p></details>

#### TUI 客户端

[Inspector 终端界面](/mcp/zh/docs/2026-07-28/tools/inspector/tui)

终端导航和键盘参考。

<details class="mcp-en"><summary>英文对照</summary><p>Terminal navigation and keyboard reference.</p></details>

#### 配置和参数

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

Catalog vs. config文件，每个客户端的完整旗号参考，以及环境变量。

<details class="mcp-en"><summary>英文对照</summary><p>Catalog vs. config files, the full per-client flag reference, and environment variables.</p></details>

#### 授权

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

OAuth 流到结束，中段重授权，和回回调。

<details class="mcp-en"><summary>英文对照</summary><p>The OAuth flow end to end, mid-session re-authorization, and loopback callbacks.</p></details>

#### 协议时代

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

遗留对现代( 2026-07-28 )操作，以及每个标签如何在协议时代之间变化。

<details class="mcp-en"><summary>英文对照</summary><p>Legacy vs. modern (2026-07-28) operation, and how every tab changes between protocol eras.</p></details>

#### mcpdo 连接客户端

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

连接一次，然后针对一个命名的连接运行许多命令。

<details class="mcp-en"><summary>英文对照</summary><p>Connect once, then run many commands against a named connection.</p></details>

#### 负载测试

[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing)

由网络客户端，CLI，或mcpdo，同时持续加载，并带有CI阈值和基线。

<details class="mcp-en"><summary>英文对照</summary><p>Concurrent and sustained load from the web client, the CLI, or mcpdo, with CI thresholds and baselines.</p></details>

#### 安全

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

威胁模型：网络后端的符，Docker，秘密存储， stdio 服务器，和mcpdo守护进程。

<details class="mcp-en"><summary>英文对照</summary><p>The threat model: the web backend's token, Docker, secret storage, stdio servers, and the mcpdo daemon.</p></details>

#### 食谱

[Inspector 操作示例](/mcp/zh/docs/2026-07-28/tools/inspector/recipes)

导入客户端配置，审查 MCP Apps ,Docker，和网络托管。

<details class="mcp-en"><summary>英文对照</summary><p>Importing client configs, reviewing MCP Apps, Docker, and network hosting.</p></details>

#### 调试指南

[调试指南](/mcp/zh/docs/2026-07-28/tools/debugging)

超越 Inspector 的更宽调试策略。

<details class="mcp-en"><summary>英文对照</summary><p>Broader debugging strategies beyond the Inspector.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
