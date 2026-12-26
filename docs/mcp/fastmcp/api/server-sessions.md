---
title: "fastmcp.server.sessions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.sessions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-sessions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-sessions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>无状态会话状态：服务器侧每个用户和每个会话存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stateless session state: server-side per-user and per-session storage.</p></details>

<p v-pre>现代( 2026-07-28 ) MCP 连接通过构建是无状态的——每个请求都构建了一个新的连接，其内膜状态在请求返回时被丢弃。 这个模块提供了两种明确的方式来保持状态，跨越调用，两种方式都由服务器现有的状态存储所支持，并且都由认证的主机而不是任何客户端声明的标识符隔离。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Modern (2026-07-28) MCP connections are stateless by construction — every request builds a fresh connection whose in-memory state is discarded when the request returns. This module gives tools two explicit ways to keep state across calls, both backed by the server's existing state store and both isolated by the authenticated principal rather than by any client-declared identifier.</p></details>

<p v-pre>- <code>Session</code> : async <code>get</code> / <code>set</code> / <code>delete</code> / <code>clear</code> 在一个键下存储的单个代号，范围为 <code>(principal, session_id)</code> 对。 这是状态存取对象，一个处理器与之合作的——独立 <code>get_session(id)</code> 的值返回，为 <code>UserSession</code> 参数注入的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Session</code>: async <code>get</code>/<code>set</code>/<code>delete</code>/<code>clear</code> over a single dict stored under one key, scoped to a <code>(principal, session_id)</code> pair. This is the state-accessor object a handler works with — the value the standalone <code>get_session(id)</code> returns and the value injected for a <code>UserSession</code> parameter.</p></details>

<p v-pre>- <code>session: UserSession</code> (注射):一个每个用户桶，依赖性注射像 <code>ctx: Context</code> ，并按着请求的认证本金键。 需要认证。 <code>UserSession</code> 是注射注解;注射值为 <code>Session</code> . 它总是在认证下——没有 <code>create_session</code> ，没有提供者，没有验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>session: UserSession</code> (injected): a per-user bucket, dependency-injected like <code>ctx: Context</code> and keyed by the request's authenticated principal. Requires auth. <code>UserSession</code> is the injection annotation; the injected value is a <code>Session</code>. It is always available under auth — no <code>create_session</code>, no provider, no validation.</p></details>

<p v-pre>- <code>session_id: SessionId</code> (参数):需要串式代理供应，用独立处理解决 <code>await get_session(session_id)</code> . id由 <code>create_session</code> 铸造;一个从未创建(或由不同的主创)的id被拒绝。 这种验证是整个保证——一个无意识的id永远不会解决，所以没有什么能强制提供商注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>session_id: SessionId</code> (argument): a required string the agent supplies, resolved with the standalone <code>await get_session(session_id)</code>. The id is minted by <code>create_session</code>; an id that was never created (or was created under a different principal) is rejected. This validation is the whole guarantee — an unminted id never resolves, so nothing enforces provider registration.</p></details>

<p v-pre>- <code>SessionProvider</code> : a <code>Provider</code> 贡献 <code>create_session</code> / <code>end_session</code> 工具。 与 <code>mcp.add_provider(SessionProvider())</code> 注册，所以一个需要 <code>session_id</code> 的工具有一种薄荷ids的方法;没有它，无法创建id，所以这些工具根本无法解决一个会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>SessionProvider</code>: a <code>Provider</code> contributing <code>create_session</code> / <code>end_session</code> tools. Register it with <code>mcp.add_provider(SessionProvider())</code> so a tool that takes <code>session_id</code> has a way to mint ids; without it, no id can be created, so those tools simply cannot resolve a session.</p></details>

