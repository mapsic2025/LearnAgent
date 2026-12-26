---
title: "fastmcp.utilities.asgi_transport"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.asgi_transport

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-asgi_transport.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-asgi_transport)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于从 httpx 驱动 ASGI 应用程序的全双双式HTTP 传输程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An in-process, full-duplex HTTP transport for driving ASGI applications from httpx.</p></details>

<p v-pre>从 MCP Python SDK的测试套件( <code>tests/interaction/transports/_bridge.py</code> ，麻省理工学院许可)中移植。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ported from the MCP Python SDK's test suite (<code>tests/interaction/transports/_bridge.py</code>, MIT licensed).</p></details>

<p v-pre><code>httpx2.ASGITransport</code> 运行应用程序完成，然后将缓冲响应交给调用者，因此一个源源流其响应的服务器——如流式HTTP传输的SSE响应所做的那样——永远无法与客户端的中请求反转：服务器启动的请求嵌入一个仍然开放的调用僵局中。 <code>StreamingASGITransport</code> 通过将应用程序作为后台任务运行，并在发送时将每个 <code>http.response.body</code> 块转发给客户端，从而消除了这一限制。 事情发生在一个循环上：没有套接字，没有线程，没有睡眠。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>httpx2.ASGITransport</code> runs the application to completion and only then hands the buffered response to the caller, so a server that streams its response — as the streamable HTTP transport's SSE responses do — can never converse with the client mid-request: a server-initiated request nested inside a still-open call deadlocks. <code>StreamingASGITransport</code> removes that limitation by running the application as a background task and forwarding every <code>http.response.body</code> chunk to the client the moment it is sent. Everything happens on the one event loop: no sockets, no threads, no sleeps.</p></details>

<p v-pre>行为契约：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The behavioural contract:</p></details>

<p v-pre>- 请求体在应用程序被引用前被缓冲( MCP 请求是 JSON小文件); 响应流被块块块分割。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The request body is buffered before the application is invoked (MCP requests are small JSON documents); the response streams chunk by chunk.</p></details>

<p v-pre>- 关闭响应——或整个客户端——向应用程序交付 <code>http.disconnect</code> ，正像一个真正的服务器看到的其端点消失时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Closing the response — or the whole client — delivers <code>http.disconnect</code> to the application, exactly as a real server sees when its peer goes away.</p></details>

<p v-pre>- 发送 <code>http.response.start</code> 前应用程序提出的例外，除同一例外外，未满足原请求。 响应开始后，一个失败只能通过响应本身(状态代码，截断体)来为客户端所见——与真正的套接字上真正的服务器会给出的信号相同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- An exception the application raises before sending <code>http.response.start</code> fails the originating request with that same exception. After the response has started, a failure is visible to the client only through the response itself (status code, truncated body) — the same signal a real server over a real socket would give.</p></details>

<p v-pre>传输为应用程序任务拥有一个Anyio任务组;由 <code>httpx2.AsyncClient</code> 自己的上下文管理器打开并关闭，因此客户端必须作为上下文管理器使用。 关闭传输默认取消每个运行中的应用程序任务;设置 <code>cancel_on_close=False</code> 等待应用程序自己的断开处理，这是遗留的SSE传输所依赖的资源清理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The transport owns an anyio task group for the application tasks; it is opened and closed by <code>httpx2.AsyncClient</code>'s own context manager, so the client must be used as a context manager. Closing the transport cancels every running application task by default; set <code>cancel_on_close=False</code> to wait for the application's own disconnect handling instead, which is what the legacy SSE transport relies on for resource cleanup.</p></details>

## 函数

### `run_asgi_lifespan`

`python`

<pre v-pre><code>run_asgi_lifespan(app: ASGIApp) -&gt; AsyncGenerator[None, None]</code></pre>

<p v-pre>运行一个 ASGI 应用程序的生命周期，驱动协议像真正的服务器一样运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run an ASGI application's lifespan, driving the protocol as a real server does.</p></details>

<p v-pre>应用程序的生命周期在整个上下文期间都属于一项专门任务。 这一点很重要，因为生命周期通常拥有取消范围与任务组——Anyio要求那些被输入任务退出，而任务组排除了进入生命周期期而将其留给另一个任务(如pystop fixture的设置和撕裂阶段可能做的那样).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The application's lifespan runs inside a dedicated task for the whole duration of the context. This matters because a lifespan typically owns cancel scopes and task groups — anyio requires those to be exited by the task that entered them, which rules out entering the lifespan on one task and leaving it on another (as a pytest fixture's setup and teardown phases may do).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>app</code> :生命周期应持续的小金刚石应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app</code>: The ASGI application whose lifespan should run.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果应用程序报告 <code>lifespan.startup.failed</code> ，或者报告 <code>lifespan.shutdown.failed</code> (或在关闭时发生碰撞)，而上下文机构本身则成功完成。 身体内部的衰竭占优先位置，并且传播的不改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the application reports <code>lifespan.startup.failed</code>, or reports <code>lifespan.shutdown.failed</code> (or crashes during shutdown) while the context body itself completed successfully. A failure inside the body takes precedence and propagates unchanged.</p></details>

## 类

### `StreamingASGITransport`

<p v-pre>驱动一个在进程中的 ASGI 应用程序，在生成时流出每个响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Drive an ASGI application in-process, streaming each response as it is produced.</p></details>

<p v-pre>这是 <code>httpx2</code> 传输，因此它插入任何接受 <code>httpx2.AsyncClient</code> 的功能——包括 FastMCP 客户端通过他们的 <code>httpx_client_factory</code> 个论据进行传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is an <code>httpx2</code> transport, so it plugs into anything that accepts an <code>httpx2.AsyncClient</code> — including FastMCP's client transports via their <code>httpx_client_factory</code> argument.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>app</code> :ASGI用于驱动的应用程序(例如。 <code>FastMCP.http_app()</code>).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app</code>: The ASGI application to drive (e.g. <code>FastMCP.http_app()</code>).</p></details>

<p v-pre>- <code>cancel_on_close</code> :当True(默认)，关闭传输取消仍然运行的每个应用程序任务，因此，拉带撕裂永远不能挂断。 设定为 False，以等待应用程序自身的断开处理完成，而遗留的 SSE 服务器传输依赖于它来清理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cancel_on_close</code>: When True (the default), closing the transport cancels every application task still running, so harness teardown can never hang. Set to False to wait for the application's own disconnect handling to complete instead, which the legacy SSE server transport relies on for cleanup.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `handle_async_request`

`python`

<pre v-pre><code>handle_async_request(self, request: httpx2.Request) -&gt; httpx2.Response</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
