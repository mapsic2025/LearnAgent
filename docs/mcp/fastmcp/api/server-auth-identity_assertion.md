---
title: "fastmcp.server.auth.identity_assertion"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.identity_assertion

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-identity_assertion.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-identity_assertion)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>服务器侧面身份断言(ID-JAG)支持 FastMCP ( SEP -990).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server-side identity assertion (ID-JAG) support for FastMCP (SEP-990).</p></details>

<p v-pre>. 警告：Beta 特性：身份断言支持目前为β. API在未来的发布中可能会有所改变。 请报告遇到的问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>.. warning:: Beta Feature: Identity assertion support is currently in beta. The API may change in future releases. Please report any issues you encounter.</p></details>

<p v-pre>SEP -990定义了企业"半边"的流量。 公司身份提供商(Okta,Entra等)发行了一份*ID-JAG*(身份认证JWT授权赠款)，向特定 MCP 授权服务器宣称员工身份。 客户端使用 RFC 7523 <code>urn:ietf:params:oauth:grant-type:jwt-bearer</code> 授与( RFC 8693 令牌交换简介)在符号端点呈现ID-JAG. 这个模块验证了这个断言，让授权服务器薄荷一个短生命周期的访问符，携带被断言的主体，没有刷新符——客户端换上新鲜的ID-JAG，并撤销在IDP的生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>SEP-990 defines an enterprise "on-behalf-of" flow. A corporate identity provider (Okta, Entra, etc.) issues an *ID-JAG* (Identity Assertion JWT Authorization Grant) that asserts an employee's identity to a specific MCP authorization server. The client presents that ID-JAG at the token endpoint using the RFC 7523 <code>urn:ietf:params:oauth:grant-type:jwt-bearer</code> grant (the RFC 8693 token-exchange profile). This module validates the assertion and lets the authorization server mint a short-lived access token carrying the asserted subject, with no refresh token — the client re-exchanges a fresh ID-JAG instead, and revocation lives at the IdP.</p></details>

<p v-pre>本单元提供：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides:</p></details>

<p v-pre>- <code>IdentityAssertion</code> :通过 <code>identity_assertion</code> 参数附 <code>OAuthProxy</code> 的小型pydantic配置模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>IdentityAssertion</code>: a small pydantic config model attached to <code>OAuthProxy</code> via the <code>identity_assertion</code> parameter.</p></details>

<p v-pre>- <code>IdentityAssertionValidator</code> :验证一个ID-JAG per RFC 7523 §3和 SEP -990处理规则，重用 FastMCP 的：类： <code>JWTVerifier</code> 用于签名，发行者，观众，和过期检查，并强制执行 <code>typ</code> , <code>sub</code> 存在，和 <code>jti</code> 顶部重放保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>IdentityAssertionValidator</code>: validates an ID-JAG per RFC 7523 §3 and the SEP-990 processing rules, reusing FastMCP's :class:<code>JWTVerifier</code> for signature, issuer, audience, and expiry checks, and enforcing <code>typ</code>, <code>sub</code> presence, and <code>jti</code> replay protection on top.</p></details>

## 函数

### `normalize_resource_url`

`python`

<pre v-pre><code>normalize_resource_url(url: str) -&gt; str</code></pre>

<p v-pre>通过删除查询参数和跟踪斜线，使资源 URL 正常化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Normalize a resource URL by removing query parameters and trailing slashes.</p></details>

<p v-pre>RFC 8707 允许客户端在资源URL中包含查询参数，但服务器配置的资源URL通常不包括它们。 这样，双方通过脱除查询和碎片来进行比较。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>RFC 8707 allows clients to include query parameters in resource URLs, but the server's configured resource URL typically doesn't include them. This normalizes both sides for comparison by stripping query and fragment.</p></details>

### `server_url_has_query`

`python`

<pre v-pre><code>server_url_has_query(url: str) -&gt; bool</code></pre>

<p v-pre>检查 URL 是否有查询参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a URL has query parameters.</p></details>

## 类

### `IdentityAssertion`

<p v-pre>服务器侧身份断言(ID-JAG)支持配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for server-side identity assertion (ID-JAG) support.</p></details>

<p v-pre>Beta:这个API在未来发行时可能会有所改变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Beta: this API may change in a future release.</p></details>

