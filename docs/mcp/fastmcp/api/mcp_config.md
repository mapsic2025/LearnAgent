---
title: "fastmcp.mcp_config"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.mcp_config

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-mcp_config.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-mcp_config)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Canonical MCP 配置格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Canonical MCP Configuration Format.</p></details>

<p v-pre>本模块定义了 Model Context Protocol ( MCP )服务器的标准配置格式。 它提供了一个客户端不可知，可扩展的格式，可以适用于所有 MCP 执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module defines the standard configuration format for Model Context Protocol (MCP) servers. It provides a client-agnostic, extensible format that can be used across all MCP implementations.</p></details>

<p v-pre>配置格式支持 stdio 和远程(HTTP/SSE)传输，对服务器元数据，认证，和执行参数都有全面的字段定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configuration format supports both stdio and remote (HTTP/SSE) transports, with comprehensive field definitions for server metadata, authentication, and execution parameters.</p></details>

<p v-pre>示例配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example configuration:</p></details>

`json`

<pre v-pre><code>{&#10;    "mcpServers": {&#10;        "my-server": {&#10;            "command": "npx",&#10;            "args": ["-y", "@my/mcp-server"],&#10;            "env": {"API_KEY": "secret"},&#10;            "timeout": 30000,&#10;            "description": "My MCP server"&#10;        }&#10;    }&#10;}</code></pre>

## 函数

### `infer_transport_type_from_url`

`python`

<pre v-pre><code>infer_transport_type_from_url(url: str | AnyUrl) -&gt; Literal['http', 'sse']</code></pre>

<p v-pre>从给定的URL中推断出合适的传输类型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Infer the appropriate transport type from the given URL.</p></details>

### `update_config_file`

`python`

<pre v-pre><code>update_config_file(file_path: Path, server_name: str, server_config: CanonicalMCPServerTypes) -&gt; None</code></pre>

<p v-pre>从服务器对象更新一个 MCP 配置文件，保留已有字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Update an MCP configuration file from a server object, preserving existing fields.</p></details>

<p v-pre>用于更新第三方工具的mcpServer 配置，这样我们就不会担心在这里转换服务器对象了。 缺少或空文件被作为没有服务器的配置处理，因此它是在写入时创建的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is used for updating the mcpServer configurations of third-party tools so we do not worry about transforming server objects here. A missing or empty file is treated as a config with no servers, so it is created on write.</p></details>

## 类

### `StdioMCPServer`

<p v-pre>MCP 服务器配置用于 stdio 传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP server configuration for stdio transport.</p></details>

<p v-pre>这是使用 stdio 传输的 MCP 服务器的犬形配置格式。 <code>timeout</code> 在一个 <code>MCPConfig</code> . 它优先于客户端超时;0禁用它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the canonical configuration format for MCP servers using stdio transport. <code>timeout</code> sets the per-request timeout in milliseconds when used in an <code>MCPConfig</code>. It takes precedence over the client timeout; zero disables it.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_transport`

`python`

<pre v-pre><code>to_transport(self) -&gt; StdioTransport | FastMCPTransport</code></pre>

### `TransformingStdioMCPServer`

<p v-pre>带有工具变换的 Stdio 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Stdio server with tool transforms.</p></details>

### `RemoteMCPServer`

<p v-pre>MCP HTTP/SSE传输的服务器配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP server configuration for HTTP/SSE transport.</p></details>

<p v-pre>这是使用远程传输的 MCP 服务器的犬形配置格式。 <code>timeout</code> 在一个 <code>MCPConfig</code> . 它优先于客户端超时;0禁用它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the canonical configuration format for MCP servers using remote transports. <code>timeout</code> sets the per-request timeout in milliseconds when used in an <code>MCPConfig</code>. It takes precedence over the client timeout; zero disables it.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `to_transport`

`python`

<pre v-pre><code>to_transport(self) -&gt; StreamableHttpTransport | SSETransport | FastMCPTransport</code></pre>

### `TransformingRemoteMCPServer`

<p v-pre>一个具有工具变换的远程服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Remote server with tool transforms.</p></details>

### `MCPConfig`

<p v-pre>MCP 符合cononic MCP 配置格式的服务器的配置对象，同时添加额外字段以启用 FastMCP - 工具转换和通过标记过滤等特定特性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A configuration object for MCP Servers that conforms to the canonical MCP configuration format while adding additional fields for enabling FastMCP-specific features like tool transformations and filtering by tags.</p></details>

<p v-pre>严格意义上的MCCONFIG，参见 <code>CanonicalMCPConfig</code> 级。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For an MCPConfig that is strictly canonical, see the <code>CanonicalMCPConfig</code> class.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `wrap_servers_at_root`

`python`

<pre v-pre><code>wrap_servers_at_root(cls, values: dict[str, Any]) -&gt; dict[str, Any]</code></pre>

<p v-pre>如果没有mcpServers键，但根部有服务器配置，请将其包起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If there's no mcpServers key but there are server configs at root, wrap them.</p></details>

#### `add_server`

`python`

<pre v-pre><code>add_server(self, name: str, server: MCPServerTypes) -&gt; None</code></pre>

<p v-pre>在配置中添加或更新服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add or update a server in the configuration.</p></details>

#### `from_dict`

`python`

<pre v-pre><code>from_dict(cls, config: dict[str, Any]) -&gt; Self</code></pre>

<p v-pre>解析 MCP 从字典格式进行配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse MCP configuration from dictionary format.</p></details>

#### `to_dict`

`python`

<pre v-pre><code>to_dict(self) -&gt; dict[str, Any]</code></pre>

<p v-pre>将 MCCONfig 转换为字典格式，保留所有字段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert MCPConfig to dictionary format, preserving all fields.</p></details>

#### `write_to_file`

`python`

<pre v-pre><code>write_to_file(self, file_path: Path) -&gt; None</code></pre>

<p v-pre>写入配置到 JSON文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Write configuration to JSON file.</p></details>

#### `from_file`

`python`

<pre v-pre><code>from_file(cls, file_path: Path) -&gt; Self</code></pre>

<p v-pre>从 JSON文件装入配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load configuration from JSON file.</p></details>

### `CanonicalMCPConfig`

<p v-pre>Canonical MCP 配置格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Canonical MCP configuration format.</p></details>

<p v-pre>这定义了 Model Context Protocol 服务器的标准配置格式。 格式设计为客户不可知，可推广，供今后使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This defines the standard configuration format for Model Context Protocol servers. The format is designed to be client-agnostic and extensible for future use cases.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `add_server`

`python`

<pre v-pre><code>add_server(self, name: str, server: CanonicalMCPServerTypes) -&gt; None</code></pre>

<p v-pre>在配置中添加或更新服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add or update a server in the configuration.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
