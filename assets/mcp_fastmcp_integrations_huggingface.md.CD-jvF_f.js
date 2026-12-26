import{_ as t,o as a,c as o,a2 as r}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"Hugging Face OAuth 集成","description":"","frontmatter":{"title":"Hugging Face OAuth 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/huggingface.md","filePath":"mcp/fastmcp/integrations/huggingface.md"}'),n={name:"mcp/fastmcp/integrations/huggingface.md"};function s(c,e,i,u,p,d){return a(),o("div",null,[...e[0]||(e[0]=[r(`<h1 id="hugging-face-oauth-集成" tabindex="-1">Hugging Face OAuth 集成 <a class="header-anchor" href="#hugging-face-oauth-集成" aria-label="Permalink to &quot;Hugging Face OAuth 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/huggingface.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/huggingface" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>以 Hugging Face 保护您的服务器 FastMCP OAuth</p><details class="mcp-en"><summary>英文对照</summary><p>Secure your FastMCP server with Hugging Face OAuth</p></details><p><strong>引入版本</strong>　3.4.3</p><p>此指南可引导您使用 Hugging Face OAuth 来保障您的 FastMCP 服务器的安全。 <code>HuggingFaceProvider</code> 使用 FastMCP 的 OAuth 配有Hugging Face的代理图案 OAuth 和 OpenID Connect 端点。 它与人工创建的机密应用程序，公共的PKCE应用程序，以及客户端ID元数据文档(CIMD)合作。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Hugging Face OAuth. The <code>HuggingFaceProvider</code> uses FastMCP&#39;s OAuth Proxy pattern with Hugging Face&#39;s OAuth and OpenID Connect endpoints. It works with manually created confidential apps, public PKCE apps, and Client ID Metadata Documents (CIMD).</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><p>当将您的 MCP 服务器部署到 Hugging Face Spaces 时，Spaces可以为您创建和管理 OAuth 应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>When deploying your MCP server to Hugging Face Spaces, Spaces can create and manage the OAuth app for you.</p></details><h2 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to &quot;配置&quot;">​</a></h2><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>在开始之前，你需要：</p><details class="mcp-en"><summary>英文对照</summary><p>Before you begin, you will need:</p></details><p>1. 拥有创建权限的 Hugging Face 账户 OAuth apps</p><details class="mcp-en"><summary>英文对照</summary><p>1. A Hugging Face account with access to create OAuth apps</p></details><p><a href="https://huggingface.co/join" target="_blank" rel="noreferrer">Hugging Face account</a></p><p>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>2. Your FastMCP server&#39;s URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details><h3 id="步骤1-创建一个拥抱面-oauth-应用" tabindex="-1">步骤1:创建一个拥抱面 OAuth 应用 <a class="header-anchor" href="#步骤1-创建一个拥抱面-oauth-应用" aria-label="Permalink to &quot;步骤1:创建一个拥抱面 OAuth 应用&quot;">​</a></h3><p>从您的 Hugging Face 应用程序设置创建一个 OAuth 应用程序。 详情参见Hugging Face&#39;s OAuth 文件。</p><details class="mcp-en"><summary>英文对照</summary><p>Create an OAuth app from your Hugging Face application settings. For details, see Hugging Face&#39;s OAuth documentation.</p></details><p><a href="https://huggingface.co/settings/applications/new" target="_blank" rel="noreferrer">Hugging Face application settings</a> · <a href="https://huggingface.co/docs/hub/oauth" target="_blank" rel="noreferrer">OAuth documentation</a></p><h4 id="创建-oauth-应用程序" tabindex="-1">创建 OAuth 应用程序 <a class="header-anchor" href="#创建-oauth-应用程序" aria-label="Permalink to &quot;创建 OAuth 应用程序&quot;">​</a></h4><p>转到您的 Hugging Face 应用程序设置并创建新的 OAuth 应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>Go to your Hugging Face application settings and create a new OAuth application.</p></details><p><a href="https://huggingface.co/settings/applications/new" target="_blank" rel="noreferrer">Hugging Face application settings</a></p><p>选择用户会识别的名称，然后配置您 FastMCP 服务器的重定向 URL:</p><details class="mcp-en"><summary>英文对照</summary><p>Choose a name users will recognize, then configure the redirect URL for your FastMCP server:</p></details><p>- 发展： <code>http://localhost:8000/auth/callback</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Development: <code>http://localhost:8000/auth/callback</code></p></details><p>- 生产： <code>https://your-domain.com/auth/callback</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Production: <code>https://your-domain.com/auth/callback</code></p></details><p><strong>警告</strong></p><p>重定向 URL必须精确匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。 用于生产，使用HTTPS.</p><details class="mcp-en"><summary>英文对照</summary><p>The redirect URL must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter. For production, use HTTPS.</p></details><h4 id="保存您的证书" tabindex="-1">保存您的证书 <a class="header-anchor" href="#保存您的证书" aria-label="Permalink to &quot;保存您的证书&quot;">​</a></h4><p>创建应用程序后，请保存：</p><details class="mcp-en"><summary>英文对照</summary><p>After creating the app, save:</p></details><p>-客户端ID:您的拥抱脸的公开标识 OAuth app</p><details class="mcp-en"><summary>英文对照</summary><p>- Client ID: The public identifier for your Hugging Face OAuth app</p></details><p>- 客户端秘密：应用程序秘密，如果你创建了机密应用程序</p><details class="mcp-en"><summary>英文对照</summary><p>- Client Secret: The app secret, if you created a confidential app</p></details><p><strong>提示</strong></p><p>安全地存储客户信息 永远不要承诺给版本控制。 在生产中使用环境变量或秘密管理器。</p><details class="mcp-en"><summary>英文对照</summary><p>Store the client secret securely. Never commit it to version control. Use environment variables or a secrets manager in production.</p></details><h3 id="第2步-配置-fastmcp" tabindex="-1">第2步：配置 FastMCP <a class="header-anchor" href="#第2步-配置-fastmcp" aria-label="Permalink to &quot;第2步：配置 FastMCP&quot;">​</a></h3><p><code>python server.py</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider

