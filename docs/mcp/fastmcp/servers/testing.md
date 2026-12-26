---
title: "测试 FastMCP 服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 测试 FastMCP 服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/testing.mdx) · [中文站对照](https://fastmcp.cn/servers/testing)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>如何测试您的 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How to test your FastMCP server.</p></details>

<p v-pre>FastMCP 载运一种内置方式来测试服务器： FastMCP <code>Client</code> 与Pytest结合。 客户端在与您测试相同的 Python 过程中运行您的服务器，因此没有单独的服务器进程可以启动，没有打开端口，也没有涉及网络。 您的测试调用工具，读取资源，并获得提示通过相同的客户端 API，与真实的应用程序使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP ships a built-in way to test servers: the FastMCP <code>Client</code> combined with Pytest. The client runs your server in the same Python process as your tests, so there is no separate server process to start, no port to open and no network involved. Your tests call tools, read resources and get prompts through the same client API that real applications use.</p></details>

## 程序测试

<p v-pre>当您通过一个 <code>FastMCP</code> 服务器对象到 <code>Client</code> , FastMCP 将两者连接到内传( <code>FastMCPTransport</code> ). 服务器的请求循环运行为您测试过程中的一项任务，客户端和服务器交换 MCP 消息在内流上运行。 服务器的生命周期从客户端连接开始，当它断开时关闭。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you pass a <code>FastMCP</code> server object to <code>Client</code>, FastMCP connects the two with an in-memory transport (<code>FastMCPTransport</code>). The server's request loop runs as a task inside your test process, and the client and server exchange MCP messages over in-memory streams. The server's lifespan starts when the client connects and shuts down when it disconnects.</p></details>

<p v-pre>这与其他传输方式不同：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This differs from the other transports:</p></details>

<p v-pre>- Stdio ( <code>StdioTransport</code> ) 及其变体将您的服务器作为子进程发射，并针对标准输入和输出向它进行交谈。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Stdio (<code>StdioTransport</code> and its variants) launches your server as a subprocess and talks to it over standard input and output.</p></details>

<p v-pre>- HTTP ( <code>StreamableHttpTransport</code> ) 连接到一个已经在 URL 运行的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTP (<code>StreamableHttpTransport</code>) connects to a server that is already running at a URL.</p></details>

<p v-pre>- 内幕( <code>FastMCPTransport</code> ) 不需要。 服务器是同一过程中的 Python 对象，因此测试快速启动，可以使用断点和正常的溯源，可以直接补丁或检查服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- In-memory (<code>FastMCPTransport</code>) needs neither. The server is a Python object in the same process, so tests start quickly, can use breakpoints and normal tracebacks, and can patch or inspect the server directly.</p></details>

<p v-pre>使用程序内的方法来测试您自己的服务器的行为。 当您想要检查服务器如何作为一个部署的过程运行时，例如其命令行，环境变量或认证HTTP时，使用一个 stdio 或HTTP传输。 MCP Inspector 是探索手动运行服务器的交互式工具，可用于人工调试，并补充自动测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the in-process approach for tests of your own server's behavior. Use a stdio or HTTP transport when you want to check how the server runs as a deployed process, such as its command line, environment variables or authentication over HTTP. The MCP Inspector is an interactive tool for exploring a running server by hand, which is useful for manual debugging and complements automated tests.</p></details>