<p v-pre>隔离是经认证的校长，而不是会话编号。 <code>(principal, session_id)</code> 键入国指B主下的请求永远不能解决A主的密钥，无论它通过什么 <code>session_id</code> ;id只在校长内部组织会议。 没有证据，就没有主墙——会议代号是无记名能力，会议不是客户之间的界限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Isolation is the authenticated principal, not the session id. State keyed by <code>(principal, session_id)</code> means a request under principal B can never address principal A's keys, no matter what <code>session_id</code> it passes; the id only organizes sessions within a principal. Without auth there is no principal wall — a session id is a bearer capability and sessions are not a boundary between clients.</p></details>

## 函数

### `current_principal`

`python`

<pre v-pre><code>current_principal() -&gt; str | None</code></pre>

<p v-pre>当前请求的认证主机为紧凑的 JSON 字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The authenticated principal for the current request as a compact JSON string.</p></details>

<p v-pre>返回编码为紧凑JSON的 <code>(client_id, issuer, subject)</code> 三重编码，或 <code>None</code> 在未经认证的请求下返回。 一个 OAuth 客户端的两个用户，每当象征性的验证人提供一个主体时，都是不同的主机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns the <code>(client_id, issuer, subject)</code> triple encoded as compact JSON, or <code>None</code> on an unauthenticated request. Two users of one OAuth client are distinct principals whenever the token verifier supplies a subject.</p></details>

### `session_storage_key`

`python`

<pre v-pre><code>session_storage_key(principal: str | None, session_id: str) -&gt; str</code></pre>

<p v-pre>单个存储键持有会话状态 dict。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The single storage key holding a session's state dict.</p></details>

<p v-pre>由 <code>(principal, session_id)</code> 键入：主为隔离墙，id在其中组织会话。 一个会话的全州都生活在这个密钥下作为dict，所以一个密钥意味着每会话一个商店TTL, <code>end</code> 是单删除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keyed by <code>(principal, session_id)</code>: the principal is the isolation wall, the id organizes sessions within it. A session's whole state lives under this one key as a dict, so one key means one store TTL per session and <code>end</code> is a single delete.</p></details>

### `session_id_parameter_names`

`python`

<pre v-pre><code>session_id_parameter_names(fn: Callable[..., object]) -&gt; tuple[str, ...]</code></pre>

<p v-pre>函数参数名称附加注释 <code>SessionId</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Names of a function's parameters annotated with <code>SessionId</code>.</p></details>

<p v-pre>扫描解析过的类型提示 <code>Annotated[str, _SessionIdMarker()]</code> 元数据。 当提示无法解析时返回空的拖转符(那么这个函数就简单地包含不自动的会话编号描述)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scans resolved type hints for <code>Annotated[str, _SessionIdMarker()]</code> metadata. Returns an empty tuple when the hints cannot be resolved (the function then simply carries no auto-populated session-id description).</p></details>

<p v-pre><code>functools.partial</code> 是先未被封存的，因为 <code>get_type_hints</code> 拒绝一个部分对象—— FastMCP 支持将部分作为工具注册，其方案仍然从基础函数中构建，因此它的 <code>SessionId</code> 参数也必须在这里检测。 部分已绑定的参数——位置或关键词——被丢弃，与工具的实际参数表面(部分的签名已经反映了这一点)相匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>functools.partial</code> is unwrapped first, since <code>get_type_hints</code> rejects a partial object — FastMCP supports registering a partial as a tool, and its schema is still built from the underlying function, so its <code>SessionId</code> parameters must be detected here too. Parameters the partial has already bound — positionally or by keyword — are dropped, matching the tool's actual argument surface (the partial's own signature already reflects this).</p></details>

### `CurrentSession`

`python`

<pre v-pre><code>CurrentSession() -&gt; Session</code></pre>

<p v-pre>注入每个用户 <code>Session</code> 用于当前认证的本金。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inject the per-user <code>Session</code> for the current authenticated principal.</p></details>

<p v-pre>很少写明——一个 <code>session: UserSession</code> 参数被重写到这个。 规定在选择明确默认时与 <code>CurrentContext()</code> 相等。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rarely written explicitly — a <code>session: UserSession</code> parameter is rewritten to this. Provided for parity with <code>CurrentContext()</code> when an explicit default is preferred.</p></details>