# The HuggingFaceProvider handles Hugging Face&#39;s opaque OAuth access tokens
# and stores user data in token claims.
auth_provider = HuggingFaceProvider(
    client_id=&quot;your-huggingface-client-id&quot;,        # Your Hugging Face OAuth app client ID
    client_secret=&quot;your-huggingface-client-secret&quot;, # Your Hugging Face OAuth app client secret
    base_url=&quot;http://localhost:8000&quot;,              # Must match your OAuth configuration
    required_scopes=[&quot;openid&quot;, &quot;profile&quot;],         # Default value
    # redirect_path=&quot;/auth/callback&quot;               # Default value, customize if needed
)

mcp = FastMCP(name=&quot;Hugging Face Secured App&quot;, auth=auth_provider)


# Add a protected tool to test authentication
@mcp.tool
async def get_user_info() -&gt; dict:
    &quot;&quot;&quot;Returns information about the authenticated Hugging Face user.&quot;&quot;&quot;
    from fastmcp.server.dependencies import get_access_token

    token = get_access_token()
    return {
        &quot;subject&quot;: token.claims.get(&quot;sub&quot;),
        &quot;username&quot;: token.claims.get(&quot;preferred_username&quot;),
        &quot;profile&quot;: token.claims.get(&quot;profile&quot;),
    }</code></pre><h2 id="公共-oauth-应用程序、dcr和cimd" tabindex="-1">公共 OAuth 应用程序、DCR和CIMD <a class="header-anchor" href="#公共-oauth-应用程序、dcr和cimd" aria-label="Permalink to &quot;公共 OAuth 应用程序、DCR和CIMD&quot;">​</a></h2><p>拥抱面部支持公共 OAuth 应用程序(没有客户端秘密). 公共应用中，省略 <code>client_secret</code> 并提供一个 <code>jwt_signing_key</code> ，因此 FastMCP 可以自己签署代理代币：</p><details class="mcp-en"><summary>英文对照</summary><p>Hugging Face supports public OAuth apps (no client secret). For public apps, omit <code>client_secret</code> and provide a <code>jwt_signing_key</code> so FastMCP can sign its own proxy tokens:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider

