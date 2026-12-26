---
title: "GitHub OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# GitHub OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/github.mdx) · [中文站对照](https://fastmcp.cn/integrations/github)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>保护好你的 FastMCP 服务器为 GitHub OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with GitHub OAuth</p></details>

**引入版本**　2.12.0

<p v-pre>此指南可引导您使用 GitHub OAuth 来保护您的 FastMCP 服务器。 由于 GitHub 不支持动态客户端注册，这种整合使用 OAuth 代理模式将 GitHub 的传统 OAuth 与 MCP 认证要求连接起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using GitHub OAuth. Since GitHub doesn't support Dynamic Client Registration, this integration uses the OAuth Proxy pattern to bridge GitHub's traditional OAuth with MCP's authentication requirements.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. A GitHub 账户，可访问创建 OAuth Apps</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A GitHub Account with access to create OAuth Apps</p></details>

[GitHub Account](https://github.com/)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:创建一个 GitHub OAuth App

<p v-pre>在您的 GitHub 设置中创建一个 OAuth App 以获取认证所需的证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an OAuth App in your GitHub settings to get the credentials needed for authentication:</p></details>

#### 导航到 OAuth Apps

<p v-pre>转到设置 – 开发者设置 – OAuth 在您的 GitHub 账户中的 Apps，或访问 github.com/ settings/ developers。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to Settings → Developer settings → OAuth Apps in your GitHub account, or visit github.com/settings/developers.</p></details>

[github.com/settings/developers](https://github.com/settings/developers)

<p v-pre>点击"New OAuth App"创建新应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click "New OAuth App" to create a new application.</p></details>

#### 配置您的 OAuth 应用程序

<p v-pre>填写申请详情：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fill in the application details:</p></details>

<p v-pre>- 应用程序名称：选择用户会识别的名称(例如"My FastMCP Server").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Application name: Choose a name users will recognize (e.g., "My FastMCP Server")</p></details>

<p v-pre>-主页 URL:您应用程序的主页或文档 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Homepage URL: Your application's homepage or documentation URL</p></details>

<p v-pre>- 授权召回 URL:您的服务器 URL + <code>/auth/callback</code> (例如， <code>http://localhost:8000/auth/callback</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorization callback URL: Your server URL + <code>/auth/callback</code> (e.g., <code>http://localhost:8000/auth/callback</code>)</p></details>

**警告**

<p v-pre>回调 URL必须完全匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。 对于本地开发， GitHub 允许 <code>http://localhost</code> URL. 生产时必须使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The callback URL must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter. For local development, GitHub allows <code>http://localhost</code> URLs. For production, you must use HTTPS.</p></details>

**提示**

<p v-pre>如果您想要使用自定义的回调路径(如 <code>/auth/github/callback</code> )，请在配置 GitHub Provider 时，确定在您的 GitHub OAuth App 设置和 <code>redirect_path</code> 参数中设置相同的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you want to use a custom callback path (e.g., <code>/auth/github/callback</code>), make sure to set the same path in both your GitHub OAuth App settings and the <code>redirect_path</code> parameter when configuring the GitHubProvider.</p></details>

#### 保存您的证书

<p v-pre>创建应用程序后，你会看到：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After creating the app, you'll see:</p></details>

<p v-pre>- 客户身份：类似 <code>Ov23liAbcDefGhiJkLmN</code> 的公开识别码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID: A public identifier like <code>Ov23liAbcDefGhiJkLmN</code></p></details>

<p v-pre>- 客户端机密：单击“生成新的客户端机密”并安全保存该值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: Click "Generate a new client secret" and save the value securely</p></details>

**提示**

<p v-pre>安全地保存这些证书。 永远不要让他们接受版本控制。 在生产中使用环境变量或秘密管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store these credentials securely. Never commit them to version control. Use environment variables or a secrets manager in production.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>创建您的 FastMCP 使用此选项的服务器 <code>GitHubProvider</code> ，处理 GitHub 's OAuth 自动突触：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>GitHubProvider</code>, which handles GitHub's OAuth quirks automatically:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;# The GitHubProvider handles GitHub's token format and validation&#10;auth_provider = GitHubProvider(&#10;    client_id="Ov23liAbcDefGhiJkLmN",  # Your GitHub OAuth App Client ID&#10;    client_secret="your-github-client-secret",  # Your GitHub OAuth App Client Secret&#10;    base_url="http://localhost:8000",   # Must match your OAuth App configuration&#10;    # redirect_path="/auth/callback"   # Default value, customize if needed&#10;)&#10;&#10;mcp = FastMCP(name="GitHub Secured App", auth=auth_provider)&#10;&#10;# Add a protected tool to test authentication&#10;@mcp.tool&#10;async def get_user_info() -&gt; dict:&#10;    """Returns information about the authenticated GitHub user."""&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;    # The GitHubProvider stores user data in token claims&#10;    return {&#10;        "github_user": token.claims.get("login"),&#10;        "name": token.claims.get("name"),&#10;        "email": token.claims.get("email")&#10;    }</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到 GitHub OAuth 认证的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by GitHub OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您 GitHub 认证 - 受保护的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your GitHub-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle GitHub OAuth&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        # First-time connection will open GitHub login in your browser&#10;        print("✓ Authenticated with GitHub!")&#10;&#10;        # Test the protected tool&#10;        result = await client.call_tool("get_user_info")&#10;        print(f"GitHub user: {result.data['github_user']}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 GitHub 的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to GitHub's authorization page</p></details>

<p v-pre>2. 等您授权了应用软件，您就会被回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. After you authorize the app, you'll be redirected back</p></details>

<p v-pre>3. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. The client receives the token and can make authenticated requests</p></details>

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

## 生产配置

**引入版本**　2.13.0

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = GitHubProvider(&#10;    client_id="Ov23liAbcDefGhiJkLmN",&#10;    client_secret="your-github-client-secret",&#10;    base_url="https://your-production-domain.com",&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production GitHub App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