<p v-pre>当附在：class: <code>~fastmcp.server.auth.oauth_proxy.OAuthProxy</code> 通过 <code>identity_assertion</code> 参数时，代理的符号端点接受 RFC 7523 <code>jwt-bearer</code> 的授予，并携带其中之一 <code>trusted_issuers</code> 签发的ID-JAG，薄荷为声称的主体提供了短生命周期 FastMCP 访问的标志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When attached to an :class:<code>~fastmcp.server.auth.oauth_proxy.OAuthProxy</code> via the <code>identity_assertion</code> parameter, the proxy's token endpoint accepts the RFC 7523 <code>jwt-bearer</code> grant carrying an ID-JAG issued by one of the <code>trusted_issuers</code>, and mints a short-lived FastMCP access token for the asserted subject.</p></details>

### `IdentityAssertionError`

<p v-pre>当ID-JAG验证失败时提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when an ID-JAG fails validation.</p></details>

<p v-pre>消息只用于服务器侧日志;符号端点将此映射为通用 OAuth 错误响应，不会向客户端泄露细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The message is for server-side logging only; the token endpoint maps this to a generic OAuth error response and does not leak the detail to the client.</p></details>

### `IdentityAssertionValidator`

<p v-pre>验证ID-JAG关于 SEP -990 jwt-career赠款的断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validates ID-JAG assertions for the SEP-990 jwt-bearer grant.</p></details>

<p v-pre>重用： <code>JWTVerifier</code> 类用于签名，发行，受众，和过期检查(带有JWKS抓取和缓存)，以及 SEP -990处理规则的层层，通用验证者不涵盖： <code>typ</code> JOSE头，一个强制的 <code>sub</code> ，和 <code>jti</code> 重放拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reuses :class:<code>JWTVerifier</code> for signature, issuer, audience, and expiry checks (with JWKS fetching and caching), and layers on the SEP-990 processing rules that the generic verifier does not cover: the <code>typ</code> JOSE header, a mandatory <code>sub</code>, and <code>jti</code> replay rejection.</p></details>

<p v-pre>JTI重放保护镜：类： <code>CIMDAssertionValidator</code> :看到 <code>jti</code> 值被缓存，直到断言无论如何都会到期，定期清理和紧急大小上限。 和CIMD一样，缓存是每个过程的，因此重播保护不跨横向尺度的工作进程或复制品共享;部署的提醒请参见身份加载文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JTI replay protection mirrors :class:<code>CIMDAssertionValidator</code>: seen <code>jti</code> values are cached until the assertion would expire anyway, with periodic cleanup and an emergency size cap. Like CIMD, the cache is per-process, so replay protection is not shared across horizontally-scaled workers or replicas; see the identity-assertion docs for the deployment caveat.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate`

`python`

<pre v-pre><code>validate(self, assertion: str) -&gt; dict</code></pre>

<p v-pre>核实一个ID-JAG并归还其索赔。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate an ID-JAG and return its claims.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>assertion</code> :紧凑的ID-JAG JWT系列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>assertion</code>: The compact-serialized ID-JAG JWT.</p></details>

<p v-pre>- <code>client_id</code> :提出断言的认证客户。 必须与该断言的签名 <code>client_id</code> 索赔相匹配——在jti被记录为消耗之前进行核对，因此错误客户提出的断言被拒绝，而不为正确的客户焚烧。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: The authenticated client presenting the assertion. Must match the assertion's signed <code>client_id</code> claim — checked before the jti is recorded as consumed, so an assertion presented by the wrong client is rejected without burning it for the right one.</p></details>

<p v-pre>- <code>resource_url</code> :如果配置的话，此服务器的资源URL. 必须与签名的断言一致 <code>resource</code> 出于同样的原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>resource_url</code>: This server's resource URL, if configured. Must match the assertion's signed <code>resource</code> claim, for the same reason.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-经核实的主张(包括 <code>sub</code> 、 <code>iss</code> 和任何 <code>resource</code> / <code>scope</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The verified claims (including <code>sub</code>, <code>iss</code>, and any <code>resource</code>/<code>scope</code>).</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>IdentityAssertionError</code> :如果断言因任何理由无效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>IdentityAssertionError</code>: If the assertion is invalid for any reason.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
