---
title: "仅安装客户端"
editLink: false
prev: false
next: false
outline: 2
---

# 仅安装客户端

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/client-only-package.mdx) · [中文站对照](https://fastmcp.cn/clients/client-only-package)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 FastMCP 的客户端而不安装完整的服务器框架。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use FastMCP's client without installing the full server framework.</p></details>

**引入版本**　3.3.0

<p v-pre>FastMCP 完整 <code>fastmcp</code> 包包括所有需要构建和运行的 MCP 服务器，应用，代理，以及客户端。 如果您只是将一个 MCP 客户端嵌入到另一个框架中，建立自己的LLM主机，或者测试 MCP 服务器，可以安装更小的只使用客户端的软件包代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's full <code>fastmcp</code> package includes everything needed to build and run MCP servers, apps, proxies, and clients. If you are only embedding an MCP client in another framework, building your own LLM host, or testing MCP servers, you can install the smaller client-only package instead.</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp-slim[client]"</code></pre>

<p v-pre>仅客户端的软件包使用 <code>fastmcp</code> 导入命名空间：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client-only package uses the <code>fastmcp</code> import namespace:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;client = Client("https://example.com/mcp")</code></pre>

<p v-pre>当您的代码连接到 MCP 服务器时使用 <code>fastmcp-slim[client]</code> ，但并不定义或运行 FastMCP 服务器本身。 例如，框架作者可以依赖 <code>fastmcp-slim[client]</code> 提供 MCP 连接，而不需要用户安装完整的 FastMCP 服务器堆栈。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>fastmcp-slim[client]</code> when your code connects to MCP servers but does not define or run FastMCP servers itself. For example, framework authors can depend on <code>fastmcp-slim[client]</code> to provide MCP connectivity without requiring users to install the full FastMCP server stack.</p></details>

## 支持使用( E)

<p v-pre>只支持客户端安装的远程和子进程传输：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-only installs support remote and subprocess transports:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import Client&#10;&#10;# Remote MCP server&#10;http_client = Client("https://example.com/mcp")&#10;&#10;# Local MCP server over stdio&#10;stdio_client = Client(Path("my_server.py"))</code></pre>

<p v-pre>单服务器 MCP 配置也有效：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Single-server MCP configuration works as well:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;config = {&#10;    "mcpServers": {&#10;        "weather": {&#10;            "url": "https://weather.example.com/mcp"&#10;        }&#10;    }&#10;}&#10;&#10;client = Client(config)</code></pre>

<p v-pre>与完整包相同的额外设备可选采样处理器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optional sampling handlers are available through the same extras as the full package:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp-slim[client,openai]"&#10;pip install "fastmcp-slim[client,anthropic]"&#10;pip install "fastmcp-slim[client,gemini]"</code></pre>

## 何时使用完整软件包

<p v-pre>当您需要服务器侧 FastMCP 特性时安装 <code>fastmcp</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install <code>fastmcp</code> when you need server-side FastMCP features:</p></details>

`bash`

<pre v-pre><code>pip install fastmcp</code></pre>

<p v-pre>完整软件包仍然是大多数用户的默认，并继续支持现有的导入样式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The full package remains the default for most users and continues to support the existing import style:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client, FastMCP&#10;&#10;server = FastMCP("Example")&#10;client = Client(server)</code></pre>

<p v-pre>使用完整包用于：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the full package for:</p></details>

<p v-pre>- 定义或运行 FastMCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- defining or running FastMCP servers</p></details>

<p v-pre>- 直接连接到 <code>FastMCP</code> 服务器对象的内存客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- in-memory clients connected directly to <code>FastMCP</code> server objects</p></details>

<p v-pre>-多服务器 MCP 配置，以及使用工具转换或标记过滤器的配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- multi-server MCP configurations, and configurations that use tool transformations or tag filters</p></details>

<p v-pre>- FastMCP 应用程序、代理、服务器认证、中间软件和其他服务器侧功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP apps, proxies, server auth, middleware, and other server-side features</p></details>

<p v-pre><code>fastmcp-slim</code> 套件故意缩小：是针对只针对客户端的消费者，他们想要 FastMCP 的 MCP 客户行为而不依赖于全框架。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp-slim</code> package is intentionally narrower: it is for client-only consumers who want FastMCP's MCP client behavior without depending on the full framework.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
