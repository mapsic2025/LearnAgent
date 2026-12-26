---
title: "fastmcp.client.mixins.resources"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.mixins.resources

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-mixins-resources.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-mixins-resources)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 客户端的资源相关方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource-related methods for FastMCP Client.</p></details>

## 类

### `ClientResourcesMixin`

<p v-pre>Mixin为客户端提供与资源相关的方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing resource-related methods for Client.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_resources_mcp`

`python`

<pre v-pre><code>list_resources_mcp(self: Client) -&gt; mcp_types.ListResourcesResult</code></pre>

<p v-pre>发送资源/列表请求并返回完整的 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a resources/list request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>cursor</code> :从之前的请求的下一个Cursor中选择的 pagination光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cursor</code>: Optional pagination cursor from a previous request's nextCursor.</p></details>

<p v-pre>- <code>cache_mode</code> :反应-缓存行为(仅使用缓存和现代连接进行活动). 见 <code>list_tools_mcp</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior (only active with a cache and a modern connection). See <code>list_tools_mcp</code>.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. ListResourcesResult:协议中完整的响应对象，包含资源列表和任何额外的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.ListResourcesResult: The complete response object from the protocol, containing the list of resources and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self: Client, max_pages: int = AUTO_PAGINATION_MAX_PAGES) -&gt; list[mcp_types.Resource]</code></pre>

<p v-pre>获取服务器上的所有可用资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve all resources available on the server.</p></details>

<p v-pre>如果服务器 pagnization 显示结果，则此方法会自动获取所有页面，返回完整列表。 对于手动的 pagination 控制(例如，用于渐进处理大结果集)，使用带有光标参数的列表_resources_mcp().</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method automatically fetches all pages if the server paginates results, returning the complete list. For manual pagination control (e.g., to handle large result sets incrementally), use list_resources_mcp() with the cursor parameter.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>max_pages</code> :在提升前获取的最大页数。 默认为250。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_pages</code>: Maximum number of pages to fetch before raising. Defaults to 250.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 列表\[mcp_types.resource]:所有资源对象的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[mcp_types.Resource]: A list of all Resource objects.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在页码完成前达到页数限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the page limit is reached before pagination completes.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `list_resource_templates_mcp`

`python`

<pre v-pre><code>list_resource_templates_mcp(self: Client) -&gt; mcp_types.ListResourceTemplatesResult</code></pre>

<p v-pre>发送资源/列表RefaceTemplates请求并返回完整的 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a resources/listResourceTemplates request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>cursor</code> :从之前的请求的下一个Cursor中选择的 pagination光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cursor</code>: Optional pagination cursor from a previous request's nextCursor.</p></details>

<p v-pre>- <code>cache_mode</code> :反应-缓存行为(仅使用缓存和现代连接进行活动). 见 <code>list_tools_mcp</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior (only active with a cache and a modern connection). See <code>list_tools_mcp</code>.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. ListResourceTemplatesResult:协议的完整响应对象，包含资源模板列表和任何额外的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.ListResourceTemplatesResult: The complete response object from the protocol, containing the list of resource templates and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self: Client, max_pages: int = AUTO_PAGINATION_MAX_PAGES) -&gt; list[mcp_types.ResourceTemplate]</code></pre>

<p v-pre>获取服务器上可用的所有资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve all resource templates available on the server.</p></details>

<p v-pre>如果服务器 pagnization 显示结果，则此方法会自动获取所有页面，返回完整列表。 对于手动的 pagination 控制(例如，用于渐进处理大结果集)，使用光标参数的list_resource_templates_mcp().</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method automatically fetches all pages if the server paginates results, returning the complete list. For manual pagination control (e.g., to handle large result sets incrementally), use list_resource_templates_mcp() with the cursor parameter.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>max_pages</code> :在提升前获取的最大页数。 默认为250。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_pages</code>: Maximum number of pages to fetch before raising. Defaults to 250.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 列表\[mcp_types. requestTemplate]:所有资源Template对象的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[mcp_types.ResourceTemplate]: A list of all ResourceTemplate objects.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在页码完成前达到页数限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the page limit is reached before pagination completes.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `read_resource_mcp`

`python`

<pre v-pre><code>read_resource_mcp(self: Client, uri: AnyUrl | str, meta: dict[str, Any] | None = None) -&gt; mcp_types.ReadResourceResult</code></pre>

<p v-pre>发送资源/读取请求并返回完整 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a resources/read request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :要读资源URI. 可以是字符串或 AnyUrl 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The URI of the resource to read. Can be a string or an AnyUrl object.</p></details>

<p v-pre>- <code>meta</code> :请求元数据(例如，用于 SEP -1686任务). 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Request metadata (e.g., for SEP-1686 tasks). Defaults to None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. ReadResourceResult:协议中包含资源内容和任何附加元数据的完整响应对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.ReadResourceResult: The complete response object from the protocol, containing the resource contents and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `read_resource`

`python`

<pre v-pre><code>read_resource(self: Client, uri: AnyUrl | str) -&gt; list[mcp_types.TextResourceContents | mcp_types.BlobResourceContents]</code></pre>

<p v-pre>读取资源或解析模板的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the contents of a resource or resolved template.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :要读资源URI. 可以是字符串或 AnyUrl 对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The URI of the resource to read. Can be a string or an AnyUrl object.</p></details>

<p v-pre>- <code>version</code> :具体版本待读。 如果没有，请读出最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Specific version to read. If None, reads highest version.</p></details>

<p v-pre>- <code>meta</code> :可选的请求级元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional request-level metadata.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 列表\[mcp_types. TelectResourceContents QQmcp_types. BlobResourceContents):一个内容对象列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[mcp_types.TextResourceContents | mcp_types.BlobResourceContents]: A list of content objects.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
