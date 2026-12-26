---
title: "运行你的服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 运行你的服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/deployment/running-server.mdx) · [中文站对照](https://fastmcp.cn/deployment/running-server)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>学习如何运行您的 FastMCP 服务器用于本地开发与测试</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn how to run your FastMCP server locally for development and testing</p></details>

<p v-pre>FastMCP 服务器可以根据您的需要以不同的方式运行。 本指南侧重于在当地运行服务器用于开发和测试。 关于生产到URL的部署，请参见HTTP部署指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP servers can be run in different ways depending on your needs. This guide focuses on running servers locally for development and testing. For production deployment to a URL, see the HTTP Deployment guide.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

## `run()` 方法

<p v-pre>每 FastMCP 个服务器都需要开始接受连接。 最简单的服务器运行方式是将 <code>run()</code> 方法调用在您 FastMCP 实例上。 这种方法启动服务器和块直到停止，为您处理所有连接管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every FastMCP server needs to be started to accept connections. The simplest way to run a server is by calling the <code>run()</code> method on your FastMCP instance. This method starts the server and blocks until it's stopped, handling all the connection management for you.</p></details>

**提示**

<p v-pre>为了最大限度的兼容性，将 <code>run()</code> 调用放入 <code>if __name__ == "__main__":</code> 块内是最佳做法。 这确保服务器只在脚本直接执行时启动，而不是在作为模块导入时启动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For maximum compatibility, it's best practice to place the <code>run()</code> call within an <code>if __name__ == "__main__":</code> block. This ensures the server starts only when the script is executed directly, not when imported as a module.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(name="MyServer")&#10;&#10;@mcp.tool&#10;def hello(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

<p v-pre>你现在可以运行这个 MCP 通过执行服务器 <code>python my_server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can now run this MCP server by executing <code>python my_server.py</code>.</p></details>

## 传输协议

<p v-pre>MCP 服务器通过不同的传输协议与客户进行通信。 将传输视为你的服务器用来与客户端沟通的"语言". FastMCP 支持三种主要传输协议，每种协议都为特定用途的大小写和部署设想设计。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP servers communicate with clients through different transport protocols. Think of transports as the "language" your server speaks to communicate with clients. FastMCP supports three main transport protocols, each designed for specific use cases and deployment scenarios.</p></details>

<p v-pre>传输的选择决定了客户端如何连接到您的服务器，有哪些网络能力可用，以及有多少客户端可以同时连接。 了解这些传送帮助您选择正确的应用方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The choice of transport determines how clients connect to your server, what network capabilities are available, and how many clients can connect simultaneously. Understanding these transports helps you choose the right approach for your application.</p></details>

### STIO 传输(违约)

<p v-pre>STIO(标准输入/输出)是 FastMCP 服务器的默认传输。 当您拨打 <code>run()</code> 没有参数时，您的服务器使用 STIO 传输。 这种传输通过标准输入和输出流进行交流，使其完美地适用于命令行工具和桌面应用，如 Claude Desktop .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>STDIO (Standard Input/Output) is the default transport for FastMCP servers. When you call <code>run()</code> without arguments, your server uses STDIO transport. This transport communicates through standard input and output streams, making it perfect for command-line tools and desktop applications like Claude Desktop.</p></details>

<p v-pre>通过STIO传输，客户端为每个会话生成一个新的服务器进程，并管理其生命周期。 服务器读 MCP stdin发来的消息，并写下对stdout 的回复。 这就是为什么STIO服务器不会继续运行 - 它们是客户端开始点播的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With STDIO transport, the client spawns a new server process for each session and manages its lifecycle. The server reads MCP messages from stdin and writes responses to stdout. This is why STDIO servers don't stay running - they're started on-demand by the client.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool&#10;def hello(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()  # Uses STDIO transport by default</code></pre>

<p v-pre>性病预防组织是理想的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>STDIO is ideal for:</p></details>

<p v-pre>- 地方发展和测试</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Local development and testing</p></details>

<p v-pre>- Claude Desktop 整合</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Claude Desktop integration</p></details>

<p v-pre>- 命令线工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Command-line tools</p></details>

<p v-pre>- 单一用户应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Single-user applications</p></details>

### HTTP 传输(可碎裂)

<p v-pre>HTTP 传输将您的 MCP 服务器转变为通过 URL可访问的网络服务。 这种传输使用 Streamable HTTP 协议，允许客户端通过网络连接。 与每个客户端获得自己过程的STIO不同，一个HTTP服务器可以同时处理多个客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>HTTP transport turns your MCP server into a web service accessible via a URL. This transport uses the Streamable HTTP protocol, which allows clients to connect over the network. Unlike STDIO where each client gets its own process, an HTTP server can handle multiple clients simultaneously.</p></details>

