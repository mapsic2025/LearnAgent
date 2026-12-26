---
title: "构建 MCP 服务器"
outline: 2
prev: false
next: false
editLink: false
---

# 构建 MCP 服务器

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/build-server.mdx)

> Build an MCP server
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

::: tip LearnAgent 提示
以下为上游的多语言示例，部分操作需要模型服务或联网。只想在本地练习 Python，可先做[模拟 CloudWatch 实验](/mcp/python)。
:::

开始构建可供 Claude 桌面版及其他客户端使用的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Get started building your own server to use in Claude for Desktop and other clients.</p></details>

本教程将实现一个简单的 MCP 天气服务器，并把它接入宿主应用 Claude 桌面版。

<details class="mcp-en"><summary>英文对照</summary><p>In this tutorial, we'll build a simple MCP weather server and connect it to a host, Claude for Desktop.</p></details>

### 我们要构建什么

服务器提供 `get_alerts` 和 `get_forecast` 两个工具。完成后，将服务器接入 MCP 宿主，本例选用 Claude 桌面版。

<details class="mcp-en"><summary>英文对照</summary><p>We'll build a server that exposes two tools: &#96;get_alerts&#96; and &#96;get_forecast&#96;. Then we'll connect the server to an MCP host (in this case, Claude for Desktop):</p></details>

![示意图](/mcp-images/current-weather.png)

**说明**

服务器可以连接不同的客户端。为了便于演示，这里使用 Claude 桌面版。你也可以参考自行构建客户端的指南。

[构建 MCP 客户端](/mcp/zh/docs/2026-07-28/develop/build-client)

<details class="mcp-en"><summary>英文对照</summary><p>Servers can connect to any client. We've chosen Claude for Desktop here for simplicity, but we also have a guide on building your own client.</p></details>

### MCP 核心概念

MCP 服务器主要提供三类能力。

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers can provide three main types of capabilities:</p></details>

1. 资源。客户端可以读取的文件式数据，例如 API 响应或文件内容。

[理解 MCP 服务器](/mcp/zh/docs/2026-07-28/learn/server-concepts)

<details class="mcp-en"><summary>英文对照</summary><p>1. Resources: File-like data that can be read by clients (like API responses or file contents)</p></details>

2. 工具。大语言模型可以在用户批准后调用的函数。

[理解 MCP 服务器](/mcp/zh/docs/2026-07-28/learn/server-concepts)

<details class="mcp-en"><summary>英文对照</summary><p>2. Tools: Functions that can be called by the LLM (with user approval)</p></details>

3. 提示模板。为用户完成特定任务而预先编写的模板。

[理解 MCP 服务器](/mcp/zh/docs/2026-07-28/learn/server-concepts)

<details class="mcp-en"><summary>英文对照</summary><p>3. Prompts: Pre-written templates that help users accomplish specific tasks</p></details>

本教程主要介绍工具。

<details class="mcp-en"><summary>英文对照</summary><p>This tutorial will primarily focus on tools.</p></details>

#### Python

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-python)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- Python

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

使用 stdio 的服务器绝不能向标准输出写入普通日志，否则会破坏 JSON-RPC 通信，导致服务失效。`print()` 默认写入 stdout，因此 stdio 服务中应避免使用它。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never write to stdout. Writing to stdout will corrupt the JSON-RPC messages and break your server. The &#96;print()&#96; function writes to stdout by default, so keep it out of a STDIO server entirely.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用标准库 `logging`，默认写入 stderr。

<details class="mcp-en"><summary>英文对照</summary><p>- Use the standard library &#96;logging&#96; module, which writes to stderr.</p></details>

- 每个模块调用 `logging.getLogger(__name__)` 创建日志记录器，工具函数用它写日志。

<details class="mcp-en"><summary>英文对照</summary><p>- Create one logger per module with &#96;logging.getLogger(name)&#96; and call it from your tools.</p></details>

### 简短示例

*python*

<pre v-pre><code>import logging&#10;&#10;logger = logging.getLogger(__name__)&#10;&#10;# ❌ Bad (STDIO)&#10;print("Processing request")&#10;&#10;# ✅ Good (STDIO)&#10;logger.info("Processing request")  # writes to stderr</code></pre>

### 系统要求

- 已安装 Python 3.11 或更高版本。

<details class="mcp-en"><summary>英文对照</summary><p>- Python 3.11 or higher installed.</p></details>

- 必须使用 Python MCP SDK 2.4.0 或更高版本，参见 SDK 文档。

