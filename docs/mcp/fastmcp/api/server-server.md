---
title: "fastmcp.server.server"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.server

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-server.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-server)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 为 MCP 服务器提供了更易用的接口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP - A more ergonomic interface for MCP servers.</p></details>

## 函数

### `default_lifespan`

`python`

<pre v-pre><code>default_lifespan(server: FastMCP[LifespanResultT]) -&gt; AsyncGenerator[Any, None]</code></pre>

<p v-pre>默认生命周期上下文管理器，不执行额外操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Default lifespan context manager that does nothing.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> : 服务器实例此生命周期正在管理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: The server instance this lifespan is managing</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 生命期的空词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- An empty dictionary as the lifespan result.</p></details>

### `create_proxy`

`python`

<pre v-pre><code>create_proxy(target: Client[ClientTransportT] | ClientTransport | FastMCP[Any] | SDKServer | AnyUrl | Path | MCPConfig | dict[str, Any] | str, **settings: Any) -&gt; FastMCPProxy</code></pre>

<p v-pre>为给定的目标创建一个 FastMCP 代理服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FastMCP proxy server for the given target.</p></details>

<p v-pre>这是创建代理服务器的建议方式。 对于下级控制，使用 <code>FastMCPProxy</code> 或 <code>ProxyProvider</code> 直接从 <code>fastmcp.server.providers.proxy</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the recommended way to create a proxy server. For lower-level control, use <code>FastMCPProxy</code> or <code>ProxyProvider</code> directly from <code>fastmcp.server.providers.proxy</code>.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>target</code> :代理机的后端给。 可以是( C):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>target</code>: The backend to proxy to. Can be\:</p></details>

<p v-pre>- 客户实例(连接或断开)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Client instance (connected or disconnected)</p></details>

<p v-pre>- 客户传输</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A ClientTransport</p></details>

<p v-pre>- A FastMCP 服务器实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A FastMCP server instance</p></details>

<p v-pre>- URL 字符串或 AnyUrl</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A URL string or AnyUrl</p></details>

<p v-pre>- 服务器脚本路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A Path to a server script</p></details>

<p v-pre>- 中共党员或独裁者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- An MCPConfig or dict</p></details>

<p v-pre>- <code>mode</code> :用于自动创建代理客户端(非客户目标)的协议时代谈判。 默认 ( <code>None</code> ) 后端 MIRORS前端连接的商谈时代每请求，所以整个链条说一个时代的端对端\: 现代前端达到现代后端(一个守护工具的 <code>InputRequiredResult</code> ( SEP -2322)圆形)，握手前端达到握手后端(服务器启动的采样/引申/根推前工作). 通过一个明确模式(例如： <code>"auto"</code> 或版本字符串)，无论前方，都可以将后端时代钉上;这可以覆盖镜像，当后端只说一个时代时是合适的。 当 <code>target</code> 已经是一个 <code>Client</code> (它带有自己的模式)时被忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mode</code>: Protocol-era negotiation for auto-created proxy clients (a non-Client target). By default (<code>None</code>) the backend MIRRORS the front connection's negotiated era per request, so the whole chain speaks one era end-to-end\: a modern front reaches a modern backend (a guard tool's <code>InputRequiredResult</code> (SEP-2322) round-trips) and a handshake front reaches a handshake backend (server-initiated sampling / elicitation / roots push-forwarding works). Pass an explicit mode (e.g. <code>"auto"</code> or a version string) to pin the backend era regardless of the front; this overrides mirroring and is appropriate when the backend only speaks one era. Ignored when <code>target</code> is already a <code>Client</code> (which carries its own mode).</p></details>

<p v-pre>- <code>settings</code> :其他设置传递给 FastMCPProxy(名称等)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>settings</code>: Additional settings passed to FastMCPProxy (name, etc.)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- FastMCPProxy服务器，它能代理目标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A FastMCPProxy server that proxies to the target.</p></details>

## 类

### `StateValue`

<p v-pre>存储上下文状态值的包装器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrapper for stored context state values.</p></details>

### `FastMCP`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `name`

`python`

<pre v-pre><code>name(self) -&gt; str</code></pre>

#### `instructions`

`python`

<pre v-pre><code>instructions(self) -&gt; str | None</code></pre>

`python`

<pre v-pre><code>instructions(self, value: str | None) -&gt; None</code></pre>

#### `version`

`python`

<pre v-pre><code>version(self) -&gt; str | None</code></pre>

#### `website_url`

`python`

<pre v-pre><code>website_url(self) -&gt; str | None</code></pre>

#### `icons`

`python`

<pre v-pre><code>icons(self) -&gt; list[mcp_types.Icon]</code></pre>

#### `local_provider`

`python`

<pre v-pre><code>local_provider(self) -&gt; LocalProvider</code></pre>

<p v-pre>服务器的本地供应商，它直接存储注册的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server's local provider, which stores directly-registered components.</p></details>

<p v-pre>使用此选项删除组件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this to remove components:</p></details>

<p v-pre>mcp.local_professor.remove_tool("my_tool")mcp.local_professor.remove_resource("data://info")mcp.local_professor.remove_prompt("my_prompt") 互联网档案馆的存檔，存档日期2014-03-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp.local_provider.remove_tool("my_tool") mcp.local_provider.remove_resource("data://info") mcp.local_provider.remove_prompt("my_prompt")</p></details>

#### `add_middleware`

`python`

<pre v-pre><code>add_middleware(self, middleware: Middleware) -&gt; None</code></pre>

#### `required_extensions`

`python`

<pre v-pre><code>required_extensions(self) -&gt; Sequence[ServerExtension]</code></pre>

<p v-pre>包装的扩展和可自动注册的配装登记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bundled extensions and auto-registerable registrations for composition.</p></details>

#### `add_provider`

`python`

<pre v-pre><code>add_provider(self, provider: Provider) -&gt; None</code></pre>

<p v-pre>添加动态工具、资源和提示的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a provider for dynamic tools, resources, and prompts.</p></details>

