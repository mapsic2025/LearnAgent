---
title: "fastmcp.utilities.token_cache"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.token_cache

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-token_cache.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-token_cache)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于符号验证结果的内存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In-memory cache for token verification results.</p></details>

<p v-pre>为 <code>AccessToken</code> 对象提供通用的TTL缓存，旨在减少不透明托肯验证时的重复网络调用。 只有*成功* 核查才应缓存;每次请求都必须重审错误和失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provides a generic TTL-based cache for <code>AccessToken</code> objects, designed to reduce repeated network calls during opaque-token verification. Only *successful* verifications should be cached; errors and failures must be retried on every request.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp.utilities.token_cache import TokenCache&#10;&#10;cache = TokenCache(ttl_seconds=300, max_size=10000)&#10;&#10;# On cache miss, call the upstream verifier and store the result.&#10;hit, token = cache.get(raw_token)&#10;if not hit:&#10;    token = await _call_upstream(raw_token)&#10;    if token is not None:&#10;        cache.set(raw_token, token)</code></pre>

## 类

### `TokenCache`

<p v-pre>TTL基于 <code>AccessToken</code> 对象的内存缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>TTL-based in-memory cache for <code>AccessToken</code> objects.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- SHA-256散列缓存键(固定大小，无论符号长度).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- SHA-256 hashed cache keys (fixed size, regardless of token length).</p></details>

<p v-pre>- 遵守配置的 <code>ttl_seconds</code> 和信使本身 <code>expires_at</code> 的主张(以任何更早者为准)的每进TTL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Per-entry TTL that respects both the configured <code>ttl_seconds</code> and the token's own <code>expires_at</code> claim (whichever is sooner).</p></details>

<p v-pre>- 隐藏处满时FIFO驱逐范围很窄</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Bounded size with FIFO eviction when the cache is full.</p></details>

<p v-pre>- 定期清理过期的条目，防止无限制的增长。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Periodic cleanup of expired entries to prevent unbounded growth.</p></details>

<p v-pre>- 既在商店中又在检索上防守深层拷贝，以防止调用者改变缓存值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Defensive deep copies on both store and retrieve to prevent callers from mutating cached values.</p></details>

<p v-pre>当 <code>ttl_seconds</code> 是 <code>None</code> 或 <code>0</code> ，或 <code>max_size</code> 是 <code>0</code> 时，缓存是被禁用。 负值提升 <code>ValueError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Caching is disabled when <code>ttl_seconds</code> is <code>None</code> or <code>0</code>, or when <code>max_size</code> is <code>0</code>. Negative values raise <code>ValueError</code>.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `enabled`

`python`

<pre v-pre><code>enabled(self) -&gt; bool</code></pre>

<p v-pre>是否正在缓存返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return whether caching is active.</p></details>

#### `get`

`python`

<pre v-pre><code>get(self, token: str) -&gt; tuple[bool, AccessToken | None]</code></pre>

<p v-pre>查找缓存的验证结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Look up a cached verification result.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- <code>(True, AccessToken)</code> 缓存命中， <code>(False, None)</code> 失事</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>(True, AccessToken)</code> on a cache hit, <code>(False, None)</code> on a miss</p></details>

<p v-pre>- 或当缓冲器被禁用时。 归来 <code>AccessToken</code> 是深</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- or when caching is disabled. The returned <code>AccessToken</code> is a deep</p></details>

<p v-pre>- 复制这个可以变异。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- copy that is safe to mutate.</p></details>

#### `set`

`python`

<pre v-pre><code>set(self, token: str, result: AccessToken) -&gt; None</code></pre>

<p v-pre>存储* 成功* 核查结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store a *successful* verification result.</p></details>

<p v-pre>只有成功的核查才应缓存。 失败(不活动符号，缺失的瞄准镜，HTTP错误，超时)不得缓存，以免瞬间问题产生粘性假负片。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only successful verifications should be cached. Failures (inactive tokens, missing scopes, HTTP errors, timeouts) must not be cached so that transient problems do not produce sticky false negatives.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
