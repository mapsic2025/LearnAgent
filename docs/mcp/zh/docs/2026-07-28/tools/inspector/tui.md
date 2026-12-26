---
title: "Inspector 终端界面"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 终端界面

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/tui.mdx)

> TUI client
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

终端 MCP Inspector :导航，标签，和键盘参考

<details class="mcp-en"><summary>英文对照</summary><p>The terminal MCP Inspector: navigation, tabs, and keyboard reference</p></details>

TUI是 Inspector 的终端界面，与网络客户端一样，对工具，资源进行互动探索，并提示。 使用在超SSH的远程主机上，在锁定的环境中，或者当你更愿意留在终端时。

<details class="mcp-en"><summary>英文对照</summary><p>The TUI is the Inspector's terminal interface, with the same interactive exploration of tools, resources, and prompts as the web client. Use it on a remote host over SSH, in a locked-down environment, or when you prefer to stay in the terminal.</p></details>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector --tui node build/index.js   # with an ad-hoc stdio server</code></pre>

![示意图](/mcp-images/inspector/tui-tools.png)

## 选择服务器

与CLI不同，TUI没有 `--server <name>` 旗选择一个条目：它从目录或配置文件中读取它的服务器，加载其中的每个服务器，让你从屏幕列表中选择：

<details class="mcp-en"><summary>英文对照</summary><p>Unlike the CLI, the TUI has no &#96;--server &lt;name&gt;&#96; flag for picking one entry: it reads its servers from a catalog or config file, loads every server in it, and lets you pick from an on-screen list:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --tui --catalog mcp.json   # writable catalog, seeded empty if missing&#10;mcp-inspector --tui --config mcp.json    # read-only session, errors if absent</code></pre>

既无 `--catalog` ，也无 `--config` ，且无专注目标，它使用默认可写目录 `~/.mcp-inspector/mcp.json` . 参见配置和参数。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>With neither &#96;--catalog&#96; nor &#96;--config&#96;, and no ad-hoc target, it uses the default writable catalog &#96;~/.mcp-inspector/mcp.json&#96;. See Configuration and flags.</p></details>

