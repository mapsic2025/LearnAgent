---
title: "fastmcp.server.auth.oauth_proxy.upstream"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oauth_proxy.upstream

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oauth_proxy-upstream.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-oauth_proxy-upstream)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>httpx2基于上游 OAuth2 令牌客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>httpx2-based upstream OAuth2 token client.</p></details>

<p v-pre>替换 <code>authlib.integrations.httpx_client.AsyncOAuth2Client</code> 财务报告和审定财务报表 OAuth 代理服务器的上游符号端点调用。authlib的 httpx 集成导入遗产 <code>httpx</code> 软件包 —— 其 authlib不声明为依赖， FastMCP 不再有船了所以在干净的安装上进口它失败了</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Replaces <code>authlib.integrations.httpx_client.AsyncOAuth2Client</code> for the OAuth proxy's upstream token-endpoint calls. authlib's httpx integration imports the legacy <code>httpx</code> package — which authlib does not declare as a dependency and FastMCP no longer ships — so importing it on a clean install fails.</p></details>

<p v-pre>本模块重新执行代理机使用的窄表面( <code>fetch_token</code> , <code>refresh_token</code> , <code>client_secret</code> , <code>aclose</code> )在 <code>httpx2.AsyncClient</code> 上，保留了准确的authlib的线的行为：.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module reimplements the narrow surface the proxy uses (<code>fetch_token</code>, <code>refresh_token</code>, <code>client_secret</code>, <code>aclose</code>) on <code>httpx2.AsyncClient</code>, preserving authlib's wire behavior exactly:</p></details>

<p v-pre>- 带有 Authlib 默认请求头的窗体编码 POST 令牌请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- form-encoded POST token requests with authlib's default headers</p></details>

<p v-pre>- <code>client_secret_basic</code> (纬度-1基本认证，autlib-tyle), <code>client_secret_post</code> ，和 <code>none</code> 客户端认证方法</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_secret_basic</code> (latin-1 basic auth, authlib-style), <code>client_secret_post</code>, and <code>none</code> client authentication methods</p></details>

<p v-pre>- 请求体中掉入的病态参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- falsy parameters dropped from the request body</p></details>

<p v-pre>- <code>expires_at</code> 计算到返回的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>expires_at</code> computed onto the returned token dict</p></details>

<p v-pre>-在服务器不旋转时注入响应的上一更新令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the previous refresh token injected into the response when the server does not rotate it</p></details>

<p v-pre>- <code>OAuthError</code> 提出 RFC 6749 错误答复，5xx作为HTTP状态错误提出</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>OAuthError</code> raised for RFC 6749 error responses, and 5xx responses raised as HTTP status errors</p></details>

## 类

### `OAuthError`

<p v-pre>上游 OAuth 错误反应( RFC 6749 §5.2).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An upstream OAuth error response (RFC 6749 §5.2).</p></details>

### `AsyncOAuth2Client`

<p v-pre>用于上游符号端点交互的最小ASync OAuth2客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Minimal async OAuth2 client for upstream token-endpoint interactions.</p></details>

<p v-pre>滴入替换 <code>OAuthProxy</code> 使用的Authlib的切片 <code>AsyncOAuth2Client</code> . subclass of <code>OAuthProxy</code> ，它比 <code>_create_upstream_oauth_client</code> 可能返回任何具有相同 <code>fetch_token</code> / <code>refresh_token</code> / <code>client_secret</code> / <code>aclose</code> 表面的物体。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Drop-in replacement for the slice of authlib's <code>AsyncOAuth2Client</code> that <code>OAuthProxy</code> uses. Subclasses of <code>OAuthProxy</code> that override <code>_create_upstream_oauth_client</code> may return any object with the same <code>fetch_token</code>/<code>refresh_token</code>/<code>client_secret</code>/<code>aclose</code> surface.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `aclose`

`python`

<pre v-pre><code>aclose(self) -&gt; None</code></pre>

#### `fetch_token`

`python`

<pre v-pre><code>fetch_token(self, url: str, **params: Any) -&gt; dict[str, Any]</code></pre>

<p v-pre>将授权书交换给在标志端的标志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Exchange an authorization grant for tokens at the token endpoint.</p></details>

<p v-pre>Falsy参数从请求体中被丢弃，匹配Authlib.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Falsy parameters are dropped from the request body, matching authlib.</p></details>

#### `refresh_token`

`python`

<pre v-pre><code>refresh_token(self, url: str, **params: Any) -&gt; dict[str, Any]</code></pre>

<p v-pre>使用刷新符号获取新访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch a new access token using a refresh token.</p></details>

<p v-pre>如果服务器不旋转刷新符，则将上一个符注入返回的dict，匹配authlib.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the server does not rotate the refresh token, the previous one is injected into the returned dict, matching authlib.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
