import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"事件","description":"","frontmatter":{"title":"事件","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/events.md","filePath":"mcp/fastmcp/servers/events.md"}'),n={name:"mcp/fastmcp/servers/events.md"};function r(d,e,c,i,l,p){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="事件" tabindex="-1">事件 <a class="header-anchor" href="#事件" aria-label="Permalink to &quot;事件&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/events.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>告诉客户端发生了什么，让他们订阅您服务器声明的事件类型。</p><details class="mcp-en"><summary>英文对照</summary><p>Tell clients that something happened, by letting them subscribe to event types your server declares.</p></details><p><strong>警告</strong></p><p>事件是实验性的。 他们作为 <code>fastmcp-events</code> 号包船，你用 <code>events</code> 号额外( <code>pip install &quot;fastmcp[events]&quot;</code> )安装。 本页上的名称和签名可以在任何发行时更改，而无需折价期，而规范及其客户结算。</p><details class="mcp-en"><summary>英文对照</summary><p>Events are experimental. They ship as the <code>fastmcp-events</code> package, which you install with the <code>events</code> extra (<code>pip install &quot;fastmcp[events]&quot;</code>). Names and signatures on this page may change in any release, without a deprecation period, while the specification and its clients settle.</p></details><p>事件过去生活 <code>fastmcp.experimental.events</code> . 该模块已消失; 导入自 <code>fastmcp_events</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>Events used to live at <code>fastmcp.experimental.events</code>. That module is gone; import from <code>fastmcp_events</code> instead.</p></details><p>当客户端称它为工具时，工具会运行。 事件走向另一条路：警报火灾，建筑完成或记录在某处写下，不在请求中间的客户端应该知道。 MCP 事件扩展( SEP -3415])允许服务器声明事件类型，并允许客户端订阅它们。</p><details class="mcp-en"><summary>英文对照</summary><p>A tool runs when a client calls it. Events go the other way: an alert fires, a build finishes or a record is written somewhere, and a client that isn&#39;t in the middle of a request should find out. The MCP Events extension (SEP-3415) lets a server declare event types and lets clients subscribe to them.</p></details><p><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3415" target="_blank" rel="noreferrer">SEP-3415</a></p><p>客户端选择三种方式之一来接收订阅活动。 民意测验的发布， 推送可以打开一个请求，服务器可以随时间推送每个事件。 有了webhook的传送，它会给你的服务器一个URL，然后消失，你的服务器将在那里的每个事件POST，签名。 您声明一个事件类型一次，并且 FastMCP 在服务器支持的每一种模式中服务它。 默认情况下，投出和推出会启动;一旦配置，网络便启动。</p><details class="mcp-en"><summary>英文对照</summary><p>A client picks one of three ways to receive a subscription&#39;s events. With poll delivery it asks &quot;what happened since this cursor?&quot; on an interval. With push delivery it holds one request open and your server writes each event to it as it happens. With webhook delivery it gives your server a URL and goes away, and your server POSTs each event there, signed. You declare an event type once and FastMCP serves it in every mode the server supports. Poll and push are on by default; webhooks are on once you configure them.</p></details><h2 id="声明事件类型" tabindex="-1">声明事件类型 <a class="header-anchor" href="#声明事件类型" aria-label="Permalink to &quot;声明事件类型&quot;">​</a></h2><p>事件类型是其载荷的 Pydantic 型号，注册号为 <code>@events.event()</code> . 该模型的域成为载荷的图案客户所见，其docstring成为描述。</p><details class="mcp-en"><summary>英文对照</summary><p>An event type is a Pydantic model of its payload, registered with <code>@events.event()</code>. The model&#39;s fields become the payload schema clients see, and its docstring becomes the description.</p></details><p>一个模型也可以有一个 <code>for_subscription</code> 方法，它决定每个事件一个订阅收到什么。 它的关键词参数是客户端所订阅的参数。 FastMCP 从它们中构建事件类型的输入计划，同样的方式从工具的参数中构建工具的输入计划，因此需要一个没有默认的参数，在交付任何内容之前拒绝一个未知或无效的参数的订阅。 方法返回事件来交付，一个更改的复制来传递，或者 <code>None</code> 跳过。</p><details class="mcp-en"><summary>英文对照</summary><p>A model can also have a <code>for_subscription</code> method, which decides what one subscription receives of each event. Its keyword parameters are the arguments a client subscribes with. FastMCP builds the event type&#39;s input schema from them, the same way it builds a tool&#39;s input schema from the tool&#39;s parameters, so a parameter without a default is required and a subscription with an unknown or invalid argument is rejected before anything is delivered. The method returns the event to deliver it, a changed copy to deliver that instead, or <code>None</code> to skip it.</p></details><p><code>python</code></p><pre><code>from __future__ import annotations

from typing import Literal

from pydantic import BaseModel

from fastmcp import FastMCP
from fastmcp_events import EventsExtension

mcp = FastMCP(&quot;Alerts&quot;)
events = EventsExtension()
mcp.add_extension(events)


@events.event(&quot;alert.fired&quot;)
class AlertFired(BaseModel):
    &quot;&quot;&quot;An alert fired.&quot;&quot;&quot;

    project: str
    severity: Literal[&quot;low&quot;, &quot;high&quot;]
    message: str | None

    def for_subscription(
        self,
        project: str | None = None,
        severity: Literal[&quot;low&quot;, &quot;high&quot;] | None = None,
        include_message: bool = True,
    ) -&gt; AlertFired | None:
        if project is not None and self.project != project:
            return None
        if severity is not None and self.severity != severity:
            return None
        if not include_message:
            return self.model_copy(update={&quot;message&quot;: None})
        return self</code></pre><p>与 <code>{&quot;project&quot;: &quot;api&quot;}</code> 订阅的客户端只收到该项目的提示。 也通过 <code>&quot;include_message&quot;: false</code> 的用户接收到它们时没有留言，而其他订阅者仍然收到消息。</p><details class="mcp-en"><summary>英文对照</summary><p>A client that subscribes with <code>{&quot;project&quot;: &quot;api&quot;}</code> receives only that project&#39;s alerts. One that also passes <code>&quot;include_message&quot;: false</code> receives them without the message, while other subscriptions still get the message.</p></details><p>FastMCP 呼 <code>for_subscription</code> ，每场活动及每场订阅，在交付时一次。 每个调用都有自己的活动副本，所以你所做的更改只达到订阅。 服务器上没有关于订阅的存储，而订阅跳过的事件仍然会向前移动光标。 保持方法快速，不出现I/O;它必须是平庸的方法，而不是 <code>async</code> . 一个没有 <code>for_subscription</code> 的模型不需要任何论证，每个订阅者都会收到每个事件不变。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP calls <code>for_subscription</code> once for each event and each subscription, at the moment it delivers. Each call gets its own copy of the event, so a change you make reaches only that subscription. Nothing about a subscription is stored on the server for this, and an event a subscription skips still moves its cursor forward. Keep the method fast and free of I/O; it must be a plain method, not <code>async</code>. A model without <code>for_subscription</code> takes no arguments, and every subscriber receives every event unchanged.</p></details><h2 id="事发地" tabindex="-1">事发地 <a class="header-anchor" href="#事发地" aria-label="Permalink to &quot;事发地&quot;">​</a></h2><p>事件发生在一些上游系统，你如何把它们带入你的服务器取决于上游提供什么。</p><details class="mcp-en"><summary>英文对照</summary><p>Events happen in some upstream system, and how you get them into your server depends on what that upstream offers.</p></details><p>当上游只推，如火花，消息队列或网络hook发送者所推时，你听它，为每个事件拨打 <code>events.emit()</code> . 消息传到事件日志中，每个订阅都从日志中读出。</p><details class="mcp-en"><summary>英文对照</summary><p>When the upstream only pushes, as a firehose, a message queue or a webhook sender does, you listen to it and call <code>events.emit()</code> for each event. Emitted events go into an event log, and every subscription reads from that log.</p></details><p>当上游保存一个历史，您可以从一个位置读取，例如数据库表，历史 API 或可重播的流，您可以让事件类型成为阅读器。 每次民调都直接从上游读到客户端的光标，你的服务器则一无所有。</p><details class="mcp-en"><summary>英文对照</summary><p>When the upstream keeps a history you can read from a position, such as a database table, a history API or a replayable stream, you can give the event type a reader instead. Each poll then reads straight from the upstream at the client&#39;s cursor, and your server keeps nothing.</p></details><h3 id="听外头的流" tabindex="-1">听外头的流 <a class="header-anchor" href="#听外头的流" aria-label="Permalink to &quot;听外头的流&quot;">​</a></h3><p>一个源是一个连接上游，听，并发出它听到的的的Aync函数。 注册与 <code>@events.source</code> . 这只会听唐格的唱片 Tangled是一个基于atproto的代码协作应用程序，因此其记录在它的用户的atproto寄存器中直播，对他们的每一处变化都出现在网络的火花上：寄存器的流承诺从网络的数据主机中收集到一个中继器。 Jetstream是一种读取继电器的火花的服务，在网口袋上作为JSON服务，过滤到您要求的记录类型：</p><details class="mcp-en"><summary>英文对照</summary><p>A source is an async function that connects to an upstream, listens, and emits what it hears. Register it with <code>@events.source</code>. This one listens for Tangled records. Tangled is a code collaboration app built on atproto, so its records live in its users&#39; atproto repositories, and every change to them shows up on the network&#39;s firehose: the stream of repository commits that a relay gathers from the network&#39;s data hosts. Jetstream is a service that reads a relay&#39;s firehose and serves it as JSON over a websocket, filtered to the record types you ask for:</p></details><p><a href="https://tangled.org" target="_blank" rel="noreferrer">Tangled</a> · <a href="https://atproto.com" target="_blank" rel="noreferrer">atproto</a> · <a href="https://atproto.com/specs/sync" target="_blank" rel="noreferrer">firehose</a> · <a href="https://github.com/bluesky-social/jetstream" target="_blank" rel="noreferrer">Jetstream</a></p><p><code>python</code></p><pre><code>import json
