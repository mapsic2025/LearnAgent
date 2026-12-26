---
title: "fastmcp.client.caching"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.caching

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-caching.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-caching)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>一个客户端响应缓存商店，由AsyncKeyValue支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A client response cache store backed by AsyncKeyValue.</p></details>

<p v-pre>MCP SDK的客户端响应缓存( SEP -2549)通过一个可插件 <code>ResponseCacheStore</code> 协议读写;默认是每个客户端的内存LRU. 这个模块将协议修改到 <code>AsyncKeyValue</code> 键值抽象 FastMCP 已经用于其其他状态管理表面(事件存储， OAuth 代理，反应-搜索中间软件)，因此由 FastMCP 个客户端组成的机组——比如一组代理复制品——可以共享一个 Redis -后置响应缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP SDK's client response cache (SEP-2549) reads and writes through a pluggable <code>ResponseCacheStore</code> protocol; the default is a per-client in-memory LRU. This module adapts that protocol onto the <code>AsyncKeyValue</code> key-value abstraction FastMCP already uses for its other state-management surfaces (the event store, the OAuth proxy, the response-caching middleware), so a fleet of FastMCP clients — for example a set of proxy replicas — can share one Redis-backed response cache.</p></details>

<p v-pre>由于共享商店的明格器缓存了跨主机的响应，SDK要求任何定制商店上都有一个明文 <code>partition</code> (和 FastMCP 另外需要一个 <code>target_id</code> . 分区被折叠到每个存储的密钥中，因此条目绝不能在授权上下文中碰撞或漏出，适配器通过一个小的挂号信封进行每个结果的回转，该信封根据可缓存结果模型的允许列表进行验证——一个存储值，一个未知类型的名称被视作错失， 从未用名称导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because a shared store mingles cached responses across principals, the SDK requires an explicit <code>partition</code> on any custom store (and FastMCP additionally requires a <code>target_id</code>). The partition is folded into every stored key so entries can never collide or leak across authorization contexts, and the adapter round-trips each result through a small type-tagged envelope validated against an allowlist of cacheable result models — a stored value that names an unknown type is treated as a miss, never imported by name.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.caching import KeyValueResponseCacheStore&#10;from mcp.client.caching import CacheConfig&#10;from key_value.aio.stores.redis import RedisStore&#10;&#10;store = KeyValueResponseCacheStore(storage=RedisStore(url="redis://localhost"))&#10;config = CacheConfig(store=store, partition="tenant-a", target_id="weather-api")&#10;client = Client("https://example.com/mcp", mode="auto", cache=config)</code></pre>

## 类

### `KeyValueResponseCacheStore`

<p v-pre>A <code>ResponseCacheStore</code> 由任何 <code>AsyncKeyValue</code> 商店支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>ResponseCacheStore</code> backed by any <code>AsyncKeyValue</code> store.</p></details>

<p v-pre>执行SDK客户端响应缓存合同( <code>get</code> / <code>set</code> / <code>delete</code> / <code>clear</code> )，超越已经用在其他地方的密钥-值抽象 FastMCP ，因此分布式部署可以将每个客户端指向一个共享后端(memory, Redis 等). 通过一个实例作为 <code>CacheConfig(store=...)</code> ;SDK要求任何自定义商店上有一个明文 <code>partition</code> , FastMCP 另外需要一个 <code>target_id</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Implements the SDK client response cache contract (<code>get</code>/<code>set</code>/<code>delete</code>/ <code>clear</code>) over the key-value abstraction FastMCP already uses elsewhere, so a distributed deployment can point every client at one shared backend (memory, Redis, etc.). Pass an instance as <code>CacheConfig(store=...)</code>; the SDK requires an explicit <code>partition</code> on any custom store, and FastMCP additionally requires a <code>target_id</code>.</p></details>

<p v-pre>每个适配器实例拥有一个集合( <code>collection</code> )，因此 <code>clear()</code> 只影响自己的命名空间，而永远不会有另一个租户的数据。 <code>clear()</code> 需要后端支持收藏销毁或密钥点数;相对于后端支持两者都不是TTL的禁用和条目年龄(警告一次被记录).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each adapter instance owns one collection (<code>collection</code>), so <code>clear()</code> only affects its own namespace and never another tenant's data. <code>clear()</code> needs the backend to support collection destruction or key enumeration; against a backend that supports neither it is a no-op and entries age out by TTL (a warning is logged once).</p></details>

<p v-pre>SDK以防御方式包住每个商店的调用——一个提升的操作会降解为缓存错失而不是失败请求——所以这个适配器不会重新包住自己的操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The SDK wraps every store call defensively — a raised operation degrades to a cache miss rather than failing the request — so this adapter does not re-wrap its own operations.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>storage</code> : <code>AsyncKeyValue</code> 后端。 默认为进程内 <code>MemoryStore</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>storage</code>: The <code>AsyncKeyValue</code> backend. Defaults to an in-process <code>MemoryStore</code>.</p></details>

<p v-pre>- <code>collection</code> :为这个适配器条目收集命名空间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>collection</code>: Collection namespace for this adapter's entries.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get`

`python`

<pre v-pre><code>get(self, key: CacheKey) -&gt; CacheEntry | None</code></pre>

#### `set`

`python`

<pre v-pre><code>set(self, key: CacheKey, entry: CacheEntry) -&gt; None</code></pre>

#### `delete`

`python`

<pre v-pre><code>delete(self, key: CacheKey) -&gt; None</code></pre>

#### `clear`

`python`

<pre v-pre><code>clear(self) -&gt; None</code></pre>

<p v-pre>仅清除此适配器的收藏。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clear this adapter's collection only.</p></details>

<p v-pre>倾向于删除每个列出的密钥( 这使得收藏可以使用)，并回到全收集的破坏。 与支持两者的后端相对应，这是禁用(TTL的用户年龄)，警告被记录一次。 任何一条路都被标注在这个适配器自己的收藏上，所以共享商店的其他租户从不被触动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prefers deleting each enumerated key (which leaves the collection usable), and falls back to whole-collection destruction. Against a backend that supports neither, this is a no-op (entries age out by TTL) and a warning is logged once. Either path is scoped to this adapter's own collection, so a shared store's other tenants are never touched.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
