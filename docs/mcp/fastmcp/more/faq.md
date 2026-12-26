---
title: "常见问题"
editLink: false
prev: false
next: false
outline: 2
---

# 常见问题

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/more/faq.mdx) · [中文站对照](https://fastmcp.cn/more/faq)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>直接回答最常出现的问题关于 FastMCP 4，协议时代，和安装</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Direct answers to the questions that come up most often about FastMCP 4, the protocol eras, and installation</p></details>

## 需要我更改服务器代码吗 FastMCP 4?

<p v-pre>大多数服务器运行未受影响。 FastMCP 4 中的定义变化是它的引擎—— MCP Python SDK v2], FastMCP 几乎为您吸收了全部，包括从骆驼Case到蛇_case的全线重命名，它被连接，所以你现有的读数继续工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most servers run untouched. The defining change in FastMCP 4 is its engine — the MCP Python SDK v2 — and FastMCP absorbs nearly all of it for you, including the wire-wide rename from camelCase to snake_case, which is bridged so your existing reads keep working.</p></details>

<p v-pre>到达您的代码时，大部分在导入或调用时间时都会响亮的失败，而固定的装置是机械的： <code>McpError(ErrorData(...))</code> 变为 <code>McpError(code=..., message=...)</code> ，定制 <code>httpx</code> 交给传输的客户成为 <code>httpx2</code> , <code>ctx.sample()</code> 和 <code>ctx.list_roots()</code> 都不见了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most of what does reach your code fails loudly at import or call time, and the fix is mechanical: <code>McpError(ErrorData(...))</code> becomes <code>McpError(code=..., message=...)</code>, custom <code>httpx</code> clients handed to a transport become <code>httpx2</code>, and <code>ctx.sample()</code> and <code>ctx.list_roots()</code> are gone.</p></details>

<p v-pre>一个变化是沉默的，所以去寻找它：一个 <code>except httpx.ConnectError:</code> 围绕一个 FastMCP 的调用仍然导入，并且仍然进行类型检查，因为 <code>httpx</code> 通常仍然通过一些其他依赖性来安装——但 FastMCP 现在提出 <code>httpx2</code> 的例外，因此处理者只是停止匹配，你的倒置后永远不悄悄地运行。 Grep for <code>except httpx.</code> 并移动到 <code>httpx2</code> 。 从 FastMCP 升级到3，每张都覆盖，最后用一份核对表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One change is silent, so go looking for it: an <code>except httpx.ConnectError:</code> around a FastMCP call still imports and still type-checks, because <code>httpx</code> usually remains installed through some other dependency — but FastMCP now raises the <code>httpx2</code> exception, so the handler simply stops matching and your fallback quietly never runs. Grep for <code>except httpx.</code> and move those to <code>httpx2</code>. Upgrading from FastMCP 3 covers each one and ends with a checklist.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3)

## 为什么我的客户端会和之前不同的协议版本连接?

<p v-pre><code>fastmcp.Client</code> 默认为 <code>mode="auto"</code> ，截至 FastMCP 4，因此它谈判了双方说话的最新的时代，而不是把握手的定点。 超越流式HTTP或 stdio 到一个 FastMCP 服务器，表示无会话 <code>2026-07-28</code> 协议，其中 FastMCP 3在 <code>2025-11-25</code> 连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.Client</code> defaults to <code>mode="auto"</code> as of FastMCP 4, so it negotiates the newest era both sides speak rather than pinning the handshake. Over streamable HTTP or stdio to a FastMCP server that means the sessionless <code>2026-07-28</code> protocol, where FastMCP 3 connected at <code>2025-11-25</code>.</p></details>

