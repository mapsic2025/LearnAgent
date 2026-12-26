---
title: "Inspector 中的新旧协议"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 中的新旧协议

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/protocol-eras.mdx)

> Protocol eras
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

Inspector 如何商谈遗产对现代 MCP ，如何在协议时代之间处理每个特性

<details class="mcp-en"><summary>英文对照</summary><p>How the Inspector negotiates legacy vs. modern MCP, and how every feature is handled between protocol eras</p></details>

2026-07-28 对 MCP 的修订对协议做了实质性修改。 因此 Inspector 将协议时代(legacy or modern，意为该修订之前或之前)视为一流，per-server设置，正交到传输：同一HTTP URL可以作为遗留服务器或现代服务器检查。 多个标签可以使用户界面和流量产生有意义的不同，取决于哪个时代生效。

<details class="mcp-en"><summary>英文对照</summary><p>The 2026-07-28 revision of MCP made substantial changes to the protocol. The Inspector therefore treats protocol era (legacy or modern, meaning before or as of that revision) as a first-class, per-server setting, orthogonal to the transport: the same HTTP URL can be inspected as a legacy server or as a modern one. Several tabs render meaningfully different UI and traffic depending on which era is in effect.</p></details>

## `Protocol Era` 设置

每个服务器都携带 `protocolEra` 个 `legacy` , `auto` ，或 `modern` 个。 在网络客户端中它生活在Server Setts中;在一个目录或配置文件中它是 `protocolEra` 字段;CLI和TUI从同一个文件读取，他们的 `--protocol-era <legacy|auto|modern>` 旗覆盖它进行单运行。

<details class="mcp-en"><summary>英文对照</summary><p>Each server carries a &#96;protocolEra&#96; of &#96;legacy&#96;, &#96;auto&#96;, or &#96;modern&#96;. In the web client it lives in Server Settings; in a catalog or config file it is the &#96;protocolEra&#96; field; the CLI and TUI read it from that same file, and their &#96;--protocol-era &lt;legacy|auto|modern&gt;&#96; flag overrides it for a single run.</p></details>

| 大纪元<br><small>Era</small> | Inspector 连接时的作为<br><small>What the Inspector does at connect</small> |
| --- | --- |
| `legacy` | 默认的。 平原 `initialize` ，完全没有探险。<br><small>The default. Plain initialize, no probing at all.</small> |
| `auto` | 探测 `server/discover` 先，在任何非现代结果上，倒回 `initialize` .<br><small>Probe server/discover first, and fall back to initialize on any non-modern outcome.</small> |
| `modern` | 平正 `2026-07-28` (中文(简体) ). 没有倒置，所以一个非现代服务器会大声故障。<br><small>Pin exactly 2026-07-28. No fallback, so a non-modern server fails loudly.</small> |

**说明**

为何 `legacy` 是默认，而不是 `auto` . 调试工具不能自动检测。 A `server/discover` 探测器对静静的遗产 stdio 服务器，它污染了你来此阅读的录音记录稿。 选择进入 `auto` 或 `modern` 是一种故意的行为，所以在协议标签中你看到的是您的服务器从一个客户端中会看到的你所配置的方式。

<details class="mcp-en"><summary>英文对照</summary><p>Why &#96;legacy&#96; is the default, and not &#96;auto&#96;. A debugging tool must not auto-probe. A &#96;server/discover&#96; probe stalls against silent legacy stdio servers, and it pollutes the recorded transcript you came here to read. Opting into &#96;auto&#96; or &#96;modern&#96; is a deliberate act, so what you see in the Protocol tab is what your server would have seen from a client behaving the way you configured.</p></details>

一旦连接，协议的时代将显示为协议标签上的消息头和连接信息中的徽章。 在现代连接上， `server/discover` 也提供 `capabilities` (包括 `extensions` \]), `instructions` ，以及 `supportedVersions` 的列表。 服务器的名称和版本在 `io.modelcontextprotocol/serverInfo` 下到达结果 `_meta` .

