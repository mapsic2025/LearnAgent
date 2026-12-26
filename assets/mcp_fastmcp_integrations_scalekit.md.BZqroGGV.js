import{_ as t,o as a,c as o,a2 as r}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"Scalekit 集成","description":"","frontmatter":{"title":"Scalekit 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/scalekit.md","filePath":"mcp/fastmcp/integrations/scalekit.md"}'),s={name:"mcp/fastmcp/integrations/scalekit.md"};function n(i,e,c,p,l,d){return a(),o("div",null,[...e[0]||(e[0]=[r(`<h1 id="scalekit-集成" tabindex="-1">Scalekit 集成 <a class="header-anchor" href="#scalekit-集成" aria-label="Permalink to &quot;Scalekit 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/scalekit.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/scalekit" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>使用 Scalkit 保护您的服务器 FastMCP</p><details class="mcp-en"><summary>英文对照</summary><p>Secure your FastMCP server with Scalekit</p></details><p><strong>引入版本</strong>　2.13.0</p><p>本指南向您演示如何使用 Scalmkit 保护您的 FastMCP 服务器，使用远程 OAuth 模式：Scalmkit 处理用户认证，您的 FastMCP 服务器验证它所发行的符号。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server with Scalekit using the Remote OAuth pattern: Scalekit handles user authentication, and your FastMCP server validates the tokens it issues.</p></details><p><a href="https://scalekit.com" target="_blank" rel="noreferrer">Scalekit</a> · <a href="/LearnAgent/mcp/fastmcp/servers/auth/remote-oauth.html">远程 OAuth</a></p><h2 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to &quot;配置&quot;">​</a></h2><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>在开始之前，你需要：</p><details class="mcp-en"><summary>英文对照</summary><p>Before you begin, you will need:</p></details><p>1. 获取 Scalkit 账户，并从_ Dashboard&gt; 设置中获取您的环境 URL_。</p><details class="mcp-en"><summary>英文对照</summary><p>1. Get a Scalekit account and grab your Environment URL from _Dashboard &gt; Settings_.</p></details><p><a href="https://app.scalekit.com/" target="_blank" rel="noreferrer">Scalekit account</a></p><p>2. 准备好您的 FastMCP 服务器的基址( 可以是本地主机用于开发，例如 <code>http://localhost:8000/</code> )。</p><details class="mcp-en"><summary>英文对照</summary><p>2. Have your FastMCP server&#39;s base URL ready (can be localhost for development, e.g., <code>http://localhost:8000/</code>)</p></details><h3 id="步骤1-在-scalkit-环境中配置-mcp-服务器" tabindex="-1">步骤1:在 Scalkit 环境中配置 MCP 服务器 <a class="header-anchor" href="#步骤1-在-scalkit-环境中配置-mcp-服务器" aria-label="Permalink to &quot;步骤1:在 Scalkit 环境中配置 MCP 服务器&quot;">​</a></h3><h4 id="注册-mcp-服务器和设置环境" tabindex="-1">注册 MCP 服务器和设置环境 <a class="header-anchor" href="#注册-mcp-服务器和设置环境" aria-label="Permalink to &quot;注册 MCP 服务器和设置环境&quot;">​</a></h4><p>在您的 Scalkit 仪表板中：</p><details class="mcp-en"><summary>英文对照</summary><p>In your Scalekit dashboard:</p></details><p>1. 打开 MCP 服务器区域，然后选择创建新服务器</p><details class="mcp-en"><summary>英文对照</summary><p>1. Open the MCP Servers section, then select Create new server</p></details><p>2. 输入服务器细节：名称、 资源标识符和想要的 MCP 客户端认证设置</p><details class="mcp-en"><summary>英文对照</summary><p>2. Enter server details: a name, a resource identifier, and the desired MCP client authentication settings</p></details><p>3. 保存，然后复制资源ID(例如，Res_ 92015146095)</p><details class="mcp-en"><summary>英文对照</summary><p>3. Save, then copy the Resource ID (for example, res_92015146095)</p></details><p>在您 FastMCP 工程的文件中记录这些值 <code>.env</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Record these values in a <code>.env</code> file in your FastMCP project:</p></details><p><code>sh .env</code></p><pre><code>SCALEKIT_ENVIRONMENT_URL=https://your-env.scalekit.com
SCALEKIT_RESOURCE_ID=res_926EXAMPLE5878
BASE_URL=http://localhost:8000</code></pre><h3 id="步骤2-向-fastmcp-服务器添加认证" tabindex="-1">步骤2: 向 FastMCP 服务器添加认证 <a class="header-anchor" href="#步骤2-向-fastmcp-服务器添加认证" aria-label="Permalink to &quot;步骤2: 向 FastMCP 服务器添加认证&quot;">​</a></h3><p>创建您的 FastMCP 服务器文件，并使用 Scalmkit Provider 自动处理所有 OAuth 集成。 无一文自动读 <code>.env</code> ，所以在构建提供者之前，明确加载python-dotenv ( <code>pip install python-dotenv</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Create your FastMCP server file and use the ScalekitProvider to handle all the OAuth integration automatically. Nothing reads <code>.env</code> automatically, so load it explicitly with python-dotenv (<code>pip install python-dotenv</code>) before constructing the provider.</p></details><p><a href="https://pypi.org/project/python-dotenv/" target="_blank" rel="noreferrer">python-dotenv</a></p><p><strong>警告</strong></p><p>遗产 <code>mcp_url</code> 和 <code>client_id</code> 参数被贬损，将在未来的发行中被删除。 用 <code>base_url</code> 代替 <code>mcp_url</code> ，并从配置中删除 <code>client_id</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The legacy <code>mcp_url</code> and <code>client_id</code> parameters are deprecated and will be removed in a future release. Use <code>base_url</code> instead of <code>mcp_url</code> and remove <code>client_id</code> from your configuration.</p></details><p><code>python server.py</code></p><pre><code>import os

