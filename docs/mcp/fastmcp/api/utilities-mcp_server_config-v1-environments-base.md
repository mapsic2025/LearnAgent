---
title: "fastmcp.utilities.mcp_server_config.v1.environments.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.mcp_server_config.v1.environments.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-mcp_server_config-v1-environments-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-mcp_server_config-v1-environments-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 用于 fastmcp.utilities.mcp_server_config.v1. 环境。base模块的参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.mcp_server_config.v1.environments.base module.</p></details>

## 类

### `Environment`

<p v-pre>环境配置基础类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for environment configuration.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `build_command`

`python`

<pre v-pre><code>build_command(self, command: list[str]) -&gt; list[str]</code></pre>

<p v-pre>以环境设置构建全指令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build the full command with environment setup.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>command</code> : 以环境设置包扎的基地指令</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>command</code>: Base command to wrap with environment setup</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 准备执行子进程的全部命令</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Full command ready for subprocess execution</p></details>

#### `prepare`

`python`

<pre v-pre><code>prepare(self, output_dir: Path | None = None) -&gt; None</code></pre>

<p v-pre>准备环境(可选，可以是无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prepare the environment (optional, can be no-op).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>output_dir</code> :持久环境设置目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>output_dir</code>: Directory for persistent environment setup</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
