---
title: "会话状态"
editLink: false
prev: false
next: false
outline: 2
---

# 会话状态

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/sessions.mdx) · [中文站对照](https://fastmcp.cn/servers/sessions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>长期坚持要求与无状态者建立联系。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Persist state across requests on stateless connections.</p></details>

**引入版本**　4.0.0

<p v-pre>现代 MCP 协议 ( <code>2026-07-28</code> )是无状态的。 每个请求都单独站立：服务器建立新连接来处理，返回时丢弃所有东西。 没有会议可以挂住状态，所以一个想要记住通话之间某些东西的工具——一个推车中的项目，一个对话的线程，一个运行的总数——没有地方可以保留。 把它储存在连接上然后在请求完成时消失</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The modern MCP protocol (<code>2026-07-28</code>) is stateless. Every request stands alone: the server builds a fresh connection to handle it and discards everything when it returns. There is no session to hang state on, so a tool that wants to remember something between calls — the items in a cart, the thread of a conversation, a running total — has nowhere to keep it. Store it on the connection and it vanishes the moment the request finishes.</p></details>

<p v-pre>这是协议中一个有意的选择。 维基共享资源中相关的原始文献：维基语录链接：协议层面的会话反无状态， MCP 工作组选择了无状态，并将会话语义移动到应用程序：服务器将客户端的标识符交给客户端，客户端将它作为后期通话的论据递回。 他们自己的例子是购物车——服务器返回一个 <code>basket_id</code> ，客户端在之后的每个 <code>add_item</code> 和 <code>checkout</code> 调用中都包含它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is a deliberate choice in the protocol. Weighing protocol-level sessions against statelessness, the MCP working group chose statelessness and moved session semantics up to the application: the server hands the client an identifier, and the client passes it back as an argument on later calls. Their own example is a shopping cart — the server returns a <code>basket_id</code>, and the client includes it in each subsequent <code>add_item</code> and <code>checkout</code> call.</p></details>

[chose statelessness](https://github.com/modelcontextprotocol/transports-wg/blob/main/docs/sessions-vs-sessionless-decision.md)

<p v-pre>FastMCP 以会话状态执行该模式，并添加赤手空拳缺少的一件事：孤立。 状态是存储服务器侧，并按键给认证的用户，所以一个手柄在其他人的手中是惰性的。 您选择每个工具的两个形状之一，取决于用户是否有一个或多个状态桶。 Name</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP implements that pattern as session state, and adds the one thing the bare handle lacks: isolation. State is stored server-side and keyed to the authenticated user, so a handle is inert in anyone else's hands. You pick one of two shapes per tool, depending on whether a user has a single bucket of state or many.</p></details>

## 用户状态

<p v-pre>大多数记住事物的工具需要每个用户一个桶——他们的喜好，历史，他们累积的背景。 宣告一个 <code>UserSession</code> 参数和 FastMCP 注入，按键给认证用户。 它的行为类似于请求上下文：它从未出现在工具的输入图案中，调用者通过什么也没有，因为用户的身份来自他们经过验证的证明，自动选择正确的桶。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most tools that remember things want one bucket per user — their preferences, their history, their accumulated context. Declare a <code>UserSession</code> parameter and FastMCP injects it, keyed to the authenticated user. It behaves like the request context: it never appears in the tool's input schema and the caller passes nothing, because the user's identity comes from their validated credentials and selects the right bucket automatically.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.sessions import UserSession&#10;&#10;mcp = FastMCP("assistant")&#10;&#10;&#10;@mcp.tool&#10;async def remember(fact: str, session: UserSession) -&gt; str:&#10;    facts = await session.get("facts", default=[])&#10;    facts.append(fact)&#10;    await session.set("facts", facts)&#10;    return f"Remembered {len(facts)} facts."</code></pre>

<p v-pre>由于桶是从调用者的身份中选择的， <code>UserSession</code> 需要认证。 在未经认证的请求中，没有用户可以按键，因此工具会引起一个明显的错误，而不是在桶上猜测。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because the bucket is chosen from the caller's identity, <code>UserSession</code> requires authentication. On an unauthenticated request there is no user to key on, so the tool raises a clear error rather than guessing at a bucket.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

## 单独会议

<p v-pre>有时一个用户需要不止一个桶——独立的推车，并行对话，独立的工作流程。 现在，调用者必须说**会话它意味着什么，所以标识符变成了工具参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sometimes one user needs more than one bucket — separate carts, parallel conversations, independent workflows. Now the caller has to say *which* session it means, so the identifier becomes a tool argument.</p></details>

<p v-pre>宣告 a <code>SessionId</code> 参数 与 <code>UserSession</code> 不同，它作为字符串出现在输入图中，因为代理是提供它的人。 FastMCP 填充了该论点的描述给你——指示代理人获得一个ID并传回——所以工具自己教协议，你一边没有提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Declare a <code>SessionId</code> parameter. Unlike <code>UserSession</code>, it appears in the input schema as a string, because the agent is the one that supplies it. FastMCP fills in that argument's description for you — instructing the agent to obtain an id and pass it back — so the tool teaches the protocol on its own, with no prompting on your side.</p></details>

<p v-pre>代理通过拨打 <code>create_session</code> 获得一个ID，这个号码来自 <code>SessionProvider</code> ——提供商是如何 FastMCP 贡献这样的功能。 每当工具用上时登记一个 <code>session_id</code> 。 没有它，就没有任何方法去铸造一个ID，所以每个ID都被拒绝，工具无法解决一个会话——这是你第一次运行它们时所发现的错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An agent obtains an id by calling <code>create_session</code>, which comes from a <code>SessionProvider</code> — providers are how FastMCP contributes functionality like this. Register one whenever your tools take a <code>session_id</code>. Without it there is no way to mint an id, so every id is rejected and the tools cannot resolve a session — a mistake you catch the first time you run them.</p></details>

[组件提供方概览](/mcp/fastmcp/servers/providers/overview)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.sessions import SessionId, SessionProvider&#10;from fastmcp.server.dependencies import get_session&#10;&#10;mcp = FastMCP("shop")&#10;mcp.add_provider(SessionProvider())&#10;&#10;&#10;@mcp.tool&#10;async def add_to_cart(item: str, session_id: SessionId) -&gt; str:&#10;    session = await get_session(session_id)&#10;    cart = await session.get("cart", default=[])&#10;    cart.append(item)&#10;    await session.set("cart", cart)&#10;    return f"{len(cart)} items in cart."</code></pre>

<p v-pre><code>get_session</code> 解析并验证id，还原 a <code>Session</code> . 这是一种独立的函数，而不是上下文方法，因此不需要前缘上下文，并且从后台任务的工作进程和正常的要求中工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>get_session</code> resolves and validates the id, returning a <code>Session</code>. It is a standalone function, not a context method, so it needs no foreground context and works from a background task's worker as well as a normal request.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre>一个会话id是真实的，并且是拥有的： <code>create_session</code> 记录在目前的用户之下，只有一个id创建了这样解决。 传递一个从未创建的ID——或者另一个用户创建的ID——会提高而不是悄悄打开一个新鲜的桶，所以一个打字机或一个被盗的ID会响亮的失败，而不是错误的路由状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A session id is real and owned: <code>create_session</code> records it under the current user, and only an id created that way resolves. Passing an id that was never created — or one created by a different user — raises rather than quietly opening a fresh bucket, so a typo or a stolen id fails loudly instead of misrouting state.</p></details>

<p v-pre>当您的应用程序已经将自己的标识符——对话ids，工作流程ids——作为普通的字符串参数而不是 <code>SessionId</code> ，并完全跳过提供者时; <code>SessionId</code> 是具体的创建-当时-通过合同，由 <code>create_session</code> 支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your application already mints its own identifiers — conversation ids, workflow ids — take them as ordinary string arguments rather than <code>SessionId</code>, and skip the provider entirely; <code>SessionId</code> is specifically the create-then-pass contract backed by <code>create_session</code>.</p></details>

## 会话对象

<p v-pre>两种图案都给出了一个工具 <code>Session</code> :一个在一桶存储状态之上的Aync视图。 读取一个值与 <code>await session.get(key, default=None)</code> ，写一个值与 <code>await session.set(key, value)</code> ，删除一个值与 <code>await session.delete(key)</code> . 价值被存储为JSON，所以任何JSON-序列化的圆路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both patterns give a tool a <code>Session</code>: an async view over one bucket of stored state. Read a value with <code>await session.get(key, default=None)</code>, write one with <code>await session.set(key, value)</code>, and remove one with <code>await session.delete(key)</code>. Values are stored as JSON, so anything JSON-serializable round-trips.</p></details>

<p v-pre>会话本身的标识符作为 <code>session.id</code> ——一个会话的ID从一个 <code>session_id</code> 的参数中解决，而一个注入的 <code>UserSession</code> 的 <code>None</code> ，由于它的桶是认证的用户，所以没有明显的ID.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The session's own identifier is available as <code>session.id</code> — the id for a session resolved from a <code>session_id</code> argument, and <code>None</code> for an injected <code>UserSession</code>, which has no distinct id because its bucket is the authenticated user.</p></details>

<p v-pre><code>await session.clear()</code> 空出会话状态，同时保持会话本身有效——id仍然解决，桶只是空空。 完全退休的会话，一个代理打调用 <code>end_session</code> ，删除后，ID就完全无法解决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>await session.clear()</code> empties the session's state while keeping the session itself valid — the id still resolves, the bucket is just empty. To retire a session entirely, an agent calls <code>end_session</code>, which deletes it so the id no longer resolves at all.</p></details>

## 隔离

<p v-pre>每个会话按下两个顺序键，按此顺序：经认证的用户，然后是会话代号。 命令是整个安全模型。 用户是墙; id只组织会议*在墙内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every session is keyed by two things, in this order: the authenticated user, then the session id. The order is the whole security model. The user is the wall; the id only organizes sessions *within* that wall.</p></details>

<p v-pre>根据经认证的请求，用户来自经验证的代号，而该代号是调用者无法伪造的。 两个不同的用户可以通过非常相同的会话id，并且永远不能到达对方的数据，因为每个id都是在用户身份下命名空间。 这使得一个会话ID安全地暴露出来——它穿梭在经纪人的背景和你的日志中，而它本身却一无所获。 猜测另一个用户的id无处可寻：它是在*他们的*命名空间下创建的，所以在猜测者命名空间中它根本不存在，而且调用被拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On an authenticated request the user comes from the validated token, which the caller cannot forge. Two different users can pass the very same session id and never reach each other's data, because each id is namespaced under its user's identity. This makes a session id safe to expose — it travels through the agent's context and your logs, and on its own it grants nothing. Guessing another user's id leads nowhere: it was created under *their* namespace, so in the guesser's namespace it simply does not exist and the call is rejected.</p></details>

<p v-pre>用户是该标志对象( <code>sub</code> 主张). 一些提供者发行的代号没有一个，例如一个省略 <code>sub</code> 的内省式终点。 无主题的符号不表示属于哪个用户，因此 FastMCP 按其状态键于该访问符号：没有两个符号共享状态，但当客户端获得新符号时，该状态不会结转。 为了保持状态横跨符号，请从声明中设定您的符号验证器 <code>subject</code> 您的提供者用于用户身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user is the token's subject (the <code>sub</code> claim). Some providers issue tokens without one, for example an introspection endpoint that omits <code>sub</code>. A subjectless token does not say which user it belongs to, so FastMCP keys its state to that access token instead: no two tokens share state, but the state does not carry over when the client gets a new token. To keep state across tokens, have your token verifier set <code>subject</code> from the claim your provider uses for user identity.</p></details>

<p v-pre>没有认证，就没有用户可以按键，保证也随之改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without authentication there is no user to key on, and the guarantee changes.</p></details>

<p v-pre>未校正的会话是无记名手柄：持有ID的人可以读写。 <code>create_session</code> 的IDs是不可原谅的，这让一个调用者不会绊倒到另一个会话，但这是猜想抵抗，而不是孤立——一个泄露的ID就是一个泄露的会话。 把未经认证的会话当作单租户：给一个有可信客户端的个人服务器发声，从不给租户间边界。 多租户隔离需要认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An unauthenticated session is a bearer handle: whoever holds the id can read and write it. Ids from <code>create_session</code> are unguessable, which keeps a caller from stumbling onto another session, but that is guess-resistance, not isolation — a leaked id is a leaked session. Treat unauthenticated sessions as single-tenant: sound for a personal server with one trusted client, never a boundary between tenants. Multi-tenant isolation requires authentication.</p></details>

## 储存和生命周期

<p v-pre>会话状态生活在服务器的存储后端——默认情况下的内存，或 Redis ，或服务器群必须看到相同会话时的另一共享商店。 由于商店拥有保留，它拥有过期： FastMCP 写会话状态，没有自己的TTL，所以你配置的商店是单位会话数据存在和过期。 给每个会话一个默认的生命周期，将商店包起来，这样就不用明确的TTL就可以写一个——例如 <code>key-value</code> 库的TTL-clamp包装器需要一个 <code>missing_ttl</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session state lives in the server's storage backend — in-memory by default, or Redis or another shared store when a fleet of servers must see the same sessions. Because the store owns retention, it owns expiry: FastMCP writes session state without a TTL of its own, so the store you configure is the single place session data lives and expires. To give every session a default lifetime, wrap the store so writes without an explicit TTL get one — for example, the <code>key-value</code> library's TTL-clamp wrapper takes a <code>missing_ttl</code>:</p></details>

[存储后端](/mcp/fastmcp/servers/storage-backends)

`python`

<pre v-pre><code>from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.ttl_clamp import TTLClampWrapper&#10;&#10;from fastmcp import FastMCP&#10;&#10;store = RedisStore(url="redis://localhost:6379")&#10;store = TTLClampWrapper(store, min_ttl=0, max_ttl=86400, missing_ttl=3600)&#10;&#10;mcp = FastMCP("shop", session_state_store=store)</code></pre>

<p v-pre>现在一个会话在它最后一次写完一小时后就过期了， <code>end_session</code> 仍然会立即删除一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now a session expires an hour after its last write, and <code>end_session</code> still removes one immediately.</p></details>

## 与请求状态的关系

<p v-pre>请求上下文也带有状态，通过 <code>ctx.set_state</code> 和 <code>ctx.get_state</code> ，两者解决了不同的问题。 上下文状态被限定为单个请求——一个中件和处理器在同一调用中读取的值的正确位置。 持续存在的是会话状态* 交叉* 请求。 当您需要一个值从一个工具调用到下一个工具时，到达 <code>UserSession</code> 或 <code>SessionId</code> ;当它只需要为当前请求而活时，请保持上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The request context also carries state, through <code>ctx.set_state</code> and <code>ctx.get_state</code>, and the two solve different problems. Context state is scoped to a single request — the right place for a value that a middleware sets and a handler reads within the same call. Session state is what persists *across* requests. When you need a value to survive from one tool call to the next, reach for <code>UserSession</code> or <code>SessionId</code>; when it only needs to live for the current request, keep it on the context.</p></details>

[MCP 上下文](/mcp/fastmcp/servers/context)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
