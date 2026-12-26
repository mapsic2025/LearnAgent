---
title: "fastmcp.server.auth.providers.auth0"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.auth0

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-auth0.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-auth0)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Auth0 OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth0 OAuth providers for FastMCP.</p></details>

<p v-pre>本模块提供两个Auth0集成：.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides two Auth0 integrations:</p></details>

<p v-pre>- <code>Auth0Provider</code> — OAuth 固定Auth0申请证书的代理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Auth0Provider</code> — OAuth proxy for fixed Auth0 application credentials</p></details>

<p v-pre>- <code>Auth0MCPProvider</code> — Auth0 Auth 用于 MCP (DCR/CIMD) 的资源服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Auth0MCPProvider</code> — resource server for Auth0 Auth for MCP (DCR/CIMD)</p></details>

<p v-pre>示例 ( OAuth 代理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example (OAuth proxy):</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0Provider&#10;&#10;auth = Auth0Provider(&#10;    config_url="https://auth0.config.url",&#10;    client_id="your-auth0-client-id",&#10;    client_secret="your-auth0-client-secret",&#10;    audience="your-auth0-api-audience",&#10;    base_url="http://localhost:8000",&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

<p v-pre>示例( 授权 MCP ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example (Auth for MCP):</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0MCPProvider&#10;&#10;auth = Auth0MCPProvider(&#10;    config_url="https://your-tenant.auth0.com/.well-known/openid-configuration",&#10;    base_url="http://127.0.0.1:8000",&#10;)&#10;&#10;mcp = FastMCP("My MCP Server", auth=auth)</code></pre>

## 类

### `Auth0Provider`

<p v-pre>Auth0 供应商执行 FastMCP 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An Auth0 provider implementation for FastMCP.</p></details>

<p v-pre>这个提供者是一个完整的Auth0集成，它可以随时使用，只需要配置URL，客户端ID，客户端秘密，受众，和基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider is a complete Auth0 integration that's ready to use with just the configuration URL, client ID, client secret, audience, and base URL.</p></details>

### `Auth0JWTVerifier`

<p v-pre>Auth0 MCP 访问符的JWT验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JWT verifier for Auth0 MCP access tokens.</p></details>

<p v-pre>Auth0's <code>rfc9068_profile_authz</code> 符號方言公开 <code>permissions</code> 主张中的API权限。 标准 OAuth <code>scope</code> / <code>scp</code> 索赔先行核对; <code>permissions</code> 在场时包含。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth0's <code>rfc9068_profile_authz</code> token dialect exposes API permissions in the <code>permissions</code> claim. Standard OAuth <code>scope</code>/<code>scp</code> claims are checked first; <code>permissions</code> is included when present.</p></details>

### `Auth0MCPProvider`

<p v-pre>Auth0 用于 Auth MCP 的源服务器供应商(DCR/CIMD).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Auth0 resource server provider for Auth for MCP (DCR/CIMD).</p></details>

<p v-pre>FastMCP 验证Auth0在Auth0手柄 OAuth 时发布的访问令牌，动态客户端注册，以及CIMD在租户仪表板上的批准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP validates access tokens issued by Auth0 while Auth0 handles OAuth, dynamic client registration, and CIMD approval in the tenant dashboard.</p></details>

<p v-pre>启用 Auth0 中的资源参数兼容性配置，并创建一个标识符与服务器资源 URL 匹配的 API( 启动时登录)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable the Resource Parameter Compatibility Profile in Auth0 and create an API whose identifier matches this server's resource URL (logged at startup).</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `set_mcp_path`

`python`

<pre v-pre><code>set_mcp_path(self, mcp_path: str | None) -&gt; None</code></pre>

<p v-pre>将默认的验证器的受众绑定在这个服务器的资源URL上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bind the default verifier's audience to this server's resource URL.</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>受保护的资源路线加上Auth0授权服务器元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Protected resource routes plus Auth0 authorization server metadata.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
