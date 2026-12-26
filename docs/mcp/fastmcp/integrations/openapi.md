---
title: "OpenAPI 集成"
editLink: false
prev: false
next: false
outline: 2
---

# OpenAPI 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/openapi.mdx) · [中文站对照](https://fastmcp.cn/integrations/openapi)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从任何 OpenAPI 规范生成 MCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate MCP servers from any OpenAPI specification</p></details>

**引入版本**　2.0.0

<p v-pre>FastMCP 可以从任意的 OpenAPI 规范自动生成一个 MCP 服务器，允许AI模型通过 MCP 协议与现有的API进行交互。 与其手工创建工具和资源，不如提供 OpenAPI spec, FastMCP 将API端点转换成适当的 MCP 组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP can automatically generate an MCP server from any OpenAPI specification, allowing AI models to interact with existing APIs through the MCP protocol. Instead of manually creating tools and resources, you provide an OpenAPI spec and FastMCP converts API endpoints into the appropriate MCP components.</p></details>

**说明**

<p v-pre>在引擎盖下， OpenAPI 集成使用OpenAPIProvider(v3.0.0+)从规范中源工具。 见供应商如何理解 FastMCP 源组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under the hood, OpenAPI integration uses OpenAPIProvider (v3.0.0+) to source tools from the specification. See Providers to understand how FastMCP sources components.</p></details>

[组件提供方概览](/mcp/fastmcp/servers/providers/overview)

**提示**

<p v-pre>从 OpenAPI 生成 MCP 服务器是用 FastMCP 开始的绝佳方法，但实际上LLMs在设计良好和设计精良的 MCP 服务器上比自动转换的 OpenAPI 服务器上能实现显著的更好性能。 对于具有许多终点和参数的复杂API来说，情况尤其如此。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generating MCP servers from OpenAPI is a great way to get started with FastMCP, but in practice LLMs achieve significantly better performance with well-designed and curated MCP servers than with auto-converted OpenAPI servers. This is especially true for complex APIs with many endpoints and parameters.</p></details>

<p v-pre>我们建议使用 FastAPI 集成用于靴子绑定和原型，而不是用于将你的API反射给LLM客户端。 详见该帖子停止将您的 REST APIS 转换为 MCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We recommend using the FastAPI integration for bootstrapping and prototyping, not for mirroring your API to LLM clients. See the post Stop Converting Your REST APIs to MCP for more details.</p></details>