TUI还取了共享服务器选用旗( `--server-url` , `--transport` , `--header` , `-e` , `--cwd` )+ `--protocol-era` 作为临时服务器，并取了 OAuth 客户端旗( `--client-id` , `--client-secret` , `--client-metadata-url` , `--client-config` , `--callback-url` .

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>The TUI also takes the shared server-selection flags (&#96;--server-url&#96;, &#96;--transport&#96;, &#96;--header&#96;, &#96;-e&#96;, &#96;--cwd&#96;) plus &#96;--protocol-era&#96; for an ad-hoc server, and the OAuth client flags (&#96;--client-id&#96;, &#96;--client-secret&#96;, &#96;--client-metadata-url&#96;, &#96;--client-config&#96;, &#96;--callback-url&#96;).</p></details>

## 标签

| 标签<br><small>Tab</small> | 密钥<br><small>Key</small> | 所显示的<br><small>What it shows</small> |
| --- | --- | --- |
| 提示<br><small>Info</small> | `i` | 服务器配置(隐蔽的信用请求头和URL查询符)，名称，版本和指令，加上客户端广告的根(press `e` 来编辑它们).<br><small>Server configuration (credential headers and URL query tokens masked), name, version and instructions, plus the roots the client advertises (press e to edit them).</small> |
| 身份认证与授权<br><small>Auth</small> | `a` | OAuth 用于选定HTTP或SSE服务器的状态，包括访问符的解码请求，一个Clear OAuth 状态动作( `s` )，它也断开一个活的连接，以及一个使用 DPoP toggle ( `x` ).<br><small>OAuth state for the selected HTTP or SSE server, including the access token&#x27;s decoded claims, a Clear OAuth State action (s), which also disconnects a live connection, and a Use DPoP toggle (x).</small> |
| 资源<br><small>Resources</small> | `r` | 浏览和阅读资源。<br><small>Browse and read resources.</small> |
| 订阅<br><small>Subscriptions</small> | `u` | 订阅和不订阅资源(支持订阅资源的服务器).<br><small>Subscribe to and unsubscribe from resources (servers that support resource subscriptions).</small> |
| 提示模板<br><small>Prompts</small> | `m` | 列表提示并给出参数。<br><small>List prompts and render them with arguments.</small> |
| 技能<br><small>Skills</small> | `k` | 列出服务器的技能，并验证其摘要和前题(声明技能扩展的服务器).<br><small>List a server&#x27;s skills and verify their digests and frontmatter (servers that declare the skills extension).</small> |
| 工具<br><small>Tools</small> | `t` | 查看工具，并以类似窗体的输入执行它们。<br><small>View tools and execute them with form-like inputs.</small> |
| 任务<br><small>Tasks</small> | `s` | 列出任务，获取结果，取消，并清除完成的任务(支持任务服务器).<br><small>List tasks, fetch their results, cancel them, and clear finished ones (servers that support Tasks).</small> |
| 活动<br><small>Events</small> | `e` | 列出服务器的事件类型，通过民意调查或推推订阅，并读取每个订阅的状态和发生日志(提供事件扩展的服务器).<br><small>List a server&#x27;s event types, subscribe by poll or push, and read each subscription&#x27;s status and occurrence log (servers that offer the Events extension).</small> |
| 议定书<br><small>Protocol</small> | `p` | JSON-RPC 请求/答复/通知历史。<br><small>JSON-RPC request/response/notification history.</small> |
| 网络<br><small>Network</small> | `n` | HTTP流量用于SSE和 Streamable HTTP 服务器。<br><small>HTTP traffic for SSE and Streamable HTTP servers.</small><br>[传输层概览](/mcp/zh/specification/2026-07-28/basic/transports/overview) |
| 控制台<br><small>Console</small> | `o` | `stderr` 从一个连接的 stdio 服务器进程。<br><small>stderr from a connected stdio server process.</small> |

加速器避免碰撞而不是总是取第一个字母：协议取 `p` 所以 Points取 `m` ，而Console取 `o` ，因为 `c` 是全球连接动作。 任务需要 `s` ，它唯一的自由字母，所以订阅需要 `u` ，技能需要 `k` . 两个字母也是本地动作： `s` 清除 OAuth 状态，而Auth 面板是焦点， `e` 编辑根，而Info 面板是焦点，所以那里两个交换标签都没有。

<details class="mcp-en"><summary>英文对照</summary><p>The accelerators avoid collisions rather than always taking the first letter: Protocol takes &#96;p&#96; so Prompts takes &#96;m&#96;, and Console takes &#96;o&#96; because &#96;c&#96; is the global Connect action. Tasks takes &#96;s&#96;, its only free letter, so Subscriptions takes &#96;u&#96; and Skills takes &#96;k&#96;. Two letters are also local actions: &#96;s&#96; clears OAuth state while the Auth pane is focused, and &#96;e&#96; edits roots while the Info pane is focused, so neither switches tabs there.</p></details>

Auth, Network，和 Console 仅针对它们所应用的传输器出现; 订阅，技能，任务，和事件仅在连接的服务器支持它们时才会出现。 事件还需要在服务器条目上建立现代连接(set `protocolEra: "modern"` )，因为扩展只存在于 2026-07-28 协议上，以及后来。

<details class="mcp-en"><summary>英文对照</summary><p>Auth, Network, and Console appear only for the transports they apply to; Subscriptions, Skills, Tasks, and Events appear only once a connected server supports them. Events also needs a modern-era connection (set &#96;protocolEra: "modern"&#96; on the server's entry), since the extension exists only on the 2026-07-28 protocol and later.</p></details>

TUI从服务器显示的每样东西(名称，描述，结果，资源，错误消息)都有它的终端控制字符作为可见文本逃出，因此服务器无法重写您的终端。

<details class="mcp-en"><summary>英文对照</summary><p>Everything the TUI shows from a server (names, descriptions, results, resources, error messages) has its terminal control characters escaped as visible text, so a server can't rewrite your terminal.</p></details>

## 工具和表格

在工具上输入打开一个从输入方案构建的窗体。 选择数组参数 ( `type: "array"` with `items.enum` ) 是一个多选择的参数：按 Enter 打开它，按 Up/ Down 移动，按 Space 切换每个值，按 Enter 保存。 它 `minItems` 和 `maxItems` 在您编辑和检查之前显示，然后发出调用。

<details class="mcp-en"><summary>英文对照</summary><p>Enter on a tool opens a form built from its input schema. An array-of-choices argument (&#96;type: "array"&#96; with &#96;items.enum&#96;) is a multi-select: press Enter to open it, Up/Down to move, Space to toggle each value, and Enter to save. Its &#96;minItems&#96; and &#96;maxItems&#96; are shown while you edit and checked before the call is sent.</p></details>

清单中标注了其计划存在可移植性问题的工具(红色 `!` ，用于一个传输客户拒绝的构造，黄色 `?` ，用于一个处理不均匀的构造)，详细情况列出了每个发现，并附有一个建议固定的。

<details class="mcp-en"><summary>英文对照</summary><p>A tool whose schema has a portability problem is flagged in the list (red &#96;!&#96; for a construct a shipping client refuses, yellow &#96;?&#96; for one handled unevenly), and the details pane lists each finding with a suggested fix.</p></details>

## 采样和征求请求

TUI广告 `sampling` 和两种引申模式( `form` 和 `url` ). 服务器请求在航班中调用时到达，打开全屏对话框，一次一个请求：

<details class="mcp-en"><summary>英文对照</summary><p>The TUI advertises &#96;sampling&#96; and both elicitation modes (&#96;form&#96; and &#96;url&#96;). A server request that arrives while a call is in flight opens a full-screen dialog, one request at a time:</p></details>

- 抽样( `sampling/createMessage` )显示在答复表(文本、模型、停止理由)之上的信息、系统即时和象征性预算。 提交表格批准。

<details class="mcp-en"><summary>英文对照</summary><p>- Sampling (&#96;sampling/createMessage&#96;) shows the messages, system prompt and token budget above a response form (text, model, stop reason). Submitting the form approves it.</p></details>

- 表格引出使所要求的计划与包含的多选择字段的工具形式相同。 呈递它接受。

<details class="mcp-en"><summary>英文对照</summary><p>- Form elicitation renders the requested schema with the same form as a tool, multi-select fields included. Submitting it accepts.</p></details>

- URL引出显示消息和URL: `o` 在浏览器中打开它(只使用https和https), Enter 报告它完成， `d` 下降和 Esc 取消。

<details class="mcp-en"><summary>英文对照</summary><p>- URL elicitation shows the message and URL: &#96;o&#96; opens it in the browser (http and https only), Enter reports it done, &#96;d&#96; declines and Esc cancels.</p></details>

在采样或形式对话框中，ESC打开了单行提示( `r` 拒绝采样请求; `d` 衰减或 `c` 取消引出)，任何其他键返回到形式时不丢失您输入的东西。

<details class="mcp-en"><summary>英文对照</summary><p>In a sampling or form dialog, Esc opens a one-line prompt (&#96;r&#96; rejects a sampling request; &#96;d&#96; declines or &#96;c&#96; cancels an elicitation), and any other key returns to the form without losing what you typed.</p></details>

## 导航

| 密钥<br><small>Key</small> | 行动<br><small>Action</small> |
| --- | --- |
| `Tab` / `Shift+Tab` | 移动焦点：服务器列表 \~ 标签栏 \~ 列表 \~ 细节<br><small>Move focus: server list → tab bar → list → details</small> |
| `Left` / `Right` 箭头( tab bar 聚焦)，或标签字母<br><small>Left / Right arrows (tab bar focused), or a tab&#x27;s letter</small> | 切换标签<br><small>Switch tabs</small> |
| `Up` / `Down` 箭头<br><small>Up / Down arrows</small> | 选择服务器，移动到列表中，或滚动细节，取决于哪个窗格有焦点<br><small>Select a server, move through a list, or scroll details, depending on which pane has focus</small> |
| `Enter` | 选择项目、执行工具或获取资源<br><small>Select an item, execute a tool, or fetch a resource</small> |
| `c` | 连接到选中的服务器<br><small>Connect to the selected server</small> |
| `d` | 断开连接<br><small>Disconnect</small> |
| `/` | 过滤当前列表 ( `Enter` 保留过滤器， `Esc` 清除它)<br><small>Filter the current list (Enter keeps the filter, Esc clears it)</small> |
| `+` | 打开全屏的细窗格<br><small>Open the details pane full screen</small> |
| `y` / `w` | 在细节对话框中：复制值，或保存到文件 ( `w` 也保存工具的结果)<br><small>In a details dialog: copy the value, or save it to a file (w also saves a tool&#x27;s result)</small> |
| `?` | 显示或隐藏键绑定帮助<br><small>Show or hide the keybinding help</small> |
| `Esc` 或 `Ctrl+C`<br><small>Esc or Ctrl+C</small> | 退出 ( `Esc` 关闭打开对话框先)<br><small>Exit (Esc closes an open dialog first)</small> |

按 `?` 当没有打开全部密钥绑定引用的对话框时，包括活动标签的特有密钥。

<details class="mcp-en"><summary>英文对照</summary><p>Press &#96;?&#96; whenever no dialog is open for the full keybinding reference, including the keys specific to the active tab.</p></details>

## 授权 HTTP 服务器

1. 选择一个 HTTP 或 SSE 服务器并按 `c` 连接。

<details class="mcp-en"><summary>英文对照</summary><p>1. Select an HTTP or SSE server and press &#96;c&#96; to connect.</p></details>

2. 如果服务器需要授权，TUI会自动启动 OAuth ，并在浏览器中打开授权URL.

<details class="mcp-en"><summary>英文对照</summary><p>2. If the server requires authorization, the TUI starts OAuth automatically and opens the authorization URL in a browser.</p></details>

3. 当浏览器重定向到TUI的回路听器上时，连接会自行完成，没有秒 `c` .

<details class="mcp-en"><summary>英文对照</summary><p>3. When the browser redirect lands on the TUI's loopback listener, the connection finishes on its own, with no second &#96;c&#96;.</p></details>

4. 使用 Auth 标签检查结果状态 OAuth ，或清除它。 它显示访问符的解码请求(签发者，受众，主题，范围，签发，以及相对于现在的过期;签名没有被验证)，或者从信使回复中获取不透明的符号 `scope` 和 `expires_in` . 清空在发布撤销端点广告时，也会撤销授权服务器的授權;设置在服务器条目上 `oauth.revokeOnClear: false` 以跳过此点。

<details class="mcp-en"><summary>英文对照</summary><p>4. Use the Auth tab to inspect the resulting OAuth state, or to clear it. It shows the access token's decoded claims (issuer, audience, subject, scopes, issued-at, and expiry relative to now; the signature isn't verified), or for an opaque token the &#96;scope&#96; and &#96;expires_in&#96; from the token response. Clearing also revokes the grant at the authorization server when it advertises a revocation endpoint; set &#96;oauth.revokeOnClear: false&#96; on the server entry to skip that.</p></details>

按 `x` 在 Auth 标签上切换为选中的服务器使用 DPoP，发送者- 约束其与 DPoP 的符号。 它从条目的 `oauth.dpop` 设置开始，在下一个连接上应用，并且只持续到此会话(目录没有写入).

[DPoP](https://datatracker.ietf.org/doc/html/rfc9449)

<details class="mcp-en"><summary>英文对照</summary><p>Press &#96;x&#96; on the Auth tab to toggle Use DPoP for the selected server, which sender-constrains its tokens with DPoP. It starts from the entry's &#96;oauth.dpop&#96; setting, applies on the next connect, and lasts for this session only (the catalog isn't written).</p></details>

TUI的回调听众默认为 `http://127.0.0.1:6276/oauth/callback` . 端口是目的固定的：预先注册的(静态) OAuth 客户端，客户端ID元数据文档(CIMD)，或企业管理的IDP都需提前知道方向的URI. 登记一次URI，它工作跨会。 在您浏览器位于另一台机器上的远程主机上，转发调用端口，使调用方向到达此收听器;请参见 Callback URL。

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) · [Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>The TUI's callback listener defaults to &#96;http://127.0.0.1:6276/oauth/callback&#96;. The port is fixed on purpose: a pre-registered (static) OAuth client, a Client ID Metadata Document (CIMD), or an enterprise-managed IdP all need a redirect URI known in advance. Register that URI once and it works across sessions. On a remote host where your browser is on another machine, forward the callback port so the redirect reaches this listener; see Callback URLs.</p></details>

权衡的条件是，每次只有一次TUI OAuth 流量可以牵制港口;第二次同时流与 `EADDRINUSE` 失败。 要覆盖它，传 `--callback-url` 或设置 `MCP_OAUTH_CALLBACK_URL` :当您的授权服务器动态重定向 URI时，使用不同的固定端口，或者 `http://127.0.0.1:0/oauth/callback` 用于OS 指定的电子端口。

<details class="mcp-en"><summary>英文对照</summary><p>The trade-off is that only one TUI OAuth flow can hold the port at a time; a second concurrent flow fails with &#96;EADDRINUSE&#96;. To override it, pass &#96;--callback-url&#96; or set &#96;MCP_OAUTH_CALLBACK_URL&#96;: use a different fixed port per instance, or &#96;http://127.0.0.1:0/oauth/callback&#96; for an OS-assigned ephemeral port when your authorization server registers redirect URIs dynamically.</p></details>

**警告**

重新定向的 URI必须完全匹配您注册的。 `localhost` 和 `127.0.0.1` 就授权服务器而言，是不同的URI.

<details class="mcp-en"><summary>英文对照</summary><p>Redirect URIs must match exactly what you registered. &#96;localhost&#96; and &#96;127.0.0.1&#96; are different URIs as far as an authorization server is concerned.</p></details>

目录中的per-server OAuth 字段(static client id/secret，范围，企业管理旗)自动应用。 安装全局设置(CIMD，企业IDP)来自 `~/.mcp-inspector/storage/client.json` ，即网络客户端客户端设置对话框所写的相同文件。 指向另一个 `--client-config` 或 `MCP_CLIENT_CONFIG_PATH` .

<details class="mcp-en"><summary>英文对照</summary><p>Per-server OAuth fields in the catalog (static client id/secret, scopes, the enterprise-managed flag) are applied automatically. Install-wide settings (CIMD, enterprise IdP) come from &#96;~/.mcp-inspector/storage/client.json&#96;, the same file the web client's Client Settings dialog writes. Point at a different one with &#96;--client-config&#96; or &#96;MCP_CLIENT_CONFIG_PATH&#96;.</p></details>

完整图片请参看授权。

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>See Authorization for the full picture.</p></details>

![示意图](/mcp-images/inspector/tui-auth.png)

## 所需经费

TUI需要一个真正的TTY 与原始模式支持。 在一个无头的CI工作里，它不会有用;在那里使用CLI.

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>The TUI needs a real TTY with raw-mode support. It will not run usefully in a headless CI job; use the CLI there.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
