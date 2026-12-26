import{_ as t,o,c as s,a2 as n}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"通知","description":"","frontmatter":{"title":"通知","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/clients/notifications.md","filePath":"mcp/fastmcp/clients/notifications.md"}'),a={name:"mcp/fastmcp/clients/notifications.md"};function c(i,e,r,l,d,p){return o(),s("div",null,[...e[0]||(e[0]=[n(`<h1 id="通知" tabindex="-1">通知 <a class="header-anchor" href="#通知" aria-label="Permalink to &quot;通知&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/notifications.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/clients/notifications" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>处理服务器发送的列表更改和其他事件通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Handle server-sent notifications for list changes and other events.</p></details><p><strong>引入版本</strong>　2.9.1</p><p>当您需要响应服务器侧的修改时，如工具列表更新或资源修改时使用此功能。</p><details class="mcp-en"><summary>英文对照</summary><p>Use this when you need to react to server-side changes like tool list updates or resource modifications.</p></details><p>MCP 服务器可以发送通知，告知客户端状态变化。 信息处理器为处理这些通知提供了统一的方式。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers can send notifications to inform clients about state changes. The message handler provides a unified way to process these notifications.</p></details><h2 id="处理通知" tabindex="-1">处理通知 <a class="header-anchor" href="#处理通知" aria-label="Permalink to &quot;处理通知&quot;">​</a></h2><p>最简单的方法是接收所有消息和过滤器的函数，用于您所关心的通知：</p><details class="mcp-en"><summary>英文对照</summary><p>The simplest approach is a function that receives all messages and filters for the notifications you care about:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client

