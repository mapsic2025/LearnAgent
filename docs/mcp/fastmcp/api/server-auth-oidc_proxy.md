---
title: "fastmcp.server.auth.oidc_proxy"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oidc_proxy

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oidc_proxy.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-oidc_proxy)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OIDC代理供应商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OIDC Proxy Provider for FastMCP.</p></details>

<p v-pre>该供应商充当上游OIDC兼容授权服务器的透明代用。 它利用OAuthProxy类来处理动态客户端注册和转发所有 OAuth 流量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider acts as a transparent proxy to an upstream OIDC compliant Authorization Server. It leverages the OAuthProxy class to handle Dynamic Client Registration and forwarding of all OAuth flows.</p></details>

<p v-pre>此执行基于： OpenID Connect 发现 1.0 - https://openid.net/specs/openid-connect-discovery-1_0.html OAuth 2.0 授权服务器元数据 - https://datatracker.ietf.org/doc/html/rfc8414</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This implementation is based on: OpenID Connect Discovery 1.0 - https://openid.net/specs/openid-connect-discovery-1_0.html OAuth 2.0 Authorization Server Metadata - https://datatracker.ietf.org/doc/html/rfc8414</p></details>

## 类

### `OIDCConfiguration`

<p v-pre>OIDC配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OIDC Configuration.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_oidc_configuration`

`python`

<pre v-pre><code>get_oidc_configuration(cls, config_url: AnyHttpUrl) -&gt; Self</code></pre>

<p v-pre>获取指定的配置 URL 的 OIDC 配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get the OIDC configuration for the specified config URL.</p></details>

<p v-pre>成功发现的回复被短暂缓存，以避免因相同的提供商建造而反复击中发行商。 复制并重新验证每个调用者的数据，从而永远无法共享可变模式实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Successful discovery responses are cached briefly to avoid repeatedly hitting the issuer for identical provider construction. Cached data is copied and revalidated for every caller so mutable model instances are never shared.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>config_url</code> : OIDC 配置 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config_url</code>: The OIDC config URL</p></details>

<p v-pre>- <code>strict</code> :配置的严格参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>strict</code>: The strict flag for the configuration</p></details>

<p v-pre>- <code>timeout_seconds</code> : HTTP 请求超时数秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout_seconds</code>: HTTP request timeout in seconds</p></details>

### `OIDCProxy`

<p v-pre>OAuth 将 OAuthProxy 包成的提供者通过 OIDC 配置 URL 提供配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth provider that wraps OAuthProxy to provide configuration via an OIDC configuration URL.</p></details>

<p v-pre>这个供应商使得任何符合OIDC的上游供应商更容易增加 OAuth 保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider makes it easier to add OAuth protection for any upstream provider that is OIDC compliant.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_oidc_configuration`

`python`

<pre v-pre><code>get_oidc_configuration(self, config_url: AnyHttpUrl, strict: bool | None, timeout_seconds: int | None) -&gt; OIDCConfiguration</code></pre>

<p v-pre>获取指定的配置 URL 的 OIDC 配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Gets the OIDC configuration for the specified configuration URL.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>config_url</code> : OIDC 配置 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>config_url</code>: The OIDC configuration URL</p></details>

<p v-pre>- <code>strict</code> :配置的严格参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>strict</code>: The strict flag for the configuration</p></details>

<p v-pre>- <code>timeout_seconds</code> : HTTP 请求超时数秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout_seconds</code>: HTTP request timeout in seconds</p></details>

#### `get_token_verifier`

`python`

<pre v-pre><code>get_token_verifier(self) -&gt; TokenVerifier</code></pre>

<p v-pre>为指定的 OIDC 配置和参数创建符号验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creates the token verifier for the specified OIDC configuration and arguments.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>algorithm</code> :可选的符号验证算法</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>algorithm</code>: Optional token verifier algorithm</p></details>

<p v-pre>- <code>audience</code> :可选的代号验证对象</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>audience</code>: Optional token verifier audience</p></details>

<p v-pre>- <code>required_scopes</code> :需要可选的符号验证器_镜像</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>required_scopes</code>: Optional token verifier required_scopes</p></details>

<p v-pre>- <code>timeout_seconds</code> : HTTP 请求超时数秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout_seconds</code>: HTTP request timeout in seconds</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
