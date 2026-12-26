import{_ as t,a}from"./chunks/weather-alerts.DGk5yQLS.js";import{_ as o,o as r,c as s,a2 as n}from"./chunks/framework.B3-UceDD.js";const y=JSON.parse('{"title":"构建 MCP 服务器","description":"","frontmatter":{"title":"构建 MCP 服务器","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/docs/2026-07-28/develop/build-server.md","filePath":"mcp/zh/docs/2026-07-28/develop/build-server.md"}'),i={name:"mcp/zh/docs/2026-07-28/develop/build-server.md"};function l(u,e,p,d,c,m){return r(),s("div",null,[...e[0]||(e[0]=[n('<h1 id="构建-mcp-服务器" tabindex="-1">构建 MCP 服务器 <a class="header-anchor" href="#构建-mcp-服务器" aria-label="Permalink to &quot;构建 MCP 服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/build-server.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Build an MCP server</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><div class="tip custom-block"><p class="custom-block-title">LearnAgent 提示</p><p>以下为上游的多语言示例，部分操作需要模型服务或联网。只想在本地练习 Python，可先做<a href="/LearnAgent/mcp/python.html">模拟 CloudWatch 实验</a>。</p></div><p>开始构建可供 Claude 桌面版及其他客户端使用的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Get started building your own server to use in Claude for Desktop and other clients.</p></details><p>本教程将实现一个简单的 MCP 天气服务器，并把它接入宿主应用 Claude 桌面版。</p><details class="mcp-en"><summary>英文对照</summary><p>In this tutorial, we&#39;ll build a simple MCP weather server and connect it to a host, Claude for Desktop.</p></details><h3 id="我们要构建什么" tabindex="-1">我们要构建什么 <a class="header-anchor" href="#我们要构建什么" aria-label="Permalink to &quot;我们要构建什么&quot;">​</a></h3><p>服务器提供 <code>get_alerts</code> 和 <code>get_forecast</code> 两个工具。完成后，将服务器接入 MCP 宿主，本例选用 Claude 桌面版。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll build a server that exposes two tools: `get_alerts` and `get_forecast`. Then we&#39;ll connect the server to an MCP host (in this case, Claude for Desktop):</p></details><p><img src="'+t+`" alt="示意图"></p><p><strong>说明</strong></p><p>服务器可以连接不同的客户端。为了便于演示，这里使用 Claude 桌面版。你也可以参考自行构建客户端的指南。</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/develop/build-client.html">构建 MCP 客户端</a></p><details class="mcp-en"><summary>英文对照</summary><p>Servers can connect to any client. We&#39;ve chosen Claude for Desktop here for simplicity, but we also have a guide on building your own client.</p></details><h3 id="mcp-核心概念" tabindex="-1">MCP 核心概念 <a class="header-anchor" href="#mcp-核心概念" aria-label="Permalink to &quot;MCP 核心概念&quot;">​</a></h3><p>MCP 服务器主要提供三类能力。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP servers can provide three main types of capabilities:</p></details><ol><li>资源。客户端可以读取的文件式数据，例如 API 响应或文件内容。</li></ol><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/learn/server-concepts.html">理解 MCP 服务器</a></p><details class="mcp-en"><summary>英文对照</summary><p>1. Resources: File-like data that can be read by clients (like API responses or file contents)</p></details><ol start="2"><li>工具。大语言模型可以在用户批准后调用的函数。</li></ol><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/learn/server-concepts.html">理解 MCP 服务器</a></p><details class="mcp-en"><summary>英文对照</summary><p>2. Tools: Functions that can be called by the LLM (with user approval)</p></details><ol start="3"><li>提示模板。为用户完成特定任务而预先编写的模板。</li></ol><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/learn/server-concepts.html">理解 MCP 服务器</a></p><details class="mcp-en"><summary>英文对照</summary><p>3. Prompts: Pre-written templates that help users accomplish specific tasks</p></details><p>本教程主要介绍工具。</p><details class="mcp-en"><summary>英文对照</summary><p>This tutorial will primarily focus on tools.</p></details><h4 id="python" tabindex="-1">Python <a class="header-anchor" href="#python" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-python" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li><p>Python</p></li><li><p>Claude 等大语言模型</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><h3 id="mcp-服务器的日志处理" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>使用 stdio 的服务器绝不能向标准输出写入普通日志，否则会破坏 JSON-RPC 通信，导致服务失效。<code>print()</code> 默认写入 stdout，因此 stdio 服务中应避免使用它。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never write to stdout. Writing to stdout will corrupt the JSON-RPC messages and break your server. The \`print()\` function writes to stdout by default, so keep it out of a STDIO server entirely.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用标准库 <code>logging</code>，默认写入 stderr。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use the standard library \`logging\` module, which writes to stderr.</p></details><ul><li>每个模块调用 <code>logging.getLogger(__name__)</code> 创建日志记录器，工具函数用它写日志。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Create one logger per module with \`logging.getLogger(name)\` and call it from your tools.</p></details><h3 id="简短示例" tabindex="-1">简短示例 <a class="header-anchor" href="#简短示例" aria-label="Permalink to &quot;简短示例&quot;">​</a></h3><p><em>python</em></p><pre><code>import logging

logger = logging.getLogger(__name__)

# ❌ Bad (STDIO)
print(&quot;Processing request&quot;)

# ✅ Good (STDIO)
logger.info(&quot;Processing request&quot;)  # writes to stderr</code></pre><h3 id="系统要求" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>已安装 Python 3.11 或更高版本。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Python 3.11 or higher installed.</p></details><ul><li>必须使用 Python MCP SDK 2.4.0 或更高版本，参见 SDK 文档。</li></ul><p><a href="https://github.com/modelcontextprotocol/python-sdk" target="_blank" rel="noreferrer">Python MCP SDK</a> · <a href="https://py.sdk.modelcontextprotocol.io/" target="_blank" rel="noreferrer">SDK documentation</a></p><details class="mcp-en"><summary>英文对照</summary><p>- You must use the Python MCP SDK 2.4.0 or higher (see the SDK documentation).</p></details><h3 id="配置开发环境" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先安装 <code>uv</code> 并配置 Python 环境。</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install \`uv\` and set up our Python project and environment:</p></details><p><em>bash macOS/Linux</em></p><pre><code>curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre><p><em>powershell Windows</em></p><pre><code>powershell -ExecutionPolicy ByPass -c &quot;irm https://astral.sh/uv/install.ps1 | iex&quot;</code></pre><p>安装后请重启终端，确保能找到 <code>uv</code> 命令。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure to restart your terminal afterwards to ensure that the \`uv\` command gets picked up.</p></details><p>接下来创建并初始化项目。</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
uv init weather
cd weather

# Create virtual environment and activate it
uv venv
source .venv/bin/activate

# Install dependencies
uv add &quot;mcp[cli]&quot;

# Create our server file
touch weather.py</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
uv init weather
cd weather

# Create virtual environment and activate it
uv venv
.venv\\Scripts\\activate

# Install dependencies
uv add mcp[cli]

# Create our server file
new-item weather.py</code></pre><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="导入软件包和设置实例" tabindex="-1">导入软件包和设置实例 <a class="header-anchor" href="#导入软件包和设置实例" aria-label="Permalink to &quot;导入软件包和设置实例&quot;">​</a></h3><p>添加到您的顶部 <code>weather.py</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add these to the top of your \`weather.py\`:</p></details><p><em>python</em></p><pre><code>from typing import Annotated, Any

import httpx2
from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import CallToolResult, TextContent, ToolAnnotations
from pydantic import BaseModel, Field

# Initialize the MCP server.
mcp = MCPServer(&quot;weather&quot;, version=&quot;1.0.0&quot;, subscriptions=False)

# Constants
NWS_API_BASE = &quot;https://api.weather.gov&quot;
USER_AGENT = &quot;weather-app/1.0&quot;

# Hints for hosts: both tools only read data, and they read it from an outside
# service (the NWS API).
WEATHER_TOOL_ANNOTATIONS = ToolAnnotations(
    read_only_hint=True,
    destructive_hint=False,
    idempotent_hint=True,
    open_world_hint=True,
)</code></pre><p><code>httpx2</code> 是SDK本身所依赖的HTTP客户端， <code>pydantic</code> 是它用于计划用的库，因此安装 <code>mcp</code> 已经将它们都带入。</p><details class="mcp-en"><summary>英文对照</summary><p>\`httpx2\` is the HTTP client the SDK itself depends on, and \`pydantic\` is the library it uses for schemas, so installing \`mcp\` already brought them both in.</p></details><p><code>MCPServer</code> 类使用 Python 类型提示和docstrings自动生成工具定义，使得创建和维护 MCP 工具变得容易。 <code>subscriptions=False</code> 使服务器不声称发送列表更改通知，而它从未发出过。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`MCPServer\` class uses Python type hints and docstrings to automatically generate tool definitions, making it easy to create and maintain MCP tools. \`subscriptions=False\` keeps the server from claiming to send list-change notifications, which it never does.</p></details><p><code>WEATHER_TOOL_ANNOTATIONS</code> 持有两个工具共享的说明。 他们告诉一个主机，工具只读数据，数据来自外部服务，因此一个主机可以运行它们，例如，不要求用户确认每个调用。 说明是提示，而不是保证：一个主机只应该依赖它信任的服务器。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>\`WEATHER_TOOL_ANNOTATIONS\` holds the annotations that both tools share. They tell a host that the tools only read data, and that the data comes from an outside service, so a host can, for example, run them without asking the user to confirm each call. Annotations are hints, not guarantees: a host should rely on them only for servers it trusts.</p></details><h3 id="数据结构" tabindex="-1">数据结构 <a class="header-anchor" href="#数据结构" aria-label="Permalink to &quot;数据结构&quot;">​</a></h3><p>接着，让我们定义我们的工具返回的数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s define the data our tools return:</p></details><p><em>python</em></p><pre><code>class Alert(BaseModel):
    &quot;&quot;&quot;One active weather alert.&quot;&quot;&quot;

    event: str = Field(description=&quot;The kind of weather event&quot;)
    area: str = Field(description=&quot;The area the alert covers&quot;)
    severity: str = Field(description=&quot;How severe the event is&quot;)
    description: str = Field(description=&quot;What is happening&quot;)
    instructions: str = Field(description=&quot;What people in the area should do&quot;)


class Alerts(BaseModel):
    &quot;&quot;&quot;Active weather alerts for a US state.&quot;&quot;&quot;

    alerts: list[Alert] = Field(description=&quot;Active alerts, empty if there are none&quot;)


class Period(BaseModel):
    &quot;&quot;&quot;One period of a forecast.&quot;&quot;&quot;

    name: str = Field(description=&quot;Label for the period, e.g. Tonight or Tuesday&quot;)
    temperature: int = Field(description=&quot;Forecast temperature&quot;)
    temperature_unit: str = Field(description=&quot;Unit of the temperature, F or C&quot;)
    wind_speed: str = Field(description=&quot;Wind speed, e.g. 10 to 15 mph&quot;)
    wind_direction: str = Field(description=&quot;Wind direction as a compass point&quot;)
    detailed_forecast: str = Field(description=&quot;Prose description of the period&quot;)


class Forecast(BaseModel):
    &quot;&quot;&quot;The forecast for a location.&quot;&quot;&quot;

    latitude: float = Field(description=&quot;Latitude the forecast is for&quot;)
    longitude: float = Field(description=&quot;Longitude the forecast is for&quot;)
    periods: list[Period] = Field(description=&quot;The forecast periods, soonest first&quot;)</code></pre><p>SDK将 <code>Alerts</code> 和 <code>Forecast</code> 转换成两个工具的输出方案。 输出计划告诉客户期望的数据形状，每个 <code>description</code> 向阅读计划的人解释一个字段。</p><details class="mcp-en"><summary>英文对照</summary><p>The SDK turns \`Alerts\` and \`Forecast\` into the output schemas of the two tools. An output schema tells clients what shape of data to expect, and each \`description\` explains a field to whoever reads the schema.</p></details><h3 id="辅助功能" tabindex="-1">辅助功能 <a class="header-anchor" href="#辅助功能" aria-label="Permalink to &quot;辅助功能&quot;">​</a></h3><p>接下来，让我们加入我们的帮助功能，用于查询和格式化来自国家气象局的API数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s add our helper functions for querying and formatting the data from the National Weather Service API:</p></details><p><em>python</em></p><pre><code>async def make_nws_request(url: str) -&gt; dict[str, Any] | None:
    &quot;&quot;&quot;Make a request to the NWS API with proper error handling.&quot;&quot;&quot;
    headers = {&quot;User-Agent&quot;: USER_AGENT, &quot;Accept&quot;: &quot;application/geo+json&quot;}
    async with httpx2.AsyncClient() as client:
        try:
            response = await client.get(url, headers=headers, timeout=30.0)
            response.raise_for_status()
            return response.json()
        except Exception:
            return None


def format_alert(alert: Alert) -&gt; str:
    return &quot;\\n&quot;.join(
        [
            f&quot;Event: {alert.event}&quot;,
            f&quot;Area: {alert.area}&quot;,
            f&quot;Severity: {alert.severity}&quot;,
            f&quot;Description: {alert.description}&quot;,
            f&quot;Instructions: {alert.instructions}&quot;,
        ]
    )


def format_period(period: Period) -&gt; str:
    return &quot;\\n&quot;.join(
        [
            f&quot;{period.name}:&quot;,
            f&quot;Temperature: {period.temperature}°{period.temperature_unit}&quot;,
            f&quot;Wind: {period.wind_speed} {period.wind_direction}&quot;,
            f&quot;Forecast: {period.detailed_forecast}&quot;,
        ]
    )</code></pre><h3 id="实现工具调用" tabindex="-1">实现工具调用 <a class="header-anchor" href="#实现工具调用" aria-label="Permalink to &quot;实现工具调用&quot;">​</a></h3><p>工具执行理器负责实际执行每个工具的逻辑。 且道：&quot;我等再加一点，你这厮，怎肯这样?</p><details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let&#39;s add it:</p></details><p><em>python</em></p><pre><code># Returning a CallToolResult sends hand-formatted text alongside the structured
# content; returning the model alone would send its JSON as the text.
@mcp.tool(title=&quot;Get Weather Alerts&quot;, annotations=WEATHER_TOOL_ANNOTATIONS)
async def get_alerts(
    state: Annotated[str, Field(min_length=2, max_length=2, description=&quot;Two-letter US state code (e.g. CA, NY)&quot;)],
) -&gt; Annotated[CallToolResult, Alerts]:
    &quot;&quot;&quot;Get weather alerts for a US state.&quot;&quot;&quot;
    state_code = state.upper()
    url = f&quot;{NWS_API_BASE}/alerts/active/area/{state_code}&quot;
    data = await make_nws_request(url)

    if not data or &quot;features&quot; not in data:
        raise ToolError(f&quot;Unable to fetch alerts for {state_code}.&quot;)

    # No alerts is an empty list, not an error.
    #
    # \`or\` rather than a \`get\` default: NWS sends these fields as explicit
    # nulls rather than omitting them, and a default only covers a missing key.
    alerts = Alerts(
        alerts=[
            Alert(
                event=props.get(&quot;event&quot;) or &quot;Unknown&quot;,
                area=props.get(&quot;areaDesc&quot;) or &quot;Unknown&quot;,
                severity=props.get(&quot;severity&quot;) or &quot;Unknown&quot;,
                description=props.get(&quot;description&quot;) or &quot;No description available&quot;,
                instructions=props.get(&quot;instruction&quot;) or &quot;No specific instructions provided&quot;,
            )
            for props in (feature[&quot;properties&quot;] for feature in data[&quot;features&quot;])
        ]
    )

    if alerts.alerts:
        text = &quot;\\n---\\n&quot;.join(format_alert(alert) for alert in alerts.alerts)
    else:
        text = f&quot;No active alerts for {state_code}.&quot;
    return CallToolResult(
        content=[TextContent(type=&quot;text&quot;, text=text)],
        structured_content=alerts.model_dump(mode=&quot;json&quot;),
    )


@mcp.tool(title=&quot;Get Weather Forecast&quot;, annotations=WEATHER_TOOL_ANNOTATIONS)
async def get_forecast(
    latitude: Annotated[float, Field(ge=-90, le=90, description=&quot;Latitude of the location&quot;)],
    longitude: Annotated[float, Field(ge=-180, le=180, description=&quot;Longitude of the location&quot;)],
) -&gt; Annotated[CallToolResult, Forecast]:
    &quot;&quot;&quot;Get weather forecast for a location.&quot;&quot;&quot;
    # First get the forecast grid endpoint. NWS redirects coordinates with more
    # than 4 decimal places, so round them.
    points_url = f&quot;{NWS_API_BASE}/points/{latitude:.4f},{longitude:.4f}&quot;
    points_data = await make_nws_request(points_url)

    # Get the forecast URL from the points response
    forecast_url = (points_data or {}).get(&quot;properties&quot;, {}).get(&quot;forecast&quot;)
    if not forecast_url:
        raise ToolError(&quot;Unable to fetch forecast data for this location.&quot;)

    forecast_data = await make_nws_request(forecast_url)

    if not forecast_data:
        raise ToolError(&quot;Unable to fetch detailed forecast.&quot;)

    periods = forecast_data[&quot;properties&quot;][&quot;periods&quot;][:5]  # Only show next 5 periods
    if not periods:
        raise ToolError(&quot;No forecast periods available.&quot;)

    forecast = Forecast(
        latitude=latitude,
        longitude=longitude,
        periods=[
            Period(
                name=period[&quot;name&quot;],
                temperature=period[&quot;temperature&quot;],
                temperature_unit=period[&quot;temperatureUnit&quot;],
                wind_speed=period[&quot;windSpeed&quot;],
                wind_direction=period[&quot;windDirection&quot;],
                detailed_forecast=period[&quot;detailedForecast&quot;],
            )
            for period in periods
        ],
    )

    return CallToolResult(
        content=[TextContent(type=&quot;text&quot;, text=&quot;\\n---\\n&quot;.join(format_period(period) for period in forecast.periods))],
        structured_content=forecast.model_dump(mode=&quot;json&quot;),
    )</code></pre><p>每个工具以两种形式返回其结果：</p><details class="mcp-en"><summary>英文对照</summary><p>Each tool returns its result in two forms:</p></details><ul><li><code>content</code> 持有文本供模型读取。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`content\` holds text for the model to read.</p></details><ul><li><code>structured_content</code> 持有与JSON相同的数据，与工具的输出计划相匹配，用于应用程序直接使用。 参见规范中的结构化内容。</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/server/tools.html">工具（Tools）</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`structured_content\` holds the same data as JSON that matches the tool&#39;s output schema, for applications to use directly. See Structured Content in the specification.</p></details><p>回转类型 <code>Annotated[CallToolResult, Forecast]</code> 告诉SDK，工具构建了自己的 <code>CallToolResult</code> , <code>Forecast</code> 描述了其结构化的内容。 <code>Field</code> 参数的限制，如 <code>ge=-90</code> ，成为输入计划的一部分，SDK拒绝一个在您代码运行前打破它们的调用。</p><details class="mcp-en"><summary>英文对照</summary><p>The return type \`Annotated[CallToolResult, Forecast]\` tells the SDK that the tool builds its own \`CallToolResult\`, and that \`Forecast\` describes its structured content. The \`Field\` constraints on the parameters, such as \`ge=-90\`, become part of the input schema, and the SDK rejects a call that breaks them before your code runs.</p></details><p>当向气象服务请求失败时，该工具会生成一个 <code>ToolError</code> . 客户端收到它时，它是一个工具结果，标记为错误，所以模型可以看到出错的是什么。</p><details class="mcp-en"><summary>英文对照</summary><p>When a request to the weather service fails, the tool raises a \`ToolError\`. The client receives it as a tool result marked as an error, so the model can see what went wrong.</p></details><h3 id="运行服务器" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，让我们初始化并运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, let&#39;s initialize and run the server:</p></details><p><em>python</em></p><pre><code>def main():
    # Initialize and run the server
    mcp.run(transport=&quot;stdio&quot;)


if __name__ == &quot;__main__&quot;:
    main()</code></pre><p>你的服务器完成! 运行 <code>uv run weather.py</code> 启动 MCP 服务器，它将从 MCP 主机中收听消息。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server is complete! Run \`uv run weather.py\` to start the MCP server, which will listen for messages from MCP hosts.</p></details><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;uv&quot;,
      &quot;args&quot;: [
        &quot;--directory&quot;,
        &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather&quot;,
        &quot;run&quot;,
        &quot;weather.py&quot;
      ]
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;uv&quot;,
      &quot;args&quot;: [
        &quot;--directory&quot;,
        &quot;C:\\\\ABSOLUTE\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\weather&quot;,
        &quot;run&quot;,
        &quot;weather.py&quot;
      ]
    }
  }
}</code></pre><p><strong>警告</strong></p><p>您可能需要将完整路径放入 <code>uv</code> 执行文件 <code>command</code> 字段。 您可以在macOS/Linux或Windows上运行 <code>which uv</code> 或 <code>where uv</code> 获得这个。</p><details class="mcp-en"><summary>英文对照</summary><p>You may need to put the full path to the \`uv\` executable in the \`command\` field. You can get this by running \`which uv\` on macOS/Linux or \`where uv\` on Windows.</p></details><p><strong>说明</strong></p><p>确定您在绝对路径中通过您的服务器。 您可以在 macOS/Linux 上运行 <code>pwd</code> 或 <code>cd</code> 在 Windows 命令提示上运行此功能。 在Windows上，请记住在JSON路径中使用双反鞭( <code>\\\\</code> )或前斜鞭( <code>/</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your server. You can get this by running \`pwd\` on macOS/Linux or \`cd\` on Windows Command Prompt. On Windows, remember to use double backslashes (\`\\\\\`) or forward slashes (\`/\`) in the JSON path.</p></details><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>运行启动它 <code>uv --directory /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather run weather.py</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. To launch it by running \`uv --directory /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather run weather.py\`</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h4 id="typescript" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-typescript" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识-1" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识-1" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li><p>TypeScript</p></li><li><p>Claude 等大语言模型</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><h3 id="mcp-服务器的日志处理-1" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-1" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>console.log()</code> ，因为它默认会写到标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`console.log()\`, as it writes to standard output (stdout) by default. Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-1" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-1" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用 <code>console.error()</code> 写到stderr，或者使用一个写到stderr 或文件的日志库。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`console.error()\` which writes to stderr, or use a logging library that writes to stderr or files.</p></details><h3 id="简短示例-1" tabindex="-1">简短示例 <a class="header-anchor" href="#简短示例-1" aria-label="Permalink to &quot;简短示例&quot;">​</a></h3><p><em>javascript</em></p><pre><code>// ❌ Bad (STDIO)
console.log(&quot;Server started&quot;);

// ✅ Good (STDIO)
console.error(&quot;Server started&quot;); // stderr is safe</code></pre><h3 id="系统要求-1" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-1" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><p>对于 TypeScript ，请确保您安装了最新版本的节点。</p><details class="mcp-en"><summary>英文对照</summary><p>For TypeScript, make sure you have the latest version of Node installed.</p></details><h3 id="配置开发环境-1" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-1" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先，我们安装节点Js和npm如果你还没有。 你可以从nodejs.org下载。 校验您的节点。js 安装：</p><p><a href="https://nodejs.org/" target="_blank" rel="noreferrer">nodejs.org</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install Node.js and npm if you haven&#39;t already. You can download them from nodejs.org. Verify your Node.js installation:</p></details><p><em>bash</em></p><pre><code>node --version
npm --version</code></pre><p>对于这个教程，您需要Node.js版本20或更高。</p><details class="mcp-en"><summary>英文对照</summary><p>For this tutorial, you&#39;ll need Node.js version 20 or higher.</p></details><p>接下来创建并初始化项目。</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather

# Initialize a new npm project
npm init -y

# Install dependencies
npm install @modelcontextprotocol/server zod
npm install -D @types/node typescript

# Create our files
mkdir src
touch src/index.ts</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
md weather
cd weather

# Initialize a new npm project
npm init -y

# Install dependencies
npm install @modelcontextprotocol/server zod
npm install -D @types/node typescript

# Create our files
md src
new-item src\\index.ts</code></pre><p>更新您的软件包。json 以添加类型：“ 模块 ” 和一个构建脚本：</p><details class="mcp-en"><summary>英文对照</summary><p>Update your package.json to add type: &quot;module&quot; and a build script:</p></details><p><em>json package.json</em></p><pre><code>{
  &quot;type&quot;: &quot;module&quot;,
  &quot;bin&quot;: {
    &quot;weather&quot;: &quot;./build/index.js&quot;
  },
  &quot;scripts&quot;: {
    &quot;build&quot;: &quot;tsc &amp;&amp; node -e \\&quot;require(&#39;fs&#39;).chmodSync(&#39;build/index.js&#39;, &#39;755&#39;)\\&quot;&quot;
  },
  &quot;files&quot;: [&quot;build&quot;]
}</code></pre><p>在您的工程根中创建一个 <code>tsconfig.json</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Create a \`tsconfig.json\` in the root of your project:</p></details><p><em>json tsconfig.json</em></p><pre><code>{
  &quot;compilerOptions&quot;: {
    &quot;target&quot;: &quot;ES2022&quot;,
    &quot;module&quot;: &quot;Node16&quot;,
    &quot;moduleResolution&quot;: &quot;Node16&quot;,
    &quot;types&quot;: [&quot;node&quot;],
    &quot;outDir&quot;: &quot;./build&quot;,
    &quot;rootDir&quot;: &quot;./src&quot;,
    &quot;strict&quot;: true,
    &quot;esModuleInterop&quot;: true,
    &quot;skipLibCheck&quot;: true,
    &quot;forceConsistentCasingInFileNames&quot;: true
  },
  &quot;include&quot;: [&quot;src/**/*&quot;],
  &quot;exclude&quot;: [&quot;node_modules&quot;]
}</code></pre><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器-1" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-1" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="导入软件包和设置常数" tabindex="-1">导入软件包和设置常数 <a class="header-anchor" href="#导入软件包和设置常数" aria-label="Permalink to &quot;导入软件包和设置常数&quot;">​</a></h3><p>添加到您的顶部 <code>src/index.ts</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add these to the top of your \`src/index.ts\`:</p></details><p><em>typescript</em></p><pre><code>import { McpServer } from &quot;@modelcontextprotocol/server&quot;;
import { serveStdio } from &quot;@modelcontextprotocol/server/stdio&quot;;
import { z } from &quot;zod&quot;;

const NWS_API_BASE = &quot;https://api.weather.gov&quot;;
const USER_AGENT = &quot;weather-app/1.0&quot;;</code></pre><h3 id="辅助功能-1" tabindex="-1">辅助功能 <a class="header-anchor" href="#辅助功能-1" aria-label="Permalink to &quot;辅助功能&quot;">​</a></h3><p>接下来，让我们加入我们的帮助功能，用于查询和格式化来自国家气象局的API数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s add our helper functions for querying and formatting the data from the National Weather Service API:</p></details><p><em>typescript</em></p><pre><code>// Helper function for making NWS API requests
async function makeNWSRequest&lt;T&gt;(url: string): Promise&lt;T | null&gt; {
  const headers = {
    &quot;User-Agent&quot;: USER_AGENT,
    Accept: &quot;application/geo+json&quot;,
  };

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error(&quot;Error making NWS request:&quot;, error);
    return null;
  }
}

interface AlertFeature {
  properties: {
    event?: string;
    areaDesc?: string;
    severity?: string;
    status?: string;
    headline?: string;
  };
}

// Format alert data
function formatAlert(feature: AlertFeature): string {
  const props = feature.properties;
  return [
    \`Event: \${props.event || &quot;Unknown&quot;}\`,
    \`Area: \${props.areaDesc || &quot;Unknown&quot;}\`,
    \`Severity: \${props.severity || &quot;Unknown&quot;}\`,
    \`Status: \${props.status || &quot;Unknown&quot;}\`,
    \`Headline: \${props.headline || &quot;No headline&quot;}\`,
    &quot;---&quot;,
  ].join(&quot;\\n&quot;);
}

interface ForecastPeriod {
  name?: string;
  temperature?: number;
  temperatureUnit?: string;
  windSpeed?: string;
  windDirection?: string;
  shortForecast?: string;
}

interface AlertsResponse {
  features: AlertFeature[];
}

interface PointsResponse {
  properties: {
    forecast?: string;
  };
}

interface ForecastResponse {
  properties: {
    periods: ForecastPeriod[];
  };
}</code></pre><h3 id="实现工具调用-1" tabindex="-1">实现工具调用 <a class="header-anchor" href="#实现工具调用-1" aria-label="Permalink to &quot;实现工具调用&quot;">​</a></h3><p>工具执行理器负责实际执行每个工具的逻辑。 添加一个 <code>createServer()</code> 函数，用于构建服务器实例，并注册其上的两个工具：</p><details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let&#39;s add it, inside a \`createServer()\` function that builds the server instance and registers both tools on it:</p></details><p><em>typescript</em></p><pre><code>// Build a server instance and register its tools. serveStdio calls this
// whenever it needs an instance, so every call must return a fresh one.
function createServer() {
  const server = new McpServer({
    name: &quot;weather&quot;,
    version: &quot;1.0.0&quot;,
  });

  server.registerTool(
    &quot;get_alerts&quot;,
    {
      description: &quot;Get weather alerts for a state&quot;,
      inputSchema: z.object({
        state: z
          .string()
          .length(2)
          .describe(&quot;Two-letter state code (e.g. CA, NY)&quot;),
      }),
    },
    async ({ state }) =&gt; {
      const stateCode = state.toUpperCase();
      const alertsUrl = \`\${NWS_API_BASE}/alerts/active?area=\${stateCode}\`;
      const alertsData = await makeNWSRequest&lt;AlertsResponse&gt;(alertsUrl);

      if (!alertsData) {
        return {
          content: [
            {
              type: &quot;text&quot;,
              text: &quot;Failed to retrieve alerts data&quot;,
            },
          ],
          isError: true,
        };
      }

      const features = alertsData.features || [];
      if (!features.length) {
        return {
          content: [
            {
              type: &quot;text&quot;,
              text: \`No active alerts for \${stateCode}\`,
            },
          ],
        };
      }

      const formattedAlerts = features.map(formatAlert);
      const alertsText = \`Active alerts for \${stateCode}:\\n\\n\${formattedAlerts.join(&quot;\\n&quot;)}\`;

      return {
        content: [
          {
            type: &quot;text&quot;,
            text: alertsText,
          },
        ],
      };
    },
  );

  server.registerTool(
    &quot;get_forecast&quot;,
    {
      description: &quot;Get weather forecast for a location&quot;,
      inputSchema: z.object({
        latitude: z
          .number()
          .min(-90)
          .max(90)
          .describe(&quot;Latitude of the location&quot;),
        longitude: z
          .number()
          .min(-180)
          .max(180)
          .describe(&quot;Longitude of the location&quot;),
      }),
    },
    async ({ latitude, longitude }) =&gt; {
      // Get grid point data
      const pointsUrl = \`\${NWS_API_BASE}/points/\${latitude.toFixed(4)},\${longitude.toFixed(4)}\`;
      const pointsData = await makeNWSRequest&lt;PointsResponse&gt;(pointsUrl);

      if (!pointsData) {
        return {
          content: [
            {
              type: &quot;text&quot;,
              text: \`Failed to retrieve grid point data for coordinates: \${latitude}, \${longitude}. This location may not be supported by the NWS API (only US locations are supported).\`,
            },
          ],
          isError: true,
        };
      }

      const forecastUrl = pointsData.properties?.forecast;
      if (!forecastUrl) {
        return {
          content: [
            {
              type: &quot;text&quot;,
              text: &quot;Failed to get forecast URL from grid point data&quot;,
            },
          ],
          isError: true,
        };
      }

      // Get forecast data
      const forecastData = await makeNWSRequest&lt;ForecastResponse&gt;(forecastUrl);
      if (!forecastData) {
        return {
          content: [
            {
              type: &quot;text&quot;,
              text: &quot;Failed to retrieve forecast data&quot;,
            },
          ],
          isError: true,
        };
      }

      const periods = forecastData.properties?.periods || [];
      if (periods.length === 0) {
        return {
          content: [
            {
              type: &quot;text&quot;,
              text: &quot;No forecast periods available&quot;,
            },
          ],
          isError: true,
        };
      }

      // Format forecast periods
      const formattedForecast = periods.map((period: ForecastPeriod) =&gt;
        [
          \`\${period.name || &quot;Unknown&quot;}:\`,
          \`Temperature: \${period.temperature ?? &quot;Unknown&quot;}°\${period.temperatureUnit || &quot;F&quot;}\`,
          \`Wind: \${period.windSpeed || &quot;Unknown&quot;} \${period.windDirection || &quot;&quot;}\`,
          \`\${period.shortForecast || &quot;No forecast available&quot;}\`,
          &quot;---&quot;,
        ].join(&quot;\\n&quot;),
      );

      const forecastText = \`Forecast for \${latitude}, \${longitude}:\\n\\n\${formattedForecast.join(&quot;\\n&quot;)}\`;

      return {
        content: [
          {
            type: &quot;text&quot;,
            text: forecastText,
          },
        ],
      };
    },
  );

  return server;
}</code></pre><h3 id="运行服务器-1" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-1" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，服务服务器通过 stdio :</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, serve the server over stdio:</p></details><p><em>typescript</em></p><pre><code>serveStdio(createServer, {
  onerror: (error) =&gt; console.error(&quot;Weather MCP Server error:&quot;, error),
});
console.error(&quot;Weather MCP Server running on stdio&quot;);</code></pre><p><code>serveStdio</code> 与每个客户端谈判协议修订，因此同一服务器既回答 2026-07-28 客户端，也回答仍然与2025-时代 <code>initialize</code> 握手的客户端。 它在需要实例时会调用 <code>createServer()</code> ，包括一次用于 <code>server/discover</code> 探测器，如果客户掉回 <code>initialize</code> ，则该探测器会被丢弃，这就是工厂每一次调用都会返回一个新的 <code>McpServer</code> 的原因。 手动连接服务器 <code>server.connect(new StdioServerTransport())</code> 仍然编译，但一个服务器开始这样只服务2025年代的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>\`serveStdio\` negotiates the protocol revision with each client, so the same server answers both 2026-07-28 clients and clients that still open with the 2025-era \`initialize\` handshake. It calls \`createServer()\` whenever it needs an instance, including once for a \`server/discover\` probe that is discarded if the client falls back to \`initialize\`, which is why the factory returns a new \`McpServer\` on every call. Wiring the server by hand with \`server.connect(new StdioServerTransport())\` still compiles, but a server started that way only serves 2025-era clients.</p></details><p>确保运行 <code>npm run build</code> 来构建您的服务器! 这是让你的服务器连接的非常重要的一步。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure to run \`npm run build\` to build your server! This is a very important step in getting your server to connect.</p></details><p>要检查服务器是否回答 2026-07-28 客户端，请用 <code>modern</code> 协议时代的 Inspector CLI 列出其工具：</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/tools/inspector/cli.html">Inspector 命令行客户端</a> · <a href="/LearnAgent/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras.html">Inspector 中的新旧协议</a></p><details class="mcp-en"><summary>英文对照</summary><p>To check that the server answers 2026-07-28 clients, list its tools with the Inspector CLI in the \`modern\` protocol era:</p></details><p><em>bash</em></p><pre><code>npx @modelcontextprotocol/inspector --cli node build/index.js --protocol-era modern --method tools/list</code></pre><p>Inspector 默认为 <code>legacy</code> 时代，仅练习2025-时代的握手，因此再次以 <code>--protocol-era legacy</code> 运行同一指令。 两者都运行列表 <code>get_alerts</code> 和 <code>get_forecast</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The Inspector defaults to the \`legacy\` era, which only exercises the 2025-era handshake, so run the same command once more with \`--protocol-era legacy\`. Both runs list \`get_alerts\` and \`get_forecast\`.</p></details><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器-1" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-1" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;node&quot;,
      &quot;args&quot;: [&quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/index.js&quot;]
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;node&quot;,
      &quot;args&quot;: [&quot;C:\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\weather\\\\build\\\\index.js&quot;]
    }
  }
}</code></pre><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>运行启动 <code>node /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/index.js</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running \`node /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/index.js\`</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h4 id="java" tabindex="-1">Java <a class="header-anchor" href="#java" aria-label="Permalink to &quot;Java&quot;">​</a></h4><p><strong>说明</strong></p><p>这个服务器使用 MCP 协议版本 2025-11-25 ，由Java SDK的最新稳定发布支持。 也支持该版本的客户端可以与之连接，但只支持 2026-07-28 的客户端不能连接。 见向后兼容性。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/versioning.html">版本选择与向后兼容</a></p><details class="mcp-en"><summary>英文对照</summary><p>This server uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Java SDK. Clients that also support that version can connect to it, but clients that support only 2026-07-28 cannot. See backward compatibility.</p></details><p><strong>说明</strong></p><p>这是基于Spring AI MCP 的快速启动演示。自动配置和启动启动器。 要学习如何创建同步和async MCP 服务器，手动查阅Java SDK 服务器文档。</p><p><a href="https://java.sdk.modelcontextprotocol.io/" target="_blank" rel="noreferrer">Java SDK Server</a></p><details class="mcp-en"><summary>英文对照</summary><p>This is a quickstart demo based on Spring AI MCP auto-configuration and boot starters. To learn how to create sync and async MCP Servers, manually, consult the Java SDK Server documentation.</p></details><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/weather/starter-stdio-server" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><p>更多信息，请参见 MCP 服务器启动器参考文档。 对于手动 MCP 服务器执行，参见 MCP 服务器Java SDK文档。</p><p><a href="https://docs.spring.io/spring-ai/reference/api/mcp/mcp-server-boot-starter-docs.html" target="_blank" rel="noreferrer">MCP Server Boot Starter</a> · <a href="https://java.sdk.modelcontextprotocol.io/" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>For more information, see the MCP Server Boot Starter reference documentation. For manual MCP Server implementation, refer to the MCP Server Java SDK documentation.</p></details><h3 id="mcp-服务器的日志处理-2" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-2" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>System.out.println()</code> 或 <code>System.out.print()</code> ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`System.out.println()\` or \`System.out.print()\`, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-2" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-2" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用一个日志库，该库会写到 Stderr 或文件。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details><ul><li>保证任何配置的日志库不会写入stdout。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Ensure any configured logging library will not write to stdout.</p></details><h3 id="系统要求-2" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-2" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>Java 17或更高安装。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Java 17 or higher installed.</p></details><ul><li>春季靴4.1.x或更高</li></ul><p><a href="https://docs.spring.io/spring-boot/installing.html" target="_blank" rel="noreferrer">Spring Boot 4.1.x</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Spring Boot 4.1.x or higher</p></details><h3 id="配置开发环境-2" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-2" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>使用春季初始化器来拖曳工程。</p><p><a href="https://start.spring.io/" target="_blank" rel="noreferrer">Spring Initializer</a></p><details class="mcp-en"><summary>英文对照</summary><p>Use the Spring Initializer to bootstrap the project.</p></details><p>您需要添加以下依赖关系：</p><details class="mcp-en"><summary>英文对照</summary><p>You will need to add the following dependencies:</p></details><p><em>xml Maven</em></p><pre><code>&lt;dependencies&gt;
      &lt;dependency&gt;
          &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;
          &lt;artifactId&gt;spring-ai-starter-mcp-server&lt;/artifactId&gt;
      &lt;/dependency&gt;

      &lt;dependency&gt;
          &lt;groupId&gt;org.springframework&lt;/groupId&gt;
          &lt;artifactId&gt;spring-web&lt;/artifactId&gt;
      &lt;/dependency&gt;
&lt;/dependencies&gt;</code></pre><p><em>groovy Gradle</em></p><pre><code>dependencies {
  implementation &quot;org.springframework.ai:spring-ai-starter-mcp-server&quot;
  implementation &quot;org.springframework:spring-web&quot;
}</code></pre><p>然后通过设置应用程序属性来配置您的应用程序：</p><details class="mcp-en"><summary>英文对照</summary><p>Then configure your application by setting the application properties:</p></details><p><em>bash application.properties</em></p><pre><code>spring.main.bannerMode=off
logging.pattern.console=</code></pre><p><em>yaml application.yml</em></p><pre><code>logging:
  pattern:
    console:
spring:
  main:
    banner-mode: off</code></pre><p>服务器配置属性记录所有可用的属性。</p><p><a href="https://docs.spring.io/spring-ai/reference/api/mcp/mcp-server-boot-starter-docs.html#_configuration_properties" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>The Server Configuration Properties documents all available properties.</p></details><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器-2" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-2" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="气象服务" tabindex="-1">气象服务 <a class="header-anchor" href="#气象服务" aria-label="Permalink to &quot;气象服务&quot;">​</a></h3><p>使用 REST 客户端查询国家气象局API的数据：</p><p><a href="https://github.com/spring-projects/spring-ai-examples/blob/main/model-context-protocol/weather/starter-stdio-server/src/main/java/org/springframework/ai/mcp/sample/server/WeatherService.java" target="_blank" rel="noreferrer">WeatherService.java</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s implement a WeatherService.java that uses a REST client to query the data from the National Weather Service API:</p></details><p><em>java</em></p><pre><code>@Service
public class WeatherService {

	private final RestClient restClient;

	public WeatherService() {
		this.restClient = RestClient.builder()
			.baseUrl(&quot;https://api.weather.gov&quot;)
			.defaultHeader(&quot;Accept&quot;, &quot;application/geo+json&quot;)
			.defaultHeader(&quot;User-Agent&quot;, &quot;WeatherApiClient/1.0 (your@email.com)&quot;)
			.build();
	}

  @Tool(description = &quot;Get weather forecast for a specific latitude/longitude&quot;)
  public String getWeatherForecastByLocation(
      double latitude,   // Latitude coordinate
      double longitude   // Longitude coordinate
  ) {
      // Returns detailed forecast including:
      // - Temperature and unit
      // - Wind speed and direction
      // - Detailed forecast description
  }

  @Tool(description = &quot;Get weather alerts for a US state&quot;)
  public String getAlerts(
      @ToolParam(description = &quot;Two-letter US state code (e.g. CA, NY)&quot;) String state
  ) {
      // Returns active alerts including:
      // - Event type
      // - Affected area
      // - Severity
      // - Description
      // - Safety instructions
  }

  // ......
}</code></pre><p><code>@Service</code> 注释会自动注册您应用程序上下文中的服务。 春日AI <code>@Tool</code> 注释使得创建和维护 MCP 工具变得容易。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`@Service\` annotation will auto-register the service in your application context. The Spring AI \`@Tool\` annotation makes it easy to create and maintain MCP tools.</p></details><p>自动配置会自动将这些工具与 MCP 服务器注册。</p><details class="mcp-en"><summary>英文对照</summary><p>The auto-configuration will automatically register these tools with the MCP server.</p></details><h3 id="创建您的启动程序" tabindex="-1">创建您的启动程序 <a class="header-anchor" href="#创建您的启动程序" aria-label="Permalink to &quot;创建您的启动程序&quot;">​</a></h3><p><em>java</em></p><pre><code>@SpringBootApplication
public class McpServerApplication {

	public static void main(String[] args) {
		SpringApplication.run(McpServerApplication.class, args);
	}

	@Bean
	public ToolCallbackProvider weatherTools(WeatherService weatherService) {
		return  MethodToolCallbackProvider.builder().toolObjects(weatherService).build();
	}
}</code></pre><p>使用 <code>MethodToolCallbackProvider</code> utils 将 <code>@Tool</code> 方法转换为 MCP 服务器使用的可操作调用回调。</p><details class="mcp-en"><summary>英文对照</summary><p>Uses the \`MethodToolCallbackProvider\` utils to convert the \`@Tool\` methods into actionable callbacks used by the MCP server.</p></details><h3 id="运行服务器-2" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-2" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，让我们来构建服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, let&#39;s build the server:</p></details><p><em>bash</em></p><pre><code>./mvnw clean install</code></pre><p>这将生成一个 <code>mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar</code> 文件在 <code>target</code> 文件夹内。</p><details class="mcp-en"><summary>英文对照</summary><p>This will generate an \`mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar\` file within the \`target\` folder.</p></details><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器-2" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-2" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;spring-ai-mcp-weather&quot;: {
      &quot;command&quot;: &quot;java&quot;,
      &quot;args&quot;: [
        &quot;-Dspring.ai.mcp.server.stdio=true&quot;,
        &quot;-jar&quot;,
        &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar&quot;
      ]
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;spring-ai-mcp-weather&quot;: {
      &quot;command&quot;: &quot;java&quot;,
      &quot;args&quot;: [
        &quot;-Dspring.ai.mcp.server.stdio=true&quot;,
        &quot;-jar&quot;,
        &quot;C:\\\\ABSOLUTE\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar&quot;
      ]
    }
  }
}</code></pre><p><strong>说明</strong></p><p>确定您在绝对路径中通过您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your server.</p></details><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有个 MCP 服务器叫&quot;春爱mcp-weather&quot;</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;spring-ai-mcp-weather&quot;</p></details><ol start="2"><li>运行启动它 <code>java -Dspring.ai.mcp.server.stdio=true -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. To launch it by running \`java -Dspring.ai.mcp.server.stdio=true -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar\`</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h2 id="用-java-客户端测试您的服务器" tabindex="-1">用 Java 客户端测试您的服务器 <a class="header-anchor" href="#用-java-客户端测试您的服务器" aria-label="Permalink to &quot;用 Java 客户端测试您的服务器&quot;">​</a></h2><h3 id="手动创建-mcp-客户端" tabindex="-1">手动创建 MCP 客户端 <a class="header-anchor" href="#手动创建-mcp-客户端" aria-label="Permalink to &quot;手动创建 MCP 客户端&quot;">​</a></h3><p>使用 <code>McpClient</code> 连接到服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Use the \`McpClient\` to connect to the server:</p></details><p><em>java</em></p><pre><code>var stdioParams = ServerParameters.builder(&quot;java&quot;)
  .args(&quot;-Dspring.ai.mcp.server.stdio=true&quot;, &quot;-jar&quot;, &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar&quot;)
  .build();

var stdioTransport = new StdioClientTransport(stdioParams, McpJsonDefaults.getMapper());

var mcpClient = McpClient.sync(stdioTransport).build();

mcpClient.initialize();

ListToolsResult toolsList = mcpClient.listTools();

CallToolResult weather = mcpClient.callTool(
  new CallToolRequest(&quot;getWeatherForecastByLocation&quot;,
      Map.of(&quot;latitude&quot;, 47.6062, &quot;longitude&quot;, -122.3321)));

CallToolResult alert = mcpClient.callTool(
  new CallToolRequest(&quot;getAlerts&quot;, Map.of(&quot;state&quot;, &quot;NY&quot;)));

mcpClient.closeGracefully();</code></pre><h3 id="使用-mcp-客户端启动器" tabindex="-1">使用 MCP 客户端启动器 <a class="header-anchor" href="#使用-mcp-客户端启动器" aria-label="Permalink to &quot;使用 MCP 客户端启动器&quot;">​</a></h3><p>使用 <code>spring-ai-starter-mcp-client</code> 依赖创建新的启动程序：</p><details class="mcp-en"><summary>英文对照</summary><p>Create a new boot starter application using the \`spring-ai-starter-mcp-client\` dependency:</p></details><p><em>xml</em></p><pre><code>&lt;dependency&gt;
    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;
    &lt;artifactId&gt;spring-ai-starter-mcp-client&lt;/artifactId&gt;
&lt;/dependency&gt;</code></pre><p>并设定 <code>spring.ai.mcp.client.stdio.servers-configuration</code> 属性指向您的 <code>claude_desktop_config.json</code> 。 您可以重用现有的 Anthropic 桌面配置：</p><details class="mcp-en"><summary>英文对照</summary><p>and set the \`spring.ai.mcp.client.stdio.servers-configuration\` property to point to your \`claude_desktop_config.json\`. You can reuse the existing Anthropic Desktop configuration:</p></details><p><em>properties</em></p><pre><code>spring.ai.mcp.client.stdio.servers-configuration=file:PATH/TO/claude_desktop_config.json</code></pre><p>当您启动客户端应用程序时，自动配置会自动创建 MCP 来自claude_desktop_config.json的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>When you start your client application, the auto-configuration will automatically create MCP clients from the claude_desktop_config.json.</p></details><p>更多信息请参见客户端 MCP Boot Starters的参考文献。</p><p><a href="https://docs.spring.io/spring-ai/reference/api/mcp/mcp-client-boot-starter-docs.html" target="_blank" rel="noreferrer">MCP Client Boot Starters</a></p><details class="mcp-en"><summary>英文对照</summary><p>For more information, see the MCP Client Boot Starters reference documentation.</p></details><h2 id="更多-java-mcp-服务器实例" tabindex="-1">更多 Java MCP 服务器实例 <a class="header-anchor" href="#更多-java-mcp-服务器实例" aria-label="Permalink to &quot;更多 Java MCP 服务器实例&quot;">​</a></h2><p>启动器-webflux-服务器演示如何创建基于HTTP的 MCP 服务器，并配有WebFlux启动器。 设定 <code>spring.ai.mcp.server.protocol=STREAMABLE</code> 财产以服务于 Streamable HTTP . 它展示了如何定义和注册 MCP 工具，资源，和提示，使用Spring Boot的自动配置能力。</p><p><a href="https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/weather/starter-webflux-server" target="_blank" rel="noreferrer">starter-webflux-server</a></p><details class="mcp-en"><summary>英文对照</summary><p>The starter-webflux-server demonstrates how to create an HTTP-based MCP server with the WebFlux starter. Set the \`spring.ai.mcp.server.protocol=STREAMABLE\` property to serve it over Streamable HTTP. It showcases how to define and register MCP Tools, Resources, and Prompts, using the Spring Boot&#39;s auto-configuration capabilities.</p></details><h4 id="kotlin" tabindex="-1">Kotlin <a class="header-anchor" href="#kotlin" aria-label="Permalink to &quot;Kotlin&quot;">​</a></h4><p><strong>说明</strong></p><p>这个服务器使用 MCP 协议版本 2025-11-25 ，由最新稳定发行的 Kotlin SDK支持。 也支持该版本的客户端可以与之连接，但只支持 2026-07-28 的客户端不能连接。 见向后兼容性。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/versioning.html">版本选择与向后兼容</a></p><details class="mcp-en"><summary>英文对照</summary><p>This server uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Kotlin SDK. Clients that also support that version can connect to it, but clients that support only 2026-07-28 cannot. See backward compatibility.</p></details><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/kotlin-sdk/tree/main/samples/weather-stdio-server" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识-2" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识-2" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li><p>Kotlin</p></li><li><p>Claude 等大语言模型</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><h3 id="mcp-服务器的日志处理-3" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-3" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>println()</code> ，因为它默认会写到标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`println()\`, as it writes to standard output (stdout) by default. Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-3" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-3" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用一个日志库，该库会写到 Stderr 或文件。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details><h3 id="系统要求-3" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-3" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>安装了17号或更高号JDK。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- JDK 17 or higher installed.</p></details><h3 id="配置开发环境-3" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-3" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先，我们安装 <code>java</code> 和 <code>gradle</code> 如果你还没有安装。 您可以从Oracle JDK官方网站下载 <code>java</code> . 验证您的 <code>java</code> 安装：</p><p><a href="https://www.oracle.com/java/technologies/downloads/" target="_blank" rel="noreferrer">official Oracle JDK website</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install \`java\` and \`gradle\` if you haven&#39;t already. You can download \`java\` from official Oracle JDK website. Verify your \`java\` installation:</p></details><p><em>bash</em></p><pre><code>java --version</code></pre><p>现在，让我们创建和设置你的项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up your project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather

# Initialize a new kotlin project
gradle init</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
md weather
cd weather

# Initialize a new kotlin project
gradle init</code></pre><p>运行 <code>gradle init</code> 后，选择应用程序作为项目类型， Kotlin 作为编程语言。</p><details class="mcp-en"><summary>英文对照</summary><p>After running \`gradle init\`, select Application as the project type, Kotlin as the programming language.</p></details><p>或者，您可以使用 IntelliJ EIDO 工程向导创建一个 Kotlin 应用程序。</p><p><a href="https://kotlinlang.org/docs/jvm-get-started.html" target="_blank" rel="noreferrer">IntelliJ IDEA project wizard</a></p><details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can create a Kotlin application using the IntelliJ IDEA project wizard.</p></details><p>在创建项目后，将您 <code>build.gradle.kts</code> 的内容替换为：</p><details class="mcp-en"><summary>英文对照</summary><p>After creating the project, replace the contents of your \`build.gradle.kts\` with:</p></details><p><em>kotlin build.gradle.kts</em></p><pre><code>// Check latest versions at https://github.com/modelcontextprotocol/kotlin-sdk/releases
val mcpVersion = &quot;0.16.0&quot;
val ktorVersion = &quot;3.2.3&quot;
val slf4jVersion = &quot;2.0.17&quot;

plugins {
    kotlin(&quot;jvm&quot;) version &quot;2.3.20&quot;
    kotlin(&quot;plugin.serialization&quot;) version &quot;2.3.20&quot;
    id(&quot;com.gradleup.shadow&quot;) version &quot;8.3.9&quot;
    application
}

repositories {
    mavenCentral()
}

application {
    mainClass.set(&quot;MainKt&quot;)
}

dependencies {
    implementation(&quot;io.modelcontextprotocol:kotlin-sdk:$mcpVersion&quot;)
    implementation(&quot;io.ktor:ktor-client-content-negotiation:$ktorVersion&quot;)
    implementation(&quot;io.ktor:ktor-serialization-kotlinx-json:$ktorVersion&quot;)
    implementation(&quot;io.ktor:ktor-client-cio:$ktorVersion&quot;)
    implementation(&quot;org.slf4j:slf4j-simple:$slf4jVersion&quot;)
}</code></pre><p>校验所有设置是否正确：</p><details class="mcp-en"><summary>英文对照</summary><p>Verify that everything is set up correctly:</p></details><p><em>bash</em></p><pre><code>./gradlew build</code></pre><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器-3" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-3" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="设立诉讼机构" tabindex="-1">设立诉讼机构 <a class="header-anchor" href="#设立诉讼机构" aria-label="Permalink to &quot;设立诉讼机构&quot;">​</a></h3><p>添加服务器初始化功能：</p><details class="mcp-en"><summary>英文对照</summary><p>Add a server initialization function:</p></details><p><em>kotlin</em></p><pre><code>fun runMcpServer() {
    val server = Server(
        Implementation(
            name = &quot;weather&quot;,
            version = &quot;1.0.0&quot;,
        ),
        ServerOptions(
            capabilities = ServerCapabilities(tools = ServerCapabilities.Tools(listChanged = true)),
        ),
    )

    // register tools on server here

    val transport = StdioServerTransport(
        System.\`in\`.asInput(),
        System.out.asSink().buffered(),
    )

    runBlocking {
        val session = server.createSession(transport)
        val done = Job()
        session.onClose {
            done.complete()
        }
        done.join()
    }
}</code></pre><h3 id="天气-api-帮助函数" tabindex="-1">天气 API 帮助函数 <a class="header-anchor" href="#天气-api-帮助函数" aria-label="Permalink to &quot;天气 API 帮助函数&quot;">​</a></h3><p>接下来，让我们加入用于查询和转换国家气象局API回复的功能和数据类：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s add functions and data classes for querying and converting responses from the National Weather Service API:</p></details><p><em>kotlin</em></p><pre><code>val httpClient = HttpClient(CIO) {
    defaultRequest {
        url(&quot;https://api.weather.gov&quot;)
        headers {
            append(&quot;Accept&quot;, &quot;application/geo+json&quot;)
            append(&quot;User-Agent&quot;, &quot;WeatherApiClient/1.0&quot;)
        }
        contentType(ContentType.Application.Json)
    }
    install(ContentNegotiation) {
        json(Json { ignoreUnknownKeys = true })
    }
}

// Extension function to fetch weather alerts for a given state
suspend fun HttpClient.getAlerts(state: String): List&lt;String&gt; {
    val alerts = this.get(&quot;/alerts/active/area/\${state.uppercase()}&quot;).body&lt;AlertsResponse&gt;()
    return alerts.features.map { feature -&gt;
        &quot;&quot;&quot;
            Event: \${feature.properties.event}
            Area: \${feature.properties.areaDesc}
            Severity: \${feature.properties.severity}
            Status: \${feature.properties.status}
            Headline: \${feature.properties.headline}
        &quot;&quot;&quot;.trimIndent()
    }
}

// Extension function to fetch forecast information for given latitude and longitude
suspend fun HttpClient.getForecast(latitude: Double, longitude: Double): List&lt;String&gt; {
    val points = this.get(&quot;/points/$latitude,$longitude&quot;).body&lt;PointsResponse&gt;()
    val forecastUrl = points.properties.forecast ?: error(&quot;No forecast URL available&quot;)
    val forecast = this.get(forecastUrl).body&lt;ForecastResponse&gt;()
    return forecast.properties.periods.map { period -&gt;
        &quot;&quot;&quot;
            \${period.name}:
            Temperature: \${period.temperature}°\${period.temperatureUnit}
            Wind: \${period.windSpeed} \${period.windDirection}
            \${period.shortForecast}
        &quot;&quot;&quot;.trimIndent()
    }
}

@Serializable
data class PointsResponse(val properties: PointsProperties)

@Serializable
data class PointsProperties(val forecast: String? = null)

@Serializable
data class ForecastResponse(val properties: ForecastProperties)

@Serializable
data class ForecastProperties(val periods: List&lt;ForecastPeriod&gt; = emptyList())

@Serializable
data class ForecastPeriod(
    val name: String? = null,
    val temperature: Int? = null,
    val temperatureUnit: String? = null,
    val windSpeed: String? = null,
    val windDirection: String? = null,
    val shortForecast: String? = null,
)

@Serializable
data class AlertsResponse(val features: List&lt;AlertFeature&gt; = emptyList())

@Serializable
data class AlertFeature(val properties: AlertProperties)

@Serializable
data class AlertProperties(
    val event: String? = null,
    val areaDesc: String? = null,
    val severity: String? = null,
    val status: String? = null,
    val headline: String? = null,
)</code></pre><h3 id="实现工具调用-2" tabindex="-1">实现工具调用 <a class="header-anchor" href="#实现工具调用-2" aria-label="Permalink to &quot;实现工具调用&quot;">​</a></h3><p>工具执行理器负责实际执行每个工具的逻辑。 且道：&quot;我等再加一点，你这厮，怎肯这样?</p><details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let&#39;s add it:</p></details><p><em>kotlin</em></p><pre><code>// Register weather tools

server.addTool(
    name = &quot;get_alerts&quot;,
    description = &quot;Get weather alerts for a US state. Input is a two-letter US state code (e.g. CA, NY)&quot;,
    inputSchema = ToolSchema(
        properties = buildJsonObject {
            putJsonObject(&quot;state&quot;) {
                put(&quot;type&quot;, &quot;string&quot;)
                put(&quot;description&quot;, &quot;Two-letter US state code (e.g. CA, NY)&quot;)
            }
        },
        required = listOf(&quot;state&quot;),
    ),
) { request -&gt;
    val state = request.arguments?.get(&quot;state&quot;)?.jsonPrimitive?.content
        ?: return@addTool CallToolResult(
            content = listOf(TextContent(&quot;The &#39;state&#39; parameter is required.&quot;)),
            isError = true,
        )

    val alerts = httpClient.getAlerts(state)
    CallToolResult(content = alerts.map { TextContent(it) })
}

server.addTool(
    name = &quot;get_forecast&quot;,
    description = &quot;Get weather forecast for a location. Note: only US locations are supported by the NWS API.&quot;,
    inputSchema = ToolSchema(
        properties = buildJsonObject {
            putJsonObject(&quot;latitude&quot;) {
                put(&quot;type&quot;, &quot;number&quot;)
                put(&quot;description&quot;, &quot;Latitude of the location&quot;)
            }
            putJsonObject(&quot;longitude&quot;) {
                put(&quot;type&quot;, &quot;number&quot;)
                put(&quot;description&quot;, &quot;Longitude of the location&quot;)
            }
        },
        required = listOf(&quot;latitude&quot;, &quot;longitude&quot;),
    ),
) { request -&gt;
    val latitude = request.arguments?.get(&quot;latitude&quot;)?.jsonPrimitive?.doubleOrNull
    val longitude = request.arguments?.get(&quot;longitude&quot;)?.jsonPrimitive?.doubleOrNull
    if (latitude == null || longitude == null) {
        return@addTool CallToolResult(
            content = listOf(TextContent(&quot;The &#39;latitude&#39; and &#39;longitude&#39; parameters are required.&quot;)),
            isError = true,
        )
    }

    val forecast = httpClient.getForecast(latitude, longitude)
    CallToolResult(content = forecast.map { TextContent(it) })
}</code></pre><h3 id="运行服务器-3" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-3" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，执行主要功能来运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, implement the main function to run the server:</p></details><p><em>kotlin</em></p><pre><code>fun main() = runMcpServer()</code></pre><p>您可以在开发过程中直接运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>You can run the server directly during development:</p></details><p><em>bash</em></p><pre><code>./gradlew run</code></pre><p>生产用，建&quot;影子JAR&quot;:</p><details class="mcp-en"><summary>英文对照</summary><p>For production use, build the shadow JAR:</p></details><p><em>bash</em></p><pre><code>./gradlew build
java -jar build/libs/weather-all.jar</code></pre><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器-3" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-3" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;java&quot;,
      &quot;args&quot;: [
        &quot;-jar&quot;,
        &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/libs/weather-all.jar&quot;
      ]
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;java&quot;,
      &quot;args&quot;: [
        &quot;-jar&quot;,
        &quot;C:\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\weather\\\\build\\\\libs\\\\weather-all.jar&quot;
      ]
    }
  }
}</code></pre><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>运行启动 <code>java -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/libs/weather-all.jar</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running \`java -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/libs/weather-all.jar\`</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h4 id="c" tabindex="-1">C# <a class="header-anchor" href="#c" aria-label="Permalink to &quot;C\\#&quot;">​</a></h4><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/QuickstartWeatherServer" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识-3" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识-3" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li><p>C#</p></li><li><p>Claude 等大语言模型</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><ul><li>10年或以上的网络</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- .NET 10 or higher</p></details><h3 id="mcp-服务器的日志处理-4" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-4" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>Console.WriteLine()</code> 或 <code>Console.Write()</code> ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`Console.WriteLine()\` or \`Console.Write()\`, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-4" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-4" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用一个日志库，该库会写到 Stderr 或文件。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details><h3 id="系统要求-4" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-4" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>10SDK或更高点安装</li></ul><p><a href="https://dotnet.microsoft.com/download/dotnet/10.0" target="_blank" rel="noreferrer">.NET 10 SDK</a></p><details class="mcp-en"><summary>英文对照</summary><p>- .NET 10 SDK or higher installed.</p></details><h3 id="配置开发环境-4" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-4" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先，我们安装 <code>dotnet</code> 如果你还没有。 你可以从Microsoft.NET的官方网站下载 <code>dotnet</code> . 验证您的 <code>dotnet</code> 安装：</p><p><a href="https://dotnet.microsoft.com/download/" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install \`dotnet\` if you haven&#39;t already. You can download \`dotnet\` from official Microsoft .NET website. Verify your \`dotnet\` installation:</p></details><p><em>bash</em></p><pre><code>dotnet --version</code></pre><p>现在，让我们创建和设置你的项目：</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up your project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather
# Initialize a new C# project
dotnet new console</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather
# Initialize a new C# project
dotnet new console</code></pre><p>运行 <code>dotnet new console</code> 后，您将获得一个新的C#项目。 您可以在您最喜欢的IDE中打开项目，如Visual Studio或Rider. 或者，您可以使用 Visual Studio项目向导创建 C# 应用程序。 在创建项目后，为 模型上下文协议 SDK 添加 NuGet 包并托管：</p><p><a href="https://visualstudio.microsoft.com/" target="_blank" rel="noreferrer">Visual Studio</a> · <a href="https://www.jetbrains.com/rider/" target="_blank" rel="noreferrer">Rider</a> · <a href="https://learn.microsoft.com/en-us/visualstudio/get-started/csharp/tutorial-console?view=vs-2022" target="_blank" rel="noreferrer">Visual Studio project wizard</a></p><details class="mcp-en"><summary>英文对照</summary><p>After running \`dotnet new console\`, you will be presented with a new C# project. You can open the project in your favorite IDE, such as Visual Studio or Rider. Alternatively, you can create a C# application using the Visual Studio project wizard. After creating the project, add NuGet package for the Model Context Protocol SDK and hosting:</p></details><p><em>bash</em></p><pre><code># Add the Model Context Protocol SDK NuGet package
dotnet add package ModelContextProtocol
# Add the .NET Hosting NuGet package
dotnet add package Microsoft.Extensions.Hosting</code></pre><p>让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let’s dive into building your server.</p></details><h2 id="构建服务器-4" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-4" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><p>在您的工程中打开 <code>Program.cs</code> 文件，并以以下代码替换其内容：</p><details class="mcp-en"><summary>英文对照</summary><p>Open the \`Program.cs\` file in your project and replace its contents with the following code:</p></details><p><em>csharp</em></p><pre><code>using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using ModelContextProtocol;
using System.Net.Http.Headers;

var builder = Host.CreateEmptyApplicationBuilder(settings: null);

builder.Services.AddMcpServer()
    .WithStdioServerTransport()
    .WithToolsFromAssembly();

builder.Services.AddSingleton(_ =&gt;
{
    var client = new HttpClient() { BaseAddress = new Uri(&quot;https://api.weather.gov&quot;) };
    client.DefaultRequestHeaders.UserAgent.Add(new ProductInfoHeaderValue(&quot;weather-tool&quot;, &quot;1.0&quot;));
    return client;
});

var app = builder.Build();

await app.RunAsync();</code></pre><p><strong>说明</strong></p><p>在创建 <code>ApplicationHostBuilder</code> 时，确保您使用 <code>CreateEmptyApplicationBuilder</code> 而不是 <code>CreateDefaultBuilder</code> . 这保证了服务器不会向控制台写出任何额外消息。 这只用于使用STIO传输的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>When creating the \`ApplicationHostBuilder\`, ensure you use \`CreateEmptyApplicationBuilder\` instead of \`CreateDefaultBuilder\`. This ensures that the server does not write any additional messages to the console. This is only necessary for servers using STDIO transport.</p></details><p>这个代码设置了一个基本的控制台应用程序，使用 模型上下文协议 SDK创建一个带有标准I/O传输的 MCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>This code sets up a basic console application that uses the Model Context Protocol SDK to create an MCP server with standard I/O transport.</p></details><h3 id="天气-api-帮助函数-1" tabindex="-1">天气 API 帮助函数 <a class="header-anchor" href="#天气-api-帮助函数-1" aria-label="Permalink to &quot;天气 API 帮助函数&quot;">​</a></h3><p>为 <code>HttpClient</code> 创建扩展类，帮助简化 JSON 请求处理：</p><details class="mcp-en"><summary>英文对照</summary><p>Create an extension class for \`HttpClient\` which helps simplify JSON request handling:</p></details><p><em>csharp</em></p><pre><code>using System.Text.Json;

internal static class HttpClientExt
{
    public static async Task&lt;JsonDocument&gt; ReadJsonDocumentAsync(this HttpClient client, string requestUri)
    {
        using var response = await client.GetAsync(requestUri);
        response.EnsureSuccessStatusCode();
        return await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync());
    }
}</code></pre><p>下，定义一个与工具执行理器的类，用于查询和转换来自国家气象局API的回复：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, define a class with the tool execution handlers for querying and converting responses from the National Weather Service API:</p></details><p><em>csharp</em></p><pre><code>using ModelContextProtocol.Server;
using System.ComponentModel;
using System.Globalization;
using System.Text.Json;

namespace QuickstartWeatherServer.Tools;

[McpServerToolType]
public static class WeatherTools
{
    [McpServerTool, Description(&quot;Get weather alerts for a US state code.&quot;)]
    public static async Task&lt;string&gt; GetAlerts(
        HttpClient client,
        [Description(&quot;The US state code to get alerts for.&quot;)] string state)
    {
        using var jsonDocument = await client.ReadJsonDocumentAsync($&quot;/alerts/active/area/{state.ToUpperInvariant()}&quot;);
        var jsonElement = jsonDocument.RootElement;
        var alerts = jsonElement.GetProperty(&quot;features&quot;).EnumerateArray();

        if (!alerts.Any())
        {
            return &quot;No active alerts for this state.&quot;;
        }

        return string.Join(&quot;\\n--\\n&quot;, alerts.Select(alert =&gt;
        {
            JsonElement properties = alert.GetProperty(&quot;properties&quot;);
            return $&quot;&quot;&quot;
                    Event: {properties.GetProperty(&quot;event&quot;).GetString()}
                    Area: {properties.GetProperty(&quot;areaDesc&quot;).GetString()}
                    Severity: {properties.GetProperty(&quot;severity&quot;).GetString()}
                    Description: {properties.GetProperty(&quot;description&quot;).GetString()}
                    Instruction: {properties.GetProperty(&quot;instruction&quot;).GetString()}
                    &quot;&quot;&quot;;
        }));
    }

    [McpServerTool, Description(&quot;Get weather forecast for a location.&quot;)]
    public static async Task&lt;string&gt; GetForecast(
        HttpClient client,
        [Description(&quot;Latitude of the location.&quot;)] double latitude,
        [Description(&quot;Longitude of the location.&quot;)] double longitude)
    {
        var pointUrl = string.Create(CultureInfo.InvariantCulture, $&quot;/points/{latitude},{longitude}&quot;);
        using var jsonDocument = await client.ReadJsonDocumentAsync(pointUrl);
        var forecastUrl = jsonDocument.RootElement.GetProperty(&quot;properties&quot;).GetProperty(&quot;forecast&quot;).GetString()
            ?? throw new Exception($&quot;No forecast URL provided by {client.BaseAddress}points/{latitude},{longitude}&quot;);

        using var forecastDocument = await client.ReadJsonDocumentAsync(forecastUrl);
        var periods = forecastDocument.RootElement.GetProperty(&quot;properties&quot;).GetProperty(&quot;periods&quot;).EnumerateArray();

        return string.Join(&quot;\\n---\\n&quot;, periods.Select(period =&gt; $&quot;&quot;&quot;
                {period.GetProperty(&quot;name&quot;).GetString()}
                Temperature: {period.GetProperty(&quot;temperature&quot;).GetInt32()}°F
                Wind: {period.GetProperty(&quot;windSpeed&quot;).GetString()} {period.GetProperty(&quot;windDirection&quot;).GetString()}
                Forecast: {period.GetProperty(&quot;detailedForecast&quot;).GetString()}
                &quot;&quot;&quot;));
    }
}</code></pre><h3 id="运行服务器-4" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-4" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，使用以下命令运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, run the server using the following command:</p></details><p><em>bash</em></p><pre><code>dotnet run</code></pre><p>这将启动服务器，并按标准输入/ 输出来听请求。</p><details class="mcp-en"><summary>英文对照</summary><p>This will start the server and listen for incoming requests on standard input/output.</p></details><h2 id="用-claude-桌面版测试服务器-4" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-4" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。 我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。 例如，如果安装了 VS 代码：</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a> · <a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version. We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist. For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。 这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured. In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;dotnet&quot;,
      &quot;args&quot;: [&quot;run&quot;, &quot;--project&quot;, &quot;/ABSOLUTE/PATH/TO/PROJECT&quot;, &quot;--no-build&quot;]
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;dotnet&quot;,
      &quot;args&quot;: [
        &quot;run&quot;,
        &quot;--project&quot;,
        &quot;C:\\\\ABSOLUTE\\\\PATH\\\\TO\\\\PROJECT&quot;,
        &quot;--no-build&quot;
      ]
    }
  }
}</code></pre><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>运行启动它 <code>dotnet run --project /ABSOLUTE/PATH/TO/PROJECT --no-build</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. To launch it by running \`dotnet run --project /ABSOLUTE/PATH/TO/PROJECT --no-build\`</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h4 id="ruby" tabindex="-1">Ruby <a class="header-anchor" href="#ruby" aria-label="Permalink to &quot;Ruby&quot;">​</a></h4><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-ruby" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识-4" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识-4" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li><p>Ruby</p></li><li><p>Claude 等大语言模型</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><h3 id="mcp-服务器的日志处理-5" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-5" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>puts</code> 或 <code>print</code> ，因为它们默认会写到标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`puts\` or \`print\`, as they write to standard output (stdout) by default. Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-5" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-5" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用一个日志库，该库会写到 Stderr 或文件。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details><h3 id="简短示例-2" tabindex="-1">简短示例 <a class="header-anchor" href="#简短示例-2" aria-label="Permalink to &quot;简短示例&quot;">​</a></h3><p><em>ruby</em></p><pre><code># ❌ Bad (STDIO)
puts &quot;Processing request&quot;

# ✅ Good (STDIO)
require &quot;logger&quot;
logger = Logger.new($stderr)
logger.info(&quot;Processing request&quot;)</code></pre><h3 id="系统要求-5" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-5" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>Ruby 2.7或更高点安装了</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Ruby 2.7 or higher installed.</p></details><h3 id="配置开发环境-5" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-5" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先，我们确定你安装了Ruby。 运行时可以检查：</p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s make sure you have Ruby installed. You can check by running:</p></details><p><em>bash</em></p><pre><code>ruby --version</code></pre><p>接下来创建并初始化项目。</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather

# Create a Gemfile
bundle init

# Add the MCP SDK dependency
bundle add mcp

# Create our server file
touch weather.rb</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather

# Create a Gemfile
bundle init

# Add the MCP SDK dependency
bundle add mcp

# Create our server file
new-item weather.rb</code></pre><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器-5" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-5" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="导入软件包和设置常数-1" tabindex="-1">导入软件包和设置常数 <a class="header-anchor" href="#导入软件包和设置常数-1" aria-label="Permalink to &quot;导入软件包和设置常数&quot;">​</a></h3><p>打开 <code>weather.rb</code> ，并在顶部添加这些要求和常数：</p><details class="mcp-en"><summary>英文对照</summary><p>Open \`weather.rb\` and add these requires and constants at the top:</p></details><p><em>ruby</em></p><pre><code>require &quot;json&quot;
require &quot;mcp&quot;
require &quot;net/http&quot;
require &quot;uri&quot;

NWS_API_BASE = &quot;https://api.weather.gov&quot;
USER_AGENT = &quot;weather-app/1.0&quot;</code></pre><p><code>mcp</code> 宝石为Ruby提供了 模型上下文协议 SDK，为服务器执行和 stdio 传输提供了类。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`mcp\` gem provides the Model Context Protocol SDK for Ruby, with classes for server implementation and stdio transport.</p></details><h3 id="帮助方法" tabindex="-1">帮助方法 <a class="header-anchor" href="#帮助方法" aria-label="Permalink to &quot;帮助方法&quot;">​</a></h3><p>接下来，让我们加入国家气象局API的数据查询和格式化的帮助方法：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s add helper methods for querying and formatting data from the National Weather Service API:</p></details><p><em>ruby</em></p><pre><code>module HelperMethods
  def make_nws_request(url)
    uri = URI(url)
    request = Net::HTTP::Get.new(uri)
    request[&quot;User-Agent&quot;] = USER_AGENT
    request[&quot;Accept&quot;] = &quot;application/geo+json&quot;

    response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|
      http.request(request)
    end

    raise &quot;HTTP #{response.code}: #{response.message}&quot; unless response.is_a?(Net::HTTPSuccess)

    JSON.parse(response.body)
  end

  def format_alert(feature)
    properties = feature[&quot;properties&quot;]

    &lt;&lt;~ALERT
      Event: #{properties[&quot;event&quot;] || &quot;Unknown&quot;}
      Area: #{properties[&quot;areaDesc&quot;] || &quot;Unknown&quot;}
      Severity: #{properties[&quot;severity&quot;] || &quot;Unknown&quot;}
      Description: #{properties[&quot;description&quot;] || &quot;No description available&quot;}
      Instructions: #{properties[&quot;instruction&quot;] || &quot;No specific instructions provided&quot;}
    ALERT
  end
end</code></pre><h3 id="实现工具调用-3" tabindex="-1">实现工具调用 <a class="header-anchor" href="#实现工具调用-3" aria-label="Permalink to &quot;实现工具调用&quot;">​</a></h3><p>现在让我们来定义我们的工具课。 每个工具子类 <code>MCP::Tool</code> ，并实现工具逻辑：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s define our tool classes. Each tool subclasses \`MCP::Tool\` and implements the tool logic:</p></details><p><em>ruby</em></p><pre><code>class GetAlerts &lt; MCP::Tool
  extend HelperMethods

  tool_name &quot;get_alerts&quot;
  description &quot;Get weather alerts for a US state&quot;
  input_schema(
    properties: {
      state: {
        type: &quot;string&quot;,
        description: &quot;Two-letter US state code (e.g. CA, NY)&quot;
      }
    },
    required: [&quot;state&quot;]
  )

  def self.call(state:)
    url = &quot;#{NWS_API_BASE}/alerts/active/area/#{state.upcase}&quot;
    data = make_nws_request(url)

    if data[&quot;features&quot;].empty?
      return MCP::Tool::Response.new([{
        type: &quot;text&quot;,
        text: &quot;No active alerts for this state.&quot;
      }])
    end

    alerts = data[&quot;features&quot;].map { |feature| format_alert(feature) }
    MCP::Tool::Response.new([{
      type: &quot;text&quot;,
      text: alerts.join(&quot;\\n---\\n&quot;)
    }])
  end
end

class GetForecast &lt; MCP::Tool
  extend HelperMethods

  tool_name &quot;get_forecast&quot;
  description &quot;Get weather forecast for a location&quot;
  input_schema(
    properties: {
      latitude: {
        type: &quot;number&quot;,
        description: &quot;Latitude of the location&quot;
      },
      longitude: {
        type: &quot;number&quot;,
        description: &quot;Longitude of the location&quot;
      }
    },
    required: [&quot;latitude&quot;, &quot;longitude&quot;]
  )

  def self.call(latitude:, longitude:)
    # First get the forecast grid endpoint.
    points_url = &quot;#{NWS_API_BASE}/points/#{latitude},#{longitude}&quot;
    points_data = make_nws_request(points_url)

    # Get the forecast URL from the points response.
    forecast_url = points_data[&quot;properties&quot;][&quot;forecast&quot;]
    forecast_data = make_nws_request(forecast_url)

    # Format the periods into a readable forecast.
    periods = forecast_data[&quot;properties&quot;][&quot;periods&quot;]
    forecasts = periods.first(5).map do |period|
      &lt;&lt;~FORECAST
        #{period[&quot;name&quot;]}:
        Temperature: #{period[&quot;temperature&quot;]}°#{period[&quot;temperatureUnit&quot;]}
        Wind: #{period[&quot;windSpeed&quot;]} #{period[&quot;windDirection&quot;]}
        Forecast: #{period[&quot;detailedForecast&quot;]}
      FORECAST
    end

    MCP::Tool::Response.new([{
      type: &quot;text&quot;,
      text: forecasts.join(&quot;\\n---\\n&quot;)
    }])
  end
end</code></pre><h3 id="运行服务器-5" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-5" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，初始化并运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, initialize and run the server:</p></details><p><em>ruby</em></p><pre><code>server = MCP::Server.new(
  name: &quot;weather&quot;,
  version: &quot;1.0.0&quot;,
  tools: [GetAlerts, GetForecast]
)

transport = MCP::Server::Transports::StdioTransport.new(server)
transport.open</code></pre><p>你的服务器完成! 运行 <code>bundle exec ruby weather.rb</code> 启动 MCP 服务器，它将从 MCP 主机中收听消息。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server is complete! Run \`bundle exec ruby weather.rb\` to start the MCP server, which will listen for messages from MCP hosts.</p></details><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器-5" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-5" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;bundle&quot;,
      &quot;args&quot;: [&quot;exec&quot;, &quot;ruby&quot;, &quot;weather.rb&quot;],
      &quot;cwd&quot;: &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather&quot;
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;bundle&quot;,
      &quot;args&quot;: [&quot;exec&quot;, &quot;ruby&quot;, &quot;weather.rb&quot;],
      &quot;cwd&quot;: &quot;C:\\\\ABSOLUTE\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\weather&quot;
    }
  }
}</code></pre><p><strong>说明</strong></p><p>确定您在绝对路径中通过您的项目目录 <code>cwd</code> 字段。 您可以在 macOS/Linux 上运行 <code>pwd</code> 或 <code>cd</code> 从您的工程目录中运行 Windows Command Point 来获取此功能。 在Windows上，请记住在JSON路径中使用双反鞭( <code>\\\\</code> )或前斜鞭( <code>/</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your project directory in the \`cwd\` field. You can get this by running \`pwd\` on macOS/Linux or \`cd\` on Windows Command Prompt from your project directory. On Windows, remember to use double backslashes (\`\\\\\`) or forward slashes (\`/\`) in the JSON path.</p></details><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>在指定的目录中运行 <code>bundle exec ruby weather.rb</code> 以启动</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running \`bundle exec ruby weather.rb\` in the specified directory</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h4 id="rust" tabindex="-1">Rust <a class="header-anchor" href="#rust" aria-label="Permalink to &quot;Rust&quot;">​</a></h4><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-rust" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识-5" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识-5" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li>粗糙编程语言</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Rust programming language</p></details><ul><li>灰尘/在锈块里等待</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Async/await in Rust</p></details><ul><li>Claude 等大语言模型</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><h3 id="mcp-服务器的日志处理-6" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-6" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>println!()</code> 或 <code>print!()</code> ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`println!()\` or \`print!()\`, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-6" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-6" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用一个日志库，该库会写到stderr或文件，例如 <code>tracing</code> 或 <code>log</code> 在Rust中。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files, such as \`tracing\` or \`log\` in Rust.</p></details><ul><li>配置您的日志框架，以避免 Stdout 输出。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Configure your logging framework to avoid stdout output.</p></details><h3 id="简短示例-3" tabindex="-1">简短示例 <a class="header-anchor" href="#简短示例-3" aria-label="Permalink to &quot;简短示例&quot;">​</a></h3><p><em>rust</em></p><pre><code>// ❌ Bad (STDIO)
println!(&quot;Processing request&quot;);

// ✅ Good (STDIO)
eprintln!(&quot;Processing request&quot;); // writes to stderr</code></pre><h3 id="系统要求-6" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-6" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>安装1.88或更高层的锈土。 这是最小版本的 <code>rmcp</code> 箱子宣布。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Rust 1.88 or higher installed. This is the minimum version the \`rmcp\` crate declares.</p></details><ul><li>货物(有Rust安装的货)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Cargo (comes with Rust installation).</p></details><h3 id="配置开发环境-6" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-6" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先，如果你还没有安装过Rust的话 也可以从rust-lang.org安装rust:</p><p><a href="https://www.rust-lang.org/tools/install" target="_blank" rel="noreferrer">rust-lang.org</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install Rust if you haven&#39;t already. You can install Rust from rust-lang.org:</p></details><p><em>bash macOS/Linux</em></p><pre><code>curl --proto &#39;=https&#39; --tlsv1.2 -sSf https://sh.rustup.rs | sh</code></pre><p><em>powershell Windows</em></p><pre><code># Download and run rustup-init.exe from https://rustup.rs/</code></pre><p>校验您的 Rust 安装：</p><details class="mcp-en"><summary>英文对照</summary><p>Verify your Rust installation:</p></details><p><em>bash</em></p><pre><code>rustc --version
cargo --version</code></pre><p>接下来创建并初始化项目。</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new Rust project
cargo new weather
cd weather</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new Rust project
cargo new weather
cd weather</code></pre><p>更新您的 <code>Cargo.toml</code> 以添加所需的依赖性：</p><details class="mcp-en"><summary>英文对照</summary><p>Update your \`Cargo.toml\` to add the required dependencies:</p></details><p><em>toml Cargo.toml</em></p><pre><code>[package]
name = &quot;weather&quot;
version = &quot;0.1.0&quot;
edition = &quot;2024&quot;

[dependencies]
rmcp = { version = &quot;3.4&quot;, features = [&quot;server&quot;, &quot;macros&quot;, &quot;transport-io&quot;] }
tokio = { version = &quot;1.53&quot;, features = [&quot;full&quot;] }
reqwest = { version = &quot;0.13&quot;, features = [&quot;json&quot;] }
serde = { version = &quot;1.0&quot;, features = [&quot;derive&quot;] }
serde_json = &quot;1.0&quot;
anyhow = &quot;1.0&quot;</code></pre><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器-6" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-6" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="导入软件包和常数" tabindex="-1">导入软件包和常数 <a class="header-anchor" href="#导入软件包和常数" aria-label="Permalink to &quot;导入软件包和常数&quot;">​</a></h3><p>打开 <code>src/main.rs</code> 并在顶部添加这些导入和常数：</p><details class="mcp-en"><summary>英文对照</summary><p>Open \`src/main.rs\` and add these imports and constants at the top:</p></details><p><em>rust</em></p><pre><code>use anyhow::Result;
use rmcp::{
    ErrorData, ServerHandler, ServiceExt,
    handler::server::{router::tool::ToolRouter, tool::schema_for_output, wrapper::Parameters},
    model::*,
    schemars::{self, JsonSchema},
    tool, tool_handler, tool_router,
    transport::stdio,
};
use serde::Deserialize;
use serde::de::DeserializeOwned;
use serde::Serialize;

const NWS_API_BASE: &amp;str = &quot;https://api.weather.gov&quot;;
const USER_AGENT: &amp;str = &quot;weather-app/1.0&quot;;</code></pre><p><code>rmcp</code> 箱子提供了Rust的 模型上下文协议 SDK，具有服务器执行，程序宏，以及 stdio 传输的特性。 <code>Parameters</code> 解开客户端发送到工具的参数， <code>schema_for_output</code> 构建 JSON Schema 工具为结果做广告， <code>stdio</code> 是标准输入和输出传输。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`rmcp\` crate provides the Model Context Protocol SDK for Rust, with features for server implementation, procedural macros, and stdio transport. \`Parameters\` unwraps the arguments a client sends to a tool, \`schema_for_output\` builds the JSON Schema a tool advertises for its results, and \`stdio\` is the standard input and output transport.</p></details><h3 id="数据结构-1" tabindex="-1">数据结构 <a class="header-anchor" href="#数据结构-1" aria-label="Permalink to &quot;数据结构&quot;">​</a></h3><p>接下来，让我们定义数据结构，以解析来自国家气象局的响应：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s define the data structures for deserializing responses from the National Weather Service API:</p></details><p><em>rust</em></p><pre><code>#[derive(Debug, Deserialize)]
struct AlertsResponse {
    features: Vec&lt;AlertFeature&gt;,
}

#[derive(Debug, Deserialize)]
struct AlertFeature {
    properties: AlertProperties,
}

#[derive(Debug, Deserialize)]
struct AlertProperties {
    event: Option&lt;String&gt;,
    #[serde(rename = &quot;areaDesc&quot;)]
    area_desc: Option&lt;String&gt;,
    severity: Option&lt;String&gt;,
    description: Option&lt;String&gt;,
    instruction: Option&lt;String&gt;,
}

#[derive(Debug, Deserialize)]
struct PointsResponse {
    properties: PointsProperties,
}

#[derive(Debug, Deserialize)]
struct PointsProperties {
    forecast: String,
}

#[derive(Debug, Deserialize)]
struct ForecastResponse {
    properties: ForecastProperties,
}

#[derive(Debug, Deserialize)]
struct ForecastProperties {
    periods: Vec&lt;ForecastPeriod&gt;,
}

#[derive(Debug, Deserialize)]
struct ForecastPeriod {
    name: String,
    temperature: i32,
    #[serde(rename = &quot;temperatureUnit&quot;)]
    temperature_unit: String,
    #[serde(rename = &quot;windSpeed&quot;)]
    wind_speed: String,
    #[serde(rename = &quot;windDirection&quot;)]
    wind_direction: String,
    #[serde(rename = &quot;detailedForecast&quot;)]
    detailed_forecast: String,
}</code></pre><p>每个工具还返回文本旁边的结构化内容。 定义描述它的类型。 衍生 <code>JsonSchema</code> 让服务器以工具输出的图案为形状广告，并且 Doc 评论成为该图案中属性描述：</p><details class="mcp-en"><summary>英文对照</summary><p>Each tool also returns structured content next to its text. Define the types that describe it. Deriving \`JsonSchema\` lets the server advertise their shape as the tool&#39;s output schema, and the doc comments become property descriptions in that schema:</p></details><p><em>rust</em></p><pre><code>/// One element of \`get_alerts\`&#39; structured content. Declaring \`Vec&lt;Alert&gt;\` as
/// the output schema makes \`structuredContent\` a top-level JSON array rather
/// than an object wrapping one, which revision 2026-07-28 is the first to allow.
#[derive(Debug, Serialize, JsonSchema)]
pub struct Alert {
    /// The kind of weather event.
    event: String,
    /// The area the alert covers.
    area: String,
    /// How severe the event is.
    severity: String,
    /// What is happening.
    description: String,
    /// What people in the area should do.
    instructions: String,
}

/// \`get_forecast\`&#39; structured content: the object case.
#[derive(Debug, Serialize, JsonSchema)]
pub struct Forecast {
    /// Latitude the forecast is for.
    latitude: f32,
    /// Longitude the forecast is for.
    longitude: f32,
    /// The forecast periods, soonest first.
    periods: Vec&lt;Period&gt;,
}

#[derive(Debug, Serialize, JsonSchema)]
pub struct Period {
    name: String,
    temperature: i32,
    temperature_unit: String,
    wind_speed: String,
    wind_direction: String,
    detailed_forecast: String,
}</code></pre><h3 id="辅助功能-2" tabindex="-1">辅助功能 <a class="header-anchor" href="#辅助功能-2" aria-label="Permalink to &quot;辅助功能&quot;">​</a></h3><p>添加帮助功能，用于编写 API 请求、 格式化文本，以及构建一个既包含文本内容又包含结构化内容的工具结果：</p><details class="mcp-en"><summary>英文对照</summary><p>Add helper functions for making API requests, formatting text, and building a tool result that carries both text and structured content:</p></details><p><em>rust</em></p><pre><code>async fn make_nws_request&lt;T: DeserializeOwned&gt;(url: &amp;str) -&gt; Result&lt;T&gt; {
    let client = reqwest::Client::new();
    let rsp = client
        .get(url)
        .header(reqwest::header::USER_AGENT, USER_AGENT)
        .header(reqwest::header::ACCEPT, &quot;application/geo+json&quot;)
        .send()
        .await?
        .error_for_status()?;
    Ok(rsp.json::&lt;T&gt;().await?)
}

fn format_alert(alert: &amp;Alert) -&gt; String {
    format!(
        &quot;Event: {}\\nArea: {}\\nSeverity: {}\\nDescription: {}\\nInstructions: {}&quot;,
        alert.event, alert.area, alert.severity, alert.description, alert.instructions
    )
}

fn format_period(period: &amp;Period) -&gt; String {
    format!(
        &quot;{}:\\nTemperature: {}°{}\\nWind: {} {}\\nForecast: {}&quot;,
        period.name,
        period.temperature,
        period.temperature_unit,
        period.wind_speed,
        period.wind_direction,
        period.detailed_forecast
    )
}

/// Build a result carrying both channels.
fn dual_channel_result(
    text: String,
    structured: impl Serialize,
) -&gt; Result&lt;CallToolResult, ErrorData&gt; {
    let value = serde_json::to_value(structured).map_err(|e| {
        ErrorData::internal_error(format!(&quot;failed to serialize structured content: {e}&quot;), None)
    })?;
    let mut result = CallToolResult::success(vec![ContentBlock::text(text)]);
    result.structured_content = Some(value);
    Ok(result)
}</code></pre><p><code>dual_channel_result</code> 构建一个 <code>CallToolResult</code> ，其 <code>content</code> 持有人可读文本， <code>structured_content</code> 持有与工具输出计划匹配的JSON.</p><details class="mcp-en"><summary>英文对照</summary><p>\`dual_channel_result\` builds a \`CallToolResult\` whose \`content\` holds the human-readable text and whose \`structured_content\` holds the JSON that matches the tool&#39;s output schema.</p></details><h3 id="实施天气服务器和工具" tabindex="-1">实施天气服务器和工具 <a class="header-anchor" href="#实施天气服务器和工具" aria-label="Permalink to &quot;实施天气服务器和工具&quot;">​</a></h3><p>现在定义 MCP 客户端发送的请求类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Now define the request types that MCP clients will send:</p></details><p><em>rust</em></p><pre><code>#[derive(serde::Deserialize, JsonSchema)]
pub struct MCPForecastRequest {
    /// Latitude of the location.
    latitude: f32,
    /// Longitude of the location.
    longitude: f32,
}

#[derive(serde::Deserialize, JsonSchema)]
pub struct MCPAlertRequest {
    /// Two-letter US state code (e.g. CA, NY).
    state: String,
}</code></pre><p>现在让我们用工具处理器执行主天气服务器结构：</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s implement the main Weather server struct with the tool handlers:</p></details><p><em>rust</em></p><pre><code>#[derive(Clone)]
pub struct Weather {
    tool_router: ToolRouter&lt;Weather&gt;,
}

#[tool_router(router = tool_router)]
impl Weather {
    fn new() -&gt; Self {
        Self {
            tool_router: Self::tool_router(),
        }
    }

    #[tool(
        description = &quot;Get weather alerts for a US state.&quot;,
        output_schema = schema_for_output::&lt;Vec&lt;Alert&gt;&gt;()
    )]
    async fn get_alerts(
        &amp;self,
        Parameters(MCPAlertRequest { state }): Parameters&lt;MCPAlertRequest&gt;,
    ) -&gt; Result&lt;CallToolResult, ErrorData&gt; {
        let state = state.to_uppercase();
        let url = format!(&quot;{NWS_API_BASE}/alerts/active/area/{state}&quot;);

        let Ok(data) = make_nws_request::&lt;AlertsResponse&gt;(&amp;url).await else {
            return Ok(CallToolResult::error(vec![ContentBlock::text(format!(
                &quot;Unable to fetch alerts for {state}.&quot;
            ))]));
        };

        // An empty result is an empty array, not an error.
        let alerts: Vec&lt;Alert&gt; = data
            .features
            .into_iter()
            .map(|feature| {
                let props = feature.properties;
                Alert {
                    event: props.event.unwrap_or_else(|| &quot;Unknown&quot;.into()),
                    area: props.area_desc.unwrap_or_else(|| &quot;Unknown&quot;.into()),
                    severity: props.severity.unwrap_or_else(|| &quot;Unknown&quot;.into()),
                    description: props
                        .description
                        .unwrap_or_else(|| &quot;No description available&quot;.into()),
                    instructions: props
                        .instruction
                        .unwrap_or_else(|| &quot;No specific instructions provided&quot;.into()),
                }
            })
            .collect();

        let text = if alerts.is_empty() {
            &quot;No active alerts for this state.&quot;.to_string()
        } else {
            alerts
                .iter()
                .map(format_alert)
                .collect::&lt;Vec&lt;_&gt;&gt;()
                .join(&quot;\\n---\\n&quot;)
        };

        dual_channel_result(text, &amp;alerts)
    }

    #[tool(
        description = &quot;Get weather forecast for a location.&quot;,
        output_schema = schema_for_output::&lt;Forecast&gt;()
    )]
    async fn get_forecast(
        &amp;self,
        Parameters(MCPForecastRequest {
            latitude,
            longitude,
        }): Parameters&lt;MCPForecastRequest&gt;,
    ) -&gt; Result&lt;CallToolResult, ErrorData&gt; {
        let points_url = format!(&quot;{NWS_API_BASE}/points/{latitude},{longitude}&quot;);
        let Ok(points_data) = make_nws_request::&lt;PointsResponse&gt;(&amp;points_url).await else {
            return Ok(CallToolResult::error(vec![ContentBlock::text(
                &quot;Unable to fetch forecast data for this location.&quot;,
            )]));
        };

        let forecast_url = points_data.properties.forecast;
        let Ok(forecast_data) = make_nws_request::&lt;ForecastResponse&gt;(&amp;forecast_url).await else {
            return Ok(CallToolResult::error(vec![ContentBlock::text(
                &quot;Unable to fetch detailed forecast.&quot;,
            )]));
        };

        let forecast = Forecast {
            latitude,
            longitude,
            periods: forecast_data
                .properties
                .periods
                .into_iter()
                .take(5) // Next 5 periods only
                .map(|p| Period {
                    name: p.name,
                    temperature: p.temperature,
                    temperature_unit: p.temperature_unit,
                    wind_speed: p.wind_speed,
                    wind_direction: p.wind_direction,
                    detailed_forecast: p.detailed_forecast,
                })
                .collect(),
        };

        let text = forecast
            .periods
            .iter()
            .map(format_period)
            .collect::&lt;Vec&lt;_&gt;&gt;()
            .join(&quot;\\n---\\n&quot;);

        dual_channel_result(text, &amp;forecast)
    }
}</code></pre><p><code>#[tool_router]</code> 宏自动生成路由逻辑， <code>#[tool]</code> 属性标记法作为 MCP 工具。 每个工具宣布一个 <code>output_schema</code> ，返回 <code>Result&lt;CallToolResult, ErrorData&gt;</code> . 向气象服务提出的失败请求与 <code>CallToolResult::error</code> 一同报告，客户端作为工具失败收到。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`#[tool_router]\` macro automatically generates the routing logic, and the \`#[tool]\` attribute marks methods as MCP tools. Each tool declares an \`output_schema\` and returns \`Result&lt;CallToolResult, ErrorData&gt;\`. A failed request to the weather service is reported with \`CallToolResult::error\`, which the client receives as a tool failure.</p></details><h3 id="执行服务器手提箱" tabindex="-1">执行服务器手提箱 <a class="header-anchor" href="#执行服务器手提箱" aria-label="Permalink to &quot;执行服务器手提箱&quot;">​</a></h3><p>执行 <code>ServerHandler</code> 特性来宣布服务器的名称，版本，和能力：</p><details class="mcp-en"><summary>英文对照</summary><p>Implement the \`ServerHandler\` trait to declare the server&#39;s name, version, and capabilities:</p></details><p><em>rust</em></p><pre><code>#[tool_handler(router = self.tool_router)]
impl ServerHandler for Weather {
    fn get_info(&amp;self) -&gt; ServerConfig {
        let mut info = ServerConfig::default();
        // Without this the server reports rmcp&#39;s own crate name and version
        // rather than its own.
        info.server_info = Implementation::new(&quot;weather&quot;, &quot;1.0.0&quot;);
        info.capabilities = ServerCapabilities::builder().enable_tools().build();
        info
    }
}</code></pre><p><code>get_info</code> 返回 a <code>ServerConfig</code> . 设置 <code>server_info</code> 使得服务器报告自己的名字和版本，而不是 <code>rmcp</code> 条框的名称和版本。</p><details class="mcp-en"><summary>英文对照</summary><p>\`get_info\` returns a \`ServerConfig\`. Setting \`server_info\` makes the server report its own name and version instead of those of the \`rmcp\` crate.</p></details><h3 id="运行服务器-6" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-6" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，执行主要功能，以 stdio 传输方式运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, implement the main function to run the server with stdio transport:</p></details><p><em>rust</em></p><pre><code>#[tokio::main]
async fn main() -&gt; Result&lt;()&gt; {
    let service = Weather::new().serve(stdio()).await?;
    service.waiting().await?;
    Ok(())
}</code></pre><p>将您的服务器构建为：</p><details class="mcp-en"><summary>英文对照</summary><p>Build your server with:</p></details><p><em>bash</em></p><pre><code>cargo build --release</code></pre><p>编译的二进制将载于 <code>target/release/weather</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The compiled binary will be in \`target/release/weather\`.</p></details><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器-6" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-6" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/target/release/weather&quot;
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;C:\\\\ABSOLUTE\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\weather\\\\target\\\\release\\\\weather.exe&quot;
    }
  }
}</code></pre><p><strong>说明</strong></p><p>确定您通过您的编译二进制的绝对路径。 您可以在 macOS/Linux 上运行 <code>pwd</code> 或 <code>cd</code> 从您的工程目录中运行 Windows Command Point 来获取此功能。 在Windows上，记住在JSON路径中使用双反鞭( <code>\\\\</code> )或前斜鞭( <code>/</code> )，并添加 <code>.exe</code> 扩展。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your compiled binary. You can get this by running \`pwd\` on macOS/Linux or \`cd\` on Windows Command Prompt from your project directory. On Windows, remember to use double backslashes (\`\\\\\`) or forward slashes (\`/\`) in the JSON path, and add the \`.exe\` extension.</p></details><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>通过运行指定的路径的编译二进制启动</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running the compiled binary at the specified path</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h4 id="go" tabindex="-1">Go <a class="header-anchor" href="#go" aria-label="Permalink to &quot;Go&quot;">​</a></h4><p>现在开始构建天气服务器。完整代码见本节链接。</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-go" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s get started with building our weather server! You can find the complete code for what we&#39;ll be building here.</p></details><h3 id="预备知识-6" tabindex="-1">预备知识 <a class="header-anchor" href="#预备知识-6" aria-label="Permalink to &quot;预备知识&quot;">​</a></h3><p>本快速入门假设你已熟悉以下内容。</p><details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details><ul><li><p>Go</p></li><li><p>Claude 等大语言模型</p></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details><h3 id="mcp-服务器的日志处理-7" tabindex="-1">MCP 服务器的日志处理 <a class="header-anchor" href="#mcp-服务器的日志处理-7" aria-label="Permalink to &quot;MCP 服务器的日志处理&quot;">​</a></h3><p>实现 MCP 服务器时，务必留意日志的输出方式。</p><details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details><p>对于基于STIO的服务器：永远不要使用 <code>fmt.Println()</code> 或 <code>fmt.Printf()</code> ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use \`fmt.Println()\` or \`fmt.Printf()\`, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details><p>使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。</p><details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn&#39;t interfere with HTTP responses.</p></details><h3 id="最佳实践-7" tabindex="-1">最佳实践 <a class="header-anchor" href="#最佳实践-7" aria-label="Permalink to &quot;最佳实践&quot;">​</a></h3><ul><li>使用 <code>log.Println()</code> (默认为stderr) 或写到stderr 或文件的日志库。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`log.Println()\` (which defaults to stderr) or a logging library that writes to stderr or files.</p></details><ul><li>使用 <code>fmt.Fprintf(os.Stderr, ...)</code> 写给 Stderr 明确。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use \`fmt.Fprintf(os.Stderr, ...)\` to write to stderr explicitly.</p></details><h3 id="简短示例-4" tabindex="-1">简短示例 <a class="header-anchor" href="#简短示例-4" aria-label="Permalink to &quot;简短示例&quot;">​</a></h3><p><em>go</em></p><pre><code>// ❌ Bad (STDIO)
fmt.Println(&quot;Processing request&quot;)

// ✅ Good (STDIO)
log.Println(&quot;Processing request&quot;) // defaults to stderr

// ✅ Good (STDIO)
fmt.Fprintln(os.Stderr, &quot;Processing request&quot;)</code></pre><h3 id="系统要求-7" tabindex="-1">系统要求 <a class="header-anchor" href="#系统要求-7" aria-label="Permalink to &quot;系统要求&quot;">​</a></h3><ul><li>安装1.25或更高点</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Go 1.25 or higher installed.</p></details><h3 id="配置开发环境-7" tabindex="-1">配置开发环境 <a class="header-anchor" href="#配置开发环境-7" aria-label="Permalink to &quot;配置开发环境&quot;">​</a></h3><p>首先，我们安装GO，如果你还没有。 您可以下载并安装 Go from go.dev.</p><p><a href="https://go.dev/dl/" target="_blank" rel="noreferrer">go.dev</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, let&#39;s install Go if you haven&#39;t already. You can download and install Go from go.dev.</p></details><p>校验您的 Go 安装：</p><details class="mcp-en"><summary>英文对照</summary><p>Verify your Go installation:</p></details><p><em>bash</em></p><pre><code>go version</code></pre><p>接下来创建并初始化项目。</p><details class="mcp-en"><summary>英文对照</summary><p>Now, let&#39;s create and set up our project:</p></details><p><em>bash macOS/Linux</em></p><pre><code># Create a new directory for our project
mkdir weather
cd weather

# Initialize Go module
go mod init weather

# Install dependencies
go get github.com/modelcontextprotocol/go-sdk/mcp

# Create our server file
touch main.go</code></pre><p><em>powershell Windows</em></p><pre><code># Create a new directory for our project
md weather
cd weather

# Initialize Go module
go mod init weather

# Install dependencies
go get github.com/modelcontextprotocol/go-sdk/mcp

# Create our server file
new-item main.go</code></pre><p>现在让我们潜入你的服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>Now let&#39;s dive into building your server.</p></details><h2 id="构建服务器-7" tabindex="-1">构建服务器 <a class="header-anchor" href="#构建服务器-7" aria-label="Permalink to &quot;构建服务器&quot;">​</a></h2><h3 id="导入软件包和常数-1" tabindex="-1">导入软件包和常数 <a class="header-anchor" href="#导入软件包和常数-1" aria-label="Permalink to &quot;导入软件包和常数&quot;">​</a></h3><p>添加到您的顶部 <code>main.go</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Add these to the top of your \`main.go\`:</p></details><p><em>go</em></p><pre><code>package main

import (
	&quot;cmp&quot;
	&quot;context&quot;
	&quot;encoding/json&quot;
	&quot;fmt&quot;
	&quot;io&quot;
	&quot;log&quot;
	&quot;net/http&quot;
	&quot;strings&quot;

	&quot;github.com/modelcontextprotocol/go-sdk/mcp&quot;
)

const (
	NWSAPIBase = &quot;https://api.weather.gov&quot;
	UserAgent  = &quot;weather-app/1.0&quot;
)</code></pre><h3 id="数据结构-2" tabindex="-1">数据结构 <a class="header-anchor" href="#数据结构-2" aria-label="Permalink to &quot;数据结构&quot;">​</a></h3><p>接着，让我们定义我们的工具所使用的数据结构：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s define the data structures used by our tools:</p></details><p><em>go</em></p><pre><code>type PointsResponse struct {
	Properties struct {
		Forecast string \`json:&quot;forecast&quot;\`
	} \`json:&quot;properties&quot;\`
}

type ForecastResponse struct {
	Properties struct {
		Periods []ForecastPeriod \`json:&quot;periods&quot;\`
	} \`json:&quot;properties&quot;\`
}

type ForecastPeriod struct {
	Name             string \`json:&quot;name&quot;\`
	Temperature      int    \`json:&quot;temperature&quot;\`
	TemperatureUnit  string \`json:&quot;temperatureUnit&quot;\`
	WindSpeed        string \`json:&quot;windSpeed&quot;\`
	WindDirection    string \`json:&quot;windDirection&quot;\`
	DetailedForecast string \`json:&quot;detailedForecast&quot;\`
}

type AlertsResponse struct {
	Features []AlertFeature \`json:&quot;features&quot;\`
}

type AlertFeature struct {
	Properties AlertProperties \`json:&quot;properties&quot;\`
}

type AlertProperties struct {
	Event       string \`json:&quot;event&quot;\`
	AreaDesc    string \`json:&quot;areaDesc&quot;\`
	Severity    string \`json:&quot;severity&quot;\`
	Description string \`json:&quot;description&quot;\`
	Instruction string \`json:&quot;instruction&quot;\`
}

type ForecastInput struct {
	Latitude  float64 \`json:&quot;latitude&quot; jsonschema:&quot;Latitude of the location&quot;\`
	Longitude float64 \`json:&quot;longitude&quot; jsonschema:&quot;Longitude of the location&quot;\`
}

type AlertsInput struct {
	State string \`json:&quot;state&quot; jsonschema:&quot;Two-letter US state code (e.g. CA, NY)&quot;\`
}</code></pre><h3 id="辅助功能-3" tabindex="-1">辅助功能 <a class="header-anchor" href="#辅助功能-3" aria-label="Permalink to &quot;辅助功能&quot;">​</a></h3><p>接下来，让我们加入我们的帮助功能，用于查询和格式化来自国家气象局的API数据：</p><details class="mcp-en"><summary>英文对照</summary><p>Next, let&#39;s add our helper functions for querying and formatting the data from the National Weather Service API:</p></details><p><em>go</em></p><pre><code>func makeNWSRequest[T any](ctx context.Context, url string) (*T, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
	if err != nil {
		return nil, fmt.Errorf(&quot;failed to create request: %w&quot;, err)
	}

	req.Header.Set(&quot;User-Agent&quot;, UserAgent)
	req.Header.Set(&quot;Accept&quot;, &quot;application/geo+json&quot;)

	client := http.DefaultClient
	resp, err := client.Do(req)
	if err != nil {
		return nil, fmt.Errorf(&quot;failed to make request to %s: %w&quot;, url, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf(&quot;HTTP error %d: %s&quot;, resp.StatusCode, string(body))
	}

	var result T
	if err := json.NewDecoder(resp.Body).Decode(&amp;result); err != nil {
		return nil, fmt.Errorf(&quot;failed to decode response: %w&quot;, err)
	}

	return &amp;result, nil
}

func formatAlert(alert AlertFeature) string {
	props := alert.Properties
	event := cmp.Or(props.Event, &quot;Unknown&quot;)
	areaDesc := cmp.Or(props.AreaDesc, &quot;Unknown&quot;)
	severity := cmp.Or(props.Severity, &quot;Unknown&quot;)
	description := cmp.Or(props.Description, &quot;No description available&quot;)
	instruction := cmp.Or(props.Instruction, &quot;No specific instructions provided&quot;)

	return fmt.Sprintf(\`
Event: %s
Area: %s
Severity: %s
Description: %s
Instructions: %s
\`, event, areaDesc, severity, description, instruction)
}

func formatPeriod(period ForecastPeriod) string {
	return fmt.Sprintf(\`
%s:
Temperature: %d°%s
Wind: %s %s
Forecast: %s
\`, period.Name, period.Temperature, period.TemperatureUnit,
		period.WindSpeed, period.WindDirection, period.DetailedForecast)
}</code></pre><h3 id="实现工具调用-4" tabindex="-1">实现工具调用 <a class="header-anchor" href="#实现工具调用-4" aria-label="Permalink to &quot;实现工具调用&quot;">​</a></h3><p>工具执行理器负责实际执行每个工具的逻辑。 且道：&quot;我等再加一点，你这厮，怎肯这样?</p><details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let&#39;s add it:</p></details><p><em>go</em></p><pre><code>func getForecast(ctx context.Context, req *mcp.CallToolRequest, input ForecastInput) (
	*mcp.CallToolResult, any, error,
) {
	// Get points data
	pointsURL := fmt.Sprintf(&quot;%s/points/%f,%f&quot;, NWSAPIBase, input.Latitude, input.Longitude)
	pointsData, err := makeNWSRequest[PointsResponse](ctx, pointsURL)
	if err != nil {
		return &amp;mcp.CallToolResult{
			Content: []mcp.Content{
				&amp;mcp.TextContent{Text: &quot;Unable to fetch forecast data for this location.&quot;},
			},
			IsError: true,
		}, nil, nil
	}

	// Get forecast data
	forecastURL := pointsData.Properties.Forecast
	if forecastURL == &quot;&quot; {
		return &amp;mcp.CallToolResult{
			Content: []mcp.Content{
				&amp;mcp.TextContent{Text: &quot;Unable to fetch forecast URL.&quot;},
			},
			IsError: true,
		}, nil, nil
	}

	forecastData, err := makeNWSRequest[ForecastResponse](ctx, forecastURL)
	if err != nil {
		return &amp;mcp.CallToolResult{
			Content: []mcp.Content{
				&amp;mcp.TextContent{Text: &quot;Unable to fetch detailed forecast.&quot;},
			},
			IsError: true,
		}, nil, nil
	}

	// Format the periods
	periods := forecastData.Properties.Periods
	if len(periods) == 0 {
		return &amp;mcp.CallToolResult{
			Content: []mcp.Content{
				&amp;mcp.TextContent{Text: &quot;No forecast periods available.&quot;},
			},
			IsError: true,
		}, nil, nil
	}

	// Show next 5 periods
	var forecasts []string
	for i := range min(5, len(periods)) {
		forecasts = append(forecasts, formatPeriod(periods[i]))
	}

	result := strings.Join(forecasts, &quot;\\n---\\n&quot;)

	return &amp;mcp.CallToolResult{
		Content: []mcp.Content{
			&amp;mcp.TextContent{Text: result},
		},
	}, nil, nil
}

func getAlerts(ctx context.Context, req *mcp.CallToolRequest, input AlertsInput) (
	*mcp.CallToolResult, any, error,
) {
	// Build alerts URL
	stateCode := strings.ToUpper(input.State)
	alertsURL := fmt.Sprintf(&quot;%s/alerts/active/area/%s&quot;, NWSAPIBase, stateCode)

	alertsData, err := makeNWSRequest[AlertsResponse](ctx, alertsURL)
	if err != nil {
		return &amp;mcp.CallToolResult{
			Content: []mcp.Content{
				&amp;mcp.TextContent{Text: &quot;Unable to fetch alerts.&quot;},
			},
			IsError: true,
		}, nil, nil
	}

	// Check if there are any alerts
	if len(alertsData.Features) == 0 {
		return &amp;mcp.CallToolResult{
			Content: []mcp.Content{
				&amp;mcp.TextContent{Text: &quot;No active alerts for this state.&quot;},
			},
		}, nil, nil
	}

	// Format alerts
	var alerts []string
	for _, feature := range alertsData.Features {
		alerts = append(alerts, formatAlert(feature))
	}

	result := strings.Join(alerts, &quot;\\n---\\n&quot;)

	return &amp;mcp.CallToolResult{
		Content: []mcp.Content{
			&amp;mcp.TextContent{Text: result},
		},
	}, nil, nil
}</code></pre><h3 id="运行服务器-7" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器-7" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>最后，执行主要功能来运行服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, implement the main function to run the server:</p></details><p><em>go</em></p><pre><code>func main() {
	// Create MCP server
	server := mcp.NewServer(&amp;mcp.Implementation{
		Name:    &quot;weather&quot;,
		Version: &quot;1.0.0&quot;,
	}, nil)

	// Add get_forecast tool
	mcp.AddTool(server, &amp;mcp.Tool{
		Name:        &quot;get_forecast&quot;,
		Description: &quot;Get weather forecast for a location&quot;,
	}, getForecast)

	// Add get_alerts tool
	mcp.AddTool(server, &amp;mcp.Tool{
		Name:        &quot;get_alerts&quot;,
		Description: &quot;Get weather alerts for a US state&quot;,
	}, getAlerts)

	// Run server on stdio transport
	if err := server.Run(context.Background(), &amp;mcp.StdioTransport{}); err != nil {
		log.Fatal(err)
	}
}</code></pre><p>将您的服务器构建为：</p><details class="mcp-en"><summary>英文对照</summary><p>Build your server with:</p></details><p><em>bash</em></p><pre><code>go build -o weather .</code></pre><p>编译的二进制将载于 <code>./weather</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The compiled binary will be in \`./weather\`.</p></details><p>现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now test your server from an existing MCP host, Claude for Desktop.</p></details><h2 id="用-claude-桌面版测试服务器-7" tabindex="-1">用 Claude 桌面版测试服务器 <a class="header-anchor" href="#用-claude-桌面版测试服务器-7" aria-label="Permalink to &quot;用 Claude 桌面版测试服务器&quot;">​</a></h2><p>首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。</p><p><a href="https://claude.ai/download" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it&#39;s updated to the latest version.</p></details><p>我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 。 如果文件不存在，请确定创建文件。</p><details class="mcp-en"><summary>英文对照</summary><p>We&#39;ll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at \`~/Library/Application Support/Claude/claude_desktop_config.json\` in a text editor. Make sure to create the file if it doesn&#39;t exist.</p></details><p>例如，如果安装了 VS 代码：</p><p><a href="https://code.visualstudio.com/" target="_blank" rel="noreferrer">VS Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details><p><em>bash Linux</em></p><pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre><p><em>bash macOS</em></p><pre><code>code ~/Library/Application\\ Support/Claude/claude_desktop_config.json</code></pre><p><em>powershell Windows</em></p><pre><code>code $env:AppData\\Claude\\claude_desktop_config.json</code></pre><p>然后在 <code>mcpServers</code> 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll then add your servers in the \`mcpServers\` key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details><p>这样的话，我们就会加入我们的单一气象服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>In this case, we&#39;ll add our single weather server like so:</p></details><p><em>json macOS/Linux</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/weather&quot;
    }
  }
}</code></pre><p><em>json Windows</em></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;command&quot;: &quot;C:\\\\ABSOLUTE\\\\PATH\\\\TO\\\\PARENT\\\\FOLDER\\\\weather\\\\weather.exe&quot;
    }
  }
}</code></pre><p><strong>说明</strong></p><p>确定您通过您的编译二进制的绝对路径。 您可以在 macOS/Linux 上运行 <code>pwd</code> 或 <code>cd</code> 从您的工程目录中运行 Windows Command Point 来获取此功能。 在Windows上，记住在JSON路径中使用双反鞭( <code>\\\\</code> )或前斜鞭( <code>/</code> )，并添加 <code>.exe</code> 扩展。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your compiled binary. You can get this by running \`pwd\` on macOS/Linux or \`cd\` on Windows Command Prompt from your project directory. On Windows, remember to use double backslashes (\`\\\\\`) or forward slashes (\`/\`) in the JSON path, and add the \`.exe\` extension.</p></details><p>告诉 Claude 桌面：</p><details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details><ol><li>有一个名为 weather 的 MCP 服务器。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. There&#39;s an MCP server named &quot;weather&quot;</p></details><ol start="2"><li>通过运行指定的路径的编译二进制启动</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running the compiled binary at the specified path</p></details><p>保存文件，并重新启动 Claude 用于桌面。</p><details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details><h3 id="使用命令进行测试" tabindex="-1">使用命令进行测试 <a class="header-anchor" href="#使用命令进行测试" aria-label="Permalink to &quot;使用命令进行测试&quot;">​</a></h3><p>问Claude桌面上的问题 它应该将您 <code>weather</code> 服务器中的工具调用：</p><details class="mcp-en"><summary>英文对照</summary><p>Ask Claude for Desktop these questions. It should call the tools in your \`weather\` server:</p></details><ul><li>萨克拉门托的天气如何?</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- What&#39;s the weather in Sacramento?</p></details><p>-德克萨斯州有什么天气警报?</p><details class="mcp-en"><summary>英文对照</summary><p>- What are the active weather alerts in Texas?</p></details><p><img src="`+t+'" alt="示意图"></p><p><img src="'+a+'" alt="示意图"></p><p>如果它不这样做，看麻烦解决。</p><p><a href="https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server#troubleshooting" target="_blank" rel="noreferrer">Troubleshooting</a></p><details class="mcp-en"><summary>英文对照</summary><p>If it doesn&#39;t, see Troubleshooting.</p></details><p><strong>说明</strong></p><p>由於這是美國國家氣象服務，探询只會對美國各地有效。</p><details class="mcp-en"><summary>英文对照</summary><p>Since this is the US National Weather service, the queries will only work for US locations.</p></details><h2 id="车盖下发生了什么" tabindex="-1">车盖下发生了什么 <a class="header-anchor" href="#车盖下发生了什么" aria-label="Permalink to &quot;车盖下发生了什么&quot;">​</a></h2><p>当你问：</p><details class="mcp-en"><summary>英文对照</summary><p>When you ask a question:</p></details><ol><li>客户把你的问题寄给Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client sends your question to Claude</p></details><ol start="2"><li>Claude分析可用的工具并决定使用哪一种工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Claude analyzes the available tools and decides which one(s) to use</p></details><ol start="3"><li>客户端通过 MCP 服务器执行所选工具</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. The client executes the chosen tool(s) through the MCP server</p></details><ol start="4"><li>结果发给Claude</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The results are sent back to Claude</p></details><ol start="5"><li>Claude会提出自然语言的响应</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Claude formulates a natural language response</p></details><ol start="6"><li>反应会显示给你!</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. The response is displayed to you!</p></details><h2 id="排查问题" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><h4 id="桌面整合问题claude" tabindex="-1">桌面整合问题Claude <a class="header-anchor" href="#桌面整合问题claude" aria-label="Permalink to &quot;桌面整合问题Claude&quot;">​</a></h4><p>从 Claude 获取桌面日志</p><details class="mcp-en"><summary>英文对照</summary><p>Getting logs from Claude for Desktop</p></details><p>Claude.app记录与 MCP 有关，被写成在 <code>~/Library/Logs/Claude</code> (macOS)或 <code>~/.config/Claude/logs/</code> (Linux)中日志文件：</p><details class="mcp-en"><summary>英文对照</summary><p>Claude.app logging related to MCP is written to log files in `~/Library/Logs/Claude` (macOS) or `~/.config/Claude/logs/` (Linux):</p></details><ul><li><code>mcp.log</code> 将包含关于 MCP 连接和连接故障的一般记录。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- `mcp.log` will contain general logging about MCP connections and connection failures.</p></details><ul><li>命名为 <code>mcp-server-SERVERNAME.log</code> 的文件将包含命名服务器的stderr 输出。 Stdio服务器可能使用stderr来进行所有记录，因此这些文件并不局限于错误。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Files named `mcp-server-SERVERNAME.log` will contain the stderr output from the named server. Stdio servers may use stderr for all their logging, so these files are not limited to errors.</p></details><p>您可以运行以下命令以列出最近的日志，并随附任何新的日志：</p><details class="mcp-en"><summary>英文对照</summary><p>You can run the following command to list recent logs and follow along with any new ones:</p></details><p><em>bash macOS</em></p><pre><code># Check Claude&#39;s logs for errors\ntail -n 20 -f ~/Library/Logs/Claude/mcp*.log</code></pre><p><em>bash Linux</em></p><pre><code># Check Claude&#39;s logs for errors\ntail -n 20 -f ~/.config/Claude/logs/mcp*.log</code></pre><p>服务器未在Claude出现</p><details class="mcp-en"><summary>英文对照</summary><p>Server not showing up in Claude</p></details><ol><li>请检查 <code>claude_desktop_config.json</code> 文件语法</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Check your `claude_desktop_config.json` file syntax</p></details><ol start="2"><li>确定您的项目路径是绝对的，而不是相对的</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Make sure the path to your project is absolute and not relative</p></details><ol start="3"><li>完全恢复桌面 Claude 的功能</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Restart Claude for Desktop completely</p></details><p><strong>警告</strong></p><p>要正确重启 Claude 桌面，您必须完全退出应用程序：</p><details class="mcp-en"><summary>英文对照</summary><p>To properly restart Claude for Desktop, you must fully quit the application:</p></details><ul><li>Windows:右键单击系统托盘中的Claude图标(可能隐藏在&quot;隐藏图标&quot;菜单中)，并选择&quot;退出&quot;或&quot;退出&quot;.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Windows: Right-click the Claude icon in the system tray (which may be hidden in the &quot;hidden icons&quot; menu) and select &quot;Quit&quot; or &quot;Exit&quot;.</p></details><ul><li>macOS:使用Cmd QQ或从菜单栏中选择&quot;退出Claude&quot;.</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- macOS: Use Cmd+Q or select &quot;Quit Claude&quot; from the menu bar.</p></details><ul><li>Linux:右键点击系统托盘中的Claude图标并选择&quot;退出&quot;，或从终端运行 <code>pkill -f claude-desktop</code> .</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Linux: Right-click the Claude icon in the system tray and select &quot;Quit&quot;, or run `pkill -f claude-desktop` from a terminal.</p></details><p>简单地关闭窗口不会完全退出应用程序，而您的 MCP 服务器配置更改将不会生效。</p><details class="mcp-en"><summary>英文对照</summary><p>Simply closing the window does not fully quit the application, and your MCP server configuration changes will not take effect.</p></details><p>工具调用失败</p><details class="mcp-en"><summary>英文对照</summary><p>Tool calls failing silently</p></details><p>如果Claude试图使用这些工具，但失败了：</p><details class="mcp-en"><summary>英文对照</summary><p>If Claude attempts to use the tools but they fail:</p></details><ol><li>检查 Claude 日志是否出错</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Check Claude&#39;s logs for errors</p></details><ol start="2"><li>校验您的服务器构建和运行没有出错</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Verify your server builds and runs without errors</p></details><ol start="3"><li>尝试重启 Claude 桌面</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Try restarting Claude for Desktop</p></details><p>这一切都行不通。 我该怎么办?</p><details class="mcp-en"><summary>英文对照</summary><p>None of this is working. What do I do?</p></details><p>请参考我们的调试指南，以更好的调试工具和更详细的指导。</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/tools/debugging.html">调试指南</a></p><details class="mcp-en"><summary>英文对照</summary><p>Please refer to our debugging guide for better debugging tools and more detailed guidance.</p></details><h4 id="天气-api-问题" tabindex="-1">天气 API 问题 <a class="header-anchor" href="#天气-api-问题" aria-label="Permalink to &quot;天气 API 问题&quot;">​</a></h4><p>错误：检索网格点数据失败</p><details class="mcp-en"><summary>英文对照</summary><p>Error: Failed to retrieve grid point data</p></details><p>这通常是指：</p><details class="mcp-en"><summary>英文对照</summary><p>This usually means either:</p></details><ol><li>坐标在美国以外</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The coordinates are outside the US</p></details><ol start="2"><li>核子系统API有问题</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The NWS API is having issues</p></details><ol start="3"><li>你被限制利率了</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. You&#39;re being rate limited</p></details><p>修补：</p><details class="mcp-en"><summary>英文对照</summary><p>Fix:</p></details><ul><li>校验你使用美国坐标</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Verify you&#39;re using US coordinates</p></details><p>-在请求之间添加一个小的延迟</p><details class="mcp-en"><summary>英文对照</summary><p>- Add a small delay between requests</p></details><p>-请检查NWS API 状态页面</p><details class="mcp-en"><summary>英文对照</summary><p>- Check the NWS API status page</p></details><p>错误：没有活动提醒 [STATE]</p><details class="mcp-en"><summary>英文对照</summary><p>Error: No active alerts for [STATE]</p></details><p>这不是一个错误 -它只是表示没有当前的天气警报对于该状态。 尝试不同的状态或在恶劣天气中检查。</p><details class="mcp-en"><summary>英文对照</summary><p>This isn&#39;t an error - it just means there are no current weather alerts for that state. Try a different state or check during severe weather.</p></details><p><strong>说明</strong></p><p>更高级的故障排除，请查看我们的调试指南 MCP</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/tools/debugging.html">调试指南</a></p><details class="mcp-en"><summary>英文对照</summary><p>For more advanced troubleshooting, check out our guide on Debugging MCP</p></details><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><h4 id="建立客户端" tabindex="-1">建立客户端 <a class="header-anchor" href="#建立客户端" aria-label="Permalink to &quot;建立客户端&quot;">​</a></h4><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/develop/build-client.html">构建 MCP 客户端</a></p><p>学习如何构建可以连接到服务器的自己的 MCP 客户端</p><details class="mcp-en"><summary>英文对照</summary><p>Learn how to build your own MCP client that can connect to your server</p></details><h4 id="示例服务器" tabindex="-1">示例服务器 <a class="header-anchor" href="#示例服务器" aria-label="Permalink to &quot;示例服务器&quot;">​</a></h4><p><a href="/LearnAgent/mcp/zh/examples.html">示例服务器</a></p><p>查看我们的官方 MCP 服务器和执行的画廊</p><details class="mcp-en"><summary>英文对照</summary><p>Check out our gallery of official MCP servers and implementations</p></details><h4 id="调试指南" tabindex="-1">调试指南 <a class="header-anchor" href="#调试指南" aria-label="Permalink to &quot;调试指南&quot;">​</a></h4><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/tools/debugging.html">调试指南</a></p><p>学习如何有效调试 MCP 服务器和集成</p><details class="mcp-en"><summary>英文对照</summary><p>Learn how to effectively debug MCP servers and integrations</p></details><h4 id="使用代理技能构建" tabindex="-1">使用代理技能构建 <a class="header-anchor" href="#使用代理技能构建" aria-label="Permalink to &quot;使用代理技能构建&quot;">​</a></h4><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/develop/build-with-agent-skills.html">借助 Agent Skills 开发</a></p><p>使用代理技能通过服务器设计引导 AI 编码助理</p><details class="mcp-en"><summary>英文对照</summary><p>Use agent skills to guide AI coding assistants through server design</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>',1106)])])}const f=o(i,[["render",l]]);export{y as __pageData,f as default};