<p v-pre>供应商按登记顺序被查询。 首个回归非无结果的提供者获胜。 静态部件(通过装饰器注册)总是优先于供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Providers are queried in registration order. The first provider to return a non-None result wins. Static components (registered via decorators) always take precedence over providers.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>provider</code> :能动态提供组件的提供方实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>provider</code>: A Provider instance that will provide components dynamically.</p></details>

<p v-pre>- <code>namespace</code> :可选名称空间前缀。 设定时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>namespace</code>: Optional namespace prefix. When set\:</p></details>

<p v-pre>- 工具成为“ namespace_tooltelname”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tools become "namespace_toolname"</p></details>

<p v-pre>- 资源成为“protocol\://namespace/path”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resources become "protocol\://namespace/path"</p></details>

<p v-pre>- 提示成为“ 命名空间_ 即时名 ”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompts become "namespace_promptname"</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果添加提供者将创建一个组成周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If adding the provider would create a composition cycle.</p></details>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>获得符合任务要求的组件，并应用服务器级的转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get task-eligible components with server-level transforms applied.</p></details>

<p v-pre>聚合 Provider.get_tasks () 聚合提供者的组件并应用此服务器的变换;此覆盖添加了注入的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AggregateProvider.get_tasks() aggregates the providers' components and applies this server's transforms; this override adds injected tools.</p></details>

#### `add_transform`

`python`

<pre v-pre><code>add_transform(self, transform: Transform) -&gt; None</code></pre>

<p v-pre>添加服务器级的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a server-level transform.</p></details>

<p v-pre>服务器级的转换在所有提供者汇总后应用。 它们改变工具、资源，并促使所有供应商采取行动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-level transforms are applied after all providers are aggregated. They transform tools, resources, and prompts from ALL providers.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transform</code> :要加的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transform</code>: The transform to add.</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self) -&gt; Sequence[Tool]</code></pre>

<p v-pre>从提供者列出所有已启用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all enabled tools from providers.</p></details>

<p v-pre>覆盖 professor.list_tools () 添加启用过滤、认证过滤和中间软件执行。 返回所有版本(不调试)。 协议处理器脱发 MCP 线条格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.list_tools() to add enabled filtering, auth filtering, and middleware execution. Returns all versions (no deduplication). Protocol handlers deduplicate for MCP wire format.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, version: VersionSpec | None = None) -&gt; Tool | None</code></pre>

<p v-pre>获得一个名称工具，过滤已禁用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a tool by name, filtering disabled tools.</p></details>

<p v-pre>在所有变换(包括会话级)应用后，覆盖 professor.get_tool() 过滤已禁用的工具。 这确保会话转换可以覆盖提供者级的禁用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.get_tool() to filter disabled tools after all transforms (including session-level) have been applied. This ensures session transforms can override provider-level disables.</p></details>

<p v-pre>当最高版本被禁用或未经授权，且没有要求明确版本时，倒回到既允许又授权的最高版本，与列表方法暴露的内容相匹配。 当一个挂载的服务器没有命名空间时，它具有相同的身份，只有第一个身份被隐藏，则显示的答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the highest version is disabled or unauthorized and no explicit version was requested, falls back to the highest version that is both enabled and authorized, matching what the list methods expose. When a server mounted without a namespace holds the same identity and only the first one is hidden, the shown one answers.</p></details>

<p v-pre><code>ToolInjectionMiddleware</code> 工具优先于同名的提供者工具。 单用名称来配对，因此一个请求的版本被忽略，并且它受自己的 <code>auth</code> 检查，但不进行变形或可见度。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A tool from <code>ToolInjectionMiddleware</code> takes precedence over a provider tool with the same name. It is matched by name alone, so a requested version is ignored, and it is subject to its own <code>auth</code> check but not to transforms or visibility.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The tool name.</p></details>

<p v-pre>- <code>version</code> :版本过滤器(无人返回最高版本).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Version filter (None returns highest version).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 找到、启用和授权的工具，无其他工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The tool if found, enabled, and authorized, None otherwise.</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self) -&gt; Sequence[Resource]</code></pre>

<p v-pre>列出所有来自提供者的启用资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all enabled resources from providers.</p></details>

<p v-pre>覆盖 professor.list_resources () 添加可见度过滤，认证过滤，以及中间软件执行。 返回所有版本(不调试)。 协议处理器脱发 MCP 线条格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.list_resources() to add visibility filtering, auth filtering, and middleware execution. Returns all versions (no deduplication). Protocol handlers deduplicate for MCP wire format.</p></details>

#### `get_resource`

`python`

<pre v-pre><code>get_resource(self, uri: str, version: VersionSpec | None = None) -&gt; Resource | None</code></pre>

<p v-pre>通过 URI 获取资源，过滤已禁用的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a resource by URI, filtering disabled resources.</p></details>

<p v-pre>在所有变换(包括会话级别)应用后，覆盖 professor.get_resource() 添加可见度过滤功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.get_resource() to add visibility filtering after all transforms (including session-level) have been applied.</p></details>

<p v-pre>当最高版本被禁用或未经授权，且没有要求明确版本时，倒回到既允许又授权的最高版本，与列表方法暴露的内容相匹配。 当一个挂载的服务器没有命名空间时，它具有相同的身份，只有第一个身份被隐藏，则显示的答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the highest version is disabled or unauthorized and no explicit version was requested, falls back to the highest version that is both enabled and authorized, matching what the list methods expose. When a server mounted without a namespace holds the same identity and only the first one is hidden, the shown one answers.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The resource URI.</p></details>

<p v-pre>- <code>version</code> :版本过滤器(无人返回最高版本).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Version filter (None returns highest version).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 找到并启用资源，无其它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The resource if found and enabled, None otherwise.</p></details>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>从提供者列出所有启用的资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all enabled resource templates from providers.</p></details>

