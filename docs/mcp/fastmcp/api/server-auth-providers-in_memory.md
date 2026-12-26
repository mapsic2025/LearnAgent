---
title: "fastmcp.server.auth.providers.in_memory"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.in_memory

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-in_memory.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-in_memory)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>API 参考自定义的 fastmcp.server.auth.productors.in_memory 模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.server.auth.providers.in_memory module.</p></details>

## 类

### `InMemoryOAuthProvider`

<p v-pre>内膜 OAuth 供测试之用的供应商。 它模拟 OAuth 2.1 本地流，没有外部的呼声。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An in-memory OAuth provider for testing purposes. It simulates the OAuth 2.1 flow locally without external calls.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_client`

`python`

<pre v-pre><code>get_client(self, client_id: str) -&gt; OAuthClientInformationFull | None</code></pre>

#### `register_client`

`python`

<pre v-pre><code>register_client(self, client_info: OAuthClientInformationFull) -&gt; None</code></pre>

#### `authorize`

`python`

<pre v-pre><code>authorize(self, client: OAuthClientInformationFull, params: AuthorizationParams) -&gt; str</code></pre>

<p v-pre>模拟用户授权并生成授权码。 返回带有代码和状态的重定向URI。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Simulates user authorization and generates an authorization code. Returns a redirect URI with the code and state.</p></details>

#### `load_authorization_code`

`python`

<pre v-pre><code>load_authorization_code(self, client: OAuthClientInformationFull, authorization_code: str) -&gt; AuthorizationCode | None</code></pre>

#### `exchange_authorization_code`

`python`

<pre v-pre><code>exchange_authorization_code(self, client: OAuthClientInformationFull, authorization_code: AuthorizationCode) -&gt; OAuthToken</code></pre>

#### `load_refresh_token`

`python`

<pre v-pre><code>load_refresh_token(self, client: OAuthClientInformationFull, refresh_token: str) -&gt; RefreshToken | None</code></pre>

#### `exchange_refresh_token`

`python`

<pre v-pre><code>exchange_refresh_token(self, client: OAuthClientInformationFull, refresh_token: RefreshToken, scopes: list[str]) -&gt; OAuthToken</code></pre>

#### `load_access_token`

`python`

<pre v-pre><code>load_access_token(self, token: str) -&gt; AccessToken | None</code></pre>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证无记名符号，如果有效，则返回访问信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a bearer token and return access info if valid.</p></details>

<p v-pre>这种方法通过授权我们现有的负载_ access_token方法来实施 Token验证器协议。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This method implements the TokenVerifier protocol by delegating to our existing load_access_token method.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :用于验证的符号串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The token string to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- AccessToken 对象，如果有效，如果无效或过期，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken object if valid, None if invalid or expired</p></details>

#### `revoke_token`

`python`

<pre v-pre><code>revoke_token(self, token: AccessToken | RefreshToken) -&gt; None</code></pre>

<p v-pre>撤销访问或刷新令牌及其对应的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Revokes an access or refresh token and its counterpart.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
