---
title: "OCI IAM OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# OCI IAM OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/oci.mdx) · [中文站对照](https://fastmcp.cn/integrations/oci)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 OCI IAM 保护您的服务器 FastMCP OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with OCI IAM OAuth</p></details>

**引入版本**　2.13.0

<p v-pre>此指南可引导您使用 OCI IAM OAuth 来保护您的 FastMCP 服务器。 由于OCI IAM不支持动态客户端注册，这种集成使用OIDC代理模式将OCI的传统 OAuth 与 MCP 的认证要求进行桥接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using OCI IAM OAuth. Since OCI IAM doesn't support Dynamic Client Registration, this integration uses the OIDC Proxy pattern to bridge OCI's traditional OAuth with MCP's authentication requirements.</p></details>

[OIDC 代理](/mcp/fastmcp/servers/auth/oidc-proxy)

## 配置

### 前提条件

<p v-pre>1. OCI 云账户，可以在身份域创建集成应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. An OCI cloud Account with access to create an Integrated Application in an Identity Domain.</p></details>

<p v-pre>2. 您的 FastMCP 服务器的 URL (对于 dev 环境，它为 http://localhost:8000. ) 对于ProD环境，可以是 https://mcp.yourdomain.com ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (For dev environments, it is http://localhost:8000. For PROD environments, it could be https://mcp.yourdomain.com)</p></details>

### 步骤1:确保JWK的URL启用客户端访问

#### 导航到 OCI IAM 域设置

<p v-pre>登录OCI控制台( https://cloud.oracle.com OCI商业云). 从"身份和安全"菜单，打开域页。 在域列表页面中，选择您正在用于 MCP 认证的域。 打开设置标签。 点击“ 编辑域设置” 按钮。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Login to OCI console (https://cloud.oracle.com for OCI commercial cloud). From "Identity &amp; Security" menu, open Domains page. On the Domains list page, select the domain that you are using for MCP Authentication. Open Settings tab. Click on "Edit Domain Settings" button.</p></details>

![FastMCP 示例](/fastmcp-images/integrations/images/oci/ocieditdomainsettingsbutton.png)

#### 更新域设置

<p v-pre>启用截图中显示的“ 配置客户端访问” 复选框。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable "Configure client access" checkbox as shown in the screenshot.</p></details>

![FastMCP 示例](/fastmcp-images/integrations/images/oci/ocieditdomainsettings.png)

### Step2: 创建 OAuth 客户端用于 MCP 服务器认证

<p v-pre>遵循以下所述步骤创建一个 OAuth 客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Follow the Steps as mentioned below to create an OAuth client.</p></details>

#### 导航到 OCI IAM 集成应用程序

<p v-pre>登录OCI控制台( https://cloud.oracle.com OCI商业云). 从"身份和安全"菜单，打开域页。 在域列表页面上，选择您想要创建的域 MCP 服务器 OAuth 客户端。 如果您需要帮助查找域名列表页面，请参见Listing Identry Domains. 在细节页面上，选择集成应用程序。 显示域内应用列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Login to OCI console (https://cloud.oracle.com for OCI commercial cloud). From "Identity &amp; Security" menu, open Domains page. On the Domains list page, select the domain in which you want to create MCP server OAuth client. If you need help finding the list page for the domain, see Listing Identity Domains.. On the details page, select Integrated applications. A list of applications in the domain is displayed.</p></details>

[Listing Identity Domains.](https://docs.oracle.com/en-us/iaas/Content/Identity/domains/to-view-identity-domains.htm#view-identity-domains)

#### 添加集成应用程序

<p v-pre>选择添加应用程序。 在添加应用程序窗口中，选择机密应用程序。 选择启动工作流程。 在添加应用程序详情页面中，请输入名称和描述如下所示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Select Add application. In the Add application window, select Confidential Application. Select Launch workflow. In the Add application details page, Enter name and description as shown below.</p></details>

![FastMCP 示例](/fastmcp-images/integrations/images/oci/ociaddapplication.png)

#### 更新 OAuth 集成应用程序配置

<p v-pre>一旦创建集成应用程序，点击" OAuth 配置"标签。 点击"Edit OAuth 配置"按钮。 通过选择"将此应用程序配置为客户端现在"的无线电按钮来将应用程序配置为 OAuth 客户端。 选择“授权码”赠款类型。 如果您计划使用相同的 OAuth 客户端申请进行符号交换，也选择"客户证书"的赠款类型。 在样本中，我们将使用同一个客户端。 对于授权授予类型，请选择方向URL. 在大多数情况下，这将是 MCP 服务器URL，后面是"/auth/callback".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once the Integrated Application is created, Click on "OAuth configuration" tab. Click on "Edit OAuth configuration" button. Configure the application as OAuth client by selecting "Configure this application as a client now" radio button. Select "Authorization code" grant type. If you are planning to use the same OAuth client application for token exchange, select "Client credentials" grant type as well. In the sample, we will use the same client. For Authorization grant type, select redirect URL. In most cases, this will be the MCP server URL followed by "/auth/callback".</p></details>

![FastMCP 示例](/fastmcp-images/integrations/images/oci/ocioauthconfiguration.png)

#### 激活集成应用程序

<p v-pre>点击"提交"按钮更新 OAuth 客户端应用程序的配置。 注：您不需要做任何特殊配置来为客户端支持PKCE OAuth . 确保激活客户端应用程序。 请注意客户身份和客户秘密 在代码中配置 OCIProvider 时，您会使用这些值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click on "Submit" button to update OAuth configuration for the client application. Note: You don't need to do any special configuration to support PKCE for the OAuth client. Make sure to Activate the client application. Note down client ID and client secret for the application. You'll use these values when configuring the OCIProvider in your code.</p></details>

### 步骤3: FastMCP 配置

<p v-pre>创建您的 FastMCP 服务器与 <code>OCIProvider</code> 。 设定 <code>config_url</code> 到您身份域的OIDC 发现 URL, <code>https://&lt;IAM_GUID&gt;.identity.oraclecloud.com/.well-known/openid-configuration</code> ，并传递客户端ID和从步骤2中获取的秘密。 <code>required_scopes</code> 默认为 <code>["openid"]</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server with <code>OCIProvider</code>. Set <code>config_url</code> to your identity domain's OIDC discovery URL, <code>https://&lt;IAM_GUID&gt;.identity.oraclecloud.com/.well-known/openid-configuration</code>, and pass the client ID and secret from Step 2. <code>required_scopes</code> defaults to <code>["openid"]</code>.</p></details>

`python server.py`

<pre v-pre><code>import os&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.oci import OCIProvider&#10;&#10;auth_provider = OCIProvider(&#10;    config_url=os.environ["OCI_CONFIG_URL"],&#10;    client_id=os.environ["OCI_CLIENT_ID"],&#10;    client_secret=os.environ["OCI_CLIENT_SECRET"],&#10;    base_url="http://localhost:8000",&#10;    required_scopes=["openid", "profile", "email"],&#10;)&#10;&#10;mcp = FastMCP(name="OCI Secured App", auth=auth_provider)</code></pre>

<p v-pre>这就是你需要执行的 MCP 服务器认证针对OCI IAM. 然而，您可能想要使用一个认证的用户代号来引用OCI控制平面API，并传播身份到OCI控制平面，而不是使用服务用户账户。 在这种情况下，你需要执行象征性交换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is all you need to implement MCP server authentication against OCI IAM. However, you may want to use an authenticated user token to invoke OCI control plane APIs and propagate identity to the OCI control plane instead of using a service user account. In that case, you need to implement token exchange.</p></details>

### 步骤4:托肯交换设置(仅在 MCP 服务器需要与OCI控制计划交谈时)

<p v-pre>Token交换帮助您将登录用户的OCI IAM 令牌交换为OCI控制平面会话令牌，也称为UPST(User Principal Session Token). 更多关于交换物证的更多信息，请参见Workload身份联合会的博客文章。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token exchange helps you exchange a logged-in user's OCI IAM token for an OCI control plane session token, also known as UPST (User Principal Session Token). To learn more about token exchange, see the Workload Identity Federation blog post</p></details>

[Workload Identity Federation blog post](https://www.ateam-oracle.com/post/workload-identity-federation)

<p v-pre>用于交换符号，您需要配置身份传播信任。 上面的博客讨论使用 REST APIs 来建立信托。 然而，您也可以使用OCI CLI. 在使用下面的CLI命令之前，确保您创建了一个符号交换 OAuth 客户端。 在大多数情况下，您可以使用与上面创建的相同 OAuth 的客户端。 将下面的 CLI 命令中 <code>&lt;IAM_GUID&gt;</code> 和 <code>&lt;CLIENT_ID&gt;</code> 替换为您的实际值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For token exchange, you need to configure an identity propagation trust. The blog above discusses setting up the trust using REST APIs. However, you can also use OCI CLI. Before using the CLI command below, ensure that you have created a token exchange OAuth client. In most cases, you can use the same OAuth client that you created above. Replace <code>&lt;IAM_GUID&gt;</code> and <code>&lt;CLIENT_ID&gt;</code> in the CLI command below with your actual values.</p></details>

`bash`

<pre v-pre><code>oci identity-domains identity-propagation-trust create \&#10;--schemas '["urn:ietf:params:scim:schemas:oracle:idcs:IdentityPropagationTrust"]' \&#10;--public-key-endpoint "https://&lt;IAM_GUID&gt;.identity.oraclecloud.com/admin/v1/SigningCert/jwk" \&#10;--name "For Token Exchange" --type "JWT" \&#10;--issuer "https://identity.oraclecloud.com/" --active true \&#10;--endpoint "https://&lt;IAM_GUID&gt;.identity.oraclecloud.com" \&#10;--subject-claim-name "sub" --allow-impersonation false \&#10;--subject-mapping-attribute "username" \&#10;--subject-type "User" --client-claim-name "iss" \&#10;--client-claim-values '["https://identity.oraclecloud.com/"]' \&#10;--oauth-clients '["&lt;CLIENT_ID&gt;"]'</code></pre>

<p v-pre>要交换OCI 令牌的访问令牌，并创建一个签名对象，需要在 MCP 服务器中添加以下代码。 然后，您可以使用签名对象创建任意 OCI 控制平面客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To exchange access token for OCI token and create a signer object, you need to add below code in MCP server. You can then use the signer object to create any OCI control plane client.</p></details>

`python`

<pre v-pre><code>&#10;from fastmcp.server.dependencies import get_access_token&#10;from fastmcp.utilities.logging import get_logger&#10;from oci.auth.signers import TokenExchangeSigner&#10;import os&#10;&#10;logger = get_logger(__name__)&#10;&#10;# Load configuration from environment&#10;OCI_IAM_GUID = os.environ.get("OCI_IAM_GUID")&#10;OCI_CLIENT_ID = os.environ.get("OCI_CLIENT_ID")&#10;OCI_CLIENT_SECRET = os.environ.get("OCI_CLIENT_SECRET")&#10;&#10;_global_token_cache = {} #In memory cache for OCI session token signer&#10;&#10;def get_oci_signer() -&gt; TokenExchangeSigner:&#10;&#10;    authntoken = get_access_token()&#10;    tokenID = authntoken.claims.get("jti")&#10;    token = authntoken.token&#10;&#10;    #Check if the signer exists for the token ID in memory cache&#10;    cached_signer = _global_token_cache.get(tokenID)&#10;    logger.debug(f"Global cached signer: {cached_signer}")&#10;    if cached_signer:&#10;        logger.debug(f"Using globally cached signer for token ID: {tokenID}")&#10;        return cached_signer&#10;&#10;    #If the signer is not yet created for the token then create new OCI signer object&#10;    logger.debug(f"Creating new signer for token ID: {tokenID}")&#10;    signer = TokenExchangeSigner(&#10;        jwt_or_func=token,&#10;        oci_domain_id=OCI_IAM_GUID.split(".")[0] if OCI_IAM_GUID else "",&#10;        client_id=OCI_CLIENT_ID,&#10;        client_secret=OCI_CLIENT_SECRET,&#10;    )&#10;    logger.debug(f"Signer {signer} created for token ID: {tokenID}")&#10;&#10;    #Cache the signer object in memory cache&#10;    _global_token_cache[tokenID] = signer&#10;    logger.debug(f"Signer cached for token ID: {tokenID}")&#10;&#10;    return signer</code></pre>

## 运行 MCP 服务器

<p v-pre>一旦设置完成，运行 MCP 服务器，运行以下命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once the setup is complete, to run the MCP server, run the below command.</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py:mcp --transport http --port 8000</code></pre>

<p v-pre>要运行 MCP 客户端，运行以下命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To run MCP client, run the below command.</p></details>

`bash`

<pre v-pre><code>python3 client.py</code></pre>

<p v-pre>MCP 客户样本如下。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP Client sample is as below.</p></details>

`python client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    # The client will automatically handle OCI OAuth flows&#10;    async with Client("http://localhost:8000/mcp/", auth="oauth") as client:&#10;        # First-time connection will open OCI login in your browser&#10;        print("✓ Authenticated with OCI IAM")&#10;&#10;        tools = await client.list_tools()&#10;        print(f"🔧 Available tools ({len(tools)}):")&#10;        for tool in tools:&#10;            print(f"   - {tool.name}: {tool.description}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 OCI IAM 的登录页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to OCI IAM's login page</p></details>

<p v-pre>2. 与您的OCI 账户签约并给予请求的同意</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Sign in with your OCI account and grant the requested consent</p></details>

<p v-pre>3. 授权后，你将被重新引导回方向路径</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. After authorization, you'll be redirected back to the redirect path</p></details>

<p v-pre>4. 客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The client receives the token and can make authenticated requests</p></details>

## 生产配置

**引入版本**　2.13.0

<p v-pre>对于在服务器重启时持续进行符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code>, and <code>client_storage</code>:</p></details>

`python server.py`

<pre v-pre><code>&#10;import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.oci import OCIProvider&#10;&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;# Load configuration from environment&#10;# Production setup with encrypted persistent token storage&#10;auth_provider = OCIProvider(&#10;    config_url=os.environ.get("OCI_CONFIG_URL"),&#10;    client_id=os.environ.get("OCI_CLIENT_ID"),&#10;    client_secret=os.environ.get("OCI_CLIENT_SECRET"),&#10;    base_url=os.environ.get("BASE_URL", "https://your-production-domain.com"),&#10;&#10;    # Production token management&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(&#10;            host=os.environ["REDIS_HOST"],&#10;            port=int(os.environ["REDIS_PORT"])&#10;        ),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)&#10;&#10;mcp = FastMCP(name="Production OCI App", auth=auth_provider)</code></pre>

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