<p v-pre>SSE是传输例外：它早于无会话时代，不能携带。 <code>mode="auto"</code> 客户承认SSE，并在不进行探险的情况下在握手时安顿下来，因此见 <code>2025-11-25</code> ，存在正确而不是谈判失败。 一个多服务器 <code>MCPConfigTransport</code> 解决了整个集合的一个时代：全现代后端谈判 <code>2026-07-28</code> ，而任何遗留后端将复合体和每个后端腿移动到握手时代。 固定模式应用到配置中的每个后端。 全现代配置遵循正常的现代语义;依赖握手时代服务器启动的采样或引引物的应用应当标注 <code>mode="legacy"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SSE is the transport exception: it predates the sessionless era and cannot carry it. Under <code>mode="auto"</code> the client recognizes SSE and settles on the handshake without probing, so seeing <code>2025-11-25</code> there is correct rather than a negotiation failure. A multi-server <code>MCPConfigTransport</code> resolves one era for the entire aggregate: all-modern backends negotiate <code>2026-07-28</code>, while any legacy backend moves the composite and every backend leg to the handshake era. Pinning a mode applies it to every backend in the configuration. All-modern configurations follow normal modern semantics; applications that rely on handshake-era server-initiated sampling or elicitation should pin <code>mode="legacy"</code>.</p></details>

<p v-pre>客户端探针 <code>server/discover</code> ，并在服务器回答时采用现代协议，回落到 <code>initialize</code> 手握任何不是现代同行正面证据的事物——所以混合的服务器群仍然连接。 用 <code>Client(url, mode="legacy")</code> 将旧行为压在每名客户身上。 见《议定书》谈判。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client probes <code>server/discover</code> and adopts the modern protocol when the server answers, falling back to the <code>initialize</code> handshake for anything that is not positive evidence of a modern peer — so a mixed fleet of servers still connects. Pin the old behavior per client with <code>Client(url, mode="legacy")</code>. See Protocol negotiation.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

## 两个协议时代是什么，我的服务器会说哪个?

<p v-pre>二者皆有为。 A FastMCP 4服务器支持握手修订 <code>2024-11-05</code> , <code>2025-03-26</code> , <code>2025-06-18</code> ，以及 <code>2025-11-25</code> ，加上现代 <code>2026-07-28</code> 协议。 它从一个部署和一个URL服务于所有它们，SDK每一次连接都会谈判——客户端选择，而不是服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both. A FastMCP 4 server supports the handshake revisions <code>2024-11-05</code>, <code>2025-03-26</code>, <code>2025-06-18</code>, and <code>2025-11-25</code>, plus the modern <code>2026-07-28</code> protocol. It serves all of them from one deployment and one URL, and the SDK negotiates per connection — the client picks, not the server.</p></details>

<p v-pre>*握手*时代( <code>2025-11-25</code> 和较早)打开了与 <code>initialize</code> 的每个连接，并举行会话，这让服务器有一个后通道，可以将请求推向下。 *现代*时代 ( <code>2026-07-28</code> )是无会话：客户端通过 <code>server/discover</code> 学习服务器提供的内容，每个请求都站立不动，没有后通道。 在工具内， <code>ctx.request_context.protocol_version</code> 告诉你当前调用的哪个时代到达;在客户端上， <code>client.protocol_version</code> 在连接后报告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The *handshake* era (<code>2025-11-25</code> and earlier) opens each connection with <code>initialize</code> and holds a session, which gives the server a back-channel it can push requests down. The *modern* era (<code>2026-07-28</code>) is sessionless: the client learns what the server offers through <code>server/discover</code>, every request stands alone, and there is no back-channel. Inside a tool, <code>ctx.request_context.protocol_version</code> tells you which era the current call arrived on; on the client, <code>client.protocol_version</code> reports it after connecting.</p></details>

<p v-pre>一个协议版本建立线条格式，而能力则描述某个特定服务器提供的可选操作。 因此 <code>server/discover</code> 或 <code>initialize</code> 返回的能力是客户端确定可用内容的权威方式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A protocol version establishes the wire format, while capabilities describe which optional operations a particular server provides. The capabilities returned by <code>server/discover</code> or <code>initialize</code> are therefore the authoritative way for a client to determine what is available.</p></details>

## FastMCP 4可以和老客户端和服务器交谈吗?

<p v-pre>是的，在两个方向，没有配置。 A FastMCP 4服务器回答握手时代客户端和同一过程的现代客户端：老客户端发送 <code>initialize</code> 并获得会话ID，现代客户端发现并保持无状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Yes, in both directions, with no configuration. A FastMCP 4 server answers a handshake-era client and a modern one from the same process: the old client sends <code>initialize</code> and gets a session id, the modern client discovers and stays stateless.</p></details>