<p v-pre>覆盖 profer.list_resource_templates () 添加可见度过滤，认证过滤，以及中间软件执行。 返回所有版本(不调试)。 协议处理器脱发 MCP 线条格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.list_resource_templates() to add visibility filtering, auth filtering, and middleware execution. Returns all versions (no deduplication). Protocol handlers deduplicate for MCP wire format.</p></details>

#### `get_resource_template`

`python`

<pre v-pre><code>get_resource_template(self, uri: str, version: VersionSpec | None = None) -&gt; ResourceTemplate | None</code></pre>

<p v-pre>由 URI 获取资源模板，过滤已禁用的模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a resource template by URI, filtering disabled templates.</p></details>

<p v-pre>覆盖 profer.get_resource_template()，以便在所有变换(包括会话级别)应用后添加可见度过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.get_resource_template() to add visibility filtering after all transforms (including session-level) have been applied.</p></details>

<p v-pre>当最高版本被禁用或未经授权，且没有要求明确版本时，倒回到既允许又授权的最高版本，与列表方法暴露的内容相匹配。 当一个挂载的服务器没有命名空间时，它具有相同的身份，只有第一个身份被隐藏，则显示的答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the highest version is disabled or unauthorized and no explicit version was requested, falls back to the highest version that is both enabled and authorized, matching what the list methods expose. When a server mounted without a namespace holds the same identity and only the first one is hidden, the shown one answers.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :模板URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The template URI.</p></details>

<p v-pre>- <code>version</code> :版本过滤器(无人返回最高版本).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Version filter (None returns highest version).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到并启用模板，无其它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The template if found and enabled, None otherwise.</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>列出所有来自提供者的已启用提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all enabled prompts from providers.</p></details>

<p v-pre>覆盖 Provider.list_promts () 添加可见度过滤、 认证过滤和中件执行。 返回所有版本(不调试)。 协议处理器脱发 MCP 线条格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.list_prompts() to add visibility filtering, auth filtering, and middleware execution. Returns all versions (no deduplication). Protocol handlers deduplicate for MCP wire format.</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, version: VersionSpec | None = None) -&gt; Prompt | None</code></pre>

<p v-pre>获取一个名称提示，过滤已禁用的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a prompt by name, filtering disabled prompts.</p></details>

<p v-pre>在所有变换(包括会话级别)应用后，覆盖 professor.get_ prompt () 添加可见度过滤功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Overrides Provider.get_prompt() to add visibility filtering after all transforms (including session-level) have been applied.</p></details>

<p v-pre>当最高版本被禁用或未经授权，且没有要求明确版本时，倒回到既允许又授权的最高版本，与列表方法暴露的内容相匹配。 当一个挂载的服务器没有命名空间时，它具有相同的身份，只有第一个身份被隐藏，则显示的答案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the highest version is disabled or unauthorized and no explicit version was requested, falls back to the highest version that is both enabled and authorized, matching what the list methods expose. When a server mounted without a namespace holds the same identity and only the first one is hidden, the shown one answers.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :即时名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The prompt name.</p></details>

<p v-pre>- <code>version</code> :版本过滤器(无人返回最高版本).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Version filter (None returns highest version).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到并启用了提示，没有其他的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The prompt if found and enabled, None otherwise.</p></details>

#### `call_tool`

`python`

<pre v-pre><code>call_tool(self, name: str, arguments: dict[str, Any] | None = None) -&gt; ToolResult</code></pre>

<p v-pre>唤作工具名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a tool by name.</p></details>

<p v-pre>这是执行工具的公开API. 默认情况下，会应用中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the public API for executing tools. By default, middleware is applied.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :工具名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The tool name</p></details>

<p v-pre>- <code>arguments</code> :工具参数(可选)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Tool arguments (optional)</p></details>

<p v-pre>- <code>version</code> :需要调用的特定版本。 如果没有，请调用最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Specific version to call. If None, calls highest version.</p></details>

<p v-pre>- <code>run_middleware</code> :如果True(默认)，应用中间软件链。 设置为 False，以避免重用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: If True (default), apply the middleware chain. Set to False when called from middleware to avoid re-applying.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 工具复兴。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ToolResult.</p></details>

<p v-pre>一个请求客户端输入( SEP -2322多回合-trip)的守护工具返回一个 <code>InputRequiredToolResult</code> (a <code>ToolResult</code> 子类);它作为普通结果通过中件链回流，线处理器将其解围到响应上的 <code>InputRequiredResult</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A guard tool that requests client input (SEP-2322 multi-round-trip) returns an <code>InputRequiredToolResult</code> (a <code>ToolResult</code> subclass); it flows back through the middleware chain as an ordinary result and the wire handler unwraps it into an <code>InputRequiredResult</code> on the response.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>NotFoundError</code> :如果工具未找到或已禁用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>NotFoundError</code>: If tool not found or disabled</p></details>

<p v-pre>- <code>ToolError</code> :如果工具执行失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ToolError</code>: If tool execution fails</p></details>

<p v-pre>- <code>ValidationError</code> :如果参数失败验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValidationError</code>: If arguments fail validation</p></details>

#### `read_resource`

`python`

<pre v-pre><code>read_resource(self, uri: str) -&gt; ResourceResult</code></pre>

<p v-pre>由 URI 读取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a resource by URI.</p></details>

<p v-pre>这是公共的API用于阅读资源。 默认情况下，会应用中间软件。 先检查具体资源，然后检查模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the public API for reading resources. By default, middleware is applied. Checks concrete resources first, then templates.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The resource URI</p></details>

<p v-pre>- <code>version</code> :具体版本待读。 如果没有，请读出最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Specific version to read. If None, reads highest version.</p></details>

<p v-pre>- <code>run_middleware</code> :如果True(默认)，应用中间软件链。 设置为 False，以避免重用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: If True (default), apply the middleware chain. Set to False when called from middleware to avoid re-applying.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-资源再生</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ResourceResult.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>NotFoundError</code> :如果资源未找到或禁用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>NotFoundError</code>: If resource not found or disabled</p></details>

<p v-pre>- <code>ResourceError</code> :如果资源读取失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ResourceError</code>: If resource read fails</p></details>

