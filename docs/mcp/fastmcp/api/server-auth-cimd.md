---
title: "fastmcp.server.auth.cimd"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.cimd

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-cimd.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-cimd)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>CIMD( 客户ID元数据文档) 支持 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD (Client ID Metadata Document) support for FastMCP.</p></details>

<p v-pre>. 警告：beta 特性：CIMD支持目前为β. API在未来的发布中可能会有所改变。 请报告遇到的问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>.. warning:: Beta Feature: CIMD support is currently in beta. The API may change in future releases. Please report any issues you encounter.</p></details>

<p v-pre>CIMD是动态客户端注册的更简单替代，客户端在一个HTTPS URL中托管一个静态的JSON文档，而该URL成为他们的客户端_id. 见IETF草案：草稿-parecki-oauth-client-id-metadata-文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD is a simpler alternative to Dynamic Client Registration where clients host a static JSON document at an HTTPS URL, and that URL becomes their client_id. See the IETF draft: draft-parecki-oauth-client-id-metadata-document</p></details>

<p v-pre>本单元提供：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides:</p></details>

<p v-pre>- CIMDDocument: Pydantic 用于CIMD文件验证的模型</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- CIMDDocument: Pydantic model for CIMD document validation</p></details>

<p v-pre>- CDFetcher:利用SSF保护获取和验证CIMD文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- CIMDFetcher: Fetch and validate CIMD documents with SSRF protection</p></details>

<p v-pre>- CIMD客户端管理器：管理CIMD客户端操作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- CIMDClientManager: Manages CIMD client operations</p></details>

## 类

### `CIMDDocument`

<p v-pre>计算机数据交换中心的文件，每份草稿 - parecki -oauth - 客户端 - id -metata-文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD document per draft-parecki-oauth-client-id-metadata-document.</p></details>

<p v-pre>客户端元数据文档是JSON文件，包含 OAuth 客户端元数据。 客户端_id 属性 MUST 匹配此文档所在的 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client metadata document is a JSON document containing OAuth client metadata. The client_id property MUST match the URL where this document is hosted.</p></details>

<p v-pre>密钥约束：符號_endpoint_auth_方法 MUST NOT 使用共享的密钥(客户端_机密_帖子，客户端_机密_基本，客户端_机密_jwt).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Key constraint: token_endpoint_auth_method MUST NOT use shared secrets (client_secret_post, client_secret_basic, client_secret_jwt).</p></details>

