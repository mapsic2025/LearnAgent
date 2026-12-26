---
title: "Hugging Face OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Hugging Face OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/huggingface.mdx) · [中文站对照](https://fastmcp.cn/integrations/huggingface)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>以 Hugging Face 保护您的服务器 FastMCP OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Hugging Face OAuth</p></details>

**引入版本**　3.4.3

<p v-pre>此指南可引导您使用 Hugging Face OAuth 来保障您的 FastMCP 服务器的安全。 <code>HuggingFaceProvider</code> 使用 FastMCP 的 OAuth 配有Hugging Face的代理图案 OAuth 和 OpenID Connect 端点。 它与人工创建的机密应用程序，公共的PKCE应用程序，以及客户端ID元数据文档(CIMD)合作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Hugging Face OAuth. The <code>HuggingFaceProvider</code> uses FastMCP's OAuth Proxy pattern with Hugging Face's OAuth and OpenID Connect endpoints. It works with manually created confidential apps, public PKCE apps, and Client ID Metadata Documents (CIMD).</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

<p v-pre>当将您的 MCP 服务器部署到 Hugging Face Spaces 时，Spaces可以为您创建和管理 OAuth 应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When deploying your MCP server to Hugging Face Spaces, Spaces can create and manage the OAuth app for you.</p></details>

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 拥有创建权限的 Hugging Face 账户 OAuth apps</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A Hugging Face account with access to create OAuth apps</p></details>