<details class="mcp-en"><summary>英文对照</summary><p>Once connected, the negotiated era is shown as a badge on the Protocol tab's Messages header and in Connection Info. On a modern connection, &#96;server/discover&#96; also supplies &#96;capabilities&#96; (including &#96;extensions&#96;), &#96;instructions&#96;, and the list of &#96;supportedVersions&#96;. The server's name and version arrive in the result &#96;_meta&#96; under &#96;io.modelcontextprotocol/serverInfo&#96;.</p></details>

![示意图](/mcp-images/inspector/settings-protocol-era.png)

## 在当地复制每个时代

下面每个部分结尾都有一个带有。.. 指针到JSON配置的Reproduce，用于其中一种可堆叠的测试服务器在 Inspector 寄存器中运出。 清除重播并构建测试服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Every section below ends with a Reproduce with ... pointer to a JSON config for one of the composable test servers shipped in the Inspector repository. Clone the repo and build the test servers:</p></details>

*bash*

<pre v-pre><code>git clone https://github.com/modelcontextprotocol/inspector&#10;cd inspector &amp;&amp; npm install &amp;&amp; npm run build&#10;cd clients/web &amp;&amp; npm run test-servers:build &amp;&amp; cd ../..</code></pre>

然后，从 repo 根开始，从配置一个区域名称开始启动服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Then, from the repo root, start a server from the config a section names:</p></details>

*bash*

<pre v-pre><code>node test-servers/build/server-composable.js --config test-servers/configs/&lt;name&gt;.json</code></pre>

服务器在stderr 上打印其 URL。 如果配置的端口已经使用，它会绑定下一个自由端口，所以使用打印的URL而不是假设端口。 在 Inspector 中添加该 URL作为服务器，并使用协议时代的区名。

<details class="mcp-en"><summary>英文对照</summary><p>The server prints its URL on stderr. If the config's port is already in use, it binds the next free port, so use the printed URL rather than assuming the port. Add that URL as a server in the Inspector, with the Protocol Era the section names.</p></details>

## 日志

#### 旧版协议

日志是会话范围。 客户端发送 `logging/setLevel` 次，服务器在剩余会话中以该级别或以上发出 `notifications/message` .

<details class="mcp-en"><summary>英文对照</summary><p>Logging is session-scoped. The client sends &#96;logging/setLevel&#96; once, and the server emits &#96;notifications/message&#96; at or above that level for the rest of the session.</p></details>

日志标签显示一个活动级别选择器和一个设置按钮。 选择一个关卡，单击 Set，以及随后的服务器日志流进入面板。

<details class="mcp-en"><summary>英文对照</summary><p>The Logs tab shows a Set Active Level selector plus a Set button. Choose a level, click Set, and subsequent server logs stream into the panel.</p></details>

与 `test-servers/configs/logging-legacy-http.json` 重现。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/logging-legacy-http.json&#96;.</p></details>

#### 现代协议

`logging/setLevel` 已无踪迹。 客户端选择每个请求，在每一个发出的请求上加盖 `_meta["io.modelcontextprotocol/logLevel"]` . 一个服务器 不得 为没有选择加入的请求发出 `notifications/message` .

<details class="mcp-en"><summary>英文对照</summary><p>&#96;logging/setLevel&#96; is gone. Instead the client opts in per request, by stamping &#96;_meta["io.modelcontextprotocol/logLevel"]&#96; on each outgoing request. A server MUST NOT emit &#96;notifications/message&#96; for a request that did not opt in.</p></details>

因此，日志标签显示每个请求控制中的日志级别。 选择一个关卡，然后每个请求都带有印章，可见于网络标签的请求体中。 处理请求运行时发出的日志，请求的SSE 响应流。

<details class="mcp-en"><summary>英文对照</summary><p>The Logs tab therefore shows a Log Level per Request control instead. Pick a level and every subsequent request carries the stamp, visible in the Network tab's request body. Logs emitted while handling a request ride that request's SSE response stream.</p></details>