from datetime import UTC, datetime
from urllib.parse import urlencode

import websockets
from pydantic import BaseModel

from fastmcp import FastMCP
from fastmcp_events import EventFeed, EventsExtension

JETSTREAM = &quot;wss://jetstream2.us-east.bsky.network/subscribe&quot;

mcp = FastMCP(&quot;Tangled&quot;)
events = EventsExtension()
mcp.add_extension(events)


@events.event(&quot;tangled.commit&quot;)
class TangledCommit(BaseModel):
    &quot;&quot;&quot;A Tangled record was created, updated or deleted.&quot;&quot;&quot;

    did: str
    collection: str
    operation: str


@events.source
async def jetstream(feed: EventFeed) -&gt; None:
    params = {&quot;wantedCollections&quot;: &quot;sh.tangled.*&quot;}
    if feed.position is not None:
        params[&quot;cursor&quot;] = feed.position
    async with websockets.connect(f&quot;{JETSTREAM}?{urlencode(params)}&quot;) as socket:
        async for raw in socket:
            message = json.loads(raw)
            if message[&quot;kind&quot;] != &quot;commit&quot;:
                continue
            commit = message[&quot;commit&quot;]
            record = f&quot;at://{message[&#39;did&#39;]}/{commit[&#39;collection&#39;]}/{commit[&#39;rkey&#39;]}&quot;
            event = TangledCommit(
                did=message[&quot;did&quot;],
                collection=commit[&quot;collection&quot;],
                operation=commit[&quot;operation&quot;],
            )
            await events.emit(
                event,
                event_id=f&quot;{record}#{commit[&#39;rev&#39;]}&quot;,
                timestamp=datetime.fromtimestamp(message[&quot;time_us&quot;] / 1e6, UTC),
            )
            await feed.save_position(str(message[&quot;time_us&quot;]))</code></pre><p>服务器在启动时启动每个源并运行一个副本，无论许多客户端订阅，也无论它们接收事件的方式如何。 一次公开的推车流一被发布，就能得到每个事件，投票客户在下一次投票中看到它。 源可以发出一个以上的事件类型，因此一个连接到火花可以产生承诺，提及和跟随作为单独事件类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The server starts each source when it starts and runs one copy of it, however many clients subscribe and whichever way they receive events. An open push stream gets each event as soon as it is emitted, and a polling client sees it on its next poll. A source can emit more than one event type, so one connection to a firehose can produce commits, mentions and follows as separate event types.</p></details><p>当一个源提出例外，或者因为上游关闭连接而返回时，服务器会登录它，并再次启动源。 每次重启前的等待时间从1秒增加到1分钟，每次运行后会持续一分钟，然后再回到1秒。</p><details class="mcp-en"><summary>英文对照</summary><p>When a source raises an exception, or returns because the upstream closed the connection, the server logs it and starts the source again. The wait before each restart grows from one second up to a minute, and goes back to one second once a run has stayed up for a minute.</p></details><p><code>feed.position</code> 是源以 <code>feed.save_position()</code> 保存的最后位置，或 <code>None</code> 是源首次运行，所以一个重启的源从上游而起而不是从现在开始从那里取出。 仅在您在事件发生前才保存一个位置。 重启之后可以发出两次事件，但永远不能跳过一次。 让客户放弃那些重复，通过上游自身的稳定标识符作为 <code>event_id</code> ，一个单独命名这个事件;当你不提及它， FastMCP 为每个发送者组成一个新的ID. 客户端放弃任何他们已经看到的身份证明的事件，所以两个共享身份证明的事件作为一个信息到达他们身上。 这就是为什么这个例子既指名道姓地命名记录，也指名道姓地命名修订：一个原创修订可以写出几个记录。</p><details class="mcp-en"><summary>英文对照</summary><p><code>feed.position</code> is the last position the source saved with <code>feed.save_position()</code>, or <code>None</code> the first time it runs, so a restarted source picks up where it left off upstream instead of starting from now. Save a position only after you have emitted the events before it. A restart can then emit a few events twice, but never skips one. To let clients drop those repeats, pass the upstream&#39;s own stable identifier as <code>event_id</code>, one that names this event alone; when you leave it out, FastMCP makes up a new ID for each emit. Clients drop any event whose ID they have already seen, so two events that share an ID reach them as one. That is why the example names the record as well as the revision: one atproto revision can write several records.</p></details><h3 id="从网络浏览路径中获取信息" tabindex="-1">从网络浏览路径中获取信息 <a class="header-anchor" href="#从网络浏览路径中获取信息" aria-label="Permalink to &quot;从网络浏览路径中获取信息&quot;">​</a></h3><p>上游人会叫你：他们每次活动都会用你给的URL来进行。 离开接收它的路线：</p><details class="mcp-en"><summary>英文对照</summary><p>Some upstreams call you instead: they POST each event to a URL you give them. Emit from the route that receives it:</p></details><p><code>python</code></p><pre><code>from pydantic import BaseModel
from starlette.requests import Request
from starlette.responses import Response

from fastmcp import FastMCP
from fastmcp_events import EventsExtension

mcp = FastMCP(&quot;Incidents&quot;)
events = EventsExtension()
mcp.add_extension(events)


@events.event(&quot;incident.opened&quot;)
class IncidentOpened(BaseModel):
    &quot;&quot;&quot;An incident was opened.&quot;&quot;&quot;

    incident_id: str
    service: str