[Hugging Face account](https://huggingface.co/join)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:创建一个拥抱面 OAuth 应用

<p v-pre>从您的 Hugging Face 应用程序设置创建一个 OAuth 应用程序。 详情参见Hugging Face's OAuth 文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an OAuth app from your Hugging Face application settings. For details, see Hugging Face's OAuth documentation.</p></details>

[Hugging Face application settings](https://huggingface.co/settings/applications/new) · [OAuth documentation](https://huggingface.co/docs/hub/oauth)

#### 创建 OAuth 应用程序

<p v-pre>转到您的 Hugging Face 应用程序设置并创建新的 OAuth 应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to your Hugging Face application settings and create a new OAuth application.</p></details>

[Hugging Face application settings](https://huggingface.co/settings/applications/new)

<p v-pre>选择用户会识别的名称，然后配置您 FastMCP 服务器的重定向 URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Choose a name users will recognize, then configure the redirect URL for your FastMCP server:</p></details>

<p v-pre>- 发展： <code>http://localhost:8000/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development: <code>http://localhost:8000/auth/callback</code></p></details>

<p v-pre>- 生产： <code>https://your-domain.com/auth/callback</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Production: <code>https://your-domain.com/auth/callback</code></p></details>

**警告**

<p v-pre>重定向 URL必须精确匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。 用于生产，使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The redirect URL must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter. For production, use HTTPS.</p></details>

#### 保存您的证书

<p v-pre>创建应用程序后，请保存：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After creating the app, save:</p></details>

<p v-pre>-客户端ID:您的拥抱脸的公开标识 OAuth app</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client ID: The public identifier for your Hugging Face OAuth app</p></details>

<p v-pre>- 客户端秘密：应用程序秘密，如果你创建了机密应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: The app secret, if you created a confidential app</p></details>

**提示**

<p v-pre>安全地存储客户信息 永远不要承诺给版本控制。 在生产中使用环境变量或秘密管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store the client secret securely. Never commit it to version control. Use environment variables or a secrets manager in production.</p></details>

### 第2步：配置 FastMCP

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;&#10;# The HuggingFaceProvider handles Hugging Face's opaque OAuth access tokens&#10;# and stores user data in token claims.&#10;auth_provider = HuggingFaceProvider(&#10;    client_id="your-huggingface-client-id",        # Your Hugging Face OAuth app client ID&#10;    client_secret="your-huggingface-client-secret", # Your Hugging Face OAuth app client secret&#10;    base_url="http://localhost:8000",              # Must match your OAuth configuration&#10;    required_scopes=["openid", "profile"],         # Default value&#10;    # redirect_path="/auth/callback"               # Default value, customize if needed&#10;)&#10;&#10;mcp = FastMCP(name="Hugging Face Secured App", auth=auth_provider)&#10;&#10;&#10;# Add a protected tool to test authentication&#10;@mcp.tool&#10;async def get_user_info() -&gt; dict:&#10;    """Returns information about the authenticated Hugging Face user."""&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;    return {&#10;        "subject": token.claims.get("sub"),&#10;        "username": token.claims.get("preferred_username"),&#10;        "profile": token.claims.get("profile"),&#10;    }</code></pre>

## 公共 OAuth 应用程序、DCR和CIMD

<p v-pre>拥抱面部支持公共 OAuth 应用程序(没有客户端秘密). 公共应用中，省略 <code>client_secret</code> 并提供一个 <code>jwt_signing_key</code> ，因此 FastMCP 可以自己签署代理代币：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hugging Face supports public OAuth apps (no client secret). For public apps, omit <code>client_secret</code> and provide a <code>jwt_signing_key</code> so FastMCP can sign its own proxy tokens:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;&#10;auth_provider = HuggingFaceProvider(&#10;    client_id="your-public-huggingface-client-id",&#10;    base_url="http://localhost:8000",&#10;    jwt_signing_key="replace-with-a-secure-secret",&#10;)</code></pre>

<p v-pre>MCP 客户端可以使用动态客户端注册与您的 FastMCP 服务器。 <code>HuggingFaceProvider</code> 继承了 FastMCP 的 OAuth 代理行为，它处理本地客户端注册，并使用您配置的Hugging Face OAuth app将授权转发给Hugging Face. 换句话说， MCP 客户端注册使用 FastMCP ，而 FastMCP 则使用你的"拥抱面" <code>client_id</code> 和可选的 <code>client_secret</code> 来进行上游 OAuth 流量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP clients can use Dynamic Client Registration with your FastMCP server. The <code>HuggingFaceProvider</code> inherits FastMCP's OAuth Proxy behavior, which handles client registration locally and forwards authorization to Hugging Face using your configured Hugging Face OAuth app. In other words, MCP clients register with FastMCP, while FastMCP uses your Hugging Face <code>client_id</code> and optional <code>client_secret</code> for the upstream OAuth flow.</p></details>

<p v-pre>您也可以使用客户端ID元数据文档 URL作为 <code>client_id</code> 当您的客户端元数据在稳定的 HTTPS URL 中主机时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also use a Client ID Metadata Document URL as the <code>client_id</code> when your client metadata is hosted at a stable HTTPS URL:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;&#10;auth_provider = HuggingFaceProvider(&#10;    client_id="https://your-client.example/.well-known/oauth-cimd",&#10;    base_url="http://localhost:8000",&#10;    jwt_signing_key="replace-with-a-secure-secret",&#10;)</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的服务器，以 HTTP 传输：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your server with HTTP transport:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并保护着 Hugging Face OAuth 认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by Hugging Face OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您的 Hugging 面部保护服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your Hugging Face-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>import asyncio&#10;from fastmcp import Client&#10;&#10;&#10;async def main():&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        result = await client.call_tool("get_user_info")&#10;        print(result)&#10;&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 Hugging Face 的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to Hugging Face's authorization page</p></details>

<p v-pre>2. 与您的 Hugging Face 账户签约并批准请求的权限</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Sign in with your Hugging Face account and grant the requested permissions</p></details>

<p v-pre>3. 等得到授权，你就会被回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. After authorization, you'll be redirected back</p></details>

<p v-pre>4. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The client receives the token and can make authenticated requests</p></details>

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

## 拖动面部空间

<p v-pre>在部署到Hugging Face Spaces时，Spaces可以为你创建和管理 OAuth 应用程序。 将 OAuth 元数据添加到您的空间读取器中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When deploying to Hugging Face Spaces, Spaces can create and manage the OAuth app for you. Add OAuth metadata to your Space README:</p></details>

[Hugging Face Spaces](https://huggingface.co/docs/hub/spaces-oauth)

`yaml`

<pre v-pre><code>---&#10;title: FastMCP Hugging Face OAuth&#10;sdk: docker&#10;hf_oauth: true&#10;hf_oauth_expiration_minutes: 480&#10;hf_oauth_scopes:&#10;  - email&#10;  - inference-api&#10;---</code></pre>

<p v-pre>空间提供 <code>OAUTH_CLIENT_ID</code> , <code>OAUTH_CLIENT_SECRET</code> , <code>OAUTH_SCOPES</code> , <code>OPENID_PROVIDER_URL</code> ，和 <code>SPACE_HOST</code> 环境变量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Spaces provide <code>OAUTH_CLIENT_ID</code>, <code>OAUTH_CLIENT_SECRET</code>, <code>OAUTH_SCOPES</code>, <code>OPENID_PROVIDER_URL</code>, and <code>SPACE_HOST</code> environment variables:</p></details>

`python`

<pre v-pre><code>import os&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;from fastmcp.utilities.auth import parse_scopes&#10;&#10;base_url = f"https://{os.environ['SPACE_HOST']}"&#10;&#10;auth_provider = HuggingFaceProvider(&#10;    client_id=os.environ["OAUTH_CLIENT_ID"],&#10;    client_secret=os.environ["OAUTH_CLIENT_SECRET"],&#10;    base_url=base_url,&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    required_scopes=parse_scopes(os.environ.get("OAUTH_SCOPES")) or ["openid", "profile"],&#10;)&#10;&#10;mcp = FastMCP(name="Hugging Face Space App", auth=auth_provider)</code></pre>

<p v-pre>设定 <code>JWT_SIGNING_KEY</code> 为一个空间秘密。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>JWT_SIGNING_KEY</code> as a Space secret.</p></details>

## 拖动面部瞄准镜

<p v-pre>默认范围为 <code>openid</code> 和 <code>profile</code> . 当工具需要Hub能力时，添加更多范围：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default scopes are <code>openid</code> and <code>profile</code>. Add more scopes when your tools need Hub capabilities:</p></details>

<table v-pre><tbody><tr><th>适用范围</th><th>描述</th></tr><tr><td><code>email</code></td><td>访问用户的电子邮件地址</td></tr><tr><td><code>read-billing</code></td><td>了解用户是否设置了付费方法</td></tr><tr><td><code>read-repos</code></td><td>读取用户的个人寄存器</td></tr><tr><td><code>gated-repos</code></td><td>读取用户可访问的公用门库</td></tr><tr><td><code>contribute-repos</code></td><td>创建寄存器和访问应用程序创建寄存器</td></tr><tr><td><code>write-repos</code></td><td>读写用户的个人寄存器</td></tr><tr><td><code>manage-repos</code></td><td>全部存储器访问，包括创建和删除</td></tr><tr><td><code>read-collections</code></td><td>阅读用户的个人收藏</td></tr><tr><td><code>write-collections</code></td><td>读写用户的个人收藏，包括收藏创建和删除</td></tr><tr><td><code>inference-api</code></td><td>使用 Hugging 面部推论提供者作为用户</td></tr><tr><td><code>jobs</code></td><td>运行套装面部工作</td></tr><tr><td><code>webhooks</code></td><td>管理网络呼号</td></tr><tr><td><code>write-discussions</code></td><td>开放讨论和吸引请求，并与讨论互动</td></tr></tbody></table>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;&#10;auth_provider = HuggingFaceProvider(&#10;    client_id="your-huggingface-client-id",&#10;    client_secret="your-huggingface-client-secret",&#10;    base_url="https://your-domain.com",&#10;    required_scopes=["openid", "profile", "inference-api", "jobs"],&#10;)</code></pre>

<p v-pre>对于组织资源，使用Hugging Face的正常 OAuth 组织赠款流。 需要特定组织时，通过Hugging Face的 <code>orgIds</code> 授权参数。 值是Hugging Face用户信息回复中来自 <code>organizations.sub</code> 字段的组织ID:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For organization resources, use Hugging Face's normal OAuth organization grant flow. If you need a specific organization, pass Hugging Face's <code>orgIds</code> authorization parameter. The value is the organization ID from the <code>organizations.sub</code> field in the Hugging Face userinfo response:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;&#10;auth_provider = HuggingFaceProvider(&#10;    client_id="your-huggingface-client-id",&#10;    client_secret="your-huggingface-client-secret",&#10;    base_url="https://your-domain.com",&#10;    extra_authorize_params={"orgIds": "your-org-id"},&#10;)</code></pre>

## 生产配置

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from cryptography.fernet import Fernet&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = HuggingFaceProvider(&#10;    client_id="your-huggingface-client-id",&#10;    client_secret=os.environ["HUGGINGFACE_CLIENT_SECRET"],&#10;    base_url="https://your-production-domain.com",&#10;    required_scopes=["openid", "profile", "email"],&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production Hugging Face App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