<p v-pre>A FastMCP 4客户端同样对旧服务器感到高兴，因为 <code>mode="auto"</code> 在发现找不到现代同行时，会回到握手状态。 服务器启动能力的客户端处理器也都在那里——通过 <code>sampling_handler=</code> 或 <code>roots=</code> 完全如前地回答了遗留服务器的请求，这是现代客户端为了进行互操作所需要的。 参见客户抽样和客户根。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP 4 client is equally happy against an old server, because <code>mode="auto"</code> falls back to the handshake when discovery finds no modern peer. The client-side handlers for server-initiated capabilities are all still there too — passing <code>sampling_handler=</code> or <code>roots=</code> answers a legacy server's requests exactly as before, which is what a modern client needs in order to interoperate. See client sampling and client roots.</p></details>

[大模型采样](/mcp/fastmcp/clients/sampling) · [客户端根目录](/mcp/fastmcp/clients/roots)

## FastMCP 如何验证协议是否合规?.

<p v-pre>FastMCP 运行CI中的官方 MCP 符合套房，对抗一个被绑定的套房发行。 一种失败的情景，即发布 FastMCP 广告作为支持的功能，被视作回归。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP runs the official MCP conformance suite in CI against a pinned suite release. A failing scenario for a released capability that FastMCP advertises as supported is treated as a regression.</p></details>

