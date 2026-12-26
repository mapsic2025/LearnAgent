import{_ as t,o as s,c as o,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"运行测试","description":"","frontmatter":{"title":"运行测试","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/development/tests.md","filePath":"mcp/fastmcp/development/tests.md"}'),r={name:"mcp/fastmcp/development/tests.md"};function n(c,e,i,d,p,l){return s(),o("div",null,[...e[0]||(e[0]=[a(`<h1 id="运行测试" tabindex="-1">运行测试 <a class="header-anchor" href="#运行测试" aria-label="Permalink to &quot;运行测试&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/development/tests.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/development/tests" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>通过真实客户端、 HTTP 应用程序和定向回归验证 FastMCP 行为</p><details class="mcp-en"><summary>英文对照</summary><p>Verify FastMCP behavior through real clients, HTTP applications, and targeted regressions</p></details><p>测试用户通过最小边界进行操作的行为。 大多数 FastMCP 测试可以在内存中使用真实的服务器和客户端。 HTTP和子进程帮助者覆盖了依赖于这些传输的行为。</p><details class="mcp-en"><summary>英文对照</summary><p>Test the behavior a user relies on through the smallest boundary that exercises it. Most FastMCP tests can use a real server and client in memory. HTTP and subprocess helpers cover behavior that depends on those transports.</p></details><h2 id="运行测试-1" tabindex="-1">运行测试 <a class="header-anchor" href="#运行测试-1" aria-label="Permalink to &quot;运行测试&quot;">​</a></h2><p>安装寄存器依赖性并选择与您的更改相关的测试。 例如，检查客户端行为：</p><details class="mcp-en"><summary>英文对照</summary><p>Install the repository dependencies and select the tests relevant to your change. For example, to check client behavior:</p></details><p><code>bash</code></p><pre><code>uv sync
uv run pytest tests/client/client/test_client.py -n 0</code></pre><p>开发期间，运行自有测试模块或按名称选择行为：</p><details class="mcp-en"><summary>英文对照</summary><p>During development, run the owning test module or select a behavior by name:</p></details><p><code>bash</code></p><pre><code>uv run pytest tests/client/client/test_client.py -n 0
uv run pytest tests/server -k list_tools -n 0</code></pre><p>调试时使用 <code>-n 0</code> 单个进程。 全套套房使用pytest-xdist进行平行执行。 要运行与单位 CI 任务相同的标记选择：</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>-n 0</code> for a single process when debugging. The full suite uses pytest-xdist for parallel execution. To run the same marker selection as the unit CI job:</p></details><p><code>bash</code></p><pre><code>uv run pytest -n auto -m &quot;not integration and not client_process and not subprocess_heavy and not conformance&quot;</code></pre><p>如果具体依赖或失败需要，扩大地方覆盖面。 常规的全套装和平台-矩阵运行到CI，而不是重复每个承诺或堆积的PR. 当明确要求或调查需要全包的故障时，在当地运行 <code>uv run pytest -n auto</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Broaden local coverage when a concrete dependency or failure warrants it. Leave routine full-suite and platform-matrix runs to CI, rather than repeating them for each commit or PR in a stack. Run <code>uv run pytest -n auto</code> locally when explicitly requested or when investigating a failure that requires the full suite.</p></details><p>默认超时为5秒， <code>asyncio_mode = &quot;auto&quot;</code> 启用无 <code>@pytest.mark.asyncio</code> 的Aync测试。 这些设置和注册标记都生活在 pyproject.toml 中。</p><details class="mcp-en"><summary>英文对照</summary><p>The default timeout is five seconds, and <code>asyncio_mode = &quot;auto&quot;</code> enables async tests without <code>@pytest.mark.asyncio</code>. These settings and the registered markers live in pyproject.toml.</p></details><p><a href="https://github.com/PrefectHQ/fastmcp/blob/main/pyproject.toml" target="_blank" rel="noreferrer">pyproject.toml</a></p><h3 id="试验组织和标记" tabindex="-1">试验组织和标记 <a class="header-anchor" href="#试验组织和标记" aria-label="Permalink to &quot;试验组织和标记&quot;">​</a></h3><p>扩展拥有行为行为的模块，以附近的测试和固定装置作为起点。 测试树一般会映射库：认证测试在 <code>tests/server/auth/</code> 之下，客户端测试在 <code>tests/client/</code> 之下，资源测试在 <code>tests/resources/</code> 之下。</p><details class="mcp-en"><summary>英文对照</summary><p>Extend the module that owns the behavior, using nearby tests and fixtures as the starting point. The test tree generally mirrors the library: authentication tests are under <code>tests/server/auth/</code>, client tests under <code>tests/client/</code>, and resource tests under <code>tests/resources/</code>.</p></details><table><tbody><tr><th>标记</th><th>使用( U)</th></tr><tr><td><code>integration</code></td><td>需要集成资源或执行时间较长的测试;CI给予这个组更长的超时。</td></tr><tr><td><code>client_process</code></td><td>通过测试产卵客户端过程 stdio .</td></tr><tr><td><code>subprocess_heavy</code></td><td>开始新鲜 Python 导入 FastMCP 的解译器的测试。</td></tr><tr><td><code>conformance</code></td><td>MCP 要求节点。js和npx的符合性测试。</td></tr></tbody></table><p>pytest CI动作连续运行 <code>client_process</code> 和 <code>subprocess_heavy</code> ，并将它们排除在平行单位测试之外。 最小的stdlib子进程并不仅仅因为它是一个子进程而不需要 <code>subprocess_heavy</code> . 当新鲜的口译导入时使用标记 FastMCP .</p><details class="mcp-en"><summary>英文对照</summary><p>The pytest CI action runs <code>client_process</code> and <code>subprocess_heavy</code> serially and excludes them from parallel unit tests. A minimal stdlib subprocess does not need <code>subprocess_heavy</code> merely because it is a subprocess. Use the marker when the fresh interpreter imports FastMCP.</p></details><p><a href="https://github.com/PrefectHQ/fastmcp/blob/main/.github/actions/run-pytest/action.yml" target="_blank" rel="noreferrer">pytest CI action</a></p><p>标记选择 CI 组;它本身不会改变本地超时。 本地复制整合组的超时：</p><details class="mcp-en"><summary>英文对照</summary><p>A marker selects a CI group; it does not itself change the local timeout. To reproduce the integration group&#39;s timeout locally:</p></details><p><code>bash</code></p><pre><code>uv run pytest -m integration --timeout=30 -n 0</code></pre><h2 id="写一个证明合同的回归" tabindex="-1">写一个证明合同的回归 <a class="header-anchor" href="#写一个证明合同的回归" aria-label="Permalink to &quot;写一个证明合同的回归&quot;">​</a></h2><p>首先确定公众API的许诺行为，文件，协议，以及相关的维护者决定。 可复制的结果不是自动错误。 一旦合同明确，在不变的基数上进行回归，确认它因预期原因失败，然后用固定的基数进行运行。 进口错误或断裂的固定装置不是报告缺陷的证据。</p><details class="mcp-en"><summary>英文对照</summary><p>First establish the promised behavior from the public API, docs, protocol, and relevant maintainer decisions. A reproducible result is not automatically a bug. Once the contract is clear, run the regression on the unchanged base and confirm that it fails for the intended reason, then run it with the fix. An import error or broken fixture is not evidence of the reported defect.</p></details><p>要运行一个PR的测试对照不变代码，将测试文件复制到一个测试底盘的检查中，并在那里运行pytest: <code>pyproject.toml</code> 中的 <code>pythonpath</code> 设置优先于 <code>PYTHONPATH</code> ，因此将一个检查的测试指向另一个检查的源头，默默地测试错误的代码。 当一个bug可能依赖于依赖版本时，在 <code>uv sync --upgrade</code> 之后也会复制，因为锁文件可以跟踪什么是新鲜安装解析。</p><details class="mcp-en"><summary>英文对照</summary><p>To run a PR&#39;s test against unchanged code, copy the test file into a checkout of the base and run pytest there: the <code>pythonpath</code> setting in <code>pyproject.toml</code> takes precedence over <code>PYTHONPATH</code>, so pointing one checkout&#39;s tests at another checkout&#39;s source silently tests the wrong code. When a bug may depend on dependency versions, also reproduce after <code>uv sync --upgrade</code>, since the lockfile can trail what a fresh install resolves.</p></details><p>指定区分正确结果和错误的值和类型。 例如， Python 平等将 <code>True</code> 和 <code>1</code> 等同，因此JSON类型保护测试也需要类型断言。 避免仅仅在结果的内容是合同时才检查是否存在某种结果的说法。</p><details class="mcp-en"><summary>英文对照</summary><p>Assert values and types that distinguish the correct result from the bug. For example, Python equality treats <code>True</code> and <code>1</code> as equal, so a JSON type-preservation test needs a type assertion too. Avoid assertions that only check whether some result exists when the result&#39;s contents are the contract.</p></details><p>每一个测试都集中在一种行为上，并有尽可能多的断言，与行为需要。 以参数表示同一合同的变异;单独的不相关情况。 输入已更改分支时包含省略的默认和明确覆盖。</p><details class="mcp-en"><summary>英文对照</summary><p>Keep each test focused on one behavior, with as many assertions as that behavior needs. Parameterize variations of the same contract; separate unrelated cases. Include omitted defaults and explicit overrides when both enter the changed branch.</p></details><p>使用功能范围设置和临时路径，因此测试独立和平行地进行。 偏爱事件或等待确切条件被断言为任意睡眠。 在诊断失败时，将断言失败与工作进程的崩溃或基础设施错误分开;在未改变的基数上重复了据称先前存在的失败，然后称它无关。</p><details class="mcp-en"><summary>英文对照</summary><p>Use function-scoped setup and temporary paths so tests work independently and in parallel. Prefer events or waits for the exact condition being asserted to arbitrary sleeps. When diagnosing a failure, separate an assertion failure from a worker crash or infrastructure error; reproduce a supposedly pre-existing failure on the unchanged base before calling it unrelated.</p></details><h2 id="通过内存客户端进行测试" tabindex="-1">通过内存客户端进行测试 <a class="header-anchor" href="#通过内存客户端进行测试" aria-label="Permalink to &quot;通过内存客户端进行测试&quot;">​</a></h2><p><code>Client(server)</code> 练习真实 FastMCP 调度和协议行为而不打开套接字。 测试结果和论点如何通过客户端：</p><details class="mcp-en"><summary>英文对照</summary><p><code>Client(server)</code> exercises real FastMCP dispatch and protocol behavior without opening a socket. This complete test checks how arguments and results travel through the client:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client, FastMCP


async def test_add_returns_sum() -&gt; None:
    server = FastMCP(&quot;Calculator&quot;)

    @server.tool
    def add(a: int, b: int) -&gt; int:
        return a + b

    async with Client(server) as client:
        result = await client.call_tool(&quot;add&quot;, {&quot;a&quot;: 2, &quot;b&quot;: 3})

    assert result.data == 5
    assert type(result.data) is int</code></pre><p>将示例保存为寄存器中的测试模块，并用 <code>uv run pytest path/to/test_example.py -n 0</code> 运行。 使用子系统的现有固定模式，而不是在测试中嘲弄 FastMCP 方法。</p><details class="mcp-en"><summary>英文对照</summary><p>Save examples as a test module in the repository and run them with <code>uv run pytest path/to/test_example.py -n 0</code>. Use the existing fixture patterns for the subsystem instead of mocking the FastMCP method under test.</p></details><h3 id="失败行为" tabindex="-1">失败行为 <a class="header-anchor" href="#失败行为" aria-label="Permalink to &quot;失败行为&quot;">​</a></h3><p>指定例外用户收到的信息，包括作为行为一部分的有意义的信息：</p><details class="mcp-en"><summary>英文对照</summary><p>Assert the exception users receive, including a meaningful message when that is part of the behavior:</p></details><p><code>python</code></p><pre><code>import pytest

from fastmcp import Client, FastMCP
from fastmcp.exceptions import ToolError


async def test_division_by_zero_is_reported() -&gt; None:
    server = FastMCP(&quot;Calculator&quot;)

    @server.tool
    def divide(a: float, b: float) -&gt; float:
        if b == 0:
            raise ValueError(&quot;Cannot divide by zero&quot;)
        return a / b

    async with Client(server) as client:
        with pytest.raises(ToolError, match=&quot;Cannot divide by zero&quot;):
            await client.call_tool(&quot;divide&quot;, {&quot;a&quot;: 10, &quot;b&quot;: 0})</code></pre><h3 id="可再利用的固定装置" tabindex="-1">可再利用的固定装置 <a class="header-anchor" href="#可再利用的固定装置" aria-label="Permalink to &quot;可再利用的固定装置&quot;">​</a></h3><p>在固定图中构建服务器，并在测试中管理客户端上下文。 这可以保持连接所有权和清理的可见性：</p><details class="mcp-en"><summary>英文对照</summary><p>Build the server in a fixture and manage the client context in the test. This keeps connection ownership and cleanup visible:</p></details><p><code>python</code></p><pre><code>import pytest

from fastmcp import Client, FastMCP


@pytest.fixture
def weather_server() -&gt; FastMCP:
    server = FastMCP(&quot;Weather&quot;)

    @server.tool
    def temperature(city: str) -&gt; int:
        return {&quot;NYC&quot;: 72, &quot;LA&quot;: 85}[city]

    return server


@pytest.mark.parametrize((&quot;city&quot;, &quot;expected&quot;), [(&quot;NYC&quot;, 72), (&quot;LA&quot;, 85)])
async def test_temperature(weather_server: FastMCP, city: str, expected: int) -&gt; None:
    async with Client(weather_server) as client:
        result = await client.call_tool(&quot;temperature&quot;, {&quot;city&quot;: city})

    assert result.data == expected</code></pre><h3 id="示马快照" tabindex="-1">示马快照 <a class="header-anchor" href="#示马快照" aria-label="Permalink to &quot;示马快照&quot;">​</a></h3><p>利用寄存器的 <code>inline-snapshot</code> 常规来进行复杂的结构。 检查每个合同在接受合同之前都产生了期望。 此示例检查通过协议返回的策略：</p><details class="mcp-en"><summary>英文对照</summary><p>Use the repository&#39;s <code>inline-snapshot</code> conventions for complex structures. Inspect each generated expectation against the contract before accepting it. This example checks the schema returned through the protocol:</p></details><p><code>python</code></p><pre><code>from inline_snapshot import snapshot

from fastmcp import Client, FastMCP


async def test_tool_input_schema() -&gt; None:
    server = FastMCP(&quot;Calculator&quot;)

    @server.tool
    def double(value: int) -&gt; int:
        return value * 2

    async with Client(server) as client:
        tools = await client.list_tools()

    assert tools[0].input_schema == snapshot(
        {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {&quot;value&quot;: {&quot;type&quot;: &quot;integer&quot;}},
            &quot;required&quot;: [&quot;value&quot;],
            &quot;additionalProperties&quot;: False,
        }
    )</code></pre><p>仓库默认会禁用快照更新。 对于有意更改，使用 <code>--inline-snapshot=fix</code> 运行相关模块，并审查diff. 当填充新的空快照时使用 <code>--inline-snapshot=create</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The repository disables snapshot updates by default. For an intentional change, run the relevant module with <code>--inline-snapshot=fix</code> and review the diff. Use <code>--inline-snapshot=create</code> when populating a new empty snapshot.</p></details><h2 id="测试没有套接字的-http-行为" tabindex="-1">测试没有套接字的 HTTP 行为 <a class="header-anchor" href="#测试没有套接字的-http-行为" aria-label="Permalink to &quot;测试没有套接字的 HTTP 行为&quot;">​</a></h2><p>当主体为HTTP路由，头，认证，或流线时使用 <code>asgi_client</code> . 它建立真正的应用程序并开始其生命周期，然后在同一过程中通过ASGI直接发送请求：</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>asgi_client</code> when the subject is HTTP routing, headers, authentication, or streaming. It builds the real application and starts its lifespan, then sends requests directly through ASGI in the same process:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.utilities.tests import asgi_client


async def test_greet_over_http() -&gt; None:
    server = FastMCP(&quot;Greeting&quot;)

    @server.tool
    def greet(name: str) -&gt; str:
        return f&quot;Hello, {name}!&quot;

    async with asgi_client(server) as client:
        result = await client.call_tool(&quot;greet&quot;, {&quot;name&quot;: &quot;World&quot;})

    assert result.data == &quot;Hello, World!&quot;</code></pre><p>Pass <code>headers=</code> 或 <code>auth=</code> 配置请求， <code>path=</code> 用于自定义 MCP 路由，或 <code>transport=&quot;sse&quot;</code> 用于练习SSE 应用程序。 其他客户端选项，如 <code>timeout=</code> ，去 <code>Client</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Pass <code>headers=</code> or <code>auth=</code> to configure requests, <code>path=</code> for a custom MCP route, or <code>transport=&quot;sse&quot;</code> to exercise the SSE application. Other client options, such as <code>timeout=</code>, go to <code>Client</code>.</p></details><h3 id="多个客户和原始请求" tabindex="-1">多个客户和原始请求 <a class="header-anchor" href="#多个客户和原始请求" aria-label="Permalink to &quot;多个客户和原始请求&quot;">​</a></h3><p>当测试需要多个客户端或原始的HTTP响应时使用 <code>asgi_server</code> . <code>client()</code> 每一个调用都会创建自己的客户端。 <code>http_client()</code> 返回绑定在同一应用程序的 <code>httpx2.AsyncClient</code> ;普通的网络客户端无法到达这个在进程内服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>asgi_server</code> when a test needs several clients or raw HTTP responses. Each <code>client()</code> call creates its own client. <code>http_client()</code> returns an <code>httpx2.AsyncClient</code> bound to the same application; an ordinary network client cannot reach this in-process server.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.utilities.tests import asgi_server


async def test_two_clients_share_the_application() -&gt; None:
    server = FastMCP(&quot;Empty&quot;)

    async with asgi_server(server) as running:
        async with running.client() as first, running.client() as second:
            assert await first.list_tools() == []
            assert await second.list_tools() == []

        async with running.http_client() as http:
            response = await http.get(&quot;/missing&quot;)
            assert response.status_code == 404</code></pre><p>测试客户端的默认协议模式。 专门关于遗产 MCP 会话或 <code>ping</code> 的测试应该传递给客户端 <code>mode=&quot;legacy&quot;</code> ;在别处将其钉住会隐藏着不同时代不同的行为。 现代协议时代为无会话时代;参见协议谈判。 对于自定义客户端传输， <code>running.transport()</code> 返回一条连接到同一应用程序的传输线。</p><details class="mcp-en"><summary>英文对照</summary><p>Test the client&#39;s default protocol mode. A test specifically about legacy MCP sessions or <code>ping</code> should pass <code>mode=&quot;legacy&quot;</code> to the client; pinning it elsewhere hides behavior that differs between eras. The modern protocol era is sessionless; see protocol negotiation. For custom client transports, <code>running.transport()</code> returns a transport wired to the same application.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/client.html">FastMCP 客户端</a></p><h2 id="测试外部和进程边界" tabindex="-1">测试外部和进程边界 <a class="header-anchor" href="#测试外部和进程边界" aria-label="Permalink to &quot;测试外部和进程边界&quot;">​</a></h2><p>将外部服务在他们的边界上，同时保持 FastMCP 路径的真实性。 对于正在发送的HTTP请求，使用 <code>httpx2.MockTransport</code> 并坚持方法，URL，头条，或重要机构。 不要嘲笑测试旨在验证其行为的框架函数。</p><details class="mcp-en"><summary>英文对照</summary><p>Mock external services at their boundary, while keeping the FastMCP path real. For outgoing HTTP requests, use <code>httpx2.MockTransport</code> and assert the method, URL, headers, or body that matter. Do not mock the framework function whose behavior the test is meant to verify.</p></details><p>当网络本身是主题时使用 <code>run_server_async</code> :一个套接字，TLS，或者一个在进程内应用程序外的客户端。 开始当前过程中的乌维埃，并在出口时清理：</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>run_server_async</code> when the network itself is the subject: a socket, TLS, or a client outside the in-process application. It starts uvicorn in the current process and cleans it up on exit:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client, FastMCP
from fastmcp.utilities.tests import run_server_async


async def test_server_accepts_network_requests() -&gt; None:
    server = FastMCP(&quot;Empty&quot;)

    async with run_server_async(server) as url:
        async with Client(url) as client:
            assert await client.list_tools() == []</code></pre><p>仅在过程隔离是测试的一部分时使用 <code>run_server_in_process</code> . 跟踪附近的子进程固定装置，用于启动、传输选择和清理。 Stdio生命周期测试在最小的 MCP 响应器足够时可以使用 <code>tests/client/minimal_stdio_server.py</code> ;在它的行为是需要测试的时候可以使用真 FastMCP 子进程。</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>run_server_in_process</code> only when process isolation is part of the test. Follow nearby subprocess fixtures for startup, transport selection, and cleanup. Stdio lifecycle tests can use <code>tests/client/minimal_stdio_server.py</code> when a minimal MCP responder suffices; use a real FastMCP subprocess when its behavior is what you need to test.</p></details><h2 id="检查文档示例" tabindex="-1">检查文档示例 <a class="header-anchor" href="#检查文档示例" aria-label="Permalink to &quot;检查文档示例&quot;">​</a></h2><p>从仓库根运行文档检查：</p><details class="mcp-en"><summary>英文对照</summary><p>Run the documentation checks from the repository root:</p></details><p><code>bash</code></p><pre><code>just docs-broken-links
uv run pytest tests/docs -n 0</code></pre><p>文献测试剖析 Python 栅栏和解决 FastMCP 进口。 他们不会执行每一个例子，或者发现每一个缺失的非输入名称，所以你自己去运行被更改的例子。 使用 <code>just docs</code> 预览渲染。 而不公正，运行 <code>npx --yes mint@latest broken-links</code> 或 <code>npx --yes mint@latest dev</code> 从 <code>docs/</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>The docs tests parse Python fences and resolve FastMCP imports. They do not execute every example or detect every missing non-import name, so run changed examples yourself. Use <code>just docs</code> to preview rendering. Without just, run <code>npx --yes mint@latest broken-links</code> or <code>npx --yes mint@latest dev</code> from <code>docs/</code>.</p></details><p>承诺和共同承诺预期之前，请参看当地检查的《贡献指南》。</p><details class="mcp-en"><summary>英文对照</summary><p>See the Contributing Guide for local checks before committing and CI expectations.</p></details><p><a href="/LearnAgent/mcp/fastmcp/development/contributing.html">参与贡献</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,107)])])}const h=t(r,[["render",n]]);export{m as __pageData,h as default};
