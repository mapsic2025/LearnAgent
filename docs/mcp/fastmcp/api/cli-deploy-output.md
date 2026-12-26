---
title: "fastmcp.cli.deploy.output"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.deploy.output

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-deploy-output.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-deploy-output)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>稳定终端和JSON输出用于Horizon CLI命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stable terminal and JSON output for Horizon CLI commands.</p></details>

## 函数

### `emit_device_challenge`

`python`

<pre v-pre><code>emit_device_challenge(authorization: DeviceAuthorization) -&gt; None</code></pre>

<p v-pre>投票开始前显示设备挑战。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Show a device challenge before polling starts.</p></details>

### `start_device_approval_status`

`python`

<pre v-pre><code>start_device_approval_status() -&gt; Status | None</code></pre>

<p v-pre>在浏览器等待批准时启动终端旋转器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start the terminal spinner while the browser approval is pending.</p></details>

### `stop_device_approval_status`

`python`

<pre v-pre><code>stop_device_approval_status(status: Status | None) -&gt; None</code></pre>

<p v-pre>激活时停止设备批准旋转器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stop a device approval spinner when one is active.</p></details>

### `emit_identity`

`python`

<pre v-pre><code>emit_identity(command: Literal['login', 'whoami'], user: HorizonUser) -&gt; None</code></pre>

<p v-pre>显示认证用户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Show the authenticated user.</p></details>

### `emit_environment_logout`

`python`

<pre v-pre><code>emit_environment_logout() -&gt; None</code></pre>

<p v-pre>解释为什么停机不能改变环境证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Explain why logout cannot change an environment credential.</p></details>

### `emit_logout`

`python`

<pre v-pre><code>emit_logout() -&gt; None</code></pre>

<p v-pre>显示本地登录结果成功。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Show a successful local logout result.</p></details>

### `emit_error`

`python`

<pre v-pre><code>emit_error(command: CommandName, category: ErrorCategory, message: str) -&gt; None</code></pre>

<p v-pre>显示一个稳定的预期命令失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Show a stable expected command failure.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