auth_provider = HuggingFaceProvider(
    client_id=&quot;your-public-huggingface-client-id&quot;,
    base_url=&quot;http://localhost:8000&quot;,
    jwt_signing_key=&quot;replace-with-a-secure-secret&quot;,
)</code></pre><p>MCP 客户端可以使用动态客户端注册与您的 FastMCP 服务器。 <code>HuggingFaceProvider</code> 继承了 FastMCP 的 OAuth 代理行为，它处理本地客户端注册，并使用您配置的Hugging Face OAuth app将授权转发给Hugging Face. 换句话说， MCP 客户端注册使用 FastMCP ，而 FastMCP 则使用你的&quot;拥抱面&quot; <code>client_id</code> 和可选的 <code>client_secret</code> 来进行上游 OAuth 流量。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP clients can use Dynamic Client Registration with your FastMCP server. The <code>HuggingFaceProvider</code> inherits FastMCP&#39;s OAuth Proxy behavior, which handles client registration locally and forwards authorization to Hugging Face using your configured Hugging Face OAuth app. In other words, MCP clients register with FastMCP, while FastMCP uses your Hugging Face <code>client_id</code> and optional <code>client_secret</code> for the upstream OAuth flow.</p></details><p>您也可以使用客户端ID元数据文档 URL作为 <code>client_id</code> 当您的客户端元数据在稳定的 HTTPS URL 中主机时：</p><details class="mcp-en"><summary>英文对照</summary><p>You can also use a Client ID Metadata Document URL as the <code>client_id</code> when your client metadata is hosted at a stable HTTPS URL:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider

auth_provider = HuggingFaceProvider(
    client_id=&quot;https://your-client.example/.well-known/oauth-cimd&quot;,
    base_url=&quot;http://localhost:8000&quot;,
    jwt_signing_key=&quot;replace-with-a-secure-secret&quot;,
)</code></pre><h2 id="测试" tabindex="-1">测试 <a class="header-anchor" href="#测试" aria-label="Permalink to &quot;测试&quot;">​</a></h2><h3 id="运行服务器" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>启动您的服务器，以 HTTP 传输：</p><details class="mcp-en"><summary>英文对照</summary><p>Start your server with HTTP transport:</p></details><p><code>bash</code></p><pre><code>fastmcp run server.py --transport http --port 8000</code></pre><p>您的服务器现在运行并保护着 Hugging Face OAuth 认证。</p><details class="mcp-en"><summary>英文对照</summary><p>Your server is now running and protected by Hugging Face OAuth authentication.</p></details><h3 id="与客户端的测试" tabindex="-1">与客户端的测试 <a class="header-anchor" href="#与客户端的测试" aria-label="Permalink to &quot;与客户端的测试&quot;">​</a></h3><p>创建一个测试客户端，以您的 Hugging 面部保护服务器认证：</p><details class="mcp-en"><summary>英文对照</summary><p>Create a test client that authenticates with your Hugging Face-protected server:</p></details><p><code>python test_client.py</code></p><pre><code>import asyncio
from fastmcp import Client


