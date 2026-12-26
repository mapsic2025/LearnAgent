---
title: "FastMCP 服务器"
editLink: false
prev: false
next: false
outline: 2
---

# FastMCP 服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/server.mdx) · [中文站对照](https://fastmcp.cn/servers/server)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于构建 MCP 应用的核心服务器类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The core FastMCP server class for building MCP applications</p></details>

<p v-pre><code>FastMCP</code> 类是应用的核心，负责管理工具、资源和提示模板，与 MCP 客户端通信并协调服务器的整个生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>FastMCP</code> class is the central piece of every FastMCP application. It acts as the container for your tools, resources, and prompts, managing communication with MCP clients and orchestrating the entire server lifecycle.</p></details>

## 创建服务器

<p v-pre>最简单的服务只需一个名字，其他配置都有默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>At its simplest, a FastMCP server just needs a name. Everything else has sensible defaults.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")</code></pre>

<p v-pre><code>serverInfo.description</code> 简述服务器用途，便于客户端展示或选择服务器。使用说明则解释如何操作。两个字段都可单独设置，也可以一起设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A description summarizes your server's purpose in <code>serverInfo.description</code>, which clients can use when presenting or selecting servers. Instructions explain how to use the server. Set either or both explicitly:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP(&#10;    "DataAnalysis",&#10;    description="Analyze numerical datasets and compute summary statistics.",&#10;    instructions="Provides tools for analyzing numerical datasets. Start with get_summary() for an overview.",&#10;)</code></pre>

<p v-pre>初始化响应和服务发现响应都包含描述。描述和说明彼此独立，默认值均为 <code>None</code>。FastMCP 不从模块文档字符串推断它们。具体展示和使用方式由各客户端决定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The description is included in both initialization and server discovery responses. Descriptions and instructions are independent and default to <code>None</code>; FastMCP does not infer them from module docstrings. Each client decides how to display or use this metadata.</p></details>

## 组件

<p v-pre>FastMCP 服务器向客户端暴露三种类型的组件，每种组件在 MCP 协议中都起到不同的作用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP servers expose three types of components to clients, each serving a distinct role in the MCP protocol.</p></details>

<p v-pre>工具是客户为进行动作或访问外部系统而引用的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are functions that clients invoke to perform actions or access external systems.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;@mcp.tool&#10;def multiply(a: float, b: float) -&gt; float:&#10;    """Multiplies two numbers together."""&#10;    return a * b</code></pre>

<p v-pre>资源暴露了客户可以读取的数据——被动数据源而不是可援引的函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources expose data that clients can read — passive data sources rather than invocable functions.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;@mcp.resource("data://config")&#10;def get_config() -&gt; dict:&#10;    return {"theme": "dark", "version": "1.0"}</code></pre>

<p v-pre>提示是可重复使用的信息模板，用于指导LLM交互。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts are reusable message templates that guide LLM interactions.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;@mcp.prompt&#10;def analyze_data(data_points: list[float]) -&gt; str:&#10;    formatted_data = ", ".join(str(point) for point in data_points)&#10;    return f"Please analyze these data points: {formatted_data}"</code></pre>

<p v-pre>每种组件类型都有详细的文件：工具、资源(包括资源模板)和提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each component type has detailed documentation: Tools, Resources (including Resource Templates), and Prompts.</p></details>

[定义工具](/mcp/fastmcp/servers/tools) · [资源与资源模板](/mcp/fastmcp/servers/resources) · [提示模板](/mcp/fastmcp/servers/prompts)

## 运行服务器

