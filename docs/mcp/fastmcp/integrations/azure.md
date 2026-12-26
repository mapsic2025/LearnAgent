---
title: "Azure (Microsoft Entra ID) OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Azure (Microsoft Entra ID) OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/azure.mdx) · [中文站对照](https://fastmcp.cn/integrations/azure)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Azure/ Microsoft Entra 保护您的服务器 FastMCP OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Azure/Microsoft Entra OAuth</p></details>

**引入版本**　2.13.0

<p v-pre>此指南可引导您使用 Azure OAuth (微软 Entra ID) 来保障您的服务器 FastMCP 安全。 由于Azure不支持动态客户端注册，这种集成使用 OAuth 代理模式将Azure的传统 OAuth 与 MCP 认证要求搭桥。 FastMCP 以您的应用程序客户端_id为条件验证Azure JWTs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Azure OAuth (Microsoft Entra ID). Since Azure doesn't support Dynamic Client Registration, this integration uses the OAuth Proxy pattern to bridge Azure's traditional OAuth with MCP's authentication requirements. FastMCP validates Azure JWTs against your application's client_id.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 访问创建 App 注册的 Azure 账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. An Azure Account with access to create App registrations</p></details>

[Azure Account](https://portal.azure.com/)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

<p v-pre>3. 您的 Azure 租户身份( 微软 Entra ID 下在 Azure 门户中找到)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your Azure tenant ID (found in Azure Portal under Microsoft Entra ID)</p></details>

### 步骤1:创建 Azure 应用程序注册

<p v-pre>在 Azure 门户网站创建 App 注册以获取认证所需的证书：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an App registration in Azure Portal to get the credentials needed for authentication:</p></details>

#### 导航到 App 注册

<p v-pre>前往Azure门户网站并导航微软Entra ID ~ App注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to the Azure Portal and navigate to Microsoft Entra ID → App registrations.</p></details>

[Azure Portal](https://portal.azure.com)

<p v-pre>点击"新注册"创建新应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click "New registration" to create a new application.</p></details>

#### 配置您的应用程序

<p v-pre>填写申请详情：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fill in the application details:</p></details>

<p v-pre>- 名称：选择一个用户会识别的名称(例如“我的 FastMCP 服务器”)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Name: Choose a name users will recognize (e.g., "My FastMCP Server")</p></details>

<p v-pre>- 支持的账户类型：根据您的需要选择：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Supported account types: Choose based on your needs:</p></details>

<p v-pre>- 单身租户：只限在你的组织内使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Single tenant: Only users in your organization</p></details>

<p v-pre>- 多重用户：任何Microsoft Entra目录中的用户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Multitenant: Users in any Microsoft Entra directory</p></details>

<p v-pre>- 多重账户+个人账户：任何微软账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Multitenant + personal accounts: Any Microsoft account</p></details>

<p v-pre>- 重新定向 URI:选择“ Web” 并输入您的服务器 URL + <code>/auth/callback</code> (例如， <code>http://localhost:8000/auth/callback</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Redirect URI: Select "Web" and enter your server URL + <code>/auth/callback</code> (e.g., <code>http://localhost:8000/auth/callback</code>)</p></details>

**警告**

<p v-pre>重定向的 URI必须完全匹配。 默认路径是 <code>/auth/callback</code> ，但可以使用 <code>redirect_path</code> 参数自定义。 对于本地开发，Azure允许 <code>http://localhost</code> URL. 生产时必须使用HTTPS.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The redirect URI must match exactly. The default path is <code>/auth/callback</code>, but you can customize it using the <code>redirect_path</code> parameter. For local development, Azure allows <code>http://localhost</code> URLs. For production, you must use HTTPS.</p></details>

**提示**

<p v-pre>如果您想要使用自定义的回调路径(如 <code>/auth/azure/callback</code> )，请在配置 Azure AP 注册时，和 <code>redirect_path</code> 参数中都设置相同的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you want to use a custom callback path (e.g., <code>/auth/azure/callback</code>), make sure to set the same path in both your Azure App registration and the <code>redirect_path</code> parameter when configuring the AzureProvider.</p></details>

<p v-pre>- 显示 API: 配置您的应用程序 ID URI 并定义范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Expose an API: Configure your Application ID URI and define scopes</p></details>

<p v-pre>-去App注册边栏展示API</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Go to Expose an API in the App registration sidebar.</p></details>

<p v-pre>- 点击“应用 ID URI” 旁边的设定，并选择其中之一：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click Set next to "Application ID URI" and choose one of:</p></details>

<p v-pre>- 保持默认 <code>api://&#123;client_id&#125;</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Keep the default <code>api://&#123;client_id&#125;</code></p></details>

<p v-pre>- 设置自定义值，遵循所支持的格式(见标识符 URI 限制)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Set a custom value, following the supported formats (see Identifier URI restrictions)</p></details>

[Identifier URI restrictions](https://learn.microsoft.com/en-us/entra/identity-platform/identifier-uri-restrictions)

<p v-pre>- 单击添加一个范围，并创建您的应用程序需要的范围，例如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click Add a scope and create a scope your app will require, for example:</p></details>

<p v-pre>- 范围名称： <code>read</code> (或 <code>write</code> ，等)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Scope name: <code>read</code> (or <code>write</code>, etc.)</p></details>

<p v-pre>- 行政同意显示姓名/说明：适合您</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Admin consent display name/description: as appropriate for your org</p></details>

<p v-pre>- 必要时同意(只接受或接受或接受)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Who can consent: as needed (Admins only or Admins and users)</p></details>

<p v-pre>- 配置访问托肯版本：确保您的应用程序使用访问令牌 v2</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Configure Access Token Version: Ensure your app uses access token v2</p></details>

<p v-pre>-去App注册边栏的"明日记"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Go to Manifest in the App registration sidebar.</p></details>

<p v-pre>- 找到 <code>requestedAccessTokenVersion</code> 财产，并设定为 <code>2</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Find the <code>requestedAccessTokenVersion</code> property and set it to <code>2</code>:</p></details>

`json`

<pre v-pre><code>"api": {&#10;    "requestedAccessTokenVersion": 2&#10;}</code></pre>

<p v-pre>- 点击“保存”在显示编辑器的顶端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click Save at the top of the manifest editor.</p></details>

**警告**

<p v-pre>访问符 v2 需要用于 FastMCP 的 Azure 集成以正确工作。 如果未设置，您可能会遇到认证错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Access token v2 is required for FastMCP's Azure integration to work correctly. If this is not set, you may encounter authentication errors.</p></details>

**说明**

<p v-pre>在 FastMCP 的 <code>AzureProvider</code> 中，设置了您的应用程序 ID URI <code>identifier_uri</code> (可选;默认为 <code>api://&#123;client_id&#125;</code> )，设置了 <code>required_scopes</code> ，设置了未加前缀的范畴名称(例如， <code>read</code> , <code>write</code> ). 在授权期间， FastMCP 自动前缀了你的 <code>identifier_uri</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In FastMCP's <code>AzureProvider</code>, set <code>identifier_uri</code> to your Application ID URI (optional; defaults to <code>api://&#123;client_id&#125;</code>) and set <code>required_scopes</code> to the unprefixed scope names (e.g., <code>read</code>, <code>write</code>). During authorization, FastMCP automatically prefixes scopes with your <code>identifier_uri</code>.</p></details>

#### 创建客户端机密

<p v-pre>注册后，浏览您的应用程序设置中的证书和机密。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After registration, navigate to Certificates &amp; secrets in your app's settings.</p></details>

<p v-pre>- 点击“新客户端密钥 ”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click "New client secret"</p></details>

<p v-pre>- 添加描述(例如“ FastMCP 服务器”)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Add a description (e.g., "FastMCP Server")</p></details>

<p v-pre>- 选择一个期满期</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Choose an expiration period</p></details>

<p v-pre>- 点击“ 添加”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click "Add"</p></details>

**警告**

<p v-pre>立即复制密件 -它不会再显示了! 失去它你就得创造新的秘密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Copy the secret value immediately - it won't be shown again! You'll need to create a new secret if you lose it.</p></details>

#### 请注意您的全权证书

<p v-pre>请注意：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>From the Overview page of your app registration, note:</p></details>

<p v-pre>- 应用程序(客户端)ID: UUID 类似 <code>835f09b6-0f0f-40cc-85cb-f32c5829a149</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Application (client) ID: A UUID like <code>835f09b6-0f0f-40cc-85cb-f32c5829a149</code></p></details>

<p v-pre>-目录(租户)ID:类似UUID <code>08541b6e-646d-43de-a0eb-834e6713d6d5</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Directory (tenant) ID: A UUID like <code>08541b6e-646d-43de-a0eb-834e6713d6d5</code></p></details>

<p v-pre>- 客户端秘密：您在上一步复制的值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Client Secret: The value you copied in the previous step</p></details>

**提示**

<p v-pre>安全地保存这些证书。 永远不要让他们接受版本控制。 在生产中使用环境变量或秘密管理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store these credentials securely. Never commit them to version control. Use environment variables or a secrets manager in production.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>使用处理 Azure 的 OAuth 流量的 <code>AzureProvider</code> 创建您的 FastMCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>AzureProvider</code>, which handles Azure's OAuth flow automatically:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.azure import AzureProvider&#10;&#10;# The AzureProvider handles Azure's token format and validation&#10;auth_provider = AzureProvider(&#10;    client_id="835f09b6-0f0f-40cc-85cb-f32c5829a149",  # Your Azure App Client ID&#10;    client_secret="your-client-secret",                 # Your Azure App Client Secret&#10;    tenant_id="08541b6e-646d-43de-a0eb-834e6713d6d5", # Your Azure Tenant ID (REQUIRED)&#10;    base_url="http://localhost:8000",                   # Must match your App registration&#10;    required_scopes=["your-scope"],                 # At least one scope REQUIRED - name of scope from your App&#10;    # identifier_uri defaults to api://{client_id}&#10;    # identifier_uri="api://your-api-id",&#10;    # Optional: request additional upstream scopes in the authorize request&#10;    # additional_authorize_scopes=["User.Read", "openid", "email"],&#10;    # redirect_path="/auth/callback"                  # Default value, customize if needed&#10;    # base_authority="login.microsoftonline.us"      # For Azure Government (default: login.microsoftonline.com)&#10;)&#10;&#10;mcp = FastMCP(name="Azure Secured App", auth=auth_provider)&#10;&#10;# Add a protected tool to test authentication&#10;@mcp.tool&#10;async def get_user_info() -&gt; dict:&#10;    """Returns information about the authenticated Azure user."""&#10;    from fastmcp.server.dependencies import get_access_token&#10;&#10;    token = get_access_token()&#10;    # Claims come from the Azure access token&#10;    return {&#10;        "azure_id": token.claims.get("oid"),&#10;        "username": token.claims.get("preferred_username"),&#10;        "name": token.claims.get("name"),&#10;        "tenant_id": token.claims.get("tid"),&#10;    }</code></pre>

**说明**

<p v-pre>重要： <code>tenant_id</code> 参数为 REQUIRED . 由于安全要求，Azure不再支持在新应用中使用"常见". 需要使用以下一种：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Important: The <code>tenant_id</code> parameter is REQUIRED. Azure no longer supports using "common" for new applications due to security requirements. You must use one of:</p></details>

<p v-pre>-您的房客身份：在Azure门户网站(例如 <code>08541b6e-646d-43de-a0eb-834e6713d6d5</code> )中找到的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your specific tenant ID: Found in Azure Portal (e.g., <code>08541b6e-646d-43de-a0eb-834e6713d6d5</code>)</p></details>

<p v-pre>- "组织":只用于工作和学校账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "organizations": For work and school accounts only</p></details>

<p v-pre>- "消费者":只供个人微软账户使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "consumers": For personal Microsoft accounts only</p></details>

<p v-pre>使用你特定的租户身份证，可以更好地保障和控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using your specific tenant ID is recommended for better security and control.</p></details>

**说明**

<p v-pre>重要： <code>required_scopes</code> 参数为 REQUIRED ，必须至少包括一个范围。 Azure's OAuth API在所有的授权请求中都需要 <code>scope</code> 参数 -您不能在指定至少一个范围之前认证。 使用您 Azure App 注册时未加封的瞄准镜名称(例如， <code>["read", "write"]</code> )。 这些范围必须在您的 App 注册中 API 下创建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Important: The <code>required_scopes</code> parameter is REQUIRED and must include at least one scope. Azure's OAuth API requires the <code>scope</code> parameter in all authorization requests - you cannot authenticate without specifying at least one scope. Use the unprefixed scope names from your Azure App registration (e.g., <code>["read", "write"]</code>). These scopes must be created under Expose an API in your App registration.</p></details>

### 范围处理

<p v-pre>FastMCP 自动前缀 <code>required_scopes</code> 与您的 <code>identifier_uri</code> (例如， <code>api://your-client-id</code> )，因为这些是您的自定义 API 瞄准镜。 <code>additional_authorize_scopes</code> 中的范围是作为-即时发送的，因为它们瞄准了微软Graph等外部资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically prefixes <code>required_scopes</code> with your <code>identifier_uri</code> (e.g., <code>api://your-client-id</code>) since these are your custom API scopes. Scopes in <code>additional_authorize_scopes</code> are sent as-is since they target external resources like Microsoft Graph.</p></details>

<p v-pre><code>required_scopes</code> —您的自定义 API 范围，在 Azure "Expose a API" 中定义：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>required_scopes</code> — Your custom API scopes, defined in Azure "Expose an API":</p></details>

<table v-pre><tbody><tr><th>你写</th><th>送至阿苏尔</th><th>已验证的符号</th></tr><tr><td><code>mcp-read</code></td><td><code>api://xxx/mcp-read</code></td><td>✓</td></tr><tr><td><code>my.scope</code></td><td><code>api://xxx/my.scope</code></td><td>✓</td></tr><tr><td><code>openid</code></td><td><code>openid</code></td><td>✗ (OIDC scope)</td></tr><tr><td><code>api://xxx/read</code></td><td><code>api://xxx/read</code></td><td>✓</td></tr></tbody></table>

<p v-pre><code>additional_authorize_scopes</code> — 服务器侧面使用的外部范围(例如微软图形):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>additional_authorize_scopes</code> — External scopes (e.g., Microsoft Graph) for server-side use:</p></details>

<table v-pre><tbody><tr><th>你写</th><th>送至阿苏尔</th><th>已验证的符号</th></tr><tr><td><code>User.Read</code></td><td><code>User.Read</code></td><td>✗</td></tr><tr><td><code>Mail.Send</code></td><td><code>Mail.Send</code></td><td>✗</td></tr></tbody></table>

**说明**

<p v-pre><code>offline_access</code> 自动包含以获取刷新符。 FastMCP 管理自动刷新符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>offline_access</code> is automatically included to obtain refresh tokens. FastMCP manages token refreshing automatically.</p></details>

**提示**

<p v-pre><code>additional_authorize_scopes</code> 为何没有被验证?. Azure 发行了每个资源分别的符号。 访问标志 FastMCP 收到的是用于*你的APIQGraph 瞄准镜不在它的 <code>scp</code> 索赔中。 要调用 Graph API，您的服务器使用上游 Azure 令牌在半流( OBO) 中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Why aren't <code>additional_authorize_scopes</code> validated? Azure issues separate tokens per resource. The access token FastMCP receives is for *your API*—Graph scopes aren't in its <code>scp</code> claim. To call Graph APIs, your server uses the upstream Azure token in an on-behalf-of (OBO) flow.</p></details>

**说明**

<p v-pre>OIDC 范围 ( <code>openid</code> , <code>profile</code> , <code>email</code> , <code>offline_access</code> ) 从未被前缀，并被排除在验证之外，因为Azure没有将它们包括在访问符 <code>scp</code> 索赔中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OIDC scopes (<code>openid</code>, <code>profile</code>, <code>email</code>, <code>offline_access</code>) are never prefixed and excluded from validation because Azure doesn't include them in access token <code>scp</code> claims.</p></details>

### 账户选择

<p v-pre>默认情况下， <code>AzureProvider</code> 将 <code>prompt=select_account</code> 发送到Azure，因此Entra显示一个账户采取器，而不是在浏览器已经持有的任意会话中不询问就重用。 用户签入多个微软账户，或举行僵硬会话，然后可以选对一个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, <code>AzureProvider</code> sends <code>prompt=select_account</code> to Azure, so Entra shows an account picker rather than reusing whichever session the browser already holds without asking. Users signed in to several Microsoft accounts, or holding a stale session, can then pick the right one.</p></details>

<p v-pre>传 <code>extra_authorize_params</code> 以发送不同的参数到 Azure 的授权终点：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass <code>extra_authorize_params</code> to send different parameters to Azure's authorization endpoint:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.azure import AzureProvider&#10;&#10;auth = AzureProvider(&#10;    client_id="your-client-id",&#10;    client_secret="your-client-secret",&#10;    tenant_id="your-tenant-id",&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["read"],&#10;    extra_authorize_params={"domain_hint": "contoso.com"},&#10;)&#10;&#10;mcp = FastMCP("My App", auth=auth)</code></pre>

<p v-pre>命令您通过代替默认，而不是合并它。 以上例子发送 <code>domain_hint</code> 和 <code>prompt</code> . 要将取账器与另一个参数一起保存，请同时命名：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A dict you pass replaces the default rather than merging with it. The example above sends <code>domain_hint</code> and no <code>prompt</code>. To keep the account picker alongside another parameter, name both:</p></details>

`python`

<pre v-pre><code>extra_authorize_params={"prompt": "select_account", "domain_hint": "contoso.com"}</code></pre>

<p v-pre>传 <code>&#123;&#125;</code> 完全不发送额外的参数，这就让阿祖尔自己默认无声单签。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Passing <code>&#123;&#125;</code> sends no extra parameters at all, which leaves Azure to its own default of silent single sign-on.</p></details>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>您的服务器现在运行并受到 Azure OAuth 认证的保护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server is now running and protected by Azure OAuth authentication.</p></details>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您的 Azure 保护服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your Azure-protected server:</p></details>

`python test_client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle Azure OAuth&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        # First-time connection will open Azure login in your browser&#10;        print("✓ Authenticated with Azure!")&#10;&#10;        # Test the protected tool&#10;        result = await client.call_tool("get_user_info")&#10;        user_info = result.data&#10;        print(f"Azure user: {user_info['username']}")&#10;        print(f"Name: {user_info['name']}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开微软的授权页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to Microsoft's authorization page</p></details>

<p v-pre>2. 与您的微软账户( 工作、 学校或个人，以您的租户配置为基础) 签约。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Sign in with your Microsoft account (work, school, or personal based on your tenant configuration)</p></details>

<p v-pre>3. 给予请求的许可</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Grant the requested permissions</p></details>

<p v-pre>4. 等得到授权，你就会被回调</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. After authorization, you'll be redirected back</p></details>

<p v-pre>5. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. The client receives the token and can make authenticated requests</p></details>

**提示**

<p v-pre>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client caches tokens locally, so you won't need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details>

## 生产配置

**引入版本**　2.13.0

<p v-pre>对于在服务器重启时持续使用符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code> and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.azure import AzureProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = AzureProvider(&#10;    client_id="835f09b6-0f0f-40cc-85cb-f32c5829a149",&#10;    client_secret="your-client-secret",&#10;    tenant_id="08541b6e-646d-43de-a0eb-834e6713d6d5",&#10;    base_url="https://your-production-domain.com",&#10;    required_scopes=["your-scope"],&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production Azure App", auth=auth_provider)</code></pre>

**说明**

<p v-pre>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details>

<p v-pre>有关这些参数的完整细节，请参见 OAuth 代理文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

## 仅保存( 管理中的身份)。

**引入版本**　2.15.0

<p v-pre>对于您的服务器只需要验证进信符的部署——例如Azure Contain Apps 和管理身份——使用 <code>AzureJWTVerifier</code> 与 <code>RemoteAuthProvider</code> 而不是全 <code>AzureProvider</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For deployments where your server only needs to validate incoming tokens — such as Azure Container Apps with Managed Identity — use <code>AzureJWTVerifier</code> with <code>RemoteAuthProvider</code> instead of the full <code>AzureProvider</code>.</p></details>

<p v-pre>这样的模式在下列情况下是理想的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern is ideal when:</p></details>

<p v-pre>-您的基础设施处理认证(例如管理身份)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Your infrastructure handles authentication (e.g., Managed Identity)</p></details>

<p v-pre>-您不需要 OAuth 代理流( 不需要 <code>client_secret</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You don't need the OAuth proxy flow (no <code>client_secret</code> required)</p></details>

<p v-pre>-你只需要确认收到的Azure AD 令牌是有效的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You just need to verify that incoming Azure AD tokens are valid</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import RemoteAuthProvider&#10;from fastmcp.server.auth.providers.azure import AzureJWTVerifier&#10;from pydantic import AnyHttpUrl&#10;&#10;tenant_id = "your-tenant-id"&#10;client_id = "your-client-id"&#10;&#10;# AzureJWTVerifier auto-configures JWKS, issuer, and audience&#10;verifier = AzureJWTVerifier(&#10;    client_id=client_id,&#10;    tenant_id=tenant_id,&#10;    required_scopes=["access_as_user"],  # Scope names from Azure Portal&#10;)&#10;&#10;auth = RemoteAuthProvider(&#10;    token_verifier=verifier,&#10;    authorization_servers=[&#10;        AnyHttpUrl(f"https://login.microsoftonline.com/{tenant_id}/v2.0")&#10;    ],&#10;    base_url="https://your-container-app.azurecontainerapps.io",&#10;)&#10;&#10;mcp = FastMCP(name="Azure MI App", auth=auth)</code></pre>

<p v-pre><code>AzureJWTVerifier</code> 自动处理Azure的瞄准格式。 您在 API Expose 下，将瞄准镜名称写得和 Azure 门户网站中出现的名称完全一样(例如 <code>access_as_user</code> )。 验证者使用Azure在 <code>scp</code> 声称中给出的短式范围来验证器，同时在 OAuth 元数据中广告全URI范围(如 <code>api://your-client-id/access_as_user</code> )，这样 MCP 客户端知道要什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>AzureJWTVerifier</code> handles Azure's scope format automatically. You write scope names exactly as they appear in Azure Portal under Expose an API (e.g., <code>access_as_user</code>). The verifier validates tokens using the short-form scopes that Azure puts in the <code>scp</code> claim, while advertising the full URI scopes (e.g., <code>api://your-client-id/access_as_user</code>) in OAuth metadata so MCP clients know what to request.</p></details>

**说明**

<p v-pre>给阿苏尔政府，通过 <code>base_authority="login.microsoftonline.us"</code> 至 <code>AzureJWTVerifier</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For Azure Government, pass <code>base_authority="login.microsoftonline.us"</code> to <code>AzureJWTVerifier</code>.</p></details>

## 半边边( OBO)

**引入版本**　3.0.0

<p v-pre>半边边(OBO)流允许您 FastMCP 服务器，用于调用下游的 Microsoft API —— 类似 Microsoft Graph —— 使用认证用户的身份。 当一个用户认证到您的 MCP 服务器时，您会收到一个令牌，用于您的 API. OBO交换一个可以调用其他服务的新令牌，在整个链条中保持用户的身份和权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The On-Behalf-Of (OBO) flow allows your FastMCP server to call downstream Microsoft APIs—like Microsoft Graph—using the authenticated user's identity. When a user authenticates to your MCP server, you receive a token for your API. OBO exchanges that token for a new token that can call other services, maintaining the user's identity and permissions throughout the chain.</p></details>

<p v-pre>当您的工具需要访问微软服务中针对用户的数据时，这种模式是有用的：读取电子邮件，访问日历事件，查询SharePoint，或者其他需要用户上下文的Graph API操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern is useful when your tools need to access user-specific data from Microsoft services: reading emails, accessing calendar events, querying SharePoint, or any other Graph API operation that requires user context.</p></details>

**说明**

<p v-pre>OBO的功能需要 <code>azure</code> 的额外：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OBO features require the <code>azure</code> extra:</p></details>

`bash`

<pre v-pre><code>pip install 'fastmcp[azure]'</code></pre>

### Azure 门户设置

<p v-pre>OBO需要您 Azure App 注册中的额外配置，超出基本认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OBO requires additional configuration in your Azure App registration beyond basic authentication.</p></details>

#### 添加 API 权限

<p v-pre>在您的 App 注册中，导航到 API 权限，并添加您工具需要的 Microsoft Graph 权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your App registration, navigate to API permissions and add the Microsoft Graph permissions your tools will need.</p></details>

<p v-pre>- 点击添加权限 → 微软图表 → 授权权限</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Click Add a permission → Microsoft Graph → Delegated permissions</p></details>

<p v-pre>- 选择您使用大小写所需的权限(例如 <code>Mail.Read</code> , <code>Calendars.Read</code> , <code>User.Read</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Select the permissions required for your use case (e.g., <code>Mail.Read</code>, <code>Calendars.Read</code>, <code>User.Read</code>)</p></details>

<p v-pre>- 重复你需要调用的任何其他API</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Repeat for any other APIs you need to call</p></details>

**警告**

<p v-pre>只增加OBO的授权权限。 应用程序权限完全绕过用户上下文，不适合于OBO流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Only add delegated permissions for OBO. Application permissions bypass user context entirely and are inappropriate for the OBO flow.</p></details>

#### 赠款管理同意

<p v-pre>OBO需要管理员同意你加入的许可。 在API权限页面中，单击 Grant 管理员同意[你的组织].</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OBO requires admin consent for the permissions you've added. In the API permissions page, click Grant admin consent for [Your Organization].</p></details>

<p v-pre>未经管理员同意，OBO的符号交换会因 <code>AADSTS65001</code> 错误而失败，表示用户或管理员不同意使用该应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without admin consent, OBO token exchanges will fail with an <code>AADSTS65001</code> error indicating the user or administrator hasn't consented to use the application.</p></details>

**提示**

<p v-pre>为了发展，你可以只同意你自己的账户。 对于生产，Azure AD管理人必须给予全租户的同意。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For development, you can grant consent for just your own account. For production, an Azure AD administrator must grant tenant-wide consent.</p></details>

### 配置 OBO 的 Azure 提供器

<p v-pre><code>additional_authorize_scopes</code> 参数告诉Azure哪个下游API在初始授权时允许包含。 这些瞄准镜可以确定您的服务器以后可以通过OBO请求什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>additional_authorize_scopes</code> parameter tells Azure which downstream API permissions to include during the initial authorization. These scopes establish what your server can request through OBO later.</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.azure import AzureProvider&#10;&#10;auth_provider = AzureProvider(&#10;    client_id="your-client-id",&#10;    client_secret="your-client-secret",&#10;    tenant_id="your-tenant-id",&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["mcp-access"],  # Your API scope&#10;    # Include Graph scopes for OBO&#10;    additional_authorize_scopes=[&#10;        "https://graph.microsoft.com/Mail.Read",&#10;        "https://graph.microsoft.com/User.Read",&#10;        "offline_access",  # Enables refresh tokens&#10;    ],&#10;)&#10;&#10;mcp = FastMCP(name="Graph-Enabled Server", auth=auth_provider)</code></pre>

<p v-pre><code>additional_authorize_scopes</code> 所列范围是在初始 OAuth 流量期间请求的，但在收到的符上没有验证。 授权您服务器在稍后将用户的代号交换到下游 API 访问权限。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes listed in <code>additional_authorize_scopes</code> are requested during the initial OAuth flow but aren't validated on incoming tokens. They establish permission for your server to later exchange the user's token for downstream API access.</p></details>

**提示**

<p v-pre>对下游API使用完全合格的URI范围(如 <code>https://graph.microsoft.com/Mail.Read</code> ). 短表像 <code>Mail.Read</code> 为授权请求工作，但完全合格的URI更清晰，避免了模糊。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use fully-qualified scope URIs for downstream APIs (e.g., <code>https://graph.microsoft.com/Mail.Read</code>). Short forms like <code>Mail.Read</code> work for authorization requests, but fully-qualified URIs are clearer and avoid ambiguity.</p></details>

### 间接依赖

<p v-pre><code>EntraOBOToken</code> 依赖自动处理完整的OBO流量。 声明它与所需的范围默认为参数， FastMCP 在您函数运行前将用户的代号交换为下游的 API 代号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>EntraOBOToken</code> dependency handles the complete OBO flow automatically. Declare it as a parameter default with the scopes you need, and FastMCP exchanges the user's token for a downstream API token before your function runs.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.azure import AzureProvider, EntraOBOToken&#10;import httpx2&#10;&#10;auth_provider = AzureProvider(&#10;    client_id="your-client-id",&#10;    client_secret="your-client-secret",&#10;    tenant_id="your-tenant-id",&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["mcp-access"],&#10;    additional_authorize_scopes=[&#10;        "https://graph.microsoft.com/Mail.Read",&#10;        "https://graph.microsoft.com/User.Read",&#10;    ],&#10;)&#10;&#10;mcp = FastMCP(name="Email Reader", auth=auth_provider)&#10;&#10;@mcp.tool&#10;async def get_recent_emails(&#10;    count: int = 10,&#10;    graph_token: str = EntraOBOToken(["https://graph.microsoft.com/Mail.Read"]),&#10;) -&gt; list[dict]:&#10;    """Get the user's recent emails from Microsoft Graph."""&#10;    async with httpx2.AsyncClient() as client:&#10;        response = await client.get(&#10;            f"https://graph.microsoft.com/v1.0/me/messages?$top={count}",&#10;            headers={"Authorization": f"Bearer {graph_token}"},&#10;        )&#10;        response.raise_for_status()&#10;        data = response.json()&#10;&#10;    return [&#10;        {"subject": msg["subject"], "from": msg["from"]["emailAddress"]["address"]}&#10;        for msg in data.get("value", [])&#10;    ]</code></pre>

<p v-pre><code>graph_token</code> 参数为Microsoft Graph获得一个即时使用访问符。 FastMCP 透明地处理 OBO 交换——你的功能只是使用符号来调用 API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>graph_token</code> parameter receives a ready-to-use access token for Microsoft Graph. FastMCP handles the OBO exchange transparently—your function just uses the token to call the API.</p></details>

**警告**

<p v-pre>范围协调至关重要。 传到 <code>EntraOBOToken</code> 的瞄准镜必须是 <code>additional_authorize_scopes</code> 中瞄准镜的子集。 如果在OBO期间请求范围，而最初的授权中并未包含，则交换会失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scope alignment is critical. The scopes passed to <code>EntraOBOToken</code> must be a subset of the scopes in <code>additional_authorize_scopes</code>. If you request a scope during OBO that wasn't included in the initial authorization, the exchange will fail.</p></details>

**提示**

<p v-pre>对于高级的OBO方案，使用 <code>CurrentAccessToken()</code> 来获得用户的代币，然后用你的Azure证书直接构造一个 <code>azure.identity.aio.OnBehalfOfCredential</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced OBO scenarios, use <code>CurrentAccessToken()</code> to get the user's token, then construct an <code>azure.identity.aio.OnBehalfOfCredential</code> directly with your Azure credentials.</p></details>

**提示**

<p v-pre>Azure OBO与 FastMCP 的完整实例，请参看Pamela Fox关于OBO流量的博客文章，供Entra的 MCP 服务器使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a complete working example of Azure OBO with FastMCP, see Pamela Fox's blog post on OBO flow for Entra-based MCP servers.</p></details>

[Pamela Fox's blog post on OBO flow for Entra-based MCP servers](https://blog.pamelafox.org/2026/01/using-on-behalf-of-flow-for-entra-based.html)

## Azure AD B2C 双子宫

**引入版本**　3.3.0

<p v-pre>Azure AD B2C(商业对消费者)使用不同的端点，范围URI，以及比标准微软Entra ID更能表示符号的发行者。 <code>AzureProvider.from_b2c()</code> 工厂自动处理所有这些差异。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Azure AD B2C (Business-to-Consumer) uses different endpoints, scope URIs, and token issuers than standard Microsoft Entra ID. The <code>AzureProvider.from_b2c()</code> factory handles all of these differences automatically.</p></details>

**警告**

<p v-pre>Azure AD B2C不支持On-Beal-Of(OBO)流量。 如果下游需要OBO的API调用，则使用 <code>AzureProvider</code> 标准Entra ID代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Azure AD B2C does not support the On-Behalf-Of (OBO) flow. If you need OBO for downstream API calls, use <code>AzureProvider</code> with standard Entra ID instead.</p></details>

### 快速启动

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.azure import AzureProvider&#10;&#10;auth = AzureProvider.from_b2c(&#10;    tenant_name="mytenant",&#10;    policy_name="B2C_1_susi",&#10;    client_id="00000000-0000-0000-0000-000000000000",&#10;    client_secret="my-secret",&#10;    required_scopes=["mcp-access"],&#10;    base_url="https://myserver.com",&#10;)&#10;&#10;mcp = FastMCP("My App", auth=auth)</code></pre>

<p v-pre><code>from_b2c()</code> 自动获得以下值：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>from_b2c()</code> derives the following values automatically:</p></details>

<table v-pre><tbody><tr><th>衍生值</th><th>公式</th></tr><tr><td>主管部门主办单位</td><td><code>&#123;tenant_name&#125;.b2clogin.com</code></td></tr><tr><td>授权终点</td><td><code>https://&#123;tenant_name&#125;.b2clogin.com/&#123;tenant_name&#125;.onmicrosoft.com/&#123;policy_name&#125;/oauth2/v2.0/authorize</code></td></tr><tr><td>切换端点</td><td><code>https://&#123;tenant_name&#125;.b2clogin.com/&#123;tenant_name&#125;.onmicrosoft.com/&#123;policy_name&#125;/oauth2/v2.0/token</code></td></tr><tr><td>范围标识符 URI</td><td><code>https://&#123;tenant_name&#125;.onmicrosoft.com/&#123;client_id&#125;</code></td></tr></tbody></table>

**说明**

<p v-pre>B2C用户流量接受 <code>prompt=login</code> ，拒绝 <code>prompt=select_account</code> . <code>from_b2c()</code> 因此发送的根本没有 <code>prompt</code> ，而不是账户选择中描述的取账默认。 传 <code>extra_authorize_params=&#123;"prompt": "login"&#125;</code> ，使B2C用户重新进入其证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>B2C user flows accept <code>prompt=login</code> and reject <code>prompt=select_account</code>. <code>from_b2c()</code> therefore sends no <code>prompt</code> at all, rather than the account-picker default described under Account Selection. Pass <code>extra_authorize_params=&#123;"prompt": "login"&#125;</code> to make B2C users re-enter their credentials.</p></details>

### 托肯发行者验证

<p v-pre>B2C访问符在 <code>iss</code> 索赔中携带租户GUID(而不是 <code>.onmicrosoft.com</code> 名)，准确格式因政策和定制域配置而异。 <code>from_b2c()</code> 因此默认情况下禁用发行者验证;观众验证仍然强制执行令牌针对正确的应用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>B2C access tokens carry the tenant GUID (not the <code>.onmicrosoft.com</code> name) in the <code>iss</code> claim, and the exact format varies by policy and custom-domain configuration. <code>from_b2c()</code> therefore disables issuer validation by default; audience validation still enforces that tokens target the correct application.</p></details>

<p v-pre>已确认成功端对端登录后，请从解码的债权中读取实际 <code>iss</code> 值，并允许严格验证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once you have confirmed a successful end-to-end login, read the actual <code>iss</code> value from the decoded claims and enable strict validation:</p></details>

`python`

<pre v-pre><code>auth = AzureProvider.from_b2c(&#10;    tenant_name="mytenant",&#10;    policy_name="B2C_1_susi",&#10;    client_id="00000000-0000-0000-0000-000000000000",&#10;    client_secret="my-secret",&#10;    required_scopes=["mcp-access"],&#10;    base_url="https://myserver.com",&#10;    token_issuer="https://mytenant.b2clogin.com/11111111-2222-3333-4444-555555555555/v2.0/",&#10;)</code></pre>

### 自定义域

<p v-pre>若您的 B2C 租户使用自定义域(例如 )。 <code>auth.mycompany.com</code> 而不是 <code>mytenant.b2clogin.com</code> ，通过 <code>custom_domain</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your B2C tenant uses a custom domain (e.g. <code>auth.mycompany.com</code> instead of <code>mytenant.b2clogin.com</code>), pass it via <code>custom_domain</code>:</p></details>

[custom domain](https://learn.microsoft.com/en-us/azure/active-directory-b2c/custom-domain)

`python`

<pre v-pre><code>auth = AzureProvider.from_b2c(&#10;    tenant_name="mytenant",&#10;    policy_name="B2C_1_susi",&#10;    client_id="00000000-0000-0000-0000-000000000000",&#10;    client_secret="my-secret",&#10;    required_scopes=["mcp-access"],&#10;    base_url="https://myserver.com",&#10;    custom_domain="auth.mycompany.com",&#10;)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
