---
title: "fastmcp.server.auth.providers.descope"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.descope

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-descope.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-descope)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>演示文具认证提供者 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Descope authentication provider for FastMCP.</p></details>

<p v-pre>本模块提供DescopeProvider - 一种与Descope的 OAuth 2.1 和 OpenID Connect 服务集成的完整认证解决方案，支持动态客户端注册(DCR)进行无缝 MCP 客户端认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides DescopeProvider - a complete authentication solution that integrates with Descope's OAuth 2.1 and OpenID Connect services, supporting Dynamic Client Registration (DCR) for seamless MCP client authentication.</p></details>

## 类

### `DescopeProvider`

<p v-pre>动态客户端注册(DCR)的Descope元数据提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Descope metadata provider for Dynamic Client Registration (DCR).</p></details>

<p v-pre>提供者接受一个资源专用的Descope MCP 服务器URL，如 <code>/v1/apps/agentic/P.../M.../.well-known/openid-configuration</code> ，或者项目级的输入应用URL，如 <code>/v1/apps/P.../.well-known/openid-configuration</code> . 项目级URL是推荐的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider accepts either a resource-specific Descope MCP Server URL such as <code>/v1/apps/agentic/P.../M.../.well-known/openid-configuration</code> or a project-level inbound app URL such as <code>/v1/apps/P.../.well-known/openid-configuration</code>. The project-level URL is the recommended configuration.</p></details>

<p v-pre>项目薄荷从任何发行商接受托肯：项目级发行商，一个 MCP 服务器的资源范围发行商，以及跨应用程序访问(XAA)所使用的租户范围发行商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tokens are accepted from any issuer the project mints: the project-level issuer, the resource-scoped issuer of an MCP server, and the tenant-scoped issuer used by cross-app access (XAA).</p></details>

<p v-pre>在不提供 <code>scopes_supported</code> 或 <code>required_scopes</code> 时，从OpenID配置中懒散地发现了广告范围。 当范围客户端请求与在符号验证过程中强制实施的范围不同时，一并使用 <code>scopes_supported</code> 和 <code>required_scopes</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When neither <code>scopes_supported</code> nor <code>required_scopes</code> is provided, advertised scopes are discovered lazily from the OpenID configuration. Use <code>scopes_supported</code> and <code>required_scopes</code> together when the scopes clients should request differ from the scopes enforced during token validation.</p></details>

<p v-pre>见Descope的DCR设置指令的内装应用文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Descope's inbound app documentation for DCR setup instructions.</p></details>

[Descope's inbound app documentation](https://docs.descope.com/identity-federation/inbound-apps/creating-inbound-apps#method-2-dynamic-client-registration-dcr)

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
