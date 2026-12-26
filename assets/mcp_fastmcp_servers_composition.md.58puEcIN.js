import{_ as t,o,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"组合服务器","description":"","frontmatter":{"title":"组合服务器","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/composition.md","filePath":"mcp/fastmcp/servers/composition.md"}'),s={name:"mcp/fastmcp/servers/composition.md"};function n(p,e,i,m,u,c){return o(),a("div",null,[...e[0]||(e[0]=[r(`<h1 id="组合服务器" tabindex="-1">组合服务器 <a class="header-anchor" href="#组合服务器" aria-label="Permalink to &quot;组合服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/composition.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/composition" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将多个服务器合并为一个服务器</p><details class="mcp-en"><summary>英文对照</summary><p>Combine multiple servers into one</p></details><p><strong>引入版本</strong>　2.2.0</p><p>随着应用程序的不断增长，你会想将其分成焦点服务器——一个用于天气，一个用于日历，一个用于管理员——并把它们合并成一个客户端连接的单一服务器。 即 <code>mount()</code> 所为。</p><details class="mcp-en"><summary>英文对照</summary><p>As your application grows, you&#39;ll want to split it into focused servers — one for weather, one for calendar, one for admin — and combine them into a single server that clients connect to. That&#39;s what <code>mount()</code> does.</p></details><p>当您挂载服务器时，它的所有工具、 资源和提示都会通过母程序可用。 连接是活的：在挂起后给孩子添加一个工具，并且通过父母立即可见。</p><details class="mcp-en"><summary>英文对照</summary><p>When you mount a server, all its tools, resources, and prompts become available through the parent. The connection is live: add a tool to the child after mounting, and it&#39;s immediately visible through the parent.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

weather = FastMCP(&quot;Weather&quot;)

@weather.tool
def get_forecast(city: str) -&gt; str:
    &quot;&quot;&quot;Get weather forecast for a city.&quot;&quot;&quot;
    return f&quot;Sunny in {city}&quot;

@weather.resource(&quot;data://cities&quot;)
def list_cities() -&gt; list[str]:
    &quot;&quot;&quot;List supported cities.&quot;&quot;&quot;
    return [&quot;London&quot;, &quot;Paris&quot;, &quot;Tokyo&quot;]

main = FastMCP(&quot;MainApp&quot;)
main.mount(weather)

# main now serves get_forecast and data://cities</code></pre><h2 id="正在挂载外部服务器" tabindex="-1">正在挂载外部服务器 <a class="header-anchor" href="#正在挂载外部服务器" aria-label="Permalink to &quot;正在挂载外部服务器&quot;">​</a></h2><p>挂载远程 HTTP 服务器或基于子进程 MCP 服务器使用 <code>create_proxy()</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Mount remote HTTP servers or subprocess-based MCP servers using <code>create_proxy()</code>:</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import FastMCP
from fastmcp.server import create_proxy

mcp = FastMCP(&quot;Orchestrator&quot;)

# Mount a remote HTTP server (URLs work directly)
mcp.mount(create_proxy(&quot;http://api.example.com/mcp&quot;), namespace=&quot;api&quot;)

# Mount local Python scripts (file paths work directly)
mcp.mount(create_proxy(Path(&quot;./my_server.py&quot;)), namespace=&quot;local&quot;)</code></pre><h3 id="正在挂载-npm-uvx-套件" tabindex="-1">正在挂载 npm/ uvx 套件 <a class="header-anchor" href="#正在挂载-npm-uvx-套件" aria-label="Permalink to &quot;正在挂载 npm/ uvx 套件&quot;">​</a></h3><p>npm 包或 Python 工具，请使用配置 dict 格式：</p><details class="mcp-en"><summary>英文对照</summary><p>For npm packages or Python tools, use the config dict format:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server import create_proxy

mcp = FastMCP(&quot;Orchestrator&quot;)

# Mount npm package via config
github_config = {
    &quot;mcpServers&quot;: {
        &quot;default&quot;: {
            &quot;command&quot;: &quot;npx&quot;,
            &quot;args&quot;: [&quot;-y&quot;, &quot;@modelcontextprotocol/server-github&quot;]
        }
    }
}
mcp.mount(create_proxy(github_config), namespace=&quot;github&quot;)

# Mount Python tool via config
sqlite_config = {
    &quot;mcpServers&quot;: {
        &quot;default&quot;: {
            &quot;command&quot;: &quot;uvx&quot;,
            &quot;args&quot;: [&quot;mcp-server-sqlite&quot;, &quot;--db&quot;, &quot;data.db&quot;]
        }
    }
}
mcp.mount(create_proxy(sqlite_config), namespace=&quot;db&quot;)</code></pre><p>或使用明确的传输类别：</p><details class="mcp-en"><summary>英文对照</summary><p>Or use explicit transport classes:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server import create_proxy
from fastmcp.client.transports import NpxStdioTransport, UvxStdioTransport

mcp = FastMCP(&quot;Orchestrator&quot;)

mcp.mount(
    create_proxy(NpxStdioTransport(package=&quot;@modelcontextprotocol/server-github&quot;)),
    namespace=&quot;github&quot;
)
mcp.mount(
    create_proxy(UvxStdioTransport(tool_name=&quot;mcp-server-sqlite&quot;, tool_args=[&quot;--db&quot;, &quot;data.db&quot;])),
    namespace=&quot;db&quot;
)</code></pre><p>高级配置，见代理配置。</p><details class="mcp-en"><summary>英文对照</summary><p>For advanced configuration, see Proxying.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/providers/proxy.html">MCP 代理提供方</a></p><h2 id="名称间隔" tabindex="-1">名称间隔 <a class="header-anchor" href="#名称间隔" aria-label="Permalink to &quot;名称间隔&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>在安装多个服务器时，使用命名空间来避免命名冲突：</p><details class="mcp-en"><summary>英文对照</summary><p>When mounting multiple servers, use namespaces to avoid naming conflicts:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

weather = FastMCP(&quot;Weather&quot;)
calendar = FastMCP(&quot;Calendar&quot;)

@weather.tool
def get_data() -&gt; str:
    return &quot;Weather data&quot;

@calendar.tool
def get_data() -&gt; str:
    return &quot;Calendar data&quot;

main = FastMCP(&quot;Main&quot;)
main.mount(weather, namespace=&quot;weather&quot;)
main.mount(calendar, namespace=&quot;calendar&quot;)

# Tools are now:
# - weather_get_data
# - calendar_get_data</code></pre><h3 id="命名间隔如何工作" tabindex="-1">命名间隔如何工作 <a class="header-anchor" href="#命名间隔如何工作" aria-label="Permalink to &quot;命名间隔如何工作&quot;">​</a></h3><table><tbody><tr><th>组件类型</th><th>无命名空间</th><th>与 <code>namespace=&quot;api&quot;</code> (中文(简体) ).</th></tr><tr><td>工具</td><td><code>my_tool</code></td><td><code>api_my_tool</code></td></tr><tr><td>提示模板</td><td><code>my_prompt</code></td><td><code>api_my_prompt</code></td></tr><tr><td>资源</td><td><code>data://info</code></td><td><code>data://api/info</code></td></tr><tr><td>模板</td><td><code>data://{id}</code></td><td><code>data://api/{id}</code></td></tr></tbody></table><p>命名间隔使用头罩下的变换。</p><details class="mcp-en"><summary>英文对照</summary><p>Namespacing uses transforms under the hood.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/transforms/transforms.html">转换机制概览</a></p><p>资源与模板URI没有 <code>://</code> ，例如 <code>urn:example:config</code> ，保持不变，可以使用其列出的识别符读取。 命名空间不会将这些URI与碰撞隔离;等效的识别器使用正常的提供者解析令。</p><details class="mcp-en"><summary>英文对照</summary><p>Resource and template URIs without <code>://</code>, such as <code>urn:example:config</code>, remain unchanged and can be read using their listed identifiers. Namespaces do not isolate these URIs from collisions; equal identifiers use the normal provider resolution order.</p></details><h2 id="动态组成" tabindex="-1">动态组成 <a class="header-anchor" href="#动态组成" aria-label="Permalink to &quot;动态组成&quot;">​</a></h2><p>因为 <code>mount()</code> 创建了活链接，在安装后可以将组件添加到儿童服务器中，并且它们会立即通过父母获得：</p><details class="mcp-en"><summary>英文对照</summary><p>Because <code>mount()</code> creates a live link, you can add components to a child server after mounting and they&#39;ll be immediately available through the parent:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

dynamic_server = FastMCP(&quot;Dynamic&quot;)

main = FastMCP(&quot;Main&quot;)
main.mount(dynamic_server, namespace=&quot;dynamic&quot;)

# Add a tool AFTER mounting - it&#39;s accessible through main
@dynamic_server.tool
def added_later() -&gt; str:
    return &quot;Added after mounting!&quot;</code></pre><h2 id="协议扩展" tabindex="-1">协议扩展 <a class="header-anchor" href="#协议扩展" aria-label="Permalink to &quot;协议扩展&quot;">​</a></h2><p><strong>引入版本</strong>　4.1.0</p><p>当您挂载本地 FastMCP 服务器时，它的供应商捆绑的扩展会跟随组件到父程序。 选择自动注册的扩展赋予了母公司能力和请求客户所需的方法。 配置一个明确在父端上的扩展名，用于选择所有挂载提供者的设置。</p><details class="mcp-en"><summary>英文对照</summary><p>When you mount a local FastMCP server, its provider-bundled extensions follow the components to the parent. Extensions that opt into automatic registration give the parent the capabilities and request methods its clients need. Configure an extension explicitly on the parent to choose its settings for all mounted providers.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/extensions.html">服务器扩展</a></p><p>组成在父程序启动前需要新扩展的提供者。 一旦延长生命周期开始，其他提供者就可以使用在根上已经注册的扩展。 启动规则也通过巢状的挂载和聚合来应用。</p><details class="mcp-en"><summary>英文对照</summary><p>Compose providers that need new extensions before the parent starts. Once extension lifespans have begun, additional providers can use extensions already registered on the root. The startup rules also apply through nested mounts and aggregates.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/extensions.html">服务器扩展</a></p><h2 id="标签过滤" tabindex="-1">标签过滤 <a class="header-anchor" href="#标签过滤" aria-label="Permalink to &quot;标签过滤&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>父服务器标签过滤器递归应用到挂载服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Parent server tag filters apply recursively to mounted servers:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

api_server = FastMCP(&quot;API&quot;)

@api_server.tool(tags={&quot;production&quot;})
def prod_endpoint() -&gt; str:
    return &quot;Production data&quot;

@api_server.tool(tags={&quot;development&quot;})
def dev_endpoint() -&gt; str:
    return &quot;Debug data&quot;

# Mount with production filter
prod_app = FastMCP(&quot;Production&quot;)
prod_app.mount(api_server, namespace=&quot;api&quot;)
prod_app.enable(tags={&quot;production&quot;}, only=True)

# Only prod_endpoint (namespaced as api_prod_endpoint) is visible</code></pre><h2 id="业绩考量" tabindex="-1">业绩考量 <a class="header-anchor" href="#业绩考量" aria-label="Permalink to &quot;业绩考量&quot;">​</a></h2><p>母机上像 <code>list_tools()</code> 这样的操作会受到所有挂载服务器性能的影响。 这一点尤其明显：</p><details class="mcp-en"><summary>英文对照</summary><p>Operations like <code>list_tools()</code> on the parent are affected by the performance of all mounted servers. This is particularly noticeable with:</p></details><p>-基于HTTP的挂载服务器(当地工具的300-400ms对1-2ms)</p><details class="mcp-en"><summary>英文对照</summary><p>- HTTP-based mounted servers (300-400ms vs 1-2ms for local tools)</p></details><p>- 初始化缓慢的挂载服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Mounted servers with slow initialization</p></details><p>- 深层的等级</p><details class="mcp-en"><summary>英文对照</summary><p>- Deep mounting hierarchies</p></details><p>如果低延迟至关重要，则考虑实施缓存战略或限制上升深度。</p><details class="mcp-en"><summary>英文对照</summary><p>If low latency is critical, consider implementing caching strategies or limiting mounting depth.</p></details><h2 id="自定义路由" tabindex="-1">自定义路由 <a class="header-anchor" href="#自定义路由" aria-label="Permalink to &quot;自定义路由&quot;">​</a></h2><p><strong>引入版本</strong>　2.4.0</p><p>自定义 HTTP 路由 <code>@server.custom_route()</code> 安装时也转发：</p><details class="mcp-en"><summary>英文对照</summary><p>Custom HTTP routes defined with <code>@server.custom_route()</code> are also forwarded when mounting:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from starlette.requests import Request
from starlette.responses import JSONResponse, Response

subserver = FastMCP(&quot;Sub&quot;)

@subserver.custom_route(&quot;/health&quot;, methods=[&quot;GET&quot;])
async def health_check(request: Request) -&gt; Response:
    return JSONResponse({&quot;status&quot;: &quot;ok&quot;})

main = FastMCP(&quot;Main&quot;)
main.mount(subserver, namespace=&quot;sub&quot;)

# /health is now accessible through main&#39;s HTTP app.
# Custom route paths are not namespaced by mount(namespace=...).</code></pre><h2 id="解决冲突" tabindex="-1">解决冲突 <a class="header-anchor" href="#解决冲突" aria-label="Permalink to &quot;解决冲突&quot;">​</a></h2><p><strong>引入版本</strong>　3.0.0</p><p>当安装多个相同命名空间(或无命名空间)的服务器时， FastMCP 询问所有挂载的供应商是否要求组件，并返回最高匹配版本。 如果两个未转录的组件(或两个等号版本)使用相同的标识符，则注册的提供者先胜。</p><details class="mcp-en"><summary>英文对照</summary><p>When mounting multiple servers with the same namespace (or no namespace), FastMCP queries all mounted providers for a requested component and returns the highest matching version. If two unversioned components (or two equal versions) use the same identifier, the provider registered first wins.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP

server_a = FastMCP(&quot;A&quot;)
server_b = FastMCP(&quot;B&quot;)

@server_a.tool
def shared_tool() -&gt; str:
    return &quot;From A&quot;

@server_b.tool
def shared_tool() -&gt; str:
    return &quot;From B&quot;

main = FastMCP(&quot;Main&quot;)
main.mount(server_a)
main.mount(server_b)

# shared_tool returns &quot;From A&quot; (first mounted, same unversioned key)</code></pre><p>一个服务器拒绝以同名软件持有一个版本化的和未变版的组件，但两个由没有命名空间组成的服务器可以。 FastMCP 上市者第一次看到混音时记录到警告。 列表中仅显示版本组件，而请求版本则缺少未版本的运行。 给挂载服务器一个命名空间，或两种组件版本，以避免它出现。</p><details class="mcp-en"><summary>英文对照</summary><p>One server refuses to hold a versioned and an unversioned component under the same name, but two servers composed without a namespace can. FastMCP logs a warning the first time a listing sees that mix. In that state the listing shows only the versioned component, while a request for a version it lacks runs the unversioned one. Give the mounted server a namespace, or version both components, to avoid it.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,88)])])}const h=t(s,[["render",n]]);export{l as __pageData,h as default};
