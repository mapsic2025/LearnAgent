---
title: "fastmcp.server.auth.providers.github"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.github

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-github.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-github)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>GitHub OAuth 供养 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>GitHub OAuth provider for FastMCP.</p></details>

<p v-pre>这个模块提供了完整的 GitHub OAuth 集成，可以随时使用客户端ID，客户端秘密，和基础URL. 它处理 GitHub 的 OAuth 流，符，和用户管理的所有复杂问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a complete GitHub OAuth integration that's ready to use with a client ID, client secret, and base URL. It handles all the complexity of GitHub's OAuth flow, token validation, and user management.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;# Simple GitHub OAuth protection&#10;auth = GitHubProvider(&#10;    client_id="your-github-client-id",&#10;    client_secret="your-github-client-secret",&#10;    base_url="https://my-server.com",&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

## 类

### `GitHubTokenVerifier`

<p v-pre>Token验证器用于 GitHub OAuth 符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for GitHub OAuth tokens.</p></details>

<p v-pre>GitHub OAuth 符是不透明的(不是JWTs)，所以我们通过拨打 GitHub 的API来验证它们，以检查它们是否有效并获得用户信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>GitHub OAuth tokens are opaque (not JWTs), so we verify them by calling GitHub's API to check if they're valid and get user info.</p></details>

<p v-pre>缓存默认已禁用。 设定 <code>cache_ttl_seconds</code> 到正整数以缓存成功验证结果并避免重复 GitHub API 调用相同的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Caching is disabled by default. Set <code>cache_ttl_seconds</code> to a positive integer to cache successful verification results and avoid repeated GitHub API calls for the same token.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证 GitHub OAuth 符号，通过拨打 GitHub API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify GitHub OAuth token by calling GitHub API.</p></details>

### `GitHubProvider`

<p v-pre>完成 GitHub OAuth 提供方为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete GitHub OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者使得在任何 FastMCP 服务器上添加 GitHub OAuth 保护变得微不足道。 提供你的 GitHub OAuth 应用证书和一个基础URL，你准备出发了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider makes it trivial to add GitHub OAuth protection to any FastMCP server. Just provide your GitHub OAuth app credentials and a base URL, and you're ready to go.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>- 透明 OAuth 代理给 GitHub</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transparent OAuth proxy to GitHub</p></details>

<p v-pre>-通过 GitHub API自动验证器号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic token validation via GitHub API</p></details>

<p v-pre>- 用户信息提取</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User information extraction</p></details>

<p v-pre>- 需要最小配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Minimal configuration required</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