async def message_handler(message):
    &quot;&quot;&quot;Handle MCP notifications from the server.&quot;&quot;&quot;
    if hasattr(message, &#39;method&#39;):
        method = message.method

        if method == &quot;notifications/tools/list_changed&quot;:
            print(&quot;Tools have changed - refresh tool cache&quot;)
        elif method == &quot;notifications/resources/list_changed&quot;:
            print(&quot;Resources have changed&quot;)
        elif method == &quot;notifications/prompts/list_changed&quot;:
            print(&quot;Prompts have changed&quot;)
        elif method == &quot;notifications/resources/updated&quot;:
            print(&quot;A resource was updated&quot;)

client = Client(
    Path(&quot;my_mcp_server.py&quot;),
    message_handler=message_handler,
)</code></pre><h2 id="消息处理器类" tabindex="-1">消息处理器类 <a class="header-anchor" href="#消息处理器类" aria-label="Permalink to &quot;消息处理器类&quot;">​</a></h2><p>对于精细的瞄准，子类 <code>MessageHandler</code> 使用特定的钩：</p><details class="mcp-en"><summary>英文对照</summary><p>For fine-grained targeting, subclass <code>MessageHandler</code> to use specific hooks:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client
from fastmcp.client.messages import MessageHandler
import mcp_types

class MyMessageHandler(MessageHandler):
    async def on_tool_list_changed(
        self, notification: mcp_types.ToolListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Handle tool list changes.&quot;&quot;&quot;
        print(&quot;Tool list changed - refreshing available tools&quot;)

    async def on_resource_list_changed(
        self, notification: mcp_types.ResourceListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Handle resource list changes.&quot;&quot;&quot;
        print(&quot;Resource list changed&quot;)

    async def on_prompt_list_changed(
        self, notification: mcp_types.PromptListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Handle prompt list changes.&quot;&quot;&quot;
        print(&quot;Prompt list changed&quot;)

client = Client(
    Path(&quot;my_mcp_server.py&quot;),
    message_handler=MyMessageHandler(),
)</code></pre><h3 id="处理器模板" tabindex="-1">处理器模板 <a class="header-anchor" href="#处理器模板" aria-label="Permalink to &quot;处理器模板&quot;">​</a></h3><p><code>python</code></p><pre><code>from fastmcp.client.messages import MessageHandler
import mcp_types

class MyMessageHandler(MessageHandler):
    async def on_message(self, message) -&gt; None:
        &quot;&quot;&quot;Called for every notification and transport exception.&quot;&quot;&quot;
        pass

    async def on_exception(self, exception: Exception) -&gt; None:
        &quot;&quot;&quot;Called for transport-level exceptions.&quot;&quot;&quot;
        pass

    async def on_notification(
        self, notification: mcp_types.ServerNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called for notifications (fire-and-forget).&quot;&quot;&quot;
        pass

    async def on_tool_list_changed(
        self, notification: mcp_types.ToolListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called when the server&#39;s tool list changes.&quot;&quot;&quot;
        pass

    async def on_resource_list_changed(
        self, notification: mcp_types.ResourceListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called when the server&#39;s resource list changes.&quot;&quot;&quot;
        pass

    async def on_prompt_list_changed(
        self, notification: mcp_types.PromptListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called when the server&#39;s prompt list changes.&quot;&quot;&quot;
        pass

    async def on_progress(
        self, notification: mcp_types.ProgressNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called for progress updates during long-running operations.&quot;&quot;&quot;
        pass

    async def on_resource_updated(
        self, notification: mcp_types.ResourceUpdatedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called when a specific resource changes.&quot;&quot;&quot;
        pass

    async def on_cancelled(
        self, notification: mcp_types.CancelledNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called when a request is cancelled.&quot;&quot;&quot;
        pass

    async def on_logging_message(
        self, notification: mcp_types.LoggingMessageNotification
    ) -&gt; None:
        &quot;&quot;&quot;Called for log messages from the server.&quot;&quot;&quot;
        pass</code></pre><h2 id="列表更改通知" tabindex="-1">列表更改通知 <a class="header-anchor" href="#列表更改通知" aria-label="Permalink to &quot;列表更改通知&quot;">​</a></h2><p>保留工具缓存，当工具改变时刷新的实用实例：</p><details class="mcp-en"><summary>英文对照</summary><p>A practical example of maintaining a tool cache that refreshes when tools change:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import Client
from fastmcp.client.messages import MessageHandler
import mcp_types

class ToolCacheHandler(MessageHandler):
    def __init__(self):
        self.cached_tools = []

    async def on_tool_list_changed(
        self, notification: mcp_types.ToolListChangedNotification
    ) -&gt; None:
        &quot;&quot;&quot;Clear tool cache when tools change.&quot;&quot;&quot;
        print(&quot;Tools changed - clearing cache&quot;)
        self.cached_tools = []  # Force refresh on next access

client = Client(Path(&quot;server.py&quot;), message_handler=ToolCacheHandler())</code></pre><h2 id="正在收听更改" tabindex="-1">正在收听更改 <a class="header-anchor" href="#正在收听更改" aria-label="Permalink to &quot;正在收听更改&quot;">​</a></h2><p>在 <code>2026-07-28</code> 协议上，服务器没有常备通道给客户端，因此列表更改和资源更新通知只到达客户端用 <code>listen()</code> 打开的流上。 传递你想要的变化类型;每件事件都意味着&quot;这个改变，如果在乎的话，重新调整&quot;:</p><details class="mcp-en"><summary>英文对照</summary><p>On the <code>2026-07-28</code> protocol, the server has no standing channel to the client, so list change and resource update notifications arrive only on a stream the client opens with <code>listen()</code>. Pass the kinds of change you want; each event means &quot;this changed, refetch if you care&quot;:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from fastmcp import Client

client = Client(Path(&quot;my_mcp_server.py&quot;))


async def watch_tools() -&gt; None:
    async with client:
        async with client.listen(tools_list_changed=True) as subscription:
            async for event in subscription:
                tools = await client.list_tools()
                print(f&quot;Tools changed: {[tool.name for tool in tools]}&quot;)</code></pre><p><code>listen()</code> 也接受 <code>prompts_list_changed</code> , <code>resources_list_changed</code> ，和 <code>resource_subscriptions</code> (资源URI的列表). 当一条流打开时，它的事件也到达了消息处理器。 启用响应缓存后，匹配的缓存列表在每次事件生成前都会被清除，因此立即调试返回新列表。</p><details class="mcp-en"><summary>英文对照</summary><p><code>listen()</code> also accepts <code>prompts_list_changed</code>, <code>resources_list_changed</code>, and <code>resource_subscriptions</code> (a list of resource URIs). While a stream is open, its events also reach the message handler. With response caching enabled, the matching cached list is cleared before each event is yielded, so refetching right away returns the new list.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/client.html">FastMCP 客户端</a></p><p>离开 <code>listen()</code> 块关闭溪流。 当流从服务器一侧结束时，因为一个 FastMCP 服务器关闭或重启或连接下降，迭代上升 <code>SubscriptionLost</code> 而不是结束循环。 循环只在服务器以协议优雅的关闭关闭流时无一例外地结束， FastMCP 服务器不发送。 事件不重播，因此在 <code>SubscriptionLost</code> 之后，在开启新流之前重新连接和重播。 在握手时代连接上，输入 <code>listen()</code> 抬起 <code>ListenNotSupportedError</code> ，通知到达消息处理器时没有流。 两种例外都来自 <code>mcp.client.subscriptions</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Leaving the <code>listen()</code> block closes the stream. When the stream ends from the server side instead, because a FastMCP server shut down or restarted or the connection dropped, iterating raises <code>SubscriptionLost</code> rather than ending the loop. The loop ends without an exception only when a server closes the stream with the protocol&#39;s graceful close, which FastMCP servers do not send. Events are not replayed, so after <code>SubscriptionLost</code>, reconnect and refetch before opening a new stream. On a handshake-era connection, entering <code>listen()</code> raises <code>ListenNotSupportedError</code>, and notifications reach the message handler without a stream. Both exceptions come from <code>mcp.client.subscriptions</code>:</p></details><p><code>python</code></p><pre><code>from pathlib import Path

from mcp.client.subscriptions import ListenNotSupportedError, SubscriptionLost

from fastmcp import Client

client = Client(Path(&quot;my_mcp_server.py&quot;))


async def watch_tools_until_lost() -&gt; None:
    async with client:
        try:
            async with client.listen(tools_list_changed=True) as subscription:
                async for event in subscription:
                    tools = await client.list_tools()
                    print(f&quot;Tools changed: {[tool.name for tool in tools]}&quot;)
        except ListenNotSupportedError:
            print(&quot;Handshake-era server: handle changes in the message handler&quot;)
        except SubscriptionLost:
            print(&quot;The server ended the stream; reconnect and refetch&quot;)</code></pre><p>A FastMCP 服务器默认服务于听流。 在导入 FastMCP 之前，或创建服务器之前，在环境中设置 <code>FASTMCP_ENABLE_SUBSCRIPTIONS_LISTEN=false</code> ，或 <code>fastmcp.settings.enable_subscriptions_listen = False</code> ，将其关闭：在 <code>2026-07-28</code> 上，服务器广告 <code>listChanged</code> 和 <code>resources.subscribe</code> 以 <code>false</code> 表示， <code>listen()</code> 失败时出现 <code>Method not found</code> 错误( <code>-32601</code> )，服务器的 <code>notify_*</code> 方法无所作为。 手握时代的连接没有受到影响。</p><details class="mcp-en"><summary>英文对照</summary><p>A FastMCP server serves listen streams by default. Setting <code>FASTMCP_ENABLE_SUBSCRIPTIONS_LISTEN=false</code> in the environment before FastMCP is imported, or <code>fastmcp.settings.enable_subscriptions_listen = False</code> before the server is created, turns them off: on <code>2026-07-28</code> connections the server advertises <code>listChanged</code> and <code>resources.subscribe</code> as <code>false</code>, <code>listen()</code> fails with a <code>Method not found</code> error (<code>-32601</code>), and the server&#39;s <code>notify_*</code> methods do nothing. Handshake-era connections are unaffected.</p></details><h2 id="服务器请求" tabindex="-1">服务器请求 <a class="header-anchor" href="#服务器请求" aria-label="Permalink to &quot;服务器请求&quot;">​</a></h2><p>消息处理器只接收通知和传输例外;服务器启动的请求从未到达它。 通过客户端的专用参数来回答这些：</p><details class="mcp-en"><summary>英文对照</summary><p>The message handler receives only notifications and transport exceptions; server-initiated requests never reach it. Answer those through the client&#39;s dedicated parameters:</p></details><p>- 抽样请求：使用 <code>sampling_handler</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Sampling requests: Use <code>sampling_handler</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/sampling.html">大模型采样</a></p><p>- 以利诱人请求：使用 <code>elicitation_handler</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Elicitation requests: Use <code>elicitation_handler</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/elicitation.html">征询用户输入</a></p><p>- 根请求：使用 <code>roots</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Roots requests: Use <code>roots</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/roots.html">客户端根目录</a></p><p>进度和日志通知也到达了消息处理器，但是他们的专用回调更简单，可以使用：</p><details class="mcp-en"><summary>英文对照</summary><p>Progress and log notifications reach the message handler as well, but their dedicated callbacks are simpler to use:</p></details><p>- 进度更新：使用 <code>progress_handler</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Progress updates: Use <code>progress_handler</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/progress.html">监控进度</a></p><p>- 日志信息：使用 <code>log_handler</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Log messages: Use <code>log_handler</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/logging.html">接收服务器日志</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,64)])])}const h=t(a,[["render",c]]);export{u as __pageData,h as default};
