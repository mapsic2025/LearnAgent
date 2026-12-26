---
title: "组合服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 组合服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/composition.mdx) · [中文站对照](https://fastmcp.cn/servers/composition)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将多个服务器合并为一个服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Combine multiple servers into one</p></details>

**引入版本**　2.2.0

<p v-pre>随着应用程序的不断增长，你会想将其分成焦点服务器——一个用于天气，一个用于日历，一个用于管理员——并把它们合并成一个客户端连接的单一服务器。 即 <code>mount()</code> 所为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>As your application grows, you'll want to split it into focused servers — one for weather, one for calendar, one for admin — and combine them into a single server that clients connect to. That's what <code>mount()</code> does.</p></details>

<p v-pre>当您挂载服务器时，它的所有工具、 资源和提示都会通过母程序可用。 连接是活的：在挂起后给孩子添加一个工具，并且通过父母立即可见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you mount a server, all its tools, resources, and prompts become available through the parent. The connection is live: add a tool to the child after mounting, and it's immediately visible through the parent.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;weather = FastMCP("Weather")&#10;&#10;@weather.tool&#10;def get_forecast(city: str) -&gt; str:&#10;    """Get weather forecast for a city."""&#10;    return f"Sunny in {city}"&#10;&#10;@weather.resource("data://cities")&#10;def list_cities() -&gt; list[str]:&#10;    """List supported cities."""&#10;    return ["London", "Paris", "Tokyo"]&#10;&#10;main = FastMCP("MainApp")&#10;main.mount(weather)&#10;&#10;# main now serves get_forecast and data://cities</code></pre>

## 正在挂载外部服务器

<p v-pre>挂载远程 HTTP 服务器或基于子进程 MCP 服务器使用 <code>create_proxy()</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mount remote HTTP servers or subprocess-based MCP servers using <code>create_proxy()</code>:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import FastMCP&#10;from fastmcp.server import create_proxy&#10;&#10;mcp = FastMCP("Orchestrator")&#10;&#10;# Mount a remote HTTP server (URLs work directly)&#10;mcp.mount(create_proxy("http://api.example.com/mcp"), namespace="api")&#10;&#10;# Mount local Python scripts (file paths work directly)&#10;mcp.mount(create_proxy(Path("./my_server.py")), namespace="local")</code></pre>

### 正在挂载 npm/ uvx 套件

<p v-pre>npm 包或 Python 工具，请使用配置 dict 格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For npm packages or Python tools, use the config dict format:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server import create_proxy&#10;&#10;mcp = FastMCP("Orchestrator")&#10;&#10;# Mount npm package via config&#10;github_config = {&#10;    "mcpServers": {&#10;        "default": {&#10;            "command": "npx",&#10;            "args": ["-y", "@modelcontextprotocol/server-github"]&#10;        }&#10;    }&#10;}&#10;mcp.mount(create_proxy(github_config), namespace="github")&#10;&#10;# Mount Python tool via config&#10;sqlite_config = {&#10;    "mcpServers": {&#10;        "default": {&#10;            "command": "uvx",&#10;            "args": ["mcp-server-sqlite", "--db", "data.db"]&#10;        }&#10;    }&#10;}&#10;mcp.mount(create_proxy(sqlite_config), namespace="db")</code></pre>

<p v-pre>或使用明确的传输类别：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or use explicit transport classes:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server import create_proxy&#10;from fastmcp.client.transports import NpxStdioTransport, UvxStdioTransport&#10;&#10;mcp = FastMCP("Orchestrator")&#10;&#10;mcp.mount(&#10;    create_proxy(NpxStdioTransport(package="@modelcontextprotocol/server-github")),&#10;    namespace="github"&#10;)&#10;mcp.mount(&#10;    create_proxy(UvxStdioTransport(tool_name="mcp-server-sqlite", tool_args=["--db", "data.db"])),&#10;    namespace="db"&#10;)</code></pre>

<p v-pre>高级配置，见代理配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced configuration, see Proxying.</p></details>

