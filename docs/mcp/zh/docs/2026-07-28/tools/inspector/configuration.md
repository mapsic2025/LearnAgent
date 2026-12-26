---
title: "Inspector 配置与参数"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 配置与参数

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/configuration.mdx)

> Configuration and flags
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

Catalog vs. config文件，客户端拥有哪个参数，以及每个环境变量

<details class="mcp-en"><summary>英文对照</summary><p>Catalog vs. config files, which client owns which flag, and every environment variable</p></details>

`mcp-inspector` 二进制是发射机：它自己读了两面参数，并将其他每个论点转发给三个客户端中的一个(web,CLI，或TUI). 每个客户端定义自己的参数，因此在其中一个中工作的参数可能为另一个人所未知(例如 `--method` ，是CLI-只使用). 此页面由拥有它们的客户端组合参数和环境变量。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;mcp-inspector&#96; binary is a launcher: it reads two flags of its own and forwards every other argument to one of three clients (web, CLI, or TUI). Each client defines its own flags, so a flag that works in one can be unknown to another (&#96;--method&#96;, for example, is CLI-only). This page groups flags and environment variables by the client that owns them.</p></details>

## 发射装置拥有两件东西

| 参数<br><small>Flag</small> | 行为<br><small>Behavior</small> |
| --- | --- |
| `--web` / `--cli` / `--tui` | 默认选择客户端， `--web` . 传递不止一个失败与 `Specify at most one of --web, --cli, or --tui.` 发射机旗必须先到：在发射机不拥有的第一个参数时解析停止，从此开始的所有信息都会被转发给客户端，不变。<br><small>Selects the client, --web by default. Passing more than one fails with Specify at most one of --web, --cli, or --tui. Launcher flags must come first: parsing stops at the first argument the launcher does not own, and everything from that point on is forwarded to the client unchanged.</small> |
| `-h` / `--help` | 没有模式旗，打印发射机自己的帮助和退出。 带有模式旗被转发，因此 `mcp-inspector --cli --help` 打印了CLI的帮助。<br><small>With no mode flag, prints the launcher&#x27;s own help and exits. With a mode flag it is forwarded, so mcp-inspector --cli --help prints the CLI&#x27;s help.</small> |
| `-V` / `--version` | 列入发射台帮助，但发射台不在此上行动。 参数被转发给选定的客户端，该客户端打印 Inspector 版本，因此 `mcp-inspector -V` 通过网络客户端打印， `mcp-inspector --cli -V` 通过CLI打印。<br><small>Listed in the launcher&#x27;s help, but the launcher does not act on it. The flag is forwarded to the selected client, which prints the Inspector version, so mcp-inspector -V prints it through the web client and mcp-inspector --cli -V through the CLI.</small> |

下方的一切属于客户端。

<details class="mcp-en"><summary>英文对照</summary><p>Everything below belongs to a client.</p></details>

**说明**

该包还安装了第二个，单独的bin, `mcpdo` ，实验连接客户端。 它没有通过发射装置到达，也不使用模式旗。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>The package also installs a second, separate bin, &#96;mcpdo&#96;, the experimental connection client. It is not reached through the launcher and takes no mode flag.</p></details>

## 选择服务器

### `--catalog` vs. `--config`

CLI和TUI通过相同的共享代码解析 `--catalog` 和 `--config` ，网络客户端应用相同的规则，因此每个参数在三个中都表示相同的东西。 两者相异之处，下表为" ".

<details class="mcp-en"><summary>英文对照</summary><p>The CLI and TUI resolve &#96;--catalog&#96; and &#96;--config&#96; through the same shared code, and the web client applies the same rules, so each flag means the same thing in all three. Where the two differ from each other is the table below.</p></details>

|  | `--catalog <path>` | `--config <path>` |
| --- | --- | --- |
| 写作吗?<br><small>Writable?</small> | 是的， Inspector 自己的服务器列表。<br><small>Yes, the Inspector&#x27;s own server list.</small> | No. 做现在，从来没有写，种子，或迁移。<br><small>No. Served as-is, never written, seeded, or migrated.</small> |
| 失踪文件?<br><small>Missing file?</small> | 创建并播种(见下文).<br><small>Created and seeded (see below).</small> | Errors. |
| 默认值<br><small>Default</small> | `~/.mcp-inspector/mcp.json` ，或 `MCP_CATALOG_PATH` 环境变量。<br><small>~/.mcp-inspector/mcp.json, or the MCP_CATALOG_PATH environment variable.</small> | 没有，你必须经过它。<br><small>None; you must pass it.</small> |
| 可以在网络用户界面中编辑吗 ?<br><small>Editable in the web UI?</small> | Yes. | No. |
| 用它来<br><small>Use it for</small> | 你自己的一套服务器<br><small>Your own working set of servers.</small> | 仅读的会话，对抗他人的配置文件。<br><small>A read-only session against someone else&#x27;s config file.</small> |

两者是相互排斥的，两者都不与一个特设目标结合。 这三个客户都同样拒绝通过这两个程序。 网络客户端在某一方面更为严格：它也拒绝 `--header` 和 `--protocol-era` 与一个文件并列，CLI和TUI在文件设置之上应用它们。

<details class="mcp-en"><summary>英文对照</summary><p>The two are mutually exclusive, and neither combines with an ad-hoc target. Passing both is rejected identically by all three clients. The web client is stricter in one respect: it also rejects &#96;--header&#96; and &#96;--protocol-era&#96; alongside a file, where the CLI and TUI apply them on top of the file's settings.</p></details>

**说明**

种子目录中包含的是什么取决于客户端。 网络后端种子三台样本服务器，所以第一次发射有东西可以立即连接到：