### `OptionalCurrentSession`

`python`

<pre v-pre><code>OptionalCurrentSession() -&gt; Session | None</code></pre>

<p v-pre>注入每个用户 <code>Session</code> ，或 <code>None</code> 当请求未经认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inject the per-user <code>Session</code>, or <code>None</code> when the request is unauthenticated.</p></details>

<p v-pre>很少写明——一个 <code>session: UserSession | None = None</code> 参数被重写到这个。 规定与 <code>OptionalCurrentContext()</code> 平等。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Rarely written explicitly — a <code>session: UserSession | None = None</code> parameter is rewritten to this. Provided for parity with <code>OptionalCurrentContext()</code>.</p></details>

### `create_session`

`python`

<pre v-pre><code>create_session() -&gt; str</code></pre>

<p v-pre>创建新会话并返回其标识符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a new session and return its identifier.</p></details>

<p v-pre>Mints an unguessable <code>uuid4</code> ，记录当前主机拥有的初始会话，并将 id 返回为字符串。 存储并把它作为 <code>session_id</code> 后期关于坚持坚持在某场会话中陈述的论据——只有id创造了这样解决的办法。 状态由认证的本能键入，所以id在用户内部组织会话;在未经认证的连接上，id是唯一站在调用者之间的东西，这就是它之所以不可理解的原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mints an unguessable <code>uuid4</code>, records an initial session owned by the current principal, and returns the id as a string. Store it and pass it back as a <code>session_id</code> argument on later calls to persist state across a session — only an id created this way resolves. State is keyed by the authenticated principal, so the id organizes sessions within a user; on an unauthenticated connection the id is the only thing standing between callers, which is why it is unguessable.</p></details>

### `end_session`

`python`

<pre v-pre><code>end_session(session_id: SessionId) -&gt; str</code></pre>

<p v-pre>结束会话并删除其全部状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>End a session and delete all of its state.</p></details>

<p v-pre>将 id 认证为与其他任何分辨率一样( 未知或外国的 id 被拒绝)，然后删除会话的密钥，从而 id 不再解决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validates the id like any other resolution (an unknown or foreign id is rejected), then deletes the session's key so the id no longer resolves.</p></details>

## 类

### `SessionAuthError`

<p v-pre>请求注入 <code>session: UserSession</code> ，但没有认证本金。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An injected <code>session: UserSession</code> was requested with no authenticated principal.</p></details>

<p v-pre>请求的认证本片中每个用户的会话注入键，所以它只有在认证下才有意义。 一个需要无认证的交叉调用状态的工具应该取一个 <code>session_id: SessionId</code> 的论据来代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Per-user session injection keys off the request's authenticated principal, so it is only meaningful under auth. A tool that needs cross-call state without auth should take a <code>session_id: SessionId</code> argument instead.</p></details>

### `InvalidSession`

<p v-pre>届会d没有决定由现任校长设立的届会。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A session id did not resolve to a session created under the current principal.</p></details>

<p v-pre>由 <code>get_session(session_id)</code> 提出，当时的id从未被创建，或者是在不同的主创下创建的。 公开信息是故意通用的——具体原因(该id，该主语)在调试级别上登录，不返回调用者，因此攻击者无法区分"未知id"与"属于他人".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised by <code>get_session(session_id)</code> when the id was never created, or was created under a different principal. The public message is deliberately generic — the specific reason (which id, which principal) is logged at debug level, not returned to the caller, so an attacker cannot distinguish "unknown id" from "belongs to someone else".</p></details>

### `Session`

<p v-pre>亚眠接入器超过一桶 <code>(principal, session_id)</code> 状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Async accessors over one <code>(principal, session_id)</code> bucket of state.</p></details>