from dotenv import load_dotenv
from fastmcp import FastMCP
from fastmcp.server.auth.providers.scalekit import ScalekitProvider

load_dotenv()

# Discovers Scalekit endpoints and sets up JWT token validation
auth_provider = ScalekitProvider(
    environment_url=os.environ[&quot;SCALEKIT_ENVIRONMENT_URL&quot;],  # Scalekit environment URL
    resource_id=os.environ[&quot;SCALEKIT_RESOURCE_ID&quot;],          # Resource server ID
    base_url=os.environ.get(&quot;BASE_URL&quot;, &quot;http://localhost:8000&quot;),
    required_scopes=[&quot;read&quot;],                                # Optional scope enforcement
)

# Create FastMCP server with auth
mcp = FastMCP(name=&quot;My Scalekit Protected Server&quot;, auth=auth_provider)

@mcp.tool
def auth_status() -&gt; dict:
    &quot;&quot;&quot;Show Scalekit authentication status.&quot;&quot;&quot;
    return {
        &quot;message&quot;: &quot;This tool requires authentication via Scalekit&quot;,
        &quot;authenticated&quot;: True,
        &quot;provider&quot;: &quot;Scalekit&quot;
    }</code></pre><p><strong>提示</strong></p><p>设置 <code>required_scopes</code> 当您需要符号来携带特定权限时。 保留它，允许为资源发行任何符号。</p><details class="mcp-en"><summary>英文对照</summary><p>Set <code>required_scopes</code> when you need tokens to carry specific permissions. Leave it unset to allow any token issued for the resource.</p></details><h2 id="测试" tabindex="-1">测试 <a class="header-anchor" href="#测试" aria-label="Permalink to &quot;测试&quot;">​</a></h2><h3 id="启动-mcp-服务器" tabindex="-1">启动 MCP 服务器 <a class="header-anchor" href="#启动-mcp-服务器" aria-label="Permalink to &quot;启动 MCP 服务器&quot;">​</a></h3><p><code>bash</code></p><pre><code>fastmcp run server.py --transport http --port 8000</code></pre><p>使用任意一个 MCP 客户端(例如mcp-inceptor,Claude,VS代码，或Windsurf)来连接运行的服务器。 验证认证是否成功，请求是否按预期得到授权。</p><details class="mcp-en"><summary>英文对照</summary><p>Use any MCP client (for example, mcp-inspector, Claude, VS Code, or Windsurf) to connect to the running server. Verify that authentication succeeds and requests are authorized as expected.</p></details><h2 id="生产配置" tabindex="-1">生产配置 <a class="header-anchor" href="#生产配置" aria-label="Permalink to &quot;生产配置&quot;">​</a></h2><p>对于生产部署，从环境变量中进行负载配置：</p><details class="mcp-en"><summary>英文对照</summary><p>For production deployments, load configuration from environment variables:</p></details><p><code>python server.py</code></p><pre><code>import os
from fastmcp import FastMCP
from fastmcp.server.auth.providers.scalekit import ScalekitProvider

# Load configuration from environment variables
auth = ScalekitProvider(
    environment_url=os.environ[&quot;SCALEKIT_ENVIRONMENT_URL&quot;],
    resource_id=os.environ[&quot;SCALEKIT_RESOURCE_ID&quot;],
    base_url=os.environ.get(&quot;BASE_URL&quot;, &quot;https://your-server.com&quot;)
)

mcp = FastMCP(name=&quot;My Scalekit Protected Server&quot;, auth=auth)

@mcp.tool
def protected_action() -&gt; str:
    &quot;&quot;&quot;A tool that requires authentication.&quot;&quot;&quot;
    return &quot;Access granted via Scalekit!&quot;</code></pre><h2 id="能力" tabindex="-1">能力 <a class="header-anchor" href="#能力" aria-label="Permalink to &quot;能力&quot;">​</a></h2><p>Scalekit支持 OAuth 2.1 ，为 MCP 客户端和企业SSO提供动态客户端注册，并提供内建的__JWT验证和安全控制。</p><details class="mcp-en"><summary>英文对照</summary><p>Scalekit supports OAuth 2.1 with Dynamic Client Registration for MCP clients and enterprise SSO, and provides built‑in JWT validation and security controls.</p></details><p>OAuth 2.1 /DCR:客户端自我注册，使用PKCE，并使用没有预先提供资质的远程 OAuth 模式。</p><details class="mcp-en"><summary>英文对照</summary><p>OAuth 2.1/DCR: clients self‑register, use PKCE, and work with the Remote OAuth pattern without pre‑provisioned credentials.</p></details><p>验证和SSO: 验证器(键，RS256，发行者，观众，过期)，支持SAML,OIDC, OAuth 2.0 ,ADFS,Azure AD，以及Google工作空间;在生产和审查认证日志时，根据需要使用HTTPS.</p><details class="mcp-en"><summary>英文对照</summary><p>Validation and SSO: tokens are verified (keys, RS256, issuer, audience, expiry), and SAML, OIDC, OAuth 2.0, ADFS, Azure AD, and Google Workspace are supported; use HTTPS in production and review auth logs as needed.</p></details><h2 id="调试" tabindex="-1">调试 <a class="header-anchor" href="#调试" aria-label="Permalink to &quot;调试&quot;">​</a></h2><p>FastMCP 日志不会向根日志传播，因此 <code>logging.basicConfig</code> 不会露出它们。 设定 <code>FASTMCP_LOG_LEVEL</code> 以查看符验证和元数据转发细节：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP&#39;s loggers do not propagate to the root logger, so <code>logging.basicConfig</code> will not surface them. Set <code>FASTMCP_LOG_LEVEL</code> to see token validation and metadata forwarding details:</p></details><p><code>bash</code></p><pre><code>FASTMCP_LOG_LEVEL=DEBUG fastmcp run server.py --transport http --port 8000</code></pre><h3 id="检查" tabindex="-1">检查 <a class="header-anchor" href="#检查" aria-label="Permalink to &quot;检查&quot;">​</a></h3><p>您可以在工具中检查 JWT 符号，以了解用户的背景：</p><details class="mcp-en"><summary>英文对照</summary><p>You can inspect JWT tokens in your tools to understand the user context:</p></details><p><code>python</code></p><pre><code>import os

from fastmcp import FastMCP
from fastmcp.server.auth.providers.scalekit import ScalekitProvider
from fastmcp.server.dependencies import get_access_token

auth = ScalekitProvider(
    environment_url=os.environ[&quot;SCALEKIT_ENVIRONMENT_URL&quot;],
    resource_id=os.environ[&quot;SCALEKIT_RESOURCE_ID&quot;],
    base_url=os.environ.get(&quot;BASE_URL&quot;, &quot;http://localhost:8000&quot;),
)

mcp = FastMCP(name=&quot;My Scalekit Protected Server&quot;, auth=auth)

@mcp.tool
def inspect_token() -&gt; dict:
    &quot;&quot;&quot;Inspect the current JWT token claims.&quot;&quot;&quot;
    token = get_access_token()
    if token is None:
        return {&quot;error&quot;: &quot;No token found&quot;}

    # Claims were already verified by the auth provider.
    return token.claims</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,74)])])}const h=t(s,[["render",n]]);export{m as __pageData,h as default};