[Stop Converting Your REST APIs to MCP](https://www.jlowin.dev/blog/stop-converting-rest-apis-to-mcp)

## 创建服务器

<p v-pre>要将一个 OpenAPI 规范转换为 MCP 服务器，请使用 <code>FastMCP.from_openapi()</code> 类方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To convert an OpenAPI specification to an MCP server, use the <code>FastMCP.from_openapi()</code> class method:</p></details>

`python server.py`

<pre v-pre><code>import httpx2&#10;from fastmcp import FastMCP&#10;&#10;# Create an HTTP client for your API&#10;client = httpx2.AsyncClient(base_url="https://api.example.com")&#10;&#10;# Load your OpenAPI spec&#10;spec = httpx2.get("https://api.example.com/openapi.json").json()&#10;&#10;# Create the MCP server&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    name="My API Server"&#10;)&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

<p v-pre>后世的例子称 <code>FastMCP.from_openapi()</code> 再利用 <code>spec</code> 和 <code>client</code> 从这个例子中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Later examples that call <code>FastMCP.from_openapi()</code> reuse <code>spec</code> and <code>client</code> from this example.</p></details>

### 身份认证

<p v-pre>如果您的 API 需要认证，请在 HTTP 客户端上配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your API requires authentication, configure it on the HTTP client:</p></details>

`python`

<pre v-pre><code>import httpx2&#10;from fastmcp import FastMCP&#10;&#10;# Bearer token authentication&#10;api_client = httpx2.AsyncClient(&#10;    base_url="https://api.example.com",&#10;    headers={"Authorization": "Bearer YOUR_TOKEN"}&#10;)&#10;&#10;# Create MCP server with authenticated client&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=api_client,&#10;)</code></pre>

### 超时

<p v-pre>生成的工具、资源和资源模板中的请求使用您通过 HTTP 客户端上配置的超时 <code>FastMCP.from_openapi()</code> 。 A <code>httpx2.AsyncClient</code> 默认时使用5秒超时处理网络不活动。 如果您的 API 需要更长的响应时间，在创建 MCP 服务器前配置客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requests from generated tools, resources, and resource templates use the timeout configured on the HTTP client you pass to <code>FastMCP.from_openapi()</code>. An <code>httpx2.AsyncClient</code> uses a five-second timeout for network inactivity by default. If your API takes longer to respond, configure the client before creating the MCP server:</p></details>

`python`

<pre v-pre><code>import httpx2&#10;from fastmcp import FastMCP&#10;&#10;api_client = httpx2.AsyncClient(&#10;    base_url="https://api.example.com",&#10;    timeout=30.0,&#10;)&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=api_client,&#10;)</code></pre>

<p v-pre>在 HTTP 客户端上使用 <code>timeout=None</code> 来禁用超时，或者使用 <code>httpx2.Timeout</code> 实例来配置连接，读，写入，以及池超时。 详情请参见HTTPX2超时指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>timeout=None</code> on the HTTP client to disable timeouts, or an <code>httpx2.Timeout</code> instance to configure connect, read, write, and pool timeouts separately. See the HTTPX2 timeout guide for details.</p></details>

[HTTPX2 timeout guide](https://pydantic.dev/docs/httpx2/advanced/timeouts/)

<p v-pre>如果您省略了 <code>client</code> 参数， FastMCP 将创建一个 HTTP 客户端，使用您 OpenAPI 规范中的第一个服务器 URL 进行30秒的超时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you omit the <code>client</code> argument, FastMCP creates an HTTP client with a 30-second timeout using the first server URL in your OpenAPI specification.</p></details>

### 成功的响应计划

<p v-pre>启用输出验证(默认)后，生成的工具接受所有已宣布成功响应的JSON计划。 例如，一个操作可以用HTTP 200返回一个已完成的报告，或者用HTTP 202返回一个工作标识，即使这些机构有不同的字段。 错误和 <code>default</code> 响应计划没有扩展工具的输出计划。 一项同样宣布身体不适成功的手术，如HTTP 204，没有输出计划，因为它可能在没有结构化内容的情况下返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With output validation enabled (the default), generated tools accept the JSON schemas of all declared successful responses. For example, an operation can return a completed report with HTTP 200 or a job identifier with HTTP 202, even when those bodies have different fields. Error and <code>default</code> response schemas do not broaden the tool's output schema. An operation that also declares a bodiless success, such as HTTP 204, has no output schema because it may return without structured content.</p></details>

<p v-pre>主要反应保持现有结果格式。 如果是一个对象，对象响应直接出现在 <code>structured_content</code> ;非对象替代使用一个 <code>&#123;"result": value&#125;</code> 的包件，同样存在于 <code>Client.call_tool(...).data</code> 中。 如果主响应是非对象的，所有结果都使用该包装和 <code>.data</code> 暴露了未包装的值。 <code>Client.call_tool(...).data</code> 水合每个对象响应自己的数据类，因此 <code>result.data.report_id</code> 继续工作HTTP 200响应， <code>result.data.job_id</code> 工作工作HTTP 202响应。 设置 <code>validate_output=False</code> 保留了主反应的现有行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The primary response keeps its existing result format. If it is an object, object responses appear directly in <code>structured_content</code>; non-object alternatives use a <code>&#123;"result": value&#125;</code> wrapper, also present in <code>Client.call_tool(...).data</code>. If the primary response is non-object, all results use that wrapper and <code>.data</code> exposes the unwrapped value. <code>Client.call_tool(...).data</code> hydrates each object response to its own dataclass, so <code>result.data.report_id</code> keeps working for the HTTP 200 response and <code>result.data.job_id</code> works for the HTTP 202 response. Setting <code>validate_output=False</code> retains the primary response's existing behavior.</p></details>

## 上游 HTTP 错误

<p v-pre>当 OpenAPI 请求收到非成功状态时， FastMCP 向 MCP 调用者报告状态和理由。 HTTP 429保留了速率限制消息，"由上游API限制的电流，请稍後重试". 如果您的 HTTP 客户端返回方向响应，错误包括它 <code>Location</code> 头。 重定向后继由HTTP客户端配置控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When an OpenAPI request receives a non-success status, FastMCP reports the status and reason to the MCP caller. HTTP 429 retains the rate-limit message, "Rate limited by upstream API, please retry later". If your HTTP client returns a redirect response, the error includes its <code>Location</code> header. Redirect following is controlled by the HTTP client configuration.</p></details>

<p v-pre>JSON错误机构作为JSON提供;HTML页面被省略，其他响应文本被限制在1000个字符，并带有一个调值标记。 这些细节通过生成的工具、资源和资源模板共享。 <code>FastMCP.from_openapi()</code> 配置 <code>mask_error_details=True</code> 当调用者不应看到上游错误细节时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JSON error bodies are rendered as JSON; HTML pages are omitted, and other response text is limited to 1,000 characters with a truncation marker. These details are shared by generated tools, resources, and resource templates. Configure <code>mask_error_details=True</code> on <code>FastMCP.from_openapi()</code> when callers should not see upstream error details.</p></details>

## 路线绘图

<p v-pre>默认情况下， FastMCP 将您 OpenAPI 规范中的每个端点转换成 MCP 工具。 这提供了一个简单，可预测的起点，确保了您API的所有功能能立即提供给绝大多数只支持 MCP 工具的LLM客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP converts every endpoint in your OpenAPI specification into an MCP Tool. This provides a simple, predictable starting point that ensures all your API's functionality is immediately available to the vast majority of LLM clients which only support MCP tools.</p></details>

<p v-pre>虽然这是对最大兼容性的实用默认，但您可以轻松地自定义这种行为。 内部， FastMCP 使用一个命令列表 <code>RouteMap</code> 对象来确定如何将 OpenAPI 路由映射到各种 MCP 个组件类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>While this is a pragmatic default for maximum compatibility, you can easily customize this behavior. Internally, FastMCP uses an ordered list of <code>RouteMap</code> objects to determine how to map OpenAPI routes to various MCP component types.</p></details>

<p v-pre>每 <code>RouteMap</code> 指定了方法，图案，标记的组合，以及相应的 MCP 组件类型。 每个 OpenAPI 路线按顺序与每个 <code>RouteMap</code> 对照检查，第一个匹配每个标准的路线用来确定其转换的 MCP 类型。 一个特殊类型 <code>EXCLUDE</code> ，可以完全用于排除 MCP 服务器的路由。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each <code>RouteMap</code> specifies a combination of methods, patterns, and tags, as well as a corresponding MCP component type. Each OpenAPI route is checked against each <code>RouteMap</code> in order, and the first one that matches every criterion is used to determine its converted MCP type. A special type, <code>EXCLUDE</code>, can be used to exclude routes from the MCP server entirely.</p></details>

<p v-pre>- 方法：HTTP方法可以匹配(例如： <code>["GET", "POST"]</code> 或 <code>"*"</code> 适用于所有人)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Methods: HTTP methods to match (e.g. <code>["GET", "POST"]</code> or <code>"*"</code> for all)</p></details>

<p v-pre>- 模式：Regex模式，以匹配路由路径(例如。 <code>r"^/users/.*"</code> 或 <code>r".*"</code> 适用于所有人)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Pattern: Regex pattern to match the route path (e.g. <code>r"^/users/.*"</code> or <code>r".*"</code> for all)</p></details>

<p v-pre>- 标记：必须全部存在的一套 OpenAPI 标记。 空集( <code>set()</code> ，默认)表示没有标记过滤，所以不管其标记如何，路由都匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tags: A set of OpenAPI tags that must all be present. An empty set (<code>set()</code>, the default) means no tag filtering, so the route matches regardless of its tags.</p></details>

<p v-pre>- MCP 类型：要创建的 MCP 组件类型 ( <code>TOOL</code> , <code>RESOURCE</code> , <code>RESOURCE_TEMPLATE</code> ，或 <code>EXCLUDE</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP type: What MCP component type to create (<code>TOOL</code>, <code>RESOURCE</code>, <code>RESOURCE_TEMPLATE</code>, or <code>EXCLUDE</code>)</p></details>

<p v-pre>- MCP 标签：一组自定义标签，用于添加从匹配路线创建的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP tags: A set of custom tags to add to components created from matching routes</p></details>

<p v-pre>以下为 FastMCP 的默认规则：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is FastMCP's default rule:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;DEFAULT_ROUTE_MAPPINGS = [&#10;    # All routes become tools&#10;    RouteMap(mcp_type=MCPType.TOOL),&#10;]</code></pre>

### 自定义路由映射

<p v-pre>在创建您的 FastMCP 服务器时，可以通过提供自己的 <code>RouteMap</code> 对象列表来自定义路由行为。 您的自定义地图在默认路由图之前处理，路径将被指定为第一个匹配的自定义图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When creating your FastMCP server, you can customize routing behavior by providing your own list of <code>RouteMap</code> objects. Your custom maps are processed before the default route maps, and routes will be assigned to the first matching custom map.</p></details>

<p v-pre>例如，在 FastMCP 2.8.0 之前，GET请求会自动映射到基于它们是否有路径参数的 <code>Resource</code> 和 <code>ResourceTemplate</code> 组件。(这完全是为了客户兼容性的原因而更改的。)您可以通过提供自定义路由图来恢复这种行为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, prior to FastMCP 2.8.0, GET requests were automatically mapped to <code>Resource</code> and <code>ResourceTemplate</code> components based on whether they had path parameters. (This was changed solely for client compatibility reasons.) You can restore this behavior by providing custom route maps:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;# Restore pre-2.8.0 semantic mapping&#10;semantic_maps = [&#10;    # GET requests with path parameters become ResourceTemplates&#10;    RouteMap(methods=["GET"], pattern=r".*\{.*\}.*", mcp_type=MCPType.RESOURCE_TEMPLATE),&#10;    # All other GET requests become Resources&#10;    RouteMap(methods=["GET"], pattern=r".*", mcp_type=MCPType.RESOURCE),&#10;]&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    route_maps=semantic_maps,&#10;)</code></pre>

<p v-pre>有了这些地图， <code>GET</code> 请求被以精密的方式处理，所有其他方法( <code>POST</code> , <code>PUT</code> 等)都会落入默认规则，成为 <code>Tool</code> s.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With these maps, <code>GET</code> requests are handled semantically, and all other methods (<code>POST</code>, <code>PUT</code>, etc.) will fall through to the default rule and become <code>Tool</code>s.</p></details>

<p v-pre>以下是一个更为完整的例子，它使用自定义路由图将 <code>/analytics/</code> 下的所有 <code>GET</code> 端点转换为工具，同时排除所有管理员端点和标记为"内部"的所有路由。 所有其他路线都将按默认规则处理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here is a more complete example that uses custom route maps to convert all <code>GET</code> endpoints under <code>/analytics/</code> to tools while excluding all admin endpoints and all routes tagged "internal". All other routes will be handled by the default rules:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    route_maps=[&#10;        # Analytics `GET` endpoints are tools&#10;        RouteMap(&#10;            methods=["GET"], &#10;            pattern=r"^/analytics/.*", &#10;            mcp_type=MCPType.TOOL,&#10;        ),&#10;&#10;        # Exclude all admin endpoints&#10;        RouteMap(&#10;            pattern=r"^/admin/.*", &#10;            mcp_type=MCPType.EXCLUDE,&#10;        ),&#10;&#10;        # Exclude all routes tagged "internal"&#10;        RouteMap(&#10;            tags={"internal"},&#10;            mcp_type=MCPType.EXCLUDE,&#10;        ),&#10;    ],&#10;)</code></pre>

**提示**

<p v-pre>默认的路由图总是在您的自定义地图之后应用，所以您不必为每一个可能的路由创建路由图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default route maps are always applied after your custom maps, so you do not have to create route maps for every possible route.</p></details>

### 不包括路线

<p v-pre>要从 MCP 服务器中排除路线，使用路线图将其指定为 <code>MCPType.EXCLUDE</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To exclude routes from the MCP server, use a route map to assign them to <code>MCPType.EXCLUDE</code>.</p></details>

<p v-pre>您可以使用此功能来清除敏感或内部的路径，具体针对：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can use this to remove sensitive or internal routes by targeting them specifically:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    route_maps=[&#10;        RouteMap(pattern=r"^/admin/.*", mcp_type=MCPType.EXCLUDE),&#10;        RouteMap(tags={"internal"}, mcp_type=MCPType.EXCLUDE),&#10;    ],&#10;)</code></pre>

<p v-pre>或者你可以使用一个包罗万象的规则排除所有你地图不能明确处理的东西：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or you can use a catch-all rule to exclude everything that your maps don't handle explicitly:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    route_maps=[&#10;        # custom mapping logic goes here&#10;        # ... your specific route maps ...&#10;        # exclude all remaining routes&#10;        RouteMap(mcp_type=MCPType.EXCLUDE),&#10;    ],&#10;)</code></pre>

**提示**

<p v-pre>使用全覆盖排除规则会阻止默认路线映射的应用，因为它会匹配所有剩余的路线。 如果您想要明确允许列出某些路径，这样做是有用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using a catch-all exclusion rule will prevent the default route mappings from being applied, since it will match every remaining route. This is useful if you want to explicitly allow-list certain routes.</p></details>

### 高级路线绘图

**引入版本**　2.5.0

<p v-pre>对于需要更复杂的逻辑的高级使用案例，可以提供 <code>route_map_fn</code> 调用。 应用路由映射逻辑后，每个匹配的路由及其指定 MCP 组件类型上都会调用此功能。 它可以选择返回不同的组件类型来覆盖所绘制的任务。 如果返回 <code>None</code> ，则使用指定类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced use cases that require more complex logic, you can provide a <code>route_map_fn</code> callable. After the route map logic is applied, this function is called on each matched route and its assigned MCP component type. It can optionally return a different component type to override the mapped assignment. If it returns <code>None</code>, the assigned type is used.</p></details>

<p v-pre>除了更精确地瞄准方法，规律，和标记，这个函数还可以访问任何额外的 OpenAPI 关于路由的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In addition to more precise targeting of methods, patterns, and tags, this function can access any additional OpenAPI metadata about the route.</p></details>

**提示**

<p v-pre><code>route_map_fn</code> 在所有路线上都叫来，甚至包括那些在您的定制地图中匹配 <code>MCPType.EXCLUDE</code> 的路线。 这让你有机会自定义绘图，甚至超越一个排除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>route_map_fn</code> is called on all routes, even those that matched <code>MCPType.EXCLUDE</code> in your custom maps. This gives you an opportunity to customize the mapping or even override an exclusion.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;from fastmcp.utilities.openapi import HTTPRoute&#10;&#10;def custom_route_mapper(route: HTTPRoute, mcp_type: MCPType) -&gt; MCPType | None:&#10;    """Advanced route type mapping."""&#10;    # Convert all admin routes to tools regardless of HTTP method&#10;    if "/admin/" in route.path:&#10;        return MCPType.TOOL&#10;&#10;    elif "internal" in route.tags:&#10;        return MCPType.EXCLUDE&#10;&#10;    # Convert user detail routes to templates even if they're POST&#10;    elif route.path.startswith("/users/") and route.method == "POST":&#10;        return MCPType.RESOURCE_TEMPLATE&#10;&#10;    # Use defaults for all other routes&#10;    return None&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    route_map_fn=custom_route_mapper,&#10;)</code></pre>

## 自定义

### 组件名称

**引入版本**　2.5.0

<p v-pre>FastMCP 根据 OpenAPI 规范自动生成 MCP 组件的名称。 默认情况下，它使用从您的 OpenAPI spec 中的 <code>operationId</code> ，最高为第一个双下划线 ( <code>__</code> ). 无 <code>operationId</code> 的路由使用它们的摘要，或者在没有摘要时使用HTTP的方法和路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically generates names for MCP components based on the OpenAPI specification. By default, it uses the <code>operationId</code> from your OpenAPI spec, up to the first double underscore (<code>__</code>). Routes without an <code>operationId</code> use their summary, or the HTTP method and path when there is no summary.</p></details>

<p v-pre>所有组件名称自动为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All component names are automatically:</p></details>

<p v-pre>- 粘结：空间和特殊字符转换为下划线或删除</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Slugified: Spaces and special characters are converted to underscores or removed</p></details>

<p v-pre>- 短线：最多可限制56个字符，以确保兼容性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Truncated: Limited to 56 characters maximum to ensure compatibility</p></details>

<p v-pre>- 独有：如果多个组件具有相同名称，则自动附加一个数字，使其具有独特性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Unique: If multiple components have the same name, a number is automatically appended to make them unique</p></details>

<p v-pre>若要对组件名称进行更多控制，您可以提供 <code>mcp_names</code> 字典，将 <code>operationId</code> 值映射到您想要的名称。 <code>operationId</code> 必须和 OpenAPI 字面上出现的完全一致。 所提供的名字将永远被打成哑巴和截断。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more control over component names, you can provide an <code>mcp_names</code> dictionary that maps <code>operationId</code> values to your desired names. The <code>operationId</code> must be exactly as it appears in the OpenAPI spec. The provided name will always be slugified and truncated.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    mcp_names={&#10;        "list_users__with_pagination": "user_list",&#10;        "create_user__admin_required": "create_user", &#10;        "get_user_details__admin_required": "user_detail",&#10;    }&#10;)</code></pre>

<p v-pre>在 <code>mcp_names</code> 中找不到的任何 <code>operationId</code> 都会使用默认策略(OperationId up to the first <code>__</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Any <code>operationId</code> not found in <code>mcp_names</code> will use the default strategy (operationId up to the first <code>__</code>).</p></details>

### 标记

**引入版本**　2.8.0

<p v-pre>FastMCP 提供了几种方法在您的 MCP 组件中添加标记，允许您分类和组织它们，以更好地发现和过滤。 标记从多个来源合并，在每个组件上创建最终的一组标记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides several ways to add tags to your MCP components, allowing you to categorize and organize them for better discoverability and filtering. Tags are combined from multiple sources to create the final set of tags on each component.</p></details>

#### 路由映射标记

<p v-pre>您可以在 <code>RouteMap</code> 中使用 <code>mcp_tags</code> 参数创建的特定路由的组件中添加自定义标记。 这些标记将应用于从匹配该特定路由图的路由中创建的所有组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can add custom tags to components created from specific routes using the <code>mcp_tags</code> parameter in <code>RouteMap</code>. These tags will be applied to all components created from routes that match that particular route map.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    route_maps=[&#10;        # Add custom tags to all POST endpoints&#10;        RouteMap(&#10;            methods=["POST"],&#10;            pattern=r".*",&#10;            mcp_type=MCPType.TOOL,&#10;            mcp_tags={"write-operation", "api-mutation"}&#10;        ),&#10;&#10;        # Add different tags to detail view endpoints&#10;        RouteMap(&#10;            methods=["GET"],&#10;            pattern=r".*\{.*\}.*",&#10;            mcp_type=MCPType.RESOURCE_TEMPLATE,&#10;            mcp_tags={"detail-view", "parameterized"}&#10;        ),&#10;&#10;        # Add tags to list endpoints&#10;        RouteMap(&#10;            methods=["GET"],&#10;            pattern=r".*",&#10;            mcp_type=MCPType.RESOURCE,&#10;            mcp_tags={"list-data", "collection"}&#10;        ),&#10;    ],&#10;)</code></pre>

#### 全局标记

<p v-pre>您可以在创建您的 MCP 服务器时，提供一个 <code>tags</code> 参数，从而在所有组件中添加标记。 这些全局标记将应用到您自 OpenAPI 规范创建的每个组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can add tags to all components by providing a <code>tags</code> parameter when creating your MCP server. These global tags will be applied to every component created from your OpenAPI specification.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    tags={"api-v2", "production", "external"}&#10;)</code></pre>

#### OpenAPI 客户端元中的标记

<p v-pre>FastMCP 自动包含组件元数据中来自您规范的 OpenAPI 标记。 这些标记通过 <code>meta.fastmcp.tags</code> 字段提供给 MCP 客户端，允许客户基于原 OpenAPI 标记过滤和组织组件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically includes OpenAPI tags from your specification in the component's metadata. These tags are available to MCP clients through the <code>meta.fastmcp.tags</code> field, allowing clients to filter and organize components based on the original OpenAPI tagging:</p></details>

`json`

<pre v-pre><code>{&#10;  "paths": {&#10;    "/users": {&#10;      "get": {&#10;        "tags": ["users", "public"],&#10;        "operationId": "list_users",&#10;        "summary": "List all users"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

`python`

<pre v-pre><code>async with client:&#10;    tools = await client.list_tools()&#10;    for tool in tools:&#10;        if tool.meta:&#10;            # OpenAPI tags are now available in fastmcp namespace!&#10;            fastmcp_meta = tool.meta.get('fastmcp', {})&#10;            openapi_tags = fastmcp_meta.get('tags', [])&#10;            if 'users' in openapi_tags:&#10;                print(f"Found user-related tool: {tool.name}")</code></pre>

<p v-pre>这使得客户根据他们最初的 OpenAPI 分类来理解和组织API端点变得容易。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This makes it easy for clients to understand and organize API endpoints based on their original OpenAPI categorization.</p></details>

### 高级自定义

**引入版本**　2.5.0

<p v-pre>默认情况下， FastMCP 利用 OpenAPI spec中的各种元数据创建 MCP 组件，如将 OpenAPI 描述纳入 MCP 组件描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP creates MCP components using a variety of metadata from the OpenAPI spec, such as incorporating the OpenAPI description into the MCP component description.</p></details>

<p v-pre>有时你可能想要以多种方式修改这些 MCP 组件，例如添加LLM特定指令或标记。 对于精细的定制，在创建 MCP 服务器时可以提供一个 <code>mcp_component_fn</code> . 每个 MCP 组件创建后，此功能被调用，并有机会在原位修改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>At times you may want to modify those MCP components in a variety of ways, such as adding LLM-specific instructions or tags. For fine-grained customization, you can provide a <code>mcp_component_fn</code> when creating the MCP server. After each MCP component has been created, this function is called on it and has the opportunity to modify it in-place.</p></details>

**提示**

<p v-pre>您的 <code>mcp_component_fn</code> 预计将修改组件的位置，而不是返回新的组件。 函数的结果被忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your <code>mcp_component_fn</code> is expected to modify the component in-place, not to return a new component. The result of the function is ignored.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import (&#10;    OpenAPITool,&#10;    OpenAPIResource,&#10;    OpenAPIResourceTemplate,&#10;)&#10;from fastmcp.utilities.openapi import HTTPRoute&#10;&#10;def customize_components(&#10;    route: HTTPRoute, &#10;    component: OpenAPITool | OpenAPIResource | OpenAPIResourceTemplate,&#10;) -&gt; None:&#10;    # Add custom tags to all components&#10;    component.tags.add("openapi")&#10;&#10;    # Customize based on component type&#10;    if isinstance(component, OpenAPITool):&#10;        component.description = f"🔧 {component.description} (via API)"&#10;&#10;    if isinstance(component, OpenAPIResource):&#10;        component.description = f"📊 {component.description}"&#10;        component.tags.add("data")&#10;&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    mcp_component_fn=customize_components,&#10;)</code></pre>

## 请求参数处理

<p v-pre>工具参数映射到操作所宣布的参数和请求体。 默认情况下， FastMCP 记录一个警告并删除任何其他参数。 启用严格的输入验证后，调用失败，错误地命名了未知参数和被接受的参数，没有发出请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool arguments map to the parameters and request body that the operation declares. By default, FastMCP logs a warning and drops any other arguments. With strict input validation enabled, the call fails instead, with an error naming the unknown arguments and the accepted ones, and no request is sent.</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre>例外是JSON请求体，其方案允许 <code>additionalProperties</code> ，例如 Pydantic 型号与 <code>extra="allow"</code> . 它的工具计划也允许额外的属性，任何不是被宣布的参数或体属性的参数都会作为体的附加字段，在两种模式中都发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The exception is a JSON request body whose schema allows <code>additionalProperties</code>, such as a Pydantic model with <code>extra="allow"</code>. Its tool schema allows additional properties too, and any argument that is not a declared parameter or body property is sent as an extra field of the body, in both modes.</p></details>

<p v-pre>操作所声明的页眉参数会占用工具调用供给的值。 否则，您在 HTTP 客户端上配置的头条会随每个请求一起发送，但 <code>Host</code> ，该 FastMCP 取自请求的 URL。 当 MCP 服务器运行于HTTP上时， FastMCP 也会从收到的 MCP 请求中转发头条。 只有 <code>Authorization</code> , <code>Cookie</code> , <code>Host</code> 等连接头， MCP 传输头( <code>Mcp-Session-Id</code> , <code>Mcp-Protocol-Version</code> ,......])被忽略，所以客户端发送的任何其他头，包括像 <code>X-Api-Key</code> 一样的自定义证书，都到达API. 转发头只填写发送请求尚未设置的页眉。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A header parameter that the operation declares takes the value the tool call supplies. Otherwise, headers you configure on the HTTP client are sent with each request, except <code>Host</code>, which FastMCP takes from the request URL. When the MCP server runs over HTTP, FastMCP also forwards headers from the incoming MCP request. Only <code>Authorization</code>, <code>Cookie</code>, connection headers such as <code>Host</code>, and MCP transport headers (<code>Mcp-Session-Id</code>, <code>Mcp-Protocol-Version</code>, ...) are left out, so any other header the client sends, including a custom credential like <code>X-Api-Key</code>, reaches the API. Forwarded headers only fill in headers that the outgoing request does not already set.</p></details>

<p v-pre>设置 <code>forward_client_headers</code> 在 <code>FastMCP.from_openapi</code> , <code>FastMCP.from_fastapi</code> 或 <code>OpenAPIProvider</code> 上缩小此： <code>False</code> 转发不包含客户端头，仅转发这些名列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>forward_client_headers</code> on <code>FastMCP.from_openapi</code>, <code>FastMCP.from_fastapi</code> or <code>OpenAPIProvider</code> to narrow this: <code>False</code> forwards no client headers, and a list of names forwards only those.</p></details>

`python`

<pre v-pre><code>mcp = FastMCP.from_openapi(&#10;    openapi_spec=spec,&#10;    client=client,&#10;    forward_client_headers=["X-Request-Id", "traceparent"],&#10;)</code></pre>

<p v-pre>所有这一切都适用于工具、资源和资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All of this applies to tools, resources, and resource templates.</p></details>

<p v-pre>FastMCP 按以下方式处理每个参数位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP handles each parameter location as follows.</p></details>

### 查询参数

<p v-pre>默认情况下， FastMCP 跳过其值为 <code>None</code> 的参数。 空字符串仍然作为空查询值发送，这对区分省略参数和明确空白参数的API有用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP skips parameters whose value is <code>None</code>. Empty strings are still sent as empty query values, which is useful for APIs that distinguish between an omitted parameter and an explicitly blank one.</p></details>

`python`

<pre v-pre><code># When calling this tool...&#10;await client.call_tool("search_products", {&#10;    "category": "electronics",  # ✅ Included&#10;    "min_price": 100,           # ✅ Included  &#10;    "max_price": None,          # ❌ Excluded&#10;    "brand": "",                # ✅ Included as an empty value&#10;})&#10;&#10;# The HTTP request will be: GET /products?category=electronics&amp;min_price=100&amp;brand=</code></pre>

<p v-pre>被宣布为对象的查询参数默认会将每个键作为单独的参数发送，对象cookie参数也一样。 FastMCP 拒绝一个对象的计程器没有列出的密钥的调用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A query parameter declared as an object sends each of its keys as a separate parameter by default, and so does an object cookie parameter. FastMCP rejects a call when a key that the object's schema doesn't list:</p></details>

<p v-pre>- 被计划禁止，与 <code>additionalProperties: false</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- is forbidden by the schema, with <code>additionalProperties: false</code></p></details>

<p v-pre>- 替换或重复操作中的另一个参数，或您在 HTTP 客户端上设置的查询参数或 cookie</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- would replace or repeat another parameter of the operation, or a query parameter or cookie you set on the HTTP client</p></details>

<p v-pre>将租户ID等值保留在调用者的手中，将其设定在HTTP客户端上，并用 <code>params</code> , <code>cookies</code> 或 <code>headers</code> ，而从您传递给 FastMCP 的规范中省略。 光谱宣布的参数或对象属性是调用者要设置的，它取代了客户端的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To keep a value such as a tenant ID out of callers' hands, set it with <code>params</code>, <code>cookies</code> or <code>headers</code> on the HTTP client, and leave it out of the spec you pass to FastMCP. A parameter or object property that the spec declares is the caller's to set, and it replaces the client's value.</p></details>

### 路径参数

<p v-pre>路径参数通常为REST APIs所要求。 FastMCP:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path parameters are typically required by REST APIs. FastMCP:</p></details>

<p v-pre>- 过滤出 <code>None</code> 值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Filters out <code>None</code> values</p></details>

<p v-pre>- 验证是否提供了所有所需的路径参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Validates that all required path parameters are provided</p></details>

<p v-pre>- 提出缺失所需参数的清晰错误</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Raises clear errors for missing required parameters</p></details>

<p v-pre>路径值不得包含 <code>.</code> 或 <code>..</code> 段，包括%-编码表单。 普通点名如 <code>report.json</code> 被接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Path values must not contain <code>.</code> or <code>..</code> segments, including percent-encoded forms. Ordinary dotted names such as <code>report.json</code> are accepted.</p></details>

<p v-pre>不得含有鞭打，编码或非编码。 许多服务器在路由之前解码 <code>%2F</code> ，因此 <code>1/admin</code> 的 <code>user_id</code> 可以达到 <code>/users/1/admin</code> ，一个端点你的光谱不会声明。 如果您的 API 需要斜线在路径值中，如 GitLab 工程路径，将 <code>allow_path_slashes=True</code> 传递至 <code>FastMCP.from_openapi</code> , <code>FastMCP.from_fastapi</code> 或 <code>OpenAPIProvider</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>They must not contain slashes either, encoded or not. Many servers decode <code>%2F</code> before routing, so a <code>user_id</code> of <code>1/admin</code> could reach <code>/users/1/admin</code>, an endpoint your spec doesn't declare. If your API needs slashes in path values, such as GitLab project paths, pass <code>allow_path_slashes=True</code> to <code>FastMCP.from_openapi</code>, <code>FastMCP.from_fastapi</code> or <code>OpenAPIProvider</code>.</p></details>

`python`

<pre v-pre><code># ✅ This works&#10;await client.call_tool("get_user", {"user_id": 123})&#10;&#10;# ❌ This raises: "Missing required path parameters: {'user_id'}"&#10;await client.call_tool("get_user", {"user_id": None})</code></pre>

### 矩阵参数

<p v-pre>FastMCP 根据 OpenAPI 规范处理数组参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP handles array parameters according to OpenAPI specifications:</p></details>

<p v-pre>- 查询阵列：基于 <code>style</code> 和 <code>explode</code> 的序列化。 省略时， <code>explode</code> 默认为 <code>True</code> 表示 <code>form</code> (默认查询样式)，其他样式则默认为 <code>False</code> . 与 <code>explode=False</code> , <code>form</code> 使用逗号， <code>pipeDelimited</code> 使用管道， <code>spaceDelimited</code> 使用空格。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Query arrays: Serialized based on <code>style</code> and <code>explode</code>. When omitted, <code>explode</code> defaults to <code>True</code> for <code>form</code> (the default query style) and <code>False</code> for other styles. With <code>explode=False</code>, <code>form</code> uses commas, <code>pipeDelimited</code> uses pipes, and <code>spaceDelimited</code> uses spaces.</p></details>

<p v-pre>- 路径数组：串行化为逗号分隔值 ( OpenAPI '简单' 样式)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path arrays: Serialized as comma-separated values (OpenAPI 'simple' style)</p></details>

`python`

<pre v-pre><code># Query array with style=form, explode=true (defaults)&#10;# ?tags=red&amp;tags=blue&amp;tags=green&#10;&#10;# Query array with style=form, explode=false&#10;# ?tags=red,blue,green&#10;&#10;# Path array (always comma-separated)&#10;# /items/red,blue,green</code></pre>

<p v-pre>OpenAPI 查询样式只定义一个级别值的编码。 当查询数组项目或查询对象属性本身是对象或数组时， FastMCP 发送的嵌入值与JSON一样，其将嵌入值编码为形式-urlencoded bodys. 斯卡拉物品和属性保持其常用的编码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAPI's query styles define encodings for one level of values only. When a query array item or a query object property is itself an object or array, FastMCP sends that nested value as JSON, the same way it encodes nested values in form-urlencoded bodies. Scalar items and properties keep their usual encoding.</p></details>

`python`

<pre v-pre><code># Object query parameter with style=deepObject, explode=true&#10;# {"filter": {"status": "open", "tags": ["a", "b"]}}&#10;# ?filter[status]=open&amp;filter[tags]=["a", "b"]  (before URL encoding)</code></pre>

### 页眉

<p v-pre>头标参数自动转换为字符串，并包含在HTTP请求中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Header parameters are automatically converted to strings and included in the HTTP request.</p></details>

### 饼干

<p v-pre>Cookie参数使用 OpenAPI <code>form</code> 样式，其中 <code>explode</code> 默认为 <code>true</code> . 爆炸的阵列重复参数名称，爆炸的物体发送每个属性一对。 与 <code>explode=false</code> ，数组与逗号结合，对象使用交替键/值对。 在这个非爆炸形式中，逗号、分号，和一个项目内部的等号都是百分号的，所以项目边界是明确的。 巢状阵列和对象被拒绝，因为形式式饼干只携带scalar值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cookie parameters use the OpenAPI <code>form</code> style, where <code>explode</code> defaults to <code>true</code>. Exploded arrays repeat the parameter name and exploded objects send one pair per property. With <code>explode=false</code>, arrays join with commas and objects use alternating key/value pairs. In that non-exploded form, commas, semicolons, and equals signs inside an item are percent-encoded so item boundaries stay unambiguous. Nested arrays and objects are rejected because form-style cookies carry only scalar values.</p></details>

`text`

<pre v-pre><code># Array cookie, explode omitted or true&#10;Cookie: tags=red; tags=blue&#10;&#10;# Array cookie, explode=false&#10;Cookie: tags=red,blue&#10;&#10;# Object cookie, explode=false&#10;Cookie: prefs=theme,dark</code></pre>

### 多部分请求体

<p v-pre>对于 <code>multipart/form-data</code> ，非空字符串数组每个元素使用一个表单字段。 调用工具与 <code>&#123;"tags": ["a", "b"]&#125;</code> 发送两个 <code>tags</code> 字段，所以后端读取重复字段接收 <code>["a", "b"]</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For <code>multipart/form-data</code>, non-empty string arrays use one form field per element. Calling a tool with <code>&#123;"tags": ["a", "b"]&#125;</code> sends two <code>tags</code> fields, so a backend reading repeated fields receives <code>["a", "b"]</code>.</p></details>

<p v-pre>当财产的 <code>encoding</code> 被省略或明确使用默认时，则适用： <code>style: form</code> , <code>explode: true</code> , <code>contentType: text/plain</code> , <code>allowReserved: false</code> ，没有自定义头。 现有的scalar字段和二进制文件部件保持它们的序列化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This applies when the property's <code>encoding</code> is omitted or explicitly uses the defaults: <code>style: form</code>, <code>explode: true</code>, <code>contentType: text/plain</code>, <code>allowReserved: false</code>, and no custom headers. Existing scalar fields and binary file parts keep their serialization.</p></details>

<p v-pre>对象属性作为JSON的一部分发送与 <code>Content-Type: application/json</code> ，或JSON <code>contentType</code> ，该属性的 <code>encoding</code> 声明。 非空的天体阵列使用每个天体一个同名的JSON部分。 属性的计数决定了这一点，所以一个用于一个数组对象属性的空数组被作为JSON的单部分发送 <code>[]</code> . An <code>encoding</code> 带有非JSON <code>contentType</code> 保留了场作为 Python 字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Object properties are sent as a JSON part with <code>Content-Type: application/json</code>, or the JSON <code>contentType</code> the property's <code>encoding</code> declares. Non-empty arrays of objects use one same-named JSON part per object. The property's schema decides this, so an empty array for an array-of-objects property is sent as the single JSON part <code>[]</code>. An <code>encoding</code> with a non-JSON <code>contentType</code> keeps the field as a Python string.</p></details>

<p v-pre>其他阵列作为单字段发送，持有列表的 Python 字符串表示。 覆盖其他空数组(sent as <code>[]</code> )，非字符串数组，以及其属性声明自定义编码如 <code>explode: false</code> ,JSON部分，或字符集覆盖的字符串数组。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Other arrays are sent as a single field holding the list's Python string representation. That covers other empty arrays (sent as <code>[]</code>), non-string arrays, and string arrays whose property declares a custom encoding such as <code>explode: false</code>, a JSON part, or a charset override.</p></details>

<p v-pre>如果后端依赖于 Python 非空字符串阵列的列表字符串，则将其修改为读取重复字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a backend depended on Python list strings for non-empty string arrays, adapt it to read repeated fields.</p></details>

### JSON 请求体

<p v-pre>字典中未命名属性的字典机构使用一个包含整个字典的工具参数。 用于一个词典计划，标题是 <code>Labels</code> ，将工具调用到 <code>&#123;"labels": &#123;"team": "infra"&#125;&#125;</code> 发送 <code>&#123;"team": "infra"&#125;</code> 给API的 无标题的Schemas使用参数名 <code>body</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dictionary bodies without named properties use one tool argument containing the entire dictionary. For a dictionary schema titled <code>Labels</code>, calling the tool with <code>&#123;"labels": &#123;"team": "infra"&#125;&#125;</code> sends <code>&#123;"team": "infra"&#125;</code> to the API. Schemas without a title use the argument name <code>body</code>.</p></details>

<p v-pre>当一个全身JSON schema接受 <code>null</code> ，通过 <code>&#123;"body": null&#125;</code> ，将JSON文件 <code>null</code> 与宣布的JSON Content-Type一起发送。 暗示一个可选的全身论证，不会发出请求的正文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a whole-body JSON schema accepts <code>null</code>, passing <code>&#123;"body": null&#125;</code> sends the JSON document <code>null</code> with the declared JSON Content-Type. Omitting an optional whole-body argument sends no request body.</p></details>

<p v-pre>如果一个整体参数共享一个带有路径，查询，头，或cookie参数的名称，HTTP参数会得到一个位置后缀。 例如，一个名为 <code>Values</code> 的阵列体和一个名为 <code>values</code> 的查询参数成为 <code>values</code> 和 <code>values__query</code> ;以 <code>&#123;"values": [1, 2], "values__query": "active"&#125;</code> 的调用发送 <code>[1, 2]</code> 作为正文，在URL中发送 <code>?values=active</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If a whole-body argument shares a name with a path, query, header, or cookie parameter, the HTTP parameter receives a location suffix. For example, an array body titled <code>Values</code> and a query parameter named <code>values</code> become <code>values</code> and <code>values__query</code>; calling with <code>&#123;"values": [1, 2], "values__query": "active"&#125;</code> sends <code>[1, 2]</code> as the body and <code>?values=active</code> in the URL.</p></details>

<p v-pre>对于被声明为 <code>application/json</code> 或 <code>+json</code> 的求消息体，通过字符串，数字，以及布尔作为它们的实际值。 FastMCP JSON-encode them并保留了已声明的内容-Type，包括媒体类型的参数。 自己不要用 JSON 编码字符串：通过 <code>"true"</code> 发送 JSON 字符串 <code>"true"</code> ，而通过 <code>True</code> 发送 JSON 布尔 <code>true</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For request bodies declared as <code>application/json</code> or a <code>+json</code> media type, pass strings, numbers, and booleans as their actual values. FastMCP JSON-encodes them and preserves the declared Content-Type, including media-type parameters. Do not JSON-encode a string yourself: passing <code>"true"</code> sends the JSON string <code>"true"</code>, while passing <code>True</code> sends the JSON boolean <code>true</code>.</p></details>

<p v-pre>早期版本甚至当计划宣布JSON时，也会将字符串体作为原始文本发送。 如果你通过预编码字符串来绕过这个行为，就去掉额外的编码。 被宣布为 <code>text/plain</code> 的消息体继续作为原始文本发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Earlier versions sent string bodies as raw text even when the schema declared JSON. If you worked around that behavior by pre-encoding a string, remove the extra encoding. Bodies declared as <code>text/plain</code> continue to be sent as raw text.</p></details>

### 由请求体组成

<p v-pre>一个请求体成为一组平坦的工具参数，这就是LLM工具调用API最可靠地填充的形状。 由 <code>allOf</code> 组成的Schemas首先解决，先解决于 <code>$ref</code> 成员，因此继承于母子计划中的字段与一个计划宣布的字段同时出现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A request body becomes a flat set of tool arguments, which is the shape LLM tool-calling APIs fill in most reliably. Schemas composed with <code>allOf</code> are resolved first, following <code>$ref</code> members, so fields inherited from a parent schema appear alongside the ones a schema declares itself.</p></details>

<p v-pre>使用 <code>discriminator</code> 的施母同样被平整。 FastMCP 合并了歧视者 <code>mapping</code> 中命名的每一个子类型中的字段，标记它们可选，并在歧视者自己描述中命名公认的值。 鉴于a <code>Pet</code> 歧视受害者 <code>petType</code> 并映射到 <code>Cat</code> 财务报告和已审计财务报表 <code>Dog</code> ，工具将歧视者加上使用下列变体的任意字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Schemas that use a <code>discriminator</code> are flattened the same way. FastMCP merges in the fields of every subtype named in the discriminator's <code>mapping</code>, marks them optional, and names the accepted values on the discriminator's own description. Given a <code>Pet</code> body discriminated by <code>petType</code> and mapped onto <code>Cat</code> and <code>Dog</code>, the tool takes the discriminator plus whichever fields that variant uses:</p></details>

`python`

<pre v-pre><code>await client.call_tool("create_pet", {&#10;    "petType": "cat",&#10;    "meowVolume": 11,&#10;})</code></pre>

<p v-pre>歧视者必须保留;每个变位字段都是可选的，因为只有一个变位适用于任何给定的调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The discriminator stays required; every variant field is optional, because only one variant applies to any given call.</p></details>

<p v-pre>而这可以用当地严格度来交易一个精确的模型 生成的schema允许任何变体字段的组合，因此发送 <code>packSize</code> 与 <code>petType: "cat"</code> 通过 FastMCP 的验证，被API本身拒绝，与任何其他HTTP客户端完全相同。 如果两个变体对同一领域声明不同，则声明与 <code>anyOf</code> 合并，这样两个变体的限制都没有被公示适用于这两个方面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This trades local strictness for a schema models complete accurately. The generated schema permits any combination of variant fields, so sending <code>packSize</code> with <code>petType: "cat"</code> passes FastMCP's validation and is rejected by the API itself, exactly as it would be for any other HTTP client. Where two variants declare the same field differently, the declarations are combined with <code>anyOf</code> so that neither variant's constraints are advertised as applying to both.</p></details>

## 响应处理

<p v-pre>一个工具会根据其身体返回一个成功的响应。 JSON机构成为结构化内容，与操作成功响应产生的输出计划进行验证。 文本机构( <code>text/*</code> ,XML,YAML)作为文本返回。 图像和音频作为图像和音频内容返回，其他任何二进制机构，如ZIP存档或PDF，作为嵌入式资源，拥有基础64的数据和响应的介质类型。 被作为 <code>application/octet-stream</code> 或没有 <code>Content-Type</code> 的消息体在有效UTF-8时作为文本返回，否则作为二进制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool returns a successful response according to its body. JSON bodies become structured content, validated against the output schema derived from the operation's success response. Text bodies (<code>text/*</code>, XML, YAML) are returned as text. Images and audio are returned as image and audio content, and any other binary body, such as a ZIP archive or PDF, as an embedded resource with base64 data and the response's media type. A body served as <code>application/octet-stream</code> or without a <code>Content-Type</code> is returned as text when it is valid UTF-8, and as binary otherwise.</p></details>

<p v-pre>只有成功响应全部宣布为 JSON 文档的操作，才能得到输出计划。 能够返回文件或文本的操作，无论是作为替代的媒体类型还是处于另一个成功状态，都不要，将JSON响应描述为 <code>type: string, format: binary</code> 的操作也不要，因为这个操作描述的是文件内容而不是JSON文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only operations whose success responses all declare a JSON document get an output schema. Operations that can return a file or text, whether as an alternative media type or under another success status, don't, and neither do operations that describe a JSON response as <code>type: string, format: binary</code>, since that describes file content rather than a JSON document.</p></details>

`python`

<pre v-pre><code>result = await client.call_tool("download_report", {"report_id": "q3"})&#10;# result.content[0] is an EmbeddedResource whose blob holds the base64-encoded file</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