<details class="mcp-en"><summary>英文对照</summary><p>What a freshly seeded catalog contains depends on the client. The web backend seeds three sample servers, so a first launch has something to connect to immediately:</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "filesystem-server-default": {&#10;      "type": "stdio",&#10;      "command": "npx",&#10;      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/tmp"]&#10;    },&#10;    "everything-server-default": {&#10;      "type": "stdio",&#10;      "command": "npx",&#10;      "args": ["-y", "@modelcontextprotocol/server-everything"]&#10;    },&#10;    "example-server-default": {&#10;      "type": "streamable-http",&#10;      "url": "https://example-server.modelcontextprotocol.io/mcp"&#10;    }&#10;  }&#10;}</code></pre>

CLI和TUI种子一个空 `{ "mcpServers": {} }` 取而代之：它们非交互或列表驱动，因此样本条目会是噪音而不是起点。

<details class="mcp-en"><summary>英文对照</summary><p>The CLI and TUI seed an empty &#96;&#123; "mcpServers": &#123;&#125; &#125;&#96; instead: they are non-interactive or list-driven, so sample entries would be noise rather than a starting point.</p></details>

无论哪种方式，种子都只在文件尚未存在时才发生，而只读 `--config` 则完全没有种子。

<details class="mcp-en"><summary>英文对照</summary><p>Either way, seeding happens only when the file does not exist yet, and a read-only &#96;--config&#96; is never seeded at all.</p></details>

**说明**

用 Inspector 打开由他人编写的配置文件时选择 `--config`，例如同事提供的文件、客户端应用的文件或仓库中的配置文件。 保证 Inspector 不会碰文件。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--config&#96; is what you want when pointing the Inspector at a config file you didn't write: a coworker's, a client application's, or one checked into a repo. It guarantees the Inspector will not touch the file.</p></details>

### 特设目标

您可以直接为一个服务器命名，也可以作为位置命令( stdio ) 或 URL:

<details class="mcp-en"><summary>英文对照</summary><p>Instead of a file you can name one server directly, either as a positional command (stdio) or a URL:</p></details>

*bash*

<pre v-pre><code>mcp-inspector node build/index.js                              # stdio, positional&#10;mcp-inspector --server-url https://api.example.com/mcp --transport http</code></pre>

### 共享服务器选择旗

由网络、CLI和TUI各自单独定义，因此它们在所有三个中都有，其中的差别是：

<details class="mcp-en"><summary>英文对照</summary><p>Defined separately by each of web, CLI, and TUI, so they're available in all three, with the divergences noted:</p></details>

| 参数<br><small>Flag</small> | 含义<br><small>Meaning</small> | 差异<br><small>Divergence</small> |
| --- | --- | --- |
| `--catalog <path>` | 书面目录文件。<br><small>Writable catalog file.</small> | 无<br><small>None</small> |
| `--config <path>` | 只读会话文件。<br><small>Read-only session file.</small> | 无<br><small>None</small> |
| `--server <name>` | 从文件中选择一个命名的服务器。<br><small>Pick one named server out of the file.</small> | 仅在CLI中选择。 网络客户端接受但以注释忽略，列出每个服务器。 TUI不定义它(一个未知选项错误)，并允许您交互选择。<br><small>Selects only in the CLI. The web client accepts it but ignores it with a note, listing every server. The TUI doesn&#x27;t define it (an unknown-option error) and lets you choose interactively.</small> |
| `--transport <type>` | `stdio` , `sse` ，或 `http` .<br><small>stdio, sse, or http.</small> | 仅限特警目标<br><small>Ad-hoc targets only.</small> |
| `--server-url <url>` | SSE/HTTP的服务器 URL.<br><small>Server URL for SSE/HTTP.</small> | 仅限特警目标<br><small>Ad-hoc targets only.</small> |
| `--cwd <path>` | stdio 服务器进程的工作目录。<br><small>Working directory for a stdio server process.</small> | 无<br><small>None</small> |
| `-e <KEY=VALUE>` | a stdio 服务器的环境变量。 Repeatable.<br><small>Environment variables for a stdio server. Repeatable.</small> | 无<br><small>None</small> |
| `--header "Name: Value"` | HTTP 用于 HTTP/SSE 服务器的 HTTP 头条。 Repeatable.<br><small>HTTP headers for an HTTP/SSE server. Repeatable.</small> | 需要在网络客户端上设置一个临时的HTTP/SSE服务器。<br><small>Requires an ad-hoc HTTP/SSE server on the web client.</small> |
| `--protocol-era <era>` | `legacy` , `auto` ，或 `modern` :谈判的协议时代。<br><small>legacy, auto, or modern: the protocol era to negotiate.</small><br>[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras) | 需要在网络客户端上设置一个临时目标。 CLI和TUI也让它覆盖一个文件的 `protocolEra` .<br><small>Requires an ad-hoc target on the web client. The CLI and TUI also let it override a file&#x27;s protocolEra.</small> |
| `--skill-catalog-max-skills <n>` / `--skill-catalog-max-bytes <n>` | 技能验证的预算( 大部分技能，大多数字节读取)。<br><small>Budget for a skills verification run (most skills, most bytes read).</small> | 只有CLI和TUI 才有这种能力 覆盖文件的 `skillCatalogMaxSkills` / `skillCatalogMaxBytes` .<br><small>CLI and TUI only. Overrides the file&#x27;s skillCatalogMaxSkills / skillCatalogMaxBytes.</small> |
| `[target...]` | 一个临时服务器的位置命令/URL.<br><small>Positional command/URL for one ad-hoc server.</small> | 无<br><small>None</small> |

### `--` 分隔符

网页端和 TUI 会把单独的 `--` 之后的所有内容作为参数传给目标命令。 这就是你如何通过一个参数，否则 Inspector 会吃：

<details class="mcp-en"><summary>英文对照</summary><p>The web and TUI clients pass everything after a bare &#96;--&#96; to the target command as its own arguments. This is how you pass a flag that the Inspector would otherwise eat:</p></details>

*bash*

<pre v-pre><code>mcp-inspector node build/index.js -- --config /etc/myserver.conf --verbose</code></pre>

没有分隔符， `--config` 会被读作 Inspector 自己的只读的会场旗。

<details class="mcp-en"><summary>英文对照</summary><p>Without the separator, &#96;--config&#96; would be read as the Inspector's own read-only-session flag.</p></details>

CLI则以另一种方式分裂：一切\_在\_ `--` 之前都是目标，之后的一切都是 Inspector 自己的选择。 没有 `--` ,CLI的目标只是主要运行的参数，不从破折号开始，因此一个拿下参数的服务器需要分隔符：

<details class="mcp-en"><summary>英文对照</summary><p>The CLI splits the other way: everything _before_ &#96;--&#96; is the target, and everything after it is the Inspector's own options. Without a &#96;--&#96;, the CLI's target is only the leading run of arguments that don't start with a dash, so a server that takes flags needs the separator:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli node build/index.js --config /etc/myserver.conf --verbose -- --method tools/list</code></pre>

## 仅网旗

| 参数<br><small>Flag</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `--dev` | 运行 Vite dev 服务器，而不是预建的捆绑。 工作在 Inspector 本身上有用。<br><small>Run the Vite dev server instead of the pre-built bundle. Useful when working on the Inspector itself.</small> |
| `--webhook-public-address <url>` | 公共基址 MCP 服务器到达 Events webhook 接收器，通常是您运行的隧道。 `/webhooks/events` 后面附有，除非数值已经在其中结束。 胜过 `MCP_WEBHOOK_PUBLIC_ADDRESS` .<br><small>Public base URL MCP servers reach the Events webhook receiver at, usually a tunnel you run. /webhooks/events is appended unless the value already ends in it. Wins over MCP_WEBHOOK_PUBLIC_ADDRESS.</small><br>[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web) |

## CLI 和 TUI: OAuth 客户端参数

这五个只有CLI和TUI的定义。 网络客户端通过它的客户端设置对话框获得相同的设置。

<details class="mcp-en"><summary>英文对照</summary><p>These five are defined by the CLI and TUI only. The web client obtains the same settings through its Client Settings dialog.</p></details>

| 参数<br><small>Flag</small> | 环境变量<br><small>Environment variable</small> | 含义<br><small>Meaning</small> |
| --- | --- | --- |
| `--client-config <path>` | `MCP_CLIENT_CONFIG_PATH` | 安装级别客户端配置。 默认 `~/.mcp-inspector/storage/client.json` .<br><small>Install-level client config. Default ~/.mcp-inspector/storage/client.json.</small> |
| `--client-id <id>` | 无<br><small>None</small> | OAuth 静态客户端的客户端ID. 过关 `client.json` .<br><small>OAuth client ID for a static client. Overrides client.json.</small> |
| `--client-secret <secret>` | 无<br><small>None</small> | OAuth 保密客户的客户秘密。 过关 `client.json` .<br><small>OAuth client secret for confidential clients. Overrides client.json.</small> |
| `--client-metadata-url <url>` | 无<br><small>None</small> | CIMD元数据URL. 过关 `client.json` .<br><small>CIMD metadata URL. Overrides client.json.</small> |
| `--callback-url <url>` | `MCP_OAUTH_CALLBACK_URL` | 重新定向URI发送到授权服务器。 默认 `http://127.0.0.1:6276/oauth/callback` . 必须是回转主机( `localhost` , `127.0.0.1` )或其他任何 `127.x.x.x` 地址，或 `[::1]` :本地的回调监听器在Plaintext `http` 之上收到授权码，因此其他主机被拒绝，没有参数可以覆盖此内容。<br><small>The redirect URI sent to the authorization server. Default http://127.0.0.1:6276/oauth/callback. Must be a loopback host (localhost, 127.0.0.1 or any other 127.x.x.x address, or &#91;::1&#93;): the local callback listener receives the authorization code over plaintext http, so any other host is rejected and there is no flag to override this.</small> |

## 仅使用 CLI 旗

整个脚本表面属于CLI. 使用时请参见 CLI 客户端。

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>The whole scripting surface belongs to the CLI. See CLI client for usage.</p></details>

| 组<br><small>Group</small> | 参数<br><small>Flags</small> |
| --- | --- |
| 需要引用什么<br><small>What to invoke</small> | `--method`, `--tool-name`, `--tool-arg`, `--tool-args-json`, `--uri`, `--cursor`, `--prompt-name`, `--prompt-args`, `--event-name`, `--event-arg`, `--log-level`, `--metadata`, `--tool-metadata`, `--rename` |
| 如何运行它<br><small>How to run it</small> | `--connect-timeout` , `--format` , `-q` / `--quiet` , `--output` , `--output-format` , `--app-info` , `--advertise-apps` , `--strict` , `--verify` , `--require-digests` , `--completion <shell>` ( `bash` , `zsh` ，或 `fish` ).<br><small>--connect-timeout, --format, -q / --quiet, --output, --output-format, --app-info, --advertise-apps, --strict, --verify, --require-digests, --completion &lt;shell&gt; (bash, zsh, or fish)</small> |
| 负载测试<br><small>Load test</small> | `--load` 和 `--load-*` 塑造和判断跑步的参数，如 `--load-concurrency` , `--load-duration` , `--load-rate` , `--load-scenario` 和 `--load-max-p99` (见载荷测试)<br><small>--load and the --load-&#42; flags that shape and judge a run, such as --load-concurrency, --load-duration, --load-rate, --load-scenario and --load-max-p99 (see Load testing)</small><br>[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing) |
| 身份认证与授权<br><small>Auth</small> | `--use-stored-auth` , `--stored-auth-only` , `--relogin` , `--no-revoke` , `--wait-for-auth` , `--list-stored-auth` , `--print-handoff` , `--dpop` , `--oauth-debug` (见授权).<br><small>--use-stored-auth, --stored-auth-only, --relogin, --no-revoke, --wait-for-auth, --list-stored-auth, --print-handoff, --dpop, --oauth-debug (see Authorization)</small><br>[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization) |

## 环境变量

环境变量与参数的分化相同：两个由发射机自己阅读，其余部分属于CLI和TUI，属于网络后端，或属于每个客户端(秘密商店).

<details class="mcp-en"><summary>英文对照</summary><p>Environment variables split the same way as flags: two are read by the launcher itself, and the rest belong to the CLI and TUI, to the web backend, or to every client (the secret store).</p></details>

### 由发射装置读取

| 变量<br><small>Variable</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `MCP_DEBUG` | 将错误堆栈添加到顶级 `--web` 或 `--tui` 失败 (a `--cli` 失败总是打印其JSON错误信封). 只有当设置为有意义的值时： `0` , `false` ，空读为关闭。<br><small>Append the error stack to a top-level --web or --tui failure (a --cli failure always prints its JSON error envelope instead). Only when set to a meaningful value: 0, false, and empty read as off.</small><br>[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli) |
| `DEBUG` | 同样，有相同的有意义的值规则，所以一个流号 `DEBUG=0` 不会打开堆栈痕迹， `DEBUG` 仍然像npm `debug` 包的命名空间过滤器一样有效。<br><small>Same, with the same meaningful-value rule, so a stray DEBUG=0 doesn&#x27;t turn stack traces on and DEBUG still works as the npm debug package&#x27;s namespace filter.</small> |

TUI本身读了两个变量，都具有相同的规则，用于自己的顶级失败。

<details class="mcp-en"><summary>英文对照</summary><p>The TUI reads both variables itself, with the same rule, for its own top-level failure.</p></details>

### 国家综合倡议和图瓦卢

其中一些内容也由网络后端或 `mcpdo` 阅读，如"逐栏阅读"显示。

<details class="mcp-en"><summary>英文对照</summary><p>Some of these are read by the web backend or by &#96;mcpdo&#96; too, as the Read by column shows.</p></details>

| 变量<br><small>Variable</small> | 读取者<br><small>Read by</small> | 效果<br><small>Effect</small> |
| --- | --- | --- |
| `MCP_CATALOG_PATH` | 网络、CLI、TUI、mcpdo<br><small>Web, CLI, TUI, mcpdo</small> | 倒计时 `--catalog` . 每个客户在 `--config` 被给出时都会忽略。 CLI只当没有给出临时目标时才予以尊崇，因此出口的外壳仍然可以运行一次性临时引用。 网络客户端和TUI不管怎样都应用它，所以将它与一个临时目标合并在那里被拒绝。<br><small>Fallback for --catalog. Every client ignores it when --config is given. The CLI honors it only when no ad-hoc target is given, so a shell that exports it can still run one-off ad-hoc invocations. The web client and TUI apply it regardless, so combining it with an ad-hoc target is rejected there.</small> |
| `MCP_CLIENT_CONFIG_PATH` | 中央信息、技术、工业和信息化部<br><small>CLI, TUI, mcpdo</small> | 倒计时 `--client-config` .<br><small>Fallback for --client-config.</small> |
| `MCP_OAUTH_CALLBACK_URL` | 中央信息、技术、工业和信息化部<br><small>CLI, TUI, mcpdo</small> | 倒计时 `--callback-url` .<br><small>Fallback for --callback-url.</small> |
| `MCP_STORAGE_DIR` | 网络、CLI、TUI、mcpdo<br><small>Web, CLI, TUI, mcpdo</small> | 存储目录。 重新定位 OAuth 州文件( `<dir>/oauth.json` )和机密文件( `<dir>/secrets.json` ).<br><small>Storage directory. Relocates the OAuth state file (&lt;dir&gt;/oauth.json) and the secrets file (&lt;dir&gt;/secrets.json).</small> |
| `MCP_INSPECTOR_OAUTH_STATE_PATH` | 中央信息、技术、工业和信息化部<br><small>CLI, TUI, mcpdo</small> | 每一个文件的超载 OAuth 状态路径。 优先 `MCP_STORAGE_DIR` 。<br><small>Per-file override of the OAuth state path. Takes precedence over MCP_STORAGE_DIR.</small> |
| `MCP_AUTO_OPEN_ENABLED` | 网络、 CLI、mcpdo<br><small>Web, CLI, mcpdo</small> | 控制浏览器自动打开。 `false` 从未打开过一个。 在CLI中， `true` 强制自动打开并让交互 OAuth 在没有TTY的情况下运行，而未设置只打开在TTY上。 在网络客户端中，未设置在启动时打开UI. 工联不读它。<br><small>Controls browser auto-open. false never opens one. In the CLI, true forces auto-open and lets interactive OAuth run without a TTY, and unset opens only on a TTY. In the web client, unset opens the UI at launch. The TUI does not read it.</small> |
| `MCP_INSPECTOR_LOG_DIR` | TUI | TUI的目录 `auth.log` . 默认为 `~/.mcp-inspector` .<br><small>Directory of the TUI&#x27;s auth.log. Defaults to ~/.mcp-inspector.</small> |
| `LOG_LEVEL` | TUI | 木头的级别，作为皮诺级别名称。 默认为 `info` .<br><small>Level of that log, as a pino level name. Defaults to info.</small> |
| `NO_COLOR` | 中央信息、数据、数据、数据<br><small>CLI, mcpdo</small> | 任何非空值都会在人可读输出中禁用ANSI的造型：所有mcpdo的 `--format text` 输出(与 `--plain` 相同)，而登录提示则会提示CLI写到stderr.<br><small>Any non-empty value disables ANSI styling in human-readable output: all of mcpdo&#x27;s --format text output (the same as --plain), and the sign-in prompt the CLI writes to stderr.</small> |

### Web 后端环境变量

| 变量<br><small>Variable</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `MCP_INSPECTOR_API_TOKEN` | 将会话符号按下，而不是每次发射随机生成一个。<br><small>Pin the session token instead of generating a random one per launch.</small><br>[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web) |
| `DANGEROUSLY_OMIT_AUTH` | 完全禁用 `/api/*` 符号检查。 仅 `true` 或 `1` 关机。<br><small>Disable the /api/&#42; token check entirely. Only true or 1 turn it off.</small> |
| `HOST` | 宾德主机。 默认为 `127.0.0.1` .<br><small>Bind host. Defaults to 127.0.0.1.</small> |
| `CLIENT_PORT` | Web UI 端口。 默认为 `6274` .<br><small>Web UI port. Defaults to 6274.</small> |
| `DANGEROUSLY_BIND_ALL_INTERFACES` | 强制选入绑定通配符主机( `0.0.0.0` , `::` ，或任何等效的拼写).<br><small>Required opt-in to bind a wildcard host (0.0.0.0, ::, or any equivalent spelling).</small> |
| `ALLOWED_ORIGINS` | 逗号分隔的源码允许列表。 替换默认列表，而不是合并。<br><small>Comma-separated origin allow-list. Replaces the default list rather than merging.</small> |
| `MCP_INSPECTOR_ALLOWED_HOSTS` | 逗号分离的额外主机名在 `Host` 页眉中被接受，用于重写 `Host` 的反向代理。 `localhost` 和 `*.localhost` ,IPv4和括号内的IPv6升，绑定主机(除非是通配符)，每个 `ALLOWED_ORIGINS` 条目的主机名总是被接受。 以 `.` ( `.example.com` )开头的条目承认该域及其子域。 带有方案、端口、路径、通配符或空白的条目将带有警告。 港口没有比较。 任何其他 `Host` 都得到 `403` .<br><small>Comma-separated extra hostnames accepted in the Host header, for a reverse proxy that rewrites Host. localhost and &#42;.localhost, IPv4 and bracketed IPv6 literals, the bind host (unless it is a wildcard), and the hostname of every ALLOWED_ORIGINS entry are always accepted. An entry starting with . (.example.com) admits that domain and its subdomains. An entry with a scheme, port, path, wildcard, or whitespace is dropped with a warning. The port is not compared. Any other Host gets a 403.</small> |
| `MCP_PROXY_AUTH_TOKEN` | 已弃用 v1 名称 for `MCP_INSPECTOR_API_TOKEN` ，仅在新名称未设置时使用。<br><small>Deprecated v1 name for MCP_INSPECTOR_API_TOKEN, used only when the new name is unset.</small> |
| `MCP_SANDBOX_PORT` | MCP Apps 沙箱端口。 默认为 `6275` ; `0` 问OS自由端口。<br><small>MCP Apps sandbox port. Defaults to 6275; 0 asks the OS for a free port.</small> |
| `SERVER_PORT` | v1的代理端口，现在只有沙盒端口在 `MCP_SANDBOX_PORT` 未设或无效时的倒置。<br><small>v1&#x27;s proxy port, now only a fallback for the sandbox port when MCP_SANDBOX_PORT is unset or invalid.</small> |
| `MCP_APP_ORIGIN_PORT` | MCP Apps 声明 `_meta.ui.domain` 使用的app-起源服务器的端口。 默认为 `6278` ; `0` 问OS.<br><small>Port of the app-origin server used by MCP Apps that declare _meta.ui.domain. Defaults to 6278; 0 asks the OS.</small> |
| `MCP_SANDBOX_FULL_ADDRESS` | MCP Apps 沙盒代理的公用URL，用于在反向代理后运行。<br><small>Public URL of the MCP Apps sandbox proxy, for running behind a reverse proxy.</small> |
| `MCP_APP_ORIGIN_FULL_ADDRESS` | 公共源代码， `_meta.ui.domain` 应用文档服务于，因为运行在逆向代理后。<br><small>Public origin that _meta.ui.domain app documents are served from, for running behind a reverse proxy.</small> |
| `MCP_WEBHOOK_PUBLIC_ADDRESS` | 事件webhook接收器的公共基址，这是UI听器上的一个 `POST /webhooks/events` 路由。 默认为 `http://<bind host>:<CLIENT_PORT>/webhooks/events` ，远程服务器通常无法到达，所以指向您运行的隧道或反向代理。 `/webhooks/events` 后面附有，除非数值已经在其中结束。 一个不是绝对值 `http(s)` URL，或者带有证书，查询字符串或者碎片的值，会被警告忽略。 `--webhook-public-address` 胜过它，客户端设置 → Webhook 接收器可以更改它用于进程的生命。<br><small>Public base URL of the Events webhook receiver, which is a POST /webhooks/events route on the UI listener. Defaults to http://&lt;bind host&gt;:&lt;CLIENT_PORT&gt;/webhooks/events, which a remote server usually cannot reach, so point it at a tunnel or reverse proxy you run. /webhooks/events is appended unless the value already ends in it. A value that is not an absolute http(s) URL, or carries credentials, a query string or a fragment, is ignored with a warning. --webhook-public-address wins over it, and Client Settings → Webhook receiver can change it for the life of the process.</small> |
| `MCP_LOG_FILE` | 将后端的结构化(JSON线)日志添加到此文件。<br><small>Append the backend&#x27;s structured (JSON lines) log to this file.</small> |
| `INSPECTOR_TLS_KEY_PATH` | 网络用户界面听器的 PEM 私钥。 与 `INSPECTOR_TLS_CERT_PATH` 一起设定，以服务UI over `https` . 设置一个而不设置另一个，一个无法读取的文件，或者一个不是可用对的密钥和证书是启动错误。 听众不退转 `http` . 空白值计为未设置。 只有UI的听众被覆盖。 沙盒和app原产的听众留下来 `http` . CLI的 `--print-handoff` 在两者设定时都发出一个 `https://` 深的链接。<br><small>PEM private key for the web UI listener. Set together with INSPECTOR_TLS_CERT_PATH to serve the UI over https. Setting one without the other, an unreadable file, or a key and certificate that are not a usable pair is a startup error. The listener does not fall back to http. A blank value counts as unset. Only the UI listener is covered. The sandbox and app-origin listeners stay http. The CLI&#x27;s --print-handoff emits an https:// deep link when both are set.</small> |
| `INSPECTOR_TLS_CERT_PATH` | 用于键在 `INSPECTOR_TLS_KEY_PATH` 中的PEM证书(或链).<br><small>PEM certificate (or chain) for the key in INSPECTOR_TLS_KEY_PATH.</small> |
| `MCP_AUTO_OPEN_ENABLED` | `false` 启动时停止浏览器打开。 见CLI和TUI.<br><small>false stops the browser from opening at launch. See CLI and TUI.</small><br>[CLI and TUI](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/configuration#cli-and-tui) |
| `MCP_CATALOG_PATH`, `MCP_STORAGE_DIR` | 参见CLI和TUI.<br><small>As described under CLI and TUI.</small><br>[CLI and TUI](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/configuration#cli-and-tui) |
| `HTTPS_PROXY` / `HTTP_PROXY` / `NO_PROXY` | 出局的标准代理路由 MCP 连接。<br><small>Standard proxy routing for outbound MCP connections.</small> |

**警告**

永远不要结合 `DANGEROUSLY_OMIT_AUTH` 和 `DANGEROUSLY_BIND_ALL_INTERFACES` . 网络后端产卵过程并持有 OAuth 符，因此任何能到达它的人都可以驱动它。

<details class="mcp-en"><summary>英文对照</summary><p>Never combine &#96;DANGEROUSLY_OMIT_AUTH&#96; and &#96;DANGEROUSLY_BIND_ALL_INTERFACES&#96;. The web backend spawns processes and holds OAuth tokens, so anyone who can reach it can drive it.</p></details>

标志的做和不做保护的，在网络后端及其API标志下列出。

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>What the token does and does not protect is laid out under The web backend and its API token.</p></details>

### 节点。js 变量

这些属于Node，而不是 Inspector ，但它们解决了一个共同的连接问题：一个拥有自签名或私人签发的证书( `https://localhost` ，例如)的服务器未能与一个通用的获取错误连接。 每个客户端从节点连接，网络客户端包括(从其后端，而不是浏览器)，所以信任您浏览器中的证书是没有帮助的。

<details class="mcp-en"><summary>英文对照</summary><p>These belong to Node, not the Inspector, but they solve a common connection problem: a server with a self-signed or privately issued certificate (&#96;https://localhost&#96;, say) fails to connect with a generic fetch error. Every client connects from Node, the web client included (from its backend, not the browser), so trusting the certificate in your browser does not help.</p></details>

| 变量<br><small>Variable</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `NODE_EXTRA_CA_CERTS` | 除了节点捆绑的CA证书外，还有额外CA证书(或自签名的证书本身)的PEM文件可以信任。 启动时读一次。 更喜欢这个。<br><small>PEM file of extra CA certificates (or the self-signed certificate itself) to trust in addition to Node&#x27;s bundled ones. Read once at startup. Prefer this.</small> |
| `NODE_TLS_REJECT_UNAUTHORIZED` | `0` 禁用证书验证进程所制作的每条 TLS 连接， OAuth 包含服务器。 仅限地方发展。<br><small>0 disables certificate verification for every TLS connection the process makes, OAuth servers included. Local development only.</small> |

### 秘密存储变量

每个客户端都阅读：网络，CLI,TUI，和mcpdo. 如何合并，在秘密存放的地方描述。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo) · [Where secrets are stored](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/configuration#where-secrets-are-stored)

<details class="mcp-en"><summary>英文对照</summary><p>Read by every client: web, CLI, TUI, and mcpdo. How they combine is described under Where secrets are stored.</p></details>

| 变量<br><small>Variable</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `MCP_INSPECTOR_SECRET_STORE` | `keyring` , `file` ，或 `memory` (对大小写不敏感)直接选择商店并跳过键链探测器。 空计数为未设置; 其它任何值都会被忽略并带有警告。<br><small>keyring, file, or memory (case-insensitive) picks the store outright and skips the keychain probe. Empty counts as unset; any other value is ignored with a warning.</small> |
| `MCP_INSPECTOR_SECRET_FILE` | 文件存储器的路径。 `MCP_STORAGE_DIR` 设定时默认为 `secrets.json` ，否则 `~/.mcp-inspector/secrets.json` .<br><small>Path of the file store. Defaults to secrets.json in MCP_STORAGE_DIR when that is set, else ~/.mcp-inspector/secrets.json.</small> |
| `MCP_INSPECTOR_SECRET_KEY_FILE` | 持有加密文件存储的密码句的文件路径( 已删除的行断)。 偏好，以及多克和编曲的秘密是什么。 如果文件缺失，无法读取或空，商店拒绝读取或写作。<br><small>Path of a file holding the passphrase that encrypts the file store (trailing line breaks removed). Preferred, and what Docker and Compose secrets are for. If the file is missing, unreadable or empty, the store refuses to read or write.</small> |
| `MCP_INSPECTOR_SECRET_KEY` | 传法自在。 使用生成的高内涵值。 设置两个关键变量(带有非空白 `MCP_INSPECTOR_SECRET_KEY` )都是错误。<br><small>The passphrase itself. Use a generated, high-entropy value. Setting both key variables (with a non-blank MCP_INSPECTOR_SECRET_KEY) is an error.</small> |
| `MCP_INSPECTOR_PERSIST_TOKENS` | 哪些获得 OAuth 的符号是持续： `all` (默认), `access` (没有刷新符号)，或 `none` (重新授权每一次运行). 客户的秘密总是顽固存在。<br><small>Which acquired OAuth tokens are persisted: all (default), access (no refresh tokens), or none (re-authorize every run). Client secrets are always persisted.</small> |

## 秘密被隐藏的地方

Inspector 将证书保留在 `mcp.json` , `client.json` 和 `oauth.json` 之外，这样共享，承诺或同步这些文件就不会泄露。 这些被存放在一个秘密商店里：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector keeps credentials out of &#96;mcp.json&#96;, &#96;client.json&#96; and &#96;oauth.json&#96;, so that sharing, committing or syncing those files does not leak them. These are stored in a secret store instead:</p></details>

- 获得 OAuth 个令牌(访问、刷新和IP会话令牌);

<details class="mcp-en"><summary>英文对照</summary><p>- acquired OAuth tokens (access, refresh and IdP session tokens);</p></details>

-每个服务器的 OAuth 客户端秘密，以及企业IDP客户端从客户端设置中的秘密;

<details class="mcp-en"><summary>英文对照</summary><p>- each server's OAuth client secret, and the enterprise IdP client secret from Client Settings;</p></details>

-每个 stdio 服务器的 `env:` 值。 当保存一个条目时，每个 `env` 键会保留在 `mcp.json` 中，并带有空值，而真实值会转到商店。

<details class="mcp-en"><summary>英文对照</summary><p>- each stdio server's &#96;env:&#96; values. When an entry is saved, each &#96;env&#96; key stays in &#96;mcp.json&#96; with an empty value and the real value goes to the store.</p></details>

`headers` 不动。 它们保存在 `mcp.json` 中，完全按照书面写法，所以一个带有证书的页眉会留在文件中。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;headers&#96; are not moved. They are saved in &#96;mcp.json&#96; exactly as written, so a header that carries a credential stays in the file.</p></details>

### 店是怎样选择的

每个过程都选取一个商店，一次，第一次需要它：启动时的网络后端，第一次使用的CLI和TUI. 所有客户使用相同的顺序：

<details class="mcp-en"><summary>英文对照</summary><p>Each process picks one store, once, the first time it needs it: the web backend at startup, the CLI and TUI on first use. All clients use the same order:</p></details>

1. `MCP_INSPECTOR_SECRET_STORE` ，如果设置为 `keyring` , `file` 或 `memory` . 什么都没有被探测到。

<details class="mcp-en"><summary>英文对照</summary><p>1. &#96;MCP_INSPECTOR_SECRET_STORE&#96;, if set to &#96;keyring&#96;, &#96;file&#96; or &#96;memory&#96;. Nothing is probed.</p></details>

2. OS键链，如果一个探测器到达它：MacOS上的键链，Windows上的证书管理器，Linux上的特勤局(libsecret，如GNOME Keyring或KWallet). 条目以服务名称进行 `mcp-inspector` . 大部分桌面安装在此停止。

<details class="mcp-en"><summary>英文对照</summary><p>2. The OS keychain, if a probe reaches it: Keychain on macOS, Credential Manager on Windows, the Secret Service (libsecret, such as GNOME Keyring or KWallet) on Linux. Entries go under the service name &#96;mcp-inspector&#96;. Most desktop installs stop here.</p></details>

3. 倒计时，

<details class="mcp-en"><summary>英文对照</summary><p>3. A fallback, announced on stderr:</p></details>

- `memory` 在一个不包含秘密目录的容器中，因为容器可写层中的文件无论如何都会丢失;

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;memory&#96; in a container whose secrets directory is not on a mounted volume, because a file in the container's writable layer would be lost anyway;</p></details>

- `file` 其他任何地方。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;file&#96; everywhere else.</p></details>

| 跑到哪里去? 跑到哪里去? 跑到哪里去?<br><small>Where you run it</small> | 存储<br><small>Store</small> | 幸存的重启?<br><small>Survives a restart?</small> |
| --- | --- | --- |
| 桌面 macOS 或 Windows，或带有特勤局运行的 Linux<br><small>Desktop macOS or Windows, or Linux with a Secret Service running</small> | OS 键链<br><small>OS keychain</small> | 是<br><small>Yes</small> |
| Linux没有 libsecret 或特勤局<br><small>Linux without libsecret or a Secret Service</small> | 文件 ( `secrets.json` ，模式 `0600` )<br><small>File (secrets.json, mode 0600)</small> | 是<br><small>Yes</small> |
| 无头服务器或SSH会话，没有 D- Bus会话<br><small>Headless server or SSH session with no D-Bus session</small> | 文件<br><small>File</small> | 是<br><small>Yes</small> |
| Android/Termux | 文件<br><small>File</small> | 是<br><small>Yes</small> |
| 秘密目录中没有量的容器<br><small>Container with no volume on the secrets directory</small> | 内存<br><small>Memory</small> | 不，这届会议而已<br><small>No, this session only</small> |
| 包含密件目录的容器<br><small>Container with a volume on the secrets directory</small> | 文件<br><small>File</small> | 是<br><small>Yes</small> |

**警告**

没有键链，秘密就转到一个普通文件，你不必要求它。 在键链探测器失败的宿主(Linux没有libsecret或运行中的特勤局，无头服务器或SSH会话没有D-Bus会话，Android/Termux)上， Inspector 自动存储机密于 `~/.mcp-inspector/secrets.json` . 除非你提供密钥，否则该文件是未加密的。 模式 `0600` 保留了其他非根用户，但不保留根，不备份或复制您的主目录，也不保留任何运行在您身上的程序，包括 Inspector 启动的 stdio 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>With no keychain, secrets go to a plaintext file, and you did not have to ask for it. On a host where the keychain probe fails (Linux without libsecret or a running Secret Service, a headless server or SSH session with no D-Bus session, Android/Termux), the Inspector automatically stores secrets in &#96;~/.mcp-inspector/secrets.json&#96;. Unless you supply a key, that file is unencrypted. Mode &#96;0600&#96; keeps out other non-root users, but not root, not backups or copies of your home directory, and not any program running as you, including the stdio servers the Inspector starts.</p></details>

选一个：

<details class="mcp-en"><summary>英文对照</summary><p>Pick one:</p></details>

- 获取密钥链返回：安装 libsecret 并运行一个特勤局(例如 `gnome-keyring` )，或者运行 Inspector 在桌面会话内运行。 在下一个开始 Inspector 将文件的秘密移动到键链中并删除文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Get a keychain back: install libsecret and run a Secret Service (for example &#96;gnome-keyring&#96;), or run the Inspector inside a desktop session. On the next start the Inspector moves the file's secrets into the keychain and deletes the file.</p></details>

- 加密文件：用 `MCP_INSPECTOR_SECRET_KEY_FILE` (首选)或 `MCP_INSPECTOR_SECRET_KEY` 提供生成的密钥。

<details class="mcp-en"><summary>英文对照</summary><p>- Encrypt the file: supply a generated key with &#96;MCP_INSPECTOR_SECRET_KEY_FILE&#96; (preferred) or &#96;MCP_INSPECTOR_SECRET_KEY&#96;.</p></details>

-不要把秘密写到磁盘上 `MCP_INSPECTOR_SECRET_STORE=memory` ，并且每场都重新输入。

<details class="mcp-en"><summary>英文对照</summary><p>- Don't write secrets to disk at all: &#96;MCP_INSPECTOR_SECRET_STORE=memory&#96;, and re-enter them each session.</p></details>

即使加密，磁盘上的秘密也带有中度风险。 看文件店保护什么

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>Even encrypted, secrets on disk carry moderate risk. See what the file store protects against.</p></details>

mcpdo从不退缩到 `memory` :它的指令和守护进程是独立的进程，因此它使用文件存储器代替。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>mcpdo never falls back to &#96;memory&#96;: its commands and its daemon are separate processes, so it uses the file store instead.</p></details>

### 档案店

若设定了 `MCP_INSPECTOR_SECRET_FILE`，文件路径就采用其值。否则使用 `MCP_STORAGE_DIR` 下的 `secrets.json`。若也未指定该目录，则使用 `~/.mcp-inspector/secrets.json`。 默认位置位于存储目录( `~/.mcp-inspector/storage` )旁边，而不是其中。

<details class="mcp-en"><summary>英文对照</summary><p>The file lives at &#96;MCP_INSPECTOR_SECRET_FILE&#96; if set, else &#96;secrets.json&#96; inside &#96;MCP_STORAGE_DIR&#96; if that is set, else &#96;~/.mcp-inspector/secrets.json&#96;. The default sits beside the storage directory (&#96;~/.mcp-inspector/storage&#96;), not inside it.</p></details>

- 加密是选择进入 带有密钥的文件被加密为AES-256-GCM，密码句被crypt对每篇书写上重新生成的随机盐进行伸缩。 生成密钥而不是选择它，例如 `(umask 077 && openssl rand -base64 32 > ~/.config/mcp-inspector/secret-key)` ，并远离机密文件，其备份和任何寄存器。

<details class="mcp-en"><summary>英文对照</summary><p>- Encryption is opt-in. With a key, the file is encrypted with AES-256-GCM, the passphrase stretched by scrypt against a random salt regenerated on every write. Generate the key rather than choosing it, for example &#96;(umask 077 &amp;&amp; openssl rand -base64 32 &gt; ~/.config/mcp-inspector/secret-key)&#96;, and keep it away from the secrets file, its backups and any repository.</p></details>

- 以后再加一把钥匙是安全的。 下个写入会升级一个已设置的纯文本文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Adding a key later is safe. The next write upgrades a plaintext file in place.</p></details>

- 换掉或丢掉钥匙不是 不再解密的文件读作空， Inspector 拒绝覆盖。 恢复密钥，或删除文件，然后再次输入值。

<details class="mcp-en"><summary>英文对照</summary><p>- Changing or losing the key is not. A file that no longer decrypts reads as empty, and the Inspector refuses to overwrite it. Restore the key, or delete the file and enter the values again.</p></details>

- 许可是强制的 文件写 `0600` 启动时重新加固。 如果不能是(另一个拥有者，只读的挂载)，日志和设置页脚会这么说。

<details class="mcp-en"><summary>英文对照</summary><p>- Permissions are enforced. The file is written &#96;0600&#96; and re-tightened at startup. If it can't be (another owner, a read-only mount), the log and the settings footer say so.</p></details>

- 两位同时期的检查员是安全的。 网络会话旁边的 CLI 运行在文件旁边的锁上序列化，并通过读回来验证每个写法。

<details class="mcp-en"><summary>英文对照</summary><p>- Concurrent Inspectors are safe. A CLI run next to a web session serializes on a lock beside the file and verifies each write by reading it back.</p></details>

### 报告活动仓库的地方

-在stderr上，当选择商店时：在任何键链倒置时发出警告，如果文件未加密、松散或无法读取，则发出警告。 两者的结尾都与 Inspector 的秘密存储指南链接。 网络客户端的启动旗下每跑都有一条 `Secrets:` 行。

[secret storage guide](https://github.com/modelcontextprotocol/inspector/blob/main/docs/secret-storage.md)

<details class="mcp-en"><summary>英文对照</summary><p>- On stderr, when the store is selected: a warning on any keychain fallback, and another if the file is unencrypted, loosely permissioned or unreadable. Both end with a link to the Inspector's secret storage guide. The web client's startup banner has a &#96;Secrets:&#96; line on every run.</p></details>

-在网络客户端中，客户端设置、服务器设置和添加/编辑/克隆服务器对话框中的页脚将商店命名，当它是只存储、未加密、允许松散或无法读取时，则变为警告。

<details class="mcp-en"><summary>英文对照</summary><p>- In the web client, a footer in the Client Settings, Server Settings and Add / Edit / Clone server dialogs names the store, and turns into a warning when it is memory-only, unencrypted, loosely permissioned or unreadable.</p></details>

### 移动到键链

在正在使用文件存储的机器上安装 libsecret( 或启动一个特勤)，接下来的开始会选择密钥链并将文件的内容移动到其中。 已经存在密钥链的值胜过文件的值。 只有在每个条目都得到核算后，文件才会被删除，无法解密的文件才会被保留下来。 设定 `MCP_INSPECTOR_SECRET_STORE=keyring` 触发相同的交接。 选择 `file` 或 `memory` 从未复制出键链中的任何内容。

<details class="mcp-en"><summary>英文对照</summary><p>Install libsecret (or start a Secret Service) on a machine that was using the file store, and the next start selects the keychain and moves the file's contents into it. A value already in the keychain wins over the file's. The file is deleted only once every entry is accounted for, and a file that can't be decrypted is left in place. Setting &#96;MCP_INSPECTOR_SECRET_STORE=keyring&#96; triggers the same hand-off. Choosing &#96;file&#96; or &#96;memory&#96; never copies anything out of the keychain.</p></details>

## 目录文件格式

目录或配置文件是熟悉的 MCP 客户端配置形状 (a `mcpServers` 对象)，并配有 per- server Inspector 设置：

<details class="mcp-en"><summary>英文对照</summary><p>A catalog or config file is the familiar MCP client config shape (a &#96;mcpServers&#96; object) with per-server Inspector settings alongside:</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "my-stdio-server": {&#10;      "command": "node",&#10;      "args": ["build/index.js"],&#10;      "env": { "API_KEY": "..." }&#10;    },&#10;    "my-modern-server": {&#10;      "type": "http",&#10;      "url": "https://api.example.com/mcp",&#10;      "protocolEra": "modern",&#10;      "modernLogLevel": "info",&#10;      "headers": { "X-Tenant": "acme" },&#10;      "roots": [{ "uri": "file:///Users/me/project", "name": "project" }]&#10;    }&#10;  }&#10;}</code></pre>

当 Inspector 将文件写回时，等于默认的字段会被省略，将 diffs 保留在最小值。 `protocolEra` (见协议时代)默认为 `legacy` 和 `modernLogLevel` 至 `debug` . `"type": "http"` 被接受为 `"streamable-http"` 的别名，并以长式写回。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>Fields that equal their default are omitted when the Inspector writes the file back, keeping diffs minimal. &#96;protocolEra&#96; (see Protocol eras) defaults to &#96;legacy&#96; and &#96;modernLogLevel&#96; to &#96;debug&#96;. &#96;"type": "http"&#96; is accepted as an alias of &#96;"streamable-http"&#96; and written back in the long form.</p></details>

Inspector - 特定的字段及其默认值：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector-specific fields and their defaults:</p></details>

| 字段<br><small>Field</small> | 默认值<br><small>Default</small> | 含义<br><small>Meaning</small> |
| --- | --- | --- |
| `headers` |  | HTTP SSE或 Streamable HTTP 服务器头，作为平面对象。<br><small>HTTP headers for an SSE or Streamable HTTP server, as a flat object.</small> |
| `metadata` |  | 默认 `_meta` 对象合并到每个发出的请求中。 价值可能是任何JSON。<br><small>Default _meta object merged into every outgoing request. Values may be any JSON.</small> |
| `protocolEra` | `legacy` | `legacy` , `auto` ，或 `modern` . 见《议定书》时代。<br><small>legacy, auto, or modern. See Protocol eras.</small><br>[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras) |
| `elicitCapability` | `both` | 向服务器发布电感传导能力： `off` , `url` , `form` ，或 `both` . 仅由 `mcpdo` 读取。<br><small>Elicitation capability advertised to the server: off, url, form, or both. Read by mcpdo only.</small> |
| `modernLogLevel` | `debug` | 现代连接上盖有每个请求日志级别，或 `off` . 遗产关系忽略了它。<br><small>Per-request log level stamped on modern connections, or off. Legacy connections ignore it.</small> |
| `connectionTimeout` | `30000` | 连接时间超时，以 ms 计。 `0` 禁用它。 上面的值 `2147483647` (计时器可以等待的时间最长)被夹住。<br><small>Connect-time timeout in ms. 0 disables it. Values above 2147483647 (the longest a timer can wait) are clamped to it.</small> |
| `requestTimeout` |  | 请求暂停时间以毫秒计。<br><small>Per-request timeout in ms.</small> |
| `taskTtl` | `60000` | TTL 以 Ms 表示任务创建，任务为 Run。<br><small>TTL in ms for tasks created with Run as task.</small> |
| `autoRefreshOnListChanged` | `false` | 刷新工具、资源并提示列表 `list_changed` ，而不是仅仅标出指示器。<br><small>Refresh the tools, resources, and prompts lists on list_changed instead of only flagging the indicator.</small> |
| `paginatedLists` | `false` | 一次获取一个页面，而不是汇总每个加载的页面。 仅Web:TUI总是满载每张列表。<br><small>Fetch the lists one page at a time instead of aggregating every page on load. Web only: the TUI always loads every list in full.</small> |
| `suppressNotificationStream` | `false` | legacy-era Streamable HTTP 仅：不打开独立 `GET` 通知流。<br><small>Legacy-era Streamable HTTP only: do not open the standalone GET notification stream.</small> |
| `cookieJar` | `false` | Streamable HTTP 和SSE:为连接保留一个内膜饼干罐，用于在通过饼干亲和度来进行路由的负载平衡器后面的服务器。 饼干最后一条连接，从未写入磁盘，也从未被发送到另一个来源。<br><small>Streamable HTTP and SSE: keep an in-memory cookie jar for the connection, for a server behind a load balancer that routes by cookie affinity. Cookies last one connection, are never written to disk, and are never sent to another origin.</small> |
| `advertisedExtensions` |  | 由扩展 id 键为扩展 id 的 per-extension 覆盖其扩展 Inspector 广告。<br><small>Per-extension overrides of which extensions the Inspector advertises, keyed by extension id.</small> |
| `maxFetchRequests` | `1000` | HTTP 请求保存在网络日志中，用于此服务器。 `0` 指无限制。<br><small>HTTP requests kept in the Network log for this server. 0 means unlimited.</small> |
| `skillCatalogMaxSkills` | `256` | 多数技能都通过一种技能核查来进行。 阳性整数。<br><small>Most skills read in one skills verification run. A positive integer.</small> |
| `skillCatalogMaxBytes` | `67108864` | 多数字节在一次技能验证中读取所有技能(64 MiB). 阳性整数。<br><small>Most bytes read across all skills in one skills verification run (64 MiB). A positive integer.</small> |
| `roots` |  | 通过 `roots` 能力，根的广告，每个 `{ "uri", "name" }` .<br><small>Roots advertised through the roots capability, each &#123; &quot;uri&quot;, &quot;name&quot; &#125;.</small> |
| `oauth.clientId` |  | OAuth 静态客户端的客户端ID.<br><small>OAuth client ID for a static client.</small> |
| `oauth.clientSecret` |  | OAuth 保密客户的客户秘密。 藏在秘密商店里，没有在档案里<br><small>OAuth client secret for a confidential client. Kept in the secret store, not in the file.</small> |
| `oauth.clientPrivateKey` |  | 企业管理只：一个PKCS\#8 PEM或私人JWK用于 `private_key_jwt` 资源授权服务器上的客户端认证。 卧在密店。<br><small>Enterprise-managed only: a PKCS#8 PEM or private JWK used for private_key_jwt client authentication at the resource authorization server. Kept in the secret store.</small> |
| `oauth.expectedIssuer` |  | 企业管理只：将客户资格所属的资源授权服务器标注在上。<br><small>Enterprise-managed only: pins the resource authorization server the client credentials belong to.</small> |
| `oauth.scopes` |  | 请求的范围，作为一条字符串。<br><small>Scopes to request, as one string.</small> |
| `oauth.enterpriseManaged` |  | `true` 通过企业IDP(EMA)而不是标准 OAuth 连接。<br><small>true connects through the enterprise IdP (EMA) instead of standard OAuth.</small> |
| `oauth.onInsufficientScope` | `reauthorize` | 步调政策为 `403 insufficient_scope` : `reauthorize` 或 `throw` .<br><small>Step-up policy for 403 insufficient_scope: reauthorize or throw.</small> |
| `oauth.dpop` | `false` | 请求 DPOP 绑定符。 惟 `true` 为文。<br><small>Request DPoP-bound tokens. Only true is written.</small><br>[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization) |
| `oauth.skipIssuerMetadataValidation` | `false` | 接受授权服务器元数据，其 `issuer` 不匹配其URL. 弱化安全检查;见发行方检查。 惟 `true` 为文。<br><small>Accept authorization-server metadata whose issuer does not match its URL. Weakens a security check; see Issuer checks. Only true is written.</small><br>[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization) |
| `oauth.requestRefreshToken` | `true` | 客户在注册时是否宣布 `refresh_token` 赠款。 惟 `false` 为文。<br><small>Whether the client declares the refresh_token grant when it registers. Only false is written.</small> |
| `oauth.scopeOnRefresh` | `false` | 刷新请求是否携带 `scope` 。 惟 `true` 为文。<br><small>Whether a refresh-token request carries scope. Only true is written.</small> |
| `oauth.revokeOnClear` | `true` | 是否清除此服务器的 OAuth 状态也取消了授权服务器的授權( RFC 7009 ). 惟 `false` 为文。<br><small>Whether clearing this server&#x27;s OAuth state also revokes the grant at the authorization server (RFC 7009). Only false is written.</small> |
| `oauth.authorizationParams` |  | 授权请求的额外查询参数。 预留的密钥会随警告而丢弃。<br><small>Extra query parameters for the authorization request. Reserved keys are dropped with a warning.</small> |
| `oauth.authorizationUrl` |  | 覆盖 `authorization_endpoint` 授权服务器元数据广告。<br><small>Overrides the authorization_endpoint the authorization server&#x27;s metadata advertises.</small> |
| `oauth.tokenUrl` |  | 覆盖 `token_endpoint` 授权服务器元数据广告。<br><small>Overrides the token_endpoint the authorization server&#x27;s metadata advertises.</small> |

您不必手写这些; 网络客户端可以从 Claude Desktop ，光标，Cline，或 VS 代码，或注册 `server.json` 导入一个已有客户端配置。

[Inspector 操作示例](/mcp/zh/docs/2026-07-28/tools/inspector/recipes)

<details class="mcp-en"><summary>英文对照</summary><p>You do not have to hand-write these; the web client can import an existing client config from Claude Desktop, Cursor, Cline, or VS Code, or a registry &#96;server.json&#96;.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