设定控制为 Off，而 `logLevel` 键被完全省略，所以同一工具调用会生成任何日志。 沉默是正确的行为，不是虫子

<details class="mcp-en"><summary>英文对照</summary><p>Set the control to Off and the &#96;logLevel&#96; key is omitted entirely, so the same tool call produces no logs at all. That silence is correct behavior, not a bug.</p></details>

Inspector 是调试工具，每台服务器默认开启最详细的 `debug` 级别。可为指定服务器设置 `modernLogLevel: "off"`，默认不接收日志。

<details class="mcp-en"><summary>英文对照</summary><p>The per-server default is &#96;debug&#96; (opted in at the most verbose level, since the Inspector is a debugging tool); set &#96;modernLogLevel: "off"&#96; on a server to opt back out by default.</p></details>

与 `test-servers/configs/logging-modern-http.json` 重现。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/logging-modern-http.json&#96;.</p></details>

![示意图](/mcp-images/inspector/logs-legacy.png)

![示意图](/mcp-images/inspector/logs-modern.png)

## 资源订阅

#### 旧版协议

点击订阅资源发送 `resources/subscribe` . 订阅部分列出无溪流染色体的URI. 当资源变化时，服务器会发出 `notifications/resources/updated` ，并给订阅的瓷砖最后更新的时间盖章。

<details class="mcp-en"><summary>英文对照</summary><p>Clicking Subscribe on a resource sends &#96;resources/subscribe&#96;. The Subscriptions section lists the URI with no stream chrome. When the resource changes, the server emits &#96;notifications/resources/updated&#96; and the subscribed tile's last-updated time is stamped.</p></details>

重写与 `test-servers/configs/subscriptions-legacy-http.json` ，它也服务于一个 `update_resource` 工具，这样您就可以自己驱动通知的往返。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/subscriptions-legacy-http.json&#96;, which also serves an &#96;update_resource&#96; tool so you can drive the notification round-trip yourself.</p></details>

#### 现代协议

相同的订阅按钮代之以发送 `subscriptions/listen` ，其过滤器带有 `resourceSubscriptions` + `*ListChanged` 选择适用(如 `resourcesListChanged` )的任意一个。 服务器发送 `notifications/subscriptions/acknowledged` 时确认订阅。

<details class="mcp-en"><summary>英文对照</summary><p>The same Subscribe button instead sends &#96;subscriptions/listen&#96;, with a filter carrying &#96;resourceSubscriptions&#96; plus whichever &#96;*ListChanged&#96; opt-ins apply (such as &#96;resourcesListChanged&#96;). The subscription is confirmed when the server sends &#96;notifications/subscriptions/acknowledged&#96;.</p></details>

由于订阅目前是长寿的流而非会话旗，订阅部分在其头部中会增加一个流态徽章，从 `Connecting...` 移动到 `Listening` . 如果溪流下降，徽章显示 `Reconnecting...` ，而 Inspector 则重新发送 `subscriptions/listen` . 显示 `Stream ended` 一旦溪水永远关闭。 它显示 `Not acknowledged` 当服务器以简单的结果回答听觉，而从未发送确认; Inspector 在此情况下不重试。

<details class="mcp-en"><summary>英文对照</summary><p>Because the subscription is now a long-lived stream rather than a session flag, the Subscriptions section grows a stream-status badge in its header that moves from &#96;Connecting...&#96; to &#96;Listening&#96;. If the stream drops, the badge shows &#96;Reconnecting...&#96; while the Inspector re-sends &#96;subscriptions/listen&#96;. It shows &#96;Stream ended&#96; once the stream closes for good. It shows &#96;Not acknowledged&#96; when the server answers the listen with a plain result and never sends the acknowledgement; the Inspector does not retry in that case.</p></details>