<p v-pre>Streamable HTTP 协议提供客户端和服务器之间的完全双向通信，支持包括流回响应在内的所有 MCP 操作。 这使得它成为了网络部署的建议选择。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Streamable HTTP protocol provides full bidirectional communication between client and server, supporting all MCP operations including streaming responses. This makes it the recommended choice for network-based deployments.</p></details>

<p v-pre>要使用HTTP传输，请在 <code>run()</code> 方法中指定，并附带网络选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use HTTP transport, specify it in the <code>run()</code> method along with networking options:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool&#10;def hello(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;if __name__ == "__main__":&#10;    # Start an HTTP server on port 8000&#10;    mcp.run(transport="http", host="127.0.0.1", port=8000)</code></pre>

<p v-pre>您的服务器现在可以访问 <code>http://localhost:8000/mcp</code> 。 这个URL是客户端将连接到的 MCP 端点。 HTTP 传输可以：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now accessible at <code>http://localhost:8000/mcp</code>. This URL is the MCP endpoint that clients will connect to. HTTP transport enables:</p></details>

<p v-pre>- 网络无障碍</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Network accessibility</p></details>

<p v-pre>- 多个同时客户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Multiple concurrent clients</p></details>

<p v-pre>- 与网络基础设施的一体化</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Integration with web infrastructure</p></details>

<p v-pre>- 远程部署能力</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Remote deployment capabilities</p></details>

<p v-pre>关于HTTP的认证和高级配置配置的生产部署，请参见HTTP部署指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production HTTP deployment with authentication and advanced configuration, see the HTTP Deployment guide.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

### SSE 传输( 列格西)

<p v-pre>服务器发送事件(SSE)传输是最初基于HTTP的传输 MCP . 虽然仍然支持向后兼容性，但与较新式 Streamable HTTP 传输相比，它有局限性。 SSE只支持服务器对客户端的流线，使得双向通信的效率降低。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-Sent Events (SSE) transport was the original HTTP-based transport for MCP. While still supported for backward compatibility, it has limitations compared to the newer Streamable HTTP transport. SSE only supports server-to-client streaming, making it less efficient for bidirectional communication.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="sse", host="127.0.0.1", port=8000)</code></pre>

<p v-pre>我们建议在所有新项目中使用HTTP传输，而不是SSE。 SSE仅与没有升级到 Streamable HTTP 的老客户兼容而保留。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We recommend using HTTP transport instead of SSE for all new projects. SSE remains available only for compatibility with older clients that haven't upgraded to Streamable HTTP.</p></details>

### 选择正确的传输方式

<p v-pre>每一次传输都满足不同的需要。 STIO在需要简单，局部执行时是完美的——这是 Claude Desktop 和大多数命令行工具所期望的。 HTTP 传输在您需要网络访问，想要服务多个客户端，或者计划远程部署您的服务器时，是不可或缺的。 SSE只针对向后兼容存在，不应该用于新项目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each transport serves different needs. STDIO is perfect when you need simple, local execution - it's what Claude Desktop and most command-line tools expect. HTTP transport is essential when you need network access, want to serve multiple clients, or plan to deploy your server remotely. SSE exists only for backward compatibility and shouldn't be used in new projects.</p></details>

<p v-pre>考虑一下部署方案：你是否正在建立一个本地使用的工具? 科学与技术组织是你最好的选择 需要多个客户可以使用的集中服务吗? HTTP传输是前进之路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Consider your deployment scenario: Are you building a tool for local use? STDIO is your best choice. Need a centralized service that multiple clients can access? HTTP transport is the way to go.</p></details>

## FastMCP 国家液态化物

<p v-pre>FastMCP 为运行服务器提供了强大的指令行接口，而无需修改源代码。 CLI可以自动找到和运行您的服务器，使用不同的传输，管理依赖，并处理开发工作流程：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides a powerful command-line interface for running servers without modifying the source code. The CLI can automatically find and run your server with different transports, manage dependencies, and handle development workflows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py</code></pre>

<p v-pre>CLI在您的文件中自动找到一个 FastMCP 实例( 名称为 <code>mcp</code> , <code>server</code> ，或 <code>app</code> )，并用指定的选项运行。 这对测试不同的传输或配置特别有用，而无需更改您的代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The CLI automatically finds a FastMCP instance in your file (named <code>mcp</code>, <code>server</code>, or <code>app</code>) and runs it with the specified options. This is particularly useful for testing different transports or configurations without changing your code.</p></details>

### 扶养管理

<p v-pre>国家液化物联网与 <code>uv</code> 整合，以管理 Python 环境和依赖性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The CLI integrates with <code>uv</code> to manage Python environments and dependencies:</p></details>

