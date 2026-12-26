---
title: "fastmcp.server.middleware.ping"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.ping

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-ping.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-ping)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>平稳的中间软件保持客户端的连接</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ping middleware for keeping client connections alive.</p></details>

## 类

### `PingMiddleware`

<p v-pre>中件发送周期性 pings 来保持客户端连接的动态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that sends periodic pings to keep client connections alive.</p></details>

<p v-pre>启动每场会话的第一个消息的背景搜索任务。 任务在配置的间隔时间发送服务器到客户端的 pings，直到会话结束。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Starts a background ping task on first message from each session. The task sends server-to-client pings at the configured interval until the session ends.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_message`

`python`

<pre v-pre><code>on_message(self, context: MiddlewareContext, call_next: CallNext) -&gt; Any</code></pre>

<p v-pre>开始连接的第一个消息的调试任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start ping task on first message from a connection.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
