---
title: "FastMCP 客户端"
editLink: false
prev: false
next: false
outline: 2
---

# FastMCP 客户端

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/client.mdx) · [中文站对照](https://fastmcp.cn/clients/client)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用带类型标注、符合 Python 习惯的接口与 MCP 服务器交互。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Programmatic client for interacting with MCP servers through a well-typed, Pythonic interface.</p></details>

**引入版本**　2.0.0

<p v-pre><code>fastmcp.Client</code> 提供可编程的 MCP 客户端接口，自动处理协议细节和连接管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp.Client</code> class provides a programmatic interface for interacting with any MCP server. It handles protocol details and connection management automatically, letting you focus on the operations you want to perform.</p></details>

<p v-pre>可以把 MCP 工具接入 Python 脚本、Web 应用或智能体。应用决定调用哪些操作，客户端负责在服务器上发现和调用它们。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use it to add MCP tools to a Python script, web application, or AI agent. Your application chooses which operations to call; the client discovers and executes them on the server.</p></details>

## 创建客户端

<p v-pre>指定服务来源后，客户端会自动推断传输方式。下面的例子在 Python 代码里调用库存工具，并使用返回结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You provide a server source and the client automatically infers the appropriate transport mechanism. This example calls an inventory tool from ordinary Python code and uses its result in the application:</p></details>

`python`

<pre v-pre><code>import asyncio&#10;&#10;from fastmcp import Client, FastMCP&#10;&#10;server = FastMCP("Inventory")&#10;&#10;&#10;@server.tool&#10;def stock_count(sku: str) -&gt; int:&#10;    """Return the available stock for a product."""&#10;    return {"WIDGET": 12}.get(sku, 0)&#10;&#10;&#10;async def main():&#10;    async with Client(server) as client:&#10;        result = await client.call_tool("stock_count", {"sku": "WIDGET"})&#10;        print(f"Available stock: {result.data}")  # Available stock: 12&#10;&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>执行客户端操作时，必须用 <code>async with</code> 上下文管理器建立和释放连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All client operations require using the <code>async with</code> context manager for proper connection lifecycle management.</p></details>

<p v-pre>客户端依赖 asyncio，不支持 trio 等其他异步后端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client runs on asyncio. Other async backends such as trio are not supported, so run client code under <code>asyncio.run()</code> or an asyncio event loop.</p></details>

## 使用大小写

### 应用程序和脚本

<p v-pre>使用 <code>call_tool()</code> 调用已知的工具，当您的应用程序已经知道要做什么，例如在准备命令前检查存货。 使用 <code>result.data</code> 表示 Python 值，或者在需要包括文本，图像，以及其他介质在内的 MCP 内容块时使用 <code>result.content</code> . 同一客户端API与内置的默默器服务器，本地子进程，或远程的HTTP服务器合作;选择在Transports中的连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a known tool with <code>call_tool()</code> when your application already knows what work to do, such as checking inventory before preparing an order. Use <code>result.data</code> for Python values, or <code>result.content</code> when you need the MCP content blocks, including text, images, and other media. The same client API works with an in-memory server, a local subprocess, or a remote HTTP server; choose the connection in Transports.</p></details>

[客户端传输方式](/mcp/fastmcp/clients/transports)

### AI 代理和聊天应用程序

<p v-pre>使用 <code>list_tools()</code> 来发现每个工具的名称，描述，和 <code>input_schema</code> ，然后将这些定义适应你的模型SDK的工具格式。 当模型请求工具调用时，将它的名字和解析的参数传到 <code>call_tool()</code> ，并将结果以SDK的预期格式返回模型。 您的应用程序拥有对话循环，并决定它允许模型调用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>list_tools()</code> to discover each tool's name, description, and <code>input_schema</code>, then adapt those definitions to your model SDK's tool format. When the model requests a tool call, pass its name and parsed arguments to <code>call_tool()</code> and return the result to the model in the SDK's expected format. Your application owns the conversation loop and decides which tools it permits the model to call.</p></details>

<p v-pre>参见“调用工具”用于发现、结果格式和错误处理。 客户端组让一个代理通过一个目录使用几个独立配置的服务器的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Calling Tools for discovery, result formats, and error handling. Client Groups let an agent use tools from several independently configured servers through one catalog.</p></details>

[调用工具](/mcp/fastmcp/clients/tools) · [客户端组](/mcp/fastmcp/clients/client-groups)

### 测试服务器

<p v-pre>在一次测试中将您的服务器实例传递给 <code>Client(server)</code> 以练习工具的发现和执行，而不启动网络的听器。 将返回的值与您的应用程序一样确定。 服务器测试指南显示如何通过 pytest 固定方式共享客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass your server instance to <code>Client(server)</code> in a test to exercise tool discovery and execution without starting a network listener. Assert the returned values just as your application would. The server testing guide shows how to share a client through pytest fixtures.</p></details>

[测试 FastMCP 服务器](/mcp/fastmcp/servers/testing)

### 发现和下载技能

<p v-pre>启用 <code>SkillsClientExtension()</code> 以 <code>list_skills()</code> 来发现服务器的技能。 使用 <code>read_skill()</code> 获取和验证每个文件，然后 <code>skill.to_directory()</code> 安装本地副本。 技能推广安装技能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable <code>SkillsClientExtension()</code> to discover a server's skills with <code>list_skills()</code>. Use <code>read_skill()</code> to fetch and verify each file, then <code>skill.to_directory()</code> to install a local copy. Skills extension · Installing skills</p></details>

[通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

## 选择传输工具

<p v-pre>客户端根据您传递给它的特性自动选择一个传输，但不同的传输具有不同的特性，对于您的使用大小写很重要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client automatically selects a transport based on what you pass to it, but different transports have different characteristics that matter for your use case.</p></details>

<p v-pre>内膜传输直接连接到同一 Python 进程范围内的 FastMCP 服务器实例。 用于测试和开发，用于消除子进程和网络复杂度。 服务器共享您的进程环境和内存空间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In-memory transport connects directly to a FastMCP server instance within the same Python process. Use this for testing and development where you want to eliminate subprocess and network complexity. The server shares your process's environment and memory space.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client, FastMCP&#10;&#10;server = FastMCP("TestServer")&#10;client = Client(server)  # In-memory, no network or subprocess</code></pre>

<p v-pre>STIO传输将服务器作为子进程发射，并通过stdin/stdout管道进行通信。 这是桌面客户端使用的标准机制，例如 Claude Desktop . 默认情况下，子进程接收 MCP SDK的默认环境;当需要添加环境变量，设置工作目录，或控制进程再利用时，通过一个明确的传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>STDIO transport launches a server as a subprocess and communicates through stdin/stdout pipes. This is the standard mechanism used by desktop clients like Claude Desktop. By default, the subprocess receives the MCP SDK's default environment; pass an explicit transport when you need to add environment variables, set a working directory, or control process reuse.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;from fastmcp.client.transports import PythonStdioTransport&#10;&#10;# Simple inference from file path&#10;client = Client(Path("my_server.py"))&#10;&#10;# With explicit environment configuration&#10;transport = PythonStdioTransport(&#10;    "my_server.py",&#10;    env={"API_KEY": "secret"},&#10;)&#10;client = Client(transport)</code></pre>

<p v-pre>HTTP传输连接到作为网络服务运行的服务器。 用于服务器独立运行和管理自身生命周期的生产部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>HTTP transport connects to servers running as web services. Use this for production deployments where the server runs independently and manages its own lifecycle.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;client = Client("https://api.example.com/mcp")</code></pre>

<p v-pre>包括认证头、会话持久性和多服务器配置在内的详细配置选项见Transports。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Transports for detailed configuration options including authentication headers, session persistence, and multi-server configurations.</p></details>

[客户端传输方式](/mcp/fastmcp/clients/transports)

## 基于配置的客户端

**引入版本**　2.4.0

<p v-pre>从 MCP 创建客户端配置词典，其中可以包括多个服务器。 虽然没有关于 MCP 配置格式的正式标准，但 FastMCP 遵循了 Claude Desktop 等工具使用的既定惯例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create clients from MCP configuration dictionaries, which can include multiple servers. While there is no official standard for MCP configuration format, FastMCP follows established conventions used by tools like Claude Desktop.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;config = {&#10;    "mcpServers": {&#10;        "weather": {&#10;            "url": "https://weather-api.example.com/mcp"&#10;        },&#10;        "assistant": {&#10;            "command": "python",&#10;            "args": ["./assistant_server.py"]&#10;        }&#10;    }&#10;}&#10;&#10;client = Client(config)&#10;&#10;async with client:&#10;    # Tools are prefixed with server names&#10;    weather_data = await client.call_tool("weather_get_forecast", {"city": "London"})&#10;    response = await client.call_tool("assistant_answer_question", {"question": "What's the capital of France?"})&#10;&#10;    # Resources use prefixed URIs&#10;    icons = await client.read_resource("weather://weather/icons/sunny")</code></pre>

**说明**

<p v-pre>多服务器配置呈现一个聚合 MCP 端点。 每个条目仍然配置自己的传输，头，和认证，但每个后端都共享外端客户商议的协议时代，处理器，以及客户端级政策。 要保持几个完全独立的连接——每个连接都有自己的协议 <code>mode</code> 和处理器——参见客户群。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A multi-server configuration presents one aggregate MCP endpoint. Each entry still configures its own transport, headers, and auth, but every backend shares the outer client's negotiated protocol era, handlers, and client-level policy. To hold several fully independent connections — each with its own protocol <code>mode</code> and handlers — see Client Groups.</p></details>

[客户端组](/mcp/fastmcp/clients/client-groups)

## 连接生命周期周期

<p v-pre>客户端使用上下文管理器进行连接管理。 当您输入上下文时，客户端会建立连接，并与服务器谈判协议时代。 由遗留初始化或现代发现返回的元数据通过相同的客户端属性被公开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client uses context managers for connection management. When you enter the context, the client establishes a connection and negotiates the protocol era with the server. Metadata returned by either legacy initialization or modern discovery is exposed through the same client properties.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client, FastMCP&#10;&#10;mcp = FastMCP(name="MyServer", instructions="Use the greet tool to say hello!")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet a user by name."""&#10;    return f"Hello, {name}!"&#10;&#10;async with Client(mcp) as client:&#10;    # Protocol negotiation already happened automatically&#10;    assert client.server_info is not None&#10;    assert client.server_capabilities is not None&#10;    print(f"Server: {client.server_info.name}")&#10;    print(f"Instructions: {client.instructions}")&#10;    print(f"Capabilities: {client.server_capabilities.tools}")</code></pre>

<p v-pre>对于需要精确控制初始化发生时的高级情景，禁用自动初始化并手动调用 <code>initialize()</code> . <code>initialize()</code> 是一种握手时代的操作，因此将连接与 <code>mode="legacy"</code> 固定在一起：现代协议没有 <code>initialize</code> 的往返，并称它为现代连接提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced scenarios where you need precise control over when initialization happens, disable automatic initialization and call <code>initialize()</code> manually. <code>initialize()</code> is a handshake-era operation, so pin the connection with <code>mode="legacy"</code>: the modern protocol has no <code>initialize</code> round trip, and calling it on a modern connection raises.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;&#10;client = Client(Path("my_mcp_server.py"), auto_initialize=False, mode="legacy")&#10;&#10;async with client:&#10;    # Connection established, but not initialized yet&#10;    print(f"Connected: {client.is_connected()}")&#10;    print(f"Initialized: {client.initialize_result is not None}")  # False&#10;&#10;    # Initialize manually with custom timeout&#10;    result = await client.initialize(timeout=10.0)&#10;    print(f"Server: {result.server_info.name}")&#10;&#10;    # Now ready for operations&#10;    tools = await client.list_tools()</code></pre>

<p v-pre>每个连接都告诉服务器是谁在打调用。 默认情况下，一个 FastMCP 客户端在安装的 FastMCP 版本中将自己识别为 <code>fastmcp</code> . 服务器在他们的日志和中间软件中看到这一点，所以想要被自己识别的应用程序应该通过 <code>client_info</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every connection also tells the server who is calling. By default a FastMCP client identifies itself as <code>fastmcp</code> at the installed FastMCP version. Servers see this in their logs and middleware, so an application that wants to be recognized on its own should pass <code>client_info</code>:</p></details>

`python`

<pre v-pre><code>from mcp.types import Implementation&#10;from fastmcp import Client&#10;&#10;client_info = Implementation(name="my-agent", version="1.0.0")&#10;client = Client("https://example.com/mcp", client_info=client_info)</code></pre>

## 议定书谈判

**引入版本**　4.0.0

<p v-pre>MCP 有两个协议时代：原始的*legacy*时代，开始每一次连接都与 <code>initialize</code> 握手，以及*现代*时代(protocol版本 <code>2026-07-28</code> 及之后)，客户端通过检测服务器的 <code>server/discover</code> 端点来发现。 <code>mode</code> 参数控制客户端连接时的时代谈判。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP has two protocol eras: the original *legacy* era, which begins every connection with an <code>initialize</code> handshake, and the *modern* era (protocol version <code>2026-07-28</code> and later), which a client discovers by probing the server's <code>server/discover</code> endpoint. The <code>mode</code> parameter controls which era the client negotiates when it connects.</p></details>

<p v-pre>默认 <code>mode="auto"</code> . 客户端探针 <code>server/discover</code> ，并在服务器响应时通过现代协议;对于任何不是现代支持的积极证据的服务器，它会回归到遗留的握手状态。 这使得默认安全地抵御了由遗产和现代服务器组成的混合车队。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, <code>mode="auto"</code>. The client probes <code>server/discover</code> and adopts the modern protocol when the server responds; for any server that is not positive evidence of modern support, it falls back to the legacy handshake. This makes the default safe against a mixed fleet of legacy and modern servers.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;# Negotiate the newest era the server supports (the default)&#10;client = Client("https://example.com/mcp", mode="auto")</code></pre>

<p v-pre>设定 <code>mode="legacy"</code> 强制初始化握手。 这与早期 FastMCP 版本的行为相同，如果服务器在发现时行为不当，或者需要遗留 <code>initialize</code> 结果对象，则选择退出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>mode="legacy"</code> to force the initialize handshake. This behaves identically to earlier FastMCP versions and is the opt-out if a server misbehaves under discovery or you need the legacy <code>initialize</code> result object.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;client = Client("https://example.com/mcp", mode="legacy")</code></pre>

<p v-pre>遗留模式也是包含服务器请求的*pushed*形式。 握手打开一个持久的后通道下方，服务器可以发送一个采样，根，或引出请求中调，现代时代将其移除。 您的处理器不受此影响：采样、 根或引出处理器您注册的处理器会回答现代服务器在同一注册时输入所需的回合。 Pin <code>mode="legacy"</code> 当连接到一个推动的服务器，或者当您的代码调用 <code>client.ping()</code> 或 <code>transport.get_session_id()</code> ，需要会话时，现代时代不开放。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Legacy mode is also what carries the *pushed* form of a server's requests. The handshake opens a persistent back-channel down which a server can send a sampling, roots, or elicitation request mid-call, and the modern era removed it. Your handlers are unaffected by that: a sampling, roots, or elicitation handler you register answers a modern server's input-required rounds from the same registration. Pin <code>mode="legacy"</code> when you connect to a server that pushes, or when your code calls <code>client.ping()</code> or <code>transport.get_session_id()</code>, which need the session the modern era does not open.</p></details>

[大模型采样](/mcp/fastmcp/clients/sampling) · [客户端根目录](/mcp/fastmcp/clients/roots) · [征询用户输入](/mcp/fastmcp/clients/elicitation)

<p v-pre>相反，后台任务只是现代的：任务能力谈判超越 <code>2026-07-28</code> 连接，因此 <code>mode="legacy"</code> 从不触发一个，一个任务驱动的工具只是同步运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Conversely, background tasks are modern-only: the tasks capability is negotiated over <code>2026-07-28</code> connections, so <code>mode="legacy"</code> never triggers one and a task-enabled tool just runs synchronously.</p></details>

[客户端后台任务](/mcp/fastmcp/clients/tasks)

<p v-pre>A FastMCP 服务器服务于两个时代，因此默认客户端会谈判现代的，而依赖会话的调用会在那里引起一个特定时代的错误。 握手会恢复他们的健康</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server serves both eras, so a default client negotiates the modern one and the session-dependent calls raise an era-specific error there. Pinning the handshake restores them.</p></details>

<p v-pre>也可以将特定的现代协议版本固定在上，直接采用，不进行发现探测：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also pin a specific modern protocol version to adopt it directly, without a discovery probe:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;client = Client("https://example.com/mcp", mode="2026-07-28")</code></pre>

<p v-pre>一旦连接，谈判版本，服务器身份，能力和指令都可以作为属性提供。 无论是遗产 <code>InitializeResult</code> 还是现代 <code>DiscoverResult</code> ，他们都有人居住，当客户端断开时，他们被重置为 <code>None</code> . <code>instructions</code> 也是当服务器不提供任何时的 <code>None</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once connected, the negotiated version, server identity, capabilities, and instructions are available as properties. They are populated from either the legacy <code>InitializeResult</code> or modern <code>DiscoverResult</code>, and reset to <code>None</code> when the client disconnects. <code>instructions</code> is also <code>None</code> when the server does not provide any.</p></details>

<p v-pre>当你直接给现代版本钉针时，客户端跳过发现，并采用该版本，同时使用最小的合成元数据。 在该模式中， <code>server_info</code> 有一个空名， <code>instructions</code> 是 <code>None</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you pin a modern version directly, the client skips discovery and adopts that version with minimal synthesized metadata. In that mode, <code>server_info</code> has an empty name and <code>instructions</code> is <code>None</code>.</p></details>

`python`

<pre v-pre><code>async with Client("https://example.com/mcp", mode="auto") as client:&#10;    print(client.protocol_version)      # e.g. "2026-07-28"&#10;    print(client.server_info)           # Implementation | None&#10;    print(client.server_capabilities)   # ServerCapabilities | None&#10;    print(client.instructions)          # str | None</code></pre>

**说明**

<p v-pre><code>mode="auto"</code> 是默认值，截至 FastMCP 4.0. 早期版本默认为 <code>"legacy"</code> . 如果服务器在发现下的行为出乎意料，或者你依赖于遗产 <code>initialize</code> 结果，将旧的行为与 <code>Client(..., mode="legacy")</code> 联系起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>mode="auto"</code> is the default as of FastMCP 4.0. Earlier versions defaulted to <code>"legacy"</code>. If a server behaves unexpectedly under discovery, or you depend on the legacy <code>initialize</code> result, pin the old behavior with <code>Client(..., mode="legacy")</code>.</p></details>

<p v-pre>SSE传输只是遗产——它不能承载无会话的现代——所以连接在SSE之上的客户端总是谈判遗产握手，甚至在 <code>mode="auto"</code> 之下。 多服务器配置( <code>MCPConfigTransport</code> 包含多个服务器) 商谈每个连接后端共享的最佳时代：当每个后端都是现代能力时，它保持现代状态，并在任何后端需要遗留时，在握手时代下重新连接每个腿。 Pinning <code>mode="legacy"</code> 或现代版本将这种模式应用于每个后端。 全现代配置遵循正常的现代语义;依赖握手时代服务器启动的采样或引引物的应用应当标注 <code>mode="legacy"</code> . 为了让每个服务器保持自己本土谈判的时代，而是每个服务器使用一个客户端——客户组在一个工具目录下协调几个独立的客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The SSE transport is legacy-only — it cannot carry the sessionless modern era — so a client connecting over SSE always negotiates the legacy handshake, even under <code>mode="auto"</code>. A multi-server config (<code>MCPConfigTransport</code> with more than one server) negotiates the best era shared by every connected backend: it stays modern when every backend is modern-capable and reconnects every leg under the handshake era when any backend requires legacy. Pinning <code>mode="legacy"</code> or a modern version applies that mode to every backend. All-modern configurations follow normal modern semantics; applications that rely on handshake-era server-initiated sampling or elicitation should pin <code>mode="legacy"</code>. To keep each server on its own natively negotiated era instead, use one client per server — Client Groups coordinate several independent clients under one tool catalog.</p></details>

[客户端组](/mcp/fastmcp/clients/client-groups)

## 响应缓存

**引入版本**　4.0.0

<p v-pre>客户端可以缓存 <code>list_tools</code> , <code>list_resources</code> , <code>list_prompts</code> 的结果，这样反复的通话可以避免网络的往返。 缓存是选择进入的，并尊重服务器自身的缓存提示，因此它只对广告这些提示的现代服务器产生影响——缓存在遗留连接上是惰性的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client can cache the results of <code>list_tools</code>, <code>list_resources</code>, and <code>list_prompts</code> so that repeated calls avoid a network round-trip. Caching is opt-in and honors the server's own cache hints, so it only takes effect against modern-era servers that advertise them — a cache is inert on a legacy connection.</p></details>

<p v-pre>通过通过 <code>cache=True</code> 启用默认的内存缓存。 它尊重 <code>ttlMs</code> 和 <code>cacheScope</code> 提示服务器附加在每个响应上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable the default in-memory cache by passing <code>cache=True</code>. It respects the <code>ttlMs</code> and <code>cacheScope</code> hints the server attaches to each response.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;client = Client("https://example.com/mcp", mode="auto", cache=True)&#10;&#10;async with client:&#10;    tools = await client.list_tools()   # fetched from the server&#10;    tools = await client.list_tools()   # served from the cache</code></pre>

<p v-pre>默认 ( <code>cache=None</code> ) 和 <code>cache=False</code> 都禁用缓存。 对于店铺的控制，TTL，或分割，通过一个 <code>CacheConfig</code> . 配置自定义 <code>store</code> 也需要一个 <code>target_id</code> ，因为 FastMCP 传输不会暴露服务器URL，从而得出共享存储身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default (<code>cache=None</code>) and <code>cache=False</code> both disable caching. For control over the store, TTL, or partitioning, pass a <code>CacheConfig</code>. A config with a custom <code>store</code> also requires a <code>target_id</code>, since FastMCP transports expose no server URL to derive a shared-store identity from.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from mcp.client.caching import CacheConfig&#10;&#10;config = CacheConfig(target_id="weather-api", default_ttl_ms=60_000)&#10;client = Client("https://example.com/mcp", mode="auto", cache=config)</code></pre>

<p v-pre>列表方法在配置时默认使用缓存。 要覆盖单调的动作，通过 <code>cache_mode</code> : <code>"use"</code> (默认)服务并存储， <code>"refresh"</code> 存储新鲜结果而不服务缓存， <code>"bypass"</code> 完全跳过缓存。 <code>list_tools</code> 直接接受;下层 <code>list_tools_mcp</code> , <code>list_resources_mcp</code> , <code>list_resource_templates_mcp</code> , <code>list_prompts_mcp</code> 变体也接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The listing methods use the cache by default when one is configured. To override the behavior for a single call, pass <code>cache_mode</code>: <code>"use"</code> (the default) serves and stores, <code>"refresh"</code> stores a fresh result without serving a cached one, and <code>"bypass"</code> skips the cache entirely. <code>list_tools</code> accepts it directly; the lower-level <code>list_tools_mcp</code>, <code>list_resources_mcp</code>, <code>list_resource_templates_mcp</code>, and <code>list_prompts_mcp</code> variants accept it as well.</p></details>

`python`

<pre v-pre><code>async with client:&#10;    fresh = await client.list_tools(cache_mode="refresh")</code></pre>

### 客户共享缓存

<p v-pre>默认缓存存在于每个客户端的进程中。 要在一个车队之间分享缓存的响应——一组由1 Redis 支持的代理复制品——通过一个 <code>KeyValueResponseCacheStore</code> , FastMCP 的适配器，以同样的 <code>AsyncKeyValue</code> 键值抽象事件商店和 OAuth 代理使用。 它接受任何兼容的后端(memory, Redis ，以及更多).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default cache lives in each client's process. To share cached responses across a fleet — a set of proxy replicas backed by one Redis, for example — pass a <code>KeyValueResponseCacheStore</code>, FastMCP's adapter over the same <code>AsyncKeyValue</code> key-value abstraction the event store and OAuth proxy use. It accepts any compatible backend (memory, Redis, and more).</p></details>

<p v-pre>共享商店的明镜来自不同的主机响应，因此需要明确 <code>partition</code> ，将其隔离。 从一个经过验证的证书中获取分区——从请求数据或服务器URL中获取——并在主更改时构建一个新的客户端。 默认情况下，分区之间没有响应; 设置 <code>share_public=True</code> 自动调试 <code>CacheConfig</code> 以服务响应服务器标记 <code>"public"</code> 以切换到每个分区。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A shared store mingles responses from different principals, so it requires an explicit <code>partition</code> that isolates them. Derive the partition from a verified credential — never from request data or the server URL — and construct a new client when the principal changes. By default no response is served across partitions; set <code>share_public=True</code> on the <code>CacheConfig</code> to serve responses the server marks <code>"public"</code> to every partition.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.caching import KeyValueResponseCacheStore&#10;from mcp.client.caching import CacheConfig&#10;from key_value.aio.stores.redis import RedisStore&#10;&#10;backend = RedisStore(url="redis://localhost")&#10;store = KeyValueResponseCacheStore(storage=backend)&#10;&#10;config = CacheConfig(store=store, partition="tenant-a", target_id="weather-api")&#10;client = Client("https://example.com/mcp", mode="auto", cache=config)</code></pre>

<p v-pre>适配器通过一个按类型标记的封装，对照可缓存结果模型的允许列表验证，将每个结果序列化，因此一个命名未知类型的值被作为缓存错失处理，而不是盲目去序列化。 每个商店读写一个集合，设定为 <code>collection=</code> , <code>clear()</code> 只删除该集合的条目。 无 <code>collection=</code> 创建的商店共享默认的收藏，因此当一个租户 <code>clear()</code> 不得丢掉另一个的条目时，给每个租户自己收藏。 <code>clear()</code> 仅与后端的密钥列表一样完整：在 Redis 上，其年龄大于 <code>py-key-value-aio</code> 0.0，可以留下一些条目，那些以他们的TTL过期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The adapter serializes each result through a type-tagged envelope validated against an allowlist of cacheable result models, so a value naming an unknown type is treated as a cache miss rather than deserialized blindly. Each store reads and writes one collection, set with <code>collection=</code>, and <code>clear()</code> removes only that collection's entries. Stores created without <code>collection=</code> share the default collection, so give each tenant its own collection when one tenant's <code>clear()</code> must not drop another's entries. <code>clear()</code> is only as complete as the backend's key listing: on Redis with <code>py-key-value-aio</code> older than 0.5.0 it can leave some entries in place, and those expire with their TTL.</p></details>

## 客户扩展

**引入版本**　4.0.0

<p v-pre>客户端扩展( SEP - 2133)是客户端用来选择进入生活在核心协议之外的供应商能力的高级机制。 扩展是 <code>ClientExtension</code> 捆绑三件事的例子：服务器能够读到的能力* 广告* 服务器能够读到，一个或多个*结果要求*让客户端分析额外 <code>tools/call</code> 结果形状，以及* 通知绑定* 观察服务器通知核心协议没有定义。 传其序 <code>extensions=</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client extensions (SEP-2133) are the advanced mechanism a client uses to opt into vendor capabilities that live outside the core protocol. An extension is a <code>ClientExtension</code> instance that bundles three things: a capability *advertisement* the server can read, one or more *result claims* that let the client parse extra <code>tools/call</code> result shapes, and *notification bindings* that observe server notifications the core protocol doesn't define. Pass a sequence of them to <code>extensions=</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from myproject.extensions import AppsExtension&#10;&#10;client = Client("https://example.com/mcp", extensions=[AppsExtension()])</code></pre>

<p v-pre>每个扩展的贡献都与基础会话相连。 <code>fastmcp_tasks</code> 导入时， FastMCP 自动折叠其内部扩展用于后台任务，而您自己的扩展* 与其组成* 而不是替换它——如果需要覆盖它，则通过您自己的扩展任务以相同的标识符。 当一个工具返回一个形状的扩展请求时， <code>client.call_tool()</code> 通过拥有的债权的解析器以透明的方式解决，并给你一个普通的结果。 结果的诉求和广告只以现代的连线为荣，所以他们只是一时的握手。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each extension's contributions are threaded into the underlying session. When <code>fastmcp_tasks</code> is imported, FastMCP folds in its internal extension for background tasks automatically, and your own extensions *compose* with it rather than replacing it — pass your own tasks extension with the same identifier if you need to override it. When a tool returns a shape an extension claims, <code>client.call_tool()</code> resolves it transparently through the owning claim's resolver and hands you back an ordinary result. Result claims and their advertisements are honored only on modern-era connections, so they are inert on a legacy handshake.</p></details>

[客户端后台任务](/mcp/fastmcp/clients/tasks)

<p v-pre>仅此而已，需要注册更多结果索赔的扩展已经公布，将它们通过 <code>result_claims=</code> ，以扩展的标识键。 倾向于在扩展时宣布索赔;这个参数将额外索赔与扩展时自己索赔合并。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For the rare case where you need to register additional result claims against an extension that is already advertised, pass them through <code>result_claims=</code>, keyed by the extension's identifier. Prefer declaring claims on the extension itself; this parameter merges extra claims with an extension's own.</p></details>

`python`

<pre v-pre><code>client = Client(&#10;    "https://example.com/mcp",&#10;    extensions=[AppsExtension()],&#10;    result_claims={"example.com/apps": [extra_claim]},&#10;)</code></pre>

### 技能推广

<p v-pre>从执行 MCP 技能扩展的服务器中发现技能( SEP -2640)，选择与 <code>SkillsClientExtension</code> 一起使用。 客户端随后将 <code>list_skills_mcp()</code> 公开为一个协议页， <code>list_skills()</code> 为自动页码， <code>get_skill_mcp()</code> 或 <code>get_skill()</code> 为URI权威查询技能的 <code>SKILL.md</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To discover skills from a server that implements the MCP Skills extension (SEP-2640), opt in with <code>SkillsClientExtension</code>. The client then exposes <code>list_skills_mcp()</code> for one protocol page, <code>list_skills()</code> for automatic pagination, and <code>get_skill_mcp()</code> or <code>get_skill()</code> for authoritative lookup by the URI of a skill's <code>SKILL.md</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.skills import SkillsClientExtension&#10;&#10;client = Client(&#10;    "https://example.com/mcp",&#10;    extensions=[SkillsClientExtension()],&#10;)&#10;&#10;async with client:&#10;    skills = await client.list_skills()&#10;    skill = await client.get_skill("skill://code-review/SKILL.md")</code></pre>

<p v-pre>技能扩展仅可使用现代 MCP 连接。 当客户端没有选择进入或谈判过的服务器没有发布广告时，这些方法在发送请求前提出 <code>io.modelcontextprotocol/skills</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Skills extension is available only on modern MCP connections. These methods raise before sending a request when the client did not opt in or the negotiated server did not advertise <code>io.modelcontextprotocol/skills</code>.</p></details>

<p v-pre>两个协议结果都带有服务器的响应-缓存提示。 使用 <code>cache=True</code> 创建的客户端尊重这些提示;将 <code>cache_mode="refresh"</code> 或 <code>cache_mode="bypass"</code> 传递到一种技能方法，以覆盖缓存，用于一个调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both protocol results carry the server's response-cache hints. A client created with <code>cache=True</code> honors those hints; pass <code>cache_mode="refresh"</code> or <code>cache_mode="bypass"</code> to a Skills method to override the cache for one call.</p></details>

## 业务

<p v-pre>FastMCP 客户端与三种类型的服务器组件交互。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP clients interact with three types of server components.</p></details>

<p v-pre>工具是服务器侧功能，客户端可以通过参数执行。 与 <code>call_tool()</code> 一起调用，并获得结构化的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are server-side functions that the client can execute with arguments. Call them with <code>call_tool()</code> and receive structured results.</p></details>

`python`

<pre v-pre><code>async with client:&#10;    tools = await client.list_tools()&#10;    result = await client.call_tool("multiply", {"a": 5, "b": 3})&#10;    print(result.data)  # 15</code></pre>

<p v-pre>详细文档，包括版本选择、错误处理和结构化输出，请参见工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Tools for detailed documentation including version selection, error handling, and structured output.</p></details>

[调用工具](/mcp/fastmcp/clients/tools)

<p v-pre>资源是客户端能够读取的数据源，无论是静态还是模板。 使用URIs来访问它们 <code>read_resource()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources are data sources that the client can read, either static or templated. Access them with <code>read_resource()</code> using URIs.</p></details>

`python`

<pre v-pre><code>async with client:&#10;    resources = await client.list_resources()&#10;    content = await client.read_resource("file:///config/settings.json")&#10;    print(content[0].text)</code></pre>

<p v-pre>详细文件，包括模板和二进制内容，请参见资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Resources for detailed documentation including templates and binary content.</p></details>

[读取资源](/mcp/fastmcp/clients/resources)

<p v-pre>提示是可重复使用的信息模板，可以接受参数。 检索与 <code>get_prompt()</code> 一起发出提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts are reusable message templates that can accept arguments. Retrieve rendered prompts with <code>get_prompt()</code>.</p></details>

`python`

<pre v-pre><code>async with client:&#10;    prompts = await client.list_prompts()&#10;    messages = await client.get_prompt("analyze_data", {"data": [1, 2, 3]})&#10;    print(messages.messages)</code></pre>

<p v-pre>详细文件，包括论据序列化，见提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Prompts for detailed documentation including argument serialization.</p></details>

[获取提示模板](/mcp/fastmcp/clients/prompts)

## 回调处理器

<p v-pre>客户端支持高级服务器交互的回调处理器。 这些允许您响应服务器启动的请求并接收通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client supports callback handlers for advanced server interactions. These let you respond to server-initiated requests and receive notifications.</p></details>

<p v-pre>采样、引领和根是服务器对客户端提出的要求。 服务器通过它时代允许的路线到达您的处理器——将开场会话推倒在握手台上，作为现代协议的输入要求结果返回——两个路线都发送到同一个处理器，所以一个注册都覆盖了这两个路线。 记录和进展作为通知送达响应流程，并在两个时代都发挥作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sampling, elicitation, and roots are the requests a server makes of the client. A server reaches your handler by whichever route its era allows — pushed down the open session on the handshake, returned as an input-required result on the modern protocol — and both routes dispatch to the same handler, so one registration covers both. Logging and progress arrive as notifications on the response stream and work in either era.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.logging import LogMessage&#10;&#10;async def log_handler(message: LogMessage):&#10;    print(f"Server log: {message.data}")&#10;&#10;async def progress_handler(progress: float, total: float | None, message: str | None):&#10;    print(f"Progress: {progress}/{total} - {message}")&#10;&#10;async def sampling_handler(messages, params, context):&#10;    # Integrate with your LLM service here&#10;    return "Generated response"&#10;&#10;client = Client(&#10;    Path("my_mcp_server.py"),&#10;    log_handler=log_handler,&#10;    progress_handler=progress_handler,&#10;    sampling_handler=sampling_handler,&#10;    timeout=30.0&#10;)</code></pre>

<p v-pre>每种处理器都有自己的文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each handler type has its own documentation:</p></details>

<p v-pre>- 采样 - 响应服务器 LLM 请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Sampling - Respond to server LLM requests</p></details>

[大模型采样](/mcp/fastmcp/clients/sampling)

<p v-pre>- Eliaction - 处理服务器对用户输入的请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Elicitation - Handle server requests for user input</p></details>

[征询用户输入](/mcp/fastmcp/clients/elicitation)

<p v-pre>- 进展 - 监测长期运作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Progress - Monitor long-running operations</p></details>

[监控进度](/mcp/fastmcp/clients/progress)

<p v-pre>- 日志 - 处理服务器日志消息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Logging - Handle server log messages</p></details>

[接收服务器日志](/mcp/fastmcp/clients/logging)

<p v-pre>- 根 -为服务器提供本地上下文</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Roots - Provide local context to servers</p></details>

[客户端根目录](/mcp/fastmcp/clients/roots)

**提示**

<p v-pre>FastMCP 客户端被设计为基础工具。 直接用于定型操作，或者在其可靠，型号安全的接口之上建立更高层次的代理系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP Client is designed as a foundational tool. Use it directly for deterministic operations, or build higher-level agentic systems on top of its reliable, type-safe interface.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
