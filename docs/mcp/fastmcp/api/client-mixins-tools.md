---
title: "fastmcp.client.mixins.tools"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.mixins.tools

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-mixins-tools.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-mixins-tools)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 客户端与工具相关的方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tool-related methods for FastMCP Client.</p></details>

## 类

### `ClientToolsMixin`

<p v-pre>Mixin为客户端提供工具相关方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing tool-related methods for Client.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools_mcp`

`python`

<pre v-pre><code>list_tools_mcp(self: Client) -&gt; mcp_types.ListToolsResult</code></pre>

<p v-pre>发送工具/列表请求并返回完整的 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a tools/list request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>cursor</code> :从之前的请求的下一个Cursor中选择的 pagination光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cursor</code>: Optional pagination cursor from a previous request's nextCursor.</p></details>

<p v-pre>- <code>cache_mode</code> :此调用的反应-缓存行为(仅在客户端以缓存构建且连接为现代时才活动). <code>"use"</code> (默认) 服务与存储; <code>"refresh"</code> 不服务存储; <code>"bypass"</code> 跳过缓存。 光标页面总是跳过缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for this call (only active when the client was built with a cache and the connection is modern). <code>"use"</code> (default) serves and stores; <code>"refresh"</code> stores without serving; <code>"bypass"</code> skips the cache. A cursor page always skips the cache.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. ListToolsResult:协议中完整的响应对象，包含工具和任何附加元数据列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.ListToolsResult: The complete response object from the protocol, containing the list of tools and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self: Client, max_pages: int = AUTO_PAGINATION_MAX_PAGES) -&gt; list[mcp_types.Tool]</code></pre>

<p v-pre>获取服务器上可用的全部工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve all tools available on the server.</p></details>

<p v-pre>如果服务器 pagnization 显示结果，则此方法会自动获取所有页面，返回完整列表。 对于手动的 pagination 控制(例如，用于渐进处理大结果集)，使用带有光标参数的列表_tools_mcp().</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method automatically fetches all pages if the server paginates results, returning the complete list. For manual pagination control (e.g., to handle large result sets incrementally), use list_tools_mcp() with the cursor parameter.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>max_pages</code> :在提升前获取的最大页数。 默认为250。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_pages</code>: Maximum number of pages to fetch before raising. Defaults to 250.</p></details>

<p v-pre>- <code>cache_mode</code> :第一页的响应-缓存行为(仅在客户端以缓存构建且连接为现代时才活动). <code>"use"</code> (默认) 服务与存储; <code>"refresh"</code> 不服务存储; <code>"bypass"</code> 跳过缓存。 后续光标页面总是跳过缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior for the first page (only active when the client was built with a cache and the connection is modern). <code>"use"</code> (default) serves and stores; <code>"refresh"</code> stores without serving; <code>"bypass"</code> skips the cache. Subsequent cursor pages always skip the cache.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 列表\[mcp_types.Tool]:所有工具对象列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[mcp_types.Tool]: A list of all Tool objects.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在页码完成前达到页数限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the page limit is reached before pagination completes.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `call_tool_mcp`

`python`

<pre v-pre><code>call_tool_mcp(self: Client, name: str, arguments: dict[str, Any], progress_handler: ProgressHandler | None = None, timeout: datetime.timedelta | float | int | None = None, meta: dict[str, Any] | None = None) -&gt; mcp_types.CallToolResult</code></pre>

<p v-pre>发送工具/调用请求并返回完整的 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a tools/call request and return the complete MCP protocol result.</p></details>

<p v-pre>这种方法返回原始的CallTooLResult对象，它包括一个异端的参数和其他元数据。 如果工具调用导致错误，它不会提出例外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method returns the raw CallToolResult object, which includes an isError flag and other metadata. It does not raise an exception if the tool call results in an error.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :调用工具的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The name of the tool to call.</p></details>

<p v-pre>- <code>arguments</code> :传递工具的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Arguments to pass to the tool.</p></details>

<p v-pre>- <code>timeout</code> :工具调用时的超时。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout</code>: The timeout for the tool call. Defaults to None.</p></details>

<p v-pre>- <code>progress_handler</code> :用于工具调用的进步处理器。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>progress_handler</code>: The progress handler to use for the tool call. Defaults to None.</p></details>

<p v-pre>- <code>meta</code> :与请求一起包含的附加元数据。 这对传递不应是工具参数但可能影响服务器侧处理的上下文信息(如用户ID，痕量ID，或首选)有用。 服务器可以通过 <code>context.request_context.meta</code> 访问此功能。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Additional metadata to include with the request. This is useful for passing contextual information (like user IDs, trace IDs, or preferences) that shouldn't be tool arguments but may influence server-side processing. The server can access this via <code>context.request_context.meta</code>. Defaults to None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. CallToolResult:协议中完整的响应对象，包含工具结果和任何额外的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.CallToolResult: The complete response object from the protocol, containing the tool result and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果工具调用请求导致超时 Error QQ JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the tool call requests results in a TimeoutError | JSONRPCError</p></details>

#### `call_tool`

`python`

<pre v-pre><code>call_tool(self: Client, name: str, arguments: dict[str, Any] | None = None) -&gt; CallToolResult</code></pre>

<p v-pre>在服务器上调用工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call a tool on the server.</p></details>

<p v-pre>与 call_tool_mcp不同，如果工具调用导致错误，这种方法会引发一个工具错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unlike call_tool_mcp, this method raises a ToolError if the tool call results in an error.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :调用工具的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The name of the tool to call.</p></details>

<p v-pre>- <code>arguments</code> :传递工具的参数。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Arguments to pass to the tool. Defaults to None.</p></details>

<p v-pre>- <code>version</code> :需要调用的特定工具版本。 如果没有，请调用最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Specific tool version to call. If None, calls highest version.</p></details>

<p v-pre>- <code>timeout</code> :工具调用时的超时。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout</code>: The timeout for the tool call. Defaults to None.</p></details>

<p v-pre>- <code>progress_handler</code> :用于工具调用的进步处理器。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>progress_handler</code>: The progress handler to use for the tool call. Defaults to None.</p></details>

<p v-pre>- <code>raise_on_error</code> :如果工具调用导致错误，是否提出例外。 默认为True。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>raise_on_error</code>: Whether to raise an exception if the tool call results in an error. Defaults to True.</p></details>

<p v-pre>- <code>meta</code> :与请求一起包含的附加元数据。 这对传递不应是工具参数但可能影响服务器侧处理的上下文信息(如用户ID，痕量ID，或首选)有用。 服务器可以通过 <code>context.request_context.meta</code> 访问此功能。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Additional metadata to include with the request. This is useful for passing contextual information (like user IDs, trace IDs, or preferences) that shouldn't be tool arguments but may influence server-side processing. The server can access this via <code>context.request_context.meta</code>. Defaults to None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 工具返回的内容。 如果工具返回结构化输出，则返回时会作为数据类(如果有输出计划)或词典;否则，返回内容块列表。 注意：要接收结构化和无结构化输出，请使用 call_tool_mcp 代替，并访问原始结果对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The content returned by the tool. If the tool returns structured outputs, they are returned as a dataclass (if an output schema is available) or a dictionary; otherwise, a list of content blocks is returned. Note: to receive both structured and unstructured outputs, use call_tool_mcp instead and access the raw result object.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ToolError</code> :如果工具调用导致错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ToolError</code>: If the tool call results in an error.</p></details>

<p v-pre>- <code>MCPError</code> :如果工具调用请求导致超时 Error QQ JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the tool call request results in a TimeoutError | JSONRPCError</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
