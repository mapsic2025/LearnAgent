---
title: "fastmcp.server.middleware.caching"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.middleware.caching

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-middleware-caching.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-middleware-caching)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于响应缓冲的中间软件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A middleware for response caching.</p></details>

## 类

### `CacheableResourceContent`

<p v-pre>用于缓存资源连接的包件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A wrapper for ResourceContent that can be cached.</p></details>

### `CacheableResourceResult`

<p v-pre>用于缓存资源Result的包装器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A wrapper for ResourceResult that can be cached.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_size`

`python`

<pre v-pre><code>get_size(self) -&gt; int</code></pre>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, value: ResourceResult) -&gt; Self</code></pre>

#### `unwrap`

`python`

<pre v-pre><code>unwrap(self) -&gt; ResourceResult</code></pre>

### `CacheableToolResult`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, value: ToolResult) -&gt; Self</code></pre>

#### `unwrap`

`python`

<pre v-pre><code>unwrap(self) -&gt; ToolResult</code></pre>

### `CacheableMessage`

<p v-pre>可缓存消息的包件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A wrapper for Message that can be cached.</p></details>

### `CacheablePromptResult`

<p v-pre>用于缓存的快速结果的包装符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A wrapper for PromptResult that can be cached.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_size`

`python`

<pre v-pre><code>get_size(self) -&gt; int</code></pre>

#### `wrap`

`python`

<pre v-pre><code>wrap(cls, value: PromptResult) -&gt; Self</code></pre>

#### `unwrap`

`python`

<pre v-pre><code>unwrap(self) -&gt; PromptResult</code></pre>

### `SharedMethodSettings`

<p v-pre>共享缓存方法的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Shared config for a cache method.</p></details>

### `ListToolsSettings`

<p v-pre>工具相关缓存的配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration options for Tool-related caching.</p></details>

### `ListResourcesSettings`

<p v-pre>资源相关缓存配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration options for Resource-related caching.</p></details>

### `ListPromptsSettings`

<p v-pre>用于 Power 相关缓存的配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration options for Prompt-related caching.</p></details>

### `CallToolSettings`

<p v-pre>工具相关缓存的配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration options for Tool-related caching.</p></details>

### `ReadResourceSettings`

<p v-pre>资源相关缓存配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration options for Resource-related caching.</p></details>

### `GetPromptSettings`

<p v-pre>用于 Power 相关缓存的配置选项。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration options for Prompt-related caching.</p></details>

### `ResponseCachingStatistics`

### `ResponseCachingMiddleware`

<p v-pre>响应缓存中间软件提供了缓存Mcp方法响应的简单方法。 Middleware执行基于 TTL 的缓存，但缓存执行可能提供更多功能，如LRU的驱离，尺寸限制等等。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The response caching middleware offers a simple way to cache responses to mcp methods. The Middleware implements TTL-based caching but cache implementations may offer additional features like LRU eviction, size limits, and more.</p></details>

<p v-pre>当从缓存中检索到物品时，它们将不再是原始对象，而是不开放对象，这意味着响应缓存可能与期望原始子类的其他中间软件不兼容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When items are retrieved from the cache they will no longer be the original objects, but rather no-op objects this means that response caching may not be compatible with other middleware that expects original subclasses.</p></details>

<p v-pre>说明</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Notes:</p></details>

<p v-pre>- Caches <code>tools/call</code> , <code>resources/read</code> , <code>prompts/get</code> , <code>tools/list</code> , <code>resources/list</code> , <code>prompts/list</code> 请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Caches <code>tools/call</code>, <code>resources/read</code>, <code>prompts/get</code>, <code>tools/list</code>, <code>resources/list</code>, and <code>prompts/list</code> requests.</p></details>

<p v-pre>-缓存密钥来源于方法名称，请求组件版本，参数，以及调用者的访问符。 条目按每个键进行分割，以便反应通过每个组件的授权过滤(例如。 <code>auth=require_scopes(...)</code> )不能在用户之间通过不同权限进行泄露。 未认证的调用者(包括STIO)共享一个单一的匿名分区。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cache keys are derived from the method name, requested component version, arguments, and the caller's access token. Entries are partitioned per-token so that responses filtered by per-component authorization (e.g. <code>auth=require_scopes(...)</code>) cannot leak across users with different permissions. Unauthenticated callers (including STDIO) share a single anonymous partition.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_list_tools`