@mcp.custom_route(&quot;/hooks/incidents&quot;, methods=[&quot;POST&quot;])
async def incident_hook(request: Request) -&gt; Response:
    payload = await request.json()
    incident = IncidentOpened(incident_id=payload[&quot;id&quot;], service=payload[&quot;service&quot;])
    await events.emit(incident, event_id=payload[&quot;id&quot;])
    return Response(status_code=204)</code></pre><p>检查您在发射前的路线中上游的签名，任何您收到的网页都一样。</p><details class="mcp-en"><summary>英文对照</summary><p>Check the upstream&#39;s signature in the route before you emit, as you would for any webhook you receive.</p></details><h3 id="从上游读取" tabindex="-1">从上游读取 <a class="header-anchor" href="#从上游读取" aria-label="Permalink to &quot;从上游读取&quot;">​</a></h3><p>当事件已经存在的地方，你可以从一个位置读取，注册一个读者，用于事件类型 <code>@events.reader()</code> ，并且不要放出。 读者得到一个 <code>EventPoll</code> ，并返回一个 <code>EventBatch</code> : 民意测验光标后的事件，每个都带有 <code>data</code> 形状像模型，以及后面的光标。 <code>None</code> 的光标表示客户端现在已经签名，所以不返回事件和当前位置。</p><details class="mcp-en"><summary>英文对照</summary><p>When the events already live somewhere you can read from a position, register a reader for the event type with <code>@events.reader()</code> and don&#39;t emit. The reader gets an <code>EventPoll</code> and returns an <code>EventBatch</code>: the events after the poll&#39;s cursor, each with <code>data</code> shaped like the model, and the cursor that comes after them. A cursor of <code>None</code> means the client is subscribing now, so return no events and the current position.</p></details><p><code>python</code></p><pre><code>from __future__ import annotations

from pydantic import BaseModel

from fastmcp import FastMCP
from fastmcp_events import Event, EventBatch, EventPoll, EventsExtension

mcp = FastMCP(&quot;Mail&quot;)
events = EventsExtension()
mcp.add_extension(events)

INBOX: list[dict[str, str]] = []


@events.event(&quot;email.received&quot;)
class EmailReceived(BaseModel):
    &quot;&quot;&quot;A message arrived in the inbox.&quot;&quot;&quot;

    message_id: str
    sender: str | None

    def for_subscription(
        self, sender: str | None = None, redact: bool = False
    ) -&gt; EmailReceived | None:
        if sender is not None and self.sender != sender:
            return None
        if redact:
            return self.model_copy(update={&quot;sender&quot;: None})
        return self


@events.reader(EmailReceived)
def read_inbox(poll: EventPoll) -&gt; EventBatch:
    if poll.cursor is None:
        return EventBatch(cursor=str(len(INBOX)))
    new_messages = INBOX[int(poll.cursor) :]
    received = [Event(data=m, event_id=m[&quot;message_id&quot;]) for m in new_messages]
    return EventBatch(events=received, cursor=str(len(INBOX)))</code></pre><p>读者只读。 FastMCP 检查订阅对 <code>for_subscription</code> 的论据，并将其应用于读者返回的每件事件，就像它对于被排放的事件一样，所以过滤和编辑会在一个地方进行，不管事件到达了哪里。 每个事件的 <code>data</code> 在出道时都针对模型进行验证，因此客户总是得到他们承诺的载荷计划：键模型不声明被丢弃，而不符合的数据则会失败民调。 一种有读取器的事件类型不能被排放到，因为它的历史属于上游。</p><details class="mcp-en"><summary>英文对照</summary><p>The reader only reads. FastMCP checks the subscription arguments against <code>for_subscription</code> and applies it to every event the reader returns, just as it does for emitted events, so filtering and redaction live in one place however the events arrive. Each event&#39;s <code>data</code> is validated against the model on the way out, so clients always get the payload schema they were promised: keys the model doesn&#39;t declare are dropped, and data that doesn&#39;t fit fails the poll. An event type with a reader can&#39;t also be emitted into, because its history belongs to the upstream.</p></details><p>读者得到订阅的辩词，检查并填写默认值，作为 <code>poll.arguments</code> . 用它们来缩小一个昂贵的上游查询。 当上游进行所有过滤时， <code>for_subscription</code> 只宣布参数，并按原样返回事件：</p><details class="mcp-en"><summary>英文对照</summary><p>The reader gets the subscription&#39;s arguments, checked and with defaults filled in, as <code>poll.arguments</code>. Use them to narrow an expensive upstream query. When the upstream does all the filtering, <code>for_subscription</code> only declares the arguments and returns the event as it is:</p></details><p><code>python</code></p><pre><code>from __future__ import annotations

from typing import Annotated

from pydantic import BaseModel, Field


class CommitPushed(BaseModel):
    &quot;&quot;&quot;A commit was pushed to a repository.&quot;&quot;&quot;

    repo: str
    sha: str

    def for_subscription(
        self, repo: Annotated[str, Field(description=&quot;owner/name&quot;)]
    ) -&gt; CommitPushed:
        return self</code></pre><p>光标指任何上游需要的东西，例如行ID，时间戳或历史符号;客户端从不查看其内部。 从状态构建它，使其超过过程。 光标只有在一个过程内部才有意义一旦第二版回复下一轮民意调查光标就会断裂</p><details class="mcp-en"><summary>英文对照</summary><p>The cursor means whatever your upstream needs, such as a row ID, a timestamp or a history token; the client never looks inside it. Build it from state that outlives the process. A cursor that only makes sense inside one process breaks as soon as a second replica answers the next poll.</p></details><p>给每个 <code>Event</code> 上游的稳定标识符为 <code>event_id</code> . 客户放弃他们已经看到的身份证明的事件，和一个身份证明 FastMCP 补偿你在每一个民调上是不同的。</p><details class="mcp-en"><summary>英文对照</summary><p>Give each <code>Event</code> the upstream&#39;s stable identifier as <code>event_id</code>. Clients drop events whose ID they have already seen, and an ID FastMCP makes up for you is different on every poll.</p></details><p>阅读器可以同步或同步。 同步读取器在工作进程线条中运行，就像同步工具一样，所以缓慢的上游调用无法阻止服务器的其他请求。</p><details class="mcp-en"><summary>英文对照</summary><p>A reader can be sync or async. A sync reader runs in a worker thread, as a sync tool does, so a slow upstream call doesn&#39;t hold up the server&#39;s other requests.</p></details><h2 id="事件日志" tabindex="-1">事件日志 <a class="header-anchor" href="#事件日志" aria-label="Permalink to &quot;事件日志&quot;">​</a></h2><p>事件和保存的位置源保存在事件日志中。 订阅从日志中读取，所以它决定了客户端可以离开多久，仍然追赶，以及一个服务器上排放的事件是否到达连接到另一个服务器的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>Emitted events, and the positions sources save, are kept in an event log. Subscriptions read from the log, so it decides how long a client can be away and still catch up, and whether an event emitted on one server reaches clients connected to another.</p></details><p>默认日志在内存中。 它保留了每种事件类型的最后1000个事件;设置 <code>EventsExtension(emit_buffer=...)</code> 来改变这个。 用户从光标上得到的比日志还长的剩下的， <code>truncated=True</code> 所以它知道它错过了一些。</p><details class="mcp-en"><summary>英文对照</summary><p>By default the log is in memory. It keeps the last 1,000 events of each event type; set <code>EventsExtension(emit_buffer=...)</code> to change that. A client that polls from a cursor older than what the log still holds gets what is left, with <code>truncated=True</code> so it knows it missed some.</p></details><p>内存日志属于一个进程。 重启时会空置它，因此服务器下架时所释放的事件会丢失，源头会重新开始没有位置，并且从重启前的光标会从新日志中以 <code>truncated=True</code> 回复。 在负载平衡器后面，每个复制品都有自己的日志，并运行每个源的复制品，因此一个事件只触及到与所排放的复制品相关的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>The in-memory log belongs to one process. A restart empties it, so events emitted while the server was down are lost, sources start again with no position, and a cursor from before the restart is answered from the new log with <code>truncated=True</code>. Behind a load balancer, each replica has its own log and runs its own copy of each source, so an event reaches only the clients connected to the replica that emitted it.</p></details><h3 id="将日志保存在-redis" tabindex="-1">将日志保存在 Redis <a class="header-anchor" href="#将日志保存在-redis" aria-label="Permalink to &quot;将日志保存在 Redis&quot;">​</a></h3><p><code>RedisEventLog</code> 将日志保存在 Redis 中，它在那里生存了重启，并且每个复制品都分享。 与服务器并列安装 <code>redis</code> 附加 <code>fastmcp-events</code> :</p><details class="mcp-en"><summary>英文对照</summary><p><code>RedisEventLog</code> keeps the log in Redis, where it survives restarts and every replica shares it. Install the <code>redis</code> extra of <code>fastmcp-events</code> alongside the server:</p></details><p><code>bash</code></p><pre><code>pip install &quot;fastmcp[events]&quot; &quot;fastmcp-events[redis]&quot;</code></pre><p>将日志传递到扩展名。 声明事件类型，写出源和排放工作与前作相同：1.</p><details class="mcp-en"><summary>英文对照</summary><p>Pass the log to the extension. Declaring event types, writing sources and emitting work the same as before:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp_events import EventsExtension