[MCP 代理提供方](/mcp/fastmcp/servers/providers/proxy)

## 名称间隔

**引入版本**　3.0.0

<p v-pre>在安装多个服务器时，使用命名空间来避免命名冲突：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When mounting multiple servers, use namespaces to avoid naming conflicts:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;weather = FastMCP("Weather")&#10;calendar = FastMCP("Calendar")&#10;&#10;@weather.tool&#10;def get_data() -&gt; str:&#10;    return "Weather data"&#10;&#10;@calendar.tool&#10;def get_data() -&gt; str:&#10;    return "Calendar data"&#10;&#10;main = FastMCP("Main")&#10;main.mount(weather, namespace="weather")&#10;main.mount(calendar, namespace="calendar")&#10;&#10;# Tools are now:&#10;# - weather_get_data&#10;# - calendar_get_data</code></pre>

### 命名间隔如何工作

<table v-pre><tbody><tr><th>组件类型</th><th>无命名空间</th><th>与 <code>namespace="api"</code> (中文(简体) ).</th></tr><tr><td>工具</td><td><code>my_tool</code></td><td><code>api_my_tool</code></td></tr><tr><td>提示模板</td><td><code>my_prompt</code></td><td><code>api_my_prompt</code></td></tr><tr><td>资源</td><td><code>data://info</code></td><td><code>data://api/info</code></td></tr><tr><td>模板</td><td><code>data://&#123;id&#125;</code></td><td><code>data://api/&#123;id&#125;</code></td></tr></tbody></table>

<p v-pre>命名间隔使用头罩下的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Namespacing uses transforms under the hood.</p></details>

[转换机制概览](/mcp/fastmcp/servers/transforms/transforms)

<p v-pre>资源与模板URI没有 <code>://</code> ，例如 <code>urn:example:config</code> ，保持不变，可以使用其列出的识别符读取。 命名空间不会将这些URI与碰撞隔离;等效的识别器使用正常的提供者解析令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource and template URIs without <code>://</code>, such as <code>urn:example:config</code>, remain unchanged and can be read using their listed identifiers. Namespaces do not isolate these URIs from collisions; equal identifiers use the normal provider resolution order.</p></details>

## 动态组成

<p v-pre>因为 <code>mount()</code> 创建了活链接，在安装后可以将组件添加到儿童服务器中，并且它们会立即通过父母获得：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because <code>mount()</code> creates a live link, you can add components to a child server after mounting and they'll be immediately available through the parent:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;dynamic_server = FastMCP("Dynamic")&#10;&#10;main = FastMCP("Main")&#10;main.mount(dynamic_server, namespace="dynamic")&#10;&#10;# Add a tool AFTER mounting - it's accessible through main&#10;@dynamic_server.tool&#10;def added_later() -&gt; str:&#10;    return "Added after mounting!"</code></pre>

## 协议扩展

**引入版本**　4.1.0

<p v-pre>当您挂载本地 FastMCP 服务器时，它的供应商捆绑的扩展会跟随组件到父程序。 选择自动注册的扩展赋予了母公司能力和请求客户所需的方法。 配置一个明确在父端上的扩展名，用于选择所有挂载提供者的设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you mount a local FastMCP server, its provider-bundled extensions follow the components to the parent. Extensions that opt into automatic registration give the parent the capabilities and request methods its clients need. Configure an extension explicitly on the parent to choose its settings for all mounted providers.</p></details>

[服务器扩展](/mcp/fastmcp/servers/extensions)

<p v-pre>组成在父程序启动前需要新扩展的提供者。 一旦延长生命周期开始，其他提供者就可以使用在根上已经注册的扩展。 启动规则也通过巢状的挂载和聚合来应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Compose providers that need new extensions before the parent starts. Once extension lifespans have begun, additional providers can use extensions already registered on the root. The startup rules also apply through nested mounts and aggregates.</p></details>

[服务器扩展](/mcp/fastmcp/servers/extensions)

## 标签过滤

**引入版本**　3.0.0

