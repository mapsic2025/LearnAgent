---
title: "Google OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Google OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/google.mdx) · [中文站对照](https://fastmcp.cn/integrations/google)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Google OAuth 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Google OAuth</p></details>

**引入版本**　2.12.0

<p v-pre>本指南用Google OAuth 演示了如何保护您的 FastMCP 服务器。 由于Google不支持动态客户端注册，因此这种整合使用 OAuth 代理模式将Google的传统 OAuth 与 MCP 的认证要求搭桥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Google OAuth. Since Google doesn't support Dynamic Client Registration, this integration uses the OAuth Proxy pattern to bridge Google's traditional OAuth with MCP's authentication requirements.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 谷歌云账户，可访问创建 OAuth 2.0 客户端ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A Google Cloud Account with access to create OAuth 2.0 Client IDs</p></details>

[Google Cloud Account](https://console.cloud.google.com/)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:创建谷歌 OAuth 2.0 客户端ID

<p v-pre>创建一个 OAuth 2.0 用户身份：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an OAuth 2.0 Client ID in your Google Cloud Console to get the credentials needed for authentication:</p></details>

#### 导航到 OAuth 同意屏幕

<p v-pre>前往Google云控制台选择您的项目(或创建新项目).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to the Google Cloud Console and select your project (or create a new one).</p></details>

[Google Cloud Console](https://console.cloud.google.com/apis/credentials)

<p v-pre>首先，通过导航到APIS&amp; Services → OAuth 同意屏幕来配置 OAuth 同意屏幕。 选择测试的"外部"或Google工作空间组织使用的"内部".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, configure the OAuth consent screen by navigating to APIs &amp; Services → OAuth consent screen. Choose "External" for testing or "Internal" for Google Workspace organizations.</p></details>

#### 创建 OAuth 2.0 客户端ID

<p v-pre>导航到APIS&amp; Services → 证书，并点击"+ CREATE CERENTIALS" → " OAuth 客户端ID".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Navigate to APIs &amp; Services → Credentials and click "+ CREATE CREDENTIALS" → "OAuth client ID".</p></details>

<p v-pre>配置您的 OAuth 客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure your OAuth client:</p></details>

<p v-pre>- 应用程序类型：Web应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Application type: Web application</p></details>

<p v-pre>- 名称：选择一个描述性名称(例如“ FastMCP 服务器”)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Name: Choose a descriptive name (e.g., "FastMCP Server")</p></details>

<p v-pre>- 授权的 JavaScript 源码：添加您的服务器的基址(例如 <code>http://localhost:8000</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorized JavaScript origins: Add your server's base URL (e.g., <code>http://localhost:8000</code>)</p></details>

<p v-pre>- 授权重定向 URI: 添加您的服务器 URL + <code>/auth/callback</code> (例如， <code>http://localhost:8000/auth/callback</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorized redirect URIs: Add your server URL + <code>/auth/callback</code> (e.g., <code>http://localhost:8000/auth/callback</code>)</p></details>

**警告**

<p v-pre>重定向的 URI必须完全匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。 对于本地开发，Google允许 <code>http://localhost</code> URL与各种端口。 生产时必须使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The redirect URI must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter. For local development, Google allows <code>http://localhost</code> URLs with various ports. For production, you must use HTTPS.</p></details>

**提示**

<p v-pre>如果您想要使用自定义的回调路径(例如 <code>/auth/google/callback</code> )，请在配置Google Provider时，确保同时在您的Google OAuth 客户端设置和 <code>redirect_path</code> 参数中设置相同的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you want to use a custom callback path (e.g., <code>/auth/google/callback</code>), make sure to set the same path in both your Google OAuth Client settings and the <code>redirect_path</code> parameter when configuring the GoogleProvider.</p></details>

#### 保存您的证书

<p v-pre>创建客户端后，您会收到：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After creating the client, you'll receive:</p></details>

<p v-pre>- 客户端 ID: 以 <code>.apps.googleusercontent.com</code> 结尾的字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID: A string ending in <code>.apps.googleusercontent.com</code></p></details>

<p v-pre>- 客户端秘密：一个以 <code>GOCSPX-</code> 开头的字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: A string starting with <code>GOCSPX-</code></p></details>

<p v-pre>安全下载 JSON 证书或复制这些值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Download the JSON credentials or copy these values securely.</p></details>

**提示**

<p v-pre>安全地保存这些证书。 永远不要让他们接受版本控制。 在生产中使用环境变量或秘密管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store these credentials securely. Never commit them to version control. Use environment variables or a secrets manager in production.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>创建您的 FastMCP 使用此选项的服务器 <code>GoogleProvider</code> ，它处理 Google 的 OAuth 自动流动：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>GoogleProvider</code>, which handles Google's OAuth flow automatically:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.google import GoogleProvider&#10;&#10;# The GoogleProvider handles Google's token format and validation&#10;auth_provider = GoogleProvider(&#10;    client_id="123456789.apps.googleusercontent.com",  # Your Google OAuth Client ID&#10;    client_secret="GOCSPX-abc123...",                  # Your Google OAuth Client Secret&#10;    base_url="http://localhost:8000",                  # Must match your OAuth configuration&#10;    required_scopes=[                                  # Request user information&#10;        "openid",&#10;        "https://www.googleapis.com/auth/userinfo.email",&#10;    ],&#10;    # redirect_path="/auth/callback"                  # Default value, customize if needed&#10;)&#10;&#10;mcp = FastMCP(name="Google Secured App", auth=auth_provider)&#10;&#10;# Add a protected tool to test authentication&#10;@mcp.tool&#10;async def get_user_info() -&gt; dict:&#10;    """Returns information about the authenticated Google user."""&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;    # The GoogleProvider stores user data in token claims&#10;    return {&#10;        "google_id": token.claims.get("sub"),&#10;        "email": token.claims.get("email"),&#10;        "name": token.claims.get("name"),&#10;        "picture": token.claims.get("picture"),&#10;        "locale": token.claims.get("locale")&#10;    }</code></pre>

### 调试校验缓存

<p v-pre>默认情况下，每个符号验证查询Google. 对于以同样方式接收重复请求的服务器，允许内存缓存以减少网络调用和空闲性：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, every token verification queries Google. For servers receiving repeated requests with the same token, enable an in-memory cache to reduce network calls and latency:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.google import GoogleProvider&#10;&#10;auth_provider = GoogleProvider(&#10;    client_id="123456789.apps.googleusercontent.com",&#10;    client_secret="GOCSPX-abc123...",&#10;    base_url="http://localhost:8000",&#10;    cache_ttl_seconds=300,&#10;    max_cache_size=10_000,&#10;)&#10;&#10;mcp = FastMCP(name="Google Secured App", auth=auth_provider)</code></pre>

<p v-pre><code>cache_ttl_seconds</code> 默认为 <code>None</code> ，该词会禁用缓存; <code>0</code> 也禁用它。 如果启用，成功的核查结果最多可在此期限内缓存，或直到象征性的过期，以先到者为准。 失败的校验没有缓存。 <code>max_cache_size</code> 默认为10,000项;设置为 <code>0</code> 禁用缓存。 任一参数的负值提高 <code>ValueError</code> . 缓存属于每个提供者实例，当服务器重新启动时会被清除。 同样的参数在 <code>GoogleTokenVerifier</code> 上直接使用时可以使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>cache_ttl_seconds</code> defaults to <code>None</code>, which disables caching; <code>0</code> also disables it. When enabled, successful verification results remain cached for at most this duration or until the token expires, whichever comes first. Failed verifications are not cached. <code>max_cache_size</code> defaults to 10,000 entries; setting it to <code>0</code> disables caching. Negative values for either parameter raise <code>ValueError</code>. The cache belongs to each provider instance and is cleared when the server restarts. The same parameters are available on <code>GoogleTokenVerifier</code> when using it directly.</p></details>

<p v-pre>选择一个适合您服务器需要多快注意到签名撤销或更改Google用户配置数据时的 TTL: 缓存结果跳过Google的端点直到条目到期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choose a TTL appropriate for how quickly your server needs to notice token revocation or changes to Google's user profile data: cached results skip Google's endpoints until the entry expires.</p></details>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到Google OAuth 认证的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by Google OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您的 Google 保护服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your Google-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle Google OAuth&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        # First-time connection will open Google login in your browser&#10;        print("✓ Authenticated with Google!")&#10;&#10;        # Test the protected tool&#10;        result = await client.call_tool("get_user_info")&#10;        user_info = result.data&#10;        print(f"Google user: {user_info['email']}")&#10;        print(f"Name: {user_info['name']}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 Google 的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to Google's authorization page</p></details>

<p v-pre>2. 与您的 Google 账户签约并批准请求权限</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Sign in with your Google account and grant the requested permissions</p></details>

<p v-pre>3. 等得到授权，你就会被回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. After authorization, you'll be redirected back</p></details>

<p v-pre>4. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The client receives the token and can make authenticated requests</p></details>

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

## 生产配置

**引入版本**　2.13.0

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.google import GoogleProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = GoogleProvider(&#10;    client_id="123456789.apps.googleusercontent.com",&#10;    client_secret="GOCSPX-abc123...",&#10;    base_url="https://your-production-domain.com",&#10;    required_scopes=["openid", "https://www.googleapis.com/auth/userinfo.email"],&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production Google App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
