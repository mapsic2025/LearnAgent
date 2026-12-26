---
title: "fastmcp.server.auth.oauth_proxy.models"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oauth_proxy.models

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oauth_proxy-models.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-oauth_proxy-models)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OAuth 代理模型和常数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth Proxy Models and Constants.</p></details>

<p v-pre>本模块包含所有 Pydantic 模型和 OAuth 代理所使用的常数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module contains all Pydantic models and constants used by the OAuth proxy.</p></details>

## 类

### `OAuthTransaction`

<p v-pre>OAuth 同意流的交易状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth transaction state for consent flow.</p></details>

<p v-pre>存储服务器侧，以跟踪客户端背景的主动授权流量。 包括 MCP 安全最佳做法中的CSRF同意保护标志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stored server-side to track active authorization flows with client context. Includes CSRF tokens for consent protection per MCP security best practices.</p></details>

### `ConsentCSRFToken`

<p v-pre>向同意页的一页签发了中国SRF的一枚令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One CSRF token issued for one render of the consent page.</p></details>

<p v-pre>储存在由该信使本身而不是交易产生的密钥下。 同意页的每个渲染都会发出自己的令牌，两个渲染可以同时飞行(重新装入，浏览器预装，扩展重排URL). 附加交易列表时，每发生一次都会丢失其中之一： <code>AsyncKeyValue</code> 没有比较和擦拭，因此两个处理者读取相同的交易，每个操作者都附加自己的符号，第二个写法则会掉掉第一个。 给每个符牌自己的钥匙使写作独立，它持有跨进程共享一个后端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stored under a key derived from the token itself rather than on the transaction. Every render of a consent page issues its own token, and two renders can be in flight at once (a reload, a browser preload, an extension re-fetching the URL). Appending to a list on the transaction loses one of them whenever that happens: <code>AsyncKeyValue</code> has no compare-and-swap, so two handlers read the same transaction, each append their own token, and the second write drops the first. Giving each token its own key makes the writes independent, which holds across processes sharing one backend.</p></details>

### `ClientCode`

<p v-pre>客户授权码与PKCE和上游标志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client authorization code with PKCE and upstream tokens.</p></details>

<p v-pre>上游 IDP 调用后存储服务器侧。 包含连接到客户端 PKCE 挑战的上游符符，用于安全符符交换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stored server-side after upstream IdP callback. Contains the upstream tokens bound to the client's PKCE challenge for secure token exchange.</p></details>

### `UpstreamTokenSet`

<p v-pre>上游存储 OAuth 身份提供者的代币。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stored upstream OAuth tokens from identity provider.</p></details>

<p v-pre>这些符章从上游提供商(Google, GitHub 等)获得，并存储在本模型内的平版字中。 加密是通过Fernet EncriptionWrapper在存储层透明处理的。 托肯斯从未接触过 MCP 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These tokens are obtained from the upstream provider (Google, GitHub, etc.) and stored in plaintext within this model. Encryption is handled transparently at the storage layer via FernetEncryptionWrapper. Tokens are never exposed to MCP clients.</p></details>

### `JTIMapping`

<p v-pre>地图 FastMCP 符号JTI到上游符号ID.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Maps FastMCP token JTI to upstream token ID.</p></details>

<p v-pre>这使得无状态的JWT验证在工具需要访问上游API时仍然能够查取相应的上游符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows stateless JWT validation while still being able to look up the corresponding upstream token when tools need to access upstream APIs.</p></details>

### `RefreshTokenMetadata`

<p v-pre>用于刷新符号的元数据，以符号散列键存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata for a refresh token, stored keyed by token hash.</p></details>

<p v-pre>攻击者只能将无法转换成可用的信物。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We store only metadata (not the token itself) for security - if storage is compromised, attackers get hashes they can't reverse into usable tokens.</p></details>

### `RotatedRefreshToken`

<p v-pre>已经交换的更新的代币，保存以检测其再利用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A refresh token that was already exchanged, kept to detect its reuse.</p></details>

