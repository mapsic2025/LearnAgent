---
title: "Keycloak OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Keycloak OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/keycloak.mdx) · [中文站对照](https://fastmcp.cn/integrations/keycloak)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>以 Keycloak 保护您的服务器 FastMCP OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Keycloak OAuth</p></details>

**引入版本**　3.2.4

<p v-pre>此指南可引导您使用 Keycloak OAuth 来保护您的服务器 FastMCP 。 这种集成使用远程 OAuth 模式：Keycloak处理客户端注册和用户登录，而你的 FastMCP 服务器验证了符号。 MCP 客户端通过动态客户端注册(DCR)在Keycloak注册，或者在Keycloak启用CIMD时通过客户端ID元数据文档(CIMD)注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Keycloak OAuth. This integration uses the Remote OAuth pattern: Keycloak handles client registration and user login, and your FastMCP server validates the tokens. MCP clients register with Keycloak through Dynamic Client Registration (DCR), or through Client ID Metadata Documents (CIMD) when Keycloak has CIMD enabled.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

**说明**

<p v-pre>需要用Keycloak 26.6.0或稍后。 早期版本与 MCP 客户端(PR#45309)存在DCR不兼容，该功能固定在266.0中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keycloak 26.6.0 or later is required. Earlier versions had a DCR incompatibility with MCP clients (PR #45309) that is fixed in 26.6.0.</p></details>

[PR #45309](https://github.com/keycloak/keycloak/pull/45309)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 运行中的 Keycloak 实例(例如 <code>http://localhost:8080</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A running Keycloak instance (e.g., <code>http://localhost:8080</code>)</p></details>

[Keycloak](https://keycloak.org/)

<p v-pre>2. 启用了具有动态客户端注册的 Keycloak 域，并启用了允许您服务器 URL 的可信任主机政策(例如 <code>http://localhost:8000/*</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. A Keycloak realm with Dynamic Client Registration enabled and a trusted host policy that allows your server URL (e.g., <code>http://localhost:8000/*</code>)</p></details>

<p v-pre>3. 您的 FastMCP 服务器的公开 URL(例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your FastMCP server's public URL (e.g., <code>http://localhost:8000</code>)</p></details>

### 客户端ID 元数据文档

<p v-pre>最近的Keycloak发布还可以接受CIMD客户端，这些客户端使用元数据文档的URL作为他们的 <code>client_id</code> ，而不是注册。 该特征在Keycloak中是实验性的，在Keycloak开始时必须打开( <code>--features=cimd</code> ). <code>KeycloakAuthProvider</code> 不需要额外的配置它： FastMCP 在Keycloak发布时服务Keycloak的授权服务器元数据，因此支持CIMD的客户端，如 Claude Code ，在Keycloak发布广告时使用，其他客户端则继续使用DCR.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Recent Keycloak releases can also accept CIMD clients, which use the URL of a metadata document as their <code>client_id</code> instead of registering. The feature is experimental in Keycloak and must be turned on when Keycloak starts (<code>--features=cimd</code>). <code>KeycloakAuthProvider</code> needs no extra configuration for it: FastMCP serves Keycloak's authorization server metadata as Keycloak publishes it, so clients that support CIMD, such as Claude Code, use it when Keycloak advertises it, and other clients keep using DCR.</p></details>

[CIMD 认证](/mcp/fastmcp/clients/auth/cimd)

### FastMCP 配置

<p v-pre>创建您的 FastMCP 服务器并使用 <code>KeycloakAuthProvider</code> 处理 OAuth :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server and use <code>KeycloakAuthProvider</code> to handle OAuth:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.keycloak import KeycloakAuthProvider&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;auth = KeycloakAuthProvider(&#10;    realm_url=os.getenv("KEYCLOAK_REALM_URL") or "http://localhost:8080/realms/myrealm",&#10;    base_url="http://localhost:8000",&#10;    # audience="http://localhost:8000",  # Recommended for production&#10;)&#10;&#10;mcp = FastMCP("Keycloak Example Server", auth=auth)&#10;&#10;&#10;@mcp.tool&#10;async def get_access_token_claims() -&gt; dict:&#10;    """Get the authenticated user's access token claims."""&#10;    token = get_access_token()&#10;    return {&#10;        "sub": token.claims.get("sub"),&#10;        "scope": token.claims.get("scope"),&#10;        "azp": token.claims.get("azp"),&#10;    }</code></pre>

**警告**

<p v-pre>生产安全：在生产中总是配置 <code>audience</code> 参数。 没有它，你的服务器接受发行给任何观众的标志。 配置 Keycloak 观众映射器并设定 <code>audience</code> 到您的服务器的基址，以确保符号是专门为您的服务器设计的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Production security: Always configure the <code>audience</code> parameter in production. Without it, your server accepts tokens issued for any audience. Configure Keycloak audience mappers and set <code>audience</code> to your server's base URL to ensure tokens are specifically intended for your server.</p></details>

<p v-pre><code>required_scopes</code> 默认为 <code>["openid"]</code> ，这保证了 <code>sub</code> 债权存在于访问符中。 需要额外瞄准镜时，请通过自己的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>required_scopes</code> defaults to <code>["openid"]</code>, which ensures the <code>sub</code> claim is present in access tokens. Pass your own list to require additional scopes.</p></details>

## 地方发展

<p v-pre>当地基础设施工具被故意保留在 FastMCP 核心库之外，以保持认证集成的精度和相关的维护负担尽可能低。 故此，Keycloak是当地开发与测试的大众身份提供者，所以一个专注 FastMCP -兼容的设置蓝图生活在配套项目seatmcp-keycloak-local.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Local infrastructure tooling is deliberately kept out of the FastMCP core library to keep auth integrations slim and the associated maintenance burden as low as possible. That said, Keycloak is a popular identity provider for local development and testing, so a dedicated FastMCP-compatible setup blueprint lives in the companion project fastmcp-keycloak-local.</p></details>

[fastmcp-keycloak-local](https://github.com/stephaneberle9/fastmcp-keycloak-local)

<p v-pre>它提供了开发和测试 FastMCP 服务器所需的一切，与Keycloak OAuth 本地：一个基于Docker的Keycloak设置，并带有一个预配置的 <code>fastmcp</code> 域(Dynamic客户端注册启用，包含测试用户)，跨平台启动脚本，以及 MCP Inspector , Claude Desktop 的集成指南， 和 Claude Code CLI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It provides everything needed to develop and test FastMCP servers with Keycloak OAuth locally: a Docker-based Keycloak setup with a pre-configured <code>fastmcp</code> realm (Dynamic Client Registration enabled, test user included), cross-platform start scripts, and integration guides for the MCP Inspector, Claude Desktop, and Claude Code CLI.</p></details>

## 测试

### 运行服务器

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

### 与客户端的测试

`python client.py`

<pre v-pre><code>import asyncio&#10;from fastmcp import Client&#10;&#10;async def main():&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        print("✓ Authenticated with Keycloak!")&#10;        result = await client.call_tool("get_access_token_claims")&#10;        print(f"sub: {result.data.get('sub', 'N/A')}")&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>在第一次运行时，您的浏览器会打开Keycloak的授权页面。 登录后，客户端收到一个令牌并缓存它用于后续运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On first run, your browser will open to Keycloak's authorization page. After login, the client receives a token and caches it for subsequent runs.</p></details>

## 特征

### JWT 托肯验证

<p v-pre>- 签名验证：验证Keycloak的JWKS端点的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Signature Verification: Validates tokens against Keycloak's JWKS endpoint</p></details>

<p v-pre>- 过期检查：自动拒绝过期的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Expiration Checking: Automatically rejects expired tokens</p></details>

<p v-pre>- 发行者验证：确保从您特定的 Keycloak 域获得符号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Issuer Validation: Ensures tokens come from your specific Keycloak realm</p></details>

<p v-pre>- 范围执行：验证所要求的 OAuth 范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Scope Enforcement: Verifies required OAuth scopes are present</p></details>

<p v-pre>- 观众验证：可选验证，以您服务器为目标(配置 <code>audience</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Audience Validation: Optional validation that tokens target your server (configure <code>audience</code>)</p></details>

### 用户索偿

<p v-pre>从 Keycloak JWT 信使访问用户信息：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access user information from Keycloak JWT tokens:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.keycloak import KeycloakAuthProvider&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;auth = KeycloakAuthProvider(&#10;    realm_url="http://localhost:8080/realms/myrealm",&#10;    base_url="http://localhost:8000",&#10;)&#10;&#10;mcp = FastMCP("Keycloak Example Server", auth=auth)&#10;&#10;&#10;@mcp.tool&#10;async def admin_only_tool() -&gt; str:&#10;    """A tool only available to admin users."""&#10;    token = get_access_token()&#10;    roles = token.claims.get("realm_access", {}).get("roles", [])&#10;    if "admin" not in roles:&#10;        raise ValueError("This tool requires admin access")&#10;    return "Admin access granted!"</code></pre>

## 高级配置

### 自定义托肯验证器

<p v-pre>Pass <code>token_verifier</code> 以取代默认 <code>JWTVerifier</code> . 提供者的 <code>required_scopes</code> 和 <code>audience</code> 只配置默认验证器，所以把它们设置在您的自定义验证器上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass <code>token_verifier</code> to replace the default <code>JWTVerifier</code>. The provider's <code>required_scopes</code> and <code>audience</code> only configure the default verifier, so set them on your custom verifier instead.</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;from fastmcp.server.auth.providers.keycloak import KeycloakAuthProvider&#10;&#10;custom_verifier = JWTVerifier(&#10;    jwks_uri="http://localhost:8080/realms/myrealm/protocol/openid-connect/certs",&#10;    issuer="http://localhost:8080/realms/myrealm",&#10;    audience="my-resource-server",&#10;    required_scopes=["api:read", "api:write"],&#10;)&#10;&#10;auth = KeycloakAuthProvider(&#10;    realm_url="http://localhost:8080/realms/myrealm",&#10;    base_url="http://localhost:8000",&#10;    token_verifier=custom_verifier,&#10;)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
