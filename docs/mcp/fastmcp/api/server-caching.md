---
title: "fastmcp.server.caching"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.caching

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-caching.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-caching)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器级缓存提示 FastMCP ( SEP -2549).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-level cache hints for FastMCP (SEP-2549).</p></details>

<p v-pre>A FastMCP 服务器选择每个 SDK可切换结果，通过设置 <code>cache_ttl</code> (秒) 和在 <code>FastMCP</code> 构造器上选择 <code>cache_scope</code> ，将它释放到客户端缓存中。 默认情况下，一个服务器级值适用于 <code>tools/list</code> , <code>prompts/list</code> , <code>resources/list</code> , <code>resources/templates/list</code> , <code>resources/read</code> ，以及 <code>server/discover</code> . 个人资源读取可以通过返回一个 <code>ResourceResult</code> ，每读 <code>ttl_ms</code> 和 <code>cache_scope</code> 提示来覆盖服务器提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server opts every SDK-cacheable result it emits into client-side caching by setting <code>cache_ttl</code> (seconds) and, optionally, <code>cache_scope</code> on the <code>FastMCP</code> constructor. By default, one server-level value applies to <code>tools/list</code>, <code>prompts/list</code>, <code>resources/list</code>, <code>resources/templates/list</code>, <code>resources/read</code>, and <code>server/discover</code>. Individual resource reads can override the server hint by returning a <code>ResourceResult</code> with per-read <code>ttl_ms</code> and <code>cache_scope</code> hints.</p></details>

<p v-pre>FastMCP 将服务器提示传递给SDK低级 <code>Server(cache_hints=...)</code> ，其跑者通过 <code>apply_cache_hint</code> 在每一个可缓存结果上填 <code>ttlMs</code> / <code>cacheScope</code> ，使任何字段都留下一个处理器组，明确未受任何影响。 荣誉是现代唯一的，并且选择在客户端上：一个暗示的服务器是惰性的，除非客户端通过 <code>cache=</code> ，并谈判 <code>2026-07-28</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP passes the server hint through to the SDK low-level <code>Server(cache_hints=...)</code>, whose runner fills <code>ttlMs</code>/<code>cacheScope</code> on every cacheable result via <code>apply_cache_hint</code>, leaving any field a handler set explicitly untouched. Honoring is modern-only and opt-in on the client: a hinted server is inert unless the client passes <code>cache=</code> and negotiates <code>2026-07-28</code>.</p></details>

## 函数

### `build_cache_hints`

`python`

<pre v-pre><code>build_cache_hints(cache_ttl: int | None, cache_scope: CacheScope | None) -&gt; dict[CacheableMethod, CacheHint] | None</code></pre>

<p v-pre>构建SDK低级服务器的每款方法 <code>CacheHint</code> 地图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build the per-method <code>CacheHint</code> map for the SDK low-level server.</p></details>

<p v-pre><code>cache_ttl</code> 以秒计，并转换为线的毫秒。 当 <code>cache_ttl</code> 是 <code>None</code> 时，服务器发出没有提示，因此其线条输出与从未设置过一个的服务器完全相同;没有 <code>cache_ttl</code> 的给定 <code>cache_scope</code> 是毫无意义的(客户端门在TTL存在上缓缓)，被拒绝而不是默默忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>cache_ttl</code> is in seconds and is converted to the wire's milliseconds. When <code>cache_ttl</code> is <code>None</code> the server emits no hint, so its wire output is identical to a server that never set one; a <code>cache_scope</code> given without a <code>cache_ttl</code> is meaningless (the client gates caching on the presence of a TTL) and is rejected rather than silently ignored.</p></details>

<p v-pre>返回 <code>None</code> 当没有设置提示时，或者在其它情况下对SDK 缓存方法应用相同的提示的地图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns <code>None</code> when no hint is set, or a map applying the same hint to every SDK-cacheable method otherwise.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果 <code>cache_ttl</code> 不是正数，或者 <code>cache_scope</code> 是设置没有 <code>cache_ttl</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If <code>cache_ttl</code> is not positive, or if <code>cache_scope</code> is set without <code>cache_ttl</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
