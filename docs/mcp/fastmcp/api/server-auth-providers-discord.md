---
title: "fastmcp.server.auth.providers.discord"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.discord

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-discord.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-discord)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Discord OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discord OAuth provider for FastMCP.</p></details>

<p v-pre>这个模块提供了完整的Discord OAuth 集成，可以随时使用客户端ID，客户端秘密，以及基础URL. 它处理Discord的 OAuth 流，符验证，以及用户管理的所有复杂问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a complete Discord OAuth integration that's ready to use with a client ID, client secret, and base URL. It handles all the complexity of Discord's OAuth flow, token validation, and user management.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.discord import DiscordProvider&#10;&#10;# Simple Discord OAuth protection&#10;auth = DiscordProvider(&#10;    client_id="your-discord-client-id",&#10;    client_secret="your-discord-client-secret",&#10;    base_url="https://my-server.com",&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

## 类

### `DiscordTokenVerifier`

<p v-pre>磁盘验证器 OAuth 符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for Discord OAuth tokens.</p></details>

<p v-pre>Discord OAuth 符号不透明(不是JWTs)，所以我们通过拨打Discord的符号info API来验证它们，以检查它们是否有效并获得用户信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discord OAuth tokens are opaque (not JWTs), so we verify them by calling Discord's tokeninfo API to check if they're valid and get user info.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证 Discord OAuth 符号，称 Discord 的符号info API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify Discord OAuth token by calling Discord's tokeninfo API.</p></details>

### `DiscordProvider`

<p v-pre>完全Discord OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete Discord OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者使得在任何 FastMCP 服务器中添加Discord OAuth 保护变得微不足道。 只要提供你的Discord OAuth 应用程序证书和一个基础URL，你准备出发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider makes it trivial to add Discord OAuth protection to any FastMCP server. Just provide your Discord OAuth app credentials and a base URL, and you're ready to go.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- 透明 OAuth 代理到 Discord</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transparent OAuth proxy to Discord</p></details>

<p v-pre>-通过Discord的API自动验证代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic token validation via Discord's API</p></details>

<p v-pre>-从Discord API中提取用户信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User information extraction from Discord APIs</p></details>

<p v-pre>- 需要最小配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Minimal configuration required</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