#### `render_prompt`

`python`

<pre v-pre><code>render_prompt(self, name: str, arguments: dict[str, Any] | None = None) -&gt; PromptResult</code></pre>

<p v-pre>点名提示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Render a prompt by name.</p></details>

<p v-pre>这是公开的 API 渲染提示。 默认情况下，会应用中间软件。 使用 get_promt() 来获取不渲染的快速定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the public API for rendering prompts. By default, middleware is applied. Use get_prompt() to retrieve the prompt definition without rendering.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> : 提示名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The prompt name</p></details>

<p v-pre>- <code>arguments</code> : 迅速参数(可选)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Prompt arguments (optional)</p></details>

<p v-pre>- <code>version</code> :需要渲染的特定版本。 如果无，请提交最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Specific version to render. If None, renders highest version.</p></details>

<p v-pre>- <code>run_middleware</code> :如果True(默认)，应用中间软件链。 设置为 False，以避免重用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: If True (default), apply the middleware chain. Set to False when called from middleware to avoid re-applying.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 迅速恢复。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- PromptResult.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>NotFoundError</code> :如果找不到或禁用即时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>NotFoundError</code>: If prompt not found or disabled</p></details>

<p v-pre>- <code>PromptError</code> :如果即时渲染失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>PromptError</code>: If prompt rendering fails</p></details>

#### `add_tool`

`python`

<pre v-pre><code>add_tool(self, tool: Tool | Callable[..., Any]) -&gt; Tool</code></pre>

<p v-pre>向服务器添加工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a tool to the server.</p></details>

<p v-pre>工具函数可以通过添加带有上下文类型注释的参数来选择请求上下文对象。 示例请参见@tool 装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool function can optionally request a Context object by adding a parameter with the Context type annotation. See the @tool decorator for examples.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>tool</code> : 用于注册的工具实例或@tool- 装饰的函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool</code>: The Tool instance or @tool-decorated function to register</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器上添加的工具实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The tool instance that was added to the server.</p></details>

#### `notify_tools_changed`

`python`

<pre v-pre><code>notify_tools_changed(self) -&gt; None</code></pre>

<p v-pre>告诉听取客户端此服务器的工具列表有变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tell listening clients that this server's tool list changed.</p></details>

<p v-pre>向每一个开放的 <code>subscriptions/listen</code> 流发布要求修改工具，因此它从后台任务中工作，飞行中没有请求。 附加在他人身上的服务器有 <code>mount</code> , <code>add_provider</code> ，或 <code>providers=</code> 也通知了它们。 仅联系客户端 2026-07-28 协议;在握手时代连接上，从请求中发送 <code>notifications/tools/list_changed</code> 与 <code>Context.send_notification</code> . 添加或删除工具从不自动调用此功能。 <code>settings.enable_subscriptions_listen</code> 关闭时，服务器被创建时，什么都不做。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Publishes to every open <code>subscriptions/listen</code> stream that asked for tool changes, so it works from background tasks with no request in flight. A server attached to others with <code>mount</code>, <code>add_provider</code>, or <code>providers=</code> also notifies them. Reaches clients on the 2026-07-28 protocol only; on handshake-era connections, send <code>notifications/tools/list_changed</code> from a request with <code>Context.send_notification</code>. Adding or removing tools never calls this automatically. Does nothing when <code>settings.enable_subscriptions_listen</code> was off as this server was created.</p></details>

#### `notify_prompts_changed`

`python`

<pre v-pre><code>notify_prompts_changed(self) -&gt; None</code></pre>

<p v-pre>告诉听取客户端，此服务器的快速列表已经更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tell listening clients that this server's prompt list changed.</p></details>

<p v-pre>送货语义参见 <code>notify_tools_changed</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See <code>notify_tools_changed</code> for delivery semantics.</p></details>

#### `notify_resources_changed`

`python`

<pre v-pre><code>notify_resources_changed(self) -&gt; None</code></pre>

<p v-pre>告诉听取客户端此服务器的资源列表有变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tell listening clients that this server's resource list changed.</p></details>

<p v-pre>送货语义参见 <code>notify_tools_changed</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See <code>notify_tools_changed</code> for delivery semantics.</p></details>

#### `notify_resource_updated`

`python`

<pre v-pre><code>notify_resource_updated(self, uri: str | AnyUrl) -&gt; None</code></pre>

<p v-pre>告诉客户听 <code>uri</code> ，资源发生了变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tell clients listening to <code>uri</code> that the resource changed.</p></details>

<p v-pre>匹配 <code>uri</code> 完全针对每个流订阅的URI，所以通过URI，因为这个服务器的客户端看到了它。 与列表更改方法不同，此方法不会向服务器传播此功能附着，因为一个命名空间可以重写URI. 送货语义参见 <code>notify_tools_changed</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Matches <code>uri</code> exactly against the URIs each stream subscribed to, so pass the URI as this server's clients see it. Unlike the list-change methods, this does not propagate to servers this one is attached to, since a namespace can rewrite the URI. See <code>notify_tools_changed</code> for delivery semantics.</p></details>

#### `tool`

`python`

<pre v-pre><code>tool(self, name_or_fn: F) -&gt; F</code></pre>

`python`

<pre v-pre><code>tool(self, name_or_fn: str | None = None) -&gt; Callable[[F], F]</code></pre>

`python`

<pre v-pre><code>tool(self, name_or_fn: str | AnyFunction | None = None) -&gt; Callable[[AnyFunction], FunctionTool] | FunctionTool | partial[Callable[[AnyFunction], FunctionTool] | FunctionTool]</code></pre>

<p v-pre>用于注册工具的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a tool.</p></details>

<p v-pre>工具可以选择通过添加带有上下文类型注释的参数来请求上下文对象。 其背景提供了 MCP 诸如日志记录、进度报告和资源获取等能力的获取。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools can optionally request a Context object by adding a parameter with the Context type annotation. The context provides access to MCP capabilities like logging, progress reporting, and resource access.</p></details>

