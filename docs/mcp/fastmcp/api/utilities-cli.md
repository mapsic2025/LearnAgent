---
title: "fastmcp.utilities.cli"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.cli

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-cli.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-cli)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.utilities.cli 模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.cli module.</p></details>

## 函数

### `is_already_in_uv_subprocess`

`python`

<pre v-pre><code>is_already_in_uv_subprocess() -&gt; bool</code></pre>

<p v-pre>检查我们是否已经在运行 FastMCP uv 子进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if we're already running in a FastMCP uv subprocess.</p></details>

### `load_and_merge_config`

`python`

<pre v-pre><code>load_and_merge_config(server_spec: str | None, **cli_overrides) -&gt; tuple[MCPServerConfig, str]</code></pre>

<p v-pre>从服务器_ spec 装入配置并应用 CLI 覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load config from server_spec and apply CLI overrides.</p></details>

<p v-pre>它将合并在运行、检查和dev命令之间重复的配置解析逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This consolidates the config parsing logic that was duplicated across run, inspect, and dev commands.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>server_spec</code> : Python 文件、配置文件、 URL，或无自动检测</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_spec</code>: Python file, config file, URL, or None to auto-detect</p></details>

<p v-pre>- <code>cli_overrides</code> : 超过配置值的 CLI 参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cli_overrides</code>: CLI arguments that override config values</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- Tuple of(MCPServerConfig，解析_ server_ spec) 调制器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tuple of (MCPServerConfig, resolved_server_spec)</p></details>

### `log_server_banner`

`python`

<pre v-pre><code>log_server_banner(server: FastMCP[Any]) -&gt; None</code></pre>

<p v-pre>创建和日志带有服务器信息和标志的格式化的横幅。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creates and logs a formatted banner with server information and logo.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