[Python MCP SDK](https://github.com/modelcontextprotocol/python-sdk) · [SDK documentation](https://py.sdk.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>- You must use the Python MCP SDK 2.4.0 or higher (see the SDK documentation).</p></details>

### 配置开发环境

首先安装 `uv` 并配置 Python 环境。

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install &#96;uv&#96; and set up our Python project and environment:</p></details>

*bash macOS/Linux*

<pre v-pre><code>curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre>

*powershell Windows*

<pre v-pre><code>powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"</code></pre>

安装后请重启终端，确保能找到 `uv` 命令。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure to restart your terminal afterwards to ensure that the &#96;uv&#96; command gets picked up.</p></details>

接下来创建并初始化项目。

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;uv init weather&#10;cd weather&#10;&#10;# Create virtual environment and activate it&#10;uv venv&#10;source .venv/bin/activate&#10;&#10;# Install dependencies&#10;uv add "mcp[cli]"&#10;&#10;# Create our server file&#10;touch weather.py</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;uv init weather&#10;cd weather&#10;&#10;# Create virtual environment and activate it&#10;uv venv&#10;.venv\Scripts\activate&#10;&#10;# Install dependencies&#10;uv add mcp[cli]&#10;&#10;# Create our server file&#10;new-item weather.py</code></pre>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 导入软件包和设置实例

添加到您的顶部 `weather.py` :

<details class="mcp-en"><summary>英文对照</summary><p>Add these to the top of your &#96;weather.py&#96;:</p></details>

*python*

<pre v-pre><code>from typing import Annotated, Any&#10;&#10;import httpx2&#10;from mcp.server import MCPServer&#10;from mcp.server.mcpserver.exceptions import ToolError&#10;from mcp.types import CallToolResult, TextContent, ToolAnnotations&#10;from pydantic import BaseModel, Field&#10;&#10;# Initialize the MCP server.&#10;mcp = MCPServer("weather", version="1.0.0", subscriptions=False)&#10;&#10;# Constants&#10;NWS_API_BASE = "https://api.weather.gov"&#10;USER_AGENT = "weather-app/1.0"&#10;&#10;# Hints for hosts: both tools only read data, and they read it from an outside&#10;# service (the NWS API).&#10;WEATHER_TOOL_ANNOTATIONS = ToolAnnotations(&#10;    read_only_hint=True,&#10;    destructive_hint=False,&#10;    idempotent_hint=True,&#10;    open_world_hint=True,&#10;)</code></pre>

`httpx2` 是SDK本身所依赖的HTTP客户端， `pydantic` 是它用于计划用的库，因此安装 `mcp` 已经将它们都带入。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;httpx2&#96; is the HTTP client the SDK itself depends on, and &#96;pydantic&#96; is the library it uses for schemas, so installing &#96;mcp&#96; already brought them both in.</p></details>

`MCPServer` 类使用 Python 类型提示和docstrings自动生成工具定义，使得创建和维护 MCP 工具变得容易。 `subscriptions=False` 使服务器不声称发送列表更改通知，而它从未发出过。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;MCPServer&#96; class uses Python type hints and docstrings to automatically generate tool definitions, making it easy to create and maintain MCP tools. &#96;subscriptions=False&#96; keeps the server from claiming to send list-change notifications, which it never does.</p></details>

`WEATHER_TOOL_ANNOTATIONS` 持有两个工具共享的说明。 他们告诉一个主机，工具只读数据，数据来自外部服务，因此一个主机可以运行它们，例如，不要求用户确认每个调用。 说明是提示，而不是保证：一个主机只应该依赖它信任的服务器。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;WEATHER_TOOL_ANNOTATIONS&#96; holds the annotations that both tools share. They tell a host that the tools only read data, and that the data comes from an outside service, so a host can, for example, run them without asking the user to confirm each call. Annotations are hints, not guarantees: a host should rely on them only for servers it trusts.</p></details>

### 数据结构

接着，让我们定义我们的工具返回的数据：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's define the data our tools return:</p></details>

*python*

<pre v-pre><code>class Alert(BaseModel):&#10;    """One active weather alert."""&#10;&#10;    event: str = Field(description="The kind of weather event")&#10;    area: str = Field(description="The area the alert covers")&#10;    severity: str = Field(description="How severe the event is")&#10;    description: str = Field(description="What is happening")&#10;    instructions: str = Field(description="What people in the area should do")&#10;&#10;&#10;class Alerts(BaseModel):&#10;    """Active weather alerts for a US state."""&#10;&#10;    alerts: list[Alert] = Field(description="Active alerts, empty if there are none")&#10;&#10;&#10;class Period(BaseModel):&#10;    """One period of a forecast."""&#10;&#10;    name: str = Field(description="Label for the period, e.g. Tonight or Tuesday")&#10;    temperature: int = Field(description="Forecast temperature")&#10;    temperature_unit: str = Field(description="Unit of the temperature, F or C")&#10;    wind_speed: str = Field(description="Wind speed, e.g. 10 to 15 mph")&#10;    wind_direction: str = Field(description="Wind direction as a compass point")&#10;    detailed_forecast: str = Field(description="Prose description of the period")&#10;&#10;&#10;class Forecast(BaseModel):&#10;    """The forecast for a location."""&#10;&#10;    latitude: float = Field(description="Latitude the forecast is for")&#10;    longitude: float = Field(description="Longitude the forecast is for")&#10;    periods: list[Period] = Field(description="The forecast periods, soonest first")</code></pre>

SDK将 `Alerts` 和 `Forecast` 转换成两个工具的输出方案。 输出计划告诉客户期望的数据形状，每个 `description` 向阅读计划的人解释一个字段。

<details class="mcp-en"><summary>英文对照</summary><p>The SDK turns &#96;Alerts&#96; and &#96;Forecast&#96; into the output schemas of the two tools. An output schema tells clients what shape of data to expect, and each &#96;description&#96; explains a field to whoever reads the schema.</p></details>

### 辅助功能

接下来，让我们加入我们的帮助功能，用于查询和格式化来自国家气象局的API数据：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's add our helper functions for querying and formatting the data from the National Weather Service API:</p></details>

*python*

<pre v-pre><code>async def make_nws_request(url: str) -&gt; dict[str, Any] | None:&#10;    """Make a request to the NWS API with proper error handling."""&#10;    headers = {"User-Agent": USER_AGENT, "Accept": "application/geo+json"}&#10;    async with httpx2.AsyncClient() as client:&#10;        try:&#10;            response = await client.get(url, headers=headers, timeout=30.0)&#10;            response.raise_for_status()&#10;            return response.json()&#10;        except Exception:&#10;            return None&#10;&#10;&#10;def format_alert(alert: Alert) -&gt; str:&#10;    return "\n".join(&#10;        [&#10;            f"Event: {alert.event}",&#10;            f"Area: {alert.area}",&#10;            f"Severity: {alert.severity}",&#10;            f"Description: {alert.description}",&#10;            f"Instructions: {alert.instructions}",&#10;        ]&#10;    )&#10;&#10;&#10;def format_period(period: Period) -&gt; str:&#10;    return "\n".join(&#10;        [&#10;            f"{period.name}:",&#10;            f"Temperature: {period.temperature}°{period.temperature_unit}",&#10;            f"Wind: {period.wind_speed} {period.wind_direction}",&#10;            f"Forecast: {period.detailed_forecast}",&#10;        ]&#10;    )</code></pre>

### 实现工具调用

工具执行理器负责实际执行每个工具的逻辑。 且道："我等再加一点，你这厮，怎肯这样?

<details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let's add it:</p></details>

*python*

<pre v-pre><code># Returning a CallToolResult sends hand-formatted text alongside the structured&#10;# content; returning the model alone would send its JSON as the text.&#10;@mcp.tool(title="Get Weather Alerts", annotations=WEATHER_TOOL_ANNOTATIONS)&#10;async def get_alerts(&#10;    state: Annotated[str, Field(min_length=2, max_length=2, description="Two-letter US state code (e.g. CA, NY)")],&#10;) -&gt; Annotated[CallToolResult, Alerts]:&#10;    """Get weather alerts for a US state."""&#10;    state_code = state.upper()&#10;    url = f"{NWS_API_BASE}/alerts/active/area/{state_code}"&#10;    data = await make_nws_request(url)&#10;&#10;    if not data or "features" not in data:&#10;        raise ToolError(f"Unable to fetch alerts for {state_code}.")&#10;&#10;    # No alerts is an empty list, not an error.&#10;    #&#10;    # `or` rather than a `get` default: NWS sends these fields as explicit&#10;    # nulls rather than omitting them, and a default only covers a missing key.&#10;    alerts = Alerts(&#10;        alerts=[&#10;            Alert(&#10;                event=props.get("event") or "Unknown",&#10;                area=props.get("areaDesc") or "Unknown",&#10;                severity=props.get("severity") or "Unknown",&#10;                description=props.get("description") or "No description available",&#10;                instructions=props.get("instruction") or "No specific instructions provided",&#10;            )&#10;            for props in (feature["properties"] for feature in data["features"])&#10;        ]&#10;    )&#10;&#10;    if alerts.alerts:&#10;        text = "\n---\n".join(format_alert(alert) for alert in alerts.alerts)&#10;    else:&#10;        text = f"No active alerts for {state_code}."&#10;    return CallToolResult(&#10;        content=[TextContent(type="text", text=text)],&#10;        structured_content=alerts.model_dump(mode="json"),&#10;    )&#10;&#10;&#10;@mcp.tool(title="Get Weather Forecast", annotations=WEATHER_TOOL_ANNOTATIONS)&#10;async def get_forecast(&#10;    latitude: Annotated[float, Field(ge=-90, le=90, description="Latitude of the location")],&#10;    longitude: Annotated[float, Field(ge=-180, le=180, description="Longitude of the location")],&#10;) -&gt; Annotated[CallToolResult, Forecast]:&#10;    """Get weather forecast for a location."""&#10;    # First get the forecast grid endpoint. NWS redirects coordinates with more&#10;    # than 4 decimal places, so round them.&#10;    points_url = f"{NWS_API_BASE}/points/{latitude:.4f},{longitude:.4f}"&#10;    points_data = await make_nws_request(points_url)&#10;&#10;    # Get the forecast URL from the points response&#10;    forecast_url = (points_data or {}).get("properties", {}).get("forecast")&#10;    if not forecast_url:&#10;        raise ToolError("Unable to fetch forecast data for this location.")&#10;&#10;    forecast_data = await make_nws_request(forecast_url)&#10;&#10;    if not forecast_data:&#10;        raise ToolError("Unable to fetch detailed forecast.")&#10;&#10;    periods = forecast_data["properties"]["periods"][:5]  # Only show next 5 periods&#10;    if not periods:&#10;        raise ToolError("No forecast periods available.")&#10;&#10;    forecast = Forecast(&#10;        latitude=latitude,&#10;        longitude=longitude,&#10;        periods=[&#10;            Period(&#10;                name=period["name"],&#10;                temperature=period["temperature"],&#10;                temperature_unit=period["temperatureUnit"],&#10;                wind_speed=period["windSpeed"],&#10;                wind_direction=period["windDirection"],&#10;                detailed_forecast=period["detailedForecast"],&#10;            )&#10;            for period in periods&#10;        ],&#10;    )&#10;&#10;    return CallToolResult(&#10;        content=[TextContent(type="text", text="\n---\n".join(format_period(period) for period in forecast.periods))],&#10;        structured_content=forecast.model_dump(mode="json"),&#10;    )</code></pre>

每个工具以两种形式返回其结果：

<details class="mcp-en"><summary>英文对照</summary><p>Each tool returns its result in two forms:</p></details>

- `content` 持有文本供模型读取。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;content&#96; holds text for the model to read.</p></details>

- `structured_content` 持有与JSON相同的数据，与工具的输出计划相匹配，用于应用程序直接使用。 参见规范中的结构化内容。

[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;structured_content&#96; holds the same data as JSON that matches the tool's output schema, for applications to use directly. See Structured Content in the specification.</p></details>

回转类型 `Annotated[CallToolResult, Forecast]` 告诉SDK，工具构建了自己的 `CallToolResult` , `Forecast` 描述了其结构化的内容。 `Field` 参数的限制，如 `ge=-90` ，成为输入计划的一部分，SDK拒绝一个在您代码运行前打破它们的调用。

<details class="mcp-en"><summary>英文对照</summary><p>The return type &#96;Annotated[CallToolResult, Forecast]&#96; tells the SDK that the tool builds its own &#96;CallToolResult&#96;, and that &#96;Forecast&#96; describes its structured content. The &#96;Field&#96; constraints on the parameters, such as &#96;ge=-90&#96;, become part of the input schema, and the SDK rejects a call that breaks them before your code runs.</p></details>

当向气象服务请求失败时，该工具会生成一个 `ToolError` . 客户端收到它时，它是一个工具结果，标记为错误，所以模型可以看到出错的是什么。

<details class="mcp-en"><summary>英文对照</summary><p>When a request to the weather service fails, the tool raises a &#96;ToolError&#96;. The client receives it as a tool result marked as an error, so the model can see what went wrong.</p></details>

### 运行服务器

最后，让我们初始化并运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, let's initialize and run the server:</p></details>

*python*

<pre v-pre><code>def main():&#10;    # Initialize and run the server&#10;    mcp.run(transport="stdio")&#10;&#10;&#10;if __name__ == "__main__":&#10;    main()</code></pre>

你的服务器完成! 运行 `uv run weather.py` 启动 MCP 服务器，它将从 MCP 主机中收听消息。

<details class="mcp-en"><summary>英文对照</summary><p>Your server is complete! Run &#96;uv run weather.py&#96; to start the MCP server, which will listen for messages from MCP hosts.</p></details>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "uv",&#10;      "args": [&#10;        "--directory",&#10;        "/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather",&#10;        "run",&#10;        "weather.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "uv",&#10;      "args": [&#10;        "--directory",&#10;        "C:\\ABSOLUTE\\PATH\\TO\\PARENT\\FOLDER\\weather",&#10;        "run",&#10;        "weather.py"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

**警告**

您可能需要将完整路径放入 `uv` 执行文件 `command` 字段。 您可以在macOS/Linux或Windows上运行 `which uv` 或 `where uv` 获得这个。

<details class="mcp-en"><summary>英文对照</summary><p>You may need to put the full path to the &#96;uv&#96; executable in the &#96;command&#96; field. You can get this by running &#96;which uv&#96; on macOS/Linux or &#96;where uv&#96; on Windows.</p></details>

**说明**

确定您在绝对路径中通过您的服务器。 您可以在 macOS/Linux 上运行 `pwd` 或 `cd` 在 Windows 命令提示上运行此功能。 在Windows上，请记住在JSON路径中使用双反鞭( `\\` )或前斜鞭( `/` ).

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your server. You can get this by running &#96;pwd&#96; on macOS/Linux or &#96;cd&#96; on Windows Command Prompt. On Windows, remember to use double backslashes (&#96;\\&#96;) or forward slashes (&#96;/&#96;) in the JSON path.</p></details>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 运行启动它 `uv --directory /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather run weather.py`

<details class="mcp-en"><summary>英文对照</summary><p>2. To launch it by running &#96;uv --directory /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather run weather.py&#96;</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

#### TypeScript

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-typescript)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- TypeScript

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `console.log()` ，因为它默认会写到标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;console.log()&#96;, as it writes to standard output (stdout) by default. Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用 `console.error()` 写到stderr，或者使用一个写到stderr 或文件的日志库。

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;console.error()&#96; which writes to stderr, or use a logging library that writes to stderr or files.</p></details>

### 简短示例

*javascript*

<pre v-pre><code>// ❌ Bad (STDIO)&#10;console.log("Server started");&#10;&#10;// ✅ Good (STDIO)&#10;console.error("Server started"); // stderr is safe</code></pre>

### 系统要求

对于 TypeScript ，请确保您安装了最新版本的节点。

<details class="mcp-en"><summary>英文对照</summary><p>For TypeScript, make sure you have the latest version of Node installed.</p></details>

### 配置开发环境

首先，我们安装节点Js和npm如果你还没有。 你可以从nodejs.org下载。 校验您的节点。js 安装：

[nodejs.org](https://nodejs.org/)

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install Node.js and npm if you haven't already. You can download them from nodejs.org. Verify your Node.js installation:</p></details>

*bash*

<pre v-pre><code>node --version&#10;npm --version</code></pre>

对于这个教程，您需要Node.js版本20或更高。

<details class="mcp-en"><summary>英文对照</summary><p>For this tutorial, you'll need Node.js version 20 or higher.</p></details>

接下来创建并初始化项目。

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;&#10;# Initialize a new npm project&#10;npm init -y&#10;&#10;# Install dependencies&#10;npm install @modelcontextprotocol/server zod&#10;npm install -D @types/node typescript&#10;&#10;# Create our files&#10;mkdir src&#10;touch src/index.ts</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;md weather&#10;cd weather&#10;&#10;# Initialize a new npm project&#10;npm init -y&#10;&#10;# Install dependencies&#10;npm install @modelcontextprotocol/server zod&#10;npm install -D @types/node typescript&#10;&#10;# Create our files&#10;md src&#10;new-item src\index.ts</code></pre>

更新您的软件包。json 以添加类型：“ 模块 ” 和一个构建脚本：

<details class="mcp-en"><summary>英文对照</summary><p>Update your package.json to add type: "module" and a build script:</p></details>

*json package.json*

<pre v-pre><code>{&#10;  "type": "module",&#10;  "bin": {&#10;    "weather": "./build/index.js"&#10;  },&#10;  "scripts": {&#10;    "build": "tsc &amp;&amp; node -e \"require('fs').chmodSync('build/index.js', '755')\""&#10;  },&#10;  "files": ["build"]&#10;}</code></pre>

在您的工程根中创建一个 `tsconfig.json` :

<details class="mcp-en"><summary>英文对照</summary><p>Create a &#96;tsconfig.json&#96; in the root of your project:</p></details>

*json tsconfig.json*

<pre v-pre><code>{&#10;  "compilerOptions": {&#10;    "target": "ES2022",&#10;    "module": "Node16",&#10;    "moduleResolution": "Node16",&#10;    "types": ["node"],&#10;    "outDir": "./build",&#10;    "rootDir": "./src",&#10;    "strict": true,&#10;    "esModuleInterop": true,&#10;    "skipLibCheck": true,&#10;    "forceConsistentCasingInFileNames": true&#10;  },&#10;  "include": ["src/**/*"],&#10;  "exclude": ["node_modules"]&#10;}</code></pre>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 导入软件包和设置常数

添加到您的顶部 `src/index.ts` :

<details class="mcp-en"><summary>英文对照</summary><p>Add these to the top of your &#96;src/index.ts&#96;:</p></details>

*typescript*

<pre v-pre><code>import { McpServer } from "@modelcontextprotocol/server";&#10;import { serveStdio } from "@modelcontextprotocol/server/stdio";&#10;import { z } from "zod";&#10;&#10;const NWS_API_BASE = "https://api.weather.gov";&#10;const USER_AGENT = "weather-app/1.0";</code></pre>

### 辅助功能

接下来，让我们加入我们的帮助功能，用于查询和格式化来自国家气象局的API数据：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's add our helper functions for querying and formatting the data from the National Weather Service API:</p></details>

*typescript*

<pre v-pre><code>// Helper function for making NWS API requests&#10;async function makeNWSRequest&lt;T&gt;(url: string): Promise&lt;T | null&gt; {&#10;  const headers = {&#10;    "User-Agent": USER_AGENT,&#10;    Accept: "application/geo+json",&#10;  };&#10;&#10;  try {&#10;    const response = await fetch(url, { headers });&#10;    if (!response.ok) {&#10;      throw new Error(`HTTP error! status: ${response.status}`);&#10;    }&#10;    return (await response.json()) as T;&#10;  } catch (error) {&#10;    console.error("Error making NWS request:", error);&#10;    return null;&#10;  }&#10;}&#10;&#10;interface AlertFeature {&#10;  properties: {&#10;    event?: string;&#10;    areaDesc?: string;&#10;    severity?: string;&#10;    status?: string;&#10;    headline?: string;&#10;  };&#10;}&#10;&#10;// Format alert data&#10;function formatAlert(feature: AlertFeature): string {&#10;  const props = feature.properties;&#10;  return [&#10;    `Event: ${props.event || "Unknown"}`,&#10;    `Area: ${props.areaDesc || "Unknown"}`,&#10;    `Severity: ${props.severity || "Unknown"}`,&#10;    `Status: ${props.status || "Unknown"}`,&#10;    `Headline: ${props.headline || "No headline"}`,&#10;    "---",&#10;  ].join("\n");&#10;}&#10;&#10;interface ForecastPeriod {&#10;  name?: string;&#10;  temperature?: number;&#10;  temperatureUnit?: string;&#10;  windSpeed?: string;&#10;  windDirection?: string;&#10;  shortForecast?: string;&#10;}&#10;&#10;interface AlertsResponse {&#10;  features: AlertFeature[];&#10;}&#10;&#10;interface PointsResponse {&#10;  properties: {&#10;    forecast?: string;&#10;  };&#10;}&#10;&#10;interface ForecastResponse {&#10;  properties: {&#10;    periods: ForecastPeriod[];&#10;  };&#10;}</code></pre>

### 实现工具调用

工具执行理器负责实际执行每个工具的逻辑。 添加一个 `createServer()` 函数，用于构建服务器实例，并注册其上的两个工具：

<details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let's add it, inside a &#96;createServer()&#96; function that builds the server instance and registers both tools on it:</p></details>

*typescript*

<pre v-pre><code>// Build a server instance and register its tools. serveStdio calls this&#10;// whenever it needs an instance, so every call must return a fresh one.&#10;function createServer() {&#10;  const server = new McpServer({&#10;    name: "weather",&#10;    version: "1.0.0",&#10;  });&#10;&#10;  server.registerTool(&#10;    "get_alerts",&#10;    {&#10;      description: "Get weather alerts for a state",&#10;      inputSchema: z.object({&#10;        state: z&#10;          .string()&#10;          .length(2)&#10;          .describe("Two-letter state code (e.g. CA, NY)"),&#10;      }),&#10;    },&#10;    async ({ state }) =&gt; {&#10;      const stateCode = state.toUpperCase();&#10;      const alertsUrl = `${NWS_API_BASE}/alerts/active?area=${stateCode}`;&#10;      const alertsData = await makeNWSRequest&lt;AlertsResponse&gt;(alertsUrl);&#10;&#10;      if (!alertsData) {&#10;        return {&#10;          content: [&#10;            {&#10;              type: "text",&#10;              text: "Failed to retrieve alerts data",&#10;            },&#10;          ],&#10;          isError: true,&#10;        };&#10;      }&#10;&#10;      const features = alertsData.features || [];&#10;      if (!features.length) {&#10;        return {&#10;          content: [&#10;            {&#10;              type: "text",&#10;              text: `No active alerts for ${stateCode}`,&#10;            },&#10;          ],&#10;        };&#10;      }&#10;&#10;      const formattedAlerts = features.map(formatAlert);&#10;      const alertsText = `Active alerts for ${stateCode}:\n\n${formattedAlerts.join("\n")}`;&#10;&#10;      return {&#10;        content: [&#10;          {&#10;            type: "text",&#10;            text: alertsText,&#10;          },&#10;        ],&#10;      };&#10;    },&#10;  );&#10;&#10;  server.registerTool(&#10;    "get_forecast",&#10;    {&#10;      description: "Get weather forecast for a location",&#10;      inputSchema: z.object({&#10;        latitude: z&#10;          .number()&#10;          .min(-90)&#10;          .max(90)&#10;          .describe("Latitude of the location"),&#10;        longitude: z&#10;          .number()&#10;          .min(-180)&#10;          .max(180)&#10;          .describe("Longitude of the location"),&#10;      }),&#10;    },&#10;    async ({ latitude, longitude }) =&gt; {&#10;      // Get grid point data&#10;      const pointsUrl = `${NWS_API_BASE}/points/${latitude.toFixed(4)},${longitude.toFixed(4)}`;&#10;      const pointsData = await makeNWSRequest&lt;PointsResponse&gt;(pointsUrl);&#10;&#10;      if (!pointsData) {&#10;        return {&#10;          content: [&#10;            {&#10;              type: "text",&#10;              text: `Failed to retrieve grid point data for coordinates: ${latitude}, ${longitude}. This location may not be supported by the NWS API (only US locations are supported).`,&#10;            },&#10;          ],&#10;          isError: true,&#10;        };&#10;      }&#10;&#10;      const forecastUrl = pointsData.properties?.forecast;&#10;      if (!forecastUrl) {&#10;        return {&#10;          content: [&#10;            {&#10;              type: "text",&#10;              text: "Failed to get forecast URL from grid point data",&#10;            },&#10;          ],&#10;          isError: true,&#10;        };&#10;      }&#10;&#10;      // Get forecast data&#10;      const forecastData = await makeNWSRequest&lt;ForecastResponse&gt;(forecastUrl);&#10;      if (!forecastData) {&#10;        return {&#10;          content: [&#10;            {&#10;              type: "text",&#10;              text: "Failed to retrieve forecast data",&#10;            },&#10;          ],&#10;          isError: true,&#10;        };&#10;      }&#10;&#10;      const periods = forecastData.properties?.periods || [];&#10;      if (periods.length === 0) {&#10;        return {&#10;          content: [&#10;            {&#10;              type: "text",&#10;              text: "No forecast periods available",&#10;            },&#10;          ],&#10;          isError: true,&#10;        };&#10;      }&#10;&#10;      // Format forecast periods&#10;      const formattedForecast = periods.map((period: ForecastPeriod) =&gt;&#10;        [&#10;          `${period.name || "Unknown"}:`,&#10;          `Temperature: ${period.temperature ?? "Unknown"}°${period.temperatureUnit || "F"}`,&#10;          `Wind: ${period.windSpeed || "Unknown"} ${period.windDirection || ""}`,&#10;          `${period.shortForecast || "No forecast available"}`,&#10;          "---",&#10;        ].join("\n"),&#10;      );&#10;&#10;      const forecastText = `Forecast for ${latitude}, ${longitude}:\n\n${formattedForecast.join("\n")}`;&#10;&#10;      return {&#10;        content: [&#10;          {&#10;            type: "text",&#10;            text: forecastText,&#10;          },&#10;        ],&#10;      };&#10;    },&#10;  );&#10;&#10;  return server;&#10;}</code></pre>

### 运行服务器

最后，服务服务器通过 stdio :

<details class="mcp-en"><summary>英文对照</summary><p>Finally, serve the server over stdio:</p></details>

*typescript*

<pre v-pre><code>serveStdio(createServer, {&#10;  onerror: (error) =&gt; console.error("Weather MCP Server error:", error),&#10;});&#10;console.error("Weather MCP Server running on stdio");</code></pre>

`serveStdio` 与每个客户端谈判协议修订，因此同一服务器既回答 2026-07-28 客户端，也回答仍然与2025-时代 `initialize` 握手的客户端。 它在需要实例时会调用 `createServer()` ，包括一次用于 `server/discover` 探测器，如果客户掉回 `initialize` ，则该探测器会被丢弃，这就是工厂每一次调用都会返回一个新的 `McpServer` 的原因。 手动连接服务器 `server.connect(new StdioServerTransport())` 仍然编译，但一个服务器开始这样只服务2025年代的客户端。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;serveStdio&#96; negotiates the protocol revision with each client, so the same server answers both 2026-07-28 clients and clients that still open with the 2025-era &#96;initialize&#96; handshake. It calls &#96;createServer()&#96; whenever it needs an instance, including once for a &#96;server/discover&#96; probe that is discarded if the client falls back to &#96;initialize&#96;, which is why the factory returns a new &#96;McpServer&#96; on every call. Wiring the server by hand with &#96;server.connect(new StdioServerTransport())&#96; still compiles, but a server started that way only serves 2025-era clients.</p></details>

确保运行 `npm run build` 来构建您的服务器! 这是让你的服务器连接的非常重要的一步。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure to run &#96;npm run build&#96; to build your server! This is a very important step in getting your server to connect.</p></details>

要检查服务器是否回答 2026-07-28 客户端，请用 `modern` 协议时代的 Inspector CLI 列出其工具：

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli) · [Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>To check that the server answers 2026-07-28 clients, list its tools with the Inspector CLI in the &#96;modern&#96; protocol era:</p></details>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector --cli node build/index.js --protocol-era modern --method tools/list</code></pre>

Inspector 默认为 `legacy` 时代，仅练习2025-时代的握手，因此再次以 `--protocol-era legacy` 运行同一指令。 两者都运行列表 `get_alerts` 和 `get_forecast` .

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector defaults to the &#96;legacy&#96; era, which only exercises the 2025-era handshake, so run the same command once more with &#96;--protocol-era legacy&#96;. Both runs list &#96;get_alerts&#96; and &#96;get_forecast&#96;.</p></details>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "node",&#10;      "args": ["/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/index.js"]&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "node",&#10;      "args": ["C:\\PATH\\TO\\PARENT\\FOLDER\\weather\\build\\index.js"]&#10;    }&#10;  }&#10;}</code></pre>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 运行启动 `node /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/index.js`

<details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running &#96;node /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/index.js&#96;</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

#### Java

**说明**

这个服务器使用 MCP 协议版本 2025-11-25 ，由Java SDK的最新稳定发布支持。 也支持该版本的客户端可以与之连接，但只支持 2026-07-28 的客户端不能连接。 见向后兼容性。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>This server uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Java SDK. Clients that also support that version can connect to it, but clients that support only 2026-07-28 cannot. See backward compatibility.</p></details>

**说明**

这是基于Spring AI MCP 的快速启动演示。自动配置和启动启动器。 要学习如何创建同步和async MCP 服务器，手动查阅Java SDK 服务器文档。

[Java SDK Server](https://java.sdk.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>This is a quickstart demo based on Spring AI MCP auto-configuration and boot starters. To learn how to create sync and async MCP Servers, manually, consult the Java SDK Server documentation.</p></details>

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/weather/starter-stdio-server)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

更多信息，请参见 MCP 服务器启动器参考文档。 对于手动 MCP 服务器执行，参见 MCP 服务器Java SDK文档。

[MCP Server Boot Starter](https://docs.spring.io/spring-ai/reference/api/mcp/mcp-server-boot-starter-docs.html) · [参考链接](https://java.sdk.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>For more information, see the MCP Server Boot Starter reference documentation. For manual MCP Server implementation, refer to the MCP Server Java SDK documentation.</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `System.out.println()` 或 `System.out.print()` ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;System.out.println()&#96; or &#96;System.out.print()&#96;, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用一个日志库，该库会写到 Stderr 或文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details>

- 保证任何配置的日志库不会写入stdout。

<details class="mcp-en"><summary>英文对照</summary><p>- Ensure any configured logging library will not write to stdout.</p></details>

### 系统要求

- Java 17或更高安装。

<details class="mcp-en"><summary>英文对照</summary><p>- Java 17 or higher installed.</p></details>

- 春季靴4.1.x或更高

[Spring Boot 4.1.x](https://docs.spring.io/spring-boot/installing.html)

<details class="mcp-en"><summary>英文对照</summary><p>- Spring Boot 4.1.x or higher</p></details>

### 配置开发环境

使用春季初始化器来拖曳工程。

[Spring Initializer](https://start.spring.io/)

<details class="mcp-en"><summary>英文对照</summary><p>Use the Spring Initializer to bootstrap the project.</p></details>

您需要添加以下依赖关系：

<details class="mcp-en"><summary>英文对照</summary><p>You will need to add the following dependencies:</p></details>

*xml Maven*

<pre v-pre><code>&lt;dependencies&gt;&#10;      &lt;dependency&gt;&#10;          &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;&#10;          &lt;artifactId&gt;spring-ai-starter-mcp-server&lt;/artifactId&gt;&#10;      &lt;/dependency&gt;&#10;&#10;      &lt;dependency&gt;&#10;          &lt;groupId&gt;org.springframework&lt;/groupId&gt;&#10;          &lt;artifactId&gt;spring-web&lt;/artifactId&gt;&#10;      &lt;/dependency&gt;&#10;&lt;/dependencies&gt;</code></pre>

*groovy Gradle*

<pre v-pre><code>dependencies {&#10;  implementation "org.springframework.ai:spring-ai-starter-mcp-server"&#10;  implementation "org.springframework:spring-web"&#10;}</code></pre>

然后通过设置应用程序属性来配置您的应用程序：

<details class="mcp-en"><summary>英文对照</summary><p>Then configure your application by setting the application properties:</p></details>

*bash application.properties*

<pre v-pre><code>spring.main.bannerMode=off&#10;logging.pattern.console=</code></pre>

*yaml application.yml*

<pre v-pre><code>logging:&#10;  pattern:&#10;    console:&#10;spring:&#10;  main:&#10;    banner-mode: off</code></pre>

服务器配置属性记录所有可用的属性。

[参考链接](https://docs.spring.io/spring-ai/reference/api/mcp/mcp-server-boot-starter-docs.html#_configuration_properties)

<details class="mcp-en"><summary>英文对照</summary><p>The Server Configuration Properties documents all available properties.</p></details>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 气象服务

使用 REST 客户端查询国家气象局API的数据：

[WeatherService.java](https://github.com/spring-projects/spring-ai-examples/blob/main/model-context-protocol/weather/starter-stdio-server/src/main/java/org/springframework/ai/mcp/sample/server/WeatherService.java)

<details class="mcp-en"><summary>英文对照</summary><p>Let's implement a WeatherService.java that uses a REST client to query the data from the National Weather Service API:</p></details>

*java*

<pre v-pre><code>@Service&#10;public class WeatherService {&#10;&#10;	private final RestClient restClient;&#10;&#10;	public WeatherService() {&#10;		this.restClient = RestClient.builder()&#10;			.baseUrl("https://api.weather.gov")&#10;			.defaultHeader("Accept", "application/geo+json")&#10;			.defaultHeader("User-Agent", "WeatherApiClient/1.0 (your@email.com)")&#10;			.build();&#10;	}&#10;&#10;  @Tool(description = "Get weather forecast for a specific latitude/longitude")&#10;  public String getWeatherForecastByLocation(&#10;      double latitude,   // Latitude coordinate&#10;      double longitude   // Longitude coordinate&#10;  ) {&#10;      // Returns detailed forecast including:&#10;      // - Temperature and unit&#10;      // - Wind speed and direction&#10;      // - Detailed forecast description&#10;  }&#10;&#10;  @Tool(description = "Get weather alerts for a US state")&#10;  public String getAlerts(&#10;      @ToolParam(description = "Two-letter US state code (e.g. CA, NY)") String state&#10;  ) {&#10;      // Returns active alerts including:&#10;      // - Event type&#10;      // - Affected area&#10;      // - Severity&#10;      // - Description&#10;      // - Safety instructions&#10;  }&#10;&#10;  // ......&#10;}</code></pre>

`@Service` 注释会自动注册您应用程序上下文中的服务。 春日AI `@Tool` 注释使得创建和维护 MCP 工具变得容易。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;@Service&#96; annotation will auto-register the service in your application context. The Spring AI &#96;@Tool&#96; annotation makes it easy to create and maintain MCP tools.</p></details>

自动配置会自动将这些工具与 MCP 服务器注册。

<details class="mcp-en"><summary>英文对照</summary><p>The auto-configuration will automatically register these tools with the MCP server.</p></details>

### 创建您的启动程序

*java*

<pre v-pre><code>@SpringBootApplication&#10;public class McpServerApplication {&#10;&#10;	public static void main(String[] args) {&#10;		SpringApplication.run(McpServerApplication.class, args);&#10;	}&#10;&#10;	@Bean&#10;	public ToolCallbackProvider weatherTools(WeatherService weatherService) {&#10;		return  MethodToolCallbackProvider.builder().toolObjects(weatherService).build();&#10;	}&#10;}</code></pre>

使用 `MethodToolCallbackProvider` utils 将 `@Tool` 方法转换为 MCP 服务器使用的可操作调用回调。

<details class="mcp-en"><summary>英文对照</summary><p>Uses the &#96;MethodToolCallbackProvider&#96; utils to convert the &#96;@Tool&#96; methods into actionable callbacks used by the MCP server.</p></details>

### 运行服务器

最后，让我们来构建服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, let's build the server:</p></details>

*bash*

<pre v-pre><code>./mvnw clean install</code></pre>

这将生成一个 `mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar` 文件在 `target` 文件夹内。

<details class="mcp-en"><summary>英文对照</summary><p>This will generate an &#96;mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar&#96; file within the &#96;target&#96; folder.</p></details>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "spring-ai-mcp-weather": {&#10;      "command": "java",&#10;      "args": [&#10;        "-Dspring.ai.mcp.server.stdio=true",&#10;        "-jar",&#10;        "/ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "spring-ai-mcp-weather": {&#10;      "command": "java",&#10;      "args": [&#10;        "-Dspring.ai.mcp.server.stdio=true",&#10;        "-jar",&#10;        "C:\\ABSOLUTE\\PATH\\TO\\PARENT\\FOLDER\\mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

**说明**

确定您在绝对路径中通过您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your server.</p></details>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有个 MCP 服务器叫"春爱mcp-weather"

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "spring-ai-mcp-weather"</p></details>

2. 运行启动它 `java -Dspring.ai.mcp.server.stdio=true -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar`

<details class="mcp-en"><summary>英文对照</summary><p>2. To launch it by running &#96;java -Dspring.ai.mcp.server.stdio=true -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar&#96;</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

## 用 Java 客户端测试您的服务器

### 手动创建 MCP 客户端

使用 `McpClient` 连接到服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Use the &#96;McpClient&#96; to connect to the server:</p></details>

*java*

<pre v-pre><code>var stdioParams = ServerParameters.builder("java")&#10;  .args("-Dspring.ai.mcp.server.stdio=true", "-jar", "/ABSOLUTE/PATH/TO/PARENT/FOLDER/mcp-weather-stdio-server-0.0.1-SNAPSHOT.jar")&#10;  .build();&#10;&#10;var stdioTransport = new StdioClientTransport(stdioParams, McpJsonDefaults.getMapper());&#10;&#10;var mcpClient = McpClient.sync(stdioTransport).build();&#10;&#10;mcpClient.initialize();&#10;&#10;ListToolsResult toolsList = mcpClient.listTools();&#10;&#10;CallToolResult weather = mcpClient.callTool(&#10;  new CallToolRequest("getWeatherForecastByLocation",&#10;      Map.of("latitude", 47.6062, "longitude", -122.3321)));&#10;&#10;CallToolResult alert = mcpClient.callTool(&#10;  new CallToolRequest("getAlerts", Map.of("state", "NY")));&#10;&#10;mcpClient.closeGracefully();</code></pre>

### 使用 MCP 客户端启动器

使用 `spring-ai-starter-mcp-client` 依赖创建新的启动程序：

<details class="mcp-en"><summary>英文对照</summary><p>Create a new boot starter application using the &#96;spring-ai-starter-mcp-client&#96; dependency:</p></details>

*xml*

<pre v-pre><code>&lt;dependency&gt;&#10;    &lt;groupId&gt;org.springframework.ai&lt;/groupId&gt;&#10;    &lt;artifactId&gt;spring-ai-starter-mcp-client&lt;/artifactId&gt;&#10;&lt;/dependency&gt;</code></pre>

并设定 `spring.ai.mcp.client.stdio.servers-configuration` 属性指向您的 `claude_desktop_config.json` 。 您可以重用现有的 Anthropic 桌面配置：

<details class="mcp-en"><summary>英文对照</summary><p>and set the &#96;spring.ai.mcp.client.stdio.servers-configuration&#96; property to point to your &#96;claude_desktop_config.json&#96;. You can reuse the existing Anthropic Desktop configuration:</p></details>

*properties*

<pre v-pre><code>spring.ai.mcp.client.stdio.servers-configuration=file:PATH/TO/claude_desktop_config.json</code></pre>

当您启动客户端应用程序时，自动配置会自动创建 MCP 来自claude\_desktop\_config.json的客户端。

<details class="mcp-en"><summary>英文对照</summary><p>When you start your client application, the auto-configuration will automatically create MCP clients from the claude_desktop_config.json.</p></details>

更多信息请参见客户端 MCP Boot Starters的参考文献。

[MCP Client Boot Starters](https://docs.spring.io/spring-ai/reference/api/mcp/mcp-client-boot-starter-docs.html)

<details class="mcp-en"><summary>英文对照</summary><p>For more information, see the MCP Client Boot Starters reference documentation.</p></details>

## 更多 Java MCP 服务器实例

启动器-webflux-服务器演示如何创建基于HTTP的 MCP 服务器，并配有WebFlux启动器。 设定 `spring.ai.mcp.server.protocol=STREAMABLE` 财产以服务于 Streamable HTTP . 它展示了如何定义和注册 MCP 工具，资源，和提示，使用Spring Boot的自动配置能力。

[starter-webflux-server](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/weather/starter-webflux-server)

<details class="mcp-en"><summary>英文对照</summary><p>The starter-webflux-server demonstrates how to create an HTTP-based MCP server with the WebFlux starter. Set the &#96;spring.ai.mcp.server.protocol=STREAMABLE&#96; property to serve it over Streamable HTTP. It showcases how to define and register MCP Tools, Resources, and Prompts, using the Spring Boot's auto-configuration capabilities.</p></details>

#### Kotlin

**说明**

这个服务器使用 MCP 协议版本 2025-11-25 ，由最新稳定发行的 Kotlin SDK支持。 也支持该版本的客户端可以与之连接，但只支持 2026-07-28 的客户端不能连接。 见向后兼容性。

[版本选择与向后兼容](/mcp/zh/specification/2026-07-28/basic/versioning)

<details class="mcp-en"><summary>英文对照</summary><p>This server uses MCP protocol version 2025-11-25, as supported by the latest stable release of the Kotlin SDK. Clients that also support that version can connect to it, but clients that support only 2026-07-28 cannot. See backward compatibility.</p></details>

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/kotlin-sdk/tree/main/samples/weather-stdio-server)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- Kotlin

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `println()` ，因为它默认会写到标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;println()&#96;, as it writes to standard output (stdout) by default. Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用一个日志库，该库会写到 Stderr 或文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details>

### 系统要求

- 安装了17号或更高号JDK。

<details class="mcp-en"><summary>英文对照</summary><p>- JDK 17 or higher installed.</p></details>

### 配置开发环境

首先，我们安装 `java` 和 `gradle` 如果你还没有安装。 您可以从Oracle JDK官方网站下载 `java` . 验证您的 `java` 安装：

[official Oracle JDK website](https://www.oracle.com/java/technologies/downloads/)

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install &#96;java&#96; and &#96;gradle&#96; if you haven't already. You can download &#96;java&#96; from official Oracle JDK website. Verify your &#96;java&#96; installation:</p></details>

*bash*

<pre v-pre><code>java --version</code></pre>

现在，让我们创建和设置你的项目：

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up your project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;&#10;# Initialize a new kotlin project&#10;gradle init</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;md weather&#10;cd weather&#10;&#10;# Initialize a new kotlin project&#10;gradle init</code></pre>

运行 `gradle init` 后，选择应用程序作为项目类型， Kotlin 作为编程语言。

<details class="mcp-en"><summary>英文对照</summary><p>After running &#96;gradle init&#96;, select Application as the project type, Kotlin as the programming language.</p></details>

或者，您可以使用 IntelliJ EIDO 工程向导创建一个 Kotlin 应用程序。

[IntelliJ IDEA project wizard](https://kotlinlang.org/docs/jvm-get-started.html)

<details class="mcp-en"><summary>英文对照</summary><p>Alternatively, you can create a Kotlin application using the IntelliJ IDEA project wizard.</p></details>

在创建项目后，将您 `build.gradle.kts` 的内容替换为：

<details class="mcp-en"><summary>英文对照</summary><p>After creating the project, replace the contents of your &#96;build.gradle.kts&#96; with:</p></details>

*kotlin build.gradle.kts*

<pre v-pre><code>// Check latest versions at https://github.com/modelcontextprotocol/kotlin-sdk/releases&#10;val mcpVersion = "0.16.0"&#10;val ktorVersion = "3.2.3"&#10;val slf4jVersion = "2.0.17"&#10;&#10;plugins {&#10;    kotlin("jvm") version "2.3.20"&#10;    kotlin("plugin.serialization") version "2.3.20"&#10;    id("com.gradleup.shadow") version "8.3.9"&#10;    application&#10;}&#10;&#10;repositories {&#10;    mavenCentral()&#10;}&#10;&#10;application {&#10;    mainClass.set("MainKt")&#10;}&#10;&#10;dependencies {&#10;    implementation("io.modelcontextprotocol:kotlin-sdk:$mcpVersion")&#10;    implementation("io.ktor:ktor-client-content-negotiation:$ktorVersion")&#10;    implementation("io.ktor:ktor-serialization-kotlinx-json:$ktorVersion")&#10;    implementation("io.ktor:ktor-client-cio:$ktorVersion")&#10;    implementation("org.slf4j:slf4j-simple:$slf4jVersion")&#10;}</code></pre>

校验所有设置是否正确：

<details class="mcp-en"><summary>英文对照</summary><p>Verify that everything is set up correctly:</p></details>

*bash*

<pre v-pre><code>./gradlew build</code></pre>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 设立诉讼机构

添加服务器初始化功能：

<details class="mcp-en"><summary>英文对照</summary><p>Add a server initialization function:</p></details>

*kotlin*

<pre v-pre><code>fun runMcpServer() {&#10;    val server = Server(&#10;        Implementation(&#10;            name = "weather",&#10;            version = "1.0.0",&#10;        ),&#10;        ServerOptions(&#10;            capabilities = ServerCapabilities(tools = ServerCapabilities.Tools(listChanged = true)),&#10;        ),&#10;    )&#10;&#10;    // register tools on server here&#10;&#10;    val transport = StdioServerTransport(&#10;        System.`in`.asInput(),&#10;        System.out.asSink().buffered(),&#10;    )&#10;&#10;    runBlocking {&#10;        val session = server.createSession(transport)&#10;        val done = Job()&#10;        session.onClose {&#10;            done.complete()&#10;        }&#10;        done.join()&#10;    }&#10;}</code></pre>

### 天气 API 帮助函数

接下来，让我们加入用于查询和转换国家气象局API回复的功能和数据类：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's add functions and data classes for querying and converting responses from the National Weather Service API:</p></details>

*kotlin*

<pre v-pre><code>val httpClient = HttpClient(CIO) {&#10;    defaultRequest {&#10;        url("https://api.weather.gov")&#10;        headers {&#10;            append("Accept", "application/geo+json")&#10;            append("User-Agent", "WeatherApiClient/1.0")&#10;        }&#10;        contentType(ContentType.Application.Json)&#10;    }&#10;    install(ContentNegotiation) {&#10;        json(Json { ignoreUnknownKeys = true })&#10;    }&#10;}&#10;&#10;// Extension function to fetch weather alerts for a given state&#10;suspend fun HttpClient.getAlerts(state: String): List&lt;String&gt; {&#10;    val alerts = this.get("/alerts/active/area/${state.uppercase()}").body&lt;AlertsResponse&gt;()&#10;    return alerts.features.map { feature -&gt;&#10;        """&#10;            Event: ${feature.properties.event}&#10;            Area: ${feature.properties.areaDesc}&#10;            Severity: ${feature.properties.severity}&#10;            Status: ${feature.properties.status}&#10;            Headline: ${feature.properties.headline}&#10;        """.trimIndent()&#10;    }&#10;}&#10;&#10;// Extension function to fetch forecast information for given latitude and longitude&#10;suspend fun HttpClient.getForecast(latitude: Double, longitude: Double): List&lt;String&gt; {&#10;    val points = this.get("/points/$latitude,$longitude").body&lt;PointsResponse&gt;()&#10;    val forecastUrl = points.properties.forecast ?: error("No forecast URL available")&#10;    val forecast = this.get(forecastUrl).body&lt;ForecastResponse&gt;()&#10;    return forecast.properties.periods.map { period -&gt;&#10;        """&#10;            ${period.name}:&#10;            Temperature: ${period.temperature}°${period.temperatureUnit}&#10;            Wind: ${period.windSpeed} ${period.windDirection}&#10;            ${period.shortForecast}&#10;        """.trimIndent()&#10;    }&#10;}&#10;&#10;@Serializable&#10;data class PointsResponse(val properties: PointsProperties)&#10;&#10;@Serializable&#10;data class PointsProperties(val forecast: String? = null)&#10;&#10;@Serializable&#10;data class ForecastResponse(val properties: ForecastProperties)&#10;&#10;@Serializable&#10;data class ForecastProperties(val periods: List&lt;ForecastPeriod&gt; = emptyList())&#10;&#10;@Serializable&#10;data class ForecastPeriod(&#10;    val name: String? = null,&#10;    val temperature: Int? = null,&#10;    val temperatureUnit: String? = null,&#10;    val windSpeed: String? = null,&#10;    val windDirection: String? = null,&#10;    val shortForecast: String? = null,&#10;)&#10;&#10;@Serializable&#10;data class AlertsResponse(val features: List&lt;AlertFeature&gt; = emptyList())&#10;&#10;@Serializable&#10;data class AlertFeature(val properties: AlertProperties)&#10;&#10;@Serializable&#10;data class AlertProperties(&#10;    val event: String? = null,&#10;    val areaDesc: String? = null,&#10;    val severity: String? = null,&#10;    val status: String? = null,&#10;    val headline: String? = null,&#10;)</code></pre>

### 实现工具调用

工具执行理器负责实际执行每个工具的逻辑。 且道："我等再加一点，你这厮，怎肯这样?

<details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let's add it:</p></details>

*kotlin*

<pre v-pre><code>// Register weather tools&#10;&#10;server.addTool(&#10;    name = "get_alerts",&#10;    description = "Get weather alerts for a US state. Input is a two-letter US state code (e.g. CA, NY)",&#10;    inputSchema = ToolSchema(&#10;        properties = buildJsonObject {&#10;            putJsonObject("state") {&#10;                put("type", "string")&#10;                put("description", "Two-letter US state code (e.g. CA, NY)")&#10;            }&#10;        },&#10;        required = listOf("state"),&#10;    ),&#10;) { request -&gt;&#10;    val state = request.arguments?.get("state")?.jsonPrimitive?.content&#10;        ?: return@addTool CallToolResult(&#10;            content = listOf(TextContent("The 'state' parameter is required.")),&#10;            isError = true,&#10;        )&#10;&#10;    val alerts = httpClient.getAlerts(state)&#10;    CallToolResult(content = alerts.map { TextContent(it) })&#10;}&#10;&#10;server.addTool(&#10;    name = "get_forecast",&#10;    description = "Get weather forecast for a location. Note: only US locations are supported by the NWS API.",&#10;    inputSchema = ToolSchema(&#10;        properties = buildJsonObject {&#10;            putJsonObject("latitude") {&#10;                put("type", "number")&#10;                put("description", "Latitude of the location")&#10;            }&#10;            putJsonObject("longitude") {&#10;                put("type", "number")&#10;                put("description", "Longitude of the location")&#10;            }&#10;        },&#10;        required = listOf("latitude", "longitude"),&#10;    ),&#10;) { request -&gt;&#10;    val latitude = request.arguments?.get("latitude")?.jsonPrimitive?.doubleOrNull&#10;    val longitude = request.arguments?.get("longitude")?.jsonPrimitive?.doubleOrNull&#10;    if (latitude == null || longitude == null) {&#10;        return@addTool CallToolResult(&#10;            content = listOf(TextContent("The 'latitude' and 'longitude' parameters are required.")),&#10;            isError = true,&#10;        )&#10;    }&#10;&#10;    val forecast = httpClient.getForecast(latitude, longitude)&#10;    CallToolResult(content = forecast.map { TextContent(it) })&#10;}</code></pre>

### 运行服务器

最后，执行主要功能来运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, implement the main function to run the server:</p></details>

*kotlin*

<pre v-pre><code>fun main() = runMcpServer()</code></pre>

您可以在开发过程中直接运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>You can run the server directly during development:</p></details>

*bash*

<pre v-pre><code>./gradlew run</code></pre>

生产用，建"影子JAR":

<details class="mcp-en"><summary>英文对照</summary><p>For production use, build the shadow JAR:</p></details>

*bash*

<pre v-pre><code>./gradlew build&#10;java -jar build/libs/weather-all.jar</code></pre>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "java",&#10;      "args": [&#10;        "-jar",&#10;        "/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/libs/weather-all.jar"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "java",&#10;      "args": [&#10;        "-jar",&#10;        "C:\\PATH\\TO\\PARENT\\FOLDER\\weather\\build\\libs\\weather-all.jar"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 运行启动 `java -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/libs/weather-all.jar`

<details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running &#96;java -jar /ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/build/libs/weather-all.jar&#96;</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

#### C\#

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/QuickstartWeatherServer)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- C\#

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

- 10年或以上的网络

<details class="mcp-en"><summary>英文对照</summary><p>- .NET 10 or higher</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `Console.WriteLine()` 或 `Console.Write()` ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;Console.WriteLine()&#96; or &#96;Console.Write()&#96;, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用一个日志库，该库会写到 Stderr 或文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details>

### 系统要求

- 10SDK或更高点安装

[.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)

<details class="mcp-en"><summary>英文对照</summary><p>- .NET 10 SDK or higher installed.</p></details>

### 配置开发环境

首先，我们安装 `dotnet` 如果你还没有。 你可以从Microsoft.NET的官方网站下载 `dotnet` . 验证您的 `dotnet` 安装：

[参考链接](https://dotnet.microsoft.com/download/)

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install &#96;dotnet&#96; if you haven't already. You can download &#96;dotnet&#96; from official Microsoft .NET website. Verify your &#96;dotnet&#96; installation:</p></details>

*bash*

<pre v-pre><code>dotnet --version</code></pre>

现在，让我们创建和设置你的项目：

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up your project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;# Initialize a new C# project&#10;dotnet new console</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;# Initialize a new C# project&#10;dotnet new console</code></pre>

运行 `dotnet new console` 后，您将获得一个新的C\#项目。 您可以在您最喜欢的IDE中打开项目，如Visual Studio或Rider. 或者，您可以使用 Visual Studio项目向导创建 C\# 应用程序。 在创建项目后，为 模型上下文协议 SDK 添加 NuGet 包并托管：

[Visual Studio](https://visualstudio.microsoft.com/) · [Rider](https://www.jetbrains.com/rider/) · [Visual Studio project wizard](https://learn.microsoft.com/en-us/visualstudio/get-started/csharp/tutorial-console?view=vs-2022)

<details class="mcp-en"><summary>英文对照</summary><p>After running &#96;dotnet new console&#96;, you will be presented with a new C# project. You can open the project in your favorite IDE, such as Visual Studio or Rider. Alternatively, you can create a C# application using the Visual Studio project wizard. After creating the project, add NuGet package for the Model Context Protocol SDK and hosting:</p></details>

*bash*

<pre v-pre><code># Add the Model Context Protocol SDK NuGet package&#10;dotnet add package ModelContextProtocol&#10;# Add the .NET Hosting NuGet package&#10;dotnet add package Microsoft.Extensions.Hosting</code></pre>

让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let’s dive into building your server.</p></details>

## 构建服务器

在您的工程中打开 `Program.cs` 文件，并以以下代码替换其内容：

<details class="mcp-en"><summary>英文对照</summary><p>Open the &#96;Program.cs&#96; file in your project and replace its contents with the following code:</p></details>

*csharp*

<pre v-pre><code>using Microsoft.Extensions.DependencyInjection;&#10;using Microsoft.Extensions.Hosting;&#10;using ModelContextProtocol;&#10;using System.Net.Http.Headers;&#10;&#10;var builder = Host.CreateEmptyApplicationBuilder(settings: null);&#10;&#10;builder.Services.AddMcpServer()&#10;    .WithStdioServerTransport()&#10;    .WithToolsFromAssembly();&#10;&#10;builder.Services.AddSingleton(_ =&gt;&#10;{&#10;    var client = new HttpClient() { BaseAddress = new Uri("https://api.weather.gov") };&#10;    client.DefaultRequestHeaders.UserAgent.Add(new ProductInfoHeaderValue("weather-tool", "1.0"));&#10;    return client;&#10;});&#10;&#10;var app = builder.Build();&#10;&#10;await app.RunAsync();</code></pre>

**说明**

在创建 `ApplicationHostBuilder` 时，确保您使用 `CreateEmptyApplicationBuilder` 而不是 `CreateDefaultBuilder` . 这保证了服务器不会向控制台写出任何额外消息。 这只用于使用STIO传输的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>When creating the &#96;ApplicationHostBuilder&#96;, ensure you use &#96;CreateEmptyApplicationBuilder&#96; instead of &#96;CreateDefaultBuilder&#96;. This ensures that the server does not write any additional messages to the console. This is only necessary for servers using STDIO transport.</p></details>

这个代码设置了一个基本的控制台应用程序，使用 模型上下文协议 SDK创建一个带有标准I/O传输的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>This code sets up a basic console application that uses the Model Context Protocol SDK to create an MCP server with standard I/O transport.</p></details>

### 天气 API 帮助函数

为 `HttpClient` 创建扩展类，帮助简化 JSON 请求处理：

<details class="mcp-en"><summary>英文对照</summary><p>Create an extension class for &#96;HttpClient&#96; which helps simplify JSON request handling:</p></details>

*csharp*

<pre v-pre><code>using System.Text.Json;&#10;&#10;internal static class HttpClientExt&#10;{&#10;    public static async Task&lt;JsonDocument&gt; ReadJsonDocumentAsync(this HttpClient client, string requestUri)&#10;    {&#10;        using var response = await client.GetAsync(requestUri);&#10;        response.EnsureSuccessStatusCode();&#10;        return await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync());&#10;    }&#10;}</code></pre>

下，定义一个与工具执行理器的类，用于查询和转换来自国家气象局API的回复：

<details class="mcp-en"><summary>英文对照</summary><p>Next, define a class with the tool execution handlers for querying and converting responses from the National Weather Service API:</p></details>

*csharp*

<pre v-pre><code>using ModelContextProtocol.Server;&#10;using System.ComponentModel;&#10;using System.Globalization;&#10;using System.Text.Json;&#10;&#10;namespace QuickstartWeatherServer.Tools;&#10;&#10;[McpServerToolType]&#10;public static class WeatherTools&#10;{&#10;    [McpServerTool, Description("Get weather alerts for a US state code.")]&#10;    public static async Task&lt;string&gt; GetAlerts(&#10;        HttpClient client,&#10;        [Description("The US state code to get alerts for.")] string state)&#10;    {&#10;        using var jsonDocument = await client.ReadJsonDocumentAsync($"/alerts/active/area/{state.ToUpperInvariant()}");&#10;        var jsonElement = jsonDocument.RootElement;&#10;        var alerts = jsonElement.GetProperty("features").EnumerateArray();&#10;&#10;        if (!alerts.Any())&#10;        {&#10;            return "No active alerts for this state.";&#10;        }&#10;&#10;        return string.Join("\n--\n", alerts.Select(alert =&gt;&#10;        {&#10;            JsonElement properties = alert.GetProperty("properties");&#10;            return $"""&#10;                    Event: {properties.GetProperty("event").GetString()}&#10;                    Area: {properties.GetProperty("areaDesc").GetString()}&#10;                    Severity: {properties.GetProperty("severity").GetString()}&#10;                    Description: {properties.GetProperty("description").GetString()}&#10;                    Instruction: {properties.GetProperty("instruction").GetString()}&#10;                    """;&#10;        }));&#10;    }&#10;&#10;    [McpServerTool, Description("Get weather forecast for a location.")]&#10;    public static async Task&lt;string&gt; GetForecast(&#10;        HttpClient client,&#10;        [Description("Latitude of the location.")] double latitude,&#10;        [Description("Longitude of the location.")] double longitude)&#10;    {&#10;        var pointUrl = string.Create(CultureInfo.InvariantCulture, $"/points/{latitude},{longitude}");&#10;        using var jsonDocument = await client.ReadJsonDocumentAsync(pointUrl);&#10;        var forecastUrl = jsonDocument.RootElement.GetProperty("properties").GetProperty("forecast").GetString()&#10;            ?? throw new Exception($"No forecast URL provided by {client.BaseAddress}points/{latitude},{longitude}");&#10;&#10;        using var forecastDocument = await client.ReadJsonDocumentAsync(forecastUrl);&#10;        var periods = forecastDocument.RootElement.GetProperty("properties").GetProperty("periods").EnumerateArray();&#10;&#10;        return string.Join("\n---\n", periods.Select(period =&gt; $"""&#10;                {period.GetProperty("name").GetString()}&#10;                Temperature: {period.GetProperty("temperature").GetInt32()}°F&#10;                Wind: {period.GetProperty("windSpeed").GetString()} {period.GetProperty("windDirection").GetString()}&#10;                Forecast: {period.GetProperty("detailedForecast").GetString()}&#10;                """));&#10;    }&#10;}</code></pre>

### 运行服务器

最后，使用以下命令运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, run the server using the following command:</p></details>

*bash*

<pre v-pre><code>dotnet run</code></pre>

这将启动服务器，并按标准输入/ 输出来听请求。

<details class="mcp-en"><summary>英文对照</summary><p>This will start the server and listen for incoming requests on standard input/output.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。 我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。 例如，如果安装了 VS 代码：

[参考链接](https://claude.ai/download) · [VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version. We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist. For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。 这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured. In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "dotnet",&#10;      "args": ["run", "--project", "/ABSOLUTE/PATH/TO/PROJECT", "--no-build"]&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "dotnet",&#10;      "args": [&#10;        "run",&#10;        "--project",&#10;        "C:\\ABSOLUTE\\PATH\\TO\\PROJECT",&#10;        "--no-build"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 运行启动它 `dotnet run --project /ABSOLUTE/PATH/TO/PROJECT --no-build`

<details class="mcp-en"><summary>英文对照</summary><p>2. To launch it by running &#96;dotnet run --project /ABSOLUTE/PATH/TO/PROJECT --no-build&#96;</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

#### Ruby

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-ruby)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- Ruby

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `puts` 或 `print` ，因为它们默认会写到标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;puts&#96; or &#96;print&#96;, as they write to standard output (stdout) by default. Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用一个日志库，该库会写到 Stderr 或文件。

<details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files.</p></details>

### 简短示例

*ruby*

<pre v-pre><code># ❌ Bad (STDIO)&#10;puts "Processing request"&#10;&#10;# ✅ Good (STDIO)&#10;require "logger"&#10;logger = Logger.new($stderr)&#10;logger.info("Processing request")</code></pre>

### 系统要求

- Ruby 2.7或更高点安装了

<details class="mcp-en"><summary>英文对照</summary><p>- Ruby 2.7 or higher installed.</p></details>

### 配置开发环境

首先，我们确定你安装了Ruby。 运行时可以检查：

<details class="mcp-en"><summary>英文对照</summary><p>First, let's make sure you have Ruby installed. You can check by running:</p></details>

*bash*

<pre v-pre><code>ruby --version</code></pre>

接下来创建并初始化项目。

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;&#10;# Create a Gemfile&#10;bundle init&#10;&#10;# Add the MCP SDK dependency&#10;bundle add mcp&#10;&#10;# Create our server file&#10;touch weather.rb</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;&#10;# Create a Gemfile&#10;bundle init&#10;&#10;# Add the MCP SDK dependency&#10;bundle add mcp&#10;&#10;# Create our server file&#10;new-item weather.rb</code></pre>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 导入软件包和设置常数

打开 `weather.rb` ，并在顶部添加这些要求和常数：

<details class="mcp-en"><summary>英文对照</summary><p>Open &#96;weather.rb&#96; and add these requires and constants at the top:</p></details>

*ruby*

<pre v-pre><code>require "json"&#10;require "mcp"&#10;require "net/http"&#10;require "uri"&#10;&#10;NWS_API_BASE = "https://api.weather.gov"&#10;USER_AGENT = "weather-app/1.0"</code></pre>

`mcp` 宝石为Ruby提供了 模型上下文协议 SDK，为服务器执行和 stdio 传输提供了类。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;mcp&#96; gem provides the Model Context Protocol SDK for Ruby, with classes for server implementation and stdio transport.</p></details>

### 帮助方法

接下来，让我们加入国家气象局API的数据查询和格式化的帮助方法：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's add helper methods for querying and formatting data from the National Weather Service API:</p></details>

*ruby*

<pre v-pre><code>module HelperMethods&#10;  def make_nws_request(url)&#10;    uri = URI(url)&#10;    request = Net::HTTP::Get.new(uri)&#10;    request["User-Agent"] = USER_AGENT&#10;    request["Accept"] = "application/geo+json"&#10;&#10;    response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|&#10;      http.request(request)&#10;    end&#10;&#10;    raise "HTTP #{response.code}: #{response.message}" unless response.is_a?(Net::HTTPSuccess)&#10;&#10;    JSON.parse(response.body)&#10;  end&#10;&#10;  def format_alert(feature)&#10;    properties = feature["properties"]&#10;&#10;    &lt;&lt;~ALERT&#10;      Event: #{properties["event"] || "Unknown"}&#10;      Area: #{properties["areaDesc"] || "Unknown"}&#10;      Severity: #{properties["severity"] || "Unknown"}&#10;      Description: #{properties["description"] || "No description available"}&#10;      Instructions: #{properties["instruction"] || "No specific instructions provided"}&#10;    ALERT&#10;  end&#10;end</code></pre>

### 实现工具调用

现在让我们来定义我们的工具课。 每个工具子类 `MCP::Tool` ，并实现工具逻辑：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's define our tool classes. Each tool subclasses &#96;MCP::Tool&#96; and implements the tool logic:</p></details>

*ruby*

<pre v-pre><code>class GetAlerts &lt; MCP::Tool&#10;  extend HelperMethods&#10;&#10;  tool_name "get_alerts"&#10;  description "Get weather alerts for a US state"&#10;  input_schema(&#10;    properties: {&#10;      state: {&#10;        type: "string",&#10;        description: "Two-letter US state code (e.g. CA, NY)"&#10;      }&#10;    },&#10;    required: ["state"]&#10;  )&#10;&#10;  def self.call(state:)&#10;    url = "#{NWS_API_BASE}/alerts/active/area/#{state.upcase}"&#10;    data = make_nws_request(url)&#10;&#10;    if data["features"].empty?&#10;      return MCP::Tool::Response.new([{&#10;        type: "text",&#10;        text: "No active alerts for this state."&#10;      }])&#10;    end&#10;&#10;    alerts = data["features"].map { |feature| format_alert(feature) }&#10;    MCP::Tool::Response.new([{&#10;      type: "text",&#10;      text: alerts.join("\n---\n")&#10;    }])&#10;  end&#10;end&#10;&#10;class GetForecast &lt; MCP::Tool&#10;  extend HelperMethods&#10;&#10;  tool_name "get_forecast"&#10;  description "Get weather forecast for a location"&#10;  input_schema(&#10;    properties: {&#10;      latitude: {&#10;        type: "number",&#10;        description: "Latitude of the location"&#10;      },&#10;      longitude: {&#10;        type: "number",&#10;        description: "Longitude of the location"&#10;      }&#10;    },&#10;    required: ["latitude", "longitude"]&#10;  )&#10;&#10;  def self.call(latitude:, longitude:)&#10;    # First get the forecast grid endpoint.&#10;    points_url = "#{NWS_API_BASE}/points/#{latitude},#{longitude}"&#10;    points_data = make_nws_request(points_url)&#10;&#10;    # Get the forecast URL from the points response.&#10;    forecast_url = points_data["properties"]["forecast"]&#10;    forecast_data = make_nws_request(forecast_url)&#10;&#10;    # Format the periods into a readable forecast.&#10;    periods = forecast_data["properties"]["periods"]&#10;    forecasts = periods.first(5).map do |period|&#10;      &lt;&lt;~FORECAST&#10;        #{period["name"]}:&#10;        Temperature: #{period["temperature"]}°#{period["temperatureUnit"]}&#10;        Wind: #{period["windSpeed"]} #{period["windDirection"]}&#10;        Forecast: #{period["detailedForecast"]}&#10;      FORECAST&#10;    end&#10;&#10;    MCP::Tool::Response.new([{&#10;      type: "text",&#10;      text: forecasts.join("\n---\n")&#10;    }])&#10;  end&#10;end</code></pre>

### 运行服务器

最后，初始化并运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, initialize and run the server:</p></details>

*ruby*

<pre v-pre><code>server = MCP::Server.new(&#10;  name: "weather",&#10;  version: "1.0.0",&#10;  tools: [GetAlerts, GetForecast]&#10;)&#10;&#10;transport = MCP::Server::Transports::StdioTransport.new(server)&#10;transport.open</code></pre>

你的服务器完成! 运行 `bundle exec ruby weather.rb` 启动 MCP 服务器，它将从 MCP 主机中收听消息。

<details class="mcp-en"><summary>英文对照</summary><p>Your server is complete! Run &#96;bundle exec ruby weather.rb&#96; to start the MCP server, which will listen for messages from MCP hosts.</p></details>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "bundle",&#10;      "args": ["exec", "ruby", "weather.rb"],&#10;      "cwd": "/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather"&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "bundle",&#10;      "args": ["exec", "ruby", "weather.rb"],&#10;      "cwd": "C:\\ABSOLUTE\\PATH\\TO\\PARENT\\FOLDER\\weather"&#10;    }&#10;  }&#10;}</code></pre>

**说明**

确定您在绝对路径中通过您的项目目录 `cwd` 字段。 您可以在 macOS/Linux 上运行 `pwd` 或 `cd` 从您的工程目录中运行 Windows Command Point 来获取此功能。 在Windows上，请记住在JSON路径中使用双反鞭( `\\` )或前斜鞭( `/` ).

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your project directory in the &#96;cwd&#96; field. You can get this by running &#96;pwd&#96; on macOS/Linux or &#96;cd&#96; on Windows Command Prompt from your project directory. On Windows, remember to use double backslashes (&#96;\\&#96;) or forward slashes (&#96;/&#96;) in the JSON path.</p></details>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 在指定的目录中运行 `bundle exec ruby weather.rb` 以启动

<details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running &#96;bundle exec ruby weather.rb&#96; in the specified directory</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

#### Rust

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-rust)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- 粗糙编程语言

<details class="mcp-en"><summary>英文对照</summary><p>- Rust programming language</p></details>

- 灰尘/在锈块里等待

<details class="mcp-en"><summary>英文对照</summary><p>- Async/await in Rust</p></details>

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `println!()` 或 `print!()` ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;println!()&#96; or &#96;print!()&#96;, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用一个日志库，该库会写到stderr或文件，例如 `tracing` 或 `log` 在Rust中。

<details class="mcp-en"><summary>英文对照</summary><p>- Use a logging library that writes to stderr or files, such as &#96;tracing&#96; or &#96;log&#96; in Rust.</p></details>

- 配置您的日志框架，以避免 Stdout 输出。

<details class="mcp-en"><summary>英文对照</summary><p>- Configure your logging framework to avoid stdout output.</p></details>

### 简短示例

*rust*

<pre v-pre><code>// ❌ Bad (STDIO)&#10;println!("Processing request");&#10;&#10;// ✅ Good (STDIO)&#10;eprintln!("Processing request"); // writes to stderr</code></pre>

### 系统要求

- 安装1.88或更高层的锈土。 这是最小版本的 `rmcp` 箱子宣布。

<details class="mcp-en"><summary>英文对照</summary><p>- Rust 1.88 or higher installed. This is the minimum version the &#96;rmcp&#96; crate declares.</p></details>

- 货物(有Rust安装的货)

<details class="mcp-en"><summary>英文对照</summary><p>- Cargo (comes with Rust installation).</p></details>

### 配置开发环境

首先，如果你还没有安装过Rust的话 也可以从rust-lang.org安装rust:

[rust-lang.org](https://www.rust-lang.org/tools/install)

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install Rust if you haven't already. You can install Rust from rust-lang.org:</p></details>

*bash macOS/Linux*

<pre v-pre><code>curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh</code></pre>

*powershell Windows*

<pre v-pre><code># Download and run rustup-init.exe from https://rustup.rs/</code></pre>

校验您的 Rust 安装：

<details class="mcp-en"><summary>英文对照</summary><p>Verify your Rust installation:</p></details>

*bash*

<pre v-pre><code>rustc --version&#10;cargo --version</code></pre>

接下来创建并初始化项目。

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new Rust project&#10;cargo new weather&#10;cd weather</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new Rust project&#10;cargo new weather&#10;cd weather</code></pre>

更新您的 `Cargo.toml` 以添加所需的依赖性：

<details class="mcp-en"><summary>英文对照</summary><p>Update your &#96;Cargo.toml&#96; to add the required dependencies:</p></details>

*toml Cargo.toml*

<pre v-pre><code>[package]&#10;name = "weather"&#10;version = "0.1.0"&#10;edition = "2024"&#10;&#10;[dependencies]&#10;rmcp = { version = "3.4", features = ["server", "macros", "transport-io"] }&#10;tokio = { version = "1.53", features = ["full"] }&#10;reqwest = { version = "0.13", features = ["json"] }&#10;serde = { version = "1.0", features = ["derive"] }&#10;serde_json = "1.0"&#10;anyhow = "1.0"</code></pre>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 导入软件包和常数

打开 `src/main.rs` 并在顶部添加这些导入和常数：

<details class="mcp-en"><summary>英文对照</summary><p>Open &#96;src/main.rs&#96; and add these imports and constants at the top:</p></details>

*rust*

<pre v-pre><code>use anyhow::Result;&#10;use rmcp::{&#10;    ErrorData, ServerHandler, ServiceExt,&#10;    handler::server::{router::tool::ToolRouter, tool::schema_for_output, wrapper::Parameters},&#10;    model::*,&#10;    schemars::{self, JsonSchema},&#10;    tool, tool_handler, tool_router,&#10;    transport::stdio,&#10;};&#10;use serde::Deserialize;&#10;use serde::de::DeserializeOwned;&#10;use serde::Serialize;&#10;&#10;const NWS_API_BASE: &amp;str = "https://api.weather.gov";&#10;const USER_AGENT: &amp;str = "weather-app/1.0";</code></pre>

`rmcp` 箱子提供了Rust的 模型上下文协议 SDK，具有服务器执行，程序宏，以及 stdio 传输的特性。 `Parameters` 解开客户端发送到工具的参数， `schema_for_output` 构建 JSON Schema 工具为结果做广告， `stdio` 是标准输入和输出传输。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;rmcp&#96; crate provides the Model Context Protocol SDK for Rust, with features for server implementation, procedural macros, and stdio transport. &#96;Parameters&#96; unwraps the arguments a client sends to a tool, &#96;schema_for_output&#96; builds the JSON Schema a tool advertises for its results, and &#96;stdio&#96; is the standard input and output transport.</p></details>

### 数据结构

接下来，让我们定义数据结构，以解析来自国家气象局的响应：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's define the data structures for deserializing responses from the National Weather Service API:</p></details>

*rust*

<pre v-pre><code>#[derive(Debug, Deserialize)]&#10;struct AlertsResponse {&#10;    features: Vec&lt;AlertFeature&gt;,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct AlertFeature {&#10;    properties: AlertProperties,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct AlertProperties {&#10;    event: Option&lt;String&gt;,&#10;    #[serde(rename = "areaDesc")]&#10;    area_desc: Option&lt;String&gt;,&#10;    severity: Option&lt;String&gt;,&#10;    description: Option&lt;String&gt;,&#10;    instruction: Option&lt;String&gt;,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct PointsResponse {&#10;    properties: PointsProperties,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct PointsProperties {&#10;    forecast: String,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct ForecastResponse {&#10;    properties: ForecastProperties,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct ForecastProperties {&#10;    periods: Vec&lt;ForecastPeriod&gt;,&#10;}&#10;&#10;#[derive(Debug, Deserialize)]&#10;struct ForecastPeriod {&#10;    name: String,&#10;    temperature: i32,&#10;    #[serde(rename = "temperatureUnit")]&#10;    temperature_unit: String,&#10;    #[serde(rename = "windSpeed")]&#10;    wind_speed: String,&#10;    #[serde(rename = "windDirection")]&#10;    wind_direction: String,&#10;    #[serde(rename = "detailedForecast")]&#10;    detailed_forecast: String,&#10;}</code></pre>

每个工具还返回文本旁边的结构化内容。 定义描述它的类型。 衍生 `JsonSchema` 让服务器以工具输出的图案为形状广告，并且 Doc 评论成为该图案中属性描述：

<details class="mcp-en"><summary>英文对照</summary><p>Each tool also returns structured content next to its text. Define the types that describe it. Deriving &#96;JsonSchema&#96; lets the server advertise their shape as the tool's output schema, and the doc comments become property descriptions in that schema:</p></details>

*rust*

<pre v-pre><code>/// One element of `get_alerts`' structured content. Declaring `Vec&lt;Alert&gt;` as&#10;/// the output schema makes `structuredContent` a top-level JSON array rather&#10;/// than an object wrapping one, which revision 2026-07-28 is the first to allow.&#10;#[derive(Debug, Serialize, JsonSchema)]&#10;pub struct Alert {&#10;    /// The kind of weather event.&#10;    event: String,&#10;    /// The area the alert covers.&#10;    area: String,&#10;    /// How severe the event is.&#10;    severity: String,&#10;    /// What is happening.&#10;    description: String,&#10;    /// What people in the area should do.&#10;    instructions: String,&#10;}&#10;&#10;/// `get_forecast`' structured content: the object case.&#10;#[derive(Debug, Serialize, JsonSchema)]&#10;pub struct Forecast {&#10;    /// Latitude the forecast is for.&#10;    latitude: f32,&#10;    /// Longitude the forecast is for.&#10;    longitude: f32,&#10;    /// The forecast periods, soonest first.&#10;    periods: Vec&lt;Period&gt;,&#10;}&#10;&#10;#[derive(Debug, Serialize, JsonSchema)]&#10;pub struct Period {&#10;    name: String,&#10;    temperature: i32,&#10;    temperature_unit: String,&#10;    wind_speed: String,&#10;    wind_direction: String,&#10;    detailed_forecast: String,&#10;}</code></pre>

### 辅助功能

添加帮助功能，用于编写 API 请求、 格式化文本，以及构建一个既包含文本内容又包含结构化内容的工具结果：

<details class="mcp-en"><summary>英文对照</summary><p>Add helper functions for making API requests, formatting text, and building a tool result that carries both text and structured content:</p></details>

*rust*

<pre v-pre><code>async fn make_nws_request&lt;T: DeserializeOwned&gt;(url: &amp;str) -&gt; Result&lt;T&gt; {&#10;    let client = reqwest::Client::new();&#10;    let rsp = client&#10;        .get(url)&#10;        .header(reqwest::header::USER_AGENT, USER_AGENT)&#10;        .header(reqwest::header::ACCEPT, "application/geo+json")&#10;        .send()&#10;        .await?&#10;        .error_for_status()?;&#10;    Ok(rsp.json::&lt;T&gt;().await?)&#10;}&#10;&#10;fn format_alert(alert: &amp;Alert) -&gt; String {&#10;    format!(&#10;        "Event: {}\nArea: {}\nSeverity: {}\nDescription: {}\nInstructions: {}",&#10;        alert.event, alert.area, alert.severity, alert.description, alert.instructions&#10;    )&#10;}&#10;&#10;fn format_period(period: &amp;Period) -&gt; String {&#10;    format!(&#10;        "{}:\nTemperature: {}°{}\nWind: {} {}\nForecast: {}",&#10;        period.name,&#10;        period.temperature,&#10;        period.temperature_unit,&#10;        period.wind_speed,&#10;        period.wind_direction,&#10;        period.detailed_forecast&#10;    )&#10;}&#10;&#10;/// Build a result carrying both channels.&#10;fn dual_channel_result(&#10;    text: String,&#10;    structured: impl Serialize,&#10;) -&gt; Result&lt;CallToolResult, ErrorData&gt; {&#10;    let value = serde_json::to_value(structured).map_err(|e| {&#10;        ErrorData::internal_error(format!("failed to serialize structured content: {e}"), None)&#10;    })?;&#10;    let mut result = CallToolResult::success(vec![ContentBlock::text(text)]);&#10;    result.structured_content = Some(value);&#10;    Ok(result)&#10;}</code></pre>

`dual_channel_result` 构建一个 `CallToolResult` ，其 `content` 持有人可读文本， `structured_content` 持有与工具输出计划匹配的JSON.

<details class="mcp-en"><summary>英文对照</summary><p>&#96;dual_channel_result&#96; builds a &#96;CallToolResult&#96; whose &#96;content&#96; holds the human-readable text and whose &#96;structured_content&#96; holds the JSON that matches the tool's output schema.</p></details>

### 实施天气服务器和工具

现在定义 MCP 客户端发送的请求类型：

<details class="mcp-en"><summary>英文对照</summary><p>Now define the request types that MCP clients will send:</p></details>

*rust*

<pre v-pre><code>#[derive(serde::Deserialize, JsonSchema)]&#10;pub struct MCPForecastRequest {&#10;    /// Latitude of the location.&#10;    latitude: f32,&#10;    /// Longitude of the location.&#10;    longitude: f32,&#10;}&#10;&#10;#[derive(serde::Deserialize, JsonSchema)]&#10;pub struct MCPAlertRequest {&#10;    /// Two-letter US state code (e.g. CA, NY).&#10;    state: String,&#10;}</code></pre>

现在让我们用工具处理器执行主天气服务器结构：

<details class="mcp-en"><summary>英文对照</summary><p>Now let's implement the main Weather server struct with the tool handlers:</p></details>

*rust*

<pre v-pre><code>#[derive(Clone)]&#10;pub struct Weather {&#10;    tool_router: ToolRouter&lt;Weather&gt;,&#10;}&#10;&#10;#[tool_router(router = tool_router)]&#10;impl Weather {&#10;    fn new() -&gt; Self {&#10;        Self {&#10;            tool_router: Self::tool_router(),&#10;        }&#10;    }&#10;&#10;    #[tool(&#10;        description = "Get weather alerts for a US state.",&#10;        output_schema = schema_for_output::&lt;Vec&lt;Alert&gt;&gt;()&#10;    )]&#10;    async fn get_alerts(&#10;        &amp;self,&#10;        Parameters(MCPAlertRequest { state }): Parameters&lt;MCPAlertRequest&gt;,&#10;    ) -&gt; Result&lt;CallToolResult, ErrorData&gt; {&#10;        let state = state.to_uppercase();&#10;        let url = format!("{NWS_API_BASE}/alerts/active/area/{state}");&#10;&#10;        let Ok(data) = make_nws_request::&lt;AlertsResponse&gt;(&amp;url).await else {&#10;            return Ok(CallToolResult::error(vec![ContentBlock::text(format!(&#10;                "Unable to fetch alerts for {state}."&#10;            ))]));&#10;        };&#10;&#10;        // An empty result is an empty array, not an error.&#10;        let alerts: Vec&lt;Alert&gt; = data&#10;            .features&#10;            .into_iter()&#10;            .map(|feature| {&#10;                let props = feature.properties;&#10;                Alert {&#10;                    event: props.event.unwrap_or_else(|| "Unknown".into()),&#10;                    area: props.area_desc.unwrap_or_else(|| "Unknown".into()),&#10;                    severity: props.severity.unwrap_or_else(|| "Unknown".into()),&#10;                    description: props&#10;                        .description&#10;                        .unwrap_or_else(|| "No description available".into()),&#10;                    instructions: props&#10;                        .instruction&#10;                        .unwrap_or_else(|| "No specific instructions provided".into()),&#10;                }&#10;            })&#10;            .collect();&#10;&#10;        let text = if alerts.is_empty() {&#10;            "No active alerts for this state.".to_string()&#10;        } else {&#10;            alerts&#10;                .iter()&#10;                .map(format_alert)&#10;                .collect::&lt;Vec&lt;_&gt;&gt;()&#10;                .join("\n---\n")&#10;        };&#10;&#10;        dual_channel_result(text, &amp;alerts)&#10;    }&#10;&#10;    #[tool(&#10;        description = "Get weather forecast for a location.",&#10;        output_schema = schema_for_output::&lt;Forecast&gt;()&#10;    )]&#10;    async fn get_forecast(&#10;        &amp;self,&#10;        Parameters(MCPForecastRequest {&#10;            latitude,&#10;            longitude,&#10;        }): Parameters&lt;MCPForecastRequest&gt;,&#10;    ) -&gt; Result&lt;CallToolResult, ErrorData&gt; {&#10;        let points_url = format!("{NWS_API_BASE}/points/{latitude},{longitude}");&#10;        let Ok(points_data) = make_nws_request::&lt;PointsResponse&gt;(&amp;points_url).await else {&#10;            return Ok(CallToolResult::error(vec![ContentBlock::text(&#10;                "Unable to fetch forecast data for this location.",&#10;            )]));&#10;        };&#10;&#10;        let forecast_url = points_data.properties.forecast;&#10;        let Ok(forecast_data) = make_nws_request::&lt;ForecastResponse&gt;(&amp;forecast_url).await else {&#10;            return Ok(CallToolResult::error(vec![ContentBlock::text(&#10;                "Unable to fetch detailed forecast.",&#10;            )]));&#10;        };&#10;&#10;        let forecast = Forecast {&#10;            latitude,&#10;            longitude,&#10;            periods: forecast_data&#10;                .properties&#10;                .periods&#10;                .into_iter()&#10;                .take(5) // Next 5 periods only&#10;                .map(|p| Period {&#10;                    name: p.name,&#10;                    temperature: p.temperature,&#10;                    temperature_unit: p.temperature_unit,&#10;                    wind_speed: p.wind_speed,&#10;                    wind_direction: p.wind_direction,&#10;                    detailed_forecast: p.detailed_forecast,&#10;                })&#10;                .collect(),&#10;        };&#10;&#10;        let text = forecast&#10;            .periods&#10;            .iter()&#10;            .map(format_period)&#10;            .collect::&lt;Vec&lt;_&gt;&gt;()&#10;            .join("\n---\n");&#10;&#10;        dual_channel_result(text, &amp;forecast)&#10;    }&#10;}</code></pre>

`#[tool_router]` 宏自动生成路由逻辑， `#[tool]` 属性标记法作为 MCP 工具。 每个工具宣布一个 `output_schema` ，返回 `Result<CallToolResult, ErrorData>` . 向气象服务提出的失败请求与 `CallToolResult::error` 一同报告，客户端作为工具失败收到。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;#[tool_router]&#96; macro automatically generates the routing logic, and the &#96;#[tool]&#96; attribute marks methods as MCP tools. Each tool declares an &#96;output_schema&#96; and returns &#96;Result&lt;CallToolResult, ErrorData&gt;&#96;. A failed request to the weather service is reported with &#96;CallToolResult::error&#96;, which the client receives as a tool failure.</p></details>

### 执行服务器手提箱

执行 `ServerHandler` 特性来宣布服务器的名称，版本，和能力：

<details class="mcp-en"><summary>英文对照</summary><p>Implement the &#96;ServerHandler&#96; trait to declare the server's name, version, and capabilities:</p></details>

*rust*

<pre v-pre><code>#[tool_handler(router = self.tool_router)]&#10;impl ServerHandler for Weather {&#10;    fn get_info(&amp;self) -&gt; ServerConfig {&#10;        let mut info = ServerConfig::default();&#10;        // Without this the server reports rmcp's own crate name and version&#10;        // rather than its own.&#10;        info.server_info = Implementation::new("weather", "1.0.0");&#10;        info.capabilities = ServerCapabilities::builder().enable_tools().build();&#10;        info&#10;    }&#10;}</code></pre>

`get_info` 返回 a `ServerConfig` . 设置 `server_info` 使得服务器报告自己的名字和版本，而不是 `rmcp` 条框的名称和版本。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;get_info&#96; returns a &#96;ServerConfig&#96;. Setting &#96;server_info&#96; makes the server report its own name and version instead of those of the &#96;rmcp&#96; crate.</p></details>

### 运行服务器

最后，执行主要功能，以 stdio 传输方式运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, implement the main function to run the server with stdio transport:</p></details>

*rust*

<pre v-pre><code>#[tokio::main]&#10;async fn main() -&gt; Result&lt;()&gt; {&#10;    let service = Weather::new().serve(stdio()).await?;&#10;    service.waiting().await?;&#10;    Ok(())&#10;}</code></pre>

将您的服务器构建为：

<details class="mcp-en"><summary>英文对照</summary><p>Build your server with:</p></details>

*bash*

<pre v-pre><code>cargo build --release</code></pre>

编译的二进制将载于 `target/release/weather` .

<details class="mcp-en"><summary>英文对照</summary><p>The compiled binary will be in &#96;target/release/weather&#96;.</p></details>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/target/release/weather"&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "C:\\ABSOLUTE\\PATH\\TO\\PARENT\\FOLDER\\weather\\target\\release\\weather.exe"&#10;    }&#10;  }&#10;}</code></pre>

**说明**

确定您通过您的编译二进制的绝对路径。 您可以在 macOS/Linux 上运行 `pwd` 或 `cd` 从您的工程目录中运行 Windows Command Point 来获取此功能。 在Windows上，记住在JSON路径中使用双反鞭( `\\` )或前斜鞭( `/` )，并添加 `.exe` 扩展。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your compiled binary. You can get this by running &#96;pwd&#96; on macOS/Linux or &#96;cd&#96; on Windows Command Prompt from your project directory. On Windows, remember to use double backslashes (&#96;\\&#96;) or forward slashes (&#96;/&#96;) in the JSON path, and add the &#96;.exe&#96; extension.</p></details>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 通过运行指定的路径的编译二进制启动

<details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running the compiled binary at the specified path</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

#### Go

现在开始构建天气服务器。完整代码见本节链接。

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources/tree/main/weather-server-go)

<details class="mcp-en"><summary>英文对照</summary><p>Let's get started with building our weather server! You can find the complete code for what we'll be building here.</p></details>

### 预备知识

本快速入门假设你已熟悉以下内容。

<details class="mcp-en"><summary>英文对照</summary><p>This quickstart assumes you have familiarity with:</p></details>

- Go

- Claude 等大语言模型

<details class="mcp-en"><summary>英文对照</summary><p>- LLMs like Claude</p></details>

### MCP 服务器的日志处理

实现 MCP 服务器时，务必留意日志的输出方式。

<details class="mcp-en"><summary>英文对照</summary><p>When implementing MCP servers, be careful about how you handle logging:</p></details>

对于基于STIO的服务器：永远不要使用 `fmt.Println()` 或 `fmt.Printf()` ，因为它们会写入标准输出(sdout). 写到stdout会损坏 JSON-RPC 消息，并打破您的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>For STDIO-based servers: Never use &#96;fmt.Println()&#96; or &#96;fmt.Printf()&#96;, as they write to standard output (stdout). Writing to stdout will corrupt the JSON-RPC messages and break your server.</p></details>

使用 HTTP 的服务器可以把日志写入标准输出，因为这不会干扰 HTTP 响应。

<details class="mcp-en"><summary>英文对照</summary><p>For HTTP-based servers: Standard output logging is fine since it doesn't interfere with HTTP responses.</p></details>

### 最佳实践

- 使用 `log.Println()` (默认为stderr) 或写到stderr 或文件的日志库。

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;log.Println()&#96; (which defaults to stderr) or a logging library that writes to stderr or files.</p></details>

- 使用 `fmt.Fprintf(os.Stderr, ...)` 写给 Stderr 明确。

<details class="mcp-en"><summary>英文对照</summary><p>- Use &#96;fmt.Fprintf(os.Stderr, ...)&#96; to write to stderr explicitly.</p></details>

### 简短示例

*go*

<pre v-pre><code>// ❌ Bad (STDIO)&#10;fmt.Println("Processing request")&#10;&#10;// ✅ Good (STDIO)&#10;log.Println("Processing request") // defaults to stderr&#10;&#10;// ✅ Good (STDIO)&#10;fmt.Fprintln(os.Stderr, "Processing request")</code></pre>

### 系统要求

- 安装1.25或更高点

<details class="mcp-en"><summary>英文对照</summary><p>- Go 1.25 or higher installed.</p></details>

### 配置开发环境

首先，我们安装GO，如果你还没有。 您可以下载并安装 Go from go.dev.

[go.dev](https://go.dev/dl/)

<details class="mcp-en"><summary>英文对照</summary><p>First, let's install Go if you haven't already. You can download and install Go from go.dev.</p></details>

校验您的 Go 安装：

<details class="mcp-en"><summary>英文对照</summary><p>Verify your Go installation:</p></details>

*bash*

<pre v-pre><code>go version</code></pre>

接下来创建并初始化项目。

<details class="mcp-en"><summary>英文对照</summary><p>Now, let's create and set up our project:</p></details>

*bash macOS/Linux*

<pre v-pre><code># Create a new directory for our project&#10;mkdir weather&#10;cd weather&#10;&#10;# Initialize Go module&#10;go mod init weather&#10;&#10;# Install dependencies&#10;go get github.com/modelcontextprotocol/go-sdk/mcp&#10;&#10;# Create our server file&#10;touch main.go</code></pre>

*powershell Windows*

<pre v-pre><code># Create a new directory for our project&#10;md weather&#10;cd weather&#10;&#10;# Initialize Go module&#10;go mod init weather&#10;&#10;# Install dependencies&#10;go get github.com/modelcontextprotocol/go-sdk/mcp&#10;&#10;# Create our server file&#10;new-item main.go</code></pre>

现在让我们潜入你的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Now let's dive into building your server.</p></details>

## 构建服务器

### 导入软件包和常数

添加到您的顶部 `main.go` :

<details class="mcp-en"><summary>英文对照</summary><p>Add these to the top of your &#96;main.go&#96;:</p></details>

*go*

<pre v-pre><code>package main&#10;&#10;import (&#10;	"cmp"&#10;	"context"&#10;	"encoding/json"&#10;	"fmt"&#10;	"io"&#10;	"log"&#10;	"net/http"&#10;	"strings"&#10;&#10;	"github.com/modelcontextprotocol/go-sdk/mcp"&#10;)&#10;&#10;const (&#10;	NWSAPIBase = "https://api.weather.gov"&#10;	UserAgent  = "weather-app/1.0"&#10;)</code></pre>

### 数据结构

接着，让我们定义我们的工具所使用的数据结构：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's define the data structures used by our tools:</p></details>

*go*

<pre v-pre><code>type PointsResponse struct {&#10;	Properties struct {&#10;		Forecast string `json:"forecast"`&#10;	} `json:"properties"`&#10;}&#10;&#10;type ForecastResponse struct {&#10;	Properties struct {&#10;		Periods []ForecastPeriod `json:"periods"`&#10;	} `json:"properties"`&#10;}&#10;&#10;type ForecastPeriod struct {&#10;	Name             string `json:"name"`&#10;	Temperature      int    `json:"temperature"`&#10;	TemperatureUnit  string `json:"temperatureUnit"`&#10;	WindSpeed        string `json:"windSpeed"`&#10;	WindDirection    string `json:"windDirection"`&#10;	DetailedForecast string `json:"detailedForecast"`&#10;}&#10;&#10;type AlertsResponse struct {&#10;	Features []AlertFeature `json:"features"`&#10;}&#10;&#10;type AlertFeature struct {&#10;	Properties AlertProperties `json:"properties"`&#10;}&#10;&#10;type AlertProperties struct {&#10;	Event       string `json:"event"`&#10;	AreaDesc    string `json:"areaDesc"`&#10;	Severity    string `json:"severity"`&#10;	Description string `json:"description"`&#10;	Instruction string `json:"instruction"`&#10;}&#10;&#10;type ForecastInput struct {&#10;	Latitude  float64 `json:"latitude" jsonschema:"Latitude of the location"`&#10;	Longitude float64 `json:"longitude" jsonschema:"Longitude of the location"`&#10;}&#10;&#10;type AlertsInput struct {&#10;	State string `json:"state" jsonschema:"Two-letter US state code (e.g. CA, NY)"`&#10;}</code></pre>

### 辅助功能

接下来，让我们加入我们的帮助功能，用于查询和格式化来自国家气象局的API数据：

<details class="mcp-en"><summary>英文对照</summary><p>Next, let's add our helper functions for querying and formatting the data from the National Weather Service API:</p></details>

*go*

<pre v-pre><code>func makeNWSRequest[T any](ctx context.Context, url string) (*T, error) {&#10;	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)&#10;	if err != nil {&#10;		return nil, fmt.Errorf("failed to create request: %w", err)&#10;	}&#10;&#10;	req.Header.Set("User-Agent", UserAgent)&#10;	req.Header.Set("Accept", "application/geo+json")&#10;&#10;	client := http.DefaultClient&#10;	resp, err := client.Do(req)&#10;	if err != nil {&#10;		return nil, fmt.Errorf("failed to make request to %s: %w", url, err)&#10;	}&#10;	defer resp.Body.Close()&#10;&#10;	if resp.StatusCode != http.StatusOK {&#10;		body, _ := io.ReadAll(resp.Body)&#10;		return nil, fmt.Errorf("HTTP error %d: %s", resp.StatusCode, string(body))&#10;	}&#10;&#10;	var result T&#10;	if err := json.NewDecoder(resp.Body).Decode(&amp;result); err != nil {&#10;		return nil, fmt.Errorf("failed to decode response: %w", err)&#10;	}&#10;&#10;	return &amp;result, nil&#10;}&#10;&#10;func formatAlert(alert AlertFeature) string {&#10;	props := alert.Properties&#10;	event := cmp.Or(props.Event, "Unknown")&#10;	areaDesc := cmp.Or(props.AreaDesc, "Unknown")&#10;	severity := cmp.Or(props.Severity, "Unknown")&#10;	description := cmp.Or(props.Description, "No description available")&#10;	instruction := cmp.Or(props.Instruction, "No specific instructions provided")&#10;&#10;	return fmt.Sprintf(`&#10;Event: %s&#10;Area: %s&#10;Severity: %s&#10;Description: %s&#10;Instructions: %s&#10;`, event, areaDesc, severity, description, instruction)&#10;}&#10;&#10;func formatPeriod(period ForecastPeriod) string {&#10;	return fmt.Sprintf(`&#10;%s:&#10;Temperature: %d°%s&#10;Wind: %s %s&#10;Forecast: %s&#10;`, period.Name, period.Temperature, period.TemperatureUnit,&#10;		period.WindSpeed, period.WindDirection, period.DetailedForecast)&#10;}</code></pre>

### 实现工具调用

工具执行理器负责实际执行每个工具的逻辑。 且道："我等再加一点，你这厮，怎肯这样?

<details class="mcp-en"><summary>英文对照</summary><p>The tool execution handler is responsible for actually executing the logic of each tool. Let's add it:</p></details>

*go*

<pre v-pre><code>func getForecast(ctx context.Context, req *mcp.CallToolRequest, input ForecastInput) (&#10;	*mcp.CallToolResult, any, error,&#10;) {&#10;	// Get points data&#10;	pointsURL := fmt.Sprintf("%s/points/%f,%f", NWSAPIBase, input.Latitude, input.Longitude)&#10;	pointsData, err := makeNWSRequest[PointsResponse](ctx, pointsURL)&#10;	if err != nil {&#10;		return &amp;mcp.CallToolResult{&#10;			Content: []mcp.Content{&#10;				&amp;mcp.TextContent{Text: "Unable to fetch forecast data for this location."},&#10;			},&#10;			IsError: true,&#10;		}, nil, nil&#10;	}&#10;&#10;	// Get forecast data&#10;	forecastURL := pointsData.Properties.Forecast&#10;	if forecastURL == "" {&#10;		return &amp;mcp.CallToolResult{&#10;			Content: []mcp.Content{&#10;				&amp;mcp.TextContent{Text: "Unable to fetch forecast URL."},&#10;			},&#10;			IsError: true,&#10;		}, nil, nil&#10;	}&#10;&#10;	forecastData, err := makeNWSRequest[ForecastResponse](ctx, forecastURL)&#10;	if err != nil {&#10;		return &amp;mcp.CallToolResult{&#10;			Content: []mcp.Content{&#10;				&amp;mcp.TextContent{Text: "Unable to fetch detailed forecast."},&#10;			},&#10;			IsError: true,&#10;		}, nil, nil&#10;	}&#10;&#10;	// Format the periods&#10;	periods := forecastData.Properties.Periods&#10;	if len(periods) == 0 {&#10;		return &amp;mcp.CallToolResult{&#10;			Content: []mcp.Content{&#10;				&amp;mcp.TextContent{Text: "No forecast periods available."},&#10;			},&#10;			IsError: true,&#10;		}, nil, nil&#10;	}&#10;&#10;	// Show next 5 periods&#10;	var forecasts []string&#10;	for i := range min(5, len(periods)) {&#10;		forecasts = append(forecasts, formatPeriod(periods[i]))&#10;	}&#10;&#10;	result := strings.Join(forecasts, "\n---\n")&#10;&#10;	return &amp;mcp.CallToolResult{&#10;		Content: []mcp.Content{&#10;			&amp;mcp.TextContent{Text: result},&#10;		},&#10;	}, nil, nil&#10;}&#10;&#10;func getAlerts(ctx context.Context, req *mcp.CallToolRequest, input AlertsInput) (&#10;	*mcp.CallToolResult, any, error,&#10;) {&#10;	// Build alerts URL&#10;	stateCode := strings.ToUpper(input.State)&#10;	alertsURL := fmt.Sprintf("%s/alerts/active/area/%s", NWSAPIBase, stateCode)&#10;&#10;	alertsData, err := makeNWSRequest[AlertsResponse](ctx, alertsURL)&#10;	if err != nil {&#10;		return &amp;mcp.CallToolResult{&#10;			Content: []mcp.Content{&#10;				&amp;mcp.TextContent{Text: "Unable to fetch alerts."},&#10;			},&#10;			IsError: true,&#10;		}, nil, nil&#10;	}&#10;&#10;	// Check if there are any alerts&#10;	if len(alertsData.Features) == 0 {&#10;		return &amp;mcp.CallToolResult{&#10;			Content: []mcp.Content{&#10;				&amp;mcp.TextContent{Text: "No active alerts for this state."},&#10;			},&#10;		}, nil, nil&#10;	}&#10;&#10;	// Format alerts&#10;	var alerts []string&#10;	for _, feature := range alertsData.Features {&#10;		alerts = append(alerts, formatAlert(feature))&#10;	}&#10;&#10;	result := strings.Join(alerts, "\n---\n")&#10;&#10;	return &amp;mcp.CallToolResult{&#10;		Content: []mcp.Content{&#10;			&amp;mcp.TextContent{Text: result},&#10;		},&#10;	}, nil, nil&#10;}</code></pre>

### 运行服务器

最后，执行主要功能来运行服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, implement the main function to run the server:</p></details>

*go*

<pre v-pre><code>func main() {&#10;	// Create MCP server&#10;	server := mcp.NewServer(&amp;mcp.Implementation{&#10;		Name:    "weather",&#10;		Version: "1.0.0",&#10;	}, nil)&#10;&#10;	// Add get_forecast tool&#10;	mcp.AddTool(server, &amp;mcp.Tool{&#10;		Name:        "get_forecast",&#10;		Description: "Get weather forecast for a location",&#10;	}, getForecast)&#10;&#10;	// Add get_alerts tool&#10;	mcp.AddTool(server, &amp;mcp.Tool{&#10;		Name:        "get_alerts",&#10;		Description: "Get weather alerts for a US state",&#10;	}, getAlerts)&#10;&#10;	// Run server on stdio transport&#10;	if err := server.Run(context.Background(), &amp;mcp.StdioTransport{}); err != nil {&#10;		log.Fatal(err)&#10;	}&#10;}</code></pre>

将您的服务器构建为：

<details class="mcp-en"><summary>英文对照</summary><p>Build your server with:</p></details>

*bash*

<pre v-pre><code>go build -o weather .</code></pre>

编译的二进制将载于 `./weather` .

<details class="mcp-en"><summary>英文对照</summary><p>The compiled binary will be in &#96;./weather&#96;.</p></details>

现在从一个已有的 MCP 主机测试你的服务器，Claude为桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now test your server from an existing MCP host, Claude for Desktop.</p></details>

## 用 Claude 桌面版测试服务器

首先，确保您安装了 Claude 桌面。 您可以在此安装最新版本。 如果你已经有Claude的桌面，请确保更新到最新的版本。

[参考链接](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>First, make sure you have Claude for Desktop installed. You can install the latest version here. If you already have Claude for Desktop, make sure it's updated to the latest version.</p></details>

我们需要配置 Claude 桌面，以选择您想要使用的服务器 MCP 。 要做到这一点，请在文本编辑器中打开您的 Claude 用于桌面 App配置 `~/Library/Application Support/Claude/claude_desktop_config.json` 。 如果文件不存在，请确定创建文件。

<details class="mcp-en"><summary>英文对照</summary><p>We'll need to configure Claude for Desktop for whichever MCP servers you want to use. To do this, open your Claude for Desktop App configuration at &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96; in a text editor. Make sure to create the file if it doesn't exist.</p></details>

例如，如果安装了 VS 代码：

[VS Code](https://code.visualstudio.com/)

<details class="mcp-en"><summary>英文对照</summary><p>For example, if you have VS Code installed:</p></details>

*bash Linux*

<pre v-pre><code>code ~/.config/Claude/claude_desktop_config.json</code></pre>

*bash macOS*

<pre v-pre><code>code ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

*powershell Windows*

<pre v-pre><code>code $env:AppData\Claude\claude_desktop_config.json</code></pre>

然后在 `mcpServers` 键中添加您的服务器。 MCP UI元素只有在至少一个服务器配置得当的情况下才会出现在Claude for Desktop中。

<details class="mcp-en"><summary>英文对照</summary><p>You'll then add your servers in the &#96;mcpServers&#96; key. The MCP UI elements will only show up in Claude for Desktop if at least one server is properly configured.</p></details>

这样的话，我们就会加入我们的单一气象服务器：

<details class="mcp-en"><summary>英文对照</summary><p>In this case, we'll add our single weather server like so:</p></details>

*json macOS/Linux*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "/ABSOLUTE/PATH/TO/PARENT/FOLDER/weather/weather"&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "weather": {&#10;      "command": "C:\\ABSOLUTE\\PATH\\TO\\PARENT\\FOLDER\\weather\\weather.exe"&#10;    }&#10;  }&#10;}</code></pre>

**说明**

确定您通过您的编译二进制的绝对路径。 您可以在 macOS/Linux 上运行 `pwd` 或 `cd` 从您的工程目录中运行 Windows Command Point 来获取此功能。 在Windows上，记住在JSON路径中使用双反鞭( `\\` )或前斜鞭( `/` )，并添加 `.exe` 扩展。

<details class="mcp-en"><summary>英文对照</summary><p>Make sure you pass in the absolute path to your compiled binary. You can get this by running &#96;pwd&#96; on macOS/Linux or &#96;cd&#96; on Windows Command Prompt from your project directory. On Windows, remember to use double backslashes (&#96;\\&#96;) or forward slashes (&#96;/&#96;) in the JSON path, and add the &#96;.exe&#96; extension.</p></details>

告诉 Claude 桌面：

<details class="mcp-en"><summary>英文对照</summary><p>This tells Claude for Desktop:</p></details>

1. 有一个名为 weather 的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>1. There's an MCP server named "weather"</p></details>

2. 通过运行指定的路径的编译二进制启动

<details class="mcp-en"><summary>英文对照</summary><p>2. Launch it by running the compiled binary at the specified path</p></details>

保存文件，并重新启动 Claude 用于桌面。

<details class="mcp-en"><summary>英文对照</summary><p>Save the file, and restart Claude for Desktop.</p></details>

### 使用命令进行测试

问Claude桌面上的问题 它应该将您 `weather` 服务器中的工具调用：

<details class="mcp-en"><summary>英文对照</summary><p>Ask Claude for Desktop these questions. It should call the tools in your &#96;weather&#96; server:</p></details>

- 萨克拉门托的天气如何?

<details class="mcp-en"><summary>英文对照</summary><p>- What's the weather in Sacramento?</p></details>

-德克萨斯州有什么天气警报?

<details class="mcp-en"><summary>英文对照</summary><p>- What are the active weather alerts in Texas?</p></details>

![示意图](/mcp-images/current-weather.png)

![示意图](/mcp-images/weather-alerts.png)

如果它不这样做，看麻烦解决。

[Troubleshooting](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server#troubleshooting)

<details class="mcp-en"><summary>英文对照</summary><p>If it doesn't, see Troubleshooting.</p></details>

**说明**

由於這是美國國家氣象服務，探询只會對美國各地有效。

<details class="mcp-en"><summary>英文对照</summary><p>Since this is the US National Weather service, the queries will only work for US locations.</p></details>

## 车盖下发生了什么

当你问：

<details class="mcp-en"><summary>英文对照</summary><p>When you ask a question:</p></details>

1. 客户把你的问题寄给Claude

<details class="mcp-en"><summary>英文对照</summary><p>1. The client sends your question to Claude</p></details>

2. Claude分析可用的工具并决定使用哪一种工具

<details class="mcp-en"><summary>英文对照</summary><p>2. Claude analyzes the available tools and decides which one(s) to use</p></details>

3. 客户端通过 MCP 服务器执行所选工具

<details class="mcp-en"><summary>英文对照</summary><p>3. The client executes the chosen tool(s) through the MCP server</p></details>

4. 结果发给Claude

<details class="mcp-en"><summary>英文对照</summary><p>4. The results are sent back to Claude</p></details>

5. Claude会提出自然语言的响应

<details class="mcp-en"><summary>英文对照</summary><p>5. Claude formulates a natural language response</p></details>

6. 反应会显示给你!

<details class="mcp-en"><summary>英文对照</summary><p>6. The response is displayed to you!</p></details>

## 排查问题

#### 桌面整合问题Claude

从 Claude 获取桌面日志

<details class="mcp-en"><summary>英文对照</summary><p>Getting logs from Claude for Desktop</p></details>

Claude.app记录与 MCP 有关，被写成在 `~/Library/Logs/Claude` (macOS)或 `~/.config/Claude/logs/` (Linux)中日志文件：

<details class="mcp-en"><summary>英文对照</summary><p>Claude.app logging related to MCP is written to log files in &#96;~/Library/Logs/Claude&#96; (macOS) or &#96;~/.config/Claude/logs/&#96; (Linux):</p></details>

- `mcp.log` 将包含关于 MCP 连接和连接故障的一般记录。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mcp.log&#96; will contain general logging about MCP connections and connection failures.</p></details>

- 命名为 `mcp-server-SERVERNAME.log` 的文件将包含命名服务器的stderr 输出。 Stdio服务器可能使用stderr来进行所有记录，因此这些文件并不局限于错误。

<details class="mcp-en"><summary>英文对照</summary><p>- Files named &#96;mcp-server-SERVERNAME.log&#96; will contain the stderr output from the named server. Stdio servers may use stderr for all their logging, so these files are not limited to errors.</p></details>

您可以运行以下命令以列出最近的日志，并随附任何新的日志：

<details class="mcp-en"><summary>英文对照</summary><p>You can run the following command to list recent logs and follow along with any new ones:</p></details>

*bash macOS*

<pre v-pre><code># Check Claude's logs for errors&#10;tail -n 20 -f ~/Library/Logs/Claude/mcp*.log</code></pre>

*bash Linux*

<pre v-pre><code># Check Claude's logs for errors&#10;tail -n 20 -f ~/.config/Claude/logs/mcp*.log</code></pre>

服务器未在Claude出现

<details class="mcp-en"><summary>英文对照</summary><p>Server not showing up in Claude</p></details>

1. 请检查 `claude_desktop_config.json` 文件语法

<details class="mcp-en"><summary>英文对照</summary><p>1. Check your &#96;claude_desktop_config.json&#96; file syntax</p></details>

2. 确定您的项目路径是绝对的，而不是相对的

<details class="mcp-en"><summary>英文对照</summary><p>2. Make sure the path to your project is absolute and not relative</p></details>

3. 完全恢复桌面 Claude 的功能

<details class="mcp-en"><summary>英文对照</summary><p>3. Restart Claude for Desktop completely</p></details>

**警告**

要正确重启 Claude 桌面，您必须完全退出应用程序：

<details class="mcp-en"><summary>英文对照</summary><p>To properly restart Claude for Desktop, you must fully quit the application:</p></details>

- Windows:右键单击系统托盘中的Claude图标(可能隐藏在"隐藏图标"菜单中)，并选择"退出"或"退出".

<details class="mcp-en"><summary>英文对照</summary><p>- Windows: Right-click the Claude icon in the system tray (which may be hidden in the "hidden icons" menu) and select "Quit" or "Exit".</p></details>

- macOS:使用Cmd QQ或从菜单栏中选择"退出Claude".

<details class="mcp-en"><summary>英文对照</summary><p>- macOS: Use Cmd+Q or select "Quit Claude" from the menu bar.</p></details>

- Linux:右键点击系统托盘中的Claude图标并选择"退出"，或从终端运行 `pkill -f claude-desktop` .

<details class="mcp-en"><summary>英文对照</summary><p>- Linux: Right-click the Claude icon in the system tray and select "Quit", or run &#96;pkill -f claude-desktop&#96; from a terminal.</p></details>

简单地关闭窗口不会完全退出应用程序，而您的 MCP 服务器配置更改将不会生效。

<details class="mcp-en"><summary>英文对照</summary><p>Simply closing the window does not fully quit the application, and your MCP server configuration changes will not take effect.</p></details>

工具调用失败

<details class="mcp-en"><summary>英文对照</summary><p>Tool calls failing silently</p></details>

如果Claude试图使用这些工具，但失败了：

<details class="mcp-en"><summary>英文对照</summary><p>If Claude attempts to use the tools but they fail:</p></details>

1. 检查 Claude 日志是否出错

<details class="mcp-en"><summary>英文对照</summary><p>1. Check Claude's logs for errors</p></details>

2. 校验您的服务器构建和运行没有出错

<details class="mcp-en"><summary>英文对照</summary><p>2. Verify your server builds and runs without errors</p></details>

3. 尝试重启 Claude 桌面

<details class="mcp-en"><summary>英文对照</summary><p>3. Try restarting Claude for Desktop</p></details>

这一切都行不通。 我该怎么办?

<details class="mcp-en"><summary>英文对照</summary><p>None of this is working. What do I do?</p></details>

请参考我们的调试指南，以更好的调试工具和更详细的指导。

[调试指南](/mcp/zh/docs/2026-07-28/tools/debugging)

<details class="mcp-en"><summary>英文对照</summary><p>Please refer to our debugging guide for better debugging tools and more detailed guidance.</p></details>

#### 天气 API 问题

错误：检索网格点数据失败

<details class="mcp-en"><summary>英文对照</summary><p>Error: Failed to retrieve grid point data</p></details>

这通常是指：

<details class="mcp-en"><summary>英文对照</summary><p>This usually means either:</p></details>

1. 坐标在美国以外

<details class="mcp-en"><summary>英文对照</summary><p>1. The coordinates are outside the US</p></details>

2. 核子系统API有问题

<details class="mcp-en"><summary>英文对照</summary><p>2. The NWS API is having issues</p></details>

3. 你被限制利率了

<details class="mcp-en"><summary>英文对照</summary><p>3. You're being rate limited</p></details>

修补：

<details class="mcp-en"><summary>英文对照</summary><p>Fix:</p></details>

- 校验你使用美国坐标

<details class="mcp-en"><summary>英文对照</summary><p>- Verify you're using US coordinates</p></details>

-在请求之间添加一个小的延迟

<details class="mcp-en"><summary>英文对照</summary><p>- Add a small delay between requests</p></details>

-请检查NWS API 状态页面

<details class="mcp-en"><summary>英文对照</summary><p>- Check the NWS API status page</p></details>

错误：没有活动提醒 \[STATE\]

<details class="mcp-en"><summary>英文对照</summary><p>Error: No active alerts for [STATE]</p></details>

这不是一个错误 -它只是表示没有当前的天气警报对于该状态。 尝试不同的状态或在恶劣天气中检查。

<details class="mcp-en"><summary>英文对照</summary><p>This isn't an error - it just means there are no current weather alerts for that state. Try a different state or check during severe weather.</p></details>

**说明**

更高级的故障排除，请查看我们的调试指南 MCP

[调试指南](/mcp/zh/docs/2026-07-28/tools/debugging)

<details class="mcp-en"><summary>英文对照</summary><p>For more advanced troubleshooting, check out our guide on Debugging MCP</p></details>

## 下一步

#### 建立客户端

[构建 MCP 客户端](/mcp/zh/docs/2026-07-28/develop/build-client)

学习如何构建可以连接到服务器的自己的 MCP 客户端

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to build your own MCP client that can connect to your server</p></details>

#### 示例服务器

[示例服务器](/mcp/zh/examples)

查看我们的官方 MCP 服务器和执行的画廊

<details class="mcp-en"><summary>英文对照</summary><p>Check out our gallery of official MCP servers and implementations</p></details>

#### 调试指南

[调试指南](/mcp/zh/docs/2026-07-28/tools/debugging)

学习如何有效调试 MCP 服务器和集成

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to effectively debug MCP servers and integrations</p></details>

#### 使用代理技能构建

[借助 Agent Skills 开发](/mcp/zh/docs/2026-07-28/develop/build-with-agent-skills)

使用代理技能通过服务器设计引导 AI 编码助理

<details class="mcp-en"><summary>英文对照</summary><p>Use agent skills to guide AI coding assistants through server design</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
