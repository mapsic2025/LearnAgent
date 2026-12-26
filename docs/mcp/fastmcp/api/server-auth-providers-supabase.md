---
title: "fastmcp.server.auth.providers.supabase"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.supabase

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-supabase.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-supabase)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Supabase认证提供者为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supabase authentication provider for FastMCP.</p></details>

<p v-pre>本模块提供Supabase Provider - 与Supabase Auth的JWT验证整合的完整验证解决方案，支持动态客户端注册(DCR)无缝 MCP 客户端认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides SupabaseProvider - a complete authentication solution that integrates with Supabase Auth's JWT verification, supporting Dynamic Client Registration (DCR) for seamless MCP client authentication.</p></details>

## 类

### `SupabaseProvider`

<p v-pre>DCR(Dynamic客户端注册)的Supabase元数据提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supabase metadata provider for DCR (Dynamic Client Registration).</p></details>

<p v-pre>此提供者使用元数据转发执行 Supabase Auth 集成。 这种方法允许Supabase直接处理 OAuth 流，而 FastMCP 则充当资源服务器，验证Supabase Auth发布的JWTs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider implements Supabase Auth integration using metadata forwarding. This approach allows Supabase to handle the OAuth flow directly while FastMCP acts as a resource server, verifying JWTs issued by Supabase Auth.</p></details>

<p v-pre>重要要求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>IMPORTANT SETUP REQUIREMENTS:</p></details>

<p v-pre>1. Supabase 工程设置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Supabase Project Setup:</p></details>

<p v-pre>- 创建一个Supabase项目，在 https://supabase.com</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Create a Supabase project at https://supabase.com</p></details>

<p v-pre>- 注意您的项目 URL(例如 " https://abc123.supabase.co" )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Note your project URL (e.g., "https://abc123.supabase.co")</p></details>

<p v-pre>-在Supabase Auth 设置中配置您的 JWT 算法(RS256或ES256)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Configure your JWT algorithm in Supabase Auth settings (RS256 or ES256)</p></details>

<p v-pre>-建议生产不对称钥匙(RS256/ES256/)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Asymmetric keys (RS256/ES256) are recommended for production</p></details>

<p v-pre>2. JWT核查：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. JWT Verification:</p></details>

<p v-pre>- FastMCP 使用 &#123;project_url ath_route&#125;/. well-nown/jwks.json 的 JWKS 端点验证 JWTs。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCP verifies JWTs using the JWKS endpoint at &#123;project_url&#125;&#123;auth_route&#125;/.well-known/jwks.json</p></details>

<p v-pre>- JWT由 &#123;project_url_ ath_route&#125; 发布</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JWTs are issued by &#123;project_url&#125;&#123;auth_route&#125;</p></details>

<p v-pre>- 默认 auth_route是“/auth/v1”(可定制为自主机设置)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Default auth_route is "/auth/v1" (can be customized for self-hosted setups)</p></details>

<p v-pre>- 托肯斯被Supabase的边缘服务器缓存了10分钟</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tokens are cached for up to 10 minutes by Supabase's edge servers</p></details>

<p v-pre>- 算法必须符合您的 Supabase Auth 配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Algorithm must match your Supabase Auth configuration</p></details>

<p v-pre>3. 授权：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Authorization:</p></details>

<p v-pre>- Supabase使用行级安全(RLS)政策进行数据库授权</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Supabase uses Row Level Security (RLS) policies for database authorization</p></details>

<p v-pre>- OAuth - 水平瞄准镜是Supabase Auth中即将出现的功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuth-level scopes are an upcoming feature in Supabase Auth</p></details>

<p v-pre>-一旦有范围处理，将支持这两种方法</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Both approaches will be supported once scope handling is available</p></details>

<p v-pre>详细设置说明见： https://supabase.com/docs/guides/auth/jwts</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed setup instructions, see: https://supabase.com/docs/guides/auth/jwts</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_routes`

`python`

<pre v-pre><code>get_routes(self, mcp_path: str | None = None) -&gt; list[Route]</code></pre>

<p v-pre>获取 OAuth 路线，包括 Supabase 授权服务器元数据转发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get OAuth routes including Supabase authorization server metadata forwarding.</p></details>

<p v-pre>这返回标准保护资源路线加上一个授权服务器元数据端点，将Supabase的 OAuth 元数据转发给客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This returns the standard protected resource routes plus an authorization server metadata endpoint that forwards Supabase's OAuth metadata to clients.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>mcp_path</code> : MCP 端点挂载的路径(如"/mcp")，此用于在元数据中广告资源URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_path</code>: The path where the MCP endpoint is mounted (e.g., "/mcp") This is used to advertise the resource URL in metadata.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
