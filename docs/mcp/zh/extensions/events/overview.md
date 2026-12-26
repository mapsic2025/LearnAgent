---
title: "事件扩展"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 事件扩展

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/events/overview.mdx)

> Events
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

订阅上游系统的事件，并在事件发生时作出反应

<details class="mcp-en"><summary>英文对照</summary><p>Subscribe to events in upstream systems and react when they happen</p></details>

ext-events profile 包含官方事件扩展的完整规范( `io.modelcontextprotocol/events` ). SEP -3415是Final，扩展在Beta. 任务和活动工作组维持这一机制。

[ext-events repository](https://github.com/modelcontextprotocol/ext-events) · [SEP-3415 · 事件扩展](/mcp/zh/sep-3415) · [任务与事件工作组章程](/mcp/zh/community/working-groups/tasks-events)

<details class="mcp-en"><summary>英文对照</summary><p>The ext-events repository contains the full specification for the official Events extension (&#96;io.modelcontextprotocol/events&#96;). SEP-3415 is Final, and the extension is in Beta. The Tasks and Events Working Group maintains it.</p></details>

#### modelcontextprotocol/ext-events

[参考链接](https://github.com/modelcontextprotocol/ext-events)

MCP 事件的全部规范和文件。

<details class="mcp-en"><summary>英文对照</summary><p>Full specification and documentation for MCP Events.</p></details>

MCP 是请求驱动的：用户或模型询问，以及服务器的答案。 代理越来越需要采取行动，处理在没有人要求时发生的事情，例如新的电子邮件、推动存放库或生产事件。 MCP 事件让客户端订阅这些上游事件，带有参数，并且发生时有代理端反应，即使没有用户在场。

<details class="mcp-en"><summary>英文对照</summary><p>MCP is request-driven: a user or a model asks, and a server answers. Agents increasingly need to act on things that happen when nobody is asking, such as a new email, a push to a repository or a production incident. MCP Events lets a client subscribe to these upstream events, with arguments, and have an agent react when they occur, even when no user is present.</p></details>

## 为何不提供现有通知?

MCP 已经存在 `notifications/resources/updated` 和 `list_changed` 家族等通知。 他们没有涵盖这个使用案例：

<details class="mcp-en"><summary>英文对照</summary><p>MCP already has notifications such as &#96;notifications/resources/updated&#96; and the &#96;list_changed&#96; family. They don't cover this use case:</p></details>

-没有参数或载荷。 一份通知说，铀转化物或清单有变化。 它不能表达"一个P1事件是为服务X而创建的"，因为没有订阅论据，没有载荷计划，也没有载荷。

<details class="mcp-en"><summary>英文对照</summary><p>- No parameters or payload. A notification says that a URI or a list changed. It can't express "a P1 incident was created for service X", because there are no subscription arguments, no payload schema and no payload.</p></details>

- 需要现场通话 通知只到达一个开放的 `subscriptions/listen` 流。 客户端没有连接什么都没有

<details class="mcp-en"><summary>英文对照</summary><p>- A live connection is required. Notifications arrive only on an open &#96;subscriptions/listen&#96; stream. A client that isn't connected receives nothing.</p></details>

-不恢复营业。 没有光标，因此断开时发生的任何事都会丢失，客户端无法得知它错过了任何东西。

<details class="mcp-en"><summary>英文对照</summary><p>- No resumption. There is no cursor, so anything that happens during a disconnect is lost, and the client can't tell that it missed anything.</p></details>

需要开展活动的部署也各不相同。 无服务器不能每个用户持有连接，NAT背后的客户端不能接收回调，成本敏感的客户端不应该进行民意调查。 因此，Events定义了三种送货模式，一个服务器选择了适合每个事件类型的模式。

<details class="mcp-en"><summary>英文对照</summary><p>The deployments that need events also differ. A serverless server can't hold a connection per subscriber, a client behind NAT can't receive a callback, and a cost-sensitive client shouldn't poll. That's why Events defines three delivery modes, and a server picks the ones that fit each event type.</p></details>

## 事件如何运作

1. 能力谈判。 服务器以 `server/discover` 的能力发布 `io.modelcontextprotocol/events` . 客户可以按要求申报同一识别码。

<details class="mcp-en"><summary>英文对照</summary><p>1. Capability negotiation. The server advertises &#96;io.modelcontextprotocol/events&#96; in its &#96;server/discover&#96; capabilities. The client may declare the same identifier in its per-request capabilities.</p></details>

2. Discovery. 客户端打调用 `events/list` . 每个事件类型都有 `name` ，用于订阅参数的 `inputSchema` ，用于它提供的数据的 `payloadSchema` ，以及它支持的 `delivery` 模式。

<details class="mcp-en"><summary>英文对照</summary><p>2. Discovery. The client calls &#96;events/list&#96;. Each event type has a &#96;name&#96;, an &#96;inputSchema&#96; for subscription arguments, a &#96;payloadSchema&#96; for the data it delivers, and the &#96;delivery&#96; modes it supports.</p></details>

3. Subscription. 客户端订阅事件名称和参数，使用事件类型列表中的一种模式。 A `null` 光标表示"从现在开始".

<details class="mcp-en"><summary>英文对照</summary><p>3. Subscription. The client subscribes with an event name and arguments, using one of the modes the event type lists. A &#96;null&#96; cursor means "start from now".</p></details>

4. Delivery. 每件事件都以事件形式出现： `{eventId, name, timestamp, data, cursor}` . 每次交付后客户端会存储光标。

<details class="mcp-en"><summary>英文对照</summary><p>4. Delivery. Each event arrives as an occurrence: &#96;&#123;eventId, name, timestamp, data, cursor&#125;&#96;. The client stores the cursor after each delivery.</p></details>

5. Resumption. 断开或重启后，客户端会用其存储的光标重新订阅。 如果服务器不能从该位置服务，它会说出 `truncated: true` ，所以客户端知道事件被跳过。

<details class="mcp-en"><summary>英文对照</summary><p>5. Resumption. After a disconnect or a restart, the client resubscribes with its stored cursor. If the server can't serve from that position, it says so with &#96;truncated: true&#96;, so the client knows that events were skipped.</p></details>

6. Reaction. 客户端SDK将每个事件交给代理运行时间，由代理运行时间决定如何反应，例如启动新的代理转折。

<details class="mcp-en"><summary>英文对照</summary><p>6. Reaction. The client SDK hands each event to the agent runtime, which decides how to react, for example by starting a new agent turn.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: events/list&#10;    Server--&gt;&gt;Client: event types (name, inputSchema, payloadSchema, delivery)&#10;&#10;    Client-&gt;&gt;Server: events/poll {name, arguments, cursor: null}&#10;    Server--&gt;&gt;Client: {events: [], cursor, nextPollMs}&#10;&#10;    Note over Client: Wait nextPollMs&#10;&#10;    Client-&gt;&gt;Server: events/poll {name, arguments, cursor}&#10;    Server--&gt;&gt;Client: {events: [occurrence], cursor, nextPollMs}&#10;&#10;    Note over Client: Hand the event to the agent runtime</code></pre>

## 交付模式

三种模式中没有一个是强制性的。 一个事件类型列出了其中任何非空子集，客户端SDK选择它可以使用的子集。

<details class="mcp-en"><summary>英文对照</summary><p>None of the three modes is mandatory. An event type lists any non-empty subset of them, and the client SDK picks one it can use.</p></details>

| 模式<br><small>Mode</small> | 方法<br><small>Method</small> | 工作原理<br><small>How it works</small> | 适合你，你喜欢吗?<br><small>Good fit for</small> |
| --- | --- | --- | --- |
| 投球时<br><small>Poll</small> | `events/poll` | 客户端在服务器推荐的间隔时请求新事件。 服务器没有每个客户端状态。<br><small>The client asks for new events at the interval the server recommends. The server holds no per-client state.</small> | 无状态和服务器，简单的客户端<br><small>Stateless and serverless servers, simple clients</small> |
| 推开<br><small>Push</small> | `events/stream` | 客户端持有一个长寿请求打开，服务器将上面的事件作为通知传送。<br><small>The client holds a long-lived request open, and the server delivers events on it as notifications.</small> | 本地 ( stdio ) 服务器，保持连接的客户端<br><small>Local (stdio) servers, clients that stay connected</small> |
| 网络呼号<br><small>Webhook</small> | `events/subscribe` | 客户端注册了一个 `https` 回调URL，服务器POSTs在可更新的TTL下向它签署了事件。<br><small>The client registers an https callback URL, and the server POSTs signed events to it under a renewable TTL.</small> | 远程服务器，无法连接的客户端<br><small>Remote servers, clients that can&#x27;t hold a connection</small> |

SDKs一般更喜欢当客户端有回调点时，然后推，然后投票。 客户端可以推翻每个订阅的选择。

<details class="mcp-en"><summary>英文对照</summary><p>SDKs typically prefer webhook when the client has a callback endpoint, then push, then poll. A client can override the choice per subscription.</p></details>

## 何时使用事件

事件很适合，因为你的使用案件涉及：

<details class="mcp-en"><summary>英文对照</summary><p>Events are a good fit when your use case involves:</p></details>

反应到上游活动。 新消息，寄存器推，支付，事件或日历更改，一个代理应当执行。

<details class="mcp-en"><summary>英文对照</summary><p>Reacting to upstream activity. New messages, repository pushes, payments, incidents or calendar changes that an agent should act on.</p></details>

无人代理 正在运行的背景代理，当没有用户在场，需要被一些事情唤醒。

<details class="mcp-en"><summary>英文对照</summary><p>Unattended agents. Background agents that run when no user is present and need to be woken by something happening.</p></details>

过滤流。 订阅会用参数缩小大流，如"服务X的P1事件"或"来自这个发送者的电子邮件".

<details class="mcp-en"><summary>英文对照</summary><p>Filtered streams. Subscriptions that narrow a large stream with arguments, such as "P1 incidents for service X" or "email from this sender".</p></details>

如果客户端正在等待一个长期运行的结果，它会自己开始，则使用Tasks来代替。

[任务扩展](/mcp/zh/extensions/tasks/overview)

<details class="mcp-en"><summary>英文对照</summary><p>If the client is waiting for the result of a long-running operation it started itself, use Tasks instead.</p></details>

## 电路和交货担保

光标是不透明的，服务器在事件流中定义的位置。 当上游持久且客户端从最后一个光标恢复时，它们就立即交付。

<details class="mcp-en"><summary>英文对照</summary><p>Cursors are opaque, server-defined positions in the event stream. They make delivery at-least-once when the upstream is durable and the client resumes from its last cursor.</p></details>

- 重播是每个事件类型的可选的。 服务器返回 `cursor: null` 对于一个没有可地址历史的事件类型。 然后客户端总是从现在开始，并接受一个空白期间的事件是无法恢复的。

<details class="mcp-en"><summary>英文对照</summary><p>- Replay is optional per event type. A server returns &#96;cursor: null&#96; for an event type that has no addressable history. The client then always starts from now, and accepts that events during a gap can't be recovered.</p></details>

- 重播的线条。 一个客户端可以用一个 Stale 光标通过 `maxAgeMs` ，这样一个已经下线一周的主持人最多可以得到，比如说最后五分钟。

<details class="mcp-en"><summary>英文对照</summary><p>- Bounded replay. A client can pass &#96;maxAgeMs&#96; with a stale cursor, so that a host that was offline for a week gets at most, say, the last five minutes.</p></details>

- 重复 - 重复 - Dreduction. `eventId` 对于上游事件来说是稳定的，因此客户端可以在订阅内丢弃重复。

<details class="mcp-en"><summary>英文对照</summary><p>- Deduplication. &#96;eventId&#96; is stable for an upstream event, so a client can discard duplicates within a subscription.</p></details>

- 点菜 投票和推送活动以在订阅范围内。 Webhook订购是最佳的，和 `timestamp` 的现场订单事件。

<details class="mcp-en"><summary>英文对照</summary><p>- Ordering. Poll and push deliver events in order within a subscription. Webhook ordering is best-effort, and the &#96;timestamp&#96; field orders events.</p></details>

客户端拥有订阅列表。 没有服务器方法可以列出它们，客户端可以随时重建服务器侧状态。

<details class="mcp-en"><summary>英文对照</summary><p>The client owns its list of subscriptions. There is no server method that lists them, and the client can rebuild server-side state at any time.</p></details>

## 安全模型

- 载荷是不信任的数据 事件载荷来自外部系统，可以携带即时注射。 把它们当作工具结果，在它们到达模型之前，把它们消毒或沙盒。

<details class="mcp-en"><summary>英文对照</summary><p>- Payloads are untrusted data. Event payloads come from external systems and can carry prompt injection. Treat them like tool results, and sanitize or sandbox them before they reach a model.</p></details>

- 最小载荷。 服务器应发送足够的信息，以识别和区分一个事件，如发送者，主题和ID，让客户端用工具获取全部内容。

<details class="mcp-en"><summary>英文对照</summary><p>- Minimal payloads. Servers should send enough to identify and triage an event, such as a sender, subject and ID, and let the client fetch full content with tools.</p></details>

- 授权在每一个步骤。 服务器在订阅时检查权限，在交付时重新检查，如果访问被取消，则终止订阅。 接收事件从不授权代理行事：其后续工具调用通过正常 MCP 授权。

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization at every step. The server checks permission at subscribe time, re-checks at delivery time, and terminates the subscription if access is revoked. Receiving an event never authorizes the agent to act: its follow-up tool calls go through normal MCP authorization.</p></details>

- 韦伯克硬化。 交付品与标准Webhooks HMAC签名签名。 回调URL必须是 `https` ，服务器在交付给它之前验证一个端点，它验证目的地IP以防止SSF.

[Standard Webhooks](https://www.standardwebhooks.com/)

<details class="mcp-en"><summary>英文对照</summary><p>- Webhook hardening. Deliveries are signed with Standard Webhooks HMAC signatures. Callback URLs must be &#96;https&#96;, the server verifies an endpoint before it delivers to it, and it validates destination IPs to prevent SSRF.</p></details>

## 执行指南

### MCP 客户

#### 宣布支持

将扩展包含在您发送的每个请求能力中：

<details class="mcp-en"><summary>英文对照</summary><p>Include the extension in the per-request capabilities you send:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "params": {&#10;    // Other fields...&#10;    "_meta": {&#10;      "io.modelcontextprotocol/clientCapabilities": {&#10;        "extensions": {&#10;          "io.modelcontextprotocol/events": {},&#10;        },&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

不要将 `events/*` 请求发送到一个尚未发布扩展广告的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Don't send &#96;events/*&#96; requests to a server that hasn't advertised the extension.</p></details>

#### 发现和订阅

调用 `events/list` ，验证对每种事件类型 `inputSchema` 的订阅参数，并从它的 `delivery` 列表中选择一个发送模式。

<details class="mcp-en"><summary>英文对照</summary><p>Call &#96;events/list&#96;, validate subscription arguments against each event type's &#96;inputSchema&#96;, and pick a delivery mode from its &#96;delivery&#96; list.</p></details>

#### 持久性光标

持久地存储每个订阅的最新光标，并在重启后恢复。 将 `truncated: true` 视为可能的差距，如果有关系，则用工具重新读取权威状态。

<details class="mcp-en"><summary>英文对照</summary><p>Store the latest cursor for each subscription durably, and resume from it after a restart. Treat &#96;truncated: true&#96; as a possible gap, and re-read authoritative state with tools if it matters.</p></details>

#### 安全地交付活动

被 `eventId` 复制，并将载荷作为不信任物处理，然后将其传递给模型。

<details class="mcp-en"><summary>英文对照</summary><p>Deduplicate by &#96;eventId&#96;, and treat payloads as untrusted before passing them to a model.</p></details>

### MCP 服务器

#### 广告支持

将扩展包含在您的 `server/discover` 能力中。 发送 `notifications/events/list_changed` 时设置 `listChanged` :

<details class="mcp-en"><summary>英文对照</summary><p>Include the extension in your &#96;server/discover&#96; capabilities. Set &#96;listChanged&#96; if you send &#96;notifications/events/list_changed&#96;:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "result": {&#10;    // Other fields...&#10;    "capabilities": {&#10;      "extensions": {&#10;        "io.modelcontextprotocol/events": {&#10;          "listChanged": true,&#10;        },&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

#### 描述事件类型

返回每个事件类型 `events/list` ，并带有 `inputSchema` , `payloadSchema` ，并支援 `delivery` 模式。 以添加剂的方式演化出计划，并在新事件名称下发布突破更改。

<details class="mcp-en"><summary>英文对照</summary><p>Return each event type from &#96;events/list&#96; with its &#96;inputSchema&#96;, &#96;payloadSchema&#96; and supported &#96;delivery&#96; modes. Evolve schemas additively, and publish a breaking change under a new event name.</p></details>

#### 使用上游标识符

使用上游系统的稳定事件ID作为 `eventId` ，并将光标中的上游位置编码，使客户端可以恢复和去除。

<details class="mcp-en"><summary>英文对照</summary><p>Use the upstream system's stable event ID as &#96;eventId&#96;, and encode the upstream position in the cursor, so that clients can resume and deduplicate.</p></details>

#### 检查授权

验证主机是否可订阅给定的参数，并在访问被取消时终止订阅。

<details class="mcp-en"><summary>英文对照</summary><p>Verify that the principal may subscribe with the given arguments, and terminate subscriptions when access is revoked.</p></details>

## 客户支持

**说明**

MCP 事件是核心 MCP 规范的扩展。 它需要修改协议 `2026-07-28` 或稍后。

[core MCP specification](https://modelcontextprotocol.io/specification/latest)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Events is an extension to the core MCP specification. It requires protocol revision &#96;2026-07-28&#96; or later.</p></details>

跨客户扩展支持请参见客户端矩阵。 事件需要客户端和服务器都明确选择进入。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>See the client matrix for extension support across clients. Events requires explicit opt-in from both client and server.</p></details>

## 规范

事件扩展名在ext-events仓库中指定。 它使用标准 MCP 扩展谈判机制。 关于设计原理，见 SEP -3415.

[ext-events repository](https://github.com/modelcontextprotocol/ext-events) · [扩展概览](/mcp/zh/extensions/overview) · [SEP-3415 · 事件扩展](/mcp/zh/sep-3415)

<details class="mcp-en"><summary>英文对照</summary><p>The Events extension is specified in the ext-events repository. It uses the standard MCP extension negotiation mechanism. For the design rationale, see SEP-3415.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
