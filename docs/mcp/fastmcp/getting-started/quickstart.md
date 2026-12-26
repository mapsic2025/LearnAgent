---
title: "快速入门"
editLink: false
prev: false
next: false
outline: 2
---

# 快速入门

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/quickstart.mdx) · [中文站对照](https://fastmcp.cn/getting-started/quickstart)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

::: tip 在本机复现本版
在独立虚拟环境运行 `python -m pip install fastmcp==4.2.11`。下方是逐步改写同一个文件的示例，请勿把所有版本拼接运行。
:::

<p v-pre>从一个工具开始，创建并运行 FastMCP 服务器，用客户端调用，再添加可视化界面，最后部署到互联网。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build a FastMCP server with one tool, run it, call it from a client, add a visual UI, and deploy it so it is reachable over the internet.</p></details>

<p v-pre>这篇教程从零开始，一步步构建可实际访问的 MCP 服务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide builds a working MCP server from scratch: a tool, a way to run it, a client that calls it, and a visual UI for the result. It ends with the server deployed and reachable over the internet.</p></details>

<p v-pre>尚未安装 FastMCP 时，请先按安装指南准备环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you haven't already installed FastMCP, follow the installation instructions.</p></details>

[安装与验证](/mcp/fastmcp/getting-started/installation)

## 创建 FastMCP 服务器

<p v-pre>一台 FastMCP 服务器可以提供工具、资源及其他 MCP 组件。先创建一个 <code>FastMCP</code> 实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server is a collection of tools, resources, and other MCP components. To create a server, start by instantiating the <code>FastMCP</code> class.</p></details>

<p v-pre>新建 <code>my_server.py</code>，写入以下代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a new file called <code>my_server.py</code> and add the following code:</p></details>

`python my_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My MCP Server")</code></pre>

<p v-pre>至此服务器就创建好了。接下来给它加一个工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That's it! You've created a FastMCP server, albeit a very boring one. Let's add a tool to make it more interesting.</p></details>

## 添加工具

<p v-pre>写一个返回问候语的函数，用 <code>@mcp.tool</code> 装饰它，向服务器注册这个工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To add a tool that returns a simple greeting, write a function and decorate it with <code>@mcp.tool</code> to register it with the server:</p></details>

`python my_server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My MCP Server")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"</code></pre>

## 运行服务器

<p v-pre>最简单的方法是调用服务器的 <code>run()</code> 方法。可以按用途选择传输方式，本地进程用 <code>stdio</code>，远程访问可用 <code>http</code>。下面两份文件任选一份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The simplest way to run your FastMCP server is to call its <code>run()</code> method. You can choose between different transports, like <code>stdio</code> for local servers, or <code>http</code> for remote access:</p></details>

`python my_server.py (stdio)`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My MCP Server")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

`python my_server.py (HTTP)`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My MCP Server")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

<p v-pre>现在可以执行 <code>python my_server.py</code>。stdio 用于客户端与本地服务器进程通信，HTTP 支持远程连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This lets us run the server with <code>python my_server.py</code>. The stdio transport is the traditional way to connect MCP servers to clients, while the HTTP transport enables remote connections.</p></details>

**提示**

<p v-pre>为什么要写 <code>if __name__ == "__main__":</code>？</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Why do we need the <code>if __name__ == "__main__":</code> block?</p></details>

<p v-pre>建议保留这段入口代码，兼容直接把服务器文件当脚本执行的 MCP 客户端。若只用 FastMCP CLI 运行，可以省略，因为 CLI 会直接导入服务器对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>__main__</code> block is recommended for consistency and compatibility, ensuring your server works with all MCP clients that execute your server file as a script. Users who will exclusively run their server with the FastMCP CLI can omit it, as the CLI imports the server object directly.</p></details>

### 用 FastMCP CLI 启动

<p v-pre>还可以使用 <code>fastmcp run</code>。CLI 不执行服务器文件的 <code>__main__</code> 代码块，它会导入服务器对象，按命令行提供的传输方式和选项运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also use the <code>fastmcp run</code> command to start your server. Note that the FastMCP CLI does not execute the <code>__main__</code> block of your server file. Instead, it imports your server object and runs it with whatever transport and options you provide.</p></details>

<p v-pre>无论文件中怎样调用 <code>mcp.run()</code>，以下命令都使用默认的 stdio 传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, to run this server with the default stdio transport (no matter how you called <code>mcp.run()</code>), you can use the following command:</p></details>

`bash`

<pre v-pre><code>fastmcp run my_server.py:mcp</code></pre>

<p v-pre>使用 HTTP 传输时执行以下命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To run this server with the HTTP transport, you can use the following command:</p></details>

`bash`

<pre v-pre><code>fastmcp run my_server.py:mcp --transport http --port 8000</code></pre>

## 调用服务器

<p v-pre>HTTP 服务启动后，可用 FastMCP 客户端或任何支持 MCP 的大模型客户端连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once your server is running with HTTP transport, you can connect to it with a FastMCP client or any LLM client that supports the MCP protocol:</p></details>

`python my_client.py`

<pre v-pre><code>import asyncio&#10;from fastmcp import Client&#10;&#10;client = Client("http://localhost:8000/mcp")&#10;&#10;async def call_tool(name: str):&#10;    async with client:&#10;        result = await client.call_tool("greet", {"name": name})&#10;        print(result)&#10;&#10;asyncio.run(call_tool("Ford"))</code></pre>

<p v-pre>FastMCP 客户端采用异步方式，这里用 <code>asyncio.run</code> 运行协程。进入 <code>async with client:</code> 时建立连接，代码块内可以复用连接发起多次调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP clients are asynchronous, so the call goes through <code>asyncio.run</code>. Entering the client context with <code>async with client:</code> is what opens the connection, and it stays open for as many calls as you want to make inside the block.</p></details>

## 给工具添加交互界面

<p v-pre>工具通常返回文本，也可以返回交互界面。在装饰器中加入 <code>app=True</code> 并返回 Prefab 组件，宿主就能在对话中渲染图表、表格或表单等界面。需先执行 <code>pip install "fastmcp[apps]"</code> 安装可选依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools normally return text, but any tool can return an interactive UI instead. Add <code>app=True</code> to your tool decorator and return a Prefab component — the host renders it as a chart, table, form, or any other visual element right in the conversation. This requires the <code>apps</code> extra (<code>pip install "fastmcp[apps]"</code>).</p></details>

[Prefab](https://prefab.prefect.io)

<p v-pre><code>app=True</code> 让 FastMCP 自动配置渲染器和协议元数据。工具仍然接收参数并返回结果，只是结果变成了可视化的组件树。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>app=True</code> flag tells FastMCP to wire up the renderer and protocol metadata automatically. The tool still works like any other MCP tool — it receives arguments and returns a result — but the result is a component tree that the host displays visually instead of as plain text.</p></details>

`python my_server.py`

<pre v-pre><code>from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import Column, Heading, Text, Badge, Row&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My MCP Server")&#10;&#10;&#10;@mcp.tool(app=True)&#10;def greet(name: str) -&gt; PrefabApp:&#10;    """Greet someone with a visual card."""&#10;    with Column(gap=4, css_class="p-6") as view:&#10;        Heading(f"Hello, {name}!")&#10;        with Row(gap=2, align="center"):&#10;            Text("Status")&#10;            Badge("Greeted", variant="success")&#10;&#10;    return PrefabApp(view=view)</code></pre>

<p v-pre>执行 <code>fastmcp dev apps my_server.py</code> 即可本地预览，无需 MCP 宿主。状态管理、表单、图表和服务端交互详见应用概览。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can preview app tools locally with <code>fastmcp dev apps my_server.py</code> — no MCP host required. See the Apps overview for the full guide, including state management, forms, charts, and server-connected interactivity.</p></details>

[应用概览](/mcp/fastmcp/apps/overview)

## 部署服务器

<p v-pre>能托管 Python 应用的环境都可以运行 FastMCP HTTP 服务。自行维护基础设施时，请查看 HTTP 部署指南中的传输配置和安全边界。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP HTTP servers run anywhere you can host a Python application. The HTTP deployment guide covers the transport settings and security boundaries for self-managed infrastructure.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

<p v-pre>如需托管，Prefect 的 FastMCP 团队提供企业平台 FastMCP Gateway，支持服务器托管、身份认证、访问控制和可观测性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a managed deployment, FastMCP Gateway is the enterprise MCP platform built by the FastMCP team at Prefect. It provides hosting, authentication, access control, and observability for MCP servers.</p></details>

[FastMCP Gateway](https://horizon.prefect.io?utm_source=gofastmcp&utm_medium=docs) · [Prefect](https://www.prefect.io)

**提示**

<p v-pre>据该版本文档，FastMCP Gateway 对个人项目免费，也提供团队治理功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway is free for personal projects and offers enterprise governance for teams.</p></details>

<p v-pre>使用托管平台需要 GitHub 账号。部署分三步。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To deploy your server, you'll need a GitHub account. Once you have one, you can deploy your server in three steps:</p></details>

[GitHub account](https://github.com)

<p v-pre>1. 把 <code>my_server.py</code> 推送到 GitHub 仓库。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Push your <code>my_server.py</code> file to a GitHub repository</p></details>

<p v-pre>2. 用 GitHub 账号登录 FastMCP Gateway。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Sign in to FastMCP Gateway with your GitHub account</p></details>

[FastMCP Gateway](https://horizon.prefect.io?utm_source=gofastmcp&utm_medium=docs)

<p v-pre>3. 从仓库创建项目，把 <code>my_server.py:mcp</code> 填为服务入口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Create a new project from your repository and enter <code>my_server.py:mcp</code> as the server entrypoint</p></details>

<p v-pre>平台完成构建和部署后，会提供类似 <code>https://your-project.fastmcp.app/mcp</code> 的地址。可通过对话测试功能，也可用任何支持 MCP 的大模型客户端连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway will build and deploy your server, making it available at a URL like <code>https://your-project.fastmcp.app/mcp</code>. You can chat with it to test its functionality, or connect to it from any LLM client that supports the MCP protocol.</p></details>

<p v-pre>更多信息见 FastMCP Gateway 指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more details, see the FastMCP Gateway guide.</p></details>

[FastMCP Gateway](/mcp/fastmcp/deployment/fastmcp-gateway)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
