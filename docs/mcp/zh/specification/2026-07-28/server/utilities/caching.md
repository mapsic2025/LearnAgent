---
title: "缓存"
outline: 2
prev: false
next: false
editLink: false
---

# 缓存

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/server/utilities/caching.mdx)

> Caching
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )支持缓存以取得一些结果。 这使得客户端可以缓存响应，减少不必要的重排。 缓存是对改变通知的补充——这两种机制可以共存。

[change notifications](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/caching#interaction-with-notifications)

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) supports caching for some results. This allows clients to cache responses and reduce unnecessary re-fetching. Caching is complementary to change notifications—both mechanisms can coexist.</p></details>

## 可缓存的结果

服务器 必须 包括了对结果的缓存提示，由以下操作返回： `resultType: "complete"` :

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST include caching hints on results with &#96;resultType: "complete"&#96; returned by the following operations:</p></details>

- `server/discover`

- `tools/list`

- `prompts/list`

- `resources/list`

- `resources/templates/list`

- `resources/read`

与 `resultType: "input_required"` (参见多回路请求) 的中期结果不能缓存，并且没有带缓存提示。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>Interim results with &#96;resultType: "input_required"&#96; (see multi round-trip requests) are not cacheable and carry no caching hints.</p></details>

## 缓存键

通过请求方法与影响结果的请求参数(例如 `resources/read` 的 `uri` ，或pagized列表请求的 `cursor` )一起确定缓存响应。 客户端 不得 服务于缓存回复，用于处理其方法或参数与生成该请求的不同请求。