[MCP Inspector](https://github.com/modelcontextprotocol/inspector)

<p v-pre>本页面上的例子使用以下服务器，服务器有可以失败的工具，资源，资源模板和提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The examples on this page use the following server, which has a tool that can fail, a resource, a resource template and a prompt.</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Calculator")&#10;&#10;&#10;@mcp.tool&#10;def add(x: int, y: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return x + y&#10;&#10;&#10;@mcp.tool&#10;def divide(x: int, y: int) -&gt; float:&#10;    """Divide x by y."""&#10;    if y == 0:&#10;        raise ValueError("Cannot divide by zero")&#10;    return x / y&#10;&#10;&#10;@mcp.resource("config://version")&#10;def get_version() -&gt; str:&#10;    return "1.0.0"&#10;&#10;&#10;@mcp.resource("users://{user_id}/profile")&#10;def get_profile(user_id: str) -&gt; dict:&#10;    return {"id": user_id, "name": f"User {user_id}"}&#10;&#10;&#10;@mcp.prompt&#10;def summarize(text: str) -&gt; str:&#10;    return f"Summarize the following text:\n\n{text}"</code></pre>

## 前提条件

<p v-pre>测试 FastMCP 服务器需要 <code>pytest-asyncio</code> 处理ASync测试功能和固定装置。 安装为发展依赖：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Testing FastMCP servers requires <code>pytest-asyncio</code> to handle async test functions and fixtures. Install it as a development dependency:</p></details>

`bash`

<pre v-pre><code>pip install pytest-asyncio</code></pre>

<p v-pre>我们建议配置 pytest 自动处理 async 测试，在您 <code>pyproject.toml</code> 中设置 ayncio 模式为 <code>auto</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We recommend configuring pytest to automatically handle async tests by setting the asyncio mode to <code>auto</code> in your <code>pyproject.toml</code>:</p></details>

`toml`

<pre v-pre><code>[tool.pytest.ini_options]&#10;asyncio_mode = "auto"</code></pre>

<p v-pre>这消除了用 <code>@pytest.mark.asyncio</code> 装饰每个Aync测试的需要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This eliminates the need to decorate every async test with <code>@pytest.mark.asyncio</code>.</p></details>

## 使用 Pytest 固定设备进行测试

<p v-pre>使用 Pytest Fixtures，您可以将您的 FastMCP 服务器包成客户端实例，使您与服务器的交互快速易行。 固定模式是测试工具，资源和提示的推荐方式，没有单独的服务器进程或 MCP Inspector ，它给你一个紧凑的开发循环，因为每次测试都在进程中运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using Pytest Fixtures, you can wrap your FastMCP Server in a Client instance that makes interacting with your server fast and easy. The fixture pattern is the recommended way to test tools, resources and prompts without a separate server process or the MCP Inspector, and it gives you a tight development loop because every test runs in-process:</p></details>

`python test_server.py`

<pre v-pre><code>import pytest&#10;from fastmcp.client import Client&#10;from fastmcp.client.transports import FastMCPTransport&#10;&#10;from server import mcp&#10;&#10;&#10;@pytest.fixture&#10;async def main_mcp_client():&#10;    async with Client(transport=mcp) as mcp_client:&#10;        yield mcp_client&#10;&#10;&#10;async def test_list_tools(main_mcp_client: Client[FastMCPTransport]):&#10;    list_tools = await main_mcp_client.list_tools()&#10;&#10;    assert {tool.name for tool in list_tools} == {"add", "divide"}</code></pre>

<p v-pre>我们推荐内线-snapshot库来维护来自您的 MCP 服务器的复杂数据结构。 这个库允许您写出易于读取和理解的测试，当数据结构发生变化时也容易更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We recommend the inline-snapshot library for asserting complex data structures coming from your MCP Server. This library allows you to write tests that are easy to read and understand, and are also easy to update when the data structure changes.</p></details>

[inline-snapshot library](https://github.com/15r10nk/inline-snapshot)

`python`

<pre v-pre><code>from inline_snapshot import snapshot&#10;&#10;from fastmcp.client import Client&#10;from fastmcp.client.transports import FastMCPTransport&#10;&#10;&#10;async def test_list_tools(main_mcp_client: Client[FastMCPTransport]):&#10;    list_tools = await main_mcp_client.list_tools()&#10;&#10;    assert list_tools == snapshot()</code></pre>

<p v-pre>简跑 <code>pytest --inline-snapshot=fix,create</code> 填 <code>snapshot()</code> 以实际数据填充。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Simply run <code>pytest --inline-snapshot=fix,create</code> to fill in the <code>snapshot()</code> with actual data.</p></details>

**提示**

<p v-pre>对于改变的值，您可以利用脏-等值库，对动态或非定值进行灵活的平等断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For values that change you can leverage the dirty-equals library to perform flexible equality assertions on dynamic or non-deterministic values.</p></details>

[dirty-equals](https://github.com/samuelcolvin/dirty-equals)

<p v-pre>使用pytest <code>parametrize</code> 装饰器，可以方便地通过多种输入来测试工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using the pytest <code>parametrize</code> decorator, you can easily test your tools with a wide variety of inputs.</p></details>

`python`

<pre v-pre><code>import pytest&#10;from server import mcp&#10;&#10;from fastmcp.client import Client&#10;from fastmcp.client.transports import FastMCPTransport&#10;&#10;&#10;@pytest.fixture&#10;async def main_mcp_client():&#10;    async with Client(mcp) as client:&#10;        yield client&#10;&#10;&#10;@pytest.mark.parametrize(&#10;    "first_number, second_number, expected",&#10;    [&#10;        (1, 2, 3),&#10;        (2, 3, 5),&#10;        (3, 4, 7),&#10;    ],&#10;)&#10;async def test_add(&#10;    first_number: int,&#10;    second_number: int,&#10;    expected: int,&#10;    main_mcp_client: Client[FastMCPTransport],&#10;):&#10;    result = await main_mcp_client.call_tool(&#10;        name="add", arguments={"x": first_number, "y": second_number}&#10;    )&#10;    assert result.data is not None&#10;    assert isinstance(result.data, int)&#10;    assert result.data == expected</code></pre>

## 测试其他组件

<p v-pre>同样的固定器对每种部件类型都有效。 资源由URI读取，资源模板则通过填充URI参数来读取：资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same fixture works for every component type. Resources are read by URI, and resource templates are read by filling in the URI parameters:</p></details>

`python test_server.py`

<pre v-pre><code>import json&#10;&#10;from fastmcp.client import Client&#10;from fastmcp.client.transports import FastMCPTransport&#10;&#10;&#10;async def test_read_resource(main_mcp_client: Client[FastMCPTransport]):&#10;    contents = await main_mcp_client.read_resource("config://version")&#10;&#10;    assert contents[0].text == "1.0.0"&#10;&#10;&#10;async def test_read_resource_template(main_mcp_client: Client[FastMCPTransport]):&#10;    templates = await main_mcp_client.list_resource_templates()&#10;    assert [t.uri_template for t in templates] == ["users://{user_id}/profile"]&#10;&#10;    contents = await main_mcp_client.read_resource("users://42/profile")&#10;&#10;    assert json.loads(contents[0].text) == {"id": "42", "name": "User 42"}</code></pre>

<p v-pre>提示会随 <code>get_prompt</code> 一同发出，它会返回客户端会发送到模型的訊息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts are rendered with <code>get_prompt</code>, which returns the messages a client would send to a model:</p></details>

`python test_server.py`

<pre v-pre><code>from fastmcp.client import Client&#10;from fastmcp.client.transports import FastMCPTransport&#10;&#10;&#10;async def test_get_prompt(main_mcp_client: Client[FastMCPTransport]):&#10;    result = await main_mcp_client.get_prompt("summarize", {"text": "FastMCP"})&#10;&#10;    assert "FastMCP" in result.messages[0].content.text</code></pre>

## 测试错误

<p v-pre>当一个工具提出例外时， <code>call_tool</code> 默认地向客户端提出 <code>ToolError</code> . 用 <code>pytest.raises</code> 来断言。 检查失败的结果，通过 <code>raise_on_error=False</code> 和检查 <code>is_error</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a tool raises an exception, <code>call_tool</code> raises a <code>ToolError</code> on the client by default. Use <code>pytest.raises</code> to assert on it. To inspect the failed result instead, pass <code>raise_on_error=False</code> and check <code>is_error</code>:</p></details>

`python test_server.py`

<pre v-pre><code>import pytest&#10;&#10;from fastmcp.client import Client&#10;from fastmcp.client.transports import FastMCPTransport&#10;from fastmcp.exceptions import ToolError&#10;&#10;&#10;async def test_tool_error(main_mcp_client: Client[FastMCPTransport]):&#10;    with pytest.raises(ToolError, match="Cannot divide by zero"):&#10;        await main_mcp_client.call_tool("divide", {"x": 1, "y": 0})&#10;&#10;&#10;async def test_tool_error_result(main_mcp_client: Client[FastMCPTransport]):&#10;    result = await main_mcp_client.call_tool(&#10;        "divide", {"x": 1, "y": 0}, raise_on_error=False&#10;    )&#10;&#10;    assert result.is_error</code></pre>

**提示**

<p v-pre>FastMCP 仓库包含数千个测试，用于 FastMCP 客户端和服务器。 从连接到远程 MCP 服务器，到测试工具，资源，和提示都被覆盖，看看灵感!</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP Repository contains thousands of tests for the FastMCP Client and Server. Everything from connecting to remote MCP servers, to testing tools, resources, and prompts is covered, take a look for inspiration!</p></details>

[FastMCP Repository contains thousands of tests](https://github.com/PrefectHQ/fastmcp/tree/main/tests)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
