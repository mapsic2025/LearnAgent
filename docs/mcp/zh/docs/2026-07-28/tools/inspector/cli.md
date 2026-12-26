---
title: "Inspector 命令行客户端"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 命令行客户端

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/cli.mdx)

> CLI client
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

脚本 MCP Inspector :方法，输出格式，退出代码，和 CI 配方

<details class="mcp-en"><summary>英文对照</summary><p>Scripting the MCP Inspector: methods, output formats, exit codes, and CI recipes</p></details>

每个 CLI 运行连接到服务器，引用您名称的单项请求 `--method` ，打印结果，并退出。 这使得它适合CI管道，壳单线，编码代理，需要立即验证服务器的更改。

<details class="mcp-en"><summary>英文对照</summary><p>Each CLI run connects to a server, invokes the single request you name with &#96;--method&#96;, prints the result, and exits. That makes it a good fit for CI pipelines, shell one-liners, and coding agents that need to verify a server change immediately.</p></details>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector --cli node build/index.js --method tools/list</code></pre>

**提示**

运行针对同一服务器的多个命令，或是一个会话的流( 任务、 订阅、 引出) ? mcpdo连接客户端连接一次，并保持命令之间的连接开放。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>Running several commands against the same server, or a flow that spans one session (tasks, subscriptions, elicitation)? The mcpdo connection client connects once and keeps the connection open between commands.</p></details>

以下示例使用已安装的 `mcp-inspector` 二进制。 没有全局安装，每个命令前缀都带有 `npx @modelcontextprotocol/inspector` ，如上。

<details class="mcp-en"><summary>英文对照</summary><p>The examples below use the installed &#96;mcp-inspector&#96; binary. Without a global install, prefix each command with &#96;npx @modelcontextprotocol/inspector&#96; instead, as above.</p></details>

## 选择服务器

CLI 接受位置命令 ( stdio ), a `--server-url` (HTTP/SSE)，或目录或配置文件中的指定服务器：

<details class="mcp-en"><summary>英文对照</summary><p>The CLI accepts a positional command (stdio), a &#96;--server-url&#96; (HTTP/SSE), or a named server out of a catalog or config file:</p></details>

*bash*

<pre v-pre><code># stdio: everything positional is the command to spawn&#10;mcp-inspector --cli node build/index.js --method tools/list&#10;&#10;# HTTP&#10;mcp-inspector --cli https://api.example.com/mcp --transport http --method tools/list&#10;&#10;# From a file&#10;mcp-inspector --cli --config ./mcp.json --server myserver --method tools/list</code></pre>

当服务器来自一个文件时，它的per服务器设置(标题，超时， OAuth ，协议时代，和根)适用于连接，解决的精确方式是TUI和网络客户端解决。 A `--header` 旗在离开其超时状态和 OAuth 到位的同时，会覆盖文件的运行头。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>When the server comes from a file, its per-server settings (headers, timeouts, OAuth, protocol era, and roots) apply to the connection, resolved exactly as the TUI and web client resolve them. A &#96;--header&#96; flag overrides the file's headers for that run while leaving its timeouts and OAuth in place.</p></details>

`MCP_CATALOG_PATH` 只有当运行没有临时选择目标且没有 `--config` 文件时，才命名默认目录，因此导出它的 shell仍然可以运行一次性临时选择或 `--config` 引用。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;MCP_CATALOG_PATH&#96; names the default catalog only when the run has no ad-hoc target and no &#96;--config&#96; file, so a shell that exports it can still run one-off ad-hoc or &#96;--config&#96; invocations.</p></details>

以后的例子将任意一个这些表格的缩写，连同其 `--transport` 或 `--config` / `--server` 参数，作为 `<server>` .

<details class="mcp-en"><summary>英文对照</summary><p>Later examples abbreviate whichever of these forms you use, along with its &#96;--transport&#96; or &#96;--config&#96;/&#96;--server&#96; flags, as &#96;&lt;server&gt;&#96;.</p></details>

**说明**

配置文件是给出一个运行根的唯一持久方式：没有根旗，CLI也没有 `roots/set` 方法。 为服务器配置的根在连接时发布广告，所以一个调用 `roots/list` 的服务器(如 `@modelcontextprotocol/server-filesystem` 一样，学习其允许的目录)会得到它们。

[根目录（Roots）](/mcp/zh/specification/2026-07-28/client/roots)

<details class="mcp-en"><summary>英文对照</summary><p>The config file is the only durable way to give a run its roots: there is no roots flag, and the CLI has no &#96;roots/set&#96; method. Roots configured for a server are advertised at connect, so a server that calls &#96;roots/list&#96; (as &#96;@modelcontextprotocol/server-filesystem&#96; does, to learn its allowed directories) gets them.</p></details>

见配置和参数 `--catalog` vs. `--config` , `--` 分隔符，共享服务器-选择旗。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>See Configuration and flags for &#96;--catalog&#96; vs. &#96;--config&#96;, the &#96;--&#96; separator, and the shared server-selection flags.</p></details>

## 方法

