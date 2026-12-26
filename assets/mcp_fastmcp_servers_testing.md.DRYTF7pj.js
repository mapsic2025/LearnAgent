import{_ as t,o as s,c as o,a2 as a}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"测试 FastMCP 服务器","description":"","frontmatter":{"title":"测试 FastMCP 服务器","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/testing.md","filePath":"mcp/fastmcp/servers/testing.md"}'),r={name:"mcp/fastmcp/servers/testing.md"};function n(i,e,c,p,m,l){return s(),o("div",null,[...e[0]||(e[0]=[a(`<h1 id="测试-fastmcp-服务器" tabindex="-1">测试 FastMCP 服务器 <a class="header-anchor" href="#测试-fastmcp-服务器" aria-label="Permalink to &quot;测试 FastMCP 服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/testing.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/testing" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>如何测试您的 FastMCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>How to test your FastMCP server.</p></details><p>FastMCP 载运一种内置方式来测试服务器： FastMCP <code>Client</code> 与Pytest结合。 客户端在与您测试相同的 Python 过程中运行您的服务器，因此没有单独的服务器进程可以启动，没有打开端口，也没有涉及网络。 您的测试调用工具，读取资源，并获得提示通过相同的客户端 API，与真实的应用程序使用。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP ships a built-in way to test servers: the FastMCP <code>Client</code> combined with Pytest. The client runs your server in the same Python process as your tests, so there is no separate server process to start, no port to open and no network involved. Your tests call tools, read resources and get prompts through the same client API that real applications use.</p></details><h2 id="程序测试" tabindex="-1">程序测试 <a class="header-anchor" href="#程序测试" aria-label="Permalink to &quot;程序测试&quot;">​</a></h2><p>当您通过一个 <code>FastMCP</code> 服务器对象到 <code>Client</code> , FastMCP 将两者连接到内传( <code>FastMCPTransport</code> ). 服务器的请求循环运行为您测试过程中的一项任务，客户端和服务器交换 MCP 消息在内流上运行。 服务器的生命周期从客户端连接开始，当它断开时关闭。</p><details class="mcp-en"><summary>英文对照</summary><p>When you pass a <code>FastMCP</code> server object to <code>Client</code>, FastMCP connects the two with an in-memory transport (<code>FastMCPTransport</code>). The server&#39;s request loop runs as a task inside your test process, and the client and server exchange MCP messages over in-memory streams. The server&#39;s lifespan starts when the client connects and shuts down when it disconnects.</p></details><p>这与其他传输方式不同：</p><details class="mcp-en"><summary>英文对照</summary><p>This differs from the other transports:</p></details><p>- Stdio ( <code>StdioTransport</code> ) 及其变体将您的服务器作为子进程发射，并针对标准输入和输出向它进行交谈。</p><details class="mcp-en"><summary>英文对照</summary><p>- Stdio (<code>StdioTransport</code> and its variants) launches your server as a subprocess and talks to it over standard input and output.</p></details><p>- HTTP ( <code>StreamableHttpTransport</code> ) 连接到一个已经在 URL 运行的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>- HTTP (<code>StreamableHttpTransport</code>) connects to a server that is already running at a URL.</p></details><p>- 内幕( <code>FastMCPTransport</code> ) 不需要。 服务器是同一过程中的 Python 对象，因此测试快速启动，可以使用断点和正常的溯源，可以直接补丁或检查服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>- In-memory (<code>FastMCPTransport</code>) needs neither. The server is a Python object in the same process, so tests start quickly, can use breakpoints and normal tracebacks, and can patch or inspect the server directly.</p></details><p>使用程序内的方法来测试您自己的服务器的行为。 当您想要检查服务器如何作为一个部署的过程运行时，例如其命令行，环境变量或认证HTTP时，使用一个 stdio 或HTTP传输。 MCP Inspector 是探索手动运行服务器的交互式工具，可用于人工调试，并补充自动测试。</p><details class="mcp-en"><summary>英文对照</summary><p>Use the in-process approach for tests of your own server&#39;s behavior. Use a stdio or HTTP transport when you want to check how the server runs as a deployed process, such as its command line, environment variables or authentication over HTTP. The MCP Inspector is an interactive tool for exploring a running server by hand, which is useful for manual debugging and complements automated tests.</p></details><p><a href="https://github.com/modelcontextprotocol/inspector" target="_blank" rel="noreferrer">MCP Inspector</a></p><p>本页面上的例子使用以下服务器，服务器有可以失败的工具，资源，资源模板和提示。</p><details class="mcp-en"><summary>英文对照</summary><p>The examples on this page use the following server, which has a tool that can fail, a resource, a resource template and a prompt.</p></details><p><code>python server.py</code></p><pre><code>from fastmcp import FastMCP

mcp = FastMCP(&quot;Calculator&quot;)


@mcp.tool
def add(x: int, y: int) -&gt; int:
    &quot;&quot;&quot;Add two numbers.&quot;&quot;&quot;
    return x + y