<p v-pre>需要重新定向_uris，必须包含至少一个条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>redirect_uris is required and must contain at least one entry.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_auth_method`

`python`

<pre v-pre><code>validate_auth_method(cls, v: str) -&gt; str</code></pre>

<p v-pre>确保不使用共享保密认证方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ensure no shared-secret auth methods are used.</p></details>

#### `validate_redirect_uris`

`python`

<pre v-pre><code>validate_redirect_uris(cls, v: list[str]) -&gt; list[str]</code></pre>

<p v-pre>确保方向调整_uris不空，每个条目都是有效的URI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ensure redirect_uris is non-empty and each entry is a valid URI.</p></details>

### `CIMDValidationError`

<p v-pre>当 CIMD文件验证失败时提升。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when CIMD document validation fails.</p></details>

### `CIMDFetchError`

<p v-pre>当 CIMD 文档获取失败时升起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raised when CIMD document fetching fails.</p></details>

### `CIMDFetcher`

<p v-pre>获取和验证带有SSF保护的CIMD文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch and validate CIMD documents with SSRF protection.</p></details>

<p v-pre>代表 HTTP 正在获取 ssrf_safe_fetch_response，提供 DNS 披针，IP 验证，大小限制，以及超时执行。 文档使用 HTTP 缓存语义(Cache-Control/ETag/Last-Modifed)进行缓存，在响应头没有定义缓存行为时，则使用 TTL 倒置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Delegates HTTP fetching to ssrf_safe_fetch_response, which provides DNS pinning, IP validation, size limits, and timeout enforcement. Documents are cached using HTTP caching semantics (Cache-Control/ETag/Last-Modified), with a TTL fallback when response headers do not define caching behavior.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `is_cimd_client_id`

`python`

<pre v-pre><code>is_cimd_client_id(self, client_id: str) -&gt; bool</code></pre>

<p v-pre>检查客户端_id是否看起来像一个CIMD URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a client_id looks like a CIMD URL.</p></details>

<p v-pre>CIMD URL必须是HTTPS，带有主机和非根路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD URLs must be HTTPS with a host and non-root path.</p></details>

#### `fetch`

`python`

<pre v-pre><code>fetch(self, client_id_url: str) -&gt; CIMDDocument</code></pre>

<p v-pre>获取并验证带有SSF保护的 CIMD文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch and validate a CIMD document with SSRF protection.</p></details>

<p v-pre>HTTP 层使用 ssrf_safe_fetch_response，该层规定：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses ssrf_safe_fetch_response for the HTTP layer, which provides:</p></details>

<p v-pre>- 仅HTTPS,DNS分辨率，IP验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTPS only, DNS resolution with IP validation</p></details>

<p v-pre>- DNS 针线(直接连接到已验证的IP)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- DNS pinning (connects to validated IP directly)</p></details>

<p v-pre>- 封锁私人/远程/链接-本地/多播IP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Blocks private/loopback/link-local/multicast IPs</p></details>

<p v-pre>- 答复规模限制和暂停执行</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Response size limit and timeout enforcement</p></details>

<p v-pre>- 已停用的方向</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Redirects disabled</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client_id_url</code> :要获取的URL(也是预期客户端_id)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id_url</code>: The URL to fetch (also the expected client_id)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-经验证的计算机辅助数据文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Validated CIMDDocument</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>CIMDValidationError</code> :如果文档无效或 URL 被封禁</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>CIMDValidationError</code>: If document is invalid or URL blocked</p></details>

<p v-pre>- <code>CIMDFetchError</code> :如果无法获取文档</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>CIMDFetchError</code>: If document cannot be fetched</p></details>

#### `validate_redirect_uri`

`python`

<pre v-pre><code>validate_redirect_uri(self, doc: CIMDDocument, redirect_uri: str) -&gt; bool</code></pre>

<p v-pre>验证 CIMD文件允许重定向_uri。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate that a redirect_uri is allowed by the CIMD document.</p></details>

<p v-pre>使用组件级匹配(cheme, host, port, path)，正确处理 RFC 8252 §7.3回转端口灵活性和通配符模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses component-level matching (scheme, host, port, path) which correctly handles RFC 8252 §7.3 loopback port flexibility and wildcard patterns.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>doc</code> : CIMD文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>doc</code>: The CIMD document</p></details>

<p v-pre>- <code>redirect_uri</code> : 重新定向的URI以验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>redirect_uri</code>: The redirect URI to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果有效，则属实，否则为假</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if valid, False otherwise</p></details>

### `CIMDAssertionValidator`

<p v-pre>验证JWT对私人_key_jwt CIMD客户端的断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validates JWT assertions for private_key_jwt CIMD clients.</p></details>

<p v-pre>执行 RFC 7523 (JSON Web Token (JWT) 配置用于 CIMD 客户端认证的 OAuth 2.0 客户端认证和授权).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Implements RFC 7523 (JSON Web Token (JWT) Profile for OAuth 2.0 Client Authentication and Authorization Grants) for CIMD client authentication.</p></details>

<p v-pre>JTI 重播保护使用基于 TTL 的缓存以确保适当的安全性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JTI replay protection uses TTL-based caching to ensure proper security:</p></details>

<p v-pre>- JTIs 的缓存与 JWT 的解说要求相匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JTIs are cached with expiration matching the JWT's exp claim</p></details>

<p v-pre>- 过期的JTI自动清理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Expired JTIs are automatically cleaned up</p></details>

<p v-pre>- 执行最大断言期限(5分钟)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Maximum assertion lifetime is enforced (5 minutes)</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_assertion`

`python`

<pre v-pre><code>validate_assertion(self, assertion: str, client_id: str, token_endpoint: str, cimd_doc: CIMDDocument) -&gt; bool</code></pre>

