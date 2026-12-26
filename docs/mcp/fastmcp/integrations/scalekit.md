---
title: "Scalekit 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Scalekit 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/scalekit.mdx) · [中文站对照](https://fastmcp.cn/integrations/scalekit)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Scalkit 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Scalekit</p></details>

**引入版本**　2.13.0

<p v-pre>本指南向您演示如何使用 Scalmkit 保护您的 FastMCP 服务器，使用远程 OAuth 模式：Scalmkit 处理用户认证，您的 FastMCP 服务器验证它所发行的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server with Scalekit using the Remote OAuth pattern: Scalekit handles user authentication, and your FastMCP server validates the tokens it issues.</p></details>

[Scalekit](https://scalekit.com) · [远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 获取 Scalkit 账户，并从_ Dashboard&gt; 设置中获取您的环境 URL_。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Get a Scalekit account and grab your Environment URL from _Dashboard &gt; Settings_.</p></details>

[Scalekit account](https://app.scalekit.com/)

<p v-pre>2. 准备好您的 FastMCP 服务器的基址( 可以是本地主机用于开发，例如 <code>http://localhost:8000/</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Have your FastMCP server's base URL ready (can be localhost for development, e.g., <code>http://localhost:8000/</code>)</p></details>

### 步骤1:在 Scalkit 环境中配置 MCP 服务器

#### 注册 MCP 服务器和设置环境

<p v-pre>在您的 Scalkit 仪表板中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your Scalekit dashboard:</p></details>

<p v-pre>1. 打开 MCP 服务器区域，然后选择创建新服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Open the MCP Servers section, then select Create new server</p></details>

<p v-pre>2. 输入服务器细节：名称、 资源标识符和想要的 MCP 客户端认证设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Enter server details: a name, a resource identifier, and the desired MCP client authentication settings</p></details>

<p v-pre>3. 保存，然后复制资源ID(例如，Res_ 92015146095)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Save, then copy the Resource ID (for example, res_92015146095)</p></details>

<p v-pre>在您 FastMCP 工程的文件中记录这些值 <code>.env</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Record these values in a <code>.env</code> file in your FastMCP project:</p></details>

`sh .env`

<pre v-pre><code>SCALEKIT_ENVIRONMENT_URL=https://your-env.scalekit.com&#10;SCALEKIT_RESOURCE_ID=res_926EXAMPLE5878&#10;BASE_URL=http://localhost:8000</code></pre>

### 步骤2: 向 FastMCP 服务器添加认证

<p v-pre>创建您的 FastMCP 服务器文件，并使用 Scalmkit Provider 自动处理所有 OAuth 集成。 无一文自动读 <code>.env</code> ，所以在构建提供者之前，明确加载python-dotenv ( <code>pip install python-dotenv</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server file and use the ScalekitProvider to handle all the OAuth integration automatically. Nothing reads <code>.env</code> automatically, so load it explicitly with python-dotenv (<code>pip install python-dotenv</code>) before constructing the provider.</p></details>

[python-dotenv](https://pypi.org/project/python-dotenv/)

**警告**

<p v-pre>遗产 <code>mcp_url</code> 和 <code>client_id</code> 参数被贬损，将在未来的发行中被删除。 用 <code>base_url</code> 代替 <code>mcp_url</code> ，并从配置中删除 <code>client_id</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The legacy <code>mcp_url</code> and <code>client_id</code> parameters are deprecated and will be removed in a future release. Use <code>base_url</code> instead of <code>mcp_url</code> and remove <code>client_id</code> from your configuration.</p></details>

`python server.py`

<pre v-pre><code>import os&#10;&#10;from dotenv import load_dotenv&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.scalekit import ScalekitProvider&#10;&#10;load_dotenv()&#10;&#10;# Discovers Scalekit endpoints and sets up JWT token validation&#10;auth_provider = ScalekitProvider(&#10;    environment_url=os.environ["SCALEKIT_ENVIRONMENT_URL"],  # Scalekit environment URL&#10;    resource_id=os.environ["SCALEKIT_RESOURCE_ID"],          # Resource server ID&#10;    base_url=os.environ.get("BASE_URL", "http://localhost:8000"),&#10;    required_scopes=["read"],                                # Optional scope enforcement&#10;)&#10;&#10;# Create FastMCP server with auth&#10;mcp = FastMCP(name="My Scalekit Protected Server", auth=auth_provider)&#10;&#10;@mcp.tool&#10;def auth_status() -&gt; dict:&#10;    """Show Scalekit authentication status."""&#10;    return {&#10;        "message": "This tool requires authentication via Scalekit",&#10;        "authenticated": True,&#10;        "provider": "Scalekit"&#10;    }</code></pre>

**提示**

<p v-pre>设置 <code>required_scopes</code> 当您需要符号来携带特定权限时。 保留它，允许为资源发行任何符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>required_scopes</code> when you need tokens to carry specific permissions. Leave it unset to allow any token issued for the resource.</p></details>

## 测试

### 启动 MCP 服务器

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>使用任意一个 MCP 客户端(例如mcp-inceptor,Claude,VS代码，或Windsurf)来连接运行的服务器。 验证认证是否成功，请求是否按预期得到授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use any MCP client (for example, mcp-inspector, Claude, VS Code, or Windsurf) to connect to the running server. Verify that authentication succeeds and requests are authorized as expected.</p></details>

## 生产配置

<p v-pre>对于生产部署，从环境变量中进行负载配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load configuration from environment variables:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.scalekit import ScalekitProvider&#10;&#10;# Load configuration from environment variables&#10;auth = ScalekitProvider(&#10;    environment_url=os.environ["SCALEKIT_ENVIRONMENT_URL"],&#10;    resource_id=os.environ["SCALEKIT_RESOURCE_ID"],&#10;    base_url=os.environ.get("BASE_URL", "https://your-server.com")&#10;)&#10;&#10;mcp = FastMCP(name="My Scalekit Protected Server", auth=auth)&#10;&#10;@mcp.tool&#10;def protected_action() -&gt; str:&#10;    """A tool that requires authentication."""&#10;    return "Access granted via Scalekit!"</code></pre>

## 能力

<p v-pre>Scalekit支持 OAuth 2.1 ，为 MCP 客户端和企业SSO提供动态客户端注册，并提供内建的__JWT验证和安全控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scalekit supports OAuth 2.1 with Dynamic Client Registration for MCP clients and enterprise SSO, and provides built‑in JWT validation and security controls.</p></details>

<p v-pre>OAuth 2.1 /DCR:客户端自我注册，使用PKCE，并使用没有预先提供资质的远程 OAuth 模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth 2.1/DCR: clients self‑register, use PKCE, and work with the Remote OAuth pattern without pre‑provisioned credentials.</p></details>

<p v-pre>验证和SSO: 验证器(键，RS256，发行者，观众，过期)，支持SAML,OIDC, OAuth 2.0 ,ADFS,Azure AD，以及Google工作空间;在生产和审查认证日志时，根据需要使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validation and SSO: tokens are verified (keys, RS256, issuer, audience, expiry), and SAML, OIDC, OAuth 2.0, ADFS, Azure AD, and Google Workspace are supported; use HTTPS in production and review auth logs as needed.</p></details>

## 调试

<p v-pre>FastMCP 日志不会向根日志传播，因此 <code>logging.basicConfig</code> 不会露出它们。 设定 <code>FASTMCP_LOG_LEVEL</code> 以查看符验证和元数据转发细节：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP's loggers do not propagate to the root logger, so <code>logging.basicConfig</code> will not surface them. Set <code>FASTMCP_LOG_LEVEL</code> to see token validation and metadata forwarding details:</p></details>

`bash`

<pre v-pre><code>FASTMCP_LOG_LEVEL=DEBUG fastmcp run server.py --transport http --port 8000</code></pre>

### 检查

<p v-pre>您可以在工具中检查 JWT 符号，以了解用户的背景：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can inspect JWT tokens in your tools to understand the user context:</p></details>

`python`

<pre v-pre><code>import os&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.scalekit import ScalekitProvider&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;auth = ScalekitProvider(&#10;    environment_url=os.environ["SCALEKIT_ENVIRONMENT_URL"],&#10;    resource_id=os.environ["SCALEKIT_RESOURCE_ID"],&#10;    base_url=os.environ.get("BASE_URL", "http://localhost:8000"),&#10;)&#10;&#10;mcp = FastMCP(name="My Scalekit Protected Server", auth=auth)&#10;&#10;@mcp.tool&#10;def inspect_token() -&gt; dict:&#10;    """Inspect the current JWT token claims."""&#10;    token = get_access_token()&#10;    if token is None:&#10;        return {"error": "No token found"}&#10;&#10;    # Claims were already verified by the auth provider.&#10;    return token.claims</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
