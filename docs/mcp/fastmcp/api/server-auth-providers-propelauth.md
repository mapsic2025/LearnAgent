---
title: "fastmcp.server.auth.providers.propelauth"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.propelauth

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-propelauth.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-propelauth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>PropelAuth认证提供者 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>PropelAuth authentication provider for FastMCP.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.propelauth import PropelAuthProvider&#10;&#10;auth = PropelAuthProvider(&#10;    auth_url="https://auth.yourdomain.com",&#10;    introspection_client_id="your-client-id",&#10;    introspection_client_secret="your-client-secret",&#10;    base_url="https://your-fastmcp-server.com",&#10;    required_scopes=["read:user_data"],&#10;)&#10;&#10;mcp = FastMCP("My App", auth=auth)</code></pre>

## 类

### `PropelAuthTokenIntrospectionOverrides`

### `PropelAuthProvider`

<p v-pre>PropelAuth资源服务器供应商使用 OAuth 2.1 符号内置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>PropelAuth resource server provider using OAuth 2.1 token introspection.</p></details>

<p v-pre>此提供者通过PropelAuth的内测端点验证访问符，并转发授权服务器元数据用于 OAuth 发现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider validates access tokens via PropelAuth's introspection endpoint and forwards authorization server metadata for OAuth discovery.</p></details>

<p v-pre>详细设置说明见： https://docs.propelauth.com/mcp-authentication/overview</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed setup instructions, see: https://docs.propelauth.com/mcp-authentication/overview</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>找到这个供应商的路线</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get routes for this provider.</p></details>

<p v-pre>包括来自远程Auth Provider(受保护的资源元数据路由( RFC 9728 ))的标准路由，并创建一条授权服务器元数据路由，将它转发到PropelAuth的路由</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Includes the standard routes from the RemoteAuthProvider (protected resource metadata routes (RFC 9728)), and creates an authorization server metadata route that forwards to PropelAuth's route</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，此用于在元数据中广告资源URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to advertise the resource URL in metadata.</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>校验符牌，对照配置的资源检查 <code>aud</code> 索赔。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify token and check the <code>aud</code> claim against the configured resource.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
