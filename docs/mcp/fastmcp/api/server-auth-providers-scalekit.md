---
title: "fastmcp.server.auth.providers.scalekit"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.scalekit

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-scalekit.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-scalekit)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>scalkit认证提供者 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scalekit authentication provider for FastMCP.</p></details>

<p v-pre>本模块提供Scalkit Provider -一个完整的认证解决方案，与Scalkit的 OAuth 2.1 和 OpenID Connect 服务集成，支持资源服务器认证无缝 MCP 客户端认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides ScalekitProvider - a complete authentication solution that integrates with Scalekit's OAuth 2.1 and OpenID Connect services, supporting Resource Server authentication for seamless MCP client authentication.</p></details>

## 类

### `ScalekitProvider`

<p v-pre>scalkit资源服务器供应商 OAuth 2.1 认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scalekit resource server provider for OAuth 2.1 authentication.</p></details>

<p v-pre>这个提供者使用资源服务器模式执行 Scalkit 集成。 FastMCP 充当保护资源服务器，验证由Scalkit授权服务器发布的访问令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider implements Scalekit integration using resource server pattern. FastMCP acts as a protected resource server that validates access tokens issued by Scalekit's authorization server.</p></details>

<p v-pre>重要要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>IMPORTANT SETUP REQUIREMENTS:</p></details>

<p v-pre>1. 在 Scalkit Dashboard 创建一个 MCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Create an MCP Server in Scalekit Dashboard:</p></details>

<p v-pre>-去你的马力克板</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Go to your Scalekit Dashboard</p></details>

[Scalekit Dashboard](https://app.scalekit.com/)

<p v-pre>- 导航到 MCP 服务器部分</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Navigate to MCP Servers section</p></details>

<p v-pre>- 注册一个新的 MCP 具有适当范围服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Register a new MCP Server with appropriate scopes</p></details>

<p v-pre>-确保资源标识符与您配置的完全匹配 MCP URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Ensure the Resource Identifier matches exactly what you configure as MCP URL</p></details>

<p v-pre>- 注意资源标识</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Note the Resource ID</p></details>

<p v-pre>2. 环境配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Environment Configuration:</p></details>

<p v-pre>- 设置 SALEKIT_ENVIRONMENT_URL(例如 https://your-env.scalekit.com )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Set SCALEKIT_ENVIRONMENT_URL (e.g., https://your-env.scalekit.com)</p></details>

<p v-pre>从您创建的资源中设置 SALEKIT_ 资源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Set SCALEKIT_RESOURCE_ID from your created resource</p></details>

<p v-pre>- 将 BASE_ URL 设置到您的 FastMCP 服务器的公开 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Set BASE_URL to your FastMCP server's public URL</p></details>

<p v-pre>详细设置说明见： https://docs.scalekit.com/mcp/overview/</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed setup instructions, see: https://docs.scalekit.com/mcp/overview/</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>获取 OAuth 路线，包括 Scalkit 授权服务器元数据转发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get OAuth routes including Scalekit authorization server metadata forwarding.</p></details>

<p v-pre>这返回标准保护资源路由加上授权服务器元数据端点，将Scalkit的 OAuth 元数据转发给客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This returns the standard protected resource routes plus an authorization server metadata endpoint that forwards Scalekit's OAuth metadata to clients.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，此用于在元数据中广告资源URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to advertise the resource URL in metadata.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