`bash`

<pre v-pre><code># Run with a specific Python version&#10;fastmcp run server.py --python 3.11&#10;&#10;# Run with additional packages&#10;fastmcp run server.py --with pandas --with numpy&#10;&#10;# Run with dependencies from a requirements file&#10;fastmcp run server.py --with-requirements requirements.txt&#10;&#10;# Combine multiple options&#10;fastmcp run server.py --python 3.12 --with httpx --transport http&#10;&#10;# Run within a specific project directory&#10;fastmcp run server.py --project /path/to/project</code></pre>

**说明**

<p v-pre>当使用 <code>--python</code> , <code>--with</code> , <code>--project</code> ，或 <code>--with-requirements</code> 时，服务器通过 <code>uv run</code> 子进程运行，而不是使用您的本地环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using <code>--python</code>, <code>--with</code>, <code>--project</code>, or <code>--with-requirements</code>, the server runs via <code>uv run</code> subprocess instead of using your local environment.</p></details>

### 传递参数到服务器

<p v-pre>当服务器接受命令行参数(使用argparse，点击，或其他库)时，可以在 <code>--</code> 后通过：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When servers accept command line arguments (using argparse, click, or other libraries), you can pass them after <code>--</code>:</p></details>

`bash`

<pre v-pre><code>fastmcp run config_server.py -- --config config.json&#10;fastmcp run database_server.py -- --database-path /tmp/db.sqlite --debug</code></pre>

<p v-pre>这对需要配置文件，数据库路径，API密钥或其他运行时间选项的服务器有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful for servers that need configuration files, database paths, API keys, or other runtime options.</p></details>

<p v-pre>更多CLI特征包括与 MCP Inspector 的开发模式，参见CLI文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more CLI features including development mode with the MCP Inspector, see the CLI documentation.</p></details>

[运行服务器](/mcp/fastmcp/cli/running)

### 开发自动重载

**引入版本**　3.0.0

<p v-pre>开发期间，您可以使用 <code>--reload</code> 旗，当源文件更改时自动重新启动您的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>During development, you can use the <code>--reload</code> flag to automatically restart your server when source files change:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --reload</code></pre>

<p v-pre>服务器监视当前目录，当您保存源文件时重新启动。 监视器覆盖 Python 文件，同时覆盖常见的前端，标记，风格，配置，以及图像文件( <code>.js</code> , <code>.ts</code> , <code>.html</code> , <code>.css</code> , <code>.json</code> , <code>.toml</code> , <code>.svg</code> ，以及类似)，因此修改应用资产也触发重启。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server watches the current directory and restarts when you save a source file. The watcher covers Python files along with common frontend, markup, style, config, and image files (<code>.js</code>, <code>.ts</code>, <code>.html</code>, <code>.css</code>, <code>.json</code>, <code>.toml</code>, <code>.svg</code>, and similar), so changes to app assets also trigger a restart.</p></details>

`bash`

<pre v-pre><code># Watch specific directories for changes&#10;fastmcp run server.py --reload --reload-dir ./src --reload-dir ./lib&#10;&#10;# Combine with other options&#10;fastmcp run server.py --reload --transport http --port 8080</code></pre>

**说明**

<p v-pre>自动重载使用无状态模式，以允许无缝重启。 stdio 对于传输，这个功能已经完全被展现出来。 对于HTTP传输，在重载模式下无法使用握手时代 <code>ctx.elicit()</code> ;现代的守备模式(返回 <code>InputRequiredResult</code> )不需要会话后通道，也不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auto-reload uses stateless mode to enable seamless restarts. For stdio transport, this is fully featured. For HTTP transport, handshake-era <code>ctx.elicit()</code> is not available during reload mode; the modern guard pattern (returning <code>InputRequiredResult</code>) needs no session back-channel and is unaffected.</p></details>

<p v-pre>SSE传输由于会话限制而不支持自动重载。 需要网络接入和自动重载时，使用HTTP传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SSE transport does not support auto-reload due to session limitations. Use HTTP transport instead if you need both network access and auto-reload.</p></details>

### 同步使用

<p v-pre>FastMCP 服务器建立在ASync上 Python ，但框架既提供同步，又提供同步的API，以适应您的应用程序的需要。 <code>run()</code> 我们一直使用的方法实际上是围绕Aync服务器执行的同步包装器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP servers are built on async Python, but the framework provides both synchronous and asynchronous APIs to fit your application's needs. The <code>run()</code> method we've been using is actually a synchronous wrapper around the async server implementation.</p></details>

