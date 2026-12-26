---
title: "fastmcp.server.auth.providers.keycloak"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.keycloak

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-keycloak.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-keycloak)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Keycloak 认证提供者 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keycloak authentication provider for FastMCP.</p></details>

## 类

### `KeycloakAuthProvider`

<p v-pre>Keycloak 认证提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keycloak authentication provider.</p></details>

<p v-pre>Keycloak处理客户端注册： MCP 客户端通过动态客户端注册(DCR)注册，或者在Keycloak的实验 <code>cimd</code> 功能启用时通过客户端ID元数据文档(CIMD)注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Keycloak handles client registration: MCP clients register through Dynamic Client Registration (DCR), or through Client ID Metadata Documents (CIMD) when Keycloak's experimental <code>cimd</code> feature is enabled.</p></details>

<p v-pre>需要键盘(Keycloak) 26.6.0或以后，包括DCR与 MCP 客户端兼容的固定( https://github.com/keycloak/keycloak/pull/45309 ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires Keycloak 26.6.0 or later, which includes the fix for DCR compatibility with MCP clients (https://github.com/keycloak/keycloak/pull/45309).</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
