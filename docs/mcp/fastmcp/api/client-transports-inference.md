---
title: "fastmcp.client.transports.inference"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.transports.inference

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-transports-inference.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-transports-inference)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.client.transports.inference模块的参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.transports.inference module.</p></details>

## 函数

### `infer_transport`

`python`

<pre v-pre><code>infer_transport(transport: ClientTransport | FastMCP | SDKServer | AnyUrl | Path | MCPConfig | dict[str, Any] | str) -&gt; ClientTransport</code></pre>

<p v-pre>从给定的传输论据推断出适当的传输类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Infer the appropriate transport type from the given transport argument.</p></details>

<p v-pre>此函数试图从所提供的参数推断正确的传输类型，处理各种输入类型并将其转换为适当的客户端传输子类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function attempts to infer the correct transport type from the provided argument, handling various input types and converting them to the appropriate ClientTransport subclass.</p></details>

<p v-pre>该函数支持这些输入类型：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The function supports these input types:</p></details>

<p v-pre>- 客户传输：未经修改直接使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ClientTransport: Used directly without modification</p></details>

<p v-pre>- FastMCP 或 SDKServer: 创建内置FastMCP传输</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP or SDKServer: Creates an in-memory FastMCPTransport</p></details>

<p v-pre>- 路径：创建 PythonStdioTransport(.py)或NodeStodioTransport(.js)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Path: Creates PythonStdioTransport (.py) or NodeStdioTransport (.js)</p></details>

<p v-pre>- AnyUrl 或 str (URL): 创建可流式HttpTransport(默认)或SSETransport(用于/sse端点). 指定一个。py 或。js文件的字符串仍然推断为 stdio 传输，但发出一个 FastMCPDeprecation Warning; 转而通过路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AnyUrl or str (URL): Creates StreamableHttpTransport (default) or SSETransport (for /sse endpoints). A str naming an existing .py or .js file still infers a stdio transport but emits a FastMCPDeprecationWarning; pass a Path instead.</p></details>

<p v-pre>- MCCONfig或dict:创建MCCONfigTransport，可能连接到多个服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCPConfig or dict: Creates MCPConfigTransport, potentially connecting to multiple servers</p></details>

<p v-pre>对于HTTP URL，它们被假定为 Streamable HTTP URL，除非它们结束于 <code>/sse</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For HTTP URLs, they are assumed to be Streamable HTTP URLs unless they end in <code>/sse</code>.</p></details>

<p v-pre>对于拥有多个服务器的MCCONfig，创建了复合客户端，在每个服务器上挂载其名称为前缀的服务器。 这允许通过单一的统一客户端接口从多个服务器获取工具和资源，使用诸如 <code>servername_toolname</code> 工具的命名模式和 <code>protocol://servername/path</code> 资源等命名模式。 如果MCConfig只包含一个服务器，则建立直接连接而不设前缀。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For MCPConfig with multiple servers, a composite client is created where each server is mounted with its name as prefix. This allows accessing tools and resources from multiple servers through a single unified client interface, using naming patterns like <code>servername_toolname</code> for tools and <code>protocol://servername/path</code> for resources. If the MCPConfig contains only one server, a direct connection is established without prefixing.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

`python`

<pre v-pre><code># Connect to a local Python script&#10;transport = infer_transport(Path("my_script.py"))&#10;&#10;# Connect to a remote server via HTTP&#10;transport = infer_transport("http://example.com/mcp")&#10;&#10;# Connect to multiple servers using MCPConfig&#10;config = {&#10;    "mcpServers": {&#10;        "weather": {"url": "http://weather.example.com/mcp"},&#10;        "calendar": {"url": "http://calendar.example.com/mcp"}&#10;    }&#10;}&#10;transport = infer_transport(config)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