async def main():
    async with Client(&quot;http://localhost:8000/mcp&quot;, auth=&quot;oauth&quot;) as client:
        result = await client.call_tool(&quot;get_user_info&quot;)
        print(result)


if __name__ == &quot;__main__&quot;:
    asyncio.run(main())</code></pre><p>当您第一次运行客户端时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you run the client for the first time:</p></details><p>1. 您的浏览器将打开 Hugging Face 的授权页面</p><details class="mcp-en"><summary>英文对照</summary><p>1. Your browser will open to Hugging Face&#39;s authorization page</p></details><p>2. 与您的 Hugging Face 账户签约并批准请求的权限</p><details class="mcp-en"><summary>英文对照</summary><p>2. Sign in with your Hugging Face account and grant the requested permissions</p></details><p>3. 等得到授权，你就会被回调</p><details class="mcp-en"><summary>英文对照</summary><p>3. After authorization, you&#39;ll be redirected back</p></details><p>4. 客户端收到信使，可以提出认证请求</p><details class="mcp-en"><summary>英文对照</summary><p>4. The client receives the token and can make authenticated requests</p></details><p><strong>提示</strong></p><p>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p><details class="mcp-en"><summary>英文对照</summary><p>The client caches tokens locally, so you won&#39;t need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details><h2 id="拖动面部空间" tabindex="-1">拖动面部空间 <a class="header-anchor" href="#拖动面部空间" aria-label="Permalink to &quot;拖动面部空间&quot;">​</a></h2><p>在部署到Hugging Face Spaces时，Spaces可以为你创建和管理 OAuth 应用程序。 将 OAuth 元数据添加到您的空间读取器中：</p><details class="mcp-en"><summary>英文对照</summary><p>When deploying to Hugging Face Spaces, Spaces can create and manage the OAuth app for you. Add OAuth metadata to your Space README:</p></details><p><a href="https://huggingface.co/docs/hub/spaces-oauth" target="_blank" rel="noreferrer">Hugging Face Spaces</a></p><p><code>yaml</code></p><pre><code>---
title: FastMCP Hugging Face OAuth
sdk: docker
hf_oauth: true
hf_oauth_expiration_minutes: 480
hf_oauth_scopes:
  - email
  - inference-api
---</code></pre><p>空间提供 <code>OAUTH_CLIENT_ID</code> , <code>OAUTH_CLIENT_SECRET</code> , <code>OAUTH_SCOPES</code> , <code>OPENID_PROVIDER_URL</code> ，和 <code>SPACE_HOST</code> 环境变量：</p><details class="mcp-en"><summary>英文对照</summary><p>Spaces provide <code>OAUTH_CLIENT_ID</code>, <code>OAUTH_CLIENT_SECRET</code>, <code>OAUTH_SCOPES</code>, <code>OPENID_PROVIDER_URL</code>, and <code>SPACE_HOST</code> environment variables:</p></details><p><code>python</code></p><pre><code>import os

from fastmcp import FastMCP
from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider
from fastmcp.utilities.auth import parse_scopes

base_url = f&quot;https://{os.environ[&#39;SPACE_HOST&#39;]}&quot;

auth_provider = HuggingFaceProvider(
    client_id=os.environ[&quot;OAUTH_CLIENT_ID&quot;],
    client_secret=os.environ[&quot;OAUTH_CLIENT_SECRET&quot;],
    base_url=base_url,
    jwt_signing_key=os.environ[&quot;JWT_SIGNING_KEY&quot;],
    required_scopes=parse_scopes(os.environ.get(&quot;OAUTH_SCOPES&quot;)) or [&quot;openid&quot;, &quot;profile&quot;],
)

mcp = FastMCP(name=&quot;Hugging Face Space App&quot;, auth=auth_provider)</code></pre><p>设定 <code>JWT_SIGNING_KEY</code> 为一个空间秘密。</p><details class="mcp-en"><summary>英文对照</summary><p>Set <code>JWT_SIGNING_KEY</code> as a Space secret.</p></details><h2 id="拖动面部瞄准镜" tabindex="-1">拖动面部瞄准镜 <a class="header-anchor" href="#拖动面部瞄准镜" aria-label="Permalink to &quot;拖动面部瞄准镜&quot;">​</a></h2><p>默认范围为 <code>openid</code> 和 <code>profile</code> . 当工具需要Hub能力时，添加更多范围：</p><details class="mcp-en"><summary>英文对照</summary><p>The default scopes are <code>openid</code> and <code>profile</code>. Add more scopes when your tools need Hub capabilities:</p></details><table><tbody><tr><th>适用范围</th><th>描述</th></tr><tr><td><code>email</code></td><td>访问用户的电子邮件地址</td></tr><tr><td><code>read-billing</code></td><td>了解用户是否设置了付费方法</td></tr><tr><td><code>read-repos</code></td><td>读取用户的个人寄存器</td></tr><tr><td><code>gated-repos</code></td><td>读取用户可访问的公用门库</td></tr><tr><td><code>contribute-repos</code></td><td>创建寄存器和访问应用程序创建寄存器</td></tr><tr><td><code>write-repos</code></td><td>读写用户的个人寄存器</td></tr><tr><td><code>manage-repos</code></td><td>全部存储器访问，包括创建和删除</td></tr><tr><td><code>read-collections</code></td><td>阅读用户的个人收藏</td></tr><tr><td><code>write-collections</code></td><td>读写用户的个人收藏，包括收藏创建和删除</td></tr><tr><td><code>inference-api</code></td><td>使用 Hugging 面部推论提供者作为用户</td></tr><tr><td><code>jobs</code></td><td>运行套装面部工作</td></tr><tr><td><code>webhooks</code></td><td>管理网络呼号</td></tr><tr><td><code>write-discussions</code></td><td>开放讨论和吸引请求，并与讨论互动</td></tr></tbody></table><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider

auth_provider = HuggingFaceProvider(
    client_id=&quot;your-huggingface-client-id&quot;,
    client_secret=&quot;your-huggingface-client-secret&quot;,
    base_url=&quot;https://your-domain.com&quot;,
    required_scopes=[&quot;openid&quot;, &quot;profile&quot;, &quot;inference-api&quot;, &quot;jobs&quot;],
)</code></pre><p>对于组织资源，使用Hugging Face的正常 OAuth 组织赠款流。 需要特定组织时，通过Hugging Face的 <code>orgIds</code> 授权参数。 值是Hugging Face用户信息回复中来自 <code>organizations.sub</code> 字段的组织ID:</p><details class="mcp-en"><summary>英文对照</summary><p>For organization resources, use Hugging Face&#39;s normal OAuth organization grant flow. If you need a specific organization, pass Hugging Face&#39;s <code>orgIds</code> authorization parameter. The value is the organization ID from the <code>organizations.sub</code> field in the Hugging Face userinfo response:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider

auth_provider = HuggingFaceProvider(
    client_id=&quot;your-huggingface-client-id&quot;,
    client_secret=&quot;your-huggingface-client-secret&quot;,
    base_url=&quot;https://your-domain.com&quot;,
    extra_authorize_params={&quot;orgIds&quot;: &quot;your-org-id&quot;},
)</code></pre><h2 id="生产配置" tabindex="-1">生产配置 <a class="header-anchor" href="#生产配置" aria-label="Permalink to &quot;生产配置&quot;">​</a></h2><p>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details><p><code>python server.py</code></p><pre><code>import os
from cryptography.fernet import Fernet
from fastmcp import FastMCP
from fastmcp.server.auth.providers.huggingface import HuggingFaceProvider
from key_value.aio.stores.redis import RedisStore
from key_value.aio.wrappers.encryption import FernetEncryptionWrapper

# Production setup with encrypted persistent token storage
auth_provider = HuggingFaceProvider(
    client_id=&quot;your-huggingface-client-id&quot;,
    client_secret=os.environ[&quot;HUGGINGFACE_CLIENT_SECRET&quot;],
    base_url=&quot;https://your-production-domain.com&quot;,
    required_scopes=[&quot;openid&quot;, &quot;profile&quot;, &quot;email&quot;],

    # Production token management
    jwt_signing_key=os.environ[&quot;JWT_SIGNING_KEY&quot;],
    client_storage=FernetEncryptionWrapper(
        key_value=RedisStore(
            host=os.environ[&quot;REDIS_HOST&quot;],
            port=int(os.environ[&quot;REDIS_PORT&quot;])
        ),
        fernet=Fernet(os.environ[&quot;STORAGE_ENCRYPTION_KEY&quot;])
    )
)

mcp = FastMCP(name=&quot;Production Hugging Face App&quot;, auth=auth_provider)</code></pre><p><strong>说明</strong></p><p>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details><p>有关这些参数的完整细节，请参见 OAuth 代理文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,122)])])}const h=t(n,[["render",s]]);export{l as __pageData,h as default};