| `--method` | 所需伴奏<br><small>Required companions</small> | 页：1<br><small>Notes</small> |
| --- | --- | --- |
| `initialize` | 无<br><small>None</small> | 仅连接探测器：指印 `serverInfo` , `protocolVersion` , `capabilities` 和 `instructions` .<br><small>Connect-only probe: prints serverInfo, protocolVersion, capabilities and instructions.</small> |
| `tools/list` | 无<br><small>None</small> | `--strict` 将它的计程可移植性检查变为一个门(见CI门).<br><small>--strict turns its schema portability check into a gate (see CI gates).</small><br>[CI gates](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/cli#ci-gates) |
| `tools/call` | `--tool-name` ，加可选 `--tool-arg` / `--tool-args-json`<br><small>--tool-name, plus optional --tool-arg / --tool-args-json</small> | `--load` 多次调用(见载重测试).<br><small>--load calls it repeatedly (see Load testing).</small><br>[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing) |
| `resources/list` | 无<br><small>None</small> |  |
| `resources/read` | `--uri` |  |
| `resources/templates/list` | 无<br><small>None</small> |  |
| `resources/directory/read` | `--uri` ，加可选 `--cursor`<br><small>--uri, plus optional --cursor</small> | 一次一页;回传上页的 `nextCursor` .<br><small>One page at a time; pass back the previous page&#x27;s nextCursor.</small> |
| `prompts/list` | 无<br><small>None</small> |  |
| `prompts/get` | `--prompt-name` ，加可选 `--prompt-args`<br><small>--prompt-name, plus optional --prompt-args</small> |  |
| `logging/setLevel` | `--log-level` | 仅存后遗症时代;现代服务器选择每个请求。<br><small>Legacy era only; modern servers opt in per request instead.</small> |
| `skills/list` | 无<br><small>None</small> | `--verify` 检查返回的技能(见CI门).<br><small>--verify checks the skills returned (see CI gates).</small><br>[CI gates](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/cli#ci-gates) |
| `skills/get` | `--uri` | 相同 `--verify` 选项。<br><small>Same --verify option.</small> |
| `events/list` | 无<br><small>None</small> | 每一事件类型，跨越所有页面(见事件).<br><small>Every event type, across all pages (see Events).</small><br>[Events](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/cli#events) |
| `events/poll` | `--event-name` ，加可选 `--event-arg` / `--cursor`<br><small>--event-name, plus optional --event-arg / --cursor</small> | 一次民意调查一种事件类型。<br><small>One poll of one event type.</small> |
| `servers/list` | 无<br><small>None</small> | 阅读目录时不连接到任何东西。<br><small>Read the catalog without connecting to anything.</small> |
| `servers/show` | `--server` | 一样，一个入口。<br><small>Same, for one entry.</small> |
| `servers/add` | `--server` ，加一个位置目标或 `--server-url`<br><small>--server, plus a positional target or --server-url</small> | 不连接而写入目录(参见编辑目录)。<br><small>Write the catalog without connecting (see Editing the catalog).</small><br>[Editing the catalog](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/cli#editing-the-catalog) |
| `servers/edit` | `--server` ，加上什么要改变<br><small>--server, plus what to change</small> | Same. |
| `servers/remove` | `--server` | Same. |

流或会话专用方法(例如 `logging/tail` 和 `events/stream` )被拒绝，因为退出的过程不能维持流开。

<details class="mcp-en"><summary>英文对照</summary><p>Stream- or session-only methods (&#96;logging/tail&#96; and &#96;events/stream&#96;, for example) are rejected, since a process that exits can't hold a stream open.</p></details>

每条方法专用的参数( `--tool-name` , `--uri` , `--cursor` , `--event-name` , `--log-level` 等)仅适用于取用的方法。 将一种赋予任何其他方法是使用错误(exit `1` )，它命名它所属的方法，而不是默默忽略的参数： `--cursor abc --method tools/list` 失败，而不是每次返回第一页。

<details class="mcp-en"><summary>英文对照</summary><p>Each method-specific flag (&#96;--tool-name&#96;, &#96;--uri&#96;, &#96;--cursor&#96;, &#96;--event-name&#96;, &#96;--log-level&#96;, and so on) applies only to the methods that take it. Giving one to any other method is a usage error (exit &#96;1&#96;) that names the methods it belongs to, rather than a flag that is silently ignored: &#96;--cursor abc --method tools/list&#96; fails instead of returning the first page every time.</p></details>

带有一个临时hoc stdio 目标，一个没有定义的CLI的参数会被转发到服务器命令。 如果看起来像拼错了 Inspector 选项，CLI在stderr( `warning: --tool-agr was passed to the server; did you mean --tool-arg?` )上这样说，仍然运行。

<details class="mcp-en"><summary>英文对照</summary><p>With an ad-hoc stdio target, a flag the CLI doesn't define is forwarded to the server command. If it looks like a misspelled Inspector option, the CLI says so on stderr (&#96;warning: --tool-agr was passed to the server; did you mean --tool-arg?&#96;) and still runs.</p></details>

### 传递参数

`--tool-arg` 需要 `key=value` ，工具的输入方案决定每个值的输入方式：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--tool-arg&#96; takes &#96;key=value&#96;, and the tool's input schema decides how each value is typed:</p></details>

- 被声明的属性 `"type": "string"` 得到文本的键入： `zip=10001` 发送 `"10001"` 和 `version=1.10` 发送 `"1.10"` .

<details class="mcp-en"><summary>英文对照</summary><p>- A property declared &#96;"type": "string"&#96; gets the text as typed: &#96;zip=10001&#96; sends &#96;"10001"&#96; and &#96;version=1.10&#96; sends &#96;"1.10"&#96;.</p></details>

- A `number` , `integer` , `boolean` , `object` 或 `array` 财产是JSON-parsed，因此 `count=1` 发送 `1` 和 `options={"format":"json"}` 发送一个对象。 不分析该类型值的值是使用错误(exit `1` )，命名了密钥。

<details class="mcp-en"><summary>英文对照</summary><p>- A &#96;number&#96;, &#96;integer&#96;, &#96;boolean&#96;, &#96;object&#96; or &#96;array&#96; property is JSON-parsed, so &#96;count=1&#96; sends &#96;1&#96; and &#96;options=&#123;"format":"json"&#125;&#96; sends an object. A value that doesn't parse to that type is a usage error (exit &#96;1&#96;) naming the key.</p></details>

- 一种钥匙，计划不申报，或有工会类型的，当它解析出来，发送作为文本，当它不。

<details class="mcp-en"><summary>英文对照</summary><p>- A key the schema doesn't declare, or one with a union type, is JSON-parsed when it parses and sent as the text when it doesn't.</p></details>

- `key=` 是空字符串：它作为 `""` 发送到字符串或未声明属性，是输入的非字符串的用法错误。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;key=&#96; is the empty string: it is sent as &#96;""&#96; to a string or undeclared property, and is a usage error for a typed non-string one.</p></details>

当一个值是 JSON- parsed 时，拒绝将一个整数 ±2^53 而不是静态的舍入; 声明属性为字符串，或引用该值 ( `id='"12345678901234567890"'` )，以发送为字符串。

<details class="mcp-en"><summary>英文对照</summary><p>Where a value is JSON-parsed, an integer past ±2^53 is refused rather than silently rounded; declare the property a string, or quote the value (&#96;id='"12345678901234567890"'&#96;), to send it as a string.</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name mytool \&#10;  --tool-arg key=value --tool-arg count=1 --tool-arg 'options={"format":"json"}'</code></pre>

`--tool-args-json` 将整个参数对象一次取下，并跳过 `key=value` 解析，因此 `{"zip":"10001"}` 发送字符串 `"10001"` 而不是一个数字。 策略转换仍然适用于字符串值，因此这只保留了字符串，当该策略将属性为字符串(或不声明)时。 两旗互为排斥：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--tool-args-json&#96; takes the whole argument object at once and skips the &#96;key=value&#96; parsing, so &#96;&#123;"zip":"10001"&#125;&#96; sends the string &#96;"10001"&#96; rather than a number. The schema conversion still applies to string values, so this only keeps a string a string when the schema types that property as a string (or doesn't declare it). The two flags are mutually exclusive:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name mytool \&#10;  --tool-args-json '{"zip":"10001"}'</code></pre>

`--prompt-args` 也需 `key=value` ，但快速的参数总是字符串，所以每个值都是逐字发送的： `price=1.50` 发送 `"1.50"` 和 `q=` 发送 `""` .

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--prompt-args&#96; takes &#96;key=value&#96; too, but prompt arguments are always strings, so each value is sent verbatim: &#96;price=1.50&#96; sends &#96;"1.50"&#96; and &#96;q=&#96; sends &#96;""&#96;.</p></details>

## 产出

`--format text` (默认) 人类的漂亮印记。 `--format json` 发射一个没有横幅的JSON物体在sdout上，所以整个输出管道都干净地：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--format text&#96; (the default) pretty-prints for humans. &#96;--format json&#96; emits a single JSON object on stdout with no banners, so the whole output pipes cleanly:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli &lt;server&gt; --method tools/list --format json | jq '.result.tools[].name'</code></pre>

`-q` / `--quiet` 减少运行到结果：在stdout上的载荷，或故障时stderr上的错误信封。 它会降低状态线，咨询警告和一 stdio 服务器自己的stderr，但保留你明确要求的任何东西( `--strict` 报告， `--oauth-debug` 痕量)，以及任何 OAuth 提示一个人类必须回答。 如果静静跑以不明显的原因失败，则在没有 `--quiet` 的情况下重新运行。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;-q&#96; / &#96;--quiet&#96; reduces a run to its result: the payload on stdout, or the error envelope on stderr on failure. It drops status lines, advisory warnings and a stdio server's own stderr, but keeps anything you explicitly asked for (the &#96;--strict&#96; report, the &#96;--oauth-debug&#96; trace) and any OAuth prompt a human must answer. If a quiet run fails for a reason that isn't obvious, re-run it without &#96;--quiet&#96;.</p></details>

`--output <path>` 将结果写入文件而不是stdout. `--output-format json` (默认) 写出整个结果，相当的印刷。 `--output-format raw` 写其文本块的文本，或一个单一图像，音频或blob块的解码字节，因此一个图像工具保存为可查看文件;只有 `tools/call` 和 `resources/read` 有原始形式。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--output &lt;path&gt;&#96; writes the result to a file instead of stdout. &#96;--output-format json&#96; (the default) writes the whole result, pretty-printed. &#96;--output-format raw&#96; writes the text of its text blocks, or the decoded bytes of a single image, audio or blob block, so an image tool saves as a viewable file; only &#96;tools/call&#96; and &#96;resources/read&#96; have a raw form.</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name render_chart \&#10;  --output chart.png --output-format raw</code></pre>

从服务器打印的 CLI 全部( 工具与服务器名称，描述，结果，资源，错误消息)是终端安全。 人可读文本中的控制字符被可见的对联(ESC显示为 `␛` )所取代，JSON输出以 `\uXXXX` 的方式逃脱，因此服务器无法重写您的终端，设置剪贴板，或对窗口标题进行翻转，解析的JSON没有变化。

<details class="mcp-en"><summary>英文对照</summary><p>Everything the CLI prints from a server (tool and server names, descriptions, results, resources, error messages) is terminal-safe. Control characters in human-readable text are replaced with visible stand-ins (ESC shows as &#96;␛&#96;), and JSON output escapes them as &#96;\uXXXX&#96;, so a server can't rewrite your terminal, set your clipboard, or spoof the window title, and the parsed JSON is unchanged.</p></details>

`--completion bash|zsh|fish` 打印一个 `mcp-inspector` 的 shell 完成脚本，并退出而不连接。 举个例子， `source <(mcp-inspector --cli --completion bash)` . 升级后再进行再生，以摘取新旗。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--completion bash|zsh|fish&#96; prints a shell completion script for &#96;mcp-inspector&#96; and exits without connecting. For example, &#96;source &lt;(mcp-inspector --cli --completion bash)&#96;. Regenerate it after upgrading to pick up new flags.</p></details>

## 探测 MCP Apps

`--app-info` 可以在不调用工具的情况下检查它是否提供 MCP App 界面，并列出 `ui://` 资源、内容安全策略和权限。流水线据此决定是否需要浏览器。

[MCP Apps 概览](/mcp/zh/extensions/apps/overview)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--app-info&#96; reports whether a tool ships an MCP App UI (its &#96;ui://&#96; resource, CSP, and permissions) without calling the tool, so a pipeline can decide whether it needs a browser before invoking anything:</p></details>

*bash*

<pre v-pre><code># One tool -&gt; one JSON line&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name my_tool --app-info&#10;# {"hasApp":true,"toolName":"my_tool","resourceUri":"ui://...","csp":{...},"permissions":{...}}&#10;&#10;# Every tool -&gt; NDJSON, one line each, over a single connection&#10;mcp-inspector --cli &lt;server&gt; --method tools/list --app-info | jq -c 'select(.hasApp)'</code></pre>

退出代码区分结果：一个有应用软件退出的工具 `0` ，一个没有应用软件退出 `2` ，一个缺少工具退出 `5` ，所以一个two不会被误认为"没有应用". 探测失败(无法读取的UI资源，畸形 `resourceUri` )是在一个 `resourceError` 字段中报告而不是中止，因此一个坏的工具永远不会杀死整个列表。

<details class="mcp-en"><summary>英文对照</summary><p>Exit codes distinguish the outcomes: a tool with an app exits &#96;0&#96;, one with no app exits &#96;2&#96;, and a missing tool exits &#96;5&#96;, so a typo isn't mistaken for "no app". A probe failure (unreadable UI resource, malformed &#96;resourceUri&#96;) is reported in a &#96;resourceError&#96; field rather than aborting, so one bad tool never kills a whole listing.</p></details>

CLI无法制作App，因此默认不会在 `initialize` 发布 MCP Apps 扩展广告。 一个只向声称App支持的客户端披露其App工具的服务器，然后会看起来无应用(exit `2` ). 添加 `--advertise-apps` 以要求延长该运行的长度。

<details class="mcp-en"><summary>英文对照</summary><p>The CLI can't render an App, so by default it doesn't advertise the MCP Apps extension at &#96;initialize&#96;. A server that exposes its App tools only to clients claiming App support will then look app-less (exit &#96;2&#96;). Add &#96;--advertise-apps&#96; to claim the extension for that run.</p></details>

**说明**

`tools/list --app-info` 总是发出NDJSON(每工具一行)，无论 `--format` ; `--format json` 重塑仅重塑 `tools/call --app-info` 的单工具输出。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;tools/list --app-info&#96; always emits NDJSON (one line per tool) regardless of &#96;--format&#96;; &#96;--format json&#96; reshapes only the single-tool output of &#96;tools/call --app-info&#96;.</p></details>

## 活动

The Events extension ( `io.modelcontextprotocol/events` ) 仅存在于 2026-07-28 协议上及以后，因此它需要 `--protocol-era modern` (或带有 `protocolEra: "modern"` 的目录条目). 针对一个不发布广告的服务器，或者在遗留连接上，两种方法都以退出 `1` 和代码 `events_unsupported` 失败，没有发送任何信息。

[事件扩展](/mcp/zh/extensions/events/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The Events extension (&#96;io.modelcontextprotocol/events&#96;) exists only on the 2026-07-28 protocol and later, so it needs &#96;--protocol-era modern&#96; (or a catalog entry with &#96;protocolEra: "modern"&#96;). Against a server that doesn't advertise it, or on a legacy connection, both methods fail with exit &#96;1&#96; and code &#96;events_unsupported&#96; without sending anything.</p></details>

*bash*

<pre v-pre><code># Every event type, across all pages&#10;mcp-inspector --cli https://example.com/mcp --protocol-era modern --method events/list&#10;&#10;# One poll: prints the events, the cursor to pass back next time,&#10;# hasMore (poll again now) and nextPollMs (when to poll next)&#10;mcp-inspector --cli https://example.com/mcp --protocol-era modern \&#10;  --method events/poll --event-name deploy.completed \&#10;  --event-arg region=us-west1 --cursor "$CURSOR"</code></pre>

`events/list` 报告，在 `excluded` 下，任何因其 `x-mcp-header` 注解无效而被它遗漏的类型。 `events/poll` 是单项请求，而不是民意循环：一个脚本通过将每个结果的 `cursor` 回传为 `--cursor` 来驱动循环。 没有 `--cursor` ，民意调查从现在开始，所以它不会回报之前发生的事情。 `--event-arg` 值在解析时为JSON-parsed，在不解析时作为文本发送。 未知名称，被排除在外的类型，或不提供民意调查送货的类型，是使用错误(exit `1` ).

<details class="mcp-en"><summary>英文对照</summary><p>&#96;events/list&#96; reports, under &#96;excluded&#96;, any type it left out because its &#96;x-mcp-header&#96; annotations are invalid. &#96;events/poll&#96; is a single request, not a poll loop: a script drives the loop by passing each result's &#96;cursor&#96; back as &#96;--cursor&#96;. Without &#96;--cursor&#96; the poll starts from now, so it returns nothing that happened before it. &#96;--event-arg&#96; values are JSON-parsed when they parse and sent as text when they don't. An unknown name, an excluded type, or a type that doesn't offer poll delivery is a usage error (exit &#96;1&#96;).</p></details>

Push excution ( `events/stream` )是一种寿命较长的订阅，所以它不是一发法;而是使用 `mcpdo events/stream` .

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>Push delivery (&#96;events/stream&#96;) is a long-lived subscription, so it isn't a one-shot method; use &#96;mcpdo events/stream&#96; instead.</p></details>

## 负载测试工具

`--load` 称一个工具，或是一个工具，资源和提示的加权组合，反复并同时，并打印一个延迟和误差率汇总来代替一个结果。 负载测试覆盖每个旗，摘要的字段，CI的阈值和其他运行模式。

[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--load&#96; calls one tool, or a weighted mix of tools, resources and prompts, repeatedly and concurrently, and prints a latency and error-rate summary in place of a result. Load testing covers every flag, the summary's fields, thresholds for CI and the other run modes.</p></details>

*bash*

<pre v-pre><code># 20 calls in flight for 30 seconds; fail the job if p99 is above 250 ms&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name search \&#10;  --tool-arg query=mcp --load --load-concurrency 20 --load-duration 30 --load-max-p99 250</code></pre>

完成运行的退出 `0` ，无论错误率如何，除非设定了阈值或基准，在突破时退出 `10` . Ctrl+C打印完成内容和出站内容摘要 `130` .

<details class="mcp-en"><summary>英文对照</summary><p>A completed run exits &#96;0&#96; whatever its error rate, unless a threshold or baseline is set, which exits &#96;10&#96; on a breach. Ctrl+C prints the summary of what completed and exits &#96;130&#96;.</p></details>

## 退出代码和错误信封

每一个非零退出图到稳定的失败类，所以一个调用者可以在\_why\_不刮掉的散文上分道扬镳：

<details class="mcp-en"><summary>英文对照</summary><p>Every non-zero exit maps to a stable failure class, so a caller can branch on _why_ without scraping prose:</p></details>

| 代码<br><small>Code</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `0` | Success. |
| `1` | 命令行被拒绝( `usage` :一个字形不整或打错了 `--tool-arg` ，无效的JSON，一个缺失，未知或冲突的参数，一个不支持的URL方案)，或者一些出乎意料的破碎( `error` ). 使用更具体代码的拒绝保留它，例如 `store_unavailable` 一个不可读的秘密商店或 `events_unsupported` .<br><small>The command line was refused (usage: a malformed or wrongly typed --tool-arg, invalid JSON, a missing, unknown or conflicting flag, an unsupported URL scheme), or something unexpected broke (error). A refusal with a more specific code keeps it, such as store_unavailable for an unreadable secret store or events_unsupported.</small> |
| `2` | 否 MCP App在工具上发现( `--app-info` 探测器).<br><small>No MCP App found on the tool (--app-info probe).</small> |
| `3` | 身份验证失败或需要验证，包括 401、403 或 SDK 授权错误（`auth_required`），授权服务器返回的 OAuth 错误（`oauth_error`，例如用户拒绝授权或 `invalid_grant`），期限内未收到回调（`oauth_timeout`），用户拒绝提升身份验证级别（`step_up_declined`）， 或重新授权，但仍未达到要求的范围( `insufficient_scope` )。<br><small>Authentication failed or is required: a 401/403 or SDK authorization error (auth_required), an OAuth error from the authorization server (oauth_error, such as a declined consent or invalid_grant), no OAuth callback before the deadline (oauth_timeout), a declined step-up (step_up_declined), or a re-authorization that still lacks the required scopes (insufficient_scope).</small> |
| `4` | 服务器无法访问(DNS，连接拒绝，超时， `fetch failed` ).<br><small>Server unreachable (DNS, connection refused, timeout, fetch failed).</small> |
| `5` | 服务器表示： `tools/call` 返回 `isError: true` ( `tool_is_error` )，工具没有找到 ( `tool_not_found` )，或者服务器回答错误 JSON-RPC ( `server_error` )，例如服务器缺少的未知的提示或方法。<br><small>The server said no: tools/call returned isError: true (tool_is_error), the tool wasn&#x27;t found (tool_not_found), or the server answered with a JSON-RPC error (server_error, such as an unknown prompt or a method the server lacks).</small> |
| `6` | `--strict` 发现一个错误严重性工具-schema可移植性问题。<br><small>--strict found an error-severity tool-schema portability problem.</small> |
| `7` | `--verify` 发现一种技能违反了 SEP -2640(符合，消化，或大小不匹配).<br><small>--verify found a skill that violates SEP-2640 (conformance, digest, or size mismatch).</small> |
| `8` | `--verify` 无法检查其阅读范围内的每一种技能。<br><small>--verify couldn&#x27;t check every skill within its read bounds.</small> |
| `9` | `--verify --require-digests` 发现一种技能，可以广告不做文摘。<br><small>--verify --require-digests found a skill that advertises no digests.</small> |
| `10` | A `--load` 运行突破了某一门槛值或其基线预算。 摘要先印，信封 `code` 名列支票，如 `load_p99_exceeded` 或 `load_regression` .<br><small>A --load run breached a threshold or its baseline budget. The summary is printed first, and the envelope code names the check, such as load_p99_exceeded or load_regression.</small><br>[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing) |
| `11` | 服务器回复了HTTP 429(信封 `code` `rate_limited` ). 信封还携带 `method` ，加上 `retryAfter` (发送的 `Retry-After` 请求头)，以及 `retryAfterMs` 服务器发送一个解析时。<br><small>The server answered HTTP 429 (envelope code rate_limited). The envelope also carries method, plus retryAfter (the Retry-After header as sent) and retryAfterMs when the server sent one that parses.</small> |
| `12` | OAuth 目的地安全拒绝一个URL( `fetch_refused` ):一个链接本地地址或云元数据地址，一个非http(s)方案，或者它不会遵循的重定向。 与 `4` 不同，重试重复。<br><small>The OAuth destination guard refused a URL (fetch_refused): a link-local or cloud-metadata address, a non-http(s) scheme, or a redirect it won&#x27;t follow. Unlike 4, a retry repeats it.</small> |
| `13` | `skills/list --verify` 没有任何可核实的( `skills_empty` ):服务器返回了一个空目录。 而不是零因为"验证"没有技能将是一个假的传球。<br><small>skills/list --verify had nothing to verify (skills_empty): the server returned an empty catalog. Non-zero because &quot;verified&quot; over no skills would be a false pass.</small> |
| `14` | A stdio 服务器从未出现( `server_exited` ):其指令无法产卵，或者在回答前退出。 其自印于信封之上的标本是诊断。<br><small>A stdio server never came up (server_exited): its command couldn&#x27;t be spawned, or it exited before answering. Its own stderr, printed above the envelope, is the diagnosis.</small> |
| `130` | A `--load` 运行被Ctrl+C或SIGTERM(信封 `code` `interrupted` )打断。 已完成内容的总结先印。<br><small>A --load run was interrupted by Ctrl+C or SIGTERM (envelope code interrupted). The summary of what completed is printed first.</small> |

任何非零退出时，CLI 也写着一条JSON线到stderr:

<details class="mcp-en"><summary>英文对照</summary><p>On any non-zero exit the CLI also writes a single JSON line to stderr:</p></details>

*json*

<pre v-pre><code>{&#10;  "error": {&#10;    "code": "auth_required",&#10;    "message": "Unauthorized",&#10;    "status": 401,&#10;    "url": "https://api.example/mcp"&#10;  }&#10;}</code></pre>

信封中始终携带 `code` 和 `message` ，加上 `cause` (基础错误，如DNS故障), `status` (HTTP状态)和 `url` (当已知). URL中的查询字符串秘密被编辑。 `code` 是失败的稳重名称： `usage` , `auth_required` , `oauth_error` , `unreachable` , `fetch_refused` , `server_exited` , `tool_not_found` , `tool_is_error` , `server_error` , `no_app` , `schema_unportable` , `store_unavailable` , `rate_limited` ，或"夹击" `error` 等。

<details class="mcp-en"><summary>英文对照</summary><p>The envelope carries &#96;code&#96; and &#96;message&#96; always, plus &#96;cause&#96; (the underlying error, such as a DNS failure), &#96;status&#96; (the HTTP status) and &#96;url&#96; when known. Query-string secrets in a URL are redacted. &#96;code&#96; is a stable name for the failure: &#96;usage&#96;, &#96;auth_required&#96;, &#96;oauth_error&#96;, &#96;unreachable&#96;, &#96;fetch_refused&#96;, &#96;server_exited&#96;, &#96;tool_not_found&#96;, &#96;tool_is_error&#96;, &#96;server_error&#96;, &#96;no_app&#96;, &#96;schema_unportable&#96;, &#96;store_unavailable&#96;, &#96;rate_limited&#96;, or the catch-all &#96;error&#96;, among others.</p></details>

一些信封将结构化的字段抬出 `message` ，这样脚本就可以在它们上分枝：一个 `server_error` 载着服务器的 `jsonRpcCode` (和 `jsonRpcData` 在发送时)，一个 `oauth_error` 载着授权服务器的 `oauthError` 和 `oauthErrorDescription` .

<details class="mcp-en"><summary>英文对照</summary><p>Some envelopes lift structured fields out of &#96;message&#96; so a script can branch on them: a &#96;server_error&#96; carries the server's &#96;jsonRpcCode&#96; (and &#96;jsonRpcData&#96; when sent), and an &#96;oauth_error&#96; carries the authorization server's &#96;oauthError&#96; and &#96;oauthErrorDescription&#96;.</p></details>

因为是一行，所以一个调用者可以用 `2>&1 | tail -1 | jq .error` 来解析。

<details class="mcp-en"><summary>英文对照</summary><p>Because it's one line, a caller can parse it with &#96;2&gt;&amp;1 | tail -1 | jq .error&#96;.</p></details>

A `tools/call` 返回 `isError: true` 仍然打印其载荷，但退出 `5` ，因此一个 `&&` 链条不会在失败的调用中进行。

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;tools/call&#96; that returns &#96;isError: true&#96; still prints its payload, but exits &#96;5&#96;, so an &#96;&amp;&amp;&#96; chain doesn't proceed on a failed call.</p></details>

## 脚本授权

默认情况下，CLI运行的回路与TUI相同 OAuth 流：它打开浏览器，并在本地主机的回路上等待一个CI任务无法完成的回路。 两面参数使得非互动运行具有可预测性：

<details class="mcp-en"><summary>英文对照</summary><p>By default the CLI runs the same loopback OAuth flow as the TUI: it opens a browser and waits on a localhost callback that a CI job can't complete. Two flags make non-interactive runs predictable:</p></details>

- `--stored-auth-only` :从不开始交互 OAuth 或步进，从不自动打开浏览器。 如果存在，使用共享商店的标志，否则会立即与 `auth_required` 失败。 这是中情局要的参数

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--stored-auth-only&#96;: never start interactive OAuth or step-up, and never auto-open a browser. Use tokens from the shared store if present, otherwise fail immediately with &#96;auth_required&#96;. This is the flag CI wants.</p></details>

- `--use-stored-auth` 复用网页端 Inspector 在本机获取的令牌。如果存有刷新令牌则先刷新。 以 URL 显示它的迹象，所以它需要 `--server-url` 。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--use-stored-auth&#96;: reuse a token that the web Inspector already obtained on this machine, refreshing it first when a refresh token is stored. It looks the token up by URL, so it requires &#96;--server-url&#96;.</p></details>

连TTY都没有和Stdin或stderr，的CLI 快速失败 `auth_required` 而不是挂15分钟在召回，没有人会完成。

<details class="mcp-en"><summary>英文对照</summary><p>Without either, and with no TTY on stdin or stderr, the CLI fails fast with &#96;auth_required&#96; rather than hanging for fifteen minutes on a callback nobody will complete.</p></details>

当一个登录的不端行为或服务器需要比无记名标志更多的标记时，还有三面参数可以帮助：

<details class="mcp-en"><summary>英文对照</summary><p>Three more flags help when a sign-in misbehaves or a server needs more than a bearer token:</p></details>

- `--oauth-debug` :在运行时打印每个 OAuth 步骤到stderr(受保护的资源和授权服务器元数据，客户端注册，授权URL，以及符号请求和响应)，每个请求和响应1 `[oauth]` 行，因此断开的一步是最后一个打印。 手提箱，代码，PCE验证器和客户秘密被重新编辑。 存储的符号仍然有效的运行不会产生 OAuth 请求;添加 `--relogin` 以追踪新登录。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--oauth-debug&#96;: print each OAuth step to stderr as it runs (protected-resource and authorization-server metadata, client registration, the authorization URL, and the token request and response), one &#96;[oauth]&#96; line per request and response, so the step that broke is the last one printed. Tokens, codes, PKCE verifiers and client secrets are redacted. A run whose stored token is still valid makes no OAuth requests; add &#96;--relogin&#96; to trace a fresh sign-in.</p></details>

- `--relogin` :删除此服务器存储 OAuth 连接前状态。 当有人发布取消端点广告时，它也会撤销授权服务器的拨款;加上 `--no-revoke` 以跳过这个。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--relogin&#96;: delete this server's stored OAuth state before connecting. It also revokes the grant at the authorization server when one advertises a revocation endpoint; add &#96;--no-revoke&#96; to skip that.</p></details>

- `--dpop` :发送者-约束服务器的代币与DPoP进行此运行，唯一可以开启的代币是ad-hoc `--server-url` (目录条目的 `oauth.dpop` )，这款代币是自己应用的。 它与 `--use-stored-auth` 被拒绝，它注入一个普通无记名符号;使用 `--stored-auth-only --dpop` 来呈现一个存储的有证明的符号。

[DPoP](https://datatracker.ietf.org/doc/html/rfc9449)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--dpop&#96;: sender-constrain the server's tokens with DPoP for this run, the only way to turn it on for an ad-hoc &#96;--server-url&#96; (a catalog entry's &#96;oauth.dpop&#96; applies on its own). It is refused with &#96;--use-stored-auth&#96;, which injects a plain bearer token; use &#96;--stored-auth-only --dpop&#96; to present a stored token with proofs instead.</p></details>

见全流授权，网易CLI交接，和 `--print-handoff` .

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>See Authorization for the full flow, the web-to-CLI handoff, and &#96;--print-handoff&#96;.</p></details>

## 食谱

### 校验 CI 中的服务器

*bash*

<pre v-pre><code>set -euo pipefail&#10;&#10;# Fail the build if the server can't be reached or doesn't expose the tool&#10;mcp-inspector --cli --config ./ci-servers.json --server my-server \&#10;  --stored-auth-only --method tools/list --format json \&#10;  | jq -e '.result.tools | map(.name) | index("get_weather")' &gt; /dev/null</code></pre>

### CI 门

这些参数将检查变成非零退出，每个都带有自己的代码，这样一份工作就可以分辨出失败：

<details class="mcp-en"><summary>英文对照</summary><p>These flags turn a check into a non-zero exit, each with its own code so a job can tell the failures apart:</p></details>

- `--strict` (附 `tools/list` ):报告工具-schema可移植性问题全文在stderr(路径、问题、建议固定)和出口 `6` ，如果有任何误差严重。 没有它， `tools/list` 只打印出一行数。 在 `--format json` 下，发现结果折叠到输出中作为 `schemaFindings` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--strict&#96; (with &#96;tools/list&#96;): reports tool-schema portability problems in full on stderr (path, issue, suggested fix) and exits &#96;6&#96; if any is error-severity. Without it, &#96;tools/list&#96; prints only a one-line count. Under &#96;--format json&#96; the findings are folded into the output as &#96;schemaFindings&#96;.</p></details>

- `--verify` 配合 `skills/list` 或 `skills/get` 使用，按 SEP-2640 检查一致性、摘要和文件头元数据。每个技能向标准输出写一份 JSON 报告。违规时退出码为 `7`，读取限制导致未检查完时为 `8`，列表为空时为 `13`。 `--skill-catalog-max-skills` 和 `--skill-catalog-max-bytes` 设定了这些界限。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--verify&#96; (with &#96;skills/list&#96; or &#96;skills/get&#96;): runs the SEP-2640 conformance, digest and frontmatter checks, writes one JSON report per skill on stdout, and exits &#96;7&#96; on a violation, &#96;8&#96; when the read bounds stopped it before every skill was checked, or &#96;13&#96; when &#96;skills/list&#96; returned no skills to check. &#96;--skill-catalog-max-skills&#96; and &#96;--skill-catalog-max-bytes&#96; set those bounds.</p></details>

- `--require-digests` (与 `--verify` ):退出 `9` 用于一种不发布摘要的技巧，而不是报告为不可验证，退出 `0` .

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--require-digests&#96; (with &#96;--verify&#96;): exits &#96;9&#96; for a skill that advertises no digests, instead of reporting it as unverifiable and exiting &#96;0&#96;.</p></details>

- `--load-max-error-rate` , `--load-max-p50` , `--load-max-p95` , `--load-max-p99` 和 `--load-min-throughput` (与 `--load` ):打印载荷运行摘要，然后在运行违反限制时退出 `10` . `--load-baseline` 与 `--load-max-regression` 运行比被拯救的运行更糟糕，同样如此。 见阈值和基准比较。

[负载测试](/mcp/zh/docs/2026-07-28/tools/inspector/load-testing)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;--load-max-error-rate&#96;, &#96;--load-max-p50&#96;, &#96;--load-max-p95&#96;, &#96;--load-max-p99&#96; and &#96;--load-min-throughput&#96; (with &#96;--load&#96;): print the load run's summary, then exit &#96;10&#96; when the run breaches the limit. &#96;--load-baseline&#96; with &#96;--load-max-regression&#96; does the same for a run worse than a saved one. See Thresholds and Comparing against a baseline.</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli &lt;server&gt; --method tools/list --strict &gt; /dev/null&#10;mcp-inspector --cli &lt;server&gt; --method skills/list --verify --require-digests&#10;mcp-inspector --cli &lt;server&gt; --method tools/call --tool-name get_weather --load --load-requests 200 --load-max-p99 500</code></pre>

### 故障等级处

*bash*

<pre v-pre><code>if out=$(mcp-inspector --cli "$URL" --transport http --method tools/list 2&gt;err.json); then&#10;  echo "$out"&#10;else&#10;  case $? in&#10;    3) echo "needs auth: run the web inspector once to sign in" ;;&#10;    4) echo "server unreachable" ;;&#10;    *) jq .error &lt; err.json ;;&#10;  esac&#10;fi</code></pre>

### 抽烟测试每个有UI的工具

*bash*

<pre v-pre><code>mcp-inspector --cli "$URL" --transport http --method tools/list --app-info \&#10;  | jq -r 'select(.hasApp) | .toolName'</code></pre>

### 不连接检查目录

*bash*

<pre v-pre><code>mcp-inspector --cli --catalog ~/.mcp-inspector/mcp.json --method servers/list&#10;mcp-inspector --cli --catalog ~/.mcp-inspector/mcp.json --method servers/show --server my-server</code></pre>

**警告**

`servers/show` 编辑包含密钥的字段( `env` 值，敏感头， OAuth 客户端机密)，但不会刷新嵌入服务器 `url` (用户信息或查询符)或 stdio `args` 中的证书。 将原始 URL 和 `detail` 字段视为敏感，然后粘贴成一个问题。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;servers/show&#96; redacts secret-bearing fields (&#96;env&#96; values, sensitive headers, OAuth client secrets), but it does not scrub credentials embedded in a server &#96;url&#96; (userinfo or query tokens) or in stdio &#96;args&#96;. Treat raw URL and &#96;detail&#96; fields as sensitive before pasting them into an issue.</p></details>

### 编辑目录

`servers/add` , `servers/edit` ，和 `servers/remove` 写目录时没有连接到任何东西。 他们通过与网络客户端服务器列表相同的代码，因此 `env` 价值和客户端秘密完全按照来自UI的代码在秘密商店中着陆，运行中的网络客户端会接应更改。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;servers/add&#96;, &#96;servers/edit&#96;, and &#96;servers/remove&#96; write the catalog without connecting to anything. They go through the same code as the web client's server list, so &#96;env&#96; values and client secrets land in the secret store exactly as they would from the UI, and a running web client picks up the change.</p></details>

*bash*

<pre v-pre><code># Add: the positional target or --server-url describes the entry, not a server to connect to&#10;mcp-inspector --cli node build/index.js -e API_KEY=secret --method servers/add --server my-server&#10;&#10;# Edit: change the target, -e, --cwd, --header, or --protocol-era, turn on --dpop, or rename it&#10;mcp-inspector --cli --method servers/edit --server my-server --rename my-renamed-server&#10;&#10;# Remove the entry and its stored secrets&#10;mcp-inspector --cli --method servers/remove --server my-renamed-server</code></pre>

只有可写目录( `--catalog` , `MCP_CATALOG_PATH` ，或默认)才能写; `--config` 被拒绝。 有了内幕秘密商店，提供 `-e` 值(和 `--rename` )的写法被拒绝，因为跑出时会失去秘密。

<details class="mcp-en"><summary>英文对照</summary><p>Only the writable catalog (&#96;--catalog&#96;, &#96;MCP_CATALOG_PATH&#96;, or the default) can be written; &#96;--config&#96; is refused. With an in-memory secret store, a write that supplies &#96;-e&#96; values (and a &#96;--rename&#96;) is refused, since the secrets would be lost when the run exits.</p></details>

## 代理

连接到远程 HTTP/SSE 服务器，尊重常规代理变量： `HTTPS_PROXY` / `HTTP_PROXY` (及其小写形式) 选择代理，并 `NO_PROXY` 免除主机。 否 Inspector - 需要特定参数，代理代理商被装入懒惰，因此运行时没有代理商支付任何费用。 网络客户端的后端也一样。

<details class="mcp-en"><summary>英文对照</summary><p>Connections to remote HTTP/SSE servers honor the conventional proxy variables: &#96;HTTPS_PROXY&#96; / &#96;HTTP_PROXY&#96; (and their lowercase forms) select the proxy and &#96;NO_PROXY&#96; exempts hosts. No Inspector-specific flag is needed, and the proxy agent is loaded lazily, so runs without a proxy pay nothing. The same applies to the web client's backend.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
