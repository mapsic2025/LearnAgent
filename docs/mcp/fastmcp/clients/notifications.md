---
title: "通知"
editLink: false
prev: false
next: false
outline: 2
---

# 通知

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/notifications.mdx) · [中文站对照](https://fastmcp.cn/clients/notifications)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>处理服务器发送的列表更改和其他事件通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle server-sent notifications for list changes and other events.</p></details>

**引入版本**　2.9.1

<p v-pre>当您需要响应服务器侧的修改时，如工具列表更新或资源修改时使用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this when you need to react to server-side changes like tool list updates or resource modifications.</p></details>

<p v-pre>MCP 服务器可以发送通知，告知客户端状态变化。 信息处理器为处理这些通知提供了统一的方式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP servers can send notifications to inform clients about state changes. The message handler provides a unified way to process these notifications.</p></details>

## 处理通知

<p v-pre>最简单的方法是接收所有消息和过滤器的函数，用于您所关心的通知：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The simplest approach is a function that receives all messages and filters for the notifications you care about:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;&#10;async def message_handler(message):&#10;    """Handle MCP notifications from the server."""&#10;    if hasattr(message, 'method'):&#10;        method = message.method&#10;&#10;        if method == "notifications/tools/list_changed":&#10;            print("Tools have changed - refresh tool cache")&#10;        elif method == "notifications/resources/list_changed":&#10;            print("Resources have changed")&#10;        elif method == "notifications/prompts/list_changed":&#10;            print("Prompts have changed")&#10;        elif method == "notifications/resources/updated":&#10;            print("A resource was updated")&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    message_handler=message_handler,&#10;)</code></pre>

## 消息处理器类

<p v-pre>对于精细的瞄准，子类 <code>MessageHandler</code> 使用特定的钩：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For fine-grained targeting, subclass <code>MessageHandler</code> to use specific hooks:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.messages import MessageHandler&#10;import mcp_types&#10;&#10;class MyMessageHandler(MessageHandler):&#10;    async def on_tool_list_changed(&#10;        self, notification: mcp_types.ToolListChangedNotification&#10;    ) -&gt; None:&#10;        """Handle tool list changes."""&#10;        print("Tool list changed - refreshing available tools")&#10;&#10;    async def on_resource_list_changed(&#10;        self, notification: mcp_types.ResourceListChangedNotification&#10;    ) -&gt; None:&#10;        """Handle resource list changes."""&#10;        print("Resource list changed")&#10;&#10;    async def on_prompt_list_changed(&#10;        self, notification: mcp_types.PromptListChangedNotification&#10;    ) -&gt; None:&#10;        """Handle prompt list changes."""&#10;        print("Prompt list changed")&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    message_handler=MyMessageHandler(),&#10;)</code></pre>

### 处理器模板

`python`

<pre v-pre><code>from fastmcp.client.messages import MessageHandler&#10;import mcp_types&#10;&#10;class MyMessageHandler(MessageHandler):&#10;    async def on_message(self, message) -&gt; None:&#10;        """Called for every notification and transport exception."""&#10;        pass&#10;&#10;    async def on_exception(self, exception: Exception) -&gt; None:&#10;        """Called for transport-level exceptions."""&#10;        pass&#10;&#10;    async def on_notification(&#10;        self, notification: mcp_types.ServerNotification&#10;    ) -&gt; None:&#10;        """Called for notifications (fire-and-forget)."""&#10;        pass&#10;&#10;    async def on_tool_list_changed(&#10;        self, notification: mcp_types.ToolListChangedNotification&#10;    ) -&gt; None:&#10;        """Called when the server's tool list changes."""&#10;        pass&#10;&#10;    async def on_resource_list_changed(&#10;        self, notification: mcp_types.ResourceListChangedNotification&#10;    ) -&gt; None:&#10;        """Called when the server's resource list changes."""&#10;        pass&#10;&#10;    async def on_prompt_list_changed(&#10;        self, notification: mcp_types.PromptListChangedNotification&#10;    ) -&gt; None:&#10;        """Called when the server's prompt list changes."""&#10;        pass&#10;&#10;    async def on_progress(&#10;        self, notification: mcp_types.ProgressNotification&#10;    ) -&gt; None:&#10;        """Called for progress updates during long-running operations."""&#10;        pass&#10;&#10;    async def on_resource_updated(&#10;        self, notification: mcp_types.ResourceUpdatedNotification&#10;    ) -&gt; None:&#10;        """Called when a specific resource changes."""&#10;        pass&#10;&#10;    async def on_cancelled(&#10;        self, notification: mcp_types.CancelledNotification&#10;    ) -&gt; None:&#10;        """Called when a request is cancelled."""&#10;        pass&#10;&#10;    async def on_logging_message(&#10;        self, notification: mcp_types.LoggingMessageNotification&#10;    ) -&gt; None:&#10;        """Called for log messages from the server."""&#10;        pass</code></pre>

## 列表更改通知

<p v-pre>保留工具缓存，当工具改变时刷新的实用实例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A practical example of maintaining a tool cache that refreshes when tools change:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;from fastmcp.client.messages import MessageHandler&#10;import mcp_types&#10;&#10;class ToolCacheHandler(MessageHandler):&#10;    def __init__(self):&#10;        self.cached_tools = []&#10;&#10;    async def on_tool_list_changed(&#10;        self, notification: mcp_types.ToolListChangedNotification&#10;    ) -&gt; None:&#10;        """Clear tool cache when tools change."""&#10;        print("Tools changed - clearing cache")&#10;        self.cached_tools = []  # Force refresh on next access&#10;&#10;client = Client(Path("server.py"), message_handler=ToolCacheHandler())</code></pre>

## 正在收听更改

<p v-pre>在 <code>2026-07-28</code> 协议上，服务器没有常备通道给客户端，因此列表更改和资源更新通知只到达客户端用 <code>listen()</code> 打开的流上。 传递你想要的变化类型;每件事件都意味着"这个改变，如果在乎的话，重新调整":</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the <code>2026-07-28</code> protocol, the server has no standing channel to the client, so list change and resource update notifications arrive only on a stream the client opens with <code>listen()</code>. Pass the kinds of change you want; each event means "this changed, refetch if you care":</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;&#10;client = Client(Path("my_mcp_server.py"))&#10;&#10;&#10;async def watch_tools() -&gt; None:&#10;    async with client:&#10;        async with client.listen(tools_list_changed=True) as subscription:&#10;            async for event in subscription:&#10;                tools = await client.list_tools()&#10;                print(f"Tools changed: {[tool.name for tool in tools]}")</code></pre>

<p v-pre><code>listen()</code> 也接受 <code>prompts_list_changed</code> , <code>resources_list_changed</code> ，和 <code>resource_subscriptions</code> (资源URI的列表). 当一条流打开时，它的事件也到达了消息处理器。 启用响应缓存后，匹配的缓存列表在每次事件生成前都会被清除，因此立即调试返回新列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>listen()</code> also accepts <code>prompts_list_changed</code>, <code>resources_list_changed</code>, and <code>resource_subscriptions</code> (a list of resource URIs). While a stream is open, its events also reach the message handler. With response caching enabled, the matching cached list is cleared before each event is yielded, so refetching right away returns the new list.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

<p v-pre>离开 <code>listen()</code> 块关闭溪流。 当流从服务器一侧结束时，因为一个 FastMCP 服务器关闭或重启或连接下降，迭代上升 <code>SubscriptionLost</code> 而不是结束循环。 循环只在服务器以协议优雅的关闭关闭流时无一例外地结束， FastMCP 服务器不发送。 事件不重播，因此在 <code>SubscriptionLost</code> 之后，在开启新流之前重新连接和重播。 在握手时代连接上，输入 <code>listen()</code> 抬起 <code>ListenNotSupportedError</code> ，通知到达消息处理器时没有流。 两种例外都来自 <code>mcp.client.subscriptions</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Leaving the <code>listen()</code> block closes the stream. When the stream ends from the server side instead, because a FastMCP server shut down or restarted or the connection dropped, iterating raises <code>SubscriptionLost</code> rather than ending the loop. The loop ends without an exception only when a server closes the stream with the protocol's graceful close, which FastMCP servers do not send. Events are not replayed, so after <code>SubscriptionLost</code>, reconnect and refetch before opening a new stream. On a handshake-era connection, entering <code>listen()</code> raises <code>ListenNotSupportedError</code>, and notifications reach the message handler without a stream. Both exceptions come from <code>mcp.client.subscriptions</code>:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from mcp.client.subscriptions import ListenNotSupportedError, SubscriptionLost&#10;&#10;from fastmcp import Client&#10;&#10;client = Client(Path("my_mcp_server.py"))&#10;&#10;&#10;async def watch_tools_until_lost() -&gt; None:&#10;    async with client:&#10;        try:&#10;            async with client.listen(tools_list_changed=True) as subscription:&#10;                async for event in subscription:&#10;                    tools = await client.list_tools()&#10;                    print(f"Tools changed: {[tool.name for tool in tools]}")&#10;        except ListenNotSupportedError:&#10;            print("Handshake-era server: handle changes in the message handler")&#10;        except SubscriptionLost:&#10;            print("The server ended the stream; reconnect and refetch")</code></pre>

<p v-pre>A FastMCP 服务器默认服务于听流。 在导入 FastMCP 之前，或创建服务器之前，在环境中设置 <code>FASTMCP_ENABLE_SUBSCRIPTIONS_LISTEN=false</code> ，或 <code>fastmcp.settings.enable_subscriptions_listen = False</code> ，将其关闭：在 <code>2026-07-28</code> 上，服务器广告 <code>listChanged</code> 和 <code>resources.subscribe</code> 以 <code>false</code> 表示， <code>listen()</code> 失败时出现 <code>Method not found</code> 错误( <code>-32601</code> )，服务器的 <code>notify_*</code> 方法无所作为。 手握时代的连接没有受到影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server serves listen streams by default. Setting <code>FASTMCP_ENABLE_SUBSCRIPTIONS_LISTEN=false</code> in the environment before FastMCP is imported, or <code>fastmcp.settings.enable_subscriptions_listen = False</code> before the server is created, turns them off: on <code>2026-07-28</code> connections the server advertises <code>listChanged</code> and <code>resources.subscribe</code> as <code>false</code>, <code>listen()</code> fails with a <code>Method not found</code> error (<code>-32601</code>), and the server's <code>notify_*</code> methods do nothing. Handshake-era connections are unaffected.</p></details>

## 服务器请求

<p v-pre>消息处理器只接收通知和传输例外;服务器启动的请求从未到达它。 通过客户端的专用参数来回答这些：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The message handler receives only notifications and transport exceptions; server-initiated requests never reach it. Answer those through the client's dedicated parameters:</p></details>

<p v-pre>- 抽样请求：使用 <code>sampling_handler</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Sampling requests: Use <code>sampling_handler</code></p></details>

[大模型采样](/mcp/fastmcp/clients/sampling)

<p v-pre>- 以利诱人请求：使用 <code>elicitation_handler</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Elicitation requests: Use <code>elicitation_handler</code></p></details>

[征询用户输入](/mcp/fastmcp/clients/elicitation)

<p v-pre>- 根请求：使用 <code>roots</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Roots requests: Use <code>roots</code></p></details>

[客户端根目录](/mcp/fastmcp/clients/roots)

<p v-pre>进度和日志通知也到达了消息处理器，但是他们的专用回调更简单，可以使用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Progress and log notifications reach the message handler as well, but their dedicated callbacks are simpler to use:</p></details>

<p v-pre>- 进度更新：使用 <code>progress_handler</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Progress updates: Use <code>progress_handler</code></p></details>

[监控进度](/mcp/fastmcp/clients/progress)

<p v-pre>- 日志信息：使用 <code>log_handler</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Log messages: Use <code>log_handler</code></p></details>

[接收服务器日志](/mcp/fastmcp/clients/logging)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
