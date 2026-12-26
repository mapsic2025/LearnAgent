---
title: "fastmcp.cli.discovery"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.discovery

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-discovery.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-discovery)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>发现 MCP 在编辑器配置文件中配置的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discover MCP servers configured in editor config files.</p></details>

<p v-pre>扫描来自编辑器的文件系统可读配置文件，如 Claude Desktop , Claude Code ,Cursor，双子座CLI，和Goose，以及项目级别 <code>mcp.json</code> 文件。 每个发现的服务器都可以通过名称(或 <code>source:name</code> )解决，因此CLI可以连接而无需URL或文件路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scans filesystem-readable config files from editors like Claude Desktop, Claude Code, Cursor, Gemini CLI, and Goose, as well as project-level <code>mcp.json</code> files. Each discovered server can be resolved by name (or <code>source:name</code>) so the CLI can connect without requiring a URL or file path.</p></details>

## 函数

### `discover_servers`

`python`

<pre v-pre><code>discover_servers(start_dir: Path | None = None) -&gt; list[DiscoveredServer]</code></pre>

<p v-pre>运行所有扫描仪并返回综合结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run all scanners and return the combined results.</p></details>

<p v-pre>跨源的复制名称保存着——调用者可以使用：pyattr: <code>DiscoveredServer.qualified_name</code> 来解析。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Duplicate names across sources are preserved — callers can use :pyattr:<code>DiscoveredServer.qualified_name</code> to disambiguate.</p></details>

### `resolve_name`

`python`

<pre v-pre><code>resolve_name(name: str, start_dir: Path | None = None) -&gt; ClientTransport</code></pre>

<p v-pre>解析服务器名称( 或 <code>source:name</code> )到传送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve a server name (or <code>source:name</code>) to a transport.</p></details>

<p v-pre>升起：类： <code>ValueError</code> ，当名称没有找到或模糊。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises :class:<code>ValueError</code> when the name is not found or is ambiguous.</p></details>

## 类

### `DiscoveredServer`

<p v-pre>在编辑器或项目配置中发现的单 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A single MCP server found in an editor or project config.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `qualified_name`

`python`

<pre v-pre><code>qualified_name(self) -&gt; str</code></pre>

<p v-pre>完全合格 <code>source:name</code> 标识符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fully qualified <code>source:name</code> identifier.</p></details>

#### `transport_summary`

`python`

<pre v-pre><code>transport_summary(self) -&gt; str</code></pre>

<p v-pre>人类可读的单线车描述传输。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Human-readable one-liner describing the transport.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
