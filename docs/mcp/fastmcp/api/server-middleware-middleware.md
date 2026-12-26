---
title: "fastmcp.server.middleware.middleware"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.middleware

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-middleware.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-middleware)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于steatmcp.server.middleware.midleware模块的参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.middleware.middleware module.</p></details>

## 函数

### `mark_interior_dispatched`

`python`

<pre v-pre><code>mark_interior_dispatched() -&gt; None</code></pre>

<p v-pre>记录一个内部组件中件链为此消息运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record that an interior component middleware chain ran for this message.</p></details>

### `make_middleware_wrapper`

`python`

<pre v-pre><code>make_middleware_wrapper(middleware: Middleware, call_next: CallNext[T, R]) -&gt; CallNext[T, R]</code></pre>

<p v-pre>创建一个将单个中间软件应用到上下文的包件。 关闭在中间软件和 call_next函数中烘焙，这样就可以传递到其他期望一个 call_next函数的函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a wrapper that applies a single middleware to a context. The closure bakes in the middleware and call_next function, so it can be passed to other functions that expect a call_next function.</p></details>

### `make_handler_wrapper`

`python`

<pre v-pre><code>make_handler_wrapper(handler: Callable[..., Awaitable[Any]], call_next: CallNext[Any, Any]) -&gt; CallNext[Any, Any]</code></pre>

## 类

### `CallNext`

### `MiddlewareContext`

<p v-pre>用于所有中间软件操作的统一上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unified context for all middleware operations.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `copy`

`python`

<pre v-pre><code>copy(self, **kwargs: Any) -&gt; MiddlewareContext[T]</code></pre>

### `Middleware`

<p v-pre>基础课为 FastMCP 带有调度钩的中件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for FastMCP middleware with dispatching hooks.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_message`

`python`

<pre v-pre><code>on_message(self, context: MiddlewareContext[Any], call_next: CallNext[Any, Any]) -&gt; Any</code></pre>

#### `on_request`

`python`

<pre v-pre><code>on_request(self, context: MiddlewareContext[mt.Request[Any, Any]], call_next: CallNext[mt.Request[Any, Any], Any]) -&gt; Any</code></pre>

#### `on_notification`

`python`

<pre v-pre><code>on_notification(self, context: MiddlewareContext[mt.Notification[Any, Any]], call_next: CallNext[mt.Notification[Any, Any], Any]) -&gt; Any</code></pre>

#### `on_initialize`

`python`

<pre v-pre><code>on_initialize(self, context: MiddlewareContext[mt.InitializeRequest], call_next: CallNext[mt.InitializeRequest, mt.InitializeResult | None]) -&gt; mt.InitializeResult | None</code></pre>

#### `on_discover`

`python`

<pre v-pre><code>on_discover(self, context: MiddlewareContext[mt.DiscoverRequest], call_next: CallNext[mt.DiscoverRequest, mt.DiscoverResult | dict[str, Any]]) -&gt; mt.DiscoverResult | dict[str, Any]</code></pre>

#### `on_call_tool`

`python`

<pre v-pre><code>on_call_tool(self, context: MiddlewareContext[mt.CallToolRequestParams], call_next: CallNext[mt.CallToolRequestParams, ToolResult]) -&gt; ToolResult</code></pre>

#### `check_resource_access`

`python`

<pre v-pre><code>check_resource_access(self, context: MiddlewareContext[mt.ReadResourceRequestParams]) -&gt; None</code></pre>

<p v-pre>授权资源访问而不读内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorize resource access without reading content.</p></details>

<p v-pre>取消授权。 资源授权政策应在此适用，阅读和扩展元数据使用相同的检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raise AuthorizationError to deny access. Resource authorization policies should live here so reads and extension metadata use the same checks.</p></details>

#### `on_read_resource`

`python`

<pre v-pre><code>on_read_resource(self, context: MiddlewareContext[mt.ReadResourceRequestParams], call_next: CallNext[mt.ReadResourceRequestParams, ResourceResult]) -&gt; ResourceResult</code></pre>

#### `on_get_prompt`

`python`

<pre v-pre><code>on_get_prompt(self, context: MiddlewareContext[mt.GetPromptRequestParams], call_next: CallNext[mt.GetPromptRequestParams, PromptResult]) -&gt; PromptResult</code></pre>

#### `on_list_tools`

`python`

<pre v-pre><code>on_list_tools(self, context: MiddlewareContext[mt.ListToolsRequest], call_next: CallNext[mt.ListToolsRequest, Sequence[Tool]]) -&gt; Sequence[Tool]</code></pre>

#### `on_list_resources`

`python`

<pre v-pre><code>on_list_resources(self, context: MiddlewareContext[mt.ListResourcesRequest], call_next: CallNext[mt.ListResourcesRequest, Sequence[Resource]]) -&gt; Sequence[Resource]</code></pre>

#### `on_list_resource_templates`

`python`

<pre v-pre><code>on_list_resource_templates(self, context: MiddlewareContext[mt.ListResourceTemplatesRequest], call_next: CallNext[mt.ListResourceTemplatesRequest, Sequence[ResourceTemplate]]) -&gt; Sequence[ResourceTemplate]</code></pre>

#### `on_list_prompts`

`python`

<pre v-pre><code>on_list_prompts(self, context: MiddlewareContext[mt.ListPromptsRequest], call_next: CallNext[mt.ListPromptsRequest, Sequence[Prompt]]) -&gt; Sequence[Prompt]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
