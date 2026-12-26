---
title: "Discord OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Discord OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/discord.mdx) · [中文站对照](https://fastmcp.cn/integrations/discord)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Discord OAuth 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Discord OAuth</p></details>

**引入版本**　2.13.2

<p v-pre>此指南可引导您使用 Discord OAuth 来保护您的 FastMCP 服务器。 由于Discord不支持动态客户端注册，这种集成使用 OAuth 代理模式将Discord的传统 OAuth 与 MCP 的认证要求连接起来。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Discord OAuth. Since Discord doesn't support Dynamic Client Registration, this integration uses the OAuth Proxy pattern to bridge Discord's traditional OAuth with MCP's authentication requirements.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 创建应用程序的Discord 账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A Discord Account with access to create applications</p></details>

[Discord Account](https://discord.com/)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1: 创建 Discord 应用程序

<p v-pre>在 Discord 开发者门户网站上创建应用程序，以获取认证所需的证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an application in the Discord Developer Portal to get the credentials needed for authentication:</p></details>

#### 导航到 Discord 开发者门户

<p v-pre>转到Discord开发者门户网站。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to the Discord Developer Portal.</p></details>

[Discord Developer Portal](https://discord.com/developers/applications)

<p v-pre>点击"新应用程序"并给它一个名称用户会识别(例如"My FastMCP Server").</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click "New Application" and give it a name users will recognize (e.g., "My FastMCP Server").</p></details>

#### 配置 OAuth2 设置

<p v-pre>在左侧栏，点击"OAuth2".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the left sidebar, click "OAuth2".</p></details>

<p v-pre>在Redirects 部分，点击"Add Redirect"，输入您的回调 URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the Redirects section, click "Add Redirect" and enter your callback URL:</p></details>

<p v-pre>- 促进发展： <code>http://localhost:8000/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- For development: <code>http://localhost:8000/auth/callback</code></p></details>

<p v-pre>- 生产： <code>https://your-domain.com/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- For production: <code>https://your-domain.com/auth/callback</code></p></details>

**警告**

<p v-pre>重定向 URL必须精确匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。 Discord允许 <code>http://localhost</code> URL用于开发。 用于生产，使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The redirect URL must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter. Discord allows <code>http://localhost</code> URLs for development. For production, use HTTPS.</p></details>

#### 保存您的证书

<p v-pre>在同一页 OAuth2，你会发现：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the same OAuth2 page, you'll find:</p></details>

<p v-pre>- 客户端 ID: 数字字符串类似 <code>12345</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID: A numeric string like <code>12345</code></p></details>

<p v-pre>- 客户端机密：单击“重置机密”生成一个</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: Click "Reset Secret" to generate one</p></details>

**提示**

<p v-pre>安全地保存这些证书。 永远不要让他们接受版本控制。 在生产中使用环境变量或秘密管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store these credentials securely. Never commit them to version control. Use environment variables or a secrets manager in production.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>使用处理 Discord 的 OAuth 流量的 <code>DiscordProvider</code> 创建您的 FastMCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>DiscordProvider</code>, which handles Discord's OAuth flow automatically:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.discord import DiscordProvider&#10;&#10;auth_provider = DiscordProvider(&#10;    client_id="12345",      # Your Discord Application Client ID&#10;    client_secret="your-client-secret",    # Your Discord OAuth Client Secret&#10;    base_url="http://localhost:8000",      # Must match your OAuth configuration&#10;)&#10;&#10;mcp = FastMCP(name="Discord Secured App", auth=auth_provider)&#10;&#10;@mcp.tool&#10;async def get_user_info() -&gt; dict:&#10;    """Returns information about the authenticated Discord user."""&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;    return {&#10;        "discord_id": token.claims.get("sub"),&#10;        "username": token.claims.get("username"),&#10;        "avatar": token.claims.get("avatar"),&#10;    }</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到Discord OAuth 认证的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by Discord OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您 Discord 保护的服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your Discord-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        print("✓ Authenticated with Discord!")&#10;&#10;        result = await client.call_tool("get_user_info")&#10;        user_info = result.data&#10;        print(f"Discord user: {user_info['username']}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 Discord 的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to Discord's authorization page</p></details>

<p v-pre>2. 与您的Discord 账户签约并授权该应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Sign in with your Discord account and authorize the app</p></details>

<p v-pre>3. 等得到授权，你就会被回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. After authorization, you'll be redirected back</p></details>

<p v-pre>4. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The client receives the token and can make authenticated requests</p></details>

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

## 解析范围

<p v-pre>Discord OAuth 支持多个访问不同类型用户数据的范围：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discord OAuth supports several scopes for accessing different types of user data:</p></details>

<table v-pre><tbody><tr><th>适用范围</th><th>描述</th></tr><tr><td><code>identify</code></td><td>访问用户名、 假名和歧视性者( 默认)</td></tr><tr><td><code>email</code></td><td>访问用户的电子邮件地址</td></tr><tr><td><code>guilds</code></td><td>访问用户服务器列表</td></tr><tr><td><code>guilds.join</code></td><td>将用户添加到服务器的能力</td></tr></tbody></table>

<p v-pre>要求增加范围：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To request additional scopes:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.discord import DiscordProvider&#10;&#10;auth_provider = DiscordProvider(&#10;    client_id="...",&#10;    client_secret="...",&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["identify", "email"],&#10;)</code></pre>

## 生产配置

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.discord import DiscordProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;auth_provider = DiscordProvider(&#10;    client_id="12345",&#10;    client_secret=os.environ["DISCORD_CLIENT_SECRET"],&#10;    base_url="https://your-production-domain.com",&#10;&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production Discord App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
