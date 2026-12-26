---
title: "fastmcp.utilities.inspect"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.inspect

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-inspect.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-inspect)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>检查用水电费 FastMCP 例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Utilities for inspecting FastMCP instances.</p></details>

## 函数

### `inspect_fastmcp_v2`

`python`

<pre v-pre><code>inspect_fastmcp_v2(mcp: FastMCP[Any]) -&gt; FastMCPInfo</code></pre>

<p v-pre>从一个 FastMCP v2.x 实例中提取信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract information from a FastMCP v2.x instance.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp</code> :检查的 FastMCP v2.x 实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp</code>: The FastMCP v2.x instance to inspect</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- FastMCPInfo数据类，包含提取的信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCPInfo dataclass containing the extracted information</p></details>

### `inspect_fastmcp_v1`

`python`

<pre v-pre><code>inspect_fastmcp_v1(mcp: SDKServer) -&gt; FastMCPInfo</code></pre>

<p v-pre>使用客户端提取一个 FastMCP v1.x 实例的信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract information from a FastMCP v1.x instance using a Client.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp</code> :检查的 FastMCP v1.x 实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp</code>: The FastMCP v1.x instance to inspect</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- FastMCPInfo数据类，包含提取的信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCPInfo dataclass containing the extracted information</p></details>

### `inspect_fastmcp`

`python`

<pre v-pre><code>inspect_fastmcp(mcp: FastMCP[Any] | SDKServer) -&gt; FastMCPInfo</code></pre>

<p v-pre>从一个 FastMCP 实例中提取信息到一个数据类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract information from a FastMCP instance into a dataclass.</p></details>

<p v-pre>此函数自动检测实例是 FastMCP v1.x还是 v2.x，并使用适当的提取方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This function automatically detects whether the instance is FastMCP v1.x or v2.x and uses the appropriate extraction method.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp</code> :检查的 FastMCP 例(v1.x或v2.x)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp</code>: The FastMCP instance to inspect (v1.x or v2.x)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- FastMCPInfo数据类，包含提取的信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCPInfo dataclass containing the extracted information</p></details>

### `format_fastmcp_info`

`python`

<pre v-pre><code>format_fastmcp_info(info: FastMCPInfo) -&gt; bytes</code></pre>

<p v-pre>格式化为 FastMCPInfo FastMCP - 特定的JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format FastMCPInfo as FastMCP-specific JSON.</p></details>

<p v-pre>这包括 FastMCP ——标记，启用，说明等特定字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This includes FastMCP-specific fields like tags, enabled, annotations, etc.</p></details>

### `format_mcp_info`

`python`

<pre v-pre><code>format_mcp_info(mcp: FastMCP[Any] | SDKServer) -&gt; bytes</code></pre>

<p v-pre>将服务器信息格式化为标准 MCP 协议JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format server info as standard MCP protocol JSON.</p></details>

<p v-pre>使用客户端来获得标准 MCP 协议格式，并带有骆驼Case字段。 包括顶级的版本元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses Client to get the standard MCP protocol format with camelCase fields. Includes version metadata at the top level.</p></details>

### `format_info`

`python`

<pre v-pre><code>format_info(mcp: FastMCP[Any] | SDKServer, format: InspectFormat | Literal['fastmcp', 'mcp'], info: FastMCPInfo | None = None) -&gt; bytes</code></pre>

<p v-pre>按照指定格式格式格式化服务器信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Format server information according to the specified format.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp</code> : FastMCP 实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp</code>: The FastMCP instance</p></details>

<p v-pre>- <code>format</code> :输出格式("fastmcp"或"mcp")</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>format</code>: Output format ("fastmcp" or "mcp")</p></details>

<p v-pre>- <code>info</code> :预选摘录的FastMCPInfo(可选，如果不提供则将提取)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>info</code>: Pre-extracted FastMCPInfo (optional, will be extracted if not provided)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- JSON 字节，以要求的格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JSON bytes in the requested format</p></details>

## 类

### `ToolInfo`

<p v-pre>有关工具的信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Information about a tool.</p></details>

### `PromptInfo`

<p v-pre>有关一个即时消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Information about a prompt.</p></details>

### `ResourceInfo`

<p v-pre>资源信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Information about a resource.</p></details>

### `TemplateInfo`

<p v-pre>资源模板信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Information about a resource template.</p></details>

### `FastMCPInfo`

<p v-pre>从一个 FastMCP 实例中提取的信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Information extracted from a FastMCP instance.</p></details>

### `InspectFormat`

<p v-pre>检查命令的输出格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Output format for inspect command.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
