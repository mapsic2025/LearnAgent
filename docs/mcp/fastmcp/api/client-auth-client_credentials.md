---
title: "fastmcp.client.auth.client_credentials"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.client.auth.client_credentials

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-client-auth-client_credentials.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-client-auth-client_credentials)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>机器对机器(M2M) OAuth 客户端认证 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Machine-to-machine (M2M) OAuth client authentication for FastMCP.</p></details>

<p v-pre>这些提供者将一个 FastMCP 客户端认证给一个受保护的 MCP 服务器，而不用浏览器，使用 OAuth 2.0 <code>client_credentials</code> 授權：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These providers authenticate a FastMCP client to a protected MCP server without a browser, using the OAuth 2.0 <code>client_credentials</code> grant:</p></details>

<p v-pre>- <code>ClientCredentialsOAuthProvider</code> 认证，并附有 <code>client_id</code> 和 <code>client_secret</code> (常见的M2M案)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ClientCredentialsOAuthProvider</code> authenticates with a <code>client_id</code> and <code>client_secret</code> (the common M2M case).</p></details>

<p v-pre>- <code>PrivateKeyJWTOAuthProvider</code> 认证符，并附有 RFC 7523 <code>private_key_jwt</code> 客户断言(工作量身份联合会，或当地签署的JWT).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>PrivateKeyJWTOAuthProvider</code> authenticates with an RFC 7523 <code>private_key_jwt</code> client assertion (workload identity federation, or a locally signed JWT).</p></details>

<p v-pre>两者都是薄薄的包，覆盖了 MCP SDK的客户端-信誉供应商。 和交互式 <code>OAuth</code> 提供者一样，它们可以在不设 <code>mcp_url</code> 的情况下构建，并在传递到 <code>Client(auth=...)</code> 时自动绑定到服务器URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both are thin wrappers over the MCP SDK's client-credentials providers. Like the interactive <code>OAuth</code> provider, they can be constructed without an <code>mcp_url</code> and bound to the server URL automatically when passed to <code>Client(auth=...)</code>.</p></details>

## 类

### `ClientCredentialsOAuthProvider`

<p v-pre>OAuth <code>client_credentials</code> 供应商使用客户身份和秘密。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth <code>client_credentials</code> provider using a client ID and secret.</p></details>

<p v-pre>这是标准的机器对机器流：客户端在授权服务器的符号端点交换其 <code>client_id</code> 和 <code>client_secret</code> ，用于访问符，然后附在每一个请求上。 符号端点是从 MCP 服务器的 OAuth 元数据中发现的，因此调用者提供 MCP 服务器URL，而不是原始符号端点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the standard machine-to-machine flow: the client exchanges its <code>client_id</code> and <code>client_secret</code> at the authorization server's token endpoint for an access token, which is then attached to every request. The token endpoint is discovered from the MCP server's OAuth metadata, so callers provide the MCP server URL rather than a raw token endpoint.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `async_auth_flow`

`python`

<pre v-pre><code>async_auth_flow(self, request: httpx2.Request) -&gt; AsyncGenerator[httpx2.Request, httpx2.Response]</code></pre>

### `PrivateKeyJWTOAuthProvider`

<p v-pre>OAuth <code>client_credentials</code> 使用 <code>private_key_jwt</code> ( RFC 7523 ) 的供应商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth <code>client_credentials</code> provider using <code>private_key_jwt</code> (RFC 7523).</p></details>

<p v-pre>客户端不是共享客户端秘密，而是通过签名的JWT断言认证到符号端点。 <code>assertion_provider</code> 回调接收授权服务器的发行者标识符(所需的JWT受众)，并返回断言。 使用 <code>SignedJWTParameters.create_assertion_provider()</code> 在当地用私钥签名， <code>static_assertion_provider()</code> 用于预建的JWT，或者提供你自己的回调工作量身份联合会。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Instead of a shared client secret, the client authenticates to the token endpoint with a signed JWT assertion. The <code>assertion_provider</code> callback receives the authorization server's issuer identifier (the required JWT audience) and returns the assertion. Use <code>SignedJWTParameters.create_assertion_provider()</code> to sign locally with a private key, <code>static_assertion_provider()</code> for a pre-built JWT, or supply your own callback for workload identity federation.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `async_auth_flow`

`python`

<pre v-pre><code>async_auth_flow(self, request: httpx2.Request) -&gt; AsyncGenerator[httpx2.Request, httpx2.Response]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
