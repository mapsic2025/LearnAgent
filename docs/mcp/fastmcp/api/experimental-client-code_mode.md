---
title: "fastmcp.experimental.client.code_mode"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.experimental.client.code_mode

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-experimental-client-code_mode.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>客户端代码模式：发现和沙盒执行在远程工具上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-side CodeMode: discovery and sandboxed execution over remote tools.</p></details>

<p v-pre><code>CodeModeClient</code> 包装一个 <code>Client</code> 或 <code>ClientGroup</code> ，并呈现与服务器侧 <code>CodeMode</code> 转换相同的发现+执行元工具。 沙盒在当地运行;其中每个 <code>call_tool</code> 都是在包客户端上的普通 <code>tools/call</code> ，因此服务器从不看到生成的代码，不需要自己的代码模块支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>CodeModeClient</code> wraps a <code>Client</code> or <code>ClientGroup</code> and presents the same discovery + execute meta-tools as the server-side <code>CodeMode</code> transform. The sandbox runs locally; each <code>call_tool</code> inside it is an ordinary <code>tools/call</code> on the wrapped client, so servers never see the generated code and need no CodeMode support of their own.</p></details>

<p v-pre>本模块为实验性，可能不作弃用而改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module is experimental and may change without deprecation.</p></details>

## 类

### `CodeModeClient`

<p v-pre>通过 CodeMode 发现和执行工具来呈现客户端的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Present a client's tools through CodeMode discovery and execute tools.</p></details>

<p v-pre><code>list_tools()</code> 只返回元工具(默认情况下为 <code>search</code> , <code>get_schema</code> ，和 <code>execute</code> ). <code>call_tool()</code> 在当地运行：发现读到包客户端的活工具列表， <code>execute</code> 在沙盒中运行 Python ，其中 <code>call_tool(name, params)</code> 调用包客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>list_tools()</code> returns only the meta-tools (by default <code>search</code>, <code>get_schema</code>, and <code>execute</code>). <code>call_tool()</code> runs them locally: discovery reads the wrapped client's live tool list, and <code>execute</code> runs Python in a sandbox where <code>call_tool(name, params)</code> calls the wrapped client.</p></details>

<p v-pre>包 <code>ClientGroup</code> 允许从多个服务器中获取一个 <code>execute</code> 块链工具，使用组名空间工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wrapping a <code>ClientGroup</code> lets one <code>execute</code> block chain tools from several servers, using the group's namespaced tool names.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client</code> :连接(或可连接) <code>Client</code> 或 <code>ClientGroup</code> ，其元工具暴露的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: The connected (or connectable) <code>Client</code> or <code>ClientGroup</code> whose tools the meta-tools expose.</p></details>

<p v-pre>- <code>sandbox_provider</code> :执行生成的代码。 默认为 <code>MontySandboxProvider</code> ，要求为 <code>fastmcp[code-mode]</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>sandbox_provider</code>: Executes generated code. Defaults to <code>MontySandboxProvider</code>, which requires <code>fastmcp[code-mode]</code>.</p></details>

<p v-pre>- <code>discovery_tools</code> :发现工具工厂，如 <code>CodeMode</code> . 默认为 <code>Search</code> 和 <code>GetSchemas</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>discovery_tools</code>: Discovery tool factories, as for <code>CodeMode</code>. Defaults to <code>Search</code> and <code>GetSchemas</code>.</p></details>

<p v-pre>- <code>execute_tool_name</code> :执行工具的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>execute_tool_name</code>: Name of the execute tool.</p></details>

<p v-pre>- <code>execute_description</code> :描述执行工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>execute_description</code>: Description of the execute tool.</p></details>

<p v-pre>- <code>max_tool_calls</code> : 最大 <code>call_tool</code> 引用量每 <code>execute</code> ; <code>None</code> 取消限制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>max_tool_calls</code>: Maximum <code>call_tool</code> invocations per <code>execute</code>; <code>None</code> removes the limit.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `client`

`python`

<pre v-pre><code>client(self) -&gt; Client[Any] | ClientGroup</code></pre>

<p v-pre>包客户端或组。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The wrapped client or group.</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self) -&gt; list[mcp_types.Tool]</code></pre>

<p v-pre>列出替代包客户端工具的元工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List the meta-tools in place of the wrapped client's tools.</p></details>

#### `call_tool_mcp`

`python`

<pre v-pre><code>call_tool_mcp(self, name: str, arguments: dict[str, Any] | None = None) -&gt; mcp_types.CallToolResult</code></pre>

<p v-pre>运行一个元工具并返回其 MCP 结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run a meta-tool and return its MCP result.</p></details>

<p v-pre>和 <code>Client.call_tool_mcp</code> 一样，一个失败的工具产生一个结果，用 <code>is_error</code> 套件而不是提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>As with <code>Client.call_tool_mcp</code>, a failing tool produces a result with <code>is_error</code> set rather than raising.</p></details>

#### `call_tool`

`python`

<pre v-pre><code>call_tool(self, name: str, arguments: dict[str, Any] | None = None) -&gt; CallToolResult</code></pre>

<p v-pre>运行一个元工具，并分析它的结果像 <code>Client.call_tool</code> 一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run a meta-tool and parse its result as <code>Client.call_tool</code> does.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ToolError</code> :如果工具失败， <code>raise_on_error</code> 是真实的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ToolError</code>: If the tool fails and <code>raise_on_error</code> is true.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
