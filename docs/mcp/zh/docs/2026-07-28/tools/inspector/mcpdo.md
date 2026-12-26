---
title: "mcpdo 连接客户端"
outline: 2
prev: false
next: false
editLink: false
---

# mcpdo 连接客户端

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/mcpdo.mdx)

> mcpdo connection client
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

连接到一个 MCP 服务器一次，然后运行许多命令，以对抗这个命名的连接

<details class="mcp-en"><summary>英文对照</summary><p>Connect to an MCP server once, then run many commands against that named connection</p></details>

`mcpdo` 是一个实验性的指令线客户端，在 `@modelcontextprotocol/inspector` 包件中与 `mcp-inspector` 并列的船舶。 在CLI客户端连接，运行一个 `--method` 和断开连接的地方， `mcpdo` 连接一次并保持连接打开，这样就可以从任何 shell 运行许多针对它的命令，即 `ssh-agent` 保持键加载的方式。

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo&#96; is an experimental command-line client that ships in the &#96;@modelcontextprotocol/inspector&#96; package alongside &#96;mcp-inspector&#96;. Where the CLI client connects, runs one &#96;--method&#96; and disconnects, &#96;mcpdo&#96; connects once and keeps the connection open, so you can run many commands against it from any shell, the way &#96;ssh-agent&#96; keeps keys loaded.</p></details>

|  | `mcp-inspector --cli` | `mcpdo` |
| --- | --- | --- |
| 生命周期<br><small>Lifecycle</small> | 连接，1 `--method` ，断开<br><small>Connect, one --method, disconnect</small> | 连接一次，许多命令<br><small>Connect once, many commands</small> |
| 状态<br><small>State</small> | 运行之间无<br><small>None between runs</small> | 由守护进程持有的命名连接<br><small>Named connections held by a daemon</small> |
| 最好还是<br><small>Best for</small> | 刑事调查员的断言，每跑一次1次JSON blob<br><small>CI assertions, one JSON blob per run</small> | 探索服务器、代理工具使用、多步流经一个会话(任务、订阅、引出)<br><small>Exploring a server, agent tool use, multi-step flows over one session (tasks, subscriptions, elicitation)</small> |

连接由本地背景守护进程持有， `mcpdod` ，其 `mcpdo` 在其最后连接关闭后按需开始并停止。 你从不靠手开始的 它暴露的，以及它是如何保护的，在Mcpdo连接守护进程下描述。

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>Connections are held by a local background daemon, &#96;mcpdod&#96;, which &#96;mcpdo&#96; starts on demand and stops after its last connection closes. You never start it by hand. What it exposes, and how it is protected, is described under The mcpdo connection daemon.</p></details>

观看Mcpdo教程视频。