<p v-pre>父服务器标签过滤器递归应用到挂载服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parent server tag filters apply recursively to mounted servers:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;api_server = FastMCP("API")&#10;&#10;@api_server.tool(tags={"production"})&#10;def prod_endpoint() -&gt; str:&#10;    return "Production data"&#10;&#10;@api_server.tool(tags={"development"})&#10;def dev_endpoint() -&gt; str:&#10;    return "Debug data"&#10;&#10;# Mount with production filter&#10;prod_app = FastMCP("Production")&#10;prod_app.mount(api_server, namespace="api")&#10;prod_app.enable(tags={"production"}, only=True)&#10;&#10;# Only prod_endpoint (namespaced as api_prod_endpoint) is visible</code></pre>

## 业绩考量

<p v-pre>母机上像 <code>list_tools()</code> 这样的操作会受到所有挂载服务器性能的影响。 这一点尤其明显：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Operations like <code>list_tools()</code> on the parent are affected by the performance of all mounted servers. This is particularly noticeable with:</p></details>

<p v-pre>-基于HTTP的挂载服务器(当地工具的300-400ms对1-2ms)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTP-based mounted servers (300-400ms vs 1-2ms for local tools)</p></details>

<p v-pre>- 初始化缓慢的挂载服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Mounted servers with slow initialization</p></details>

<p v-pre>- 深层的等级</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deep mounting hierarchies</p></details>

<p v-pre>如果低延迟至关重要，则考虑实施缓存战略或限制上升深度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If low latency is critical, consider implementing caching strategies or limiting mounting depth.</p></details>

## 自定义路由

**引入版本**　2.4.0

<p v-pre>自定义 HTTP 路由 <code>@server.custom_route()</code> 安装时也转发：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom HTTP routes defined with <code>@server.custom_route()</code> are also forwarded when mounting:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from starlette.requests import Request&#10;from starlette.responses import JSONResponse, Response&#10;&#10;subserver = FastMCP("Sub")&#10;&#10;@subserver.custom_route("/health", methods=["GET"])&#10;async def health_check(request: Request) -&gt; Response:&#10;    return JSONResponse({"status": "ok"})&#10;&#10;main = FastMCP("Main")&#10;main.mount(subserver, namespace="sub")&#10;&#10;# /health is now accessible through main's HTTP app.&#10;# Custom route paths are not namespaced by mount(namespace=...).</code></pre>

## 解决冲突

**引入版本**　3.0.0

<p v-pre>当安装多个相同命名空间(或无命名空间)的服务器时， FastMCP 询问所有挂载的供应商是否要求组件，并返回最高匹配版本。 如果两个未转录的组件(或两个等号版本)使用相同的标识符，则注册的提供者先胜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When mounting multiple servers with the same namespace (or no namespace), FastMCP queries all mounted providers for a requested component and returns the highest matching version. If two unversioned components (or two equal versions) use the same identifier, the provider registered first wins.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;server_a = FastMCP("A")&#10;server_b = FastMCP("B")&#10;&#10;@server_a.tool&#10;def shared_tool() -&gt; str:&#10;    return "From A"&#10;&#10;@server_b.tool&#10;def shared_tool() -&gt; str:&#10;    return "From B"&#10;&#10;main = FastMCP("Main")&#10;main.mount(server_a)&#10;main.mount(server_b)&#10;&#10;# shared_tool returns "From A" (first mounted, same unversioned key)</code></pre>

<p v-pre>一个服务器拒绝以同名软件持有一个版本化的和未变版的组件，但两个由没有命名空间组成的服务器可以。 FastMCP 上市者第一次看到混音时记录到警告。 列表中仅显示版本组件，而请求版本则缺少未版本的运行。 给挂载服务器一个命名空间，或两种组件版本，以避免它出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One server refuses to hold a versioned and an unversioned component under the same name, but two servers composed without a namespace can. FastMCP logs a warning the first time a listing sees that mix. In that state the listing shows only the versioned component, while a request for a version it lacks runs the unversioned one. Give the mounted server a namespace, or version both components, to avoid it.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