<p v-pre>一次会话状态是单节节，存储在一个键下。 这个dict将用户状态保存在 <code>state</code> 子词条和与之并列的小创建标记中，因此一个创建但空的会话仍然可以和缺失的会话区分开来。 <code>get</code> / <code>set</code> / <code>delete</code> 读-修改-写入子句; <code>clear</code> 空出子句，但保持会话有效; <code>end</code> 删除整个键。 写作从不强制要求TTL——保留完全属于服务器商店(在您传给的商店上配置它 <code>FastMCP(session_state_store=...)</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A session's state is a single dict stored under one key. That dict holds user state in a <code>state</code> sub-dict and a small creation marker alongside it, so a created-but-empty session is still distinguishable from a missing one. <code>get</code>/<code>set</code>/<code>delete</code> read-modify-write the sub-dict; <code>clear</code> empties the sub-dict but keeps the session valid; <code>end</code> deletes the whole key. Writes never impose a TTL — retention is entirely the server store's (configure it on the store you pass to <code>FastMCP(session_state_store=...)</code>).</p></details>

<p v-pre>同步写到一个会话比赛的读-修改-写入;会话状态很小，通常由一位代理进行串行驱动，所以这是可以接受的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Concurrent writes to one session race on the read-modify-write; session state is small and typically driven serially by one agent, so this is acceptable.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `id`

`python`

<pre v-pre><code>id(self) -&gt; str | None</code></pre>

<p v-pre>插入的每个用户会话的会话标识符，或 <code>None</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The session's identifier, or <code>None</code> for an injected per-user session.</p></details>

<p v-pre>以 <code>session_id</code> 个论点(或 <code>create_session</code> 的定案)解决的会话，这就是id. 注射 <code>UserSession</code> 的键没有明显的ID——其桶是经认证的用户——所以是 <code>None</code> ;内部主衍生的键被故意不在这里暴露。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a session resolved from a <code>session_id</code> argument (or minted by <code>create_session</code>) this is that id. An injected <code>UserSession</code> has no distinct id — its bucket is the authenticated user — so it is <code>None</code>; the internal principal-derived key is deliberately not exposed here.</p></details>

#### `get`

`python`

<pre v-pre><code>get(self, key: str, default: Any = None) -&gt; Any</code></pre>

<p v-pre>返回 <code>key</code> 的值，或者在未设定时返回 <code>default</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the value for <code>key</code>, or <code>default</code> when it is not set.</p></details>

#### `set`

`python`

<pre v-pre><code>set(self, key: str, value: Any) -&gt; None</code></pre>

<p v-pre>存储 <code>value</code> 下级 <code>key</code> ，在此会话中(读-修改-写入).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store <code>value</code> under <code>key</code> in this session (read-modify-write).</p></details>

<p v-pre>保留创建标记：只有用户状态的子dit被触动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Preserves the creation marker: only the user-state sub-dict is touched.</p></details>

#### `delete`

`python`

<pre v-pre><code>delete(self, key: str) -&gt; None</code></pre>

<p v-pre>从此会话中删除 <code>key</code> ，如果存在( 保留标记)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove <code>key</code> from this session, if present (preserves the marker).</p></details>

#### `clear`

`python`

<pre v-pre><code>clear(self) -&gt; None</code></pre>

<p v-pre>清空会话的用户状态，但保留会话的有效性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Empty the session's user state but keep the session valid.</p></details>

<p v-pre>用户状态子dit在创建标记保持原位时重置为空，所以一个已清除的会话仍然通过 <code>get_session</code> 解决。 要完全取消会话，请使用 <code>end</code> ( <code>end_session</code> 所谓的).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user-state sub-dict is reset to empty while the creation marker stays in place, so a cleared session still resolves through <code>get_session</code>. To invalidate a session entirely, use <code>end</code> (what <code>end_session</code> calls).</p></details>

#### `end`

`python`

<pre v-pre><code>end(self) -&gt; None</code></pre>

<p v-pre>取消会话的无效性——删除其唯一关键和全部状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Invalidate the session — delete its one key and all of its state.</p></details>

<p v-pre>之后，id不再通过 <code>get_session</code> 解决。 <code>end_session</code> 所呼之谓; <code>clear</code> 仅是空虚状态，并保持会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After this the id no longer resolves through <code>get_session</code>. This is what <code>end_session</code> calls; <code>clear</code> only empties state and keeps the session.</p></details>

### `UserSession`

<p v-pre>给每个用户注入的会话注释标记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Annotation marker for the injected per-user session.</p></details>

<p v-pre>A <code>session: UserSession</code> 参数是依赖性注入的，如 <code>ctx: Context</code> : 由请求的认证本金键键，不包含在输入方案内，并且需要认证(它加高 <code>SessionAuthError</code> ，没有本金). 它与注射*注*和注射类型相乘——一个处理器收到的值是 <code>UserSession</code> ，该值是子类 <code>Session</code> ，因此 <code>await session.get(...)</code> , <code>.set</code> , <code>.delete</code> , <code>.clear</code> ，所有工作都与任何其他 <code>Session</code> 上的工作完全一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>session: UserSession</code> parameter is dependency-injected like <code>ctx: Context</code>: keyed by the request's authenticated principal, excluded from the input schema, and requiring auth (it raises <code>SessionAuthError</code> with no principal). It doubles as the injection *annotation* and the injected type — the value a handler receives is a <code>UserSession</code>, which subclasses <code>Session</code>, so <code>await session.get(...)</code>, <code>.set</code>, <code>.delete</code>, and <code>.clear</code> all work exactly as on any other <code>Session</code>.</p></details>

<p v-pre>与 <code>session_id: SessionId</code> 不同，每个用户桶需要没有 <code>create_session</code> ，没有 <code>SessionProvider</code> ，也没有验证——它总是在auth下可用，直接由调用者的身份键入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unlike <code>session_id: SessionId</code>, the per-user bucket needs no <code>create_session</code>, no <code>SessionProvider</code>, and no validation — it is always available under auth, keyed directly by the caller's identity.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.sessions import UserSession&#10;&#10;@mcp.tool&#10;async def remember(fact: str, session: UserSession) -&gt; str:&#10;    await session.set("fact", fact)&#10;    return "noted"</code></pre>

<p v-pre>子类 <code>Session</code> 只使框架的基于类型注射检测器可以按键关闭;它没有增加自身的行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses <code>Session</code> only so the framework's type-based injection detector can key off it; it adds no behavior of its own.</p></details>

### `SessionProvider`

<p v-pre>提供会场生命周期工具的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider contributing the session lifecycle tools.</p></details>

<p v-pre>当一个工具宣布一个 <code>session_id: SessionId</code> 参数时，注册它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register it whenever a tool declares a <code>session_id: SessionId</code> argument:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.sessions import SessionProvider&#10;&#10;mcp.add_provider(SessionProvider())</code></pre>

<p v-pre>登记了两种工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It registers two tools:</p></details>

<p v-pre>- <code>create_session()</code> 薄荷可知 <code>uuid4</code> ，记录会话，并返回ID.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>create_session()</code> mints an unguessable <code>uuid4</code>, records the session, and returns the id.</p></details>

<p v-pre>- <code>end_session(session_id)</code> 取消会话，并删除其状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>end_session(session_id)</code> invalidates that session and deletes its state.</p></details>

<p v-pre>它拥有没有存储(会话状态生活在服务器配置的 <code>session_state_store</code> )，并且强制不使用TTL(保留是商店的). 它的存在是为了薄荷和结束自有会话ID. 注册没有强制：如果没有提供者，无法创建ID，所以每个 <code>get_session(...)</code> 都拒绝——一个没有提供者的 <code>session_id</code> 工具根本无法解决一个会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It owns no storage (session state lives in the server's configured <code>session_state_store</code>) and imposes no TTL (retention is the store's). It exists to mint and end owned session ids. Registration is not enforced: with no provider, no id can be created, so every <code>get_session(...)</code> rejects — a <code>session_id</code> tool without a provider simply cannot resolve a session.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
