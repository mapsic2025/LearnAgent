---
title: "fastmcp.server.auth.providers.aws"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.aws

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-aws.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-aws)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>AWS Cognito OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AWS Cognito OAuth provider for FastMCP.</p></details>

<p v-pre>这个模块提供了完整的AWS Cognitto OAuth 集成，可以随时使用用户池ID，域前缀，客户端ID和客户端秘密。 它处理AWS Cognitto的所有复杂 OAuth 流，符，和用户管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a complete AWS Cognito OAuth integration that's ready to use with a user pool ID, domain prefix, client ID and client secret. It handles all the complexity of AWS Cognito's OAuth flow, token validation, and user management.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.aws import AWSCognitoProvider&#10;&#10;# Simple AWS Cognito OAuth protection&#10;auth = AWSCognitoProvider(&#10;    user_pool_id="your-user-pool-id",&#10;    aws_region="eu-central-1",&#10;    client_id="your-cognito-client-id",&#10;    client_secret="your-cognito-client-secret",&#10;    base_url="https://my-server.com",&#10;)&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

## 类

### `AWSCognitoTokenVerifier`

<p v-pre>标记的验证员</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for Cognito access tokens.</p></details>

<p v-pre>Cognitto访问符使用 <code>client_id</code> 项索赔，而不是标准 <code>aud</code> 项索赔。 此子类将 <code>audience=None</code> 传递给母(抽取 <code>aud</code> 检查)，并直接验证 <code>client_id</code> 索赔。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cognito access tokens use a <code>client_id</code> claim instead of the standard <code>aud</code> claim. This subclass passes <code>audience=None</code> to the parent (skipping the <code>aud</code> check) and validates the <code>client_id</code> claim directly.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>验证器号和过滤请求到 Cognitto 特定子集。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify token and filter claims to Cognito-specific subset.</p></details>

### `AWSCognitoProvider`

<p v-pre>完成 AWS 科尼托 OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete AWS Cognito OAuth provider for FastMCP.</p></details>

<p v-pre>这个提供者使得使用OIDC发现器将AWS Cognito OAuth 保护添加到任何 FastMCP 服务器变得微不足道。 只要提供你的Cognitto用户池的细节，客户资格，以及一个基础URL，你准备出发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider makes it trivial to add AWS Cognito OAuth protection to any FastMCP server using OIDC Discovery. Just provide your Cognito User Pool details, client credentials, and a base URL, and you're ready to go.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Features:</p></details>

<p v-pre>-从 AWS Cognito用户池自动发现 OIDC</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic OIDC Discovery from AWS Cognito User Pool</p></details>

<p v-pre>-通过科尼托的公共钥匙自动验证JWT的标志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Automatic JWT token validation via Cognito's public keys</p></details>

<p v-pre>- 特定索赔过滤(子、用户名、认知：组)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cognito-specific claim filtering (sub, username, cognito:groups)</p></details>

<p v-pre>- 支持Cognto用户池</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Support for Cognito User Pools</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_token_verifier`

`python`

<pre v-pre><code>get_token_verifier(self) -&gt; AWSCognitoTokenVerifier</code></pre>

<p v-pre>创建带有债权过滤功能的认知特定符号验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Creates a Cognito-specific token verifier with claim filtering.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>algorithm</code> :可选的符号验证算法</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>algorithm</code>: Optional token verifier algorithm</p></details>

<p v-pre>- <code>audience</code> :可选的代号验证对象</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>audience</code>: Optional token verifier audience</p></details>

<p v-pre>- <code>required_scopes</code> :需要可选的符号验证器_镜像</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>required_scopes</code>: Optional token verifier required_scopes</p></details>

<p v-pre>- <code>timeout_seconds</code> : HTTP 请求超时数秒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>timeout_seconds</code>: HTTP request timeout in seconds</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
