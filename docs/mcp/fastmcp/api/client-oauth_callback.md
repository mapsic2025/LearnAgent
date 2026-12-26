---
title: "fastmcp.client.oauth_callback"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.oauth_callback

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-oauth_callback.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-oauth_callback)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OAuth 处理授权码流的回调服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth callback server for handling authorization code flows.</p></details>

<p v-pre>这个模块提供了一个可重复使用的回调服务器，可以处理 OAuth 重定向并显示对用户的风格响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a reusable callback server that can handle OAuth redirects and display styled responses to users.</p></details>

## 函数

### `create_callback_html`

`python`

<pre v-pre><code>create_callback_html(message: str, is_success: bool = True, title: str = 'FastMCP OAuth', server_url: str | None = None) -&gt; str</code></pre>

<p v-pre>创建一个风格化的 HTML回音 OAuth 调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a styled HTML response for OAuth callbacks.</p></details>

### `create_oauth_callback_server`

`python`

<pre v-pre><code>create_oauth_callback_server(port: int, host: str = '127.0.0.1', callback_path: str = '/callback', server_url: str | None = None, result_container: OAuthCallbackResult | None = None, result_ready: anyio.Event | None = None) -&gt; Server</code></pre>

<p v-pre>创建一个 OAuth 回调服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an OAuth callback server.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>port</code> :运行服务器的端口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>port</code>: The port to run the server on</p></details>

<p v-pre>- <code>callback_path</code> : 用于倾听 OAuth 的路径重定向于</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>callback_path</code>: The path to listen for OAuth redirects on</p></details>

<p v-pre>- <code>server_url</code> :在成功消息中显示的可选服务器 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>server_url</code>: Optional server URL to display in success messages</p></details>

<p v-pre>- <code>result_container</code> :可选存储回调结果的容器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>result_container</code>: Optional container to store callback results</p></details>

<p v-pre>- <code>result_ready</code> :收到回调时可选信号的事件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>result_ready</code>: Optional event to signal when callback is received</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 配置的乌维克纳服务器实例( 尚未运行)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Configured uvicorn Server instance (not yet running)</p></details>

## 类

### `CallbackResponse`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_dict`

`python`

<pre v-pre><code>from_dict(cls, data: dict[str, str]) -&gt; CallbackResponse</code></pre>

#### `to_dict`

`python`

<pre v-pre><code>to_dict(self) -&gt; dict[str, str]</code></pre>

### `OAuthCallbackResult`

<p v-pre>容器用于 OAuth 回调结果，与任意回调结果一起使用。Event用于协同协调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Container for OAuth callback results, used with anyio.Event for async coordination.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