`python`

<pre v-pre><code>on_list_tools(self, context: MiddlewareContext[mcp_types.ListToolsRequest], call_next: CallNext[mcp_types.ListToolsRequest, Sequence[Tool]]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>如果启用缓存，则从缓存中列出工具，其结果在缓存中。 否则，如果缓存被启用，请拨打下一个中间软件，并将结果存储在缓存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List tools from the cache, if caching is enabled, and the result is in the cache. Otherwise, call the next middleware and store the result in the cache if caching is enabled.</p></details>

#### `on_list_resources`

`python`

<pre v-pre><code>on_list_resources(self, context: MiddlewareContext[mcp_types.ListResourcesRequest], call_next: CallNext[mcp_types.ListResourcesRequest, Sequence[Resource]]) -&gt; Sequence[Resource]</code></pre>

<p v-pre>如果启用缓存，则列出缓存中的资源，结果为缓存。 否则，如果缓存被启用，请拨打下一个中间软件，并将结果存储在缓存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List resources from the cache, if caching is enabled, and the result is in the cache. Otherwise, call the next middleware and store the result in the cache if caching is enabled.</p></details>

#### `on_list_prompts`

`python`

<pre v-pre><code>on_list_prompts(self, context: MiddlewareContext[mcp_types.ListPromptsRequest], call_next: CallNext[mcp_types.ListPromptsRequest, Sequence[Prompt]]) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>如果启用缓存，则从缓存中列出提示，结果在缓存中。 否则，如果缓存被启用，请拨打下一个中间软件，并将结果存储在缓存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List prompts from the cache, if caching is enabled, and the result is in the cache. Otherwise, call the next middleware and store the result in the cache if caching is enabled.</p></details>

#### `on_call_tool`

`python`

<pre v-pre><code>on_call_tool(self, context: MiddlewareContext[mcp_types.CallToolRequestParams], call_next: CallNext[mcp_types.CallToolRequestParams, ToolResult]) -&gt; ToolResult</code></pre>

<p v-pre>如果缓存启用，请调用工具，结果会出现在缓存中。 否则，如果缓存被启用，请拨打下一个中间软件，并将结果存储在缓存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a tool from the cache, if caching is enabled, and the result is in the cache. Otherwise, call the next middleware and store the result in the cache if caching is enabled.</p></details>

#### `on_read_resource`

`python`

<pre v-pre><code>on_read_resource(self, context: MiddlewareContext[mcp_types.ReadResourceRequestParams], call_next: CallNext[mcp_types.ReadResourceRequestParams, ResourceResult]) -&gt; ResourceResult</code></pre>

<p v-pre>从缓存中读取资源，如果启用缓存，其结果是缓存。 否则，如果缓存被启用，请拨打下一个中间软件，并将结果存储在缓存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a resource from the cache, if caching is enabled, and the result is in the cache. Otherwise, call the next middleware and store the result in the cache if caching is enabled.</p></details>

#### `on_get_prompt`

`python`

<pre v-pre><code>on_get_prompt(self, context: MiddlewareContext[mcp_types.GetPromptRequestParams], call_next: CallNext[mcp_types.GetPromptRequestParams, PromptResult]) -&gt; PromptResult</code></pre>

<p v-pre>从缓存中获取一个提示，如果缓存被启用，其结果会存在于缓存中。 否则，如果缓存被启用，请拨打下一个中间软件，并将结果存储在缓存中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a prompt from the cache, if caching is enabled, and the result is in the cache. Otherwise, call the next middleware and store the result in the cache if caching is enabled.</p></details>

#### `statistics`

`python`

<pre v-pre><code>statistics(self) -&gt; ResponseCachingStatistics</code></pre>

<p v-pre>获取缓存的统计。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the statistics for the cache.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
