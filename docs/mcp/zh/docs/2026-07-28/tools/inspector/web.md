---
title: "Inspector 网页客户端"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 网页客户端

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/web.mdx)

> Web client
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

图形的逐个标签行走 MCP Inspector

<details class="mcp-en"><summary>英文对照</summary><p>A tab-by-tab walkthrough of the graphical MCP Inspector</p></details>

网络客户端是 Inspector 最丰富的表面：一个由拥有实际 MCP 连接的小型节点服务器支撑的单页应用。 这是默认模式，所以 `npx @modelcontextprotocol/inspector` 这里没有模式旗。

<details class="mcp-en"><summary>英文对照</summary><p>The web client is the Inspector's richest surface: a single-page app backed by a small Node server that owns the actual MCP connections. It is the default mode, so &#96;npx @modelcontextprotocol/inspector&#96; with no mode flag lands here.</p></details>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector                       # empty, add servers in the UI&#10;npx @modelcontextprotocol/inspector node build/index.js   # with an ad-hoc stdio server&#10;npx @modelcontextprotocol/inspector --catalog ./mcp.json  # with a catalog file</code></pre>

## 会话符号

网络客户端背后的节点服务器每 `/api/*` 个路由都有一个发射符，因为它可以在你的机器上产卵过程。 发射台打印包含该符号的URL:打开该URL，不要从内存中输入 `localhost:6274` .

<details class="mcp-en"><summary>英文对照</summary><p>The Node server behind the web client guards every &#96;/api/*&#96; route with a per-launch token, because it can spawn processes on your machine. The launcher prints a URL containing that token: open that URL, and don't type &#96;localhost:6274&#96; from memory.</p></details>

浏览器从三个位置回收该令牌，按优先排序：

<details class="mcp-en"><summary>英文对照</summary><p>The browser recovers the token from three places, in priority order:</p></details>

1. `window.INSPECTOR_API_TOKEN` ，在每个页面载荷上注入 `index.html` . 这就是一个光线URL重装或书签持续工作的原因。

<details class="mcp-en"><summary>英文对照</summary><p>1. &#96;window.INSPECTOR_API_TOKEN&#96;, injected into &#96;index.html&#96; on every page load. This is what makes a bare-URL reload or a bookmark keep working.</p></details>

2. A `?MCP_INSPECTOR_API_TOKEN=...` 查询字符串，该打印的URL中使用的表格。

<details class="mcp-en"><summary>英文对照</summary><p>2. A &#96;?MCP_INSPECTOR_API_TOKEN=...&#96; query string, the form used in that printed URL.</p></details>

3. `sessionStorage` ，作为后卫。

<details class="mcp-en"><summary>英文对照</summary><p>3. &#96;sessionStorage&#96;, as a backstop.</p></details>