<details class="mcp-en"><summary>英文对照</summary><p>A cached response is identified by the request method together with the request parameters that affect the result (for example, the &#96;uri&#96; for &#96;resources/read&#96;, or the &#96;cursor&#96; for paginated list requests). Clients MUST NOT serve a cached response for a request whose method or parameters differ from the request that produced it.</p></details>

通过多轮请求机制重新测试请求所产生的结果——即载有 `inputResponses` 或 `requestState` 的请求—— 不得 被缓存，因为它们依赖于不属于缓存密钥部分的投入。

[多轮往返请求（MRTR）](/mcp/zh/specification/2026-07-28/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>Results produced by retrying a request through the multi round-trip requests mechanism—that is, requests carrying &#96;inputResponses&#96; or &#96;requestState&#96;—MUST NOT be cached, as they depend on inputs that are not part of the cache key.</p></details>

## 缓存模型

MCP 中可缓存结果使用两个字段向客户端提供缓存提示：

<details class="mcp-en"><summary>英文对照</summary><p>Cacheable Results in MCP use two fields to provide caching hints to clients:</p></details>

-&lt;b&gt;Time-to-live(TTL) Field&lt;/b&gt;, `ttlMs` ，是一个以毫秒表示的整数值，指定客户端认为结果新鲜多久。 可以 .

<details class="mcp-en"><summary>英文对照</summary><p>- The &lt;b&gt;Time-to-live (TTL) Field&lt;/b&gt;, &#96;ttlMs&#96;, is an integer value in milliseconds specifying how long the client MAY consider the result fresh.</p></details>

-&lt;b&gt;缓存范围字段&lt;/b&gt;, `cacheScope` ，表示缓存响应的预期范围，有的 `"public"` ，有的 `"private"` .

<details class="mcp-en"><summary>英文对照</summary><p>- The &lt;b&gt;Cache Scope Field&lt;/b&gt;, &#96;cacheScope&#96;, indicates the intended scope of the cached response, either &#96;"public"&#96; or &#96;"private"&#96;.</p></details>

### 时间到生活( TTL) 字段

`ttlMs` 是服务端提示，表示客户端可将结果视为新鲜的时长，单位为毫秒。 语义学类似于HTTP `Cache-Control: max-age` .

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;ttlMs&#96; field is a hint from the server indicating how long, in milliseconds, the client MAY consider the result fresh. Semantics are analogous to HTTP &#96;Cache-Control: max-age&#96;.</p></details>

-如果 `ttlMs` 是 `0` ，则反应 应该 立即视为停滞。 客户端 可以 每次需要结果时都会重新调试。

<details class="mcp-en"><summary>英文对照</summary><p>- If &#96;ttlMs&#96; is &#96;0&#96;, the response SHOULD be considered immediately stale. The client MAY re-fetch every time the result is needed.</p></details>

-如果 `ttlMs` 是正数，客户端 应该 在收到回复后，认为结果对这许多毫秒来说是新鲜的。

<details class="mcp-en"><summary>英文对照</summary><p>- If &#96;ttlMs&#96; is positive, the client SHOULD consider the result fresh for that many milliseconds after receiving the response.</p></details>

-如果 `ttlMs` 缺席，客户 应该 假设默认 `0` (即刻stale)，并依靠自己隐蔽的休眠症或通知。 这只应在旧服务器版本中出现。

<details class="mcp-en"><summary>英文对照</summary><p>- If &#96;ttlMs&#96; is absent, clients SHOULD assume a default of &#96;0&#96; (immediately stale) and rely on their own caching heuristics or notifications. This should only occur in older server versions.</p></details>

-如果 `ttlMs` 是负的，客户 应该 忽略它，视之为 `0` .

<details class="mcp-en"><summary>英文对照</summary><p>- If &#96;ttlMs&#96; is negative, clients SHOULD ignore it and treat it as &#96;0&#96;.</p></details>

服务器 必须 提供了 `ttlMs` 值，即 `>= 0` .

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST provide a &#96;ttlMs&#96; value that is &#96;&gt;= 0&#96;.</p></details>

**说明**

TTL是一个新鲜的提示，而不是保证。 服务器 可以 在TTL过期前更改基础数据。 TTL告诉客户端它能合理避免重排，而不是保证数据保持不变的时间。

<details class="mcp-en"><summary>英文对照</summary><p>TTL is a freshness hint, not a guarantee. Servers MAY change the underlying data before the TTL expires. The TTL tells the client how long it can reasonably avoid re-fetching, not how long the data is guaranteed to remain unchanged.</p></details>

#### 新鲜度计算

一个客户端记录了当地收到回复的时间( `t_received` ). 答复被认为是新鲜的，同时：

<details class="mcp-en"><summary>英文对照</summary><p>A client records the local time at which the response was received (&#96;t_received&#96;). The response is considered fresh while:</p></details>

<pre v-pre><code>now &lt; t_received + ttlMs</code></pre>

TTL一旦到期，回复就僵化，客户端 应该 在下次访问时重新拉近。

<details class="mcp-en"><summary>英文对照</summary><p>Once the TTL expires, the response is stale and the client SHOULD re-fetch on next access.</p></details>

不应 客户端将TTL视为一个触发自动背景反射的投票间隔。 TTL是一个新鲜度提示：客户端在需要数据时检查新鲜度，只有在stale 时才会重新调整fets. 选择投票的实现 必须 适用焦急和退赛。

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD NOT treat TTL as a polling interval that triggers automatic background refetches. The TTL is a freshness hint: the client checks freshness when it needs the data, and re-fetches only if stale. Implementations that do choose to poll MUST apply jitter and backoff.</p></details>

客户端 可以 如果有理由相信数据已经改变，则在TTL过期前重新调试(例如，在工具调用中收到一个意外错误，表明没有找到方法或参数无效).

<details class="mcp-en"><summary>英文对照</summary><p>Clients MAY re-fetch before the TTL expires if they have reason to believe the data has changed (e.g., receiving an unexpected error on a tool call indicating the method was not found or the parameters were invalid).</p></details>

客户端 可以 服务于在重排时出现错误时(如网络问题，服务器下架时间)的stale reswer.

<details class="mcp-en"><summary>英文对照</summary><p>Clients MAY serve stale responses if errors occur during re-fetching (e.g., network issues, server downtime).</p></details>

### 缓存范围字段

`cacheScope` 字段控制谁可以缓存一个响应，类似于HTTP `Cache-Control: public` vs `Cache-Control: private` .

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;cacheScope&#96; field controls who may cache a response, analogous to HTTP &#96;Cache-Control: public&#96; vs &#96;Cache-Control: private&#96;.</p></details>

| 值<br><small>Value</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `"public"` | 答复中不包含用户特定数据。 任何客户端，共享网关，或缓存代理 可以 存储并服务缓存回复给任何用户。<br><small>The response does not contain user-specific data. Any client, shared gateway, or caching proxy MAY store and serve the cached response to any user.</small> |
| `"private"` | 答复中包含的私人数据并非意在调用者之间共享。 缓存反应 可以 重复使用，用于同一授权背景。 Caches 不得 跨授权背景共享(例如不同的访问符需要不同的缓存).<br><small>The response contains private data that is not meant to be shared between callers. Cached responses MAY be reused for the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g. a different access token requires a different cache).</small> |

#### 选择缓存范围

- `"public"` 适合所有用户相同的工具、提示和资源模板清单。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"public"&#96; is appropriate for lists of tools, prompts, and resource templates when they are identical for all users.</p></details>

- `"private"` 适用于 `resources/read` 依赖于认证用户的结果，或适用于每个用户不同过滤的列表结果。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"private"&#96; is appropriate for &#96;resources/read&#96; results that depend on the authenticated user, or for filtered list results that vary per user.</p></details>

## 与通知的互动

TTL和服务器推力通知是互补的：

<details class="mcp-en"><summary>英文对照</summary><p>TTL and server-push notifications are complementary:</p></details>

-一个服务器 可以 提供 `ttlMs` ，其能力不设广告 `listChanged: true` . 在这种情况下，客户端完全依赖于基于TTL的新鲜度。

<details class="mcp-en"><summary>英文对照</summary><p>- A server MAY provide &#96;ttlMs&#96; without advertising &#96;listChanged: true&#96; in its capabilities. In this case, the client relies entirely on TTL-based freshness.</p></details>

-一个服务器 可以 广告 `listChanged: true` 并提供 `ttlMs` . 在这种情况下，客户端可以使用TTL来避免在通知之间不必要的反射，而通知起到即时无效信号的作用。

<details class="mcp-en"><summary>英文对照</summary><p>- A server MAY advertise &#96;listChanged: true&#96; and provide &#96;ttlMs&#96;. In this case, the client can use the TTL to avoid unnecessary refetches between notifications, and the notification acts as an immediate invalidation signal.</p></details>

当收到相关通知而缓存回复仍为新鲜时，通知会使缓存回复无效，应立即考虑暂停。 对于缓存 `resources/read` 的结果，相关通知是该资源或该资源的子资源 `notifications/resources/updated` .

[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>When a relevant notification is received while a cached response is still fresh, the notification invalidates the cached response and it should be considered immediately stale. For a cached &#96;resources/read&#96; result, the relevant notification is &#96;notifications/resources/updated&#96; for that resource or a sub-resource of it.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Client-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Client: { tools: [...], ttlMs: 300000 }&#10;    Note over Client: Cache response, fresh for 5 min&#10;&#10;    Note over Client: 2 minutes later...&#10;    Client-&gt;&gt;Client: Need tools list → cache still fresh, use cached&#10;&#10;    Note over Client: 3 minutes later (TTL expired)...&#10;    Client-&gt;&gt;Client: Need tools list → cache stale&#10;    Client-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Client: { tools: [...], ttlMs: 300000 }&#10;&#10;    Note over Server: Tools change before TTL expires&#10;    Server--&gt;&gt;Client: notifications/tools/list_changed&#10;    Note over Client: Invalidate cache immediately&#10;    Client-&gt;&gt;Server: tools/list&#10;    Server--&gt;&gt;Client: { tools: [...], ttlMs: 300000 }</code></pre>

## 与 PGINTE 的相互作用

当列表结果被 paged 时，每个页面都是独立的缓存响应——与 HTTP `Cache-Control` 如何处理 paged 资源一致。

[分页](/mcp/zh/specification/2026-07-28/server/utilities/pagination)

<details class="mcp-en"><summary>英文对照</summary><p>When a list result is paginated, each page is an independently cacheable response—consistent with how HTTP &#96;Cache-Control&#96; treats paginated resources.</p></details>

-每页回复都带有自己的 `ttlMs` 值。 每个页面的新气时钟从收到该页面时开始。

<details class="mcp-en"><summary>英文对照</summary><p>- Each page response carries its own &#96;ttlMs&#96; value. The freshness clock for each page starts at the time that page was received.</p></details>

- 服务器 可以 返回不同页面上的不同的 `ttlMs` 值(例如，稳定列表早期的TTL较长，最终页短 TTL较短).

<details class="mcp-en"><summary>英文对照</summary><p>- Servers MAY return different &#96;ttlMs&#96; values on different pages (e.g., a longer TTL for early pages of a stable list, a shorter TTL for the final page).</p></details>

-当缓存页面过期时，客户端 应该 使用其光标重新勾画该页面。

<details class="mcp-en"><summary>英文对照</summary><p>- When a cached page expires, the client SHOULD re-fetch that page using its cursor.</p></details>

-没有跨页一致性保证。 如果在获取页面之间发生基础数据变化，客户端可能会观察到重复或漏洞。

<details class="mcp-en"><summary>英文对照</summary><p>- There is no cross-page consistency guarantee. If the underlying data changes between page fetches, clients may observe duplicates or gaps.</p></details>

- 客户端需要完整列表的一致快照 应该 从开始重排(没有光标).

<details class="mcp-en"><summary>英文对照</summary><p>- Clients that require a consistent snapshot of the full list SHOULD re-fetch from the beginning (without a cursor).</p></details>

-如果光标无效(例如服务器返回一个先前有效的光标错误)，客户端 应该 放弃所有缓存页面，并从开始重新牵引。

<details class="mcp-en"><summary>英文对照</summary><p>- If a cursor becomes invalid (e.g., the server returns an error for a previously valid cursor), the client SHOULD discard all cached pages and re-fetch from the beginning.</p></details>

服务器 必须 对所有响应页面应用相同的 `cacheScope` ，用于给定列表请求。 例如，如果 `tools/list` 回复的首页有 `cacheScope: "private"` ，则该请求之后的所有页 必须 也是 `"private"` .

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST apply the same &#96;cacheScope&#96; to all response pages for a given list request. For example, if the first page of a &#96;tools/list&#96; response has &#96;cacheScope: "private"&#96;, all subsequent pages for that request MUST also be &#96;"private"&#96;.</p></details>

## 安全注意事项

A `cacheScope` of `"public"` 表示该响应不包含用户特定数据，可以安全共享。 服务器 必须 注意，即使结果来自一个经认证的终点，但有 `"public"` `cacheScope` 个响应的响应也可能被调用者共享。 例如，一个经认证的 `tools/list` 调用中带有 `"public"` `cacheScope` 的"结果"可能被客户端缓存，并且可能在初始请求的授权上下文之外共享(即不同的访问符可以杠杆同一缓存).

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;cacheScope&#96; of &#96;"public"&#96; indicates that the response does not contain user-specific data and can be safely shared. Servers MUST be aware that responses with a &#96;"public"&#96; &#96;cacheScope&#96; may be shared between callers even if the Result is coming from an authenticated endpoint. For example, the Result from an authenticated &#96;tools/list&#96; call with a &#96;"public"&#96; &#96;cacheScope&#96; may be cached by a client and may be shared outside of the initial request's authorization context (i.e. different access tokens can leverage the same cache).</p></details>

服务器执行器：

<details class="mcp-en"><summary>英文对照</summary><p>Server implementors:</p></details>

-确保 `cacheScope` 正确反映原始人意图中的能见度。

<details class="mcp-en"><summary>英文对照</summary><p>- should ensure that the &#96;cacheScope&#96; correctly reflects the intended visibility of the primitive.</p></details>

- 必须 应用适当的每门原始进入控制， 不得 仅依靠 `cacheScope` 防止未经授权进入原始人。

<details class="mcp-en"><summary>英文对照</summary><p>- MUST apply appropriate per-primitive access controls, and MUST NOT rely on &#96;cacheScope&#96; alone to prevent unauthorized access to primitives.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