<p v-pre>启动您的服务器，拨打 <code>mcp.run()</code> 。 <code>if __name__</code> 守护者确保与作为子进程启动您的服务器的 MCP 客户端的兼容性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your server by calling <code>mcp.run()</code>. The <code>if __name__</code> guard ensures compatibility with MCP clients that launch your server as a subprocess.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet a user by name."""&#10;    return f"Hello, {name}!"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

<p v-pre>FastMCP 支持几种传输方式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports several transports:</p></details>

<p v-pre>- STIO(默认):用于当地融合和CLI工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- STDIO (default): For local integrations and CLI tools</p></details>

<p v-pre>- HTTP:用于使用 Streamable HTTP 协议的网络服务</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTP: For web services using the Streamable HTTP protocol</p></details>

<p v-pre>- SSE:遗产网络传输(弃用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- SSE: Legacy web transport (deprecated)</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", host="127.0.0.1", port=9000)</code></pre>

<p v-pre>服务器也可以使用 FastMCP CLI 运行。 关于传输和部署的详情，请参见Running Your Server.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server can also be run using the FastMCP CLI. For detailed information on transports and deployment, see Running Your Server.</p></details>

[运行你的服务器](/mcp/fastmcp/deployment/running-server)

## 配置参考

<p v-pre><code>FastMCP</code> 构造器接受被组织成四类的参数：身份，组成，行为，以及存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>FastMCP</code> constructor accepts parameters organized into four categories: identity, composition, behavior, and storage.</p></details>

### 身份

<p v-pre>这些参数控制了您的服务器如何呈现给客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These parameters control how your server presents itself to clients.</p></details>

<p v-pre><code>ParamField body="name" type="str | None" default="None"</code></p>

<p v-pre>用于您服务器的可读名称，显示在客户端应用程序和日志中。 如果省略， FastMCP 生成随机名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A human-readable name for your server, shown in client applications and logs. If omitted, FastMCP generates a random name</p></details>

<p v-pre><code>ParamField body="instructions" type="str | None"</code></p>

<p v-pre>描述如何与此服务器交互。 客户端浮出这些指令，以帮助 LLM 理解服务器的目的和可用的功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Description of how to interact with this server. Clients surface these instructions to help LLMs understand the server's purpose and available functionality</p></details>

<p v-pre><code>ParamField body="description" type="str | None" default="None"</code></p>

<p v-pre>服务器目的概要，广告为 <code>serverInfo.description</code> . 此项不取代或供应 <code>instructions</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A summary of the server's purpose, advertised as <code>serverInfo.description</code>. This does not replace or supply <code>instructions</code></p></details>

<p v-pre><code>ParamField body="version" type="str | int | float | None"</code></p>

<p v-pre>服务器的版本字符串。 默认为 FastMCP 库版本(如果未提供)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Version string for your server. Defaults to the FastMCP library version if not provided</p></details>

<p v-pre><code>ParamField body="website_url" type="str | None"</code></p>

**引入版本**　2.13.0

<p v-pre>URL 访问网站，并获得更多关于您的服务器的信息。 在客户端应用程序中显示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URL to a website with more information about your server. Displayed in client applications</p></details>

<p v-pre><code>ParamField body="icons" type="list[Icon] | None"</code></p>

**引入版本**　2.13.0

<p v-pre>您服务器的图标表示列表。 详情请参见图标</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List of icon representations for your server. See Icons for details</p></details>

[图标](/mcp/fastmcp/servers/icons)

<p v-pre><code>ParamField body="experimental_capabilities" type="dict[str, dict[str, Any]] | None"</code></p>

**引入版本**　3.2.5

<p v-pre>任意实验能力在 MCP <code>initialize</code> 响应中发布广告。 使用此功能来声明遵循 MCP spec's <code>experimental</code> 字段的跨服务器互换公约或扩展草案。 键是能力名称;值是自由形式命令。 FastMCP 内置衍生能力( <code>tools</code> , <code>resources</code> 等)不受影响——这只包括 <code>capabilities.experimental</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Arbitrary experimental capabilities to advertise in the MCP <code>initialize</code> response. Use this to declare cross-server interop conventions or draft extensions that follow the MCP spec's <code>experimental</code> field. Keys are capability names; values are free-form dicts. FastMCP's built-in derived capabilities (<code>tools</code>, <code>resources</code>, etc.) are unaffected — this only populates <code>capabilities.experimental</code></p></details>

### 组成

<p v-pre>这些参数控制了您的服务器的构建内容——组件，中间软件，提供者，以及生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These parameters control what your server is built from — its components, middleware, providers, and lifecycle.</p></details>

<p v-pre><code>ParamField body="tools" type="Sequence[Tool | Callable] | None"</code></p>

<p v-pre>服务器上的注册工具。 <code>@mcp.tool</code> 装饰器的替代方案，用于程序化添加工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools to register on the server. An alternative to the <code>@mcp.tool</code> decorator when you need to add tools programmatically</p></details>

<p v-pre><code>ParamField body="auth" type="AuthProvider | None"</code></p>

<p v-pre>用于安全基于HTTP的传输的认证服务商。 查看配置的认证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication provider for securing HTTP-based transports. See Authentication for configuration</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

<p v-pre><code>ParamField body="middleware" type="Sequence[Middleware] | None"</code></p>

<p v-pre>截取和转换每条 MCP 消息的中枢软件通过服务器流出——双向请求，响应和通知。 用于交叉关注，如日志记录、错误处理和限制费率</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Middleware that intercepts and transforms every MCP message flowing through the server — requests, responses, and notifications in both directions. Use for cross-cutting concerns like logging, error handling, and rate limiting</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre><code>ParamField body="providers" type="Sequence[Provider] | None"</code></p>

<p v-pre>提供工具、资源和激励的供应商。 供应商在请求时被询问，以便服务于数据库、API或其他外部来源的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers that supply tools, resources, and prompts dynamically. Providers are queried at request time, so they can serve components from databases, APIs, or other external sources</p></details>

[组件提供方概览](/mcp/fastmcp/servers/providers/overview)

<p v-pre><code>ParamField body="transforms" type="Sequence[Transform] | None"</code></p>

**引入版本**　3.1.0

<p v-pre>服务器级转换以适用于所有组件。 变换修改工具、资源和提示如何向客户端呈现——例如，搜索变换用点播发现取代大目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-level transforms to apply to all components. Transforms modify how tools, resources, and prompts are presented to clients — for example, search transforms replace large catalogs with on-demand discovery</p></details>

[转换机制概览](/mcp/fastmcp/servers/transforms/transforms) · [工具搜索](/mcp/fastmcp/servers/transforms/tool-search)

<p v-pre><code>ParamField body="lifespan" type="Lifespan | LifespanCallable | None"</code></p>

<p v-pre>服务器级别设置和撕毁逻辑，在服务器开始和停止时运行。 使用生命周期可复合的生命周期</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-level setup and teardown logic that runs when the server starts and stops. See Lifespans for composable lifespans</p></details>

[生命周期](/mcp/fastmcp/servers/lifespan)

### 行为

<p v-pre>这些参数调谐服务器处理请求和与客户端的通信方式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These parameters tune how the server processes requests and communicates with clients.</p></details>

<p v-pre><code>ParamField body="on_duplicate" type='Literal["warn", "error", "replace", "ignore"]' default="warn"</code></p>

<p v-pre>如何处理重复的部件登记</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How to handle duplicate component registrations</p></details>

<p v-pre><code>ParamField body="strict_input_validation" type="bool" default="False"</code></p>

**引入版本**　2.13.0

<p v-pre>当 <code>False</code> (默认), FastMCP 使用 Pydantic 的灵活验证，强制兼容输入(如 <code>"10"</code> → <code>10</code> )用于内置参数。 当 <code>True</code> 时，在调用您的函数前，对照精确 JSON Schema 验证输入，拒绝类型不匹配。 详情请参见验证模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>False</code> (default), FastMCP uses Pydantic's flexible validation that coerces compatible inputs (e.g., <code>"10"</code> → <code>10</code> for int parameters). When <code>True</code>, validates inputs against the exact JSON Schema before calling your function, rejecting type mismatches. See Validation Modes for details</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

<p v-pre><code>ParamField body="mask_error_details" type="bool | None"</code></p>

<p v-pre><code>True</code> 时，将工具/资源回复中的内部错误细节替换为通用消息，以避免将执行细节泄露给客户端。 <code>FASTMCP_MASK_ERROR_DETAILS</code> 环境变量的默认值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When <code>True</code>, replaces internal error details in tool/resource responses with a generic message to avoid leaking implementation details to clients. Defaults to the <code>FASTMCP_MASK_ERROR_DETAILS</code> environment variable</p></details>

<p v-pre><code>ParamField body="list_page_size" type="int | None" default="None"</code></p>

**引入版本**　3.0.0

<p v-pre>列表操作的每页最大项目 ( <code>tools/list</code> , <code>resources/list</code> 等). 设定时必须是正整数。 <code>None</code> 当，所有结果都以单项响应返回。 详情请参见Pagination</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Maximum items per page for list operations (<code>tools/list</code>, <code>resources/list</code>, etc.). Must be a positive integer when set. When <code>None</code>, all results are returned in a single response. See Pagination for details</p></details>

[分页](/mcp/fastmcp/servers/pagination)

<p v-pre><code>ParamField body="tasks" type="bool | None" default="False"</code></p>

<p v-pre><code>@mcp.tool</code> 的参数 <code>task</code> 的服务器全默认值。 <code>True</code> 时，每个不设置 <code>task</code> 的工具本身都支持背景执行。 需要 <code>fastmcp-tasks</code> 软件包; 参见后台任务</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-wide default for the <code>task</code> argument of <code>@mcp.tool</code>. When <code>True</code>, every tool that doesn't set <code>task</code> itself supports background execution. Requires the <code>fastmcp-tasks</code> package; see Background Tasks</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre><code>ParamField body="client_log_level" type="LoggingLevel | None"</code></p>

**引入版本**　3.2.0

<p v-pre>发送到 MCP 客户端的邮件默认最小日志级别通过 <code>context.log()</code> . 设定时，此关卡以下的消息会被压制。 Handshake-era客户端可以使用 MCP <code>logging/setLevel</code> 请求来覆盖这个每会话;现代协议没有会话来维持这个关卡，因此其上的客户端在自己的日志处理器中通过关卡过滤。 <code>"debug"</code> 之一， <code>"info"</code> , <code>"notice"</code> , <code>"warning"</code> , <code>"error"</code> , <code>"critical"</code> , <code>"alert"</code> ，或 <code>"emergency"</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default minimum log level for messages sent to MCP clients via <code>context.log()</code>. When set, messages below this level are suppressed. Handshake-era clients can override this per-session using the MCP <code>logging/setLevel</code> request; the modern protocol has no session to hold that level, so clients on it filter by level in their own log handler instead. One of <code>"debug"</code>, <code>"info"</code>, <code>"notice"</code>, <code>"warning"</code>, <code>"error"</code>, <code>"critical"</code>, <code>"alert"</code>, or <code>"emergency"</code></p></details>

<p v-pre><code>ParamField body="dereference_schemas" type="bool" default="True"</code></p>

<p v-pre>自动调试 <code>$ref</code> 在JSON schemas中由复杂 Pydantic 模型生成的指针。 大多数客户端需要平面的计程器，没有 <code>$ref</code> ，因此这通常应该保持启用。 其内嵌式将非常大 <code>$defs</code> 保存的Schemas，只有根级 <code>$ref</code> 解决，如递归式的计数已经解决了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatically dereference <code>$ref</code> pointers in JSON schemas generated from complex Pydantic models. Most clients require flat schemas without <code>$ref</code>, so this should usually stay enabled. Schemas whose inlined form would be very large keep their <code>$defs</code>, with only a root-level <code>$ref</code> resolved, as recursive schemas already do.</p></details>

<p v-pre><code>ParamField body="resource_security" type="ResourceSecurity | None" default="DEFAULT_RESOURCE_SECURITY"</code></p>

<p v-pre>服务器全覆盖的模板资源路径安全政策，适用于每一个没有设置自身模板的模板 <code>security</code> . 默认拒绝 traversal，绝对路径，和参数值中的无效字节; <code>None</code> 禁用筛选。 参见路径安全</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-wide path-security policy for templated resources, applied to every template that doesn't set its own <code>security</code>. The default rejects traversal, absolute paths, and null bytes in parameter values; <code>None</code> disables screening. See Path Security</p></details>

[资源与资源模板](/mcp/fastmcp/servers/resources)

<p v-pre><code>ParamField body="request_state_security" type="RequestStateSecurity | None" default="None"</code></p>

<p v-pre>请求的签名策略声明多回合请求回声到服务器。 <code>None</code> 当，状态被封在一个每个进程键下，它为单一进程工作;部署几个复制件必须通过一个带有共享密钥的政策。 见多层部署</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Signing policy for the request state that multi-round-trip requests echo back to the server. When <code>None</code>, state is sealed under a per-process key, which works for a single process; deployments with several replicas must pass a policy with shared keys. See Multi-replica deployments</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

<p v-pre><code>ParamField body="cache_ttl" type="int | None" default="None"</code></p>

<p v-pre>多久，在秒内，客户端可能会将这个服务器的缓存回复视为新鲜( SEP - 2549). 设定时，提示统一适用于 <code>tools/list</code> , <code>prompts/list</code> , <code>resources/list</code> , <code>resources/templates/list</code> ，以及 <code>resources/read</code> . 客户必须选择缓存以兑现它——见反应缓存。 必须是正整数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>How long, in seconds, a client may treat this server's cacheable responses as fresh (SEP-2549). When set, the hint applies uniformly to <code>tools/list</code>, <code>prompts/list</code>, <code>resources/list</code>, <code>resources/templates/list</code>, and <code>resources/read</code>. Clients must opt into caching to honor it — see Response caching. Must be a positive integer</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

<p v-pre><code>ParamField body="cache_scope" type='Literal["public", "private"] | None' default="None"</code></p>

<p v-pre>缓存的响应是否可在授权上下文中共享( <code>"public"</code> )，或者仅在生成它时的内重用( <code>"private"</code> ，设定 <code>cache_ttl</code> 时的默认). 要求 <code>cache_ttl</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Whether a cached response may be shared across authorization contexts (<code>"public"</code>) or reused only within the one that produced it (<code>"private"</code>, the default when a <code>cache_ttl</code> is set). Requires <code>cache_ttl</code></p></details>

### 储存

<p v-pre><code>ParamField body="session_state_store" type="AsyncKeyValue | None"</code></p>

<p v-pre>持续保存在会话状态的按键值存储，该状态在请求中生存。 默认为内存商店。 为服务器重启的持久性提供自定义执行</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Persistent key-value store for session state that survives across requests. Defaults to an in-memory store. Provide a custom implementation for persistence across server restarts</p></details>

## 反应

**引入版本**　4.0.0

<p v-pre>其上市和资源读取变化缓慢的服务器可以告诉客户在再次获取回复之前，他们可以再使用多久( SEP - 2549). 在服务器上设置 <code>cache_ttl</code> (秒)，提示统一附在每一个可缓存的响应上—— <code>tools/list</code> , <code>prompts/list</code> , <code>resources/list</code> , <code>resources/templates/list</code> ，以及 <code>resources/read</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server whose listings and resource reads change slowly can tell clients how long they may reuse a response before fetching it again (SEP-2549). Set <code>cache_ttl</code> (seconds) on the server, and the hint is attached uniformly to every cacheable response — <code>tools/list</code>, <code>prompts/list</code>, <code>resources/list</code>, <code>resources/templates/list</code>, and <code>resources/read</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Weather", cache_ttl=300, cache_scope="public")&#10;&#10;@mcp.tool&#10;def forecast(city: str) -&gt; str:&#10;    return f"Sunny in {city}"</code></pre>

<p v-pre><code>cache_scope</code> 控制缓存响应是可以在授权背景( <code>"public"</code> )之间共享，还是在生成该响应的范畴( <code>"private"</code> ，设定TTL时的默认)内重复使用。 A <code>cache_scope</code> 没有 <code>cache_ttl</code> 在建筑中不能进行缓冲和抬高。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>cache_scope</code> controls whether a cached response may be shared across authorization contexts (<code>"public"</code>) or reused only within the one that produced it (<code>"private"</code>, the default when a TTL is set). A <code>cache_scope</code> without a <code>cache_ttl</code> does not enable caching and raises at construction.</p></details>

<p v-pre>个人资源读取可以通过返回一个带有明确 <code>ttl_ms</code> (以毫秒计) 和 <code>cache_scope</code> 字段的 <code>ResourceResult</code> 来覆盖服务器级别 <code>cache_ttl</code> (以秒计). Oindicent 字段独立继承服务器默认值。 一个资源处理器可以设置 <code>ttl_ms=0</code> ，以立即标出特定结果stale，或者提供自定义的TTL，即使服务器没有配置全局 <code>cache_ttl</code> . 这些是客户端新鲜度提示，不会禁用或影响服务器侧 <code>ResponseCachingMiddleware</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Individual resource reads can override the server-level <code>cache_ttl</code> (which is set in seconds) by returning a <code>ResourceResult</code> with explicit <code>ttl_ms</code> (in milliseconds) and <code>cache_scope</code> fields. Omitted fields inherit the server default independently. A resource handler can set <code>ttl_ms=0</code> to mark a specific result as immediately stale, or provide a custom TTL even if the server has no global <code>cache_ttl</code> configured. These are client freshness hints and do not disable or affect server-side <code>ResponseCachingMiddleware</code>.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.resources import ResourceResult&#10;&#10;mcp = FastMCP("DataServer", cache_ttl=3600)&#10;&#10;@mcp.resource("data://live-feed")&#10;def live_feed() -&gt; ResourceResult:&#10;    # Override server cache_ttl=3600 with per-read ttl_ms=0 (immediately stale)&#10;    return ResourceResult("live data", ttl_ms=0)</code></pre>

**警告**

<p v-pre><code>cache_scope="public"</code> 允许客户端缓存和代理在不同的用户之间共享响应。 永远不要使用 <code>"public"</code> 范围，用于用户特定，敏感或依赖会话的数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>cache_scope="public"</code> permits client caches and proxies to share responses across different users. Never use <code>"public"</code> scope for user-specific, sensitive, or session-dependent data.</p></details>

<p v-pre>提示本身是惰性的：一个客户端如果选择缓存并谈判现代协议，只能重复使用一个响应。 参见客户端响应缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The hint is inert on its own: a client only reuses a response if it opts into caching and negotiates the modern protocol. See Response caching for the client side.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

## 基于标签的过滤

**引入版本**　2.8.0

<p v-pre>标记让你对组件进行分类，并有选择地将其公开。 用于创建不同环境或用户类型对服务器的不同视图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tags let you categorize components and selectively expose them. This is useful for creating different views of your server for different environments or user types.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool(tags={"public", "utility"})&#10;def public_tool() -&gt; str:&#10;    return "This tool is public"&#10;&#10;@mcp.tool(tags={"internal", "admin"})&#10;def admin_tool() -&gt; str:&#10;    return "This tool is for admins only"</code></pre>

<p v-pre>过滤逻辑的作用如下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The filtering logic works as follows:</p></details>

<p v-pre>- 启用 <code>only=True</code> : 切换到允许列表模式——只有至少一个匹配标记的组件被公开</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Enable with <code>only=True</code>: Switches to allowlist mode — only components with at least one matching tag are exposed</p></details>

<p v-pre>- 禁用：隐藏带有任何匹配标签的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Disable: Components with any matching tag are hidden</p></details>

<p v-pre>- 优先：以后的调用会超过先前的调用，所以在 <code>enable</code> 之后调用 <code>disable</code> ，以排除于许可列表之外</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Precedence: Later calls override earlier ones, so call <code>disable</code> after <code>enable</code> to exclude from an allowlist</p></details>

**提示**

<p v-pre>要默认隐藏一个组件，请在服务器级别上以 <code>mcp.disable(names=&#123;"admin_tool"&#125;)</code> 禁用它。 这是默认而非保证——后 <code>enable()</code> 调用或每会的可见度规则可以使组件重回。 当某物永远不能到达时，让它未登记，或者用认证来守护它，而不是依赖可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To hide a component by default, disable it at the server level with <code>mcp.disable(names=&#123;"admin_tool"&#125;)</code>. This is a default rather than a guarantee — a later <code>enable()</code> call or a per-session visibility rule can bring the component back. When something must never be reachable, leave it unregistered or guard it with authentication instead of relying on visibility.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;# Only expose components tagged with "public"&#10;mcp = FastMCP()&#10;mcp.enable(tags={"public"}, only=True)&#10;&#10;# Hide components tagged as "internal" or "deprecated"&#10;mcp = FastMCP()&#10;mcp.disable(tags={"internal", "deprecated"})&#10;&#10;# Combine both: show admin tools but hide deprecated ones&#10;mcp = FastMCP()&#10;mcp.enable(tags={"admin"}, only=True).disable(tags={"deprecated"})</code></pre>

<p v-pre>这种过滤适用于所有组件类型(工具，资源，资源模板，以及提示)，并影响上市和访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This filtering applies to all component types (tools, resources, resource templates, and prompts) and affects both listing and access.</p></details>

## 自定义路由

<p v-pre>在使用HTTP传输运行时，可以使用 <code>@custom_route</code> 的装饰器，在您的 MCP 端点的同时添加自定义的网络路由。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When running with HTTP transport, you can add custom web routes alongside your MCP endpoint using the <code>@custom_route</code> decorator.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from starlette.requests import Request&#10;from starlette.responses import PlainTextResponse&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.custom_route("/health", methods=["GET"])&#10;async def health_check(request: Request) -&gt; PlainTextResponse:&#10;    return PlainTextResponse("OK")&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http")  # Health check at http://localhost:8000/health</code></pre>

<p v-pre>自定义的路径对健康检查，状态终点，以及简单的网络呼号都有用。 对于更复杂的网络应用，考虑将您的 MCP 服务器安装到一个 FastAPI 或 Starlette app中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom routes are useful for health checks, status endpoints, and simple webhooks. For more complex web applications, consider mounting your MCP server into a FastAPI or Starlette app.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