<p v-pre>对于已经在Async语境中运行的应用程序， FastMCP 提供了 <code>run_async()</code> 方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For applications that are already running in an async context, FastMCP provides the <code>run_async()</code> method:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;import asyncio&#10;&#10;mcp = FastMCP(name="MyServer")&#10;&#10;@mcp.tool&#10;def hello(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;async def main():&#10;    # Use run_async() in async contexts&#10;    await mcp.run_async(transport="http", port=8000)&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

**警告**

<p v-pre><code>run()</code> 方法不能从一个async函数内部调用，因为它在内部创建了自己的async事件循环。 如果您试图从一个Aync函数内部调用 <code>run()</code> ，您将会得到关于已经运行的事件循环的错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>run()</code> method cannot be called from inside an async function because it creates its own async event loop internally. If you attempt to call <code>run()</code> from inside an async function, you'll get an error about the event loop already running.</p></details>

<p v-pre>总是在同步上下文中使用 <code>run_async()</code> 在Aync函数内部和 <code>run()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Always use <code>run_async()</code> inside async functions and <code>run()</code> in synchronous contexts.</p></details>

<p v-pre><code>run()</code> 和 <code>run_async()</code> 都接受相同的传输论证，因此上述所有例子都适用于这两种方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both <code>run()</code> and <code>run_async()</code> accept the same transport arguments, so all the examples above apply to both methods.</p></details>

## 自定义路由

<p v-pre>在使用 HTTP 传输时，您可能想要在您的服务器旁边添加自定义的网络端点 MCP 。 这对健康检查、状态页或简单的API都有用。 FastMCP 允许您使用 <code>@custom_route</code> 的装饰器添加自定义路由：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using HTTP transport, you might want to add custom web endpoints alongside your MCP server. This is useful for health checks, status pages, or simple APIs. FastMCP lets you add custom routes using the <code>@custom_route</code> decorator:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from starlette.requests import Request&#10;from starlette.responses import PlainTextResponse&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.custom_route("/health", methods=["GET"])&#10;async def health_check(request: Request) -&gt; PlainTextResponse:&#10;    return PlainTextResponse("OK")&#10;&#10;@mcp.tool&#10;def process(data: str) -&gt; str:&#10;    return f"Processed: {data}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http")  # Health check at http://localhost:8000/health</code></pre>

<p v-pre>自定义路由由与您的 MCP 端点相同的网络服务器服务。 它们在你域的根部可用，而 MCP 的终点在 <code>/mcp</code> . 对于更复杂的网络应用，考虑将您的 MCP 服务器安装到一个 FastAPI 或 Starlette app中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom routes are served by the same web server as your MCP endpoint. They're available at the root of your domain while the MCP endpoint is at <code>/mcp</code>. For more complex web applications, consider mounting your MCP server into a FastAPI or Starlette app.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

## 备选初始化模式

<p v-pre><code>if __name__ == "__main__"</code> 模式对于独立的脚本来说效果很好，但一些部署情景需要不同的处理方法。 FastMCP 自动处理这些案件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>if __name__ == "__main__"</code> pattern works well for standalone scripts, but some deployment scenarios require different approaches. FastMCP handles these cases automatically.</p></details>

### CLI 仅服务器

<p v-pre>当使用 FastMCP CLI时，你根本不需要 <code>if __name__</code> 块。 国家液化物联网会找到你的 FastMCP 实例并运行它：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When using the FastMCP CLI, you don't need the <code>if __name__</code> block at all. The CLI will find your FastMCP instance and run it:</p></details>

`python`

<pre v-pre><code># server.py&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")  # CLI looks for 'mcp', 'server', or 'app'&#10;&#10;@mcp.tool&#10;def process(data: str) -&gt; str:&#10;    return f"Processed: {data}"&#10;&#10;# No if __name__ block needed - CLI will find and run 'mcp'</code></pre>

### ASGI 应用程序

<p v-pre>对于ASGI的部署(运行于 Uvicorn 或类似)，您会想要创建一个ASGI应用程序对象。 这种方法在生产部署中很常见，因为您需要更多控制服务器配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For ASGI deployment (running with Uvicorn or similar), you'll want to create an ASGI application object. This approach is common in production deployments where you need more control over the server configuration:</p></details>

`python`

<pre v-pre><code># app.py&#10;from fastmcp import FastMCP&#10;&#10;def create_app():&#10;    mcp = FastMCP("MyServer")&#10;&#10;    @mcp.tool&#10;    def process(data: str) -&gt; str:&#10;        return f"Processed: {data}"&#10;&#10;    return mcp.http_app()&#10;&#10;app = create_app()  # Uvicorn will use this</code></pre>

<p v-pre>更多小规模手工作业倡议的部署模式见HTTP部署指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the HTTP Deployment guide for more ASGI deployment patterns.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
