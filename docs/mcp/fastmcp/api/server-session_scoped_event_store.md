---
title: "fastmcp.server.session_scoped_event_store"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.session_scoped_event_store

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-session_scoped_event_store.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-session_scoped_event_store)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Streamable HTTP 活动存储的轻量级会话范围界定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lightweight session scoping for Streamable HTTP event stores.</p></details>

## 类

### `SessionScopedEventStore`

<p v-pre>事件Store适配器，将流式ID隔离到一个传输会话中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>EventStore adapter that isolates stream IDs to one transport session.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `store_event`

`python`

<pre v-pre><code>store_event(self, stream_id: StreamId, message: JSONRPCMessage | None) -&gt; EventId</code></pre>

#### `replay_events_after`

`python`

<pre v-pre><code>replay_events_after(self, last_event_id: EventId, send_callback: EventCallback) -&gt; StreamId | None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
