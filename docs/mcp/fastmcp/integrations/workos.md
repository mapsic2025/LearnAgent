---
title: "WorkOS 集成"
editLink: false
prev: false
next: false
outline: 2
---

# WorkOS 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/workos.mdx) · [中文站对照](https://fastmcp.cn/integrations/workos)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>认证 FastMCP 带有 WorkOS 连接的服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authenticate FastMCP servers with WorkOS Connect</p></details>

**引入版本**　2.12.0

<p v-pre>以 WorkOS 连接认证来保障您的服务器 FastMCP 。 这种整合使用 OAuth 代理模式，通过WorkOS Connect处理认证，同时保持与 MCP 客户端的兼容性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with WorkOS Connect authentication. This integration uses the OAuth Proxy pattern to handle authentication through WorkOS Connect while maintaining compatibility with MCP clients.</p></details>

**说明**

<p v-pre>本指南涵盖WorkOS Connect应用程序。 有关带有 AuthKit 的动态客户端注册(DCR)，参见 AuthKit 集成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide covers WorkOS Connect applications. For Dynamic Client Registration (DCR) with AuthKit, see the AuthKit integration instead.</p></details>

[AuthKit 集成](/mcp/fastmcp/integrations/authkit)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 具有创建权限的 WorkOS 账户 OAuth Apps</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A WorkOS Account with access to create OAuth Apps</p></details>

[WorkOS Account](https://workos.com/)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:创建工作OS OAuth App

<p v-pre>在工作OS仪表板中创建一个 OAuth App，以获取认证所需的证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an OAuth App in your WorkOS dashboard to get the credentials needed for authentication:</p></details>

#### 创建 OAuth 应用程序

<p v-pre>在工作操作系统仪表板中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your WorkOS dashboard:</p></details>

<p v-pre>1. 导航到应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Navigate to Applications</p></details>

<p v-pre>2. 单击创建应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Click Create Application</p></details>

<p v-pre>3. 选择 OAuth 应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Select OAuth Application</p></details>

<p v-pre>4. 命名您的申请</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Name your application</p></details>

#### 获取证书

<p v-pre>在您的 OAuth 应用程序设置中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your OAuth application settings:</p></details>

<p v-pre>1. 复制客户端标识( 以 <code>client_</code> 开始)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Copy your Client ID (starts with <code>client_</code>)</p></details>

<p v-pre>2. 点击生成客户端机密并安全保存</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Click Generate Client Secret and save it securely</p></details>

<p v-pre>3. 复制您的 AuthKit 域名(例如 <code>https://your-app.authkit.app</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Copy your AuthKit Domain (e.g., <code>https://your-app.authkit.app</code>)</p></details>

#### 配置重定向 URI

<p v-pre>在Rediction URI 部分：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the Redirect URIs section:</p></details>

<p v-pre>-加： <code>http://localhost:8000/auth/callback</code> (用于发展)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Add: <code>http://localhost:8000/auth/callback</code> (for development)</p></details>

<p v-pre>- 用于生产，加入您的服务器的公开 URL + <code>/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- For production, add your server's public URL + <code>/auth/callback</code></p></details>

**警告**

<p v-pre>回调 URL必须完全匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The callback URL must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>使用 <code>WorkOSProvider</code> 创建您的 FastMCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>WorkOSProvider</code>:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.workos import WorkOSProvider&#10;&#10;# Configure WorkOS OAuth&#10;auth = WorkOSProvider(&#10;    client_id="client_YOUR_CLIENT_ID",&#10;    client_secret="YOUR_CLIENT_SECRET",&#10;    authkit_domain="https://your-app.authkit.app",&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["openid", "profile", "email"]&#10;)&#10;&#10;mcp = FastMCP("WorkOS Protected Server", auth=auth)&#10;&#10;@mcp.tool&#10;def protected_tool(message: str) -&gt; str:&#10;    """This tool requires authentication."""&#10;    return f"Authenticated user says: {message}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到WorkOS的保护 OAuth 认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by WorkOS OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以 WorkOS 保护服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your WorkOS-protected server:</p></details>

`python client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle WorkOS OAuth&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        # First-time connection will open WorkOS login in your browser&#10;        print("✓ Authenticated with WorkOS!")&#10;&#10;        # Test the protected tool&#10;        result = await client.call_tool("protected_tool", {"message": "Hello!"})&#10;        print(result)&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 WorkOS 的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to WorkOS's authorization page</p></details>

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

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.workos import WorkOSProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth = WorkOSProvider(&#10;    client_id="client_YOUR_CLIENT_ID",&#10;    client_secret="YOUR_CLIENT_SECRET",&#10;    authkit_domain="https://your-app.authkit.app",&#10;    base_url="https://your-production-domain.com",&#10;    required_scopes=["openid", "profile", "email"],&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production WorkOS App", auth=auth)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 配置选项

<p v-pre><code>ParamField path="client_id" required</code></p>

<p v-pre>WorkOS OAuth 应用程序客户端ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WorkOS OAuth application client ID</p></details>

<p v-pre><code>ParamField path="client_secret" required</code></p>

<p v-pre>WorkOS OAuth 应用程序客户端秘密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WorkOS OAuth application client secret</p></details>

<p v-pre><code>ParamField path="authkit_domain" required</code></p>

<p v-pre>您的工作OS AuthKit 域名 URL(例如 <code>https://your-app.authkit.app</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your WorkOS AuthKit domain URL (e.g., <code>https://your-app.authkit.app</code>)</p></details>

<p v-pre><code>ParamField path="base_url" required</code></p>

<p v-pre>您的 FastMCP 服务器的公开 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your FastMCP server's public URL</p></details>

<p v-pre><code>ParamField path="required_scopes" default="[]"</code></p>

<p v-pre>OAuth 瞄准镜每枚标志必须携带。 这些也是广告给客户端的，除非你设定 <code>valid_scopes</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth scopes every token must carry. These are also the scopes advertised to clients unless you set <code>valid_scopes</code>.</p></details>

<p v-pre><code>ParamField path="redirect_path" default="/auth/callback"</code></p>

<p v-pre>OAuth 回调路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth callback path</p></details>

<p v-pre><code>ParamField path="timeout_seconds" default="10"</code></p>

<p v-pre>API 请求超时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API request timeout</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
