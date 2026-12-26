---
title: "fastmcp.client.auth.oauth"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.auth.oauth

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-auth-oauth.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-auth-oauth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>fastmcp.client.auth.oauth模块的API参考文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.client.auth.oauth module.</p></details>

## 函数

### `check_if_auth_required`

`python`

<pre v-pre><code>check_if_auth_required(mcp_url: str, httpx_kwargs: dict[str, Any] | None = None) -&gt; bool</code></pre>

<p v-pre>请检查 MCP 端点是否要求通过测试请求进行认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if the MCP endpoint requires authentication by making a test request.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果似乎需要认证，则真实性，否则，虚假性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if auth appears to be required, False otherwise</p></details>

## 类

### `ClientNotFoundError`

<p v-pre>当 OAuth 服务器上找不到客户端证书时提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when OAuth client credentials are not found on the server.</p></details>

### `ExpiredClientRegistrationError`

<p v-pre>当动态注册返回过期客户端秘密时，已提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when dynamic registration returns an expired client secret.</p></details>

### `TokenStorageAdapter`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `clear`

`python`

<pre v-pre><code>clear(self) -&gt; None</code></pre>

#### `get_tokens`

`python`

<pre v-pre><code>get_tokens(self) -&gt; OAuthToken | None</code></pre>

#### `set_tokens`

`python`

<pre v-pre><code>set_tokens(self, tokens: OAuthToken) -&gt; None</code></pre>

#### `get_token_expiry`

`python`

<pre v-pre><code>get_token_expiry(self) -&gt; float | None</code></pre>

#### `get_client_info`

`python`

<pre v-pre><code>get_client_info(self) -&gt; OAuthClientInformationFull | None</code></pre>

#### `set_client_info`

`python`

<pre v-pre><code>set_client_info(self, client_info: OAuthClientInformationFull) -&gt; None</code></pre>

### `OAuth`

<p v-pre>OAuth 服务器的客户端供应商，其用户端为 MCP ，具有基于浏览器的认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth client provider for MCP servers with browser-based authentication.</p></details>

<p v-pre>这个类为 FastMCP 客户端提供 OAuth 认证，方法是打开浏览器供用户授权，运行本地的回调服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class provides OAuth authentication for FastMCP clients by opening a browser for user authorization and running a local callback server.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `redirect_handler`

`python`

<pre v-pre><code>redirect_handler(self, authorization_url: str) -&gt; None</code></pre>

<p v-pre>打开浏览器以获取授权，并进行无效客户端的飞行前检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Open browser for authorization, with pre-flight check for invalid client.</p></details>

#### `callback_handler`

`python`

<pre v-pre><code>callback_handler(self) -&gt; AuthorizationCodeResult</code></pre>

<p v-pre>处理 OAuth 回调并返回授权码结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handle OAuth callback and return the authorization code result.</p></details>

#### `async_auth_flow`

`python`

<pre v-pre><code>async_auth_flow(self, request: httpx2.Request) -&gt; AsyncGenerator[httpx2.Request, httpx2.Response]</code></pre>

<p v-pre>HTTPX 认证流，并自动重试 Stale 缓存的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>HTTPX auth flow with automatic retry on stale cached credentials.</p></details>

<p v-pre>如果 OAuth 流量因无效/存储客户端证书而失败，则清除缓存，并用新注册一次重新进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the OAuth flow fails due to invalid/stale client credentials, clears the cache and retries once with fresh registration.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