<p v-pre>此装饰器支持多个调用模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This decorator supports multiple calling patterns:</p></details>

<p v-pre>-@ server.tool(没有括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.tool (without parentheses)</p></details>

<p v-pre>-@ server.tool() (带有空括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.tool() (with empty parentheses)</p></details>

<p v-pre>-@ server.tool(“ custom_name” )(名称为第一个参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.tool("custom_name") (with name as first argument)</p></details>

<p v-pre>-@ server.tool(name="custom_name")(名称作为关键词参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.tool(name="custom_name") (with name as keyword argument)</p></details>

<p v-pre>- 服务器。tool(函数，名称=“custom_name”)(直接函数调用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- server.tool(function, name="custom_name") (direct function call)</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name_or_fn</code> : 或一个函数(当用作@tool时)，字符串名称，或无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name_or_fn</code>: Either a function (when used as @tool), a string name, or None</p></details>

<p v-pre>- <code>name</code> :工具的可选名称(仅键字，替代名称_或_fn)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for the tool (keyword-only, alternative to name_or_fn)</p></details>

<p v-pre>- <code>description</code> :工具的可选描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Optional description of what the tool does</p></details>

<p v-pre>- <code>tags</code> :工具分类的可选标签集</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags for categorizing the tool</p></details>

<p v-pre>- <code>output_schema</code> :工具输出的可选 JSON 计划</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_schema</code>: Optional JSON schema for the tool's output</p></details>

<p v-pre>- <code>annotations</code> :关于工具行为的可选说明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>annotations</code>: Optional annotations about the tool's behavior</p></details>

<p v-pre>- <code>meta</code> :关于工具的可选元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional meta information about the tool</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>注册工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a tool:</p></details>

`python`

<pre v-pre><code>@server.tool&#10;def my_tool(x: int) -&gt; str:&#10;    return str(x)&#10;&#10;@server.tool("custom_name")&#10;def my_tool(x: int) -&gt; str:&#10;    return str(x)&#10;&#10;@server.tool(name="custom_name")&#10;def my_tool(x: int) -&gt; str:&#10;    return str(x)&#10;&#10;# Direct function call&#10;server.tool(my_function, name="custom_name")</code></pre>

#### `add_resource`

`python`

<pre v-pre><code>add_resource(self, resource: Resource | Callable[..., Any]) -&gt; Resource | ResourceTemplate</code></pre>

<p v-pre>向服务器添加资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a resource to the server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>resource</code> :要添加的资源实例或@resource-deccorated 函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>resource</code>: A Resource instance or @resource-decorated function to add</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器上添加的资源实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The resource instance that was added to the server.</p></details>

#### `add_template`

`python`

<pre v-pre><code>add_template(self, template: ResourceTemplate) -&gt; ResourceTemplate</code></pre>

<p v-pre>向服务器添加资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a resource template to the server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>template</code> :要添加的资源模板实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>template</code>: A ResourceTemplate instance to add</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器上添加的模板实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The template instance that was added to the server.</p></details>

#### `resource`

`python`

<pre v-pre><code>resource(self, uri: str) -&gt; Callable[[F], F]</code></pre>

<p v-pre>将函数注册为资源的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a function as a resource.</p></details>

<p v-pre>当读取资源生成其内容时，该函数将调用。 该函数可以返回：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The function will be called when the resource is read to generate its content. The function can return:</p></details>

<p v-pre>- 文本内容字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- str for text content</p></details>

<p v-pre>-二进制内容的字节</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- bytes for binary content</p></details>

<p v-pre>-其他类型将转换为JSON</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- other types will be converted to JSON</p></details>

<p v-pre>资源可以通过添加带有上下文类型注释的参数来选择请求上下文对象。 其背景提供了获取 MCP 诸如日志记录、进度报告和会话信息等能力的机会。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources can optionally request a Context object by adding a parameter with the Context type annotation. The context provides access to MCP capabilities like logging, progress reporting, and session information.</p></details>

<p v-pre>如果URI包含参数(例如"resource://&#123;param&#125;")或函数有参数，则会注册为模板资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the URI contains parameters (e.g. "resource://&#123;param&#125;") or the function has parameters, it will be registered as a template resource.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :资源URI(如"资源\://my-resource"或"资源\://&#123;param&#125;").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: URI for the resource (e.g. "resource\://my-resource" or "resource\://&#123;param&#125;")</p></details>

<p v-pre>- <code>name</code> :资源可选名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Optional name for the resource</p></details>

<p v-pre>- <code>description</code> :资源可选描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>description</code>: Optional description of the resource</p></details>

<p v-pre>- <code>mime_type</code> :资源可选的MIME类型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mime_type</code>: Optional MIME type for the resource</p></details>

<p v-pre>- <code>tags</code> :资源分类的可选标签集</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags for categorizing the resource</p></details>

<p v-pre>- <code>annotations</code> :关于资源行为的可选说明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>annotations</code>: Optional annotations about the resource's behavior</p></details>

<p v-pre>- <code>meta</code> :关于资源的选择元信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional meta information about the resource</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>注册自定义资源名称：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register a resource with a custom name:</p></details>

`python`

<pre v-pre><code>@server.resource("resource://my-resource")&#10;def get_data() -&gt; str:&#10;    return "Hello, world!"&#10;&#10;@server.resource("resource://my-resource")&#10;async def get_data() -&gt; str:&#10;    data = await fetch_data()&#10;    return f"Hello, world! {data}"&#10;&#10;@server.resource("resource://{city}/weather")&#10;def get_weather(city: str) -&gt; str:&#10;    return f"Weather for {city}"&#10;&#10;@server.resource("resource://{city}/weather")&#10;async def get_weather_with_context(city: str, ctx: Context) -&gt; str:&#10;    await ctx.info(f"Fetching weather for {city}")&#10;    return f"Weather for {city}"&#10;&#10;@server.resource("resource://{city}/weather")&#10;async def get_weather(city: str) -&gt; str:&#10;    data = await fetch_weather(city)&#10;    return f"Weather for {city}: {data}"</code></pre>

#### `add_prompt`

`python`

<pre v-pre><code>add_prompt(self, prompt: Prompt | Callable[..., Any]) -&gt; Prompt</code></pre>

<p v-pre>向服务器添加提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a prompt to the server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>prompt</code> :要添加的快速实例或@prompt-deccorated函数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>prompt</code>: A Prompt instance or @prompt-decorated function to add</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 服务器上添加的即时实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The prompt instance that was added to the server.</p></details>

#### `prompt`

`python`

<pre v-pre><code>prompt(self, name_or_fn: F) -&gt; F</code></pre>

`python`

<pre v-pre><code>prompt(self, name_or_fn: str | None = None) -&gt; Callable[[F], F]</code></pre>

`python`

<pre v-pre><code>prompt(self, name_or_fn: str | AnyFunction | None = None) -&gt; Callable[[AnyFunction], FunctionPrompt] | FunctionPrompt | partial[Callable[[AnyFunction], FunctionPrompt] | FunctionPrompt]</code></pre>

<p v-pre>注册提示的装饰器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register a prompt.</p></details>

<p v-pre>提示可以通过添加带有上下文类型注释的参数来选择请求上下文对象。 其背景提供了获取 MCP 诸如日志记录、进度报告和会话信息等能力的机会。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts can optionally request a Context object by adding a parameter with the Context type annotation. The context provides access to MCP capabilities like logging, progress reporting, and session information.</p></details>

<p v-pre>此装饰器支持多个调用模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This decorator supports multiple calling patterns:</p></details>

<p v-pre>-@ server.prompt(没有括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.prompt (without parentheses)</p></details>

<p v-pre>-@ server.prompt( 带有空括号)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.prompt() (with empty parentheses)</p></details>

<p v-pre>-@ server.prompt("custom_name")(名称作为第一个参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.prompt("custom_name") (with name as first argument)</p></details>

<p v-pre>-@ server.prompt(name="custom_name")(以名称为关键词参数)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @server.prompt(name="custom_name") (with name as keyword argument)</p></details>

<p v-pre>- 服务器。spotmpt(函数，名称="custom_name")(直接函数调用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- server.prompt(function, name="custom_name") (direct function call)</p></details>

<p v-pre>标记：名称_ 或_ fn: 或一个函数(当用作@ prompt)，字符串名称，或无名称：选项名：用于提示( 仅键字，替代 name_ 或_ fn) 描述：可选择描述提示做什么标记：可选择的标签集，用于提示元：可选择的提示信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args: name_or_fn: Either a function (when used as @prompt), a string name, or None name: Optional name for the prompt (keyword-only, alternative to name_or_fn) description: Optional description of what the prompt does tags: Optional set of tags for categorizing the prompt meta: Optional meta information about the prompt</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

`python`

<pre v-pre><code>            @server.prompt&#10;            def analyze_table(table_name: str) -&gt; list[Message]:&#10;                schema = read_table_schema(table_name)&#10;                return [&#10;                    {&#10;                        "role": "user",&#10;                        "content": f"Analyze this schema:&#10;{schema}"&#10;                    }&#10;                ]&#10;&#10;            @server.prompt()&#10;            async def analyze_with_context(table_name: str, ctx: Context) -&gt; list[Message]:&#10;                await ctx.info(f"Analyzing table {table_name}")&#10;                schema = read_table_schema(table_name)&#10;                return [&#10;                    {&#10;                        "role": "user",&#10;                        "content": f"Analyze this schema:&#10;{schema}"&#10;                    }&#10;                ]&#10;&#10;            @server.prompt("custom_name")&#10;            async def analyze_file(path: str) -&gt; list[Message]:&#10;                content = await read_file(path)&#10;                return [&#10;                    {&#10;                        "role": "user",&#10;                        "content": {&#10;                            "type": "resource",&#10;                            "resource": {&#10;                                "uri": f"file://{path}",&#10;                                "text": content&#10;                            }&#10;                        }&#10;                    }&#10;                ]&#10;&#10;            @server.prompt(name="custom_name")&#10;            def another_prompt(data: str) -&gt; list[Message]:&#10;                return [{"role": "user", "content": data}]&#10;&#10;            # Direct function call&#10;            server.prompt(my_function, name="custom_name")</code></pre>

#### `add_completion_handler`

`python`

<pre v-pre><code>add_completion_handler(self, handler: CompletionHandler) -&gt; None</code></pre>

<p v-pre>注册服务器的参数 - 补全处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register the server's argument-completion handler.</p></details>

<p v-pre>服务器有一个单个的完成处理器，可以回答每个 <code>completion/complete</code> 请求，在引用(一个即时或资源模板)上切换，并且正在完成参数。 注册它也注册低级 <code>completion/complete</code> 处理器，这使得SDK宣布完成能力——因此，该能力在服务器可以回答时被公布在广告上。 调用这个可以取代处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server has a single completion handler that answers every <code>completion/complete</code> request, switching on the reference (a prompt or resource template) and the argument being completed. Registering it also registers the low-level <code>completion/complete</code> handler, which is what makes the SDK declare the completions capability — so the capability is advertised exactly when the server can answer. Calling this again replaces the handler.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>handler</code> :一个取参考， <code>CompletionArgument</code> ，和可选 <code>CompletionContext</code> ，以及返回候选值(a <code>Completion</code> ，字符串列表，或无)的调用符。 可能同步或同步。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>handler</code>: A callable taking the reference, the <code>CompletionArgument</code>, and the optional <code>CompletionContext</code>, and returning candidate values (a <code>Completion</code>, a list of strings, or None). May be sync or async.</p></details>

#### `completion`

`python`

<pre v-pre><code>completion(self, handler: CompletionHandler) -&gt; CompletionHandler</code></pre>

`python`

<pre v-pre><code>completion(self) -&gt; Callable[[CompletionHandler], CompletionHandler]</code></pre>

`python`

<pre v-pre><code>completion(self, handler: CompletionHandler | None = None) -&gt; CompletionHandler | Callable[[CompletionHandler], CompletionHandler]</code></pre>

<p v-pre>用于注册服务器参数- 补全处理器的装饰。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decorator to register the server's argument-completion handler.</p></details>

<p v-pre>处理器回答 <code>completion/complete</code> 请求迅速参数和资源-模板参数。 它收到正在完成的引用、论证(它的名称和迄今打出的局部值)以及已经提供的论证的背景，并返回候选值。 返回字符串列表，a <code>Completion</code> (包含页码提示)，或者当引用/参数不是它处理的时，无句句句——一个无处理的引用产生空补全，而不是错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The handler answers <code>completion/complete</code> requests for prompt arguments and resource-template parameters. It receives the reference being completed, the argument (its name and the partial value typed so far), and the context of arguments already supplied, and returns candidate values. Return a list of strings, a <code>Completion</code> (to include pagination hints), or None when the reference/argument is not one it handles — an unhandled reference yields an empty completion, not an error.</p></details>

<p v-pre>注册处理器则宣布完成能力;没有完成的服务器不发布广告。 这在握手和现代协议时代都一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registering a handler declares the completions capability; a server with none does not advertise it. This works identically on the handshake and modern protocol eras.</p></details>

<p v-pre>支持 <code>@mcp.completion</code> 和 <code>@mcp.completion()</code> 两个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports both <code>@mcp.completion</code> and <code>@mcp.completion()</code>.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp_types import Completion, PromptReference&#10;&#10;mcp = FastMCP("Completion Server")&#10;&#10;@mcp.prompt&#10;def poem(theme: str) -&gt; str:&#10;    return f"Write a poem about {theme}"&#10;&#10;@mcp.completion&#10;def complete(ref, argument, context):&#10;    if isinstance(ref, PromptReference) and ref.name == "poem":&#10;        if argument.name == "theme":&#10;            options = ["nature", "love", "adventure"]&#10;            return [o for o in options if o.startswith(argument.value)]&#10;    return None</code></pre>

#### `mount`

`python`

<pre v-pre><code>mount(self, server: FastMCP[LifespanResultT], namespace: str | None = None, tool_names: dict[str, str] | None = None) -&gt; None</code></pre>

<p v-pre>在此服务器上挂载另一个 FastMCP 服务器，并带有可选的名称空间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mount another FastMCP server on this server with an optional namespace.</p></details>

<p v-pre>挂载在服务器之间建立动态连接。 当客户端通过母服务器与挂载服务器对象交互时，请求会实时转发到挂载服务器。 这意味着在通过母程序访问时立即反映挂载服务器的更改。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mounting establishes a dynamic connection between servers. When a client interacts with a mounted server's objects through the parent server, requests are forwarded to the mounted server in real-time. This means changes to the mounted server are immediately reflected when accessed through the parent.</p></details>

<p v-pre>当服务器挂载一个命名空间时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server is mounted with a namespace:</p></details>

<p v-pre>- 挂载服务器上的工具可以使用名称空间。 示例：如果服务器有一个名为"get_weather"的工具，它将以"namespace_get_weather"的形式提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tools from the mounted server are accessible with namespaced names. Example: If server has a tool named "get_weather", it will be available as "namespace_get_weather".</p></details>

<p v-pre>- 资源可以使用命名空间的URI。 示例：如果服务器拥有URI"weather://forecast"的资源，则该资源将以"weather://namespace/forecast"的形式提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resources are accessible with namespaced URIs. Example: If server has a resource with URI "weather://forecast", it will be available as "weather://namespace/forecast".</p></details>

<p v-pre>- 模板可以使用命名空间的URI模板访问。 示例：如果服务器有URI的模板"weather://location/&#123;id&#125;"，则该模板将以"weather://namespace/location/&#123;id&#125;"的形式提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Templates are accessible with namespaced URI templates. Example: If server has a template with URI "weather://location/&#123;id&#125;", it will be available as "weather://namespace/location/&#123;id&#125;".</p></details>

<p v-pre>- 提示可以使用名称。 示例：如果服务器有一个名为"weather_prompt"的提示，它将以"namespace_weather_prompt"的形式提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prompts are accessible with namespaced names. Example: If server has a prompt named "weather_prompt", it will be available as "namespace_weather_prompt".</p></details>

<p v-pre>当一个服务器被挂载时，没有命名空间(namespace=None)，其工具，资源，模板，以及提示可以使用其原始名称。 多个服务器可以不挂名空间挂载，它们会被按顺序进行测试，直到找到匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a server is mounted without a namespace (namespace=None), its tools, resources, templates, and prompts are accessible with their original names. Multiple servers can be mounted without namespaces, and they will be tried in order until a match is found.</p></details>

<p v-pre>母服务器启动时，挂载服务器的生命周期被执行，其中间软件链被引用用于所有操作(工具调用，资源读取，提示).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The mounted server's lifespan is executed when the parent server starts, and its middleware chain is invoked for all operations (tool calls, resource reads, prompts).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server</code> :要挂载的 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server</code>: The FastMCP server to mount.</p></details>

<p v-pre>- <code>namespace</code> :可选名称空间，用于挂载服务器的对象。 如果无，则服务器的对象可以使用其原名访问。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>namespace</code>: Optional namespace to use for the mounted server's objects. If None, the server's objects are accessible with their original names.</p></details>

<p v-pre>- <code>tool_names</code> :可选的原始工具名称映射为自定义名称。 使用此选项来覆盖命名空格名称。 密钥是挂载服务器的原始工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool_names</code>: Optional mapping of original tool names to custom names. Use this to override namespaced names. Keys are the original tool names from the mounted server.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果挂载服务器将创建一个组成周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If mounting the server would create a composition cycle.</p></details>

#### `from_openapi`

`python`

<pre v-pre><code>from_openapi(cls, openapi_spec: dict[str, Any], client: httpx2.AsyncClient | None = None, name: str = 'OpenAPI Server', route_maps: list[RouteMap] | None = None, route_map_fn: OpenAPIRouteMapFn | None = None, mcp_component_fn: OpenAPIComponentFn | None = None, mcp_names: dict[str, str] | None = None, tags: set[str] | None = None, validate_output: bool = True, forward_client_headers: bool | Collection[str] = True, **settings: Any) -&gt; Self</code></pre>

<p v-pre>从 OpenAPI 规范创建一个 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FastMCP server from an OpenAPI specification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>openapi_spec</code> : OpenAPI 作词典的图案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>openapi_spec</code>: OpenAPI schema as a dictionary</p></details>

<p v-pre>- <code>client</code> :可选 httpx2 AsyncClient 用于制作 HTTP 请求。 如果不提供，则使用来自 OpenAPI spec的第一个服务器URL创建默认客户端，并有30秒的超时。 遗产 httpx 客户端临时接受并带有弃用警告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: Optional httpx2 AsyncClient for making HTTP requests. If not provided, a default client is created using the first server URL from the OpenAPI spec with a 30-second timeout. Legacy httpx clients are temporarily accepted with a deprecation warning.</p></details>

<p v-pre>- <code>name</code> : MCP 服务器的名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the MCP server</p></details>

<p v-pre>- <code>route_maps</code> :定义路由映射的RouteMap对象的可选列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>route_maps</code>: Optional list of RouteMap objects defining route mappings</p></details>

<p v-pre>- <code>route_map_fn</code> :可选可调用高级路线类型映射</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>route_map_fn</code>: Optional callable for advanced route type mapping</p></details>

<p v-pre>- <code>mcp_component_fn</code> :可选的组件定制调用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_component_fn</code>: Optional callable for component customization</p></details>

<p v-pre>- <code>mcp_names</code> :可选词典绘图操作Id到组件名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_names</code>: Optional dictionary mapping operationId to component names</p></details>

<p v-pre>- <code>tags</code> :可选的一组标记，添加到所有组件中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags to add to all components</p></details>

<p v-pre>- <code>validate_output</code> :如果True(默认)，工具使用从 OpenAPI spec中提取的输出方案进行响应验证。 如果 False，则使用允许的策略，允许任何反应结构，同时仍然返回结构化的 JSON。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>validate_output</code>: If True (default), tools use the output schema extracted from the OpenAPI spec for response validation. If False, a permissive schema is used instead, allowing any response structure while still returning structured JSON.</p></details>

<p v-pre>- <code>forward_client_headers</code> :将收到的 MCP 请求的哪些标题转交给API. True(默认)转发除证书，连接和 MCP 传输头之外的所有消息; False转发无; 名称集合仅转发这些消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>forward_client_headers</code>: Which headers of the incoming MCP request are forwarded to the API. True (default) forwards all but credential, connection and MCP transport headers; False forwards none; a collection of names forwards only those.</p></details>

<p v-pre>- <code>settings</code> : 附加设置传递给 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>settings</code>: Additional settings passed to FastMCP</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- A FastMCP 服务器，并附有OpenAPIProvider.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A FastMCP server with an OpenAPIProvider attached.</p></details>

#### `from_fastapi`

`python`

<pre v-pre><code>from_fastapi(cls, app: Any, name: str | None = None, route_maps: list[RouteMap] | None = None, route_map_fn: OpenAPIRouteMapFn | None = None, mcp_component_fn: OpenAPIComponentFn | None = None, mcp_names: dict[str, str] | None = None, httpx_client_kwargs: dict[str, Any] | None = None, tags: set[str] | None = None, forward_client_headers: bool | Collection[str] = True, **settings: Any) -&gt; Self</code></pre>

<p v-pre>从一个 FastAPI 应用程序创建一个 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a FastMCP server from a FastAPI application.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>app</code> : FastAPI 申请实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>app</code>: FastAPI application instance</p></details>

<p v-pre>- <code>name</code> :用于 MCP 服务器的名称(默认使用标题)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: Name for the MCP server (defaults to app.title)</p></details>

<p v-pre>- <code>route_maps</code> :定义路由映射的RouteMap对象的可选列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>route_maps</code>: Optional list of RouteMap objects defining route mappings</p></details>

<p v-pre>- <code>route_map_fn</code> :可选可调用高级路线类型映射</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>route_map_fn</code>: Optional callable for advanced route type mapping</p></details>

<p v-pre>- <code>mcp_component_fn</code> :可选的组件定制调用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_component_fn</code>: Optional callable for component customization</p></details>

<p v-pre>- <code>mcp_names</code> :可选词典绘图操作Id到组件名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_names</code>: Optional dictionary mapping operationId to component names</p></details>

<p v-pre>- <code>httpx_client_kwargs</code> :可选的 kwargs 传到 httpx2. AsyncClient. 使用此选项来配置超时和其他客户端设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>httpx_client_kwargs</code>: Optional kwargs passed to httpx2.AsyncClient. Use this to configure timeout and other client settings.</p></details>

<p v-pre>- <code>tags</code> :可选的一组标记，添加到所有组件中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Optional set of tags to add to all components</p></details>

<p v-pre>- <code>forward_client_headers</code> :将收到的 MCP 请求的哪些标题转交给API. True(默认)转发除证书，连接和 MCP 传输头之外的所有消息; False转发无; 名称集合仅转发这些消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>forward_client_headers</code>: Which headers of the incoming MCP request are forwarded to the API. True (default) forwards all but credential, connection and MCP transport headers; False forwards none; a collection of names forwards only those.</p></details>

<p v-pre>- <code>settings</code> : 附加设置传递给 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>settings</code>: Additional settings passed to FastMCP</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- A FastMCP 服务器，并附有OpenAPIProvider.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A FastMCP server with an OpenAPIProvider attached.</p></details>

#### `generate_name`

`python`

<pre v-pre><code>generate_name(cls, name: str | None = None) -&gt; str</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