设定 `MCP_INSPECTOR_API_TOKEN` 环境变量以给已知的符号(用于脚本发射)插上针头，或设置 `DANGEROUSLY_OMIT_AUTH=true` 以完全禁用检查，但只能放在其他任何设备都无法到达端口的机器上。 两者都在Web后端环境变量下描述。 该标志所起到的和不起到的防护作用在安全项下作了描述。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration) · [Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>Set the &#96;MCP_INSPECTOR_API_TOKEN&#96; environment variable to pin a known token (useful for scripted launches), or set &#96;DANGEROUSLY_OMIT_AUTH=true&#96; to disable the check entirely, but only on a machine where nothing else can reach the port. Both are described under Web backend environment variables. What the token does and does not protect is described under Security.</p></details>

## 开发模式

`--dev` 是一面只使用网络的参数。 它运行Vite dev服务器，而不是服务预建的捆绑，这很重要如果你在工作 Inspector 本身：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--dev&#96; is a web-only flag. It runs the Vite dev server instead of serving the pre-built bundle, which matters if you're working on the Inspector itself:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --web --dev</code></pre>

生产 `--web` 服务于一个已建成的捆绑。 在发布包中，捆绑总是船;在新的源检出中，它没有，所以跑者在第一次发射时就按要求建造它。

<details class="mcp-en"><summary>英文对照</summary><p>Production &#96;--web&#96; serves a built bundle. In the published package that bundle always ships; in a fresh source checkout it doesn't, so the runner builds it on demand the first time you launch.</p></details>

## 标签栏

| 标签<br><small>Tab</small> | 显示时间<br><small>Shown when</small> | 做什麽?<br><small>What it does</small> |
| --- | --- | --- |
| 服务器<br><small>Servers</small> | 总是<br><small>Always</small> | 服务器列表：添加，编辑，导入，连接，并打开每个服务器设置。<br><small>The server list: add, edit, import, connect, and open per-server settings.</small> |
| 应用程序<br><small>Apps</small> | 服务器提供 MCP App 工具<br><small>The server exposes MCP App tools</small> | 将工具的UI在沙盒框中渲染。<br><small>Renders a tool&#x27;s UI in a sandboxed frame.</small> |
| 工具<br><small>Tools</small> | `tools` 能力<br><small>tools capability</small> | 浏览计数器，填充参数，调用，检查结果。<br><small>Browse schemas, fill arguments, call, inspect results.</small> |
| 提示模板<br><small>Prompts</small> | `prompts` 能力<br><small>prompts capability</small> | 列出提示、 提供参数、 预览生成的消息。<br><small>List prompts, supply arguments, preview generated messages.</small> |
| 资源<br><small>Resources</small> | `resources` 能力<br><small>resources capability</small> | 浏览、阅读和订阅资源。<br><small>Browse, read, and subscribe to resources.</small> |
| 技能<br><small>Skills</small> | 服务器在任意一个时代都声明技能扩展( SEP - 2640\]。<br><small>The server declares the Skills extension (SEP-2640), in either era</small> | 浏览并获取服务器的技能。<br><small>Browse and fetch the server&#x27;s skills.</small> |
| 活动<br><small>Events</small> | 现代连接到服务器，宣布事件扩展名<br><small>A modern-era connection to a server that declares the Events extension</small> | 订阅服务器的事件类型，并监视事件到达。<br><small>Subscribe to the server&#x27;s event types and watch occurrences arrive.</small> |
| 任务<br><small>Tasks</small> | `capabilities.tasks` (legacy 时代) 或任务扩展(现代时代)<br><small>capabilities.tasks (legacy era) or the tasks extension (modern era)</small> | 跟踪长期工具调用。<br><small>Track long-running tool calls.</small> |
| 日志<br><small>Logs</small> | `logging` 能力<br><small>logging capability</small> | 服务器 `notifications/message` 输出，加上适时代的关卡控制。<br><small>Server notifications/message output, plus the era-appropriate level control.</small> |
| 议定书<br><small>Protocol</small> | 总是<br><small>Always</small> | JSON-RPC 笔录：请求，回复，通知。<br><small>The JSON-RPC transcript: requests, responses, notifications.</small> |
| 网络<br><small>Network</small> | HTTP / SSE 服务器<br><small>HTTP / SSE servers</small> | 原始的HTTP视图：状态，头，身。<br><small>The raw HTTP view: status, headers, bodies.</small> |
| 控制台<br><small>Console</small> | stdio 服务器<br><small>stdio servers</small> | 服务器进程为 `stderr` .<br><small>The server process&#x27;s stderr.</small> |

网络和控制台从不一起出现。 遗留和现代时代在"议定书"时代中描述。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>Network and Console never appear together. Legacy and modern eras are described in Protocol eras.</p></details>

![示意图](/mcp-images/inspector/web-tab-bar.png)

### 监视侧边栏

任务、日志、协议、网络和控制台组成一个\_监视器组\_。 将组合按住，然后离开标签栏，移动到可调整的右侧列，这样您就可以在工具或资源中工作时观看流量。 拖动列的边缘使其大小调整，从480像素宽到720像素宽;上方的束缚在较窄的窗口上缩小，因此主区域至少保持768像素。 列宽和选定的监视器标签在重新装入时持续。

<details class="mcp-en"><summary>英文对照</summary><p>Tasks, Logs, Protocol, Network, and Console form a _monitor group_. Pin the group and they leave the tab bar and move into a resizable right-hand column, so you can watch traffic while working in Tools or Resources. Drag the column's edge to resize it, from 480 to 720 pixels wide; the upper bound shrinks on narrower windows so the main area keeps at least 768 pixels. The column width and the selected monitor tab persist across reloads.</p></details>

在边栏中，每个面板都在其标题中保留一个紧凑的过滤器，并将它的类，刷新，清除和导出动作移动到一个更多动作溢出菜单中。

<details class="mcp-en"><summary>英文对照</summary><p>In the sidebar each panel keeps a compact filter in its header and moves its sort, Refresh, Clear and Export actions into a More actions overflow menu.</p></details>

![示意图](/mcp-images/inspector/web-monitor-sidebar.png)

## 正在开会

网络后端将每个连接作为会话打开，一个会话可以比打开它的标签活。 当标签关闭或重新加载时，后端会让会话保持60秒，这样一个重新加载或 OAuth 方向可以把它重新拾回，然后关闭，用它结束一个 stdio 服务器进程。 活动会话列出后端所持有的每个会话，从每个标签中，这样您就可以找到一个超过其标签的会话，或者一个服务器崩溃的会话，并且不重启 Inspector 而结束它。

<details class="mcp-en"><summary>英文对照</summary><p>The web backend holds each connection open as a session, and a session can outlive the tab that opened it. When a tab closes or reloads, the backend keeps the session for 60 seconds, so that a reload or an OAuth redirect can pick it back up, and then closes it, ending a stdio server process with it. Active Sessions lists every session the backend holds, from every tab, so you can find one that outlived its tab, or one whose server crashed, and end it without restarting the Inspector.</p></details>

打开时，头部为活动会话按钮，仅剩客户端设置。

<details class="mcp-en"><summary>英文对照</summary><p>Open it with the Active sessions button in the header, just left of Client settings.</p></details>

![示意图](/mcp-images/inspector/web-active-sessions-button.png)

每行显示服务器及其会话ID，传输，状态，会话创建时，最后一个标签附在它上时( `now` ，或 `never` )，以及要收集的标签要排队的事件数量。

<details class="mcp-en"><summary>英文对照</summary><p>Each row shows the server and its session ID, the transport, the status, when the session was created, when a tab was last attached to it (&#96;now&#96;, or &#96;never&#96;), and how many events are queued for a tab to collect.</p></details>

| 状态<br><small>Status</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| 此标签<br><small>This tab</small> | 此标签使用的会话。 也显示为附件。<br><small>The session this tab is using. It also shows Attached.</small> |
| 随附<br><small>Attached</small> | 标签已连接到会话。<br><small>A tab is connected to the session now.</small> |
| 已调试<br><small>Detached</small> | 没有标签。 事件队列直到标签重新附着或后端关闭它为止。<br><small>No tab is attached. Events queue until a tab reattaches or the backend closes it.</small> |
| 关闭<br><small>Closed</small> | 会话的传输已经死亡，例如 stdio 服务器进程退出或崩溃。<br><small>The session&#x27;s transport has died, such as a stdio server process that exited or crashed.</small> |

![示意图](/mcp-images/inspector/web-active-sessions.png)

终止会话连接，结束其 stdio 服务器进程，并从列表中丢弃。 仍附在标签上的标签被告知连接已被终止。 刷新按钮重新读取列表，而新标签会打开另一个 Inspector 标签，并带有自己的会话。

<details class="mcp-en"><summary>英文对照</summary><p>Terminate closes the session's connection, which ends its stdio server process, and drops it from the list. A tab still attached to it is told that the connection was terminated. The refresh button re-reads the list, and New tab opens another Inspector tab with its own session.</p></details>

![示意图](/mcp-images/inspector/web-active-sessions-terminated.png)

### 每个标签有一个已挂接

一个浏览器只允许每个主机6个HTTP/1.1连接，由该来源的每个标签共享，因此每个 Inspector 标签只持有一个完全开出的到后端的事件流，并且会沿它打开的每个会话到它上。 足够的标签仍然可以使用浏览器的池，浏览器然后排队请求而不是失败。 一个检测此选项的标签会打开活动会话，并有浏览器连接限制，并达到了警告：在关闭另一个 Inspector 选项卡之前，它无法正常运行。 一旦排队请求完成，警告就解除。

<details class="mcp-en"><summary>英文对照</summary><p>A browser allows only six HTTP/1.1 connections per host, shared by every tab of that origin, so each Inspector tab holds exactly one open event stream to the backend and routes every session it opens onto it. Enough tabs can still use up the browser's pool, and the browser then queues requests rather than failing them. A tab that detects this opens Active Sessions with a Browser connection limit reached warning: it cannot operate properly until another Inspector tab is closed. The warning clears once the queued request completes.</p></details>

列表和终止动作是后端路由， `GET /api/mcp/sessions` 和 `DELETE /api/mcp/sessions/<id>` ，和所有其他 `/api` 路由一样，它们需要会话符。

[session token](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/web#the-session-token)

<details class="mcp-en"><summary>英文对照</summary><p>The list and the terminate action are backend routes, &#96;GET /api/mcp/sessions&#96; and &#96;DELETE /api/mcp/sessions/&lt;id&gt;&#96;, and like every other &#96;/api&#96; route they require the session token.</p></details>

## 服务器

服务器屏幕是切入点。 服务器行携带其传输，连接状态，以及打开其每服务器设置的控制。

<details class="mcp-en"><summary>英文对照</summary><p>The Servers screen is the entry point. A server row carries its transport, its connection state, and a control that opens its per-server settings.</p></details>

列表的来源，以及是否可编辑，取决于您是如何启动的：

<details class="mcp-en"><summary>英文对照</summary><p>Where that list comes from, and whether it's editable, depends on how you launched:</p></details>

| 发射<br><small>Launch</small> | 服务器列表<br><small>Server list</small> | 可编辑吗?<br><small>Editable?</small> |
| --- | --- | --- |
| `mcp-inspector --web` | 默认目录 `~/.mcp-inspector/mcp.json` ，种子于第一次发射<br><small>The default catalog ~/.mcp-inspector/mcp.json, seeded on first launch</small> | 是<br><small>Yes</small> |
| `--catalog <path>` | 该文件，如果缺少样本服务器，种子为。<br><small>That file, seeded with the sample servers if missing</small> | 是<br><small>Yes</small> |
| `--config <path>` | 该文件，只读( 从未写过 )<br><small>That file, read-only (never written or seeded)</small> | 否<br><small>No</small> |
| `--server-url <url>` 或位置命令<br><small>--server-url &lt;url&gt; or a positional command</small> | 一个临时服务器，保存在记忆中<br><small>One ad-hoc server, held in memory</small> | 否<br><small>No</small> |

在第一次推出时，网络客户端种子了有3个样本服务器的目录：一个范围为 `/tmp` 的文件系统服务器，一个cononical的"每件事"参考服务器，以及 MCP org的主机实例服务器( Streamable HTTP ，通过动态客户端注册 OAuth ). 参见完整规则的配置和参数，包括为什么CLI和TUI会种子一个空目录。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>On a first launch the web client seeds the catalog with three sample servers: a filesystem server scoped to &#96;/tmp&#96;, the canonical "everything" reference server, and the MCP org's hosted example server (Streamable HTTP, with OAuth via dynamic client registration). See Configuration and flags for the full rules, including why the CLI and TUI seed an empty catalog instead.</p></details>

### 服务器设置

- 协议时代： `legacy` / `auto` / `modern` . 见《议定书》时代。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>- Protocol Era: &#96;legacy&#96; / &#96;auto&#96; / &#96;modern&#96;. See Protocol eras.</p></details>

- 日志级别 – 请求：默认情况下每个发出请求时的现代连接邮票级别，或者 `off` 选择退出(参见日志)。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>- Log Level per Request: the level a modern-era connection stamps on each outgoing request by default, or &#96;off&#96; to opt out (see Logging).</p></details>

- 广告扩展：即 Inspector 在 `capabilities.extensions` 中声明的扩展。 调试的旋钮：服务器可以合法地根据您所广告的更改其注册内容。 取消任务扩展并重联与 `test-servers/configs/advertised-extensions-http.json` 固定(在本地复制每个时代设置) 以观看一个工具消失。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>- Advertised Extensions: which extensions the Inspector declares in &#96;capabilities.extensions&#96;. A debugging knob: a server may legitimately change what it registers based on what you advertise. Uncheck the Tasks extension and reconnect against the &#96;test-servers/configs/advertised-extensions-http.json&#96; fixture (setup in Reproducing each era locally) to watch a tool disappear.</p></details>

- 根：通过 `roots` 客户端能力所广告的根。 `@modelcontextprotocol/server-filesystem` ，例如，调用 `roots/list` 来学习其允许的目录。

<details class="mcp-en"><summary>英文对照</summary><p>- Roots: the roots advertised via the &#96;roots&#96; client capability. &#96;@modelcontextprotocol/server-filesystem&#96;, for instance, calls &#96;roots/list&#96; to learn its allowed directories.</p></details>

- 标题，超时，和 OAuth 字段。 标题保存在目录中如所写; OAuth 客户端机密和 stdio `env:` 值会转到秘密商店。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>- Headers, timeouts, and OAuth fields. Headers are saved in the catalog as written; OAuth client secrets and stdio &#96;env:&#96; values go to the secret store.</p></details>

- OAuth 设置：客户端ID和秘密，一个只读的Rediction URI复制到预先注册的客户端(它遵循您打开 Inspector 的源头和回调路径)，范围(空格分隔)，请求刷新符，发送符刷新符， 跳过发行者元数据验证(仅针对已知发布非匹配发行者的信任授权服务器，如Microsoft Entra ID的多租端点)，使用DPop(受约束的代号)，在清晰，附加授权参数，授权和代号URL覆盖上重置代号， 和镜面不足的反应，它决定一个 `403 insufficient_scope` 是触发了升级还是表面的误差。 企业管理授权通过客户端设置中设置的企业IDP来引导连接，而不是交互登录，并增加了一个资源AS客户端私人密钥和一个资源AS预期发行者来标注。 清除存储 OAuth 状态删除服务器的令牌和客户端注册。

[callback path](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/web#client-settings) · [Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization) · [Client Settings](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/web#client-settings)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth Settings: client ID and secret, a read-only Redirect URI to copy into a pre-registered client (it follows the origin you opened the Inspector at and the callback path), Scopes (space-separated), Request refresh token, Send scope on token refresh, Skip issuer metadata validation (only for a trusted authorization server known to publish a non-matching issuer, such as Microsoft Entra ID's multi-tenant endpoints), Use DPoP (sender-constrained tokens), Revoke tokens on clear, additional authorization parameters, authorization and token URL overrides, and Insufficient-scope response, which decides whether a &#96;403 insufficient_scope&#96; triggers step-up or surfaces the error. Enterprise-managed authorization routes the connection through the enterprise IdP set up in Client Settings instead of an interactive login, and adds a Resource AS Client Private Key and a Resource AS Expected Issuer to pin. Clear stored OAuth state removes the server's tokens and client registration.</p></details>

- 一次获取列表一页：关闭时，列表结果会在连接时自动汇总到各页;在连接时，每个列表加载第1页，只加载下一页控件和加载的\_N页状态。 重写与 `test-servers/configs/pagination-http.json` ，它将12个工具，资源，并提示为每页3页。

<details class="mcp-en"><summary>英文对照</summary><p>- Fetch Lists One Page at a Time: when off, list results are auto-aggregated across pages on connect; when on, each list loads page 1 only with a Load next page control and an _N pages loaded_ status. Reproduce with &#96;test-servers/configs/pagination-http.json&#96;, which paginates 12 tools, resources, and prompts into three pages each.</p></details>

服务器设置、客户端设置和添加/编辑/克隆服务器对话框底部的页脚为正在使用的秘密商店命名，所以您可以在输入一个秘密的地方看到它。 当秘密是只存储(重新启动时丢失)，在未加密文件中，在权限松散的文件，或者在无法读取的文件中，它变成了警告。

<details class="mcp-en"><summary>英文对照</summary><p>A footer at the bottom of Server Settings, Client Settings and the Add / Edit / Clone server dialogs names the secret store in use, so you see it where you type a secret. It turns into a warning when secrets are memory-only (lost on restart), in an unencrypted file, in a file with loose permissions, or in a file that can't be read.</p></details>

![示意图](/mcp-images/inspector/web-server-settings.png)

### 清除 OAuth 状态

拥有存储 OAuth 的服务器在两个单击位置提供Clear OAuth :一个在头部的图标，到断开按钮的右侧，以及其卡片在服务器列表中的按钮，无论是否连接。 两者都要求确认，因为清除会删除存储的符和客户端注册，除非清除的退约符关闭，否则取消授权，结束一个直播会话。 下一个连接运行一个新的授权流。

<details class="mcp-en"><summary>英文对照</summary><p>A server with stored OAuth credentials offers Clear OAuth in two one-click places: an icon in the header, to the right of the disconnect button, and a button on its card in the server list, whether it is connected or not. Both ask for confirmation, because clearing deletes the stored tokens and client registration, revokes the grant unless Revoke tokens on clear is off, and ends a live session. The next connect runs a fresh authorization flow.</p></details>

### 客户端设置

头部中的客户端设置持有安装级别配置，保存到 `client.json` (IDP客户端秘密到密店)，并由每个服务器共享：

<details class="mcp-en"><summary>英文对照</summary><p>Client settings in the header holds install-level configuration, saved to &#96;client.json&#96; (the IdP client secret goes to the secret store) and shared by every server:</p></details>

- 企业-管理授权：企业IDP的发行商，IDP客户端ID，以及IDP客户端秘密。 服务器选择从自己的 OAuth 设置中选择进入。 见授权。

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>- Enterprise-Managed Authorization: the enterprise IdP's Issuer, IdP Client ID, and IdP Client Secret. Servers opt in from their own OAuth Settings. See Authorization.</p></details>

- OAuth 客户端ID元数据文档： Inspector 用作客户端ID的URL，其授权服务器支持CIMD.

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth Client ID Metadata Document: a URL the Inspector uses as its client ID with authorization servers that support CIMD.</p></details>

- OAuth 重定向：授权服务器重定向回的Callback路径，用于列出默认路径以外的客户端注册 `/oauth/callback` . 由此产生的重定向URI在它下面显示。

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth Redirect: the Callback path the authorization server redirects back to, for a client registration that lists a path other than the default &#96;/oauth/callback&#96;. The resulting redirect URI is shown beneath it.</p></details>

- Webhook接收器(Events): Inspector 的webhook接收器的公开地址。 这个没有保存：它持续到过程的一生。

[webhook receiver](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/web#events)

<details class="mcp-en"><summary>英文对照</summary><p>- Webhook receiver (Events): the public address of the Inspector's webhook receiver. This one is not saved: it lasts for the life of the process.</p></details>

## 工具

选择一个工具来查看其描述、其输入图解作为形式和说明。 填表并调用;结果在下面以结构化的内容，嵌入式资源，以及原地处理的图像来制作。

<details class="mcp-en"><summary>英文对照</summary><p>Select a tool to see its description, its input schema rendered as a form, and its annotations. Fill the form and call it; the result renders below with structured content, embedded resources, and images handled natively.</p></details>

在现代服务器上，这个屏幕还显示有镜像 `Mcp-Param-*` 头，被排除在外的工具，以及不同的 `-32602` 错误面板，都覆盖在协议时代。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>On modern-era servers this screen also shows mirrored &#96;Mcp-Param-*&#96; headers, excluded tools, and distinct &#96;-32602&#96; error panels, all covered in Protocol eras.</p></details>

![示意图](/mcp-images/inspector/web-tools.png)

### 运行历史

每一个调用都保存在表和结果以下的历史面板上，每个工具最多20次，并附有结果、时间和持续时间。 属于会话的历史：断开或切换服务器可以清除它。 扩展运行以查看发送的参数和全部结果封套。 重运行后，会将运行的参数重新装入表单，然后再次发送。 选中 2 个运行并选择比较以查看其参数和结果的 diff。

<details class="mcp-en"><summary>英文对照</summary><p>Each call you make is kept in a History panel below the form and result, up to 20 runs per tool, with its outcome, time, and duration. The history belongs to the session: disconnecting or switching servers clears it. Expand a run to see the arguments sent and the full result envelope. Re-run loads that run's arguments back into the form and sends them again. Tick two runs and choose Compare to see a diff of their arguments and results.</p></details>

当屏幕过于狭窄，无法同时显示形式和结果时，结果会在形式下移动。 事件屏幕以同样的方式叠叠其列。

<details class="mcp-en"><summary>英文对照</summary><p>When the screen is too narrow to show the form and the result side by side, the result moves under the form. The Events screen stacks its columns the same way.</p></details>

### 负载测试

工具的加载测试按钮，除了Execute Tool，打开一个调用工具的面板，或者一个贴上的情况，在此标签的连接上反复并同时显示一个延迟和误差率摘要。 查看负载测试。

[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing)

<details class="mcp-en"><summary>英文对照</summary><p>A tool's Load test button, beside Execute Tool, opens a panel that calls the tool, or a pasted scenario, repeatedly and concurrently over this tab's connection, then shows a latency and error-rate summary. See Load testing.</p></details>

## 资源

列出资源和资源模板及其MIME类型和描述，在选择时阅读内容，并在支持订阅的服务器上提供订阅。 订阅机理因时代而异;参见资源订阅。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>Lists resources and resource templates with their MIME types and descriptions, reads content on selection, and offers Subscribe on servers that support subscriptions. The subscription mechanics differ by era; see Resource subscriptions.</p></details>

![示意图](/mcp-images/inspector/web-resources.png)

## 提示模板

列出带有参数的快速模板，并让生成的用于您提供参数的信息，这是确认快速生成您想要的快捷方式。

<details class="mcp-en"><summary>英文对照</summary><p>Lists prompt templates with their arguments, and renders the generated messages for the arguments you supply, which is the fastest way to confirm a prompt produces what you intended.</p></details>

![示意图](/mcp-images/inspector/web-prompts.png)

## 活动

The Eventure tab 检查服务器的 Evention 扩展名 ( `io.modelcontextprotocol/events` ). 它只出现在现代连接上，与一个宣布扩展的服务器连接，因为客户端从未在遗留连接上发送 `events/*` .

[事件扩展](/mcp/zh/extensions/events/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The Events tab inspects a server's Events extension (&#96;io.modelcontextprotocol/events&#96;). It appears only on a modern-era connection to a server that declares the extension, because the client never sends &#96;events/*&#96; on a legacy connection.</p></details>

- 事件类型： `events/list` 结果，包含每个类型描述及其支持的交付模式。 排除无效类型 `x-mcp-header` 注释与理由一起列出。

<details class="mcp-en"><summary>英文对照</summary><p>- Event types: the &#96;events/list&#96; result, with each type's description and the delivery modes it supports. Types excluded for invalid &#96;x-mcp-header&#96; annotations are listed with the reason.</p></details>

- 订阅表：类型输入和载荷计划，其请求所携带的标头，论证表，限于类型模式的交付模式拾取器(poll, push，或webhook)，以及模式选项。 当窗体匹配运行中的订阅时，订阅者会变成Un订阅者。

<details class="mcp-en"><summary>英文对照</summary><p>- Subscribe form: the type's input and payload schemas, the headers its requests carry, an argument form, a delivery-mode picker (poll, push, or webhook) limited to the type's modes, and the mode's options. When the form matches a running subscription, Subscribe becomes Unsubscribe.</p></details>

- 订阅：每订阅一张卡，其模式和状态、当前的光标、事件、缺口、错误、重联、重复和无效载荷的清点。 停止，恢复，并移除控制，过滤日志缩小日志到它。

<details class="mcp-en"><summary>英文对照</summary><p>- Subscriptions: one card per subscription with its mode and state, the current cursor, and tallies of events, gaps, errors, reconnects, duplicates, and invalid payloads. Stop, Resume, and Remove control it, and Filter Log narrows the log to it.</p></details>

- 最新情况：第一，每个载荷显示为带有载荷-schema验证徽章的惰性JSON文本，与空隙、错误、重联和终止标记相互连接。

<details class="mcp-en"><summary>英文对照</summary><p>- Occurrences: newest first, each payload shown as inert JSON text with a payload-schema validation badge, interleaved with gap, error, reconnect, and termination markers.</p></details>

对于webhook送货 Inspector 生成签名密语(Copy and Regenerate;它被遮蔽在显示的任何地方，包括协议和网络标签)，并可在UI端口的 `POST /webhooks/events` 接收送货本身。 服务器只向公众发送 `https` 地址，所以运行一条隧道到UI端口( `ngrok http 127.0.0.1:6274` ，或 `cloudflared tunnel --url http://127.0.0.1:6274` )，并用 `--webhook-public-address` 或 `MCP_WEBHOOK_PUBLIC_ADDRESS` 给出其URL，或在客户端设置 \~ Webhook 接收器(Events)中。 订阅表单的用户使用 Inspector 接收器然后填写回调。 在公共地址设定之前，表格显示的是设置公共地址。.. 而不是设置。 更改地址不会移动已有的订阅; 重新订阅和订阅。

<details class="mcp-en"><summary>英文对照</summary><p>For webhook delivery the Inspector generates the signing secret (Copy and Regenerate; it is masked everywhere it is shown, including the Protocol and Network tabs) and can receive deliveries itself at &#96;POST /webhooks/events&#96; on the UI port. A server only delivers to a public &#96;https&#96; address, so run a tunnel to the UI port (&#96;ngrok http 127.0.0.1:6274&#96;, or &#96;cloudflared tunnel --url http://127.0.0.1:6274&#96;) and give its URL with &#96;--webhook-public-address&#96; or &#96;MCP_WEBHOOK_PUBLIC_ADDRESS&#96;, or in Client Settings → Webhook receiver (Events). The subscribe form's Use the Inspector's receiver then fills in the callback. Until a public address is set, the form shows Set a public address… instead. Changing the address does not move existing subscriptions; unsubscribe and subscribe again.</p></details>

**警告**

整个港口都有一个隧道 以默认设置和 `--web` ，在隧道主机名下到达的请求只到达了webhook接收器和 `/healthz` . 不要在 `MCP_INSPECTOR_ALLOWED_HOSTS` 或 `ALLOWED_ORIGINS` 中添加隧道的主机名，这些主机名可以服务页面及其API的代号给任何拥有URL的人，不要在隧道后面使用 `--dev` .

<details class="mcp-en"><summary>英文对照</summary><p>A tunnel forwards the whole port. With the default settings and &#96;--web&#96;, a request arriving under the tunnel's hostname reaches only the webhook receiver and &#96;/healthz&#96;. Don't add the tunnel's hostname to &#96;MCP_INSPECTOR_ALLOWED_HOSTS&#96; or &#96;ALLOWED_ORIGINS&#96;, which would serve the page and its API token to anyone with the URL, and don't use &#96;--dev&#96; behind a tunnel.</p></details>

## 应用程序

MCP Apps 是携带UI的工具。 Apps标签将一个装在沙盒的iframe从一个单独的端口中完成，练习 `ui/*` 桥，并在框架下方的面板中显示视图的 `ui/message` 提交件及其 `notifications/message` 日志。

[MCP Apps 概览](/mcp/zh/extensions/apps/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps are tools that carry UI. The Apps tab renders one in a sandboxed iframe served from a separate port, exercises the &#96;ui/*&#96; bridge, and shows the view's &#96;ui/message&#96; submissions and its &#96;notifications/message&#96; logs in panels below the frame.</p></details>

- 沙盒在自己的港口听 `6275` 默认情况下(用 `MCP_SANDBOX_PORT` 设置). 默认情况下，一个用户界面资源声明 `_meta.ui.domain` 的应用程序的文档从第三位听者即应用程序源头 `6278` 发送到 `MCP_APP_ORIGIN_PORT` 。 与网络端口一起曝光或转发。

<details class="mcp-en"><summary>英文对照</summary><p>- The sandbox listens on its own port, &#96;6275&#96; by default (set it with &#96;MCP_SANDBOX_PORT&#96;). An app whose UI resource declares &#96;_meta.ui.domain&#96; has its document served from a third listener, the app origin, on &#96;6278&#96; by default (&#96;MCP_APP_ORIGIN_PORT&#96;). Expose or forward both along with the web port.</p></details>

- 沙盒由 `frame-ancestors` CSP 门，括号内的IPv6升不是有效的CSP主机源，所以浏览 Inspector at `localhost` , `127.0.0.1` ，主机名，或LAN IPv4，不光 `http://[::1]:...` .

<details class="mcp-en"><summary>英文对照</summary><p>- The sandbox is gated by a &#96;frame-ancestors&#96; CSP, and a bracketed IPv6 literal is not a valid CSP host-source, so browse the Inspector at &#96;localhost&#96;, &#96;127.0.0.1&#96;, a hostname, or a LAN IPv4, not at a bare &#96;http://[::1]:...&#96;.</p></details>

- 默认沙盒URL在绑定地址上是平面的 `http` ，因此一个 `https://` Inspector 页将框架作为混合内容块。 这适用于页面是 `https` 通过代理还是 `INSPECTOR_TLS_KEY_PATH` 和 `INSPECTOR_TLS_CERT_PATH` ，它们只覆盖UI的听者。 在TLS反向代理后，设定 `MCP_SANDBOX_FULL_ADDRESS` (和 `MCP_APP_ORIGIN_FULL_ADDRESS` )给公众 `https://` 地址浏览器到达每个听者所在。 也不能与 Inspector 用户界面共享一个源; 以警告忽略了这个值。

<details class="mcp-en"><summary>英文对照</summary><p>- By default the sandbox URL is plain &#96;http&#96; on the bind address, so an &#96;https://&#96; Inspector page blocks the frame as mixed content. That applies whether the page is &#96;https&#96; through a proxy or through &#96;INSPECTOR_TLS_KEY_PATH&#96; and &#96;INSPECTOR_TLS_CERT_PATH&#96;, which cover the UI listener only. Behind a TLS reverse proxy, set &#96;MCP_SANDBOX_FULL_ADDRESS&#96; (and &#96;MCP_APP_ORIGIN_FULL_ADDRESS&#96;) to the public &#96;https://&#96; address the browser reaches each listener at. Neither may share an origin with the Inspector UI; a value that does is ignored with a warning.</p></details>

主办方强制执行该应用的赠款。 一个视图的 `tools/call` ，对于一个工具，其 `_meta.ui.visibility` 排除 `"app"` ，或者服务器没有列出，在到达服务器之前，用 `-32602` 被拒绝。 试图从文件上导航到主机已加载的帧被删除，主机显示原因。

<details class="mcp-en"><summary>英文对照</summary><p>The host enforces the app's grants. A view's &#96;tools/call&#96; for a tool whose &#96;_meta.ui.visibility&#96; excludes &#96;"app"&#96;, or that the server does not list, is refused with &#96;-32602&#96; before it reaches the server. A frame that tries to navigate away from the document the host loaded is removed, and the host shows why.</p></details>

见CLI-首个自动审查流程的食谱。

[Inspector 操作示例](/mcp/zh/docs/2026-07-28/tools/inspector/recipes)

<details class="mcp-en"><summary>英文对照</summary><p>See Recipes for the CLI-first automated review flow.</p></details>

![示意图](/mcp-images/inspector/web-apps.png)

## 协议、网络和主控台

三个标签显示的流量不同的详细程度相同：

<details class="mcp-en"><summary>英文对照</summary><p>The three tabs show the same traffic at different levels of detail:</p></details>

- 协议： JSON-RPC 记录本。 请求与回复、通知内含、MRTR回合分组为一次谈话以及按类别分列的谱差错进行配对。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>- Protocol: the JSON-RPC transcript. Requests paired with responses, notifications inline, MRTR rounds grouped as one conversation, and spec errors rendered by class.</p></details>

- 网络：HTTP层，用于SSE和 Streamable HTTP 服务器。 状态代码、请求和答复请求头以及机构。 在现代连接上，标准化的 `Mcp-*` 头被突出显示并解码了哨点值。

<details class="mcp-en"><summary>英文对照</summary><p>- Network: the HTTP layer, for SSE and Streamable HTTP servers. Status codes, request and response headers, and bodies. On modern connections the standardized &#96;Mcp-*&#96; headers are highlighted and sentinel values decoded.</p></details>

- 控制台：连接的 stdio 服务器进程是 `stderr` ，这是大多数 stdio 服务器将自己的诊断放入的地方。

<details class="mcp-en"><summary>英文对照</summary><p>- Console: the connected stdio server process's &#96;stderr&#96;, which is where most stdio servers put their own diagnostics.</p></details>

网络头和正文中的信用值显示为 `••••••••` 背面的启示切换，每个正文和每个头文表;日志本身保持发送状态。 导出已编辑的副本。 URL的认证查询参数，webhook签名秘密，以及截断的JSON消息体在被捕获时被删除，因此无法被披露。 协议和控制台显示交通情况 条目可以清除或出口。

<details class="mcp-en"><summary>英文对照</summary><p>Credential values in Network headers and bodies are shown as &#96;••••••••&#96; behind a Reveal toggle, per body and per headers table; the log itself keeps them as sent. Export writes redacted copies. A URL's credential query parameters, webhook signing secrets, and truncated JSON bodies are removed when the entry is captured, so they cannot be revealed. Protocol and Console otherwise show traffic as sent. Entries can be cleared or exported.</p></details>

![示意图](/mcp-images/inspector/web-protocol.png)

## 深链接

驱动程序(脚本，CI的吊带，或CLI的 `--print-handoff` )可以单向导航达到\_连线\_ Inspector :

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>A driver (a script, a CI harness, or the CLI's &#96;--print-handoff&#96;) can reach a _connected_ Inspector with a single navigation:</p></details>

<pre v-pre><code>http://127.0.0.1:6274/?serverUrl=&lt;url&gt;&amp;transport=http|sse&amp;autoConnect=&lt;token&gt;</code></pre>

| 参数<br><small>Parameter</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `serverUrl` | MCP 服务器URL. 限制在 `http:` / `https:` ;一个精心设计的 `javascript:` 或 `file:` 值被拒绝。<br><small>The MCP server URL. Restricted to http: / https:; a crafted javascript: or file: value is rejected.</small> |
| `transport` | `http` (默认)或 `sse` .<br><small>http (default) or sse.</small> |
| `autoConnect` | 要求的CSRF门。 必须是每一次发射的会话符，仅由启动服务器所知道。<br><small>Required CSRF gate. Must equal the per-launch session token, which only whatever started the server knows.</small> |

另有3个参数在\_resourd app\_上登陆： `openApp=<toolName>` 命名工具， `appArgs=<base64url(JSON)>` 提供了其论据(被工具的计数默认合并), `autoOpen=<token>` 自动点火工具调用。 因为 `autoOpen` 发出一个调用，它携带着与 `autoConnect` 相同的强制指示门。

<details class="mcp-en"><summary>英文对照</summary><p>Three further parameters land you on a _rendered app_: &#96;openApp=&lt;toolName&gt;&#96; names the tool, &#96;appArgs=&lt;base64url(JSON)&gt;&#96; supplies its arguments (merged over the tool's schema defaults), and &#96;autoOpen=&lt;token&gt;&#96; fires the tool call automatically. Because &#96;autoOpen&#96; fires a call, it carries the same mandatory token gate as &#96;autoConnect&#96;.</p></details>

## 主机绑定和来源

默认情况下， Inspector 绑定 `127.0.0.1` ，只接受其端口的回转源请求。 将两种默认都视为安全边界，因为后端会使您的机器产生过程。

<details class="mcp-en"><summary>英文对照</summary><p>By default the Inspector binds &#96;127.0.0.1&#96; and accepts requests only from the loopback origins for its port. Treat both defaults as security boundaries, since the backend spawns processes on your machine.</p></details>

A `Host` 头允许列表在每条路线前行，包括 `GET /` . 请求被回答 `403` 除非其 `Host` 是 `localhost` 或 `*.localhost` 名称，IPv4或括号内的IPv6升，绑定主机， `ALLOWED_ORIGINS` 条目的主机名，或 `MCP_INSPECTOR_ALLOWED_HOSTS` 条目。 港口没有比较。 同源 `GET /` 载着 `Origin` 头，所以源头允许列表从未看到过， `Host` 检查就是阻止一个DNS 绑定的页面加载页面并读出其符号的原因。

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;Host&#96; header allow-list runs ahead of every route, including &#96;GET /&#96;. A request is answered &#96;403&#96; unless its &#96;Host&#96; is &#96;localhost&#96; or a &#96;*.localhost&#96; name, an IPv4 or bracketed IPv6 literal, the bind host, the hostname of an &#96;ALLOWED_ORIGINS&#96; entry, or an entry of &#96;MCP_INSPECTOR_ALLOWED_HOSTS&#96;. The port is not compared. A same-origin &#96;GET /&#96; carries no &#96;Origin&#96; header, so the origin allow-list never sees it, and the &#96;Host&#96; check is what stops a DNS-rebinding page from loading the page and reading the token out of it.</p></details>

绑定所有接口 ( `HOST=0.0.0.0` ) 被拒绝，除非您设置 `DANGEROUSLY_BIND_ALL_INTERFACES=true` 。 绑定一个。.. 特定的。..非移动地址是不允许的不允许选择进入的，因为那是一次一次故意的曝光，而不是一次的每次接口。

<details class="mcp-en"><summary>英文对照</summary><p>Binding all interfaces (&#96;HOST=0.0.0.0&#96;) is refused unless you set &#96;DANGEROUSLY_BIND_ALL_INTERFACES=true&#96;. Binding a _specific_ non-loopback address is allowed with no opt-in, since that's a single deliberate exposure rather than every interface at once.</p></details>

参见完整矩阵的网络配方上的“主机”，以及变量的配置。

[Inspector 操作示例](/mcp/zh/docs/2026-07-28/tools/inspector/recipes) · [Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>See the Hosting on a network recipe for the full matrix, and Configuration for the variables.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