from fastmcp_events.redis_log import RedisEventLog

log = RedisEventLog(&quot;redis://localhost:6379/0&quot;, max_events=10_000)
events = EventsExtension(log=log)

mcp = FastMCP(&quot;Tangled&quot;)
mcp.add_extension(events)</code></pre><p>每个服务器都指向同一个 Redis 和同一日志 <code>name</code> ( <code>&quot;fastmcp-events&quot;</code> 除非您通过另一个)共享一个日志。 任何复制品上所排放的事件都会影响客户投票或所有复制品的流传，每件复制品上都会出现开口的推流。</p><details class="mcp-en"><summary>英文对照</summary><p>Every server pointed at the same Redis and the same log <code>name</code> (<code>&quot;fastmcp-events&quot;</code> unless you pass another) shares one log. An event emitted on any replica reaches clients polling or streaming from all of them, and open push streams on every replica wake up when it lands.</p></details><p>复制品也分享了每个来源。 一次一个复制品在 Redis 中持有源头的租约，并运行。 如果复制品消失，另一只会在30秒内接管，并开始于保存在 Redis 中的位置。 失去租借权的复制品停止了其复制来源，因此两本不同时运行。</p><details class="mcp-en"><summary>英文对照</summary><p>The replicas also share each source. One replica at a time holds a lease on the source in Redis and runs it. If that replica goes away, another takes over within about 30 seconds and starts from the position saved in Redis. A replica that loses its lease stops its copy of the source, so two copies don&#39;t run at once.</p></details><p>每个事件类型的事件都是 Redis 流，客户端的光标是 Redis 流ID，所以在重启和部署之间保持有效：一个回来的客户端得到它错过的事件。 该日志至少保留了每个事件类型的最后 <code>max_events</code> . Redis 整块的溪流会修剪，所以它可能保存得更多一些。 光标比它大，以 <code>truncated=True</code> 回答，和内存日志一样。</p><details class="mcp-en"><summary>英文对照</summary><p>Each event type&#39;s events are a Redis stream, and a client&#39;s cursor is a Redis stream ID, so it stays valid across restarts and deploys: a client that comes back gets the events it missed. The log keeps at least the last <code>max_events</code> of each event type. Redis trims streams in whole blocks, so it may keep somewhat more. A cursor older than that is answered with <code>truncated=True</code>, as with the in-memory log.</p></details><p>URL可以是任何 Docket 接受的，因为 Docket 使连接： <code>redis://</code> 和 <code>rediss://</code> URL, Redis 集群和哨兵URL，以及 <code>memory://</code> 用于测试，在一个使用相同 <code>memory://</code> URL的进程中服务器共享一个日志。 如果您的应用程序已经有一个 Docket 打开，例如运行在其中的一个后台任务，则以 <code>RedisEventLog(docket=...)</code> 而不是一个 URL 来传递，日志使用它的连接。</p><details class="mcp-en"><summary>英文对照</summary><p>The URL can be anything Docket accepts, because Docket makes the connection: <code>redis://</code> and <code>rediss://</code> URLs, Redis Cluster and Sentinel URLs, and <code>memory://</code> for tests, where servers in one process that use the same <code>memory://</code> URL share a log. If your application already has a Docket open, for example the one background tasks run on, pass it as <code>RedisEventLog(docket=...)</code> instead of a URL and the log uses its connection.</p></details><p><a href="https://github.com/chrisguidry/docket" target="_blank" rel="noreferrer">Docket</a> · <a href="/LearnAgent/mcp/fastmcp/servers/tasks.html">后台任务</a></p><h3 id="保存日志覆盖-http" tabindex="-1">保存日志覆盖 HTTP <a class="header-anchor" href="#保存日志覆盖-http" aria-label="Permalink to &quot;保存日志覆盖 HTTP&quot;">​</a></h3><p>如果您的主机提供了 HTTP 事件日志，一个服务器进程可以发出一个事件，另一个可以回答下一个民调。 在创建 <code>EventsExtension()</code> 之前将 <code>FASTMCP_EVENTS_REMOTE_URL</code> 设定到服务的基础 URL. 随着变量未设置，同一代码将事件保存在记忆中，用于本地开发。</p><details class="mcp-en"><summary>英文对照</summary><p>If your host provides an HTTP event log, one server process can emit an event and another can answer the next poll. Set <code>FASTMCP_EVENTS_REMOTE_URL</code> to the service&#39;s base URL before creating <code>EventsExtension()</code>. With the variable unset, the same code keeps events in memory for local development.</p></details><p>也可以在 Python 中选择日志。 传 <code>log=</code> 优于环境变量。 在一个只在请求期间运行的主持人上，关闭推推客户对事件进行民意调查。</p><details class="mcp-en"><summary>英文对照</summary><p>You can also choose the log in Python. Passing <code>log=</code> takes precedence over the environment variable. On a host that only runs during a request, turn off push so clients poll for events.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp_events import EventsExtension
from fastmcp_events.remote_log import RemoteEventLog

mcp = FastMCP(&quot;builds&quot;)
log = RemoteEventLog(&quot;https://events.example.com&quot;)
mcp.add_extension(EventsExtension(log=log, push=False))</code></pre><p>该服务控制了保留，并在基址下执行3个操作。 光标是不透明的字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>The service controls retention and implements three operations under the base URL. Cursors are opaque strings.</p></details><table><tbody><tr><th>请求</th><th>响应</th></tr><tr><td><code>GET /v1/events/head</code> 带有查询参数 <code>name</code></td><td>与当前 <code>cursor</code> 相邻的对象。 第一次民调从这里开始。</td></tr><tr><td><code>POST /v1/events</code> 带有包含 <code>name</code> , <code>data</code> ，以及任何 <code>event_id</code> , <code>timestamp</code> 和 <code>meta</code> 的JSON对象。</td><td>一旦服务存储了事件，HTTP 状态就成功。</td></tr><tr><td><code>GET /v1/events</code> 带有查询参数 <code>name</code> , <code>cursor</code> 和 <code>count</code></td><td>与 <code>start</code> , <code>cursor</code> , <code>truncated</code> , <code>more</code> 和 <code>entries</code> 一起的一页。 每个条目对一个 <code>cursor</code> ，有一个 <code>event</code> ，其格式与写法相同，没有 <code>name</code> .</td></tr></tbody></table><p>服务集 <code>truncated</code> ，当它不再能够从请求的光标恢复， <code>more</code> ，当另一个页面可用时。 日志打开了一个带有服务器生命周期的HTTP客户端。 对于认证，通过一个开 <code>httpx2.AsyncClient</code> 以 <code>client=</code> 到 <code>RemoteEventLog</code> ，并在服务器停止时关闭。</p><details class="mcp-en"><summary>英文对照</summary><p>The service sets <code>truncated</code> when it can no longer resume from the requested cursor and <code>more</code> when another page is available. The log opens one HTTP client with the server&#39;s lifespan. For authentication, pass an open <code>httpx2.AsyncClient</code> as <code>client=</code> to <code>RemoteEventLog</code> and close it when the server stops.</p></details><p>推流检查民意调查间隔时的远程日志。 HTTP API没有源头位置或租赁，因此无法运行 <code>@events.source</code> 听众。 从工具或请求处理器中使用 <code>events.emit()</code> ，或使用 Redis 日志来协调背景源。</p><details class="mcp-en"><summary>英文对照</summary><p>Push streams check the remote log at the poll interval. The HTTP API has no source positions or leases, so it can&#39;t run <code>@events.source</code> listeners. Use <code>events.emit()</code> from a tool or request handler, or use a Redis log to coordinate background sources.</p></details><h2 id="拒绝和终止订阅" tabindex="-1">拒绝和终止订阅 <a class="header-anchor" href="#拒绝和终止订阅" aria-label="Permalink to &quot;拒绝和终止订阅&quot;">​</a></h2><p>读者通过从 <code>mcp.shared.exceptions</code> 起 <code>MCPError</code> 而转而订阅。 例如，在调用者可能看不到他们要求的事件时，使用扩展的 <code>Forbidden</code> 代码( <code>-32024</code> ). 民意调查就用这个错误来回答。 如果第一次读不出来，在溪水打开之前，推流也用它来回答。</p><details class="mcp-en"><summary>英文对照</summary><p>A reader turns a subscription away by raising <code>MCPError</code> from <code>mcp.shared.exceptions</code>. For example, use the extension&#39;s <code>Forbidden</code> code (<code>-32024</code>) when the caller may not see the events they asked for. A poll answers with that error. A push stream answers with it too if its first read fails, before the stream opens.</p></details><p>一旦一个推流打开，a <code>NotFound</code> ( <code>-32023</code> ), <code>Forbidden</code> ( <code>-32024</code> 或减 <code>Unsupported</code> ( <code>-32026</code> ) 读者的错误结束订阅方式为 <code>notifications/events/terminated</code> . 服务器在访问被带走后就停止发送了。 任何其他错误都会作为传阅 <code>notifications/events/error</code> 发送给客户端，流在下一个间隔上再次读取。</p><details class="mcp-en"><summary>英文对照</summary><p>Once a push stream is open, a <code>NotFound</code> (<code>-32023</code>), <code>Forbidden</code> (<code>-32024</code>) or <code>Unsupported</code> (<code>-32026</code>) error from the reader ends the subscription with <code>notifications/events/terminated</code>. That is how the server stops delivering after access is taken away. Any other error is sent to the client as a passing <code>notifications/events/error</code>, and the stream reads again on the next interval.</p></details><h2 id="运行标题" tabindex="-1">运行标题 <a class="header-anchor" href="#运行标题" aria-label="Permalink to &quot;运行标题&quot;">​</a></h2><p>订阅参数可以携带 <code>x-mcp-header</code> 注释，作为工具参数可以。 over Streamable HTTP ，客户端随后也会将这一论点作为 <code>Mcp-Param-{Name}</code> 的每个民意测验和流头发送，因此负载平衡器或网关可以不读请求体就可以通过它进行路由或速率限制。</p><details class="mcp-en"><summary>英文对照</summary><p>A subscription argument can carry an <code>x-mcp-header</code> annotation, as a tool parameter can. Over Streamable HTTP, clients then also send that argument as an <code>Mcp-Param-{Name}</code> header on every poll and stream, so a load balancer or gateway can route or rate-limit by it without reading the request body.</p></details><p><code>python</code></p><pre><code>from __future__ import annotations

from typing import Annotated

from pydantic import BaseModel, Field

Region = Annotated[str, Field(json_schema_extra={&quot;x-mcp-header&quot;: &quot;Region&quot;})]


class IncidentOpened(BaseModel):
    &quot;&quot;&quot;An incident was opened.&quot;&quot;&quot;

    region: str

    def for_subscription(self, region: Region) -&gt; IncidentOpened | None:
        return self if self.region == region else None</code></pre><p>FastMCP 拒绝注册传输不允许的标头名称，拒绝其标头不同意其论点的请求 <code>HeaderMismatch</code> ( <code>-32020</code> ). 规范要求拒绝为HTTP <code>400</code> . MCP Python SDK只检查HTTP层中的核心方法头，因此 FastMCP 检查处理器中的事件请求，错误作为 JSON-RPC 错误在 <code>200</code> 响应上到达。 <code>subscribe_events()</code> 处理此错误的方式是再次列出事件类型，并用他们现在要求的标头重试一次。 <code>poll_events_mcp()</code> 发出一个单一请求，并提出错误代替，所以当直接投票时，先拨打 <code>list_events()</code> ，这样客户端才知道每个事件需要哪个头。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP refuses to register a header name the transport doesn&#39;t allow, and rejects a request whose header disagrees with its arguments with <code>HeaderMismatch</code> (<code>-32020</code>). The specification asks for that rejection to be an HTTP <code>400</code>. The MCP Python SDK only checks headers at the HTTP layer for core methods, so FastMCP checks event requests in the handler, and the error arrives as a JSON-RPC error on a <code>200</code> response. <code>subscribe_events()</code> handles this error by listing the event types again and retrying once with the headers they now ask for. <code>poll_events_mcp()</code> sends a single request and raises the error instead, so when you poll directly, call <code>list_events()</code> first so the client knows which headers each event needs.</p></details><p>代理和网关可以看到请求头值，所以不要对可能持有敏感数据的参数进行注释。</p><details class="mcp-en"><summary>英文对照</summary><p>Proxies and gateways can see header values, so don&#39;t annotate arguments that may hold sensitive data.</p></details><h2 id="席位安排和积压" tabindex="-1">席位安排和积压 <a class="header-anchor" href="#席位安排和积压" aria-label="Permalink to &quot;席位安排和积压&quot;">​</a></h2><p>每一次民调结果都告诉客户在下一次民调前要等多久。 默认为30秒。 Set <code>EventsExtension(poll_interval_ms=...)</code> 用于修改每个事件类型，或从一个读取器返回 <code>EventBatch(next_poll_ms=...)</code> ，以修改它，用于一个响应。</p><details class="mcp-en"><summary>英文对照</summary><p>Every poll result tells the client how long to wait before the next poll. The default is 30 seconds. Set <code>EventsExtension(poll_interval_ms=...)</code> to change it for every event type, or return <code>EventBatch(next_poll_ms=...)</code> from a reader to change it for one response.</p></details><p>FastMCP 将释放的事件分割成页面，并为您应用客户端的年龄限制。 读者既得自作。 一个客户端可以封顶一次民调 <code>poll.max_events</code> :当事件还剩多于读者返回时，设定 <code>has_more=True</code> ，并在您所包括的最后事件后还原光标，客户端的民调马上再次进行。 当你必须比光标要求的晚点开始时，因为光标掉在上游所保持的或 <code>poll.max_age_ms</code> 排除的旧事件之外，设置 <code>truncated=True</code> ，所以客户端知道它漏掉了一些。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP splits emitted events into pages and applies a client&#39;s age limit for you. A reader has to do both itself. A client can cap a poll with <code>poll.max_events</code>: when more events remain than the reader returns, set <code>has_more=True</code> and return the cursor after the last event you included, and the client polls again right away. When you had to start later than the cursor asked for, because the cursor fell outside what the upstream keeps or <code>poll.max_age_ms</code> excluded older events, set <code>truncated=True</code> so the client knows it missed some.</p></details><h2 id="托管" tabindex="-1">托管 <a class="header-anchor" href="#托管" aria-label="Permalink to &quot;托管&quot;">​</a></h2><p>您如何托管服务器，从而决定它可以提供哪些送出模式以及其源头运行地点。</p><details class="mcp-en"><summary>英文对照</summary><p>How you host the server decides which delivery modes it can offer and where its sources run.</p></details><h3 id="推需要长寿的回音" tabindex="-1">推需要长寿的回音 <a class="header-anchor" href="#推需要长寿的回音" aria-label="Permalink to &quot;推需要长寿的回音&quot;">​</a></h3><p>推动工作适用于没有额外代码的每个事件类型。 有了内存和 Redis 日志，每次事件一发出就收到一个公开的 <code>events/stream</code> 请求。 对于一个读取器或一个HTTP日志，服务器在流开时检查民调间隔上的事件。 服务器在没有其他信号时发出心跳</p><details class="mcp-en"><summary>英文对照</summary><p>Push works for every event type with no extra code. With the in-memory and Redis logs, an open <code>events/stream</code> request gets each event as soon as it is emitted. For a reader or an HTTP log, the server checks for events on the poll interval while the stream is open. Either way the server sends a heartbeat when nothing else has been sent.</p></details><p>推需要一个能保持响应的宿主。 无服务器和其他无状态主机缓冲响应，在限时后切断它们，或在请求之间运行无任何内容无法携带，一个与 <code>json_response=True</code> 一起创建的HTTP应用程序也无法携带，其中 FastMCP 拒绝流，客户重新回归投票。 如此一来，就让客户从头开始投票：</p><details class="mcp-en"><summary>英文对照</summary><p>Push needs a host that keeps a response open. Serverless and other stateless hosts that buffer responses, cut them off after a time limit or run nothing between requests can&#39;t carry it, and neither can an HTTP app created with <code>json_response=True</code>, where FastMCP refuses the stream and the client falls back to polling. On hosts like those, turn push off so clients are told to poll from the start:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp_events import EventsExtension

mcp = FastMCP(&quot;Alerts&quot;)
mcp.add_extension(EventsExtension(push=False))</code></pre><p>投票到处都行因为每次投票都是普通的要求</p><details class="mcp-en"><summary>英文对照</summary><p>Poll works everywhere, because each poll is an ordinary request.</p></details><h3 id="工作进程的源头" tabindex="-1">工作进程的源头 <a class="header-anchor" href="#工作进程的源头" aria-label="Permalink to &quot;工作进程的源头&quot;">​</a></h3><p>源需要一个在请求之间保持状态的进程，而一个没有服务器的主机不会给你。 在一个长命百岁工作进程中运行源头 服务复制品和工作进程共用一个 <code>RedisEventLog</code> ;复制品通过 <code>sources=False</code> ，所以不启动来源，工作进程呼喊 <code>run_sources()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>A source needs a process that stays up between requests, which a serverless host doesn&#39;t give you. Run the sources in one long-lived worker instead. The serving replicas and the worker share a <code>RedisEventLog</code>; the replicas pass <code>sources=False</code> so they don&#39;t start sources, and the worker calls <code>run_sources()</code>:</p></details><p><code>python server.py</code></p><pre><code>from pydantic import BaseModel

from fastmcp import FastMCP
from fastmcp_events import EventFeed, EventsExtension
from fastmcp_events.redis_log import RedisEventLog

log = RedisEventLog(&quot;redis://events.internal:6379/0&quot;)
events = EventsExtension(log=log, push=False, sources=False)

mcp = FastMCP(&quot;Tangled&quot;)
mcp.add_extension(events)


@events.event(&quot;tangled.commit&quot;)
class TangledCommit(BaseModel):
    &quot;&quot;&quot;A Tangled record was created, updated or deleted.&quot;&quot;&quot;

    did: str
    collection: str
    operation: str


@events.source
async def jetstream(feed: EventFeed) -&gt; None:
    ...  # connect, emit and save positions as in the Jetstream example</code></pre><p><code>python worker.py</code></p><pre><code>import anyio

from server import events

anyio.run(events.run_sources)</code></pre><p>失业时，您可安排多个员工。 他们分享每个来源的租约，所以一次只经营一个。</p><details class="mcp-en"><summary>英文对照</summary><p>You can run more than one worker for redundancy. They share each source&#39;s lease, so only one runs it at a time.</p></details><h3 id="挂载服务器和代理" tabindex="-1">挂载服务器和代理 <a class="header-anchor" href="#挂载服务器和代理" aria-label="Permalink to &quot;挂载服务器和代理&quot;">​</a></h3><p>扩展服务于您添加到服务器的事件类型。 挂入另一个服务器不会通过母机暴露其事件类型，代理机也不会转发，所以添加扩展到服务器客户端连接到中。</p><details class="mcp-en"><summary>英文对照</summary><p>The extension serves the event types of the server you add it to. A server mounted into another doesn&#39;t expose its event types through the parent, and a proxy doesn&#39;t forward them, so add the extension to the server clients connect to.</p></details><h2 id="网络浏览传送" tabindex="-1">网络浏览传送 <a class="header-anchor" href="#网络浏览传送" aria-label="Permalink to &quot;网络浏览传送&quot;">​</a></h2><p>有了webhooks，客户端会给您的服务器一个 <code>https</code> URL和一个秘密，然后消失。 您的服务器将每个事件都更新到该 URL，并和标准 Webhooks 签名，直到客户端停止续订。 需要三件：服务器打开 <code>WebhookDelivery</code> ，客户端订阅，以及一个接收器检查每个POST.</p><details class="mcp-en"><summary>英文对照</summary><p>With webhooks, the client gives your server an <code>https</code> URL and a secret, then goes away. Your server POSTs each event to that URL, signed with Standard Webhooks, until the client stops renewing the subscription. It takes three pieces: the server turns on <code>WebhookDelivery</code>, the client subscribes, and a receiver checks each POST.</p></details><p><a href="https://www.standardwebhooks.com/" target="_blank" rel="noreferrer">Standard Webhooks</a></p><p><code>python server.py</code></p><pre><code>from pydantic import BaseModel
from starlette.requests import Request
from starlette.responses import Response

from fastmcp import FastMCP
from fastmcp_events import EventsExtension, WebhookDelivery

mcp = FastMCP(&quot;Alerts&quot;, auth=...)
events = EventsExtension(webhooks=WebhookDelivery())
mcp.add_extension(events)


@events.event(&quot;alert.fired&quot;)
class AlertFired(BaseModel):
    &quot;&quot;&quot;An alert fired.&quot;&quot;&quot;

    service: str
    severity: str


@mcp.custom_route(&quot;/hooks/alerts&quot;, methods=[&quot;POST&quot;])
async def alert_hook(request: Request) -&gt; Response:
    payload = await request.json()
    alert = AlertFired(service=payload[&quot;service&quot;], severity=payload[&quot;severity&quot;])
    await events.emit(alert, event_id=payload[&quot;id&quot;])
    return Response(status_code=204)</code></pre><p><code>python subscribe.py</code></p><pre><code>import asyncio
import os

from fastmcp import Client
from fastmcp_events import EventsClientExtension, subscribe_webhook


async def main() -&gt; None:
    async with Client(
        &quot;https://alerts.example.com/mcp&quot;,
        auth=os.environ[&quot;ALERTS_TOKEN&quot;],
        extensions=[EventsClientExtension()],
    ) as client:
        subscription = await subscribe_webhook(
            client,
            &quot;alert.fired&quot;,
            url=&quot;https://hooks.example.com/alerts&quot;,
            secret=os.environ[&quot;WEBHOOK_SECRET&quot;],
        )
    print(&quot;renew before&quot;, subscription.refresh_before)


asyncio.run(main())</code></pre><p><code>python receiver.py</code></p><pre><code>import os

from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import JSONResponse, Response
from starlette.routing import Route

from fastmcp_events import WebhookVerificationError, verify_webhook

SECRET = os.environ[&quot;WEBHOOK_SECRET&quot;]


async def alerts(request: Request) -&gt; Response:
    try:
        message = verify_webhook(SECRET, request.headers, await request.body())
    except WebhookVerificationError:
        return Response(status_code=401)
    if message.get(&quot;type&quot;) == &quot;verification&quot;:
        return JSONResponse({&quot;challenge&quot;: message[&quot;challenge&quot;]})
    print(message[&quot;data&quot;])
    return Response(status_code=204)


app = Starlette(routes=[Route(&quot;/alerts&quot;, alerts, methods=[&quot;POST&quot;])])</code></pre><p>与 <code>new_webhook_secret()</code> 一起制作一次密文，给订阅者和接收者以相同的值。 首个POST到一个新的URL是 <code>verification</code> 挑战，接收者将它送回;之后，每个POST都会携带一个事件。 服务器需要认证提供者，因为每个订阅都属于制作它的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>Make the secret once with <code>new_webhook_secret()</code> and give the same value to the subscriber and the receiver. The first POST to a new URL is a <code>verification</code> challenge, which the receiver sends back; after that, each POST carries one event. The server needs an auth provider, because each subscription belongs to the client that made it.</p></details><p>读者检查 <code>get_access_token()</code> 与网络呼喊也合作。 其交付时，读者将订阅者视为他们最新的订阅者：客户端ID，范围及主张，并带有空 <code>token</code> ，因为服务器不存储无记名符号。 包括续订的每个订阅，都会作为调用者运行读者一次，因此在访问被带走后续订会因读者错误而失败，订阅会结束。</p><details class="mcp-en"><summary>英文对照</summary><p>A reader that checks <code>get_access_token()</code> works with webhooks too. While it delivers, the reader sees the subscriber as of their latest subscribe: client ID, scopes and claims, with an empty <code>token</code>, because the server doesn&#39;t store bearer tokens. Every subscribe, renewals included, runs the reader once as the caller, so a renewal after access is taken away fails with the reader&#39;s error and the subscription ends.</p></details><p>服务器拒绝私有地址和回回地址，除非您通过 <code>allow_private_addresses=True</code> 用于本地开发，并且它永远不会跟随方向调整。</p><details class="mcp-en"><summary>英文对照</summary><p>The server refuses private and loopback addresses unless you pass <code>allow_private_addresses=True</code> for local development, and it never follows redirects.</p></details><table><tbody><tr><th>设置</th><th>默认值</th><th>做什麽?</th></tr><tr><td><code>min_ttl</code>, <code>max_ttl</code></td><td>1分钟1小时</td><td>服务器的租赁时间最短、最长</td></tr><tr><td><code>retry_window</code></td><td>10分钟</td><td>失败事件在跳过之前要经过多久的重试</td></tr><tr><td><code>interval</code></td><td>5 秒( 5 秒)</td><td>发送通行证间隔时间; 在同一过程中发射一次</td></tr><tr><td><code>sender</code></td><td><code>True</code></td><td>此进程是否发送送出</td></tr><tr><td><code>store</code></td><td>内存</td><td>保留订阅的</td></tr><tr><td><code>max_subscriptions_per_client</code></td><td>100</td><td>现场订阅客户端可能持有; 续订不再计算，不签或让一个失效其位置</td></tr><tr><td><code>max_verifications_per_host</code></td><td>30</td><td>每分钟向一个东道主发送核查挑战</td></tr></tbody></table><p>点击任意限制的客户端会得到 <code>ResourceExhausted</code> 个错误( <code>-32025</code> )，其 <code>data.limit</code> 是 <code>&quot;subscriptions&quot;</code> 或 <code>&quot;verifications&quot;</code> . 第二个限制使客户端无法通过多次签名来使用您的服务器淹没一个URL:一个从未回答过挑战的URL最多只能得到一分钟许多 POST。 设定任意限制 <code>None</code> 以关闭它。</p><details class="mcp-en"><summary>英文对照</summary><p>A client that hits either limit gets a <code>ResourceExhausted</code> error (<code>-32025</code>) whose <code>data.limit</code> is <code>&quot;subscriptions&quot;</code> or <code>&quot;verifications&quot;</code>. The second limit keeps a client from using your server to flood a URL by subscribing it over and over: a URL that never answers the challenge gets at most that many POSTs a minute. Set either limit to <code>None</code> to turn it off.</p></details><h3 id="运行多个复制件" tabindex="-1">运行多个复制件 <a class="header-anchor" href="#运行多个复制件" aria-label="Permalink to &quot;运行多个复制件&quot;">​</a></h3><p>给每一份复制品都一样 <code>store</code> ，可以是任何py-key-value商店，和相同的 Redis 事件日志：</p><details class="mcp-en"><summary>英文对照</summary><p>Give every replica the same <code>store</code>, which can be any py-key-value store, and the same Redis event log:</p></details><p><a href="https://github.com/strawgate/py-key-value" target="_blank" rel="noreferrer">py-key-value</a></p><p><code>python</code></p><pre><code>from key_value.aio.stores.redis import RedisStore

from fastmcp_events import EventsExtension, WebhookDelivery
from fastmcp_events.redis_log import RedisEventLog

log = RedisEventLog(&quot;redis://localhost:6379/0&quot;)
webhooks = WebhookDelivery(store=RedisStore(url=&quot;redis://localhost:6379/0&quot;))
events = EventsExtension(log=log, webhooks=webhooks)</code></pre><p>任何复制品然后可以接受订阅，续订或未订阅。 一次一个复制件发送每个订阅的送货，一个送货有相同的 <code>webhook-id</code> ，无论哪个复制件发送，这样一个接收器就可以放下稀有的复制件。</p><details class="mcp-en"><summary>英文对照</summary><p>Any replica can then accept a subscribe, a renewal or an unsubscribe. One replica at a time sends each subscription&#39;s deliveries, and a delivery has the same <code>webhook-id</code> whichever replica sends it, so a receiver can drop the rare duplicate.</p></details><p>在无法运行背景工作的主机上，如AWS Lambda，设置 <code>sender=False</code> ，并按时间表拨打 <code>await events.deliver_webhooks()</code> . 事件只在这些调用中发出，所以每 <code>max_ttl</code> 至少叫一次，以便在直播期间达到每一次订阅。</p><details class="mcp-en"><summary>英文对照</summary><p>On hosts that can&#39;t run background work, such as AWS Lambda, set <code>sender=False</code> and call <code>await events.deliver_webhooks()</code> on a schedule. Events only go out during those calls, so call it at least once per <code>max_ttl</code> to reach every subscription while it is live.</p></details><h2 id="从客户端订阅" tabindex="-1">从客户端订阅 <a class="header-anchor" href="#从客户端订阅" aria-label="Permalink to &quot;从客户端订阅&quot;">​</a></h2><p>客户端以 <code>EventsClientExtension</code> 开启扩展。 事件调用是占用客户端的功能，而不是上面的方法。 <code>list_events()</code> 返回服务器提供的事件类型， <code>subscribe_events()</code> 订阅其中之一。 并且通过其他方式跳过已经产生的结果。 传 <code>delivery=&quot;poll&quot;</code> 或 <code>delivery=&quot;push&quot;</code> 以选。</p><details class="mcp-en"><summary>英文对照</summary><p>A client turns on the extension with <code>EventsClientExtension</code>. The event calls are functions that take the client, not methods on it. <code>list_events()</code> returns the event types the server offers, and <code>subscribe_events()</code> subscribes to one of them. It uses push when the event type offers it and polls otherwise, and either way it skips events it has already yielded. Pass <code>delivery=&quot;poll&quot;</code> or <code>delivery=&quot;push&quot;</code> to choose.</p></details><p><code>python</code></p><pre><code>import asyncio

from fastmcp import Client
from fastmcp_events import (
    EventsClientExtension,
    list_events,
    subscribe_events,
)


async def main() -&gt; None:
    extensions = [EventsClientExtension()]
    async with Client(&quot;https://example.com/mcp&quot;, extensions=extensions) as client:
        for event_type in await list_events(client):
            print(event_type.name, event_type.description)

        subscription = subscribe_events(client, &quot;alert.fired&quot;, {&quot;severity&quot;: &quot;high&quot;})
        async for event in subscription:
            print(event.event_id, event.data)


asyncio.run(main())</code></pre><p>订阅时间与 <code>async for</code> 环相持。 它 <code>cursor</code> 属性是恢复位置，一旦一整批事件产生，它就会移动。 存储并传回作为 <code>subscribe_events(client, ..., cursor=...)</code> ，以便在重启后恢复，没有遗漏事件。 当您想要自己运行环路时， <code>poll_events_mcp()</code> 发送一个单 <code>events/poll</code> 请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The subscription lasts as long as the <code>async for</code> loop. Its <code>cursor</code> attribute is the position to resume from, and it moves once a whole batch of events has been yielded. Store it and pass it back as <code>subscribe_events(client, ..., cursor=...)</code> to resume after a restart without missing events. When you want to run the loop yourself, <code>poll_events_mcp()</code> sends a single <code>events/poll</code> request.</p></details><h3 id="当一股推流下降" tabindex="-1">当一股推流下降 <a class="header-anchor" href="#当一股推流下降" aria-label="Permalink to &quot;当一股推流下降&quot;">​</a></h3><p>被切断的推流，例如当负载平衡器关闭连接时，在短随机等待后从订阅光标中重新打开。 一条流也没有发出 3个心跳间隔。 新流重复的事件被他们放弃 <code>eventId</code> . 客户端连续尝试最多4次，随机等待一半到全部1,2,4，然后8秒，以及一流传递新事件或保持健康10秒重排数。 第四次失败后 <code>async for</code> 循环提高 <code>MCPError</code> ( <code>-32000</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>A push stream that is cut off, for example when a load balancer closes the connection, is reopened from the subscription&#39;s cursor after a short random wait. So is a stream that sends nothing for three heartbeat intervals. Events the new stream repeats are dropped by their <code>eventId</code>. The client tries up to four times in a row, waiting a random half to all of 1, 2, 4 and then 8 seconds, and a stream that delivers new events or stays healthy for ten seconds resets the count. After the fourth failure the <code>async for</code> loop raises <code>MCPError</code> (<code>-32000</code>).</p></details><p>重新打开的流使用相同的客户端会话，因此这只覆盖了在服务器仍然可以到达时会下降的流。 A stdio 退出的服务器立即结束订阅。 如果无法到达HTTP服务器，或者在重启后不再知道会话，错误会结束订阅，因为它会结束任何其他请求，您会再次从 <code>cursor</code> 与一个新的客户端订阅。</p><details class="mcp-en"><summary>英文对照</summary><p>The reopened stream uses the same client session, so this only covers a stream that drops while the server stays reachable. A stdio server that exits ends the subscription at once. If an HTTP server can&#39;t be reached, or no longer knows the session after a restart, the error ends the subscription as it would end any other request, and you subscribe again from <code>cursor</code> with a new client.</p></details><p>一些错误会结束一个不重试的推订阅。 当服务器因为读者报告 <code>NotFound</code> , <code>Forbidden</code> 或 <code>Unsupported</code> 而结束时，循环会提高该 <code>MCPError</code> ;在重新订阅前再次调用 <code>list_events()</code> . 任何其他错误反应，包括一个重新开放的溪流，都照原样提出，只是一条溪流被拒绝，因为 <code>Unsupported</code> 当你没有要求推时，又回到投票。</p><details class="mcp-en"><summary>英文对照</summary><p>Some errors end a push subscription without a retry. When the server ends it because a reader reported <code>NotFound</code>, <code>Forbidden</code> or <code>Unsupported</code>, the loop raises that <code>MCPError</code>; call <code>list_events()</code> again before you resubscribe. Any other error response, including one to a reopened stream, is raised as it is, except that a stream refused as <code>Unsupported</code> falls back to polling when you didn&#39;t ask for push.</p></details><p>如果你的循环滑落到远远落后于客户端的缓冲被推动的事件充斥，则会提高 <code>EventBacklogFullError</code> . 事件已经丢失，但 <code>cursor</code> 仍然在他们面前点，所以从中再次签署，会重复事件而不是跳过。 使用推力重试不会通过比缓冲器更大的一个批次，因为光标只在批次完成后移动。 无法跟上大量积压的消费者应该使用 <code>delivery=&quot;poll&quot;</code> 与 <code>max_events</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>If your loop falls so far behind that the client&#39;s buffer of pushed events fills up, it raises <code>EventBacklogFullError</code>. Events were lost, but <code>cursor</code> still points before them, so subscribing again from it repeats events rather than skipping them. Retrying with push doesn&#39;t get past a single batch larger than the buffer, because the cursor only moves when a batch completes. A consumer that can&#39;t keep up with a large backlog should use <code>delivery=&quot;poll&quot;</code> with <code>max_events</code>.</p></details><h3 id="接收网路用户" tabindex="-1">接收网路用户 <a class="header-anchor" href="#接收网路用户" aria-label="Permalink to &quot;接收网路用户&quot;">​</a></h3><p>Webhook的交付显示 <code>subscribe_webhook()</code> 和 <code>verify_webhook()</code> 一起。 在 <code>refresh_before</code> 之前再次拨 <code>subscribe_webhook()</code> 以保留订阅，并存储每个事件携带的 <code>cursor</code> :在一次失传后重新播放你错过的东西后，再签名。 回答 <code>2xx</code> 一旦您存储了事件，并放弃任何已经看到 <code>webhook-id</code> 。 <code>unsubscribe_webhook()</code> 立即结束订阅;否则在停止续订时失效。</p><details class="mcp-en"><summary>英文对照</summary><p>Webhook delivery shows <code>subscribe_webhook()</code> and <code>verify_webhook()</code> together. Call <code>subscribe_webhook()</code> again before <code>refresh_before</code> to keep the subscription, and store the <code>cursor</code> that each event carries: subscribing with it after a lapse replays what you missed. Answer <code>2xx</code> once you have stored an event, and drop any <code>webhook-id</code> you have already seen. <code>unsubscribe_webhook()</code> ends a subscription right away; otherwise it lapses when you stop renewing.</p></details><h3 id="从终点站" tabindex="-1">从终点站 <a class="header-anchor" href="#从终点站" aria-label="Permalink to &quot;从终点站&quot;">​</a></h3><p><code>fastmcp experimental events watch</code> 订阅一个事件类型，并在每次事件到达时打印;参见CLI.</p><details class="mcp-en"><summary>英文对照</summary><p><code>fastmcp experimental events watch</code> subscribes to an event type and prints each event as it arrives; see the CLI.</p></details><p><a href="/LearnAgent/mcp/fastmcp/cli/client.html">客户端命令</a></p><p>一件事情到来后，你的申请会怎样? 扩展会将事件传递给客户端;它不会决定一个事件是否启动代理转折。</p><details class="mcp-en"><summary>英文对照</summary><p>What your application does when an event arrives is up to you. The extension delivers events to the client; it doesn&#39;t decide whether an event starts an agent turn.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,207)])])}const h=t(n,[["render",r]]);export{u as __pageData,h as default};