与 `test-servers/configs/subscriptions-modern-http.json` 重现。 见 `Not acknowledged` 州，用 `test-servers/configs/subscriptions-never-acknowledged-http.json` . 服务器确认您第一次订阅，然后拒绝以后的每次收听，所以订阅第二次资源旅行的徽章。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/subscriptions-modern-http.json&#96;. To see the &#96;Not acknowledged&#96; state, use &#96;test-servers/configs/subscriptions-never-acknowledged-http.json&#96;. That server acknowledges your first subscription, then refuses every later listen, so subscribing to a second resource trips the badge.</p></details>

![示意图](/mcp-images/inspector/resources-subscriptions-modern.png)

## 任务

任务在协议时代之间变化最多，包括\_ Inspector 用户界面标签是门的\_.

<details class="mcp-en"><summary>英文对照</summary><p>Tasks change the most between protocol eras, including _how the Inspector UI tab is gated_.</p></details>

#### 旧版协议

任务标签在服务器发布广告时出现 `capabilities.tasks` . 运行一个工具，任务启用后运行，标签会列出它，由 `tasks/list` 居住，并使用 `tasks/get` 进行民意调查。 完成的载荷被屏蔽 `tasks/result` ，取消发送 `tasks/cancel` .

<details class="mcp-en"><summary>英文对照</summary><p>The Tasks tab appears when the server advertises &#96;capabilities.tasks&#96;. Run a tool with Run as task enabled and the tab lists it, populated by &#96;tasks/list&#96; and polled with &#96;tasks/get&#96;. The completed payload is fetched with a blocking &#96;tasks/result&#96;, and Cancel sends &#96;tasks/cancel&#96;.</p></details>

与 `test-servers/configs/tasks-legacy-http.json` 重现。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/tasks-legacy-http.json&#96;.</p></details>

#### 现代协议

任务是一个扩展( `io.modelcontextprotocol/tasks` , SEP -2663)，因此标签在服务器上被门封\_广告该扩展\_而不是 `capabilities.tasks` .

[SEP-2663 · 任务扩展](/mcp/zh/sep-2663)

