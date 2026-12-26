---
title: "fastmcp.server.auth.oauth_proxy.revocation"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oauth_proxy.revocation

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oauth_proxy-revocation.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>撤销只查看一个 OAuth 代理的SDK所有权检查的代币。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Revocation-only view of an OAuth proxy's tokens for the SDK ownership check.</p></details>

## 类

### `RevocableAccessToken`

<p v-pre>由取消路径装入的存取符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An access token loaded by the revocation route.</p></details>

<p v-pre><code>token</code> 是上游的标志，每 FastMCP 个获得一个赠予股份的标志。 <code>fastmcp_jti</code> 将客户端提出的 FastMCP 个符记命名，因此撤销可以让该符记本身退役。 当赠款的上游标志不再有效时， <code>token</code> 是 FastMCP 符号， <code>upstream_live</code> 是假：没有上游的剩余可撤销，但绘图必须仍然进行，否则下一次刷新会使该标志复活。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>token</code> is the upstream token, which every FastMCP access token of one grant shares. <code>fastmcp_jti</code> names the FastMCP token the client presented, so revocation can retire that token itself. When the grant's upstream token no longer validates, <code>token</code> is the FastMCP token and <code>upstream_live</code> is False: there is nothing upstream left to revoke, but the mapping must still go, or the next refresh would revive the token.</p></details>

### `RevocationProvider`

<p v-pre>仅适应SDK的吊销处理器所使用的操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adapt only the operations used by the SDK's revocation handler.</p></details>

<p v-pre>普通的符记负载保留上游用户身份。 撤销所有权门需要我们JWT的下游客户端 保持这个适配器对路由的隐私，避免了改变认证结果或改变由上游验证者缓存的令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Normal token loads preserve the upstream user identity. The revocation ownership gate instead needs the downstream client from our verified JWT. Keeping this adapter private to the route avoids changing authentication results or mutating tokens cached by upstream verifiers.</p></details>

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

#### `load_authorization_code`

`python`

<pre v-pre><code>load_authorization_code(self, client: OAuthClientInformationFull, authorization_code: str) -&gt; AuthorizationCode | None</code></pre>

#### `exchange_authorization_code`

`python`

<pre v-pre><code>exchange_authorization_code(self, client: OAuthClientInformationFull, authorization_code: AuthorizationCode) -&gt; OAuthToken</code></pre>

#### `exchange_refresh_token`

`python`

<pre v-pre><code>exchange_refresh_token(self, client: OAuthClientInformationFull, refresh_token: RefreshToken, scopes: list[str]) -&gt; OAuthToken</code></pre>

#### `exchange_identity_assertion`

`python`

<pre v-pre><code>exchange_identity_assertion(self, client: OAuthClientInformationFull, params: IdentityAssertionParams) -&gt; OAuthToken</code></pre>

#### `load_access_token`

`python`

<pre v-pre><code>load_access_token(self, token: str) -&gt; AccessToken | None</code></pre>

#### `load_refresh_token`

`python`

<pre v-pre><code>load_refresh_token(self, client: OAuthClientInformationFull, refresh_token: str) -&gt; RefreshToken | None</code></pre>

#### `revoke_token`

`python`

<pre v-pre><code>revoke_token(self, token: AccessToken | RefreshToken) -&gt; None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