[official MCP conformance suite](https://github.com/modelcontextprotocol/conformance)

<p v-pre>套房的 <code>all</code> 模式也锻炼草稿，待发，退役，以及故意不支持的能力，因此其原始通行证计数比 FastMCP 的支持合同要广泛。 已知的例外在 <code>expected-failures.yml</code> 中记录了其理由，新的上游情景是通过故意的套件版本更新而不是默默地改变CI而形成的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The suite's <code>all</code> mode also exercises draft, pending, retired, and deliberately unsupported capabilities, so its raw pass count is broader than FastMCP's support contract. Known exceptions are recorded in <code>expected-failures.yml</code> with their rationale, and new upstream scenarios arrive through deliberate suite-version updates rather than silently changing CI.</p></details>

[expected-failures.yml](https://github.com/PrefectHQ/fastmcp/blob/main/tests/conformance/expected-failures.yml)

## 我什么时候该打针 `mode="legacy"` ?

<p v-pre>当您的代码取决于握手生成的会话时，将其固定： <code>client.ping()</code> 和 <code>transport.get_session_id()</code> 没有现代的等效，因为一个无会话连接既没有活的回路连接到 ping，也没有一个 id 持有。 当服务器在发现时行为不当或者需要经典 <code>initialize</code> 结果对象时，它也是逃生舱。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pin it when your code depends on the session the handshake creates: <code>client.ping()</code> and <code>transport.get_session_id()</code> have no modern equivalent, since a sessionless connection has neither a live back-channel to ping nor an id to hold. It is also the escape hatch when a server misbehaves under discovery or you need the classic <code>initialize</code> result object.</p></details>

<p v-pre>不需要仅仅因为你注册了 <code>sampling_handler</code> , <code>roots=</code> ，或者 <code>elicitation_handler</code> ，就把它钉上。 这三个工具都不需要单独握手： <code>mode="auto"</code> 到达连接谈判的时代，在现代连接上，一个工具仍然可以通过守护模式来锻炼其中的任何一种——它手动返回一个 <code>InputRequiredResult</code> 嵌入请求， 和你已经注册的处理者回答它。 直接记录和引出这种模式;通过相同的机制采样是可行的，虽然直接从服务器调用LLM是那里推荐的路径，而不是它的往返。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You do not need to pin it just because you registered a <code>sampling_handler</code>, <code>roots=</code>, or an <code>elicitation_handler</code>. None of the three require the handshake on their own: <code>mode="auto"</code> reaches whichever era the connection negotiates, and on a modern connection a tool can still exercise any of them through the guard pattern — it manually returns an <code>InputRequiredResult</code> embedding the request, and the same handler you already registered answers it. Roots and elicitation document this pattern directly; sampling works through the identical mechanism, though calling an LLM directly from the server is the recommended path there rather than a round trip for it.</p></details>

[客户端根目录](/mcp/fastmcp/clients/roots) · [征询用户输入](/mcp/fastmcp/clients/elicitation) · [大模型采样](/mcp/fastmcp/clients/sampling)

<p v-pre>Pinning是每个客户端，而不是部署设置： <code>Client(url, mode="legacy")</code> . 交易也运行着另一条路——后台任务只有现代，所以遗留的客户端从不触发一个，而任务驱动的工具只是同步运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pinning is per client, not a deployment setting: <code>Client(url, mode="legacy")</code>. The trade runs the other way as well — background tasks are modern-only, so a legacy client never triggers one and a task-enabled tool simply runs synchronously.</p></details>

[客户端后台任务](/mcp/fastmcp/clients/tasks)

## 为什么我的 `ctx.sample()` 代码停止工作?

<p v-pre><code>ctx.sample()</code> 和 <code>ctx.sample_step()</code> 不属于 FastMCP 4. 在每个协议时代，呼吁要么提高 <code>AttributeError</code> , <code>FastMCP(sampling_handler=...)</code> 提高 <code>TypeError</code> 命名迁移。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.sample()</code> and <code>ctx.sample_step()</code> are not part of FastMCP 4. Calling either raises <code>AttributeError</code> on every protocol era, and <code>FastMCP(sampling_handler=...)</code> raises <code>TypeError</code> naming the migration.</p></details>

<p v-pre>抽样是服务器对客户端的* 请求*:服务器发送 <code>sampling/createMessage</code> ，并被屏蔽，直到一个回复回落到会话。 现代协议根本没有服务器对客户端请求方向，因此推举的形式无处可去。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sampling was a server-to-client *request*: the server sent <code>sampling/createMessage</code> and blocked until an answer came back down the session. The modern protocol has no server-to-client request direction at all, so the pushed form has nowhere to go.</p></details>

<p v-pre>问者以异形而生。 一个工具可以返回一个 <code>InputRequiredResult</code> ，携带一个 <code>CreateMessageRequest</code> ;客户端通过它已经注册的相同 <code>sampling_handler</code> 来回答它，你的工具随着完成再次运行。 使用调用者*的*模型时，就达到这个目的。 否则将生成置入您的服务器——持有一个提供者 API 键并直接拨打模型，这有副好处，即您的工具对每个客户端都表现相同，包括许多从未执行过抽样。 采样显示两者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The asking survives in a different shape. A tool can return an <code>InputRequiredResult</code> carrying a <code>CreateMessageRequest</code>; the client answers it through the same <code>sampling_handler</code> it already registers, and your tool runs again with the completion. Reach for that when using *the caller's* model is the point. Otherwise put generation in your server — hold a provider API key and call the model directly, which has the side benefit that your tool behaves identically for every client, including the many that never implemented sampling. Sampling shows both.</p></details>

[采样](/mcp/fastmcp/servers/sampling)

## `ctx.list_roots()` 发生了什么事?

<p v-pre>已删除，原因与采样相同： <code>roots/list</code> 是一个服务器对客户端的请求，现代协议没有频道发送一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Removed, for the same reason as sampling: <code>roots/list</code> was a server-to-client request, and the modern protocol has no channel to send one.</p></details>

<p v-pre>将您需要的路径作为普通工具参数。 代理已经知道它正在工作的目录，一个明确的论点可见于工具的模式中，而不是隐藏在协议的圆盘中。 当真要问调用者中途时，守护模式在它的 <code>input_requests</code> 地图中附带一个根请求，并同时引出， <code>fastmcp.Client</code> 从您已经配置的 <code>roots=</code> 中回答它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Take the paths you need as ordinary tool arguments. The agent already knows which directory it is working in, and an explicit argument is visible in the tool's schema instead of hidden in a protocol round-trip. When the caller genuinely has to be asked mid-run, the guard pattern carries a roots request in its <code>input_requests</code> map alongside elicitation, and <code>fastmcp.Client</code> answers it from the <code>roots=</code> you already configured.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

## `ctx.info()` 为什么在采样不合格时仍然有效?

<p v-pre>因为日志记录是一份通知* 采样是一份要求*。 通知是“ 火与遗忘”:您的服务器从已打开的响应流中发出，并且服务器上没有任何东西可以打开。 请求需要一个答案才能反向返回，这需要服务器能够到达的实时连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because logging is a *notification* and sampling was a *request*. A notification is fire-and-forget: your server emits it down the response stream the caller already opened, and nothing has to be held open on the server's behalf. A request needs an answer to come back the other way, which requires a live connection the server can reach into.</p></details>

<p v-pre>现代协议保存了每一个服务器通知—— <code>notifications/message</code> , <code>notifications/progress</code> ，以及列表更改的家族——并完全删除了服务器对客户端的请求方向。 因此 <code>ctx.info()</code> , <code>ctx.debug()</code> , <code>ctx.report_progress()</code> 在每个时代到达客户端的中调，而采样和根部没有时代不可知的形式，被丢弃。 抽样工作通过区分来充分发挥作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The modern protocol kept every server notification — <code>notifications/message</code>, <code>notifications/progress</code>, and the list-changed family — and removed the server-to-client request direction entirely. So <code>ctx.info()</code>, <code>ctx.debug()</code>, and <code>ctx.report_progress()</code> reach the client mid-call on every era, while sampling and roots have no era-agnostic form and were dropped. Sampling works through the distinction in full.</p></details>

[采样](/mcp/fastmcp/servers/sampling)

<p v-pre>可能从SDK中看到 <code>MCPDeprecationWarning</code> 关于日志记录能力从 <code>2026-07-28</code> 开始被弃用。 它是指能力申报，而不是通知，而且交付不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You may see an <code>MCPDeprecationWarning</code> from the SDK about the logging capability being deprecated as of <code>2026-07-28</code>. It refers to the capability declaration, not to the notification, and delivery is unaffected.</p></details>

## 为什么我不能再打 `client.set_logging_level()` 了?

<p v-pre>在现代连接上它产生的，因为 <code>logging/setLevel</code> 不在 <code>2026-07-28</code> 协议中。 方法要求服务器为会话的其余部分记住一个关卡，一个无会话的协议没有地方保存这个关卡。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On a modern connection it raises, because <code>logging/setLevel</code> is not in the <code>2026-07-28</code> protocol. The method asked the server to remember a level for the rest of the session, and a sessionless protocol has nowhere to keep that.</p></details>

<p v-pre>消息本身不受影响——服务器仍然会发送任何自己配置允许的。 在您 <code>log_handler</code> 的接收方过滤器，它看到每个消息的 <code>level</code> 字段。 见客户端日志。 在握手时代的连接( <code>Client(url, mode="legacy")</code> )上，这个调用和以前一样有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The messages themselves are unaffected — the server still sends whatever its own configuration allows. Filter on the receiving side in your <code>log_handler</code>, which sees each message's <code>level</code> field. See Client Logging. On a handshake-era connection (<code>Client(url, mode="legacy")</code>) the call works as before.</p></details>

[接收服务器日志](/mcp/fastmcp/clients/logging)

<p v-pre>接收侧过滤只缩小已经到达的。 一个设置 <code>FastMCP(client_log_level="error")</code> 的服务器在到达电线之前会将任何低于该阈值的物体放下，而现代客户端也不可能要求缺失的关卡——服务器操作员必须降低 <code>client_log_level</code> 才能将其发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Receiving-side filtering only narrows what already arrives. A server that sets <code>FastMCP(client_log_level="error")</code> drops anything below that threshold before it reaches the wire, and a modern client has no way to ask for the missing levels — the server operator has to lower <code>client_log_level</code> for them to be sent at all.</p></details>

## 现代协议的替代物是什么?

<p v-pre>护卫图案。 而不是缺乏中执行来问，一个工具* 返回* a <code>InputRequiredResult</code> 描述它需要什么。 该回合正常完成，客户端收集答案，它再次用附着的答案调用工具。 任何在回合之间携带的状态在到达电线之前被框架封存，所以客户端持有一个不透明的信号符，它不能读或伪造。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The guard pattern. Rather than pausing mid-execution to ask, a tool *returns* an <code>InputRequiredResult</code> describing what it needs. That round completes normally, the client collects the answer, and it calls the tool again with the answer attached. Any state you carry between rounds is sealed by the framework before it reaches the wire, so the client holds an opaque token it cannot read or forge.</p></details>

<p v-pre><code>ctx.elicit()</code> 仍然在握手时代的连接上工作，在现代的连接上提升，因此一个必须服务两个时代的服务器需要两个路径。 <code>fastmcp.Client</code> 驱动任意一个连接且你身边没有额外的线条。 见现代协议上的征询输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.elicit()</code> still works on handshake-era connections and raises on modern ones, so a server that must serve both eras needs both paths. <code>fastmcp.Client</code> drives whichever the connection negotiated with no extra wiring on your side. See Elicitation on the modern protocol.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

## 我中间的软件 `on_initialize` 为什么不挂钩?.

<p v-pre>因为现代协议没有 <code>initialize</code> 请求。 钩火在握手时代的连接上，从不在现代的连接上，自 <code>Client</code> 现在默认为 <code>mode="auto"</code> ，这就是针对 FastMCP 4服务器的常见案例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because the modern protocol has no <code>initialize</code> request. The hook fires on handshake-era connections and never on modern ones, and since <code>Client</code> now defaults to <code>mode="auto"</code>, that is the common case against a FastMCP 4 server.</p></details>

<p v-pre>每个进程一旦属于服务器生命周期，必须完成的工作。 亲切要求的工作，如authycheck属于 <code>on_request</code> 或特定的操作钩，两者都运行在每个时代——在现代连接 <code>on_request</code> 上看到 <code>server/discover</code> ，握手连接在其中看到 <code>initialize</code> . 见中间件件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Work that must happen once per process belongs in the server lifespan. Per-request work such as an auth check belongs in <code>on_request</code> or a specific operation hook, both of which run on every era — on a modern connection <code>on_request</code> sees <code>server/discover</code> where a handshake connection sees <code>initialize</code>. See Middleware.</p></details>

[生命周期](/mcp/fastmcp/servers/lifespan) · [中间件](/mcp/fastmcp/servers/middleware)

## 为什么我还不说下个工具里就有一个调用出现?

<p v-pre>在现代连接上，每个请求都是新的连接，所以 <code>ctx.set_state</code> 只活到写它时的调用持续时间。 同一代码一直持续到呼唤握手时代的连接，这就是为什么它似乎打破了客户谈判的时刻 <code>2026-07-28</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On a modern connection every request is a fresh connection, so <code>ctx.set_state</code> lives only for the duration of the call that wrote it. The same code persists state across calls on a handshake-era connection, which is why it appears to break the moment a client negotiates <code>2026-07-28</code>.</p></details>

<p v-pre>会话状态是持久的答案，遵循 MCP 自己决定将会话语义上移到应用程序中。 宣告一个 <code>UserSession</code> 参数和 FastMCP 注入一个按键给认证用户的存储状态桶，没有东西可以绕过。 宣告一个 <code>SessionId</code> 的论据，当一个用户需要几个独立的会话，而调用者薄荷一个代号带有 <code>create_session</code> ，并在每通调用上提供——登记 <code>mcp.add_provider(SessionProvider())</code> ，因为 <code>create_session</code> 在 <code>SessionProvider</code> 贡献之前是不存在的。 既存储服务器侧面，又存储了认证的调用者身份的密钥，因此一个把手在其他人的手中是惰性的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session state is the durable answer, following MCP's own decision to move session semantics up into the application. Declare a <code>UserSession</code> parameter and FastMCP injects one bucket of stored state keyed to the authenticated user, with nothing to pass around. Declare a <code>SessionId</code> argument when a single user needs several independent sessions, and the caller mints an id with <code>create_session</code> and supplies it on each call — register <code>mcp.add_provider(SessionProvider())</code> first, since <code>create_session</code> doesn't exist until a <code>SessionProvider</code> contributes it. Both store server-side and key to the authenticated caller's identity, so a handle is inert in anyone else's hands.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

<p v-pre>这种隔离来自认证，而不是身份证明。 在未经认证的服务器上，没有主键，所以每场会话都共享一个匿名的命名空间，一个 <code>SessionId</code> 成为无记名能力——持有它的人可以读写那个状态。 将未经认证的会话只作为单租户或可信赖的网络处理; <code>UserSession</code> 要求完全委托人来回避这个问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That isolation comes from authentication, not from the id. On an unauthenticated server there is no principal to key on, so every session shares one anonymous namespace and a <code>SessionId</code> becomes a bearer capability — anyone holding it can read and write that state. Treat unauthenticated sessions as single-tenant or trusted-network only; <code>UserSession</code> sidesteps the question by requiring an authenticated principal outright.</p></details>

## 我现在该怎么执行后台任务?

<p v-pre>同样的，加一个注册。 <code>@mcp.tool(task=True)</code> 仍然是作者表面， Docket 仍然运行着作品。 更改之处在下面：任务留下了核心 MCP spec，并返回为 <code>io.modelcontextprotocol/tasks</code> 扩展( SEP -2663], FastMCP 在可选的 <code>fastmcp-tasks</code> 包中执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same way, plus one registration. <code>@mcp.tool(task=True)</code> is still the authoring surface and Docket still runs the work. What changed is underneath: tasks left the core MCP spec and returned as the <code>io.modelcontextprotocol/tasks</code> extension (SEP-2663), which FastMCP implements in the optional <code>fastmcp-tasks</code> package.</p></details>

[Docket](https://github.com/chrisguidry/docket)

<p v-pre>安装 <code>fastmcp[tasks]</code> 并在您的服务器上注册扩展名。 A <code>task=True</code> 服务器上没有任务扩展的工具拒绝启动并命名固定，因此缺失的注册不可能是意外运送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install <code>fastmcp[tasks]</code> and register the extension on your server. A <code>task=True</code> tool on a server with no tasks extension refuses to start and names the fix, so a missing registration is impossible to ship by accident.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;&#10;@mcp.tool(task=True)&#10;async def slow_computation(duration: int) -&gt; str:&#10;    return "done"</code></pre>

<p v-pre>任务只属于现代：能力谈判通过 <code>2026-07-28</code> ，因此一个 <code>mode="legacy"</code> 客户端从不触发一个。 一个标记为 <code>task=True</code> (相当于 <code>mode="optional"</code> )的工具，然后只是同步运行。 设定 <code>TaskConfig(mode="required")</code> 的工具没有同步形式可以折返，因此调用失败时会出现缺失-需要的容量错误，而代之以。 见后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tasks are modern-only: the capability is negotiated over <code>2026-07-28</code>, so a <code>mode="legacy"</code> client never triggers one. A tool marked <code>task=True</code> (equivalently <code>mode="optional"</code>) then just runs synchronously. A tool that sets <code>TaskConfig(mode="required")</code> has no synchronous form to fall back to, so the call fails with a missing-required-capability error instead. See Background Tasks.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

## `import fastmcp` 我升级后停止工作

<p v-pre>这可以在从 FastMCP 3.2升级到 FastMCP 3.3或以后与 <code>pip</code> 升级到 <code>pip</code> 3.2或更早时发生。 快速修复是 <code>pip install --force-reinstall fastmcp</code> . 参见"扫荡""清廉的Reinstall倒置"的"问题"和"解释"为何发生。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This can happen when you upgrade to FastMCP 3.3 or later from FastMCP 3.2 or earlier with <code>pip</code>. The quick fix is <code>pip install --force-reinstall fastmcp</code>. See Troubleshooting for the clean-reinstall fallback and an explanation of why it happens.</p></details>

[安装与验证](/mcp/fastmcp/getting-started/installation)

## `fastmcp` 和 `fastmcp-slim` 有什么区别?

<p v-pre><code>fastmcp</code> 是全集发行。 安装它会给你一个完整的框架——服务器，客户端，CLI，以及共同的集成——并且是大多数用户的正确选择：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp</code> is the full distribution. Installing it gives you the complete framework — server, client, CLI, and the common integrations — and is the right choice for most users:</p></details>

`bash`

<pre v-pre><code>pip install fastmcp</code></pre>

<p v-pre><code>fastmcp-slim</code> 同一可导入的 <code>fastmcp</code> 包件，并有一套最低限度的必要依赖。 您通过额外选择选择您需要的棋子，这使得环境在您只使用框架的一部分时保持了倾斜：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp-slim</code> ships the same importable <code>fastmcp</code> package with a minimal set of required dependencies. You opt into the pieces you need through extras, which keeps environments lean when you only use part of the framework:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp-slim[client]"</code></pre>

<p v-pre>两种分布都暴露了相同的 <code>import fastmcp</code> ，所以无论安装哪个应用代码都是相同的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both distributions expose the same <code>import fastmcp</code>, so application code is identical regardless of which one you install.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
