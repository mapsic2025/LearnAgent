---
title: "fastmcp.client.messages"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.messages

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-messages.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-messages)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.client.messages 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.messages module.</p></details>

## 类

### `MessageHandler`

<p v-pre>此类用于处理 MCP 发送给客户端的消息：通知和传输级例外。 用户可以覆盖任何钩子。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class is used to handle MCP messages sent to the client: notifications and transport-level exceptions. Users can override any of the hooks.</p></details>

<p v-pre>服务器启动的* 请求*( 平，采样，根) 从未到达这个处理器：稳定 MCP SDK v2's <code>message_handler</code> 合同只交付 <code>ServerNotification | Exception</code> ，所以请求这里没有线路。 这些答案是通过 <code>Client</code> 的专注回调—— <code>sampling_handler=</code> , <code>roots=</code> , <code>elicitation_handler=</code> ——来回答的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-initiated *requests* (ping, sampling, roots) never reach this handler: the stable MCP SDK v2's <code>message_handler</code> contract only delivers <code>ServerNotification | Exception</code>, so a request has no wire path here. Those are answered through the <code>Client</code>'s dedicated callbacks instead — <code>sampling_handler=</code>, <code>roots=</code>, and <code>elicitation_handler=</code>.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `dispatch`

`python`

<pre v-pre><code>dispatch(self, message: Message) -&gt; None</code></pre>

#### `on_message`

`python`

<pre v-pre><code>on_message(self, message: Message) -&gt; None</code></pre>

#### `on_notification`

`python`

<pre v-pre><code>on_notification(self, message: mcp_types.ServerNotification) -&gt; None</code></pre>

#### `on_exception`

`python`

<pre v-pre><code>on_exception(self, message: Exception) -&gt; None</code></pre>

#### `on_progress`

`python`

<pre v-pre><code>on_progress(self, message: mcp_types.ProgressNotification) -&gt; None</code></pre>

#### `on_logging_message`

`python`

<pre v-pre><code>on_logging_message(self, message: mcp_types.LoggingMessageNotification) -&gt; None</code></pre>

#### `on_tool_list_changed`

`python`

<pre v-pre><code>on_tool_list_changed(self, message: mcp_types.ToolListChangedNotification) -&gt; None</code></pre>

#### `on_resource_list_changed`

`python`

<pre v-pre><code>on_resource_list_changed(self, message: mcp_types.ResourceListChangedNotification) -&gt; None</code></pre>

#### `on_prompt_list_changed`

`python`

<pre v-pre><code>on_prompt_list_changed(self, message: mcp_types.PromptListChangedNotification) -&gt; None</code></pre>

#### `on_resource_updated`

`python`

<pre v-pre><code>on_resource_updated(self, message: mcp_types.ResourceUpdatedNotification) -&gt; None</code></pre>

#### `on_cancelled`

`python`

<pre v-pre><code>on_cancelled(self, message: mcp_types.CancelledNotification) -&gt; None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
