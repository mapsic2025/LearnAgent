---
title: "AWS Cognito OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# AWS Cognito OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/aws-cognito.mdx) · [中文站对照](https://fastmcp.cn/integrations/aws-cognito)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 AWS Cognito 用户池保护 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with AWS Cognito user pools</p></details>

**引入版本**　2.12.4

<p v-pre>AWS Cognito 不支持动态客户端注册，因此这里使用 OIDC 代理衔接 Cognito 的传统 OAuth 流程与 MCP 的认证要求。每次请求都要验证 Cognito 签发的 JWT。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using AWS Cognito user pools. Since AWS Cognito doesn't support Dynamic Client Registration, this integration uses the OIDC Proxy pattern to bridge AWS Cognito's traditional OAuth with MCP's authentication requirements, and validates Cognito's JWTs on every request.</p></details>

[OIDC 代理](/mcp/fastmcp/servers/auth/oidc-proxy)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 一个 AWS 账户，访问可创建 AWS Cognito用户池</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. An AWS Account with access to create AWS Cognito user pools</p></details>

[AWS Account](https://aws.amazon.com/)

<p v-pre>2. 基本熟悉 AWS Cognito概念(用户库、应用程序客户端)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Basic familiarity with AWS Cognito concepts (user pools, app clients)</p></details>

<p v-pre>3. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:创建 AWS Cognito用户池和 App 客户端

<p v-pre>设置 AWS Cognito用户池，并设置一个应用客户端，以获取认证所需的证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set up AWS Cognito user pool with an app client to get the credentials needed for authentication:</p></details>

#### 导航到 AWS Cognito

<p v-pre>去AWS 科尼托控制台确保你进入你想要的AWS区域</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to the AWS Cognito Console and ensure you're in your desired AWS region.</p></details>

[AWS Cognito Console](https://console.aws.amazon.com/cognito/)

<p v-pre>从侧导航中选择"用户池"(点击左上方的汉堡图标，以防你看不到任何)，并点击"创建用户池"创建新的用户池。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Select "User pools" from the side navigation (click on the hamburger icon at the top left in case you don't see any), and click "Create user pool" to create a new user pool.</p></details>

#### 定义您的应用程序

<p v-pre>AWS Cognito现在提供了精简的设置经验：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AWS Cognito now provides a streamlined setup experience:</p></details>

<p v-pre>1. 应用程序类型：选择“ 传统网络应用程序”(这是 FastMCP 服务器侧认证的正确选择)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Application type: Select "Traditional web application" (this is the correct choice for FastMCP server-side authentication)</p></details>

<p v-pre>2. 命名您的应用程序：输入描述性名称(如 <code>FastMCP Server</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Name your application: Enter a descriptive name (e.g., <code>FastMCP Server</code>)</p></details>

<p v-pre>传统的网络应用程序类型自动配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The traditional web application type automatically configures:</p></details>

<p v-pre>- 服务器端认证，并有客户端机密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Server-side authentication with client secrets</p></details>

<p v-pre>- 授权码赠款流量</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authorization code grant flow</p></details>

<p v-pre>-为保密客户提供适当的安全环境</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Appropriate security settings for confidential clients</p></details>

**提示**

<p v-pre>选择"传统网络应用"，而不是SPA,Mobile应用，或者机器对机器选项。 这确保了适当的 OAuth 2.0 配置 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choose "Traditional web application" rather than SPA, Mobile app, or Machine-to-machine options. This ensures proper OAuth 2.0 configuration for FastMCP.</p></details>

#### 配置选项

<p v-pre>AWS 将引导您通过配置选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AWS will guide you through configuration options:</p></details>

<p v-pre>- 签名标识符：选择用户如何签名(电子邮件、用户名或调用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Sign-in identifiers: Choose how users will sign in (email, username, or phone)</p></details>

<p v-pre>- 需要的属性：选择您需要的任何额外的用户信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Required attributes: Select any additional user information you need</p></details>

<p v-pre>- 返回 URL: 添加您的回调 URL(例如， <code>http://localhost:8000/auth/callback</code> 用于开发)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Return URL: Add your callback URL (e.g., <code>http://localhost:8000/auth/callback</code> for development)</p></details>

**提示**

<p v-pre>简化的界面处理大多数 OAuth 安全设置，根据您的应用程序类型选择自动进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The simplified interface handles most OAuth security settings automatically based on your application type selection.</p></details>

#### 审查和创建

<p v-pre>复检您的配置并点击"创建用户池".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Review your configuration and click "Create user pool".</p></details>

<p v-pre>创作后，您将看到您的用户池细节。 保存这些重要值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After creation, you'll see your user pool details. Save these important values:</p></details>

<p v-pre>- 用户池ID(格式： <code>eu-central-1_XXXXXXXXX</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User pool ID (format: <code>eu-central-1_XXXXXXXXX</code>)</p></details>

<p v-pre>- 客户端ID(在 Q 中发现) Q 中"应用程序" Q 侧导航中的 App 客户端 Q 应用程序名称，例如， <code>FastMCP Server</code> ——"pp客户信息").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID (found under → "Applications" → "App clients" in the side navigation → \&lt;Your application name, e.g., <code>FastMCP Server</code>\&gt; → "App client information")</p></details>

<p v-pre>-客户端机密(在 ^ "应用" 下发现) ^ "App客户端"在侧导航中发现) ^"你的应用程序名称，例如 <code>FastMCP Server</code> →"App客户端信息"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret (found under → "Applications" → "App clients" in the side navigation → \&lt;Your application name, e.g., <code>FastMCP Server</code>\&gt; → "App client information")</p></details>

**提示**

<p v-pre>用户池ID和app客户端的证书是您需要的 FastMCP 配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user pool ID and app client credentials are all you need for FastMCP configuration.</p></details>

#### 配置 OAuth 设置

<p v-pre>在您的应用程序客户端设置中的"Login pages"下，您可以双倍检查并调整 OAuth 配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under "Login pages" in your app client's settings, you can double check and adjust the OAuth configuration:</p></details>

<p v-pre>- 允许召回的 URL: 添加您的服务器 URL + <code>/auth/callback</code> (例如， <code>http://localhost:8000/auth/callback</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Allowed callback URLs: Add your server URL + <code>/auth/callback</code> (e.g., <code>http://localhost:8000/auth/callback</code>)</p></details>

<p v-pre>- 允许的签名退出 URL:可选，用于登录功能</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Allowed sign-out URLs: Optional, for logout functionality</p></details>

<p v-pre>- OAuth 2.0 补助金类型：确保选择“授权码补助金”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuth 2.0 grant types: Ensure "Authorization code grant" is selected</p></details>

<p v-pre>- OpenID Connect 范围：选择适用范围，应用需要(例如， <code>openid</code> , <code>email</code> , <code>profile</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OpenID Connect scopes: Select scopes your application needs (e.g., <code>openid</code>, <code>email</code>, <code>profile</code>)</p></details>

**提示**

<p v-pre>对于本地开发，可以使用 <code>http://localhost</code> URL. 生产时必须使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For local development, you can use <code>http://localhost</code> URLs. For production, you must use HTTPS.</p></details>

#### 配置资源服务器

<p v-pre>AWS Cognitto需要资源服务器条目支持 OAuth 保护资源。 如果没有这个，信使交换会因一个 <code>invalid_grant</code> 错误而失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AWS Cognito requires a resource server entry to support OAuth with protected resources. Without this, token exchange will fail with an <code>invalid_grant</code> error.</p></details>

<p v-pre>导航到侧导航中的"Branding" → "域"，然后：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Navigate to "Branding" → "Domain" in the side navigation, then:</p></details>

<p v-pre>1. 点击“ 创建资源服务器 ”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Click "Create resource server"</p></details>

<p v-pre>2. 资源服务器名称：输入描述性名称(如 <code>My MCP Server</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Resource server name: Enter a descriptive name (e.g., <code>My MCP Server</code>)</p></details>

<p v-pre>3. 资源服务器标识符：输入您的 MCP 端点 URL，准确的按其访问方式(如 <code>http://localhost:8000/mcp</code> 用于开发，或 <code>https://your-server.com/mcp</code> 用于生产)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Resource server identifier: Enter your MCP endpoint URL exactly as it will be accessed (e.g., <code>http://localhost:8000/mcp</code> for development, or <code>https://your-server.com/mcp</code> for production)</p></details>

<p v-pre>4. 点击“ 创建资源服务器 ”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Click "Create resource server"</p></details>

**警告**

<p v-pre>资源服务器标识符必须完全匹配您的 <code>base_url + mcp_path</code> 。 对于带有 <code>base_url="http://localhost:8000"</code> 和 <code>path="/mcp"</code> 的默认配置，使用 <code>http://localhost:8000/mcp</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The resource server identifier must exactly match your <code>base_url + mcp_path</code>. For the default configuration with <code>base_url="http://localhost:8000"</code> and <code>path="/mcp"</code>, use <code>http://localhost:8000/mcp</code>.</p></details>

#### 保存您的证书

<p v-pre>设后得：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After setup, you'll have:</p></details>

<p v-pre>- 用户池 ID: 格式类似 <code>eu-central-1_XXXXXXXXX</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User Pool ID: Format like <code>eu-central-1_XXXXXXXXX</code></p></details>

<p v-pre>- 客户身份：您的应用程序的客户身份识别</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID: Your application's client identifier</p></details>

<p v-pre>- 客户端秘密：生成客户端秘密(保密)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: Generated client secret (keep secure)</p></details>

<p v-pre>- AWS区域：你的AWS Cognito用户池所在之处</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AWS Region: Where your AWS Cognito user pool is located</p></details>

**提示**

<p v-pre>安全地保存这些证书。 永远不要让他们接受版本控制。 在生产中使用环境变量或AWS 密钥管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store these credentials securely. Never commit them to version control. Use environment variables or AWS Secrets Manager in production.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>创建您的 FastMCP 使用此选项的服务器 <code>AWSCognitoProvider</code> ，它处理AWS Cognitto的JWT符号，用户自动声称：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>AWSCognitoProvider</code>, which handles AWS Cognito's JWT tokens and user claims automatically:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.aws import AWSCognitoProvider&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;# The AWSCognitoProvider handles JWT validation and user claims&#10;auth_provider = AWSCognitoProvider(&#10;    user_pool_id="eu-central-1_XXXXXXXXX",   # Your AWS Cognito user pool ID&#10;    aws_region="eu-central-1",               # AWS region (defaults to eu-central-1)&#10;    client_id="your-app-client-id",          # Your app client ID&#10;    client_secret="your-app-client-secret",  # Your app client Secret&#10;    base_url="http://localhost:8000",        # Must match your callback URL&#10;    # redirect_path="/auth/callback"         # Default value, customize if needed&#10;)&#10;&#10;mcp = FastMCP(name="AWS Cognito Secured App", auth=auth_provider)&#10;&#10;# Add a protected tool to test authentication&#10;@mcp.tool&#10;async def get_access_token_claims() -&gt; dict:&#10;    """Get the authenticated user's access token claims."""&#10;    token = get_access_token()&#10;    return {&#10;        "sub": token.claims.get("sub"),&#10;        "username": token.claims.get("username"),&#10;        "cognito:groups": token.claims.get("cognito:groups", []),&#10;    }</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到 AWS CONITO OAuth 认证的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by AWS Cognito OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您的 AWS Cognito保护服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your AWS Cognito-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle AWS Cognito OAuth&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        # First-time connection will open AWS Cognito login in your browser&#10;        print("✓ Authenticated with AWS Cognito!")&#10;&#10;        # Test the protected tool&#10;        print("Calling protected tool: get_access_token_claims")&#10;        result = await client.call_tool("get_access_token_claims")&#10;        user_data = result.data&#10;        print("Available access token claims:")&#10;        print(f"- sub: {user_data.get('sub', 'N/A')}")&#10;        print(f"- username: {user_data.get('username', 'N/A')}")&#10;        print(f"- cognito:groups: {user_data.get('cognito:groups', [])}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 AWS 的 UI 登录页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to AWS Cognito's hosted UI login page</p></details>

<p v-pre>2. 注册( 或注册) 后，会被重新定向到您的 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. After you sign in (or sign up), you'll be redirected back to your MCP server</p></details>

<p v-pre>3. 客户端收到 JWT 令牌，并可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. The client receives the JWT token and can make authenticated requests</p></details>

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

## 生产配置

**引入版本**　2.13.0

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.aws import AWSCognitoProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = AWSCognitoProvider(&#10;    user_pool_id="eu-central-1_XXXXXXXXX",&#10;    aws_region="eu-central-1",&#10;    client_id="your-app-client-id",&#10;    client_secret="your-app-client-secret",&#10;    base_url="https://your-production-domain.com",&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production AWS Cognito App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 特征

### JWT 托肯验证

<p v-pre>AWS Cognito提供者验证它收到的每个符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The AWS Cognito provider validates every token it receives:</p></details>

<p v-pre>- 签名验证：对照AWS Cognitto的公钥验证器号(JWKS)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Signature Verification: Validates tokens against AWS Cognito's public keys (JWKS)</p></details>

<p v-pre>- 过期检查：自动拒绝过期的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Expiration Checking: Automatically rejects expired tokens</p></details>

<p v-pre>- 发行者验证：确保符号来自您特定的 AWS Cognito用户库，无论是其原始还是更新的发行者</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Issuer Validation: Ensures tokens come from your specific AWS Cognito user pool, on either its original or its updated issuer</p></details>

[updated issuer](https://docs.aws.amazon.com/cognito/latest/developerguide/federation-endpoints.html#user-pool-oidc-issuer)

<p v-pre>- 客户端验证：确保该符号的 <code>client_id</code> 主张与您的应用客户端匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Validation: Ensures the token's <code>client_id</code> claim matches your app client</p></details>

<p v-pre>- 范围执行：验证所要求的 OAuth 范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Scope Enforcement: Verifies required OAuth scopes are present</p></details>

### 用户索偿和分组

<p v-pre>提供商披露了科涅托访问符的三项诉求 <code>token.claims</code> : <code>sub</code> , <code>username</code> , <code>cognito:groups</code> . 其他索赔要求被撤销。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider exposes three claims from the Cognito access token on <code>token.claims</code>: <code>sub</code>, <code>username</code>, and <code>cognito:groups</code>. Other claims are dropped.</p></details>

<p v-pre>将工具限制在Cognitto组成员，使用 <code>require_roles</code> 并带有一个提取器，其内容如下： <code>cognito:groups</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To restrict a tool to members of a Cognito group, use <code>require_roles</code> with an extractor that reads <code>cognito:groups</code>:</p></details>

[授权](/mcp/fastmcp/servers/authorization)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_roles&#10;from fastmcp.server.auth.providers.aws import AWSCognitoProvider&#10;&#10;auth_provider = AWSCognitoProvider(&#10;    user_pool_id="eu-central-1_XXXXXXXXX",&#10;    aws_region="eu-central-1",&#10;    client_id="your-app-client-id",&#10;    client_secret="your-app-client-secret",&#10;    base_url="http://localhost:8000",&#10;)&#10;&#10;mcp = FastMCP(name="AWS Cognito Secured App", auth=auth_provider)&#10;&#10;&#10;def cognito_groups(claims: dict) -&gt; list[str]:&#10;    return claims["cognito:groups"]&#10;&#10;&#10;@mcp.tool(auth=require_roles("admin", extract=cognito_groups))&#10;async def admin_only_tool() -&gt; str:&#10;    """A tool only available to members of the admin group."""&#10;    return "Admin access granted!"</code></pre>

### 特性

<p v-pre>由于Cognitto处理登录，其用户池特性在应用时没有改变 FastMCP 侧：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because Cognito handles sign-in, its user pool features apply without changes on the FastMCP side:</p></details>

<p v-pre>- 单一签名(SSO):与公司身份提供者联合</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Single Sign-On (SSO): Federate with corporate identity providers</p></details>

<p v-pre>-多功能认证(MFA):使用AWS Cognito内置的MFA</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Multi-Factor Authentication (MFA): Use AWS Cognito's built-in MFA</p></details>

<p v-pre>- 用户组：关于Cognitto组的门工具，如上所示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- User Groups: Gate tools on Cognito groups, as shown above</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
