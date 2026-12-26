---
title: "多种认证来源"
editLink: false
prev: false
next: false
outline: 2
---

# 多种认证来源

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/auth/multi-auth.mdx) · [中文站对照](https://fastmcp.cn/servers/auth/multi-auth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>接受多个认证来源的签名，使用单一服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accept tokens from multiple authentication sources with a single server.</p></details>

**引入版本**　3.1.0

<p v-pre>生产服务器往往需要接受来自多个认证来源的代号。 一个交互式应用程序可能通过一个 OAuth 代理认证，而后端服务则直接发送机器对机器的JWT令牌。 <code>MultiAuth</code> 将这些来源编成单一的 <code>auth</code> 提供者，所以无论发行地点如何，每个有效的信使都被接受。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Production servers often need to accept tokens from multiple authentication sources. An interactive application might authenticate through an OAuth proxy, while a backend service sends machine-to-machine JWT tokens directly. <code>MultiAuth</code> composes these sources into a single <code>auth</code> provider so every valid token is accepted regardless of where it was issued.</p></details>

## 理解多认证

<p v-pre><code>MultiAuth</code> 将可选的认证服务器(如 <code>OAuthProxy</code> )与一个或多个符号验证器(如 <code>JWTVerifier</code> )一起包起来。 当请求以无记名符号到达时， <code>MultiAuth</code> 按顺序尝试每个来源，接受第一个成功的验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>MultiAuth</code> wraps an optional auth server (like <code>OAuthProxy</code>) together with one or more token verifiers (like <code>JWTVerifier</code>). When a request arrives with a bearer token, <code>MultiAuth</code> tries each source in order and accepts the first successful verification.</p></details>

<p v-pre>如果提供了认证服务器，将先尝试。 它拥有所有 OAuth 路线和元数据——核查者只贡献了象征性的验证逻辑。 这保持了 MCP 发现的表面清洁：一组路线，一组元数据，多个验证路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The auth server, if provided, is tried first. It owns all OAuth routes and metadata — the verifiers contribute only token verification logic. This keeps the MCP discovery surface clean: one set of routes, one set of metadata, multiple verification paths.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import MultiAuth, OAuthProxy&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;upstream_verifier = JWTVerifier(&#10;    jwks_uri="https://login.example.com/.well-known/jwks.json",&#10;    issuer="https://login.example.com",&#10;    audience="my-app",&#10;)&#10;&#10;auth = MultiAuth(&#10;    server=OAuthProxy(&#10;        upstream_authorization_endpoint="https://login.example.com/oauth/authorize",&#10;        upstream_token_endpoint="https://login.example.com/oauth/token",&#10;        upstream_client_id="my-app",&#10;        upstream_client_secret="secret",&#10;        token_verifier=upstream_verifier,&#10;        base_url="https://my-server.com",&#10;    ),&#10;    verifiers=[&#10;        JWTVerifier(&#10;            jwks_uri="https://internal-issuer.example.com/.well-known/jwks.json",&#10;            issuer="https://internal-issuer.example.com",&#10;            audience="my-mcp-server",&#10;        ),&#10;    ],&#10;)&#10;&#10;mcp = FastMCP("My Server", auth=auth)</code></pre>

<p v-pre>Interactive MCP 客户端通过 OAuth 代理认证，与往常一样。 后端服务跳过 OAuth 全程，并发送由内部发行商签名的JWT. 两条路径都经过验证，第一对决获胜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Interactive MCP clients authenticate through the OAuth proxy as usual. Backend services skip OAuth entirely and send a JWT signed by the internal issuer. Both paths are validated, and the first match wins.</p></details>

## 核查令

<p v-pre><code>MultiAuth</code> 按定序检查来源：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>MultiAuth</code> checks sources in a deterministic order:</p></details>

<p v-pre>1. 服务器(如果提供) —— 完整的认证提供者 <code>verify_token</code> 运行先</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Server (if provided) — the full auth provider's <code>verify_token</code> runs first</p></details>

<p v-pre>2. 验证器——每个 <code>TokenVerifier</code> 在映射或列表顺序中尝试</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Verifiers — each <code>TokenVerifier</code> is tried in mapping or list order</p></details>

<p v-pre>第一个返回有效 <code>AccessToken</code> 的源。 如果每个源返回 <code>None</code> ，请求收到401个回复。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The first source that returns a valid <code>AccessToken</code> wins. If every source returns <code>None</code>, the request receives a 401 response.</p></details>

<p v-pre>这个命令意味着服务器充当"主"认证路径，由核查器作为服务器所不识别的代号的倒置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This ordering means the server acts as the "primary" authentication path, with verifiers as fallbacks for tokens the server doesn't recognize.</p></details>

## 仅验证者

<p v-pre>你并不总是需要完整的 OAuth 服务器。 如果您的服务器只需要接受多个发行方的符号，则通过没有服务器的验证器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You don't always need a full OAuth server. If your server only needs to accept tokens from multiple issuers, pass verifiers without a server:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import MultiAuth&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;auth = MultiAuth(&#10;    verifiers=[&#10;        JWTVerifier(&#10;            jwks_uri="https://issuer-a.example.com/.well-known/jwks.json",&#10;            issuer="https://issuer-a.example.com",&#10;            audience="my-server",&#10;        ),&#10;        JWTVerifier(&#10;            jwks_uri="https://issuer-b.example.com/.well-known/jwks.json",&#10;            issuer="https://issuer-b.example.com",&#10;            audience="my-server",&#10;        ),&#10;    ],&#10;)&#10;&#10;mcp = FastMCP("Multi-Issuer Server", auth=auth)</code></pre>

<p v-pre>没有服务器，就没有 OAuth 路由或元数据服务。 这对于客户已经知道如何获得代币的内部系统是适当的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without a server, no OAuth routes or metadata are served. This is appropriate for internal systems where clients already know how to obtain tokens.</p></details>

## 挑战范围

<p v-pre>客户使用 <code>WWW-Authenticate</code> 挑战来决定请求的范畴。 当您省略 <code>required_scopes</code> 或通过 <code>None</code> , <code>MultiAuth</code> 代表默认向它的服务器挑战选择，或者在没有配置服务器的情况下向它唯一的验证员挑战选择。 这保存了风俗 <code>get_challenge_scopes(None)</code> 钩子。 拥有多个验证器且没有服务器，它不会选择或合并它们的默认;除非您配置 <code>required_scopes</code> ，否则没有范围参数广告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clients use the <code>WWW-Authenticate</code> challenge to decide which scopes to request. When you omit <code>required_scopes</code> or pass <code>None</code>, <code>MultiAuth</code> delegates default challenge selection to its server, or to its sole verifier when no server is configured. This preserves custom <code>get_challenge_scopes(None)</code> hooks. With multiple verifiers and no server, it does not select or combine their defaults; no scope parameter is advertised unless you configure <code>required_scopes</code>.</p></details>

<p v-pre>明确 <code>required_scopes</code> 列表传递给委托的挑战钩，同时也设定了 <code>MultiAuth</code> 的HTTP中间软件所需要的范围。 空列表删除了这一外延范围要求。 每个核查员仍然执行自己的符号验证要求，因此 <code>required_scopes=[]</code> 并不使无效或范围不足的符号有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An explicit <code>required_scopes</code> list is passed to the delegated challenge hook and also sets the scopes required by <code>MultiAuth</code>'s HTTP middleware. An empty list removes that outer scope requirement. Each verifier still enforces its own token validation requirements, so <code>required_scopes=[]</code> does not make invalid or under-scoped tokens valid.</p></details>

<p v-pre>当服务器是 <code>RemoteAuthProvider</code> 时，其配置的 <code>challenge_scopes</code> 在有效范围等于该提供者的 <code>required_scopes</code> 时适用，包括一个具有相同值的明晰列表。 不同的明确列表被传递给核查者的钩子进行翻译。 不配置 <code>challenge_scopes</code> ，核查者收到所提供列表，或 <code>None</code> 选择其默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the server is a <code>RemoteAuthProvider</code>, its configured <code>challenge_scopes</code> applies when the effective scopes equal that provider's <code>required_scopes</code>, including an explicit list with the same values. A different explicit list is passed to the verifier's hook for translation. Without configured <code>challenge_scopes</code>, the verifier receives the supplied list, or <code>None</code> to select its default.</p></details>

## 源名称

<p v-pre>每个来源对会议、后台任务和持续请求都有稳定的身份。 使用命令映射给验证人以明确的名称;通过 <code>server_source_id</code> 给授权的认证服务器命名。 这些名称沿途贯穿重启和更改核查顺序的源头。 MultiAuth在出现时，将返回的符号 <code>client_id</code> 与此源身份及经核实的发行方和主体进行限定。 它 <code>original_client_id</code> 字段包含核查者返回的标识符;无记名符号字节，债权，标的，和范围保持不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each source has a stable identity for sessions, background tasks, and continued requests. Use an ordered mapping to give verifiers explicit names; pass <code>server_source_id</code> to name the delegated auth server. These names follow the source across restarts and changes to verification order. MultiAuth qualifies the returned token's <code>client_id</code> with this source identity and the verified issuer and subject, when present. Its <code>original_client_id</code> field contains the identifier returned by the verifier; bearer token bytes, claims, subject, and scopes stay the same.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth import MultiAuth&#10;from fastmcp.server.auth.providers.jwt import StaticTokenVerifier&#10;&#10;company = StaticTokenVerifier(tokens={"company-token": {"client_id": "service", "scopes": []}})&#10;partner = StaticTokenVerifier(tokens={"partner-token": {"client_id": "service", "scopes": []}})&#10;auth = MultiAuth(verifiers={"company": company, "partner": partner})</code></pre>

<p v-pre>清单和单一核查人表格在来源身份明确时仍可使用。 JWT验证员从配置的发行商和JWKS URL获得身份;内测验证员使用其端点，远程提供商使用其包的验证员， OAuth 代理使用其配置的发行商，上游端点，而验证员，其他 OAuth 服务器使用其配置的发行商，其他提供商使用其 Python 类型。 当配置或提供者类型可能改变时，建议明确名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List and single-verifier forms remain available when their derived source identities are distinct. JWT verifiers derive identities from configured issuers and JWKS URLs; introspection verifiers use their endpoint, remote providers use their wrapped verifier, OAuth proxies use their configured issuer, upstream endpoints, and verifier, other OAuth servers use their configured issuer, and other providers use their Python type. Explicit names are recommended when configuration or provider types may change.</p></details>

**说明**

<p v-pre>修改 <code>get_access_token().client_id</code> 和对现有 <code>MultiAuth</code> 会话、任务和持续请求的所有权。 更新授权检查，比较核查员的原始客户端ID读取 <code>get_access_token().original_client_id</code> 代替。 重现会话，并在升级后重新提交任务。 具有重复衍生身份的配置现在需要明确的名称，包括多个静态验证器或同类型的自定义验证器。 更改源名开始一个新的所有者范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This changes <code>get_access_token().client_id</code> and ownership for existing <code>MultiAuth</code> sessions, tasks, and continued requests. Update authorization checks that compare the verifier's original client ID to read <code>get_access_token().original_client_id</code> instead. Recreate sessions and resubmit tasks after upgrading. Configurations with duplicate derived identities now need explicit names, including multiple static verifiers or custom verifiers of the same type. Changing a source name starts a new ownership scope.</p></details>

## API 参考

### MultiAuth

<table v-pre><tbody><tr><th>参数</th><th>类型</th><th>描述</th></tr><tr><td><code>server</code></td><td><code>AuthProvider \| None</code></td><td>拥有路径和 OAuth 元数据的可选认证提供者。 也先试了试作象征性的验证。</td></tr><tr><td><code>verifiers</code></td><td><code>Mapping[str, TokenVerifier] \| Sequence[TokenVerifier] \| TokenVerifier \| None</code></td><td>指定或明确配置在服务器后尝试的符号验证器。 省略 <code>server</code> 时至少需要一个。</td></tr><tr><td><code>server_source_id</code></td><td><code>str \| None</code></td><td>授权服务器源的稳定名称。 默认其衍生身份。 要求 <code>server</code> (中文(简体) ).</td></tr><tr><td><code>base_url</code></td><td><code>AnyHttpUrl \| str \| None</code></td><td>覆盖基址。 服务器的默认 <code>base_url</code> .</td></tr><tr><td><code>resource_base_url</code></td><td><code>AnyHttpUrl \| str \| None</code></td><td>覆盖为保护资源所广告的公共基础 URL。 默认服务器的 <code>resource_base_url</code> ，一个明确的值也应用到服务器上。</td></tr><tr><td><code>required_scopes</code></td><td><code>list[str] \| None</code></td><td>覆盖需要的瞄准镜。 服务器的瞄准镜默认值。</td></tr></tbody></table>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
