---
title: "fastmcp.client.mixins.prompts"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.mixins.prompts

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-mixins-prompts.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-mixins-prompts)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 客户端的即时相关方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompt-related methods for FastMCP Client.</p></details>

## 类

### `ClientPromptsMixin`

<p v-pre>Mixin为客户端提供即时相关方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing prompt-related methods for Client.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_prompts_mcp`

`python`

<pre v-pre><code>list_prompts_mcp(self: Client) -&gt; mcp_types.ListPromptsResult</code></pre>

<p v-pre>发送一个提示/列表请求并返回完整的 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a prompts/list request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>cursor</code> :从之前的请求的下一个Cursor中选择的 pagination光标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cursor</code>: Optional pagination cursor from a previous request's nextCursor.</p></details>

<p v-pre>- <code>cache_mode</code> :反应-缓存行为(仅使用缓存和现代连接进行活动). 见 <code>list_tools_mcp</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_mode</code>: Response-cache behavior (only active with a cache and a modern connection). See <code>list_tools_mcp</code>.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. ListPromptsResult:协议中完整的响应对象，包含提示列表和任何额外的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.ListPromptsResult: The complete response object from the protocol, containing the list of prompts and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self: Client, max_pages: int = AUTO_PAGINATION_MAX_PAGES) -&gt; list[mcp_types.Prompt]</code></pre>

<p v-pre>获取服务器上可用的全部提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve all prompts available on the server.</p></details>

<p v-pre>如果服务器 pagnization 显示结果，则此方法会自动获取所有页面，返回完整列表。 对于手动 pagination 控制(例如，用于渐进处理大结果集)，使用带有光标参数的列表_promts_mcp().</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method automatically fetches all pages if the server paginates results, returning the complete list. For manual pagination control (e.g., to handle large result sets incrementally), use list_prompts_mcp() with the cursor parameter.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>max_pages</code> :在提升前获取的最大页数。 默认为250。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_pages</code>: Maximum number of pages to fetch before raising. Defaults to 250.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 列出\[mcp_types.Prompt]:所有快速对象的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- list\[mcp_types.Prompt]: A list of all Prompt objects.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在页码完成前达到页数限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If the page limit is reached before pagination completes.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `get_prompt_mcp`

`python`

<pre v-pre><code>get_prompt_mcp(self: Client, name: str, arguments: dict[str, Any] | None = None, meta: dict[str, Any] | None = None) -&gt; mcp_types.GetPromptResult</code></pre>

<p v-pre>发送提示/获取请求并返回完整 MCP 协议结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Send a prompts/get request and return the complete MCP protocol result.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :要检索的提示词名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The name of the prompt to retrieve.</p></details>

<p v-pre>- <code>arguments</code> :通过提示的参数。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Arguments to pass to the prompt. Defaults to None.</p></details>

<p v-pre>- <code>meta</code> :请求元数据(例如，用于 SEP -1686任务). 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Request metadata (e.g., for SEP-1686 tasks). Defaults to None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. GetPromptResult:协议的完整响应对象，包含及时消息和任何额外的元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.GetPromptResult: The complete response object from the protocol, containing the prompt messages and any additional metadata.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self: Client, name: str, arguments: dict[str, Any] | None = None) -&gt; mcp_types.GetPromptResult</code></pre>

<p v-pre>从服务器获取已解析的快速消息列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Retrieve a rendered prompt message list from the server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :要检索的提示词名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The name of the prompt to retrieve.</p></details>

<p v-pre>- <code>arguments</code> :通过提示的参数。 默认为无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>arguments</code>: Arguments to pass to the prompt. Defaults to None.</p></details>

<p v-pre>- <code>version</code> :需要获得特定的即时版本。 如果无，则获得最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Specific prompt version to get. If None, gets highest version.</p></details>

<p v-pre>- <code>meta</code> :可选的请求级元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>meta</code>: Optional request-level metadata.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-mcp_types. GetPromptResult:完整的响应对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- mcp_types.GetPromptResult: The complete response object.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>RuntimeError</code> :如果在客户端没有连接时被调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>RuntimeError</code>: If called while the client is not connected.</p></details>

<p v-pre>- <code>MCPError</code> :如果请求导致超时(QQ) JSONRPCEROR</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>MCPError</code>: If the request results in a TimeoutError | JSONRPCError</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
