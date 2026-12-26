---
title: "Auth0 OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Auth0 OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/auth0.mdx) · [中文站对照](https://fastmcp.cn/integrations/auth0)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>以 Auth0 OAuth 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Auth0 OAuth</p></details>

**引入版本**　2.12.4

<p v-pre>FastMCP 支持两个Auth0集成路径：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP supports two Auth0 integration paths:</p></details>

<p v-pre>- Auth for MCP — Auth0 hands OAuth , DCR，和 CIMD; FastMCP 验证器号 ( <code>Auth0MCPProvider</code> ). 使用此功能为 MCP - 本地客户端和 Auth0 的 Auth 用于 MCP 设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Auth for MCP — Auth0 handles OAuth, DCR, and CIMD; FastMCP validates tokens (<code>Auth0MCPProvider</code>). Use this for MCP-native clients and Auth0's Auth for MCP setup.</p></details>

[Auth for MCP](https://auth0.com/ai/docs/mcp/intro/overview)

<p v-pre>- OIDC代理—— FastMCP 代理 OAuth 具有固定申请资格( <code>Auth0Provider</code> ). 当您手动管理 Auth0 应用程序时使用此功能，并且不需要租户级的 DCR。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OIDC Proxy — FastMCP proxies OAuth with fixed application credentials (<code>Auth0Provider</code>). Use this when you manage an Auth0 application manually and do not need tenant-level DCR.</p></details>

## Auth for MCP (DCR) (中文(简体) ).

**引入版本**　4.0.0

<p v-pre>此路径使用远程 OAuth 模式。 Auth0 充当授权服务器; FastMCP 是资源服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This path uses the Remote OAuth pattern. Auth0 acts as the authorization server; FastMCP is the resource server.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

### 前提条件

<p v-pre>1. Auth0 与 Auth 的账户 MCP 启用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. An Auth0 account with Auth for MCP enabled</p></details>

[Auth0 account](https://auth0.com/)

<p v-pre>2. 启用资源参数兼容性配置文件( 设置 ~ 高级)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Resource Parameter Compatibility Profile enabled (Settings → Advanced)</p></details>

<p v-pre>3. 您的 FastMCP 服务器 URL( 开发中使用 <code>http://127.0.0.1:8000</code> ——不是 <code>localhost</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your FastMCP server URL (use <code>http://127.0.0.1:8000</code> in development — not <code>localhost</code>)</p></details>

<p v-pre>见Auth0对租户设置的快速启动授权(API标识，域级连接，CIMD批准).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Auth0's authorization quickstart for tenant setup (API identifier, domain-level connections, CIMD approval).</p></details>

[authorization quickstart](https://auth0.com/ai/docs/mcp/get-started/authorization-for-your-mcp-server)

### 步骤1:创建 Auth0 API

<p v-pre>创建一个标识为您的 MCP 资源URL的API(资源服务器)，例如 <code>http://127.0.0.1:8000/mcp</code> . 使用 <code>RS256</code> 签名和 <code>rfc9068_profile_authz</code> 符符方言，如果需要 <code>permissions</code> 在符符符上主张。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an API (Resource Server) whose identifier is your MCP resource URL, for example <code>http://127.0.0.1:8000/mcp</code>. Use <code>RS256</code> signing and the <code>rfc9068_profile_authz</code> token dialect if you need <code>permissions</code> claims on tokens.</p></details>

<p v-pre>当服务器启动时，它记录它验证的准确 <code>aud</code> 值——你的API标识符必须匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the server starts, it logs the exact <code>aud</code> value it validates — your API identifier must match.</p></details>

### 步骤2: FastMCP 配置

`python server_mcp.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0MCPProvider&#10;&#10;auth_provider = Auth0MCPProvider(&#10;    config_url="https://YOUR_TENANT.auth0.com/.well-known/openid-configuration",&#10;    base_url="http://127.0.0.1:8000",&#10;)&#10;&#10;mcp = FastMCP(name="Auth0 MCP Server", auth=auth_provider)</code></pre>

<p v-pre>要求 <code>client_id</code> 或 <code>client_secret</code> 在 FastMCP 边上—— MCP 客户端直接在Auth0注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No <code>client_id</code> or <code>client_secret</code> is required on the FastMCP side — MCP clients register with Auth0 directly.</p></details>

### 测试

<p v-pre>见 <code>examples/auth/auth0_mcp/</code> 一个可运行的服务器和DCR客户端。 设定 <code>AUTH0_CONFIG_URL</code> 在启动服务器前，将您租户的 OIDC 发现 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See <code>examples/auth/auth0_mcp/</code> for a runnable server and DCR client. Set <code>AUTH0_CONFIG_URL</code> to your tenant's OIDC discovery URL before starting the server.</p></details>

## OIDC 代理( 固定的证书)

<p v-pre>此集成使用OIDC代理模式，当您使用一个固定的 Auth0 应用程序而不是租户级的 DCR 时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This integration uses the OIDC Proxy pattern when you use a fixed Auth0 application instead of tenant-level DCR.</p></details>

[OIDC 代理](/mcp/fastmcp/servers/auth/oidc-proxy)

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 访问创建应用程序的 Auth0 账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. An Auth0 Account with access to create Applications</p></details>

[Auth0 Account](https://auth0.com/)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:创建 Auth0 应用程序

<p v-pre>在 Auth0 设置中创建应用程序以获取认证所需的证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an Application in your Auth0 settings to get the credentials needed for authentication:</p></details>

#### 导航到应用程序

<p v-pre>转到您的 Auth0 账户中的应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to Applications → Applications in your Auth0 account.</p></details>

<p v-pre>点击"+创建应用程序"创建新应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click "+ Create Application" to create a new application.</p></details>

#### 创建您的应用程序

<p v-pre>- 名称：选择一个用户会识别的名称(例如“我的 FastMCP 服务器”)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Name: Choose a name users will recognize (e.g., "My FastMCP Server")</p></details>

<p v-pre>- 选择应用程序类型：选择“ 单一网页网络应用程序”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Choose an application type: Choose "Single Page Web Applications"</p></details>

<p v-pre>- 点击创建以创建应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click Create to create the application</p></details>

#### 配置您的应用程序

<p v-pre>选择您的应用程序的“ 设置” 标签，然后找到“ 应用 URIs” 部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Select the "Settings" tab for your application, then find the "Application URIs" section.</p></details>

<p v-pre>- 允许召回 URL:您的服务器 URL + <code>/auth/callback</code> (例如， <code>http://localhost:8000/auth/callback</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Allowed Callback URLs: Your server URL + <code>/auth/callback</code> (e.g., <code>http://localhost:8000/auth/callback</code>)</p></details>

<p v-pre>- 单击保存以保存您的更改</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click Save to save your changes</p></details>

**警告**

<p v-pre>回调 URL必须完全匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The callback URL must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter.</p></details>

**提示**

<p v-pre>如果您想要使用自定义的回调路径(如 <code>/auth/auth0/callback</code> )，请在配置 Auth0 应用程序设置和 <code>redirect_path</code> 参数时，确定设置相同的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you want to use a custom callback path (e.g., <code>/auth/auth0/callback</code>), make sure to set the same path in both your Auth0 Application settings and the <code>redirect_path</code> parameter when configuring the Auth0Provider.</p></details>

#### 保存您的证书

<p v-pre>创建了该应用程序后，在"基本信息"栏目中你会看到：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After creating the app, in the "Basic Information" section you'll see:</p></details>

<p v-pre>- 客户身份：类似 <code>tv2ObNgaZAWWhhycr7Bz1LU2mxlnsmsB</code> 的公开识别码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID: A public identifier like <code>tv2ObNgaZAWWhhycr7Bz1LU2mxlnsmsB</code></p></details>

<p v-pre>- 客户端秘密：一个应当始终安全存储的私人隐藏值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: A private hidden value that should always be stored securely</p></details>

**提示**

<p v-pre>安全地保存这些证书。 永远不要让他们接受版本控制。 在生产中使用环境变量或秘密管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store these credentials securely. Never commit them to version control. Use environment variables or a secrets manager in production.</p></details>

#### 选择您的观众

<p v-pre>转到您的 Auth0 账户中的应用程序 – API。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to Applications → APIs in your Auth0 account.</p></details>

<p v-pre>- 找到您要用于您的应用程序的 API</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Find the API that you want to use for your application</p></details>

<p v-pre>- API 观众：唯一识别 API 的 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- API Audience: A URL that uniquely identifies the API</p></details>

**提示**

<p v-pre>将观众与以上证书并存; <code>Auth0Provider</code> 需要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store the audience alongside the credentials above; <code>Auth0Provider</code> needs it.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>使用 <code>Auth0Provider</code> 创建您的 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>Auth0Provider</code>.</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0Provider&#10;&#10;# The Auth0Provider utilizes Auth0 OIDC configuration&#10;auth_provider = Auth0Provider(&#10;    config_url="https://.../.well-known/openid-configuration",  # Your Auth0 configuration URL&#10;    client_id="tv2ObNgaZAWWhhycr7Bz1LU2mxlnsmsB",               # Your Auth0 application Client ID&#10;    client_secret="vPYqbjemq...",                               # Your Auth0 application Client Secret&#10;    audience="https://...",                                     # Your Auth0 API audience&#10;    base_url="http://localhost:8000",                           # Must match your application configuration&#10;    # redirect_path="/auth/callback"                            # Default value, customize if needed&#10;)&#10;&#10;mcp = FastMCP(name="Auth0 Secured App", auth=auth_provider)&#10;&#10;# Add a protected tool to test authentication&#10;@mcp.tool&#10;async def get_token_info() -&gt; dict:&#10;    """Returns information about the Auth0 token."""&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;&#10;    return {&#10;        "issuer": token.claims.get("iss"),&#10;        "audience": token.claims.get("aud"),&#10;        "scope": token.claims.get("scope")&#10;    }</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到 Auth0 认证的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by Auth0 authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，用您的 Auth0 保护服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your Auth0-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle Auth0 OAuth flows&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        # First-time connection will open Auth0 login in your browser&#10;        print("✓ Authenticated with Auth0!")&#10;&#10;        # Test the protected tool&#10;        result = await client.call_tool("get_token_info")&#10;        token_info = result.data&#10;        print(f"Auth0 audience: {token_info['audience']}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 Auth0 的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to Auth0's authorization page</p></details>

<p v-pre>2. 等您授权了应用软件，您就会被回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. After you authorize the app, you'll be redirected back</p></details>

<p v-pre>3. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. The client receives the token and can make authenticated requests</p></details>

## 生产配置

**引入版本**　2.13.0

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.auth0 import Auth0Provider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = Auth0Provider(&#10;    config_url="https://.../.well-known/openid-configuration",&#10;    client_id="tv2ObNgaZAWWhhycr7Bz1LU2mxlnsmsB",&#10;    client_secret="vPYqbjemq...",&#10;    audience="https://...",&#10;    base_url="https://your-production-domain.com",&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production Auth0 App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