<details class="mcp-en"><summary>英文对照</summary><p>Tasks are an extension (&#96;io.modelcontextprotocol/tasks&#96;, SEP-2663), so the tab is gated on the server _advertising that extension_ rather than on &#96;capabilities.tasks&#96;.</p></details>

现代连接上没有任务控制运行。 任务创建由服务器引导，因此服务器决定每个请求 `tools/call` 是否返回一个 `CreateTaskResult` ( `resultType: "task"` )，可见于协议和网络标签。 Inspector 民调 `tasks/get` ;没有 `tasks/list` ，所以刷新手柄重新打出客户已经知道的手柄。 完成的任务会将结果内含，没有屏蔽 `tasks/result` 调用。

<details class="mcp-en"><summary>英文对照</summary><p>There is no Run as task control on a modern connection. Task creation is server-directed, so the server decides per request whether &#96;tools/call&#96; returns a &#96;CreateTaskResult&#96; (&#96;resultType: "task"&#96;, visible in the Protocol and Network tabs). The Inspector polls &#96;tasks/get&#96; only; there is no &#96;tasks/list&#96;, so Refresh re-polls the handles the client already knows about. A completed task inlines its result, with no blocking &#96;tasks/result&#96; call.</p></details>

需要更多信息才能移动到 `input_required` ，并显示一个嵌入在待决请求模式中的提示(当请求等待时，网络客户端打开对话框)。 回答它发送 `tasks/update` 携带 `inputResponses` ，下一轮民调完成。

[向用户征询信息（Elicitation）](/mcp/zh/specification/2026-07-28/client/elicitation)

<details class="mcp-en"><summary>英文对照</summary><p>A task that needs more information moves to &#96;input_required&#96; and surfaces an embedded elicitation in the pending-request modal (the dialog the web client opens whenever a request is waiting on you). Answering it sends &#96;tasks/update&#96; carrying the &#96;inputResponses&#96;, and the next poll completes.</p></details>

与 `test-servers/configs/tasks-modern-http.json` (工具 `modern_task` 和 `modern_input_task` )重现。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/tasks-modern-http.json&#96; (tools &#96;modern_task&#96; and &#96;modern_input_task&#96;).</p></details>

![示意图](/mcp-images/inspector/tasks-legacy.png)

![示意图](/mcp-images/inspector/tasks-modern.png)

## 活动

The Events extension ( `io.modelcontextprotocol/events` , SEP -3415\] 仅存在于现代。 在现代连接到一个发布广告的服务器上，网络客户端会显示一个事件标签，用于列出事件类型，并通过民意调查，推或webhook签名。 TUI有一个事件面板，CLI和mcpdo提供 `events/*` 方法。 在遗留连接上， Inspector 发送不 `events/*` 请求，并显示不事件标签，即使服务器在 `initialize` 中声明扩展。

[事件扩展](/mcp/zh/extensions/events/overview)

<details class="mcp-en"><summary>英文对照</summary><p>The Events extension (&#96;io.modelcontextprotocol/events&#96;, SEP-3415) exists only on the modern era. On a modern connection to a server that advertises it, the web client shows an Events tab for listing event types and subscribing by poll, push or webhook. The TUI has an Events pane, and the CLI and mcpdo offer the &#96;events/*&#96; methods. On a legacy connection the Inspector sends no &#96;events/*&#96; request and shows no Events tab, even when the server declares the extension in &#96;initialize&#96;.</p></details>

与 `test-servers/configs/events-modern-http.json` 重现。 为了确认遗产行为，使用 `test-servers/configs/events-legacy-http.json` ，一个(不符合规定)广告事件：其 `get_event_stats` 工具报告 `legacyRequests: 0` 的遗产服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/events-modern-http.json&#96;. To confirm the legacy behavior, use &#96;test-servers/configs/events-legacy-http.json&#96;, a legacy server that (non-conformantly) advertises Events: its &#96;get_event_stats&#96; tool reports &#96;legacyRequests: 0&#96;.</p></details>

## 多轮工具结果(MRTR)

在现代，一个工具可以返回 `input_required` 而不是一个最终结果，嵌入一个引线，一个采样请求，或者一个 `roots/list` 请求。 客户端回答嵌入式请求，并在一个新鲜的 JSON-RPC id下重试 `tools/call` ，直到调用到达 `complete` .

[向用户征询信息（Elicitation）](/mcp/zh/specification/2026-07-28/client/elicitation) · [采样（Sampling）](/mcp/zh/specification/2026-07-28/client/sampling) · [根目录（Roots）](/mcp/zh/specification/2026-07-28/client/roots)

<details class="mcp-en"><summary>英文对照</summary><p>On the modern era a tool can return &#96;input_required&#96; instead of a final result, embedding an elicitation, a sampling request, or a &#96;roots/list&#96; request. The client answers that embedded request and retries the &#96;tools/call&#96; under a fresh JSON-RPC id until the call reaches &#96;complete&#96;.</p></details>

Inspector 手动驱动 MRTR，所以每回合暂停在待决请求模式，标记为 `input_required` ，以便您回答。 议定书将整个交换分为一个MRTR对话，而不是无关的通话。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector drives MRTR manually, so each round pauses at the pending-request modal, tagged &#96;input_required&#96;, for you to answer. The Protocol view groups the whole exchange as one MRTR conversation rather than as unrelated calls.</p></details>

`test-servers/configs/mrtr-showcase-http.json` 将每个形状捆绑在一个现代服务器中：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;test-servers/configs/mrtr-showcase-http.json&#96; bundles every shape in one modern server:</p></details>

| 工具<br><small>Tool</small> | 所练的<br><small>What it exercises</small> |
| --- | --- |
| `mrtr_confirm` | 单调圆。<br><small>A single elicitation round.</small> |
| `mrtr_two_step` | 两次诱导弹，线穿 `requestState` .<br><small>Two elicitation rounds, threaded through requestState.</small> |
| `mrtr_sample` | 嵌入式采样请求，路由到采样面板。<br><small>An embedded sampling request, routed to the Sampling panel.</small> |
| `mrtr_roots` | 嵌入式 `roots/list` ，从配置的根(没有模式)默默回答。<br><small>An embedded roots/list, answered silently from configured roots (no modal).</small> |
| `mrtr_edge` | A `inputRequests` - 仅圆，然后是 A `requestState` - 仅圆。<br><small>An inputRequests-only round, then a requestState-only round.</small> |
| `mrtr_empty` | 一引圆，然后以空结果完成(无 `content` ，无 `structuredContent` ).<br><small>One elicitation round, then completes with an empty result (no content, no structuredContent).</small> |
| `mrtr_loop` | 从未完成，所以客户端停止在其 `MRTR_MAX_ROUNDS` 限制。<br><small>Never completes, so the client stops at its MRTR_MAX_ROUNDS limit.</small> |

**说明**

服务器调用 `server.elicitInput` (测试服务器' `collect_elicitation` 预设)在 2026-07-28 连接上的错误的遗留模式，因为服务器对客户端的请求是不允许的。 MRTR是它的现代替代。

<details class="mcp-en"><summary>英文对照</summary><p>The legacy pattern of a server calling &#96;server.elicitInput&#96; (the test servers' &#96;collect_elicitation&#96; preset) errors on a 2026-07-28 connection, because server-to-client requests aren't allowed there. MRTR is its modern replacement.</p></details>

![示意图](/mcp-images/inspector/mrtr-pending-request.png)

![示意图](/mcp-images/inspector/mrtr-protocol-conversation.png)

## 工具：反射头和排除工具

SEP -2243让工具用 `x-mcp-header` 注释一个参数，请一个 Streamable HTTP 客户端将该参数的值映射到一个 `Mcp-Param-*` 请求头中。

[SEP-2243 · Streamable HTTP 请求头标准化](/mcp/zh/sep-2243)

<details class="mcp-en"><summary>英文对照</summary><p>SEP-2243 lets a tool annotate an argument with &#96;x-mcp-header&#96;, asking a Streamable HTTP client to mirror that argument's value into an &#96;Mcp-Param-*&#96; request header.</p></details>

Inspector 都显示在工具标签中合同的一半：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector surfaces both halves of that contract in the Tools tab:</p></details>

- 带有有效注释的工具在其细节面板中显示"Mirored request headers ( SEP -2243\])"部分，例如 `city -> Mcp-Param-City` .

<details class="mcp-en"><summary>英文对照</summary><p>- A tool with a valid annotation shows a "Mirrored request headers (SEP-2243)" section in its detail panel, for example &#96;city -&gt; Mcp-Param-City&#96;.</p></details>

- 若工具注解无效，例如请求头名称 `"Bad Header"` 因含空格而不符合 RFC 9110 的 token 要求，工具会在侧栏的 Excluded (SEP-2243) 下显示删除线。悬停可查看原因。 符合的客户端 必须 从 `tools/list` 中丢弃这样的工具; Inspector 显示您\_为什么\_它被丢弃而不是默默隐藏。

<details class="mcp-en"><summary>英文对照</summary><p>- A tool with an invalid annotation (say, a header name of &#96;"Bad Header"&#96;, where the space makes it an invalid RFC 9110 token) appears struck through in the sidebar under an "Excluded (SEP-2243)" divider, with the reason on hover. A conforming client MUST drop such a tool from &#96;tools/list&#96;; the Inspector shows you _why_ it was dropped instead of silently hiding it.</p></details>

与 `test-servers/configs/xmcpheader-modern-http.json` 重现。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/xmcpheader-modern-http.json&#96;.</p></details>

**说明**

在现代连接上， Inspector 将 `x-mcp-header` 论点反射成 `Mcp-Param-*` 头本身，在所有三个客户端中。 在网络客户端中，头部由 Inspector 的节点后端添加，后端发布上游请求，因此即使浏览器从未发送过头部，头部也到达服务器。

<details class="mcp-en"><summary>英文对照</summary><p>On a modern connection the Inspector mirrors &#96;x-mcp-header&#96; arguments into &#96;Mcp-Param-*&#96; headers itself, in all three clients. In the web client the headers are added by the Inspector's Node backend, which issues the upstream request, so they reach the server even though the browser never sends them.</p></details>

Mcp-Param-City头条，网络侧边栏确认带mcp-param-city的调用：波士顿。无效的\_header\_tool在排除( SEP -2243)的分割符下被击中通过。"

<details class="mcp-en"><summary>英文对照</summary><p>Mcp-Param-City header, and the Network sidebar confirms the call carried mcp-param-city: Boston. invalid_header_tool is struck through under the Excluded (SEP-2243) divider."&gt;</p></details>

![示意图](/mcp-images/inspector/tools-sep2243.png)

### `-32602` 错误面板

A `tools/call` 以 `-32602` 作为一个明显的错误面板，在任何一个时代：

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;tools/call&#96; that rejects with &#96;-32602&#96; renders as a distinct error panel, on either era:</p></details>

- 未知工具：当消息名称为工具时，服务器不列出。 重复使用调用服务器中任何缺失的名称 `tools/list` .

<details class="mcp-en"><summary>英文对照</summary><p>- Unknown Tool: when the message names a tool the server does not list. Reproduce by calling any name absent from the server's &#96;tools/list&#96;.</p></details>

- 无效参数：任何其他 `-32602` 。 重用上方配置中的 `trigger_invalid_params` 工具。

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid Parameters: any other &#96;-32602&#96;. Reproduce with the &#96;trigger_invalid_params&#96; tool in the config above.</p></details>

两人共享一个错误代码，因此 Inspector 读了消息，以告诉他们分开。 任何其他错误代码都成为通用失败。

<details class="mcp-en"><summary>英文对照</summary><p>The two share one error code, so the Inspector reads the message to tell them apart. Any other error code renders as a generic failure.</p></details>

## 网络和协议：标题和错误分类

现代将一组 `Mcp-*` HTTP 头目标准化，并引入了更丰富的 JSON-RPC 错误分类法( SEP -2243 / SEP -2575). 这两块监测标签将工作分为：

[SEP-2243 · Streamable HTTP 请求头标准化](/mcp/zh/sep-2243) · [SEP-2575 · 将 MCP 改为无状态协议](/mcp/zh/sep-2575)

<details class="mcp-en"><summary>英文对照</summary><p>The modern era standardizes a set of &#96;Mcp-*&#96; HTTP headers and introduces a richer JSON-RPC error taxonomy (SEP-2243 / SEP-2575). The two monitoring tabs divide the work:</p></details>

- 网络标签是 HTTP 视图：镜像 `Mcp-*` 头被突出显示并解码了监控值。

<details class="mcp-en"><summary>英文对照</summary><p>- The Network tab is the HTTP view: mirrored &#96;Mcp-*&#96; headers are highlighted and sentinel values decoded.</p></details>

- 协议标签是 JSON-RPC 视图：每个光谱错误明显而非通用失败。

<details class="mcp-en"><summary>英文对照</summary><p>- The Protocol tab is the JSON-RPC view: each spec error renders distinctly rather than as a generic failure.</p></details>

`test-servers/configs/modern-network-http.json` 服务于四个生成一个真实的HTTP状态+一个 JSON-RPC 错误体的工具，每个类一个：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;test-servers/configs/modern-network-http.json&#96; serves four tools that produce a real HTTP status plus a JSON-RPC error body, one per class:</p></details>

| 工具<br><small>Tool</small> | HTTP | JSON-RPC 代码<br><small>JSON-RPC code</small> | 含义<br><small>Meaning</small> |
| --- | --- | --- | --- |
| `trigger_header_mismatch` | `400` | `-32020` | 缺少或错误了所需的镜像头。<br><small>A required mirrored header was missing or wrong.</small> |
| `trigger_missing_capability` | `400` | `-32021` | 请求省略了服务器所需的客户端能力。<br><small>The request omitted a client capability the server requires.</small> |
| `trigger_unsupported_version` | `400` | `-32022` | 不支持的版本;支持的版本在 `data.supported` 中。<br><small>Unsupported version; supported versions in data.supported.</small> |
| `trigger_method_not_found` | `404` | `-32601` | 未找到方法。<br><small>Method not found.</small> |

![示意图](/mcp-images/inspector/network-modern-headers.png)

![示意图](/mcp-images/inspector/protocol-modern-error.png)

## 取消请求

在遗留连接上，取消飞行工具调用发送 `notifications/cancelled` . 在现代 Streamable HTTP 连接上， Inspector 代替关闭该请求自己的SSE响应流，即 2026-07-28 取消信号。 超过 stdio ，取消仍然是 `notifications/cancelled` .

<details class="mcp-en"><summary>英文对照</summary><p>On a legacy connection, cancelling an in-flight tool call sends &#96;notifications/cancelled&#96;. On a modern Streamable HTTP connection the Inspector instead closes that request's own SSE response stream, which is the 2026-07-28 cancellation signal. Over stdio, cancellation is still &#96;notifications/cancelled&#96;.</p></details>

重写与 `test-servers/configs/cancellation-modern-http.json` :运行 `slow_task` ，在几秒钟后点击取消，服务器的终端打印任务在停止前有多远。

<details class="mcp-en"><summary>英文对照</summary><p>Reproduce with &#96;test-servers/configs/cancellation-modern-http.json&#96;: run &#96;slow_task&#96;, click Cancel after a few seconds, and the server's terminal prints how far the task got before it stopped.</p></details>

## 会议

遗留 Streamable HTTP 连接可能携带服务器指定的会话id( `Mcp-Session-Id` )，客户端用HTTP `DELETE` 将它撕下来。 现代连接是无会话和每请求的：没有会话id的客户端SDK发送不 `DELETE` 到服务器，因此断开纯粹是局部的。

<details class="mcp-en"><summary>英文对照</summary><p>A legacy Streamable HTTP connection may carry a server-assigned session id (&#96;Mcp-Session-Id&#96;), which the client tears down with an HTTP &#96;DELETE&#96;. A modern connection is sessionless and per-request: with no session id the client SDK sends no &#96;DELETE&#96; to the server, so disconnect is purely local.</p></details>

遗留连接还打开了 `initialize` 之后的独立 `GET` 通知流，以携带不属于任何请求的通知。 服务器设置中仅存的“ 禁止通知流” 选项跳过该流，这样您就可以检查一个无法满足第二个同时请求的服务器。 现代连接从不打开流，所以选项不适用于它们。

<details class="mcp-en"><summary>英文对照</summary><p>A legacy connection also opens a standalone &#96;GET&#96; notification stream after &#96;initialize&#96;, to carry notifications that do not belong to any request. The legacy-only Suppress Notification Stream option in Server Settings skips that stream, so you can inspect a server that cannot serve a second concurrent request. Modern connections never open the stream, so the option does not apply to them.</p></details>

这对自己的测试服务器有实际影响。 每个请求构建的无状态现代处理器无法在调用之间保持状态，因此 `test-servers/configs/subscriptions-modern-http.json` 与其遗留的对应器不同，省略了一个 `update_resource` 工具：突变会运行在被丢弃的服务器实例上，并隐匿到下一个读取处。

<details class="mcp-en"><summary>英文对照</summary><p>This has a practical consequence for your own test servers. A stateless modern handler constructed per request cannot hold state between calls, which is why &#96;test-servers/configs/subscriptions-modern-http.json&#96;, unlike its legacy counterpart, omits an &#96;update_resource&#96; tool: the mutation would run against a throwaway server instance and be invisible to the next read.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
