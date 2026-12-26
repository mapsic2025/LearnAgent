---
title: "fastmcp.server.event_store"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.event_store

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-event_store.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-event_store)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>事件Store执行由 AsyncKeyValue 支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>EventStore implementation backed by AsyncKeyValue.</p></details>

<p v-pre>本单元提供事件Store执行，使SSE的投票/可续用性 Streamable HTTP 传输得以实现。 事件使用密钥_值包的 AsyncKeyValue 协议存储，允许用户按照与ResignCachingMiddleware相同的模式配置任何兼容的后端(in-memory, Redis 等).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides an EventStore implementation that enables SSE polling/resumability for Streamable HTTP transports. Events are stored using the key_value package's AsyncKeyValue protocol, allowing users to configure any compatible backend (in-memory, Redis, etc.) following the same pattern as ResponseCachingMiddleware.</p></details>

## 类

### `EventEntry`

<p v-pre>存储事件条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stored event entry.</p></details>

### `StreamEventList`

<p v-pre>流的事件ID列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of event IDs for a stream.</p></details>

### `EventStore`

<p v-pre>事件Store执行由 AsyncKeyValue 支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>EventStore implementation backed by AsyncKeyValue.</p></details>

<p v-pre>通过存储客户端重新连接时可以重播的事件，启用SSE投票/续集。 与任何AsyncKeyValue后端(memory, Redis 等)的工作，遵循与ResignCachingMiddleware和OAuthProxy相同的模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enables SSE polling/resumability by storing events that can be replayed when clients reconnect. Works with any AsyncKeyValue backend (memory, Redis, etc.) following the same pattern as ResponseCachingMiddleware and OAuthProxy.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>storage</code> :AsyncKeyValue后端。 默认为记忆存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>storage</code>: AsyncKeyValue backend. Defaults to MemoryStore.</p></details>

<p v-pre>- <code>max_events_per_stream</code> :每个流保留的最大事件。 一定至少是1岁吧 默认100。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_events_per_stream</code>: Maximum events to retain per stream. Must be at least 1. Default 100.</p></details>

<p v-pre>- <code>ttl</code> :事件TTL在秒。 默认3600(1小时). 设置为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ttl</code>: Event TTL in seconds. Default 3600 (1 hour). Set to None for no expiration.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `store_event`

`python`

<pre v-pre><code>store_event(self, stream_id: StreamId, message: JSONRPCMessage | None) -&gt; EventId</code></pre>

<p v-pre>存储一个事件并返回其身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store an event and return its ID.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>stream_id</code> :事件所属的溪流的ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>stream_id</code>: ID of the stream the event belongs to</p></details>

<p v-pre>- <code>message</code> : JSON-RPC 要存储的信息，或没有用于煽动事件的信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message</code>: The JSON-RPC message to store, or None for priming events</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 存储事件生成的事件ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The generated event ID for the stored event</p></details>

#### `replay_events_after`

`python`

<pre v-pre><code>replay_events_after(self, last_event_id: EventId, send_callback: EventCallback) -&gt; StreamId | None</code></pre>

<p v-pre>重放指定事件ID后发生的事件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replay events that occurred after the specified event ID.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>last_event_id</code> :客户端收到的最后事件ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>last_event_id</code>: The ID of the last event the client received</p></details>

<p v-pre>- <code>send_callback</code> :向客户端发送事件的回调函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>send_callback</code>: A callback function to send events to the client</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 重播事件流的ID，如果找不到事件ID，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The stream ID of the replayed events, or None if the event ID was not found</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