[mcpdo tutorial video](https://www.youtube.com/watch?v=_a6eG0y156k)

<details class="mcp-en"><summary>英文对照</summary><p>Watch the mcpdo tutorial video.</p></details>

## 安装

`mcpdo` 是同一包中的第二个垃圾箱，因此在全球安装该包，或者运行通过 `npx -p` :

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo&#96; is a second bin in the same package, so install the package globally, or run it through &#96;npx -p&#96;:</p></details>

*bash*

<pre v-pre><code>npm install -g @modelcontextprotocol/inspector&#10;mcpdo --help&#10;&#10;# or without installing&#10;npx -p @modelcontextprotocol/inspector mcpdo --help</code></pre>

## 快速启动

*bash*

<pre v-pre><code>mcpdo servers/list                            # catalog entries you can connect&#10;mcpdo connect my-server                       # connect a catalog entry&#10;mcpdo @my-server tools/list&#10;mcpdo @my-server tools/call echo message:=hi&#10;mcpdo @my-server resources/read file:///tmp/notes.txt&#10;mcpdo connections/list                        # what's open&#10;mcpdo disconnect my-server</code></pre>

### 传递参数

`tools/call` 取 `key:=value` 位置， `--tool-arg key=value` 对，一个内置的JSON对象，或 `--tool-args-json` ，每个调用一个样式。 `key:=value` 和 `--tool-arg` 值由工具的输入计数键输入，如CLI中：声明的属性 `"type": "string"` 得到文本的键入( `zip:=10001` 发送 `"10001"` ), a `number` , `integer` , `boolean` , `object` 或 `array` 属性为 JSON-parsed, 而一个不描述该类型值的值是命名密钥的用法错误。 一个内置的JSON对象和 `--tool-args-json` 被逐字发送。

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;tools/call&#96; takes &#96;key:=value&#96; positionals, &#96;--tool-arg key=value&#96; pairs, one inline JSON object, or &#96;--tool-args-json&#96;, one style per call. &#96;key:=value&#96; and &#96;--tool-arg&#96; values are typed by the tool's input schema, as in the CLI: a property declared &#96;"type": "string"&#96; gets the text as typed (&#96;zip:=10001&#96; sends &#96;"10001"&#96;), a &#96;number&#96;, &#96;integer&#96;, &#96;boolean&#96;, &#96;object&#96; or &#96;array&#96; property is JSON-parsed, and a value that doesn't parse to that type is a usage error naming the key. An inline JSON object and &#96;--tool-args-json&#96; are sent verbatim.</p></details>

`mcpdo help` ，或 `mcpdo <command> --help` ，打印完整，权威的命令和参数清单。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo help&#96;, or &#96;mcpdo &lt;command&gt; --help&#96;, prints the full, authoritative list of commands and flags.</p></details>

## 选择要连接的

`connect` 取目录条目名称或临时目标：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;connect&#96; takes a catalog entry name or an ad-hoc target:</p></details>

*bash*

<pre v-pre><code>mcpdo connect my-server                        # from the default catalog&#10;mcpdo connect my-server --config ./mcp.json    # from a read-only config file&#10;mcpdo connect https://example.com/mcp          # ad-hoc HTTP/SSE server&#10;mcpdo connect node build/index.js              # ad-hoc stdio server</code></pre>

目录和 `--config` 行为与其他客户端完全相同(参见配置和参数):默认目录为 `~/.mcp-inspector/mcp.json` ，压倒性为 `--catalog` 或 `MCP_CATALOG_PATH` . `servers/list` 和 `servers/show <name>` 从磁盘读取条目。 `connections/*` 显示守护进程目前持有的是什么。 没有命令可以编辑目录;直接编辑文件。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>The catalog and &#96;--config&#96; behave exactly as for the other clients (see Configuration and flags): the default catalog is &#96;~/.mcp-inspector/mcp.json&#96;, overridable with &#96;--catalog&#96; or &#96;MCP_CATALOG_PATH&#96;. &#96;servers/list&#96; and &#96;servers/show &lt;name&gt;&#96; read entries from disk. &#96;connections/*&#96; shows what the daemon currently holds. There are no commands to edit the catalog; edit the file directly.</p></details>

A stdio 服务器运行时会使用运行的 shell 的工作目录和命令分辨率 `connect` ，而不是守护进程，因此相对路径和赤裸命令名称意味着你所期望的。

<details class="mcp-en"><summary>英文对照</summary><p>A stdio server runs with the working directory and command resolution of the shell that ran &#96;connect&#96;, not of the daemon, so relative paths and bare command names mean what you would expect.</p></details>

## 处理连接

目录连接以条目命名。 临时名称以第一个符号( `node` , `docker` ，或URL本身)命名，除非您在连接时间与 `@name` 时命名：

<details class="mcp-en"><summary>英文对照</summary><p>A catalog connection is named after its entry. An ad-hoc one is named after its first token (&#96;node&#96;, &#96;docker&#96;, or the URL itself) unless you name it at connect time with &#96;@name&#96;:</p></details>

*bash*

<pre v-pre><code>mcpdo connect @api https://example.com/mcp</code></pre>

在每个命令上与 `@name` 或 `--connection <name>` 的连接名称(短手 `--conn` )。 以 URL 命名的连接只能用 `--conn <url>` 处理，因为 `@name` 只使用字母，数字， `_` , `.` 和 `-` :

<details class="mcp-en"><summary>英文对照</summary><p>Name the connection on each command with &#96;@name&#96;, or with &#96;--connection &lt;name&gt;&#96; (shorthand &#96;--conn&#96;). A connection named after a URL can only be addressed with &#96;--conn &lt;url&gt;&#96;, since &#96;@name&#96; takes only letters, digits, &#96;_&#96;, &#96;.&#96; and &#96;-&#96;:</p></details>

*bash*

<pre v-pre><code>mcpdo @my-server tools/list&#10;mcpdo --conn my-server tools/list</code></pre>

缩写名称会回到最近使用的连接，但只出现在交互式的 TTY 上。 从脚本或代理中，Stdin 不是一个 TTY，不合格命令是一个错误，这样背景任务就不会在您上次使用的服务器上起作用。 设定 `MCP_ALLOW_DEFAULT_CONNECTION=1` 允许反弹反弹。

<details class="mcp-en"><summary>英文对照</summary><p>Omitting the name falls back to the most recently used connection, but only on an interactive TTY. From a script or an agent, where stdin is not a TTY, an unqualified command is an error, so that a background job never acts on whichever server you last used. Set &#96;MCP_ALLOW_DEFAULT_CONNECTION=1&#96; to allow the fallback anyway.</p></details>

`mcpdo connections/use <name>` 设置最近使用的连接，而不向服务器发送任何信息。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo connections/use &lt;name&gt;&#96; sets the most recently used connection without sending anything to the server.</p></details>

连接自愈：已丢弃的传输( 过期的 HTTP会话，退出 stdio child) 与存储的证书一起在下次使用上透明化重分解。 只有 `auth_required` 个错误需要您再次运行 `connect` .

<details class="mcp-en"><summary>英文对照</summary><p>Connections self-heal: a dropped transport (an expired HTTP session, an exited stdio child) is re-dialed transparently on next use with the stored credentials. Only an &#96;auth_required&#96; error needs you to run &#96;connect&#96; again.</p></details>

连接一次一个调用。 航班中调用后其他炮弹排队的指令与之相对应，当一个调用被停在诱导处时，关于该连接的新调用被拒绝，直到被接应。 长调不阻断其他连接。

[elicitation](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/mcpdo#elicitation)

<details class="mcp-en"><summary>英文对照</summary><p>A connection runs one call at a time. Commands against it from other shells queue behind the call in flight, and while a call is parked on an elicitation, new calls on that connection are refused until it is answered. A long call does not block other connections.</p></details>

`tools/call --load` 负载测试一个工具在连接上。 查看负载测试。

[Load testing](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/mcpdo#load-testing)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;tools/call --load&#96; load-tests a tool over the connection. See Load testing.</p></details>

## 任务

在遗留连接上，一个平原 `tools/call` 拒绝一个需要任务支持的工具。 添加 `--task` ，以发出任务强化的调用。 `--task` 仅适用于遗留服务器。 在现代连接上，服务器会决定每个请求是否返回任务，而参数不会改变线条上的任何内容。 调用仍然会阻断，直到任务完成，然后打印最终结果：

<details class="mcp-en"><summary>英文对照</summary><p>On a legacy connection, a plain &#96;tools/call&#96; refuses a tool that requires task support. Add &#96;--task&#96; to make a task-augmented call. &#96;--task&#96; applies to legacy servers only. On a modern connection the server decides per request whether to return a task, and the flag changes nothing on the wire. The call still blocks until the task finishes, then prints the final result:</p></details>

*bash*

<pre v-pre><code>mcpdo @my-server tools/call --task start_job size:=large   # task-augmented call on a legacy connection</code></pre>

如果任务达到 `input_required` ，它的问题就如同任何其他诱导一样处理。

[elicitation](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/mcpdo#elicitation)

<details class="mcp-en"><summary>英文对照</summary><p>If the task reaches &#96;input_required&#96;, its question is handled like any other elicitation.</p></details>

## 活动

事件扩展( `io.modelcontextprotocol/events` )仅定义于 2026-07-28 协议，以及后来，因此与 `--era modern` (或一个目录条目与 `protocolEra: "modern"` )连接。 对抗遗留的连接，或是一个不发布广告的服务器，每个 `events/*` 命令都会在没有发送任何信息的情况下以 `events_unsupported` 失败。

[事件扩展](/mcp/zh/extensions/events/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The Events extension (&#96;io.modelcontextprotocol/events&#96;) is defined only for the 2026-07-28 protocol and later, so connect with &#96;--era modern&#96; (or a catalog entry with &#96;protocolEra: "modern"&#96;). Against a legacy connection, or a server that doesn't advertise it, every &#96;events/*&#96; command fails with &#96;events_unsupported&#96; without sending anything.</p></details>

*bash*

<pre v-pre><code>mcpdo @my-server events/list                                       # event types, every page&#10;mcpdo @my-server events/poll deploy.completed region:=us-west1 --cursor cur_3&#10;mcpdo @my-server events/stream incident.created                    # push; Ctrl+C to stop</code></pre>

- `events/list` 报告，在 `excluded` 下，任何类型都留待无效 `x-mcp-header` 注解。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;events/list&#96; reports, under &#96;excluded&#96;, any type left out for an invalid &#96;x-mcp-header&#96; annotation.</p></details>

- `events/poll <name> [key:=value…]` (或 `--event-name` / `--event-arg` )是一票民意调查。 它打印出事件和 `cursor` ，以与 `--cursor` 下次传递;没有 `--cursor` ，它从现在开始。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;events/poll &lt;name&gt; [key:=value…]&#96; (or &#96;--event-name&#96; / &#96;--event-arg&#96;) is one poll. It prints the occurrences and the &#96;cursor&#96; to pass back with &#96;--cursor&#96; next time; without &#96;--cursor&#96; it starts from now.</p></details>

- `events/stream <name> [key:=value…]` 打开连接上的推订阅，每条消息写一条行( `subscribed` , `active` , `event` , `gap` , `error` , `reconnect` )，直到Ctrl+C. 每条 `event` 线都说其载荷是否与该类型的计划( `valid` , `invalid` )与 `payloadError` ，或 `unchecked` 相匹配。 当服务器结束订阅时，最后一行是 `terminated` ，有原因，命令退出，所以一个读到EOF的脚本会看到结尾。 `--cursor` 恢复从一个位置开始的溪流。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;events/stream &lt;name&gt; [key:=value…]&#96; opens a push subscription on the connection and writes one line per message (&#96;subscribed&#96;, &#96;active&#96;, &#96;event&#96;, &#96;gap&#96;, &#96;error&#96;, &#96;reconnect&#96;) until Ctrl+C. Each &#96;event&#96; line says whether its payload matched the type's schema (&#96;valid&#96;, &#96;invalid&#96; with a &#96;payloadError&#96;, or &#96;unchecked&#96;). When the server ends the subscription, the last line is &#96;terminated&#96;, with the reason, and the command exits, so a script reading to EOF sees the end. &#96;--cursor&#96; resumes the stream from a position.</p></details>

从上一个光标重新连接，由 `eventId` 去掉复制，载荷验证来自TUI和Web客户端使用的同一订阅引擎。 载荷不可信，只作为JSON印刷。

<details class="mcp-en"><summary>英文对照</summary><p>Reconnecting from the last cursor, de-duplication by &#96;eventId&#96;, and payload validation come from the same subscription engine the TUI and web client use. Payloads are untrusted and printed only as JSON.</p></details>

## 负载测试

`tools/call --load` 是一发CLI的负载模式，运行于开通连接，具有相同的参数，默认，阈值和摘要字段。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;tools/call --load&#96; is the one-shot CLI's load mode, run against an open connection, with the same flags, defaults, thresholds and summary fields.</p></details>

*bash*

<pre v-pre><code># 20 calls in flight for 30 seconds&#10;mcpdo @my-server tools/call search query:=mcp --load --load-concurrency 20 --load-duration 30</code></pre>

运行发生在守护进程内部，所以后来在同一连接上的命令等待，Ctrl+C取消飞行中的调用，并打印不摘要。 负载测试覆盖运行在守护进程连接上的表现，其余页面覆盖每个参数和字段。

[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing)

<details class="mcp-en"><summary>英文对照</summary><p>The run happens inside the daemon, so later commands on the same connection wait for it, and Ctrl+C cancels the in-flight calls and prints no summary. Load testing covers how a run behaves on a daemon connection, and the rest of that page covers every flag and field.</p></details>

## 产出

| 参数<br><small>Flag</small> | 产出<br><small>Output</small> |
| --- | --- |
| `--format text` (默认)<br><small>--format text (default)</small> | 人可读，在TTY上使用ANSI的造型，除非 `--plain` 或 `NO_COLOR` 设定。<br><small>Human-readable, with ANSI styling on a TTY unless --plain or NO_COLOR is set.</small> |
| `--format json` | 漂亮印出的载荷，没有 `{ result }` 信封。 给剧本和特工<br><small>The pretty-printed payload, with no &#123; result &#125; envelope. For scripts and agents.</small> |

全球参数有 `--format` , `--plain` , `--connection` / `--conn` , `--catalog` / `--config` , `--stored-auth-only` . 他们可以在副指挥之前或之后，但之前的任何 `--` 。 `@name` 短手必须先于副命令来。

<details class="mcp-en"><summary>英文对照</summary><p>The global flags are &#96;--format&#96;, &#96;--plain&#96;, &#96;--connection&#96; / &#96;--conn&#96;, &#96;--catalog&#96; / &#96;--config&#96;, and &#96;--stored-auth-only&#96;. They may go before or after the subcommand, but before any &#96;--&#96;. The &#96;@name&#96; shorthand must come before the subcommand.</p></details>

服务器控制的文本是终端安全。 在人可读输出(结果，引出提示，守护进程错误)中，控制字符被可见的对立字符取代(ESC显示为 `␛` ). `--format json` 以 `\uXXXX` 的身份逃脱，因此服务器在解析值保持不变的情况下无法重写您的终端。

<details class="mcp-en"><summary>英文对照</summary><p>Server-controlled text is terminal-safe. In human-readable output (results, elicitation prompts, daemon errors), control characters are replaced with visible stand-ins (ESC shows as &#96;␛&#96;). &#96;--format json&#96; escapes them as &#96;\uXXXX&#96;, so a server can't rewrite your terminal while the parsed values stay unchanged.</p></details>

在失败时， `mcpdo` 写出与Stderr相同的单行JSON错误信封，并带有相同的退出代码和 `code` 名称，与单镜头CLI相同。

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>On failure, &#96;mcpdo&#96; writes the same single-line JSON error envelope to stderr, with the same exit codes and &#96;code&#96; names, as the one-shot CLI.</p></details>

## 授权

`mcpdo` 与其他 Inspector 客户端共享 `oauth.json` 和秘密商店，因此一个已经授权在别处连接的服务器没有及时。 OAuth 运行于连接时间。 中段的升级由一弹CLI处理，而不是 `mcpdo` .

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo&#96; shares &#96;oauth.json&#96; and the secret store with the other Inspector clients, so a server you have already authorized elsewhere connects without a prompt. OAuth runs at connect time. Mid-session step-up is handled by the one-shot CLI, not by &#96;mcpdo&#96;.</p></details>

| 命令<br><small>Command</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `mcpdo connect <name> --relogin` (`-r`) | 在连接前清除此服务器存储的符号( 仅限 HTTP/ SSE)，因此如果服务器需要认证，它会在新符中签名。<br><small>Clear this server&#x27;s stored tokens before connecting (HTTP/SSE only), so it signs in fresh if the server requires auth.</small> |
| `mcpdo disconnect <name> --clear-auth` (`-c`) | 关闭连接并清除其存储的代币，因此下一张 `connect` 的标志是新鲜的。<br><small>Close the connection and clear its stored tokens, so the next connect signs in fresh.</small> |
| `mcpdo connect <name> --oauth-debug` | 打印每 OAuth 步以 CLI 的 `[oauth]` 微量格式 (/docs/ 2026-07-28 /tools/inspector/cli\#授权-crication- inscription)，并重刻符号，代码和机密。 签入后在守护进程拨号前在前台运行，因此即使没有TTY也会阻塞。 仅能追溯到 `connect` ，而不是守护进程日后的更新。<br><small>Print each OAuth step to stderr in the CLI&#x27;s &#91;&#91;oauth&#93; trace format&#93;(/docs/2026-07-28/tools/inspector/cli#authorization-in-scripts), with tokens, codes and secrets redacted. The sign-in then runs in the foreground before the daemon dials, so it blocks even without a TTY. It traces connect only, not a refresh the daemon makes later.</small> |
| `mcpdo connect <name> --dpop` | 发送者- 约束服务器的代号与 DPOP 用于此连接。 目录条目的 `oauth.dpop: true` 已经这样做了;参数是唯一为一个临时目标设定它的方法。 也根据企业管理的授权适用。<br><small>Sender-constrain the server&#x27;s tokens with DPoP for this connection. A catalog entry&#x27;s oauth.dpop: true already does this; the flag is the only way to set it for an ad-hoc target. It applies under enterprise-managed authorization too.</small><br>[DPoP](https://datatracker.ietf.org/doc/html/rfc9449) |
| `mcpdo auth/show <url-or-name>` | 汇总存储的访问符而不打印：对于JWT，其解码的债权(签发者，受众，对象，客户端，范围，签发和过期相对于现在;签名未经核实)，以及对于不透明的信使，从信使回复中调出 `scope` 和 `expires_in` .<br><small>Summarize a stored access token without printing it: for a JWT, its decoded claims (issuer, audience, subject, client, scopes, issued-at and expiry relative to now; the signature is not verified), and for an opaque token, the scope and expires_in from the token response.</small> |
| `mcpdo auth/list` | 存储的证书，每个标记都带有它"称为"的目录或连接名称，当一个开放的连接持有时 `● live` .<br><small>Stored credentials, each annotated with the catalog or connection names it is &quot;known as&quot;, and ● live when an open connection holds it.</small> |
| `mcpdo auth/clear <url-or-name>` | 通过存储 URL 或友好名称清除一个存储的证书。 `--all --yes` 清净一切。<br><small>Clear one stored credential, by store URL or friendly name. --all --yes clears every one.</small> |
| `mcpdo auth/ema-login` / `auth/ema-status` / `auth/ema-logout` | 企业管理授权：一次签入IDP，然后默默连接到EMA服务器。 `mcpdo connect <name> --ema` 将目录条目视为企业管理连接，压倒其 `oauth.enterpriseManaged` . 它需要条目的 OAuth 客户端ID和秘密，因此不能与一个特设目标一起使用。<br><small>Enterprise-managed authorization: sign in to the IdP once, then connect to EMA servers silently. mcpdo connect &lt;name&gt; --ema treats a catalog entry as enterprise-managed for that connect, overriding its oauth.enterpriseManaged. It needs the entry&#x27;s OAuth client ID and secret, so it cannot be used with an ad-hoc target.</small> |

当需要浏览器的登录而stdin或stderr都不是TTY(和 `MCP_AUTO_OPEN_ENABLED` 没有强制上), `connect` 立即与 `pendingAuth: true` 和 `authUrl` 一起退出 `0` . 将地址转发给任何会签到的人 一旦完成连接，就自行完成：下一个针对它的真命令完成连接， `connections/list` 在此期间报告 `pendingAuthSignedIn` . 别重连来修补待签入。

<details class="mcp-en"><summary>英文对照</summary><p>When a browser sign-in is needed and neither stdin nor stderr is a TTY (and &#96;MCP_AUTO_OPEN_ENABLED&#96; is not forced on), &#96;connect&#96; exits &#96;0&#96; immediately with &#96;pendingAuth: true&#96; and an &#96;authUrl&#96;. Relay that URL to whoever will sign in. The connection completes on its own once they do: the next real command against it finishes the connection, and &#96;connections/list&#96; reports &#96;pendingAuthSignedIn&#96; in the meantime. Don't reconnect to fix a pending sign-in.</p></details>

在没有OS键链的主机上， `mcpdo` 在共享的 `secrets.json` 文件中存储符号，从不存储，因为其命令和守护进程是独立的进程。 文件是简单的，除非您提供了密钥;看看秘密存放的地方。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>On a host with no OS keychain, &#96;mcpdo&#96; stores tokens in the shared &#96;secrets.json&#96; file, never in memory, because its commands and the daemon are separate processes. That file is plaintext unless you supply a key; see Where secrets are stored.</p></details>

## 征询用户输入

当服务器询问中调(一个遗产 `elicitation/create` ，一个现代的MRTR回合，或者一个任务达到 `input_required` )时：

<details class="mcp-en"><summary>英文对照</summary><p>When a server asks a question mid-call (a legacy &#96;elicitation/create&#96;, a modern MRTR round, or a task that reaches &#96;input_required&#96;):</p></details>

-在互动TTY, `mcpdo` 提示内线。 表格模式使每个字段有一个快速符，并有一个审查步骤。 URL 模式打印 URL 并等待您确认完成。

<details class="mcp-en"><summary>英文对照</summary><p>- On an interactive TTY, &#96;mcpdo&#96; prompts inline. Form mode renders one prompt per field with a review step. URL mode prints the URL and waits for you to confirm you finished.</p></details>

-从脚本或代理( `--format json` ，或无TTY)，命令返回 `elicitationPending` ，并带 `elicitationId` ，调用停在守护进程上。 从任何外壳中回答：

<details class="mcp-en"><summary>英文对照</summary><p>- From a script or agent (&#96;--format json&#96;, or no TTY), the command returns &#96;elicitationPending&#96; with an &#96;elicitationId&#96;, and the call stays parked on the daemon. Answer it from any shell:</p></details>

*bash*

<pre v-pre><code>mcpdo elicitation/respond &lt;elicitationId&gt; approved:=true   # form fields as key:=value or JSON&#10;mcpdo elicitation/respond &lt;elicitationId&gt; --done           # URL mode: I finished&#10;mcpdo elicitation/respond &lt;elicitationId&gt; --decline        # form mode only&#10;mcpdo elicitation/respond &lt;elicitationId&gt; --cancel         # either mode</code></pre>

10分钟后，停靠的引线取消，连接一次维持一个;在接通之前，拒绝其他关于该连接的调用。 URL模式从未自动接受。 要防止服务器询问，请与 `--elicit off` 连接。 `--elicit url` , `form` 或 `both` (默认)选择哪些模式被广告。

<details class="mcp-en"><summary>英文对照</summary><p>A parked elicitation is cancelled after 10 minutes, and a connection holds one at a time; until it is answered, other calls on that connection are refused. URL mode is never auto-accepted. To keep a server from asking at all, connect with &#96;--elicit off&#96;. &#96;--elicit url&#96;, &#96;form&#96; or &#96;both&#96; (the default) choose which modes are advertised.</p></details>

## 协议时代

`mcpdo` 与其他客户商谈判相同的协议时代。 `connect --era legacy|auto|modern` 超過一個目录条目的 `protocolEra` ，是设定一个特设目标的唯一方法。 `connections/list` 标记每个连接 `[legacy]` 或 `[modern]` , `connections/show <name>` 给出了在服务器被探测时所谈判的版本，服务器信息，能力，以及支持的版本列表。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo&#96; negotiates the same protocol eras as the other clients. &#96;connect --era legacy|auto|modern&#96; overrides a catalog entry's &#96;protocolEra&#96;, and is the only way to set it for an ad-hoc target. &#96;connections/list&#96; tags each connection &#96;[legacy]&#96; or &#96;[modern]&#96;, and &#96;connections/show &lt;name&gt;&#96; gives the negotiated version, server info, capabilities, and the supported-versions list when the server was probed.</p></details>

## 守护进程

| 命令<br><small>Command</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `mcpdo daemon status` | 守护进程是否运行，以及它的连接和闲置倒计时。<br><small>Whether a daemon is running, and its connections and idle countdown.</small> |
| `mcpdo daemon stop` | 关闭所有连接并停止守护进程。<br><small>Close every connection and stop the daemon.</small> |
| `eval "$(mcpdo private)"` | 给这颗壳它自己的守护进程和连接<br><small>Give this shell its own daemon and connections.</small> |

默认情况下，您运行的每个 shell `mcpdo` 从共享一个守护进程，所以在一个终端打开的连接在另一个终端中可以使用。 `mcpdo private` 输出 `MCP_INSPECTOR_DAEMON_DIR` 和 `MCP_INSPECTOR_DAEMON_TOKEN` 因此当前 shell 得到一个单独的守护进程。 它将连接分开;它不是与你一样运行的其他进程相对抗的安全边界。

<details class="mcp-en"><summary>英文对照</summary><p>By default every shell you run &#96;mcpdo&#96; from shares one daemon, so a connection opened in one terminal is usable in another. &#96;mcpdo private&#96; exports &#96;MCP_INSPECTOR_DAEMON_DIR&#96; and &#96;MCP_INSPECTOR_DAEMON_TOKEN&#96; so the current shell gets a separate daemon. That keeps connections apart; it is not a security boundary against other processes running as you.</p></details>

守护进程在最后连接关闭后约一分钟后退出。 在发送任何信息之前， `mcpdo` 检查守护进程是否证明了它持有守护进程符，因此一个听守护进程套接字或管子的冒牌人没有得到任何信息。 它也比较了释放：另一个发布包的守护进程被拒绝与 `daemon_version_mismatch` ，因此在升级后运行 `mcpdo daemon stop` ，下一个命令开始一个新鲜的。 发行版中早于符号检查的守护进程失败，与 `daemon_unverified` , `mcpdo daemon stop` 同样无法到达;以 `pkill mcpdod` (Windows上的任务管理器)结束。

<details class="mcp-en"><summary>英文对照</summary><p>The daemon exits about a minute after its last connection closes. Before sending anything, &#96;mcpdo&#96; checks that the daemon proves it holds the daemon token, so an impostor listening on the daemon's socket or pipe receives nothing. It also compares releases: a daemon from another release of the package is refused with &#96;daemon_version_mismatch&#96;, so after upgrading, run &#96;mcpdo daemon stop&#96; and the next command starts a fresh one. A daemon from a release that predates the token check fails it with &#96;daemon_unverified&#96;, and &#96;mcpdo daemon stop&#96; can't reach it either; end it with &#96;pkill mcpdod&#96; (Task Manager on Windows).</p></details>

## 孤立未信任的 stdio 服务器

守护进程符控制谁可以命令守护进程，而不是服务器所能做的。 A stdio 服务器运行时拥有您全部的用户权限。 装一个你完全不信任的，让 stdio 命令容器：

<details class="mcp-en"><summary>英文对照</summary><p>The daemon's token controls who can command the daemon, not what a server can do. A stdio server runs with your full user privileges. To contain one you don't fully trust, make the stdio command a container:</p></details>

*bash*

<pre v-pre><code>mcpdo connect @sandboxed -- docker run -i --rm --network none -v "$PWD:/work:ro" &lt;server-image&gt;</code></pre>

没有 `@sandboxed` ，连接将命名为 `docker` .

<details class="mcp-en"><summary>英文对照</summary><p>Without &#96;@sandboxed&#96;, the connection would be named &#96;docker&#96;.</p></details>

调整网络并挂挂上服务器所需的参数。 HTTP和SSE服务器运行不本地代码，因此不需要程序隔离。

<details class="mcp-en"><summary>英文对照</summary><p>Adjust the network and mount flags to what the server needs. HTTP and SSE servers run no local code, so they need no process isolation.</p></details>

## 环境变量

`mcpdo` 读取与其他客户端相同的目录，存储和密库变量(参见环境变量)，加上这些：

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcpdo&#96; reads the same catalog, storage and secret-store variables as the other clients (see Environment variables), plus these:</p></details>

| 变量<br><small>Variable</small> | 效果<br><small>Effect</small> |
| --- | --- |
| `MCP_INSPECTOR_DAEMON_DIR` | 持有守护进程套接字、锁、符和日志的目录。 设定时默认为 `MCP_STORAGE_DIR` ，否则为 `~/.mcp-inspector` . 设定于 `mcpdo private` .<br><small>Directory holding the daemon&#x27;s socket, lock, token and log. Defaults to MCP_STORAGE_DIR when set, else ~/.mcp-inspector. Set by mcpdo private.</small> |
| `MCP_INSPECTOR_DAEMON_TOKEN` | IP 向守护进程提交或启动的标志。 取消，启动守护进程的命令 `mcpdo` 生成一个，守护进程发布到 `mcpdod.token` . 设定于 `mcpdo private` .<br><small>IPC token to present to, or start, the daemon. Unset, the mcpdo command that starts the daemon generates one, and the daemon publishes it to mcpdod.token. Set by mcpdo private.</small> |
| `MCP_ALLOW_DEFAULT_CONNECTION` | `1` 让一个没有 `@name` / `--connection` 的命令使用最近使用的连接，即使stdin不是TTY.<br><small>1 lets a command without @name / --connection use the most recently used connection even when stdin is not a TTY.</small> |

## 使用编码代理的mcpdo

包中运来一种代理技能，教一个代理驾驶 `mcpdo` :它所持有的连接，然后扩展代理的工具套，它知道转发登录的URL并回答停靠的诱导。 `mcpdo agent-help` 打印指南， `mcpdo agent-help --skill-path` 打印可安装技能文件的路径， `mcpdo agent-help --instructions` 打印一个块，作为工程的 `CLAUDE.md` 或 `AGENTS.md` 的附加。 该技能也可以安装在 `npx skills add modelcontextprotocol/inspector --skill mcpdo` .

<details class="mcp-en"><summary>英文对照</summary><p>The package ships an agent skill that teaches an agent to drive &#96;mcpdo&#96;: connections it holds then extend the agent's toolset, and it knows to relay sign-in URLs and answer parked elicitations. &#96;mcpdo agent-help&#96; prints the guide, &#96;mcpdo agent-help --skill-path&#96; prints the path of the installable skill file, and &#96;mcpdo agent-help --instructions&#96; prints a block to append to a project's &#96;CLAUDE.md&#96; or &#96;AGENTS.md&#96;. The skill can also be installed with &#96;npx skills add modelcontextprotocol/inspector --skill mcpdo&#96;.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