@mcp.tool
def divide(x: int, y: int) -&gt; float:
    &quot;&quot;&quot;Divide x by y.&quot;&quot;&quot;
    if y == 0:
        raise ValueError(&quot;Cannot divide by zero&quot;)
    return x / y


@mcp.resource(&quot;config://version&quot;)
def get_version() -&gt; str:
    return &quot;1.0.0&quot;


@mcp.resource(&quot;users://{user_id}/profile&quot;)
def get_profile(user_id: str) -&gt; dict:
    return {&quot;id&quot;: user_id, &quot;name&quot;: f&quot;User {user_id}&quot;}


@mcp.prompt
def summarize(text: str) -&gt; str:
    return f&quot;Summarize the following text:\\n\\n{text}&quot;</code></pre><h2 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h2><p>测试 FastMCP 服务器需要 <code>pytest-asyncio</code> 处理ASync测试功能和固定装置。 安装为发展依赖：</p><details class="mcp-en"><summary>英文对照</summary><p>Testing FastMCP servers requires <code>pytest-asyncio</code> to handle async test functions and fixtures. Install it as a development dependency:</p></details><p><code>bash</code></p><pre><code>pip install pytest-asyncio</code></pre><p>我们建议配置 pytest 自动处理 async 测试，在您 <code>pyproject.toml</code> 中设置 ayncio 模式为 <code>auto</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>We recommend configuring pytest to automatically handle async tests by setting the asyncio mode to <code>auto</code> in your <code>pyproject.toml</code>:</p></details><p><code>toml</code></p><pre><code>[tool.pytest.ini_options]
asyncio_mode = &quot;auto&quot;</code></pre><p>这消除了用 <code>@pytest.mark.asyncio</code> 装饰每个Aync测试的需要。</p><details class="mcp-en"><summary>英文对照</summary><p>This eliminates the need to decorate every async test with <code>@pytest.mark.asyncio</code>.</p></details><h2 id="使用-pytest-固定设备进行测试" tabindex="-1">使用 Pytest 固定设备进行测试 <a class="header-anchor" href="#使用-pytest-固定设备进行测试" aria-label="Permalink to &quot;使用 Pytest 固定设备进行测试&quot;">​</a></h2><p>使用 Pytest Fixtures，您可以将您的 FastMCP 服务器包成客户端实例，使您与服务器的交互快速易行。 固定模式是测试工具，资源和提示的推荐方式，没有单独的服务器进程或 MCP Inspector ，它给你一个紧凑的开发循环，因为每次测试都在进程中运行：</p><details class="mcp-en"><summary>英文对照</summary><p>Using Pytest Fixtures, you can wrap your FastMCP Server in a Client instance that makes interacting with your server fast and easy. The fixture pattern is the recommended way to test tools, resources and prompts without a separate server process or the MCP Inspector, and it gives you a tight development loop because every test runs in-process:</p></details><p><code>python test_server.py</code></p><pre><code>import pytest
from fastmcp.client import Client
from fastmcp.client.transports import FastMCPTransport

from server import mcp


@pytest.fixture
async def main_mcp_client():
    async with Client(transport=mcp) as mcp_client:
        yield mcp_client


async def test_list_tools(main_mcp_client: Client[FastMCPTransport]):
    list_tools = await main_mcp_client.list_tools()

    assert {tool.name for tool in list_tools} == {&quot;add&quot;, &quot;divide&quot;}</code></pre><p>我们推荐内线-snapshot库来维护来自您的 MCP 服务器的复杂数据结构。 这个库允许您写出易于读取和理解的测试，当数据结构发生变化时也容易更新。</p><details class="mcp-en"><summary>英文对照</summary><p>We recommend the inline-snapshot library for asserting complex data structures coming from your MCP Server. This library allows you to write tests that are easy to read and understand, and are also easy to update when the data structure changes.</p></details><p><a href="https://github.com/15r10nk/inline-snapshot" target="_blank" rel="noreferrer">inline-snapshot library</a></p><p><code>python</code></p><pre><code>from inline_snapshot import snapshot

from fastmcp.client import Client
from fastmcp.client.transports import FastMCPTransport


async def test_list_tools(main_mcp_client: Client[FastMCPTransport]):
    list_tools = await main_mcp_client.list_tools()

    assert list_tools == snapshot()</code></pre><p>简跑 <code>pytest --inline-snapshot=fix,create</code> 填 <code>snapshot()</code> 以实际数据填充。</p><details class="mcp-en"><summary>英文对照</summary><p>Simply run <code>pytest --inline-snapshot=fix,create</code> to fill in the <code>snapshot()</code> with actual data.</p></details><p><strong>提示</strong></p><p>对于改变的值，您可以利用脏-等值库，对动态或非定值进行灵活的平等断言。</p><details class="mcp-en"><summary>英文对照</summary><p>For values that change you can leverage the dirty-equals library to perform flexible equality assertions on dynamic or non-deterministic values.</p></details><p><a href="https://github.com/samuelcolvin/dirty-equals" target="_blank" rel="noreferrer">dirty-equals</a></p><p>使用pytest <code>parametrize</code> 装饰器，可以方便地通过多种输入来测试工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Using the pytest <code>parametrize</code> decorator, you can easily test your tools with a wide variety of inputs.</p></details><p><code>python</code></p><pre><code>import pytest
from server import mcp

from fastmcp.client import Client
from fastmcp.client.transports import FastMCPTransport


@pytest.fixture
async def main_mcp_client():
    async with Client(mcp) as client:
        yield client


@pytest.mark.parametrize(
    &quot;first_number, second_number, expected&quot;,
    [
        (1, 2, 3),
        (2, 3, 5),
        (3, 4, 7),
    ],
)
async def test_add(
    first_number: int,
    second_number: int,
    expected: int,
    main_mcp_client: Client[FastMCPTransport],
):
    result = await main_mcp_client.call_tool(
        name=&quot;add&quot;, arguments={&quot;x&quot;: first_number, &quot;y&quot;: second_number}
    )
    assert result.data is not None
    assert isinstance(result.data, int)
    assert result.data == expected</code></pre><h2 id="测试其他组件" tabindex="-1">测试其他组件 <a class="header-anchor" href="#测试其他组件" aria-label="Permalink to &quot;测试其他组件&quot;">​</a></h2><p>同样的固定器对每种部件类型都有效。 资源由URI读取，资源模板则通过填充URI参数来读取：资源</p><details class="mcp-en"><summary>英文对照</summary><p>The same fixture works for every component type. Resources are read by URI, and resource templates are read by filling in the URI parameters:</p></details><p><code>python test_server.py</code></p><pre><code>import json

from fastmcp.client import Client
from fastmcp.client.transports import FastMCPTransport


async def test_read_resource(main_mcp_client: Client[FastMCPTransport]):
    contents = await main_mcp_client.read_resource(&quot;config://version&quot;)

    assert contents[0].text == &quot;1.0.0&quot;


async def test_read_resource_template(main_mcp_client: Client[FastMCPTransport]):
    templates = await main_mcp_client.list_resource_templates()
    assert [t.uri_template for t in templates] == [&quot;users://{user_id}/profile&quot;]

    contents = await main_mcp_client.read_resource(&quot;users://42/profile&quot;)

    assert json.loads(contents[0].text) == {&quot;id&quot;: &quot;42&quot;, &quot;name&quot;: &quot;User 42&quot;}</code></pre><p>提示会随 <code>get_prompt</code> 一同发出，它会返回客户端会发送到模型的訊息：</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts are rendered with <code>get_prompt</code>, which returns the messages a client would send to a model:</p></details><p><code>python test_server.py</code></p><pre><code>from fastmcp.client import Client
from fastmcp.client.transports import FastMCPTransport


async def test_get_prompt(main_mcp_client: Client[FastMCPTransport]):
    result = await main_mcp_client.get_prompt(&quot;summarize&quot;, {&quot;text&quot;: &quot;FastMCP&quot;})

    assert &quot;FastMCP&quot; in result.messages[0].content.text</code></pre><h2 id="测试错误" tabindex="-1">测试错误 <a class="header-anchor" href="#测试错误" aria-label="Permalink to &quot;测试错误&quot;">​</a></h2><p>当一个工具提出例外时， <code>call_tool</code> 默认地向客户端提出 <code>ToolError</code> . 用 <code>pytest.raises</code> 来断言。 检查失败的结果，通过 <code>raise_on_error=False</code> 和检查 <code>is_error</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>When a tool raises an exception, <code>call_tool</code> raises a <code>ToolError</code> on the client by default. Use <code>pytest.raises</code> to assert on it. To inspect the failed result instead, pass <code>raise_on_error=False</code> and check <code>is_error</code>:</p></details><p><code>python test_server.py</code></p><pre><code>import pytest

from fastmcp.client import Client
from fastmcp.client.transports import FastMCPTransport
from fastmcp.exceptions import ToolError


async def test_tool_error(main_mcp_client: Client[FastMCPTransport]):
    with pytest.raises(ToolError, match=&quot;Cannot divide by zero&quot;):
        await main_mcp_client.call_tool(&quot;divide&quot;, {&quot;x&quot;: 1, &quot;y&quot;: 0})


async def test_tool_error_result(main_mcp_client: Client[FastMCPTransport]):
    result = await main_mcp_client.call_tool(
        &quot;divide&quot;, {&quot;x&quot;: 1, &quot;y&quot;: 0}, raise_on_error=False
    )

    assert result.is_error</code></pre><p><strong>提示</strong></p><p>FastMCP 仓库包含数千个测试，用于 FastMCP 客户端和服务器。 从连接到远程 MCP 服务器，到测试工具，资源，和提示都被覆盖，看看灵感!</p><details class="mcp-en"><summary>英文对照</summary><p>The FastMCP Repository contains thousands of tests for the FastMCP Client and Server. Everything from connecting to remote MCP servers, to testing tools, resources, and prompts is covered, take a look for inspiration!</p></details><p><a href="https://github.com/PrefectHQ/fastmcp/tree/main/tests" target="_blank" rel="noreferrer">FastMCP Repository contains thousands of tests</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,76)])])}const y=t(r,[["render",n]]);export{u as __pageData,y as default};