<p v-pre>验证客户JWT的断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate JWT assertion from client.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>assertion</code> :JWT断言弦</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>assertion</code>: The JWT assertion string</p></details>

<p v-pre>- <code>client_id</code> :预期客户端_id(必须匹配是和子要求)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: Expected client_id (must match iss and sub claims)</p></details>

<p v-pre>- <code>token_endpoint</code> :托肯端点 URL(必须匹配aud的主张)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_endpoint</code>: Token endpoint URL (must match aud claim)</p></details>

<p v-pre>- <code>cimd_doc</code> :包含JWKS用于关键验证的CIMD文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cimd_doc</code>: CIMD document containing JWKS for key verification</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果有效，则为真</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if valid</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果验证失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If validation fails</p></details>

### `CIMDClientManager`

<p v-pre>管理所有 CIMD 客户端操作，用于 OAuth 代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Manages all CIMD client operations for OAuth proxy.</p></details>

<p v-pre>此类封装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This class encapsulates:</p></details>

<p v-pre>- 计算机识别和元数据仪客户端检测</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- CIMD client detection</p></details>

<p v-pre>- 获取和验证文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Document fetching and validation</p></details>

<p v-pre>- 合成 OAuth 客户端创建</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Synthetic OAuth client creation</p></details>

<p v-pre>- 私人钥匙JWT断言验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Private key JWT assertion validation</p></details>

<p v-pre>这使得 OAuth 代理将所有CIMD特定逻辑委托给一个单一的，焦点化的管理者类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows the OAuth proxy to delegate all CIMD-specific logic to a single, focused manager class.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `restrict_scope`

`python`

<pre v-pre><code>restrict_scope(self, scope: str | None) -&gt; str | None</code></pre>

<p v-pre>与服务器的有效“ 镜片” 允许列表相交</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Intersect a scope string with the server's valid_scopes allowlist.</p></details>

<p v-pre>CIMD文件由客户端控制，因此一个已宣布的范围决不能扩大服务器的政策。 当没有请求的范畴存在时，没有返回。 当有效_scopes未设置(直接管理器使用)时，输入返回时不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD documents are client-controlled, so a declared scope must never widen the server's policy. Returns None when no requested scope survives the intersection. When valid_scopes is unset (direct manager use), the input is returned unchanged.</p></details>

#### `is_cimd_client_id`

`python`

<pre v-pre><code>is_cimd_client_id(self, client_id: str) -&gt; bool</code></pre>

<p v-pre>检查客户端_id是否为 CIMD URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if client_id is a CIMD URL.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client_id</code> :客户身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code>: Client ID to check</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果客户端_id是 HTTPS URL( CIMD 格式)，那么它的真实性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if client_id is an HTTPS URL (CIMD format)</p></details>

#### `get_client`

`python`

<pre v-pre><code>get_client(self, client_id_url: str)</code></pre>

<p v-pre>获取 CIMD 文档并创建合成 OAuth 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch CIMD document and create synthetic OAuth client.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>client_id_url</code> :HTTPS URL指向 CIMD 文档</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id_url</code>: HTTPS URL pointing to CIMD document</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 附上CIMD文件的OAuthProxyclient，如果获取失败，则无</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuthProxyClient with CIMD document attached, or None if fetch fails</p></details>

#### `validate_private_key_jwt`

`python`

<pre v-pre><code>validate_private_key_jwt(self, assertion: str, client, token_endpoint: str) -&gt; bool</code></pre>

<p v-pre>验证 JWT 的主张，用于私人_ key_jwt 认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate JWT assertion for private_key_jwt auth.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>assertion</code> :客户端的JWT断言字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>assertion</code>: JWT assertion string from client</p></details>

<p v-pre>- <code>client</code> : OAuth 代理客户端(必须有 cimpd_文档)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client</code>: OAuth proxy client (must have cimd_document)</p></details>

<p v-pre>- <code>token_endpoint</code> :用于aud验证的托肯端点 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_endpoint</code>: Token endpoint URL for aud validation</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果断言有效，则属实</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if assertion is valid</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果客户端没有CIMD文档或验证失败</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If client doesn't have CIMD document or validation fails</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