<p v-pre>被旧的圣物的散列器锁住了 OAuth 2.1 §4.3.1:再次提出旋转的刷新令牌意味着它可能已经被盗，所以它所属的赠款就结束了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Stored keyed by the old token's hash. OAuth 2.1 §4.3.1: presenting a rotated refresh token again means it may have been stolen, so the grant it belonged to is ended.</p></details>

### `EndedGrant`

<p v-pre>标记一个终止的赠款( 上游符号记录)，按下它的 id 键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Marks a grant (upstream token record) as ended, keyed by its id.</p></details>

<p v-pre>仅删除上游记录是不够的：已经等待过IP的刷新会将其写回。 作者在存储记录后检查此标记，如果赠款终止则撤销此写。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deleting the upstream record alone is not enough: a refresh already waiting on the IdP would write it back. Writers check this marker after they store the record and undo the write if the grant has ended.</p></details>

### `ProxyDCRClient`

<p v-pre>使用可配置重定向URI验证的 DCR 代理客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client for DCR proxy with configurable redirect URI validation.</p></details>

<p v-pre>这个特殊的客户端类对于 OAuth 代理机正确与动态客户端注册(DCR)合作至关重要。 之所以存在的原因如下：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This special client class is critical for the OAuth proxy to work correctly with Dynamic Client Registration (DCR). Here's why it exists:</p></details>

<p v-pre>问题：--当 MCP 客户端使用 OAuth 时，它们会动态地与随机本地主机端口(如 http://localhost:55454/callback )注册。 OAuth 代理需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Problem: -------- When MCP clients use OAuth, they dynamically register with random localhost ports (e.g., http://localhost:55454/callback). The OAuth proxy needs to:</p></details>

<p v-pre>1. 接受这些基于配置模式的动态重定向客户端的 URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Accept these dynamic redirect URIs from clients based on configured patterns</p></details>

<p v-pre>2. 使用自己的固定方向调整 URI 与上游提供者(Google, GitHub 等)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Use its own fixed redirect URI with the upstream provider (Google, GitHub, etc.)</p></details>

<p v-pre>3. 将授权码转发回客户端的动态 URI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Forward the authorization code back to the client's dynamic URI</p></details>

<p v-pre>解决方案：--此类验证了可配置模式的URI重定向，而代理内部则使用自己固定的重定向URI与上游提供者。 这允许流即使在客户端重新连接到不同的端口或者在信使被缓存时也能工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Solution: --------- This class validates redirect URIs against configurable patterns, while the proxy internally uses its own fixed redirect URI with the upstream provider. This allows the flow to work even when clients reconnect with different ports or when tokens are cached.</p></details>

<p v-pre>没有适当的验证，客户端在尝试以缓存的符号认证时可能会得到"Rediction URI未注册"的错误，或者接受任意重定向URI时可能会产生安全漏洞。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without proper validation, clients could get "Redirect URI not registered" errors when trying to authenticate with cached tokens, or security vulnerabilities could arise from accepting arbitrary redirect URIs.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_redirect_uri`

`python`

<pre v-pre><code>validate_redirect_uri(self, redirect_uri: AnyUrl | None) -&gt; AnyUrl</code></pre>

<p v-pre>验证针对代理模式的 URI 重定向，并可选 CIMD 重定向_uris.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate redirect URI against proxy patterns and optionally CIMD redirect_uris.</p></details>

<p v-pre>对于CIMD客户端：对照两个CIMD文档的重定向_uris和代理机允许的模式(如果配置)进行验证。 两者都必须通过。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For CIMD clients: validates against BOTH the CIMD document's redirect_uris AND the proxy's allowed patterns (if configured). Both must pass.</p></details>

<p v-pre>对于 DCR 客户端：配置时对照代理模式验证。 没有代理模式，则验证针对注册的重定向_uris，同时允许回路端口因 MCP 客户端兼容性而变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For DCR clients: validates against proxy patterns when configured. Without proxy patterns, validates against registered redirect_uris while allowing loopback ports to vary for MCP client compatibility.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
