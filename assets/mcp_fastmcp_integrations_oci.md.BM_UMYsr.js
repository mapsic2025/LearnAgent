import{_ as t,o,c as n,a2 as a}from"./chunks/framework.B3-UceDD.js";const i="/LearnAgent/fastmcp-images/integrations/images/oci/ocieditdomainsettingsbutton.png",r="/LearnAgent/fastmcp-images/integrations/images/oci/ocieditdomainsettings.png",s="/LearnAgent/fastmcp-images/integrations/images/oci/ociaddapplication.png",c="/LearnAgent/fastmcp-images/integrations/images/oci/ocioauthconfiguration.png",C=JSON.parse('{"title":"OCI IAM OAuth 集成","description":"","frontmatter":{"title":"OCI IAM OAuth 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/oci.md","filePath":"mcp/fastmcp/integrations/oci.md"}'),u={name:"mcp/fastmcp/integrations/oci.md"};function p(l,e,d,m,h,g){return o(),n("div",null,[...e[0]||(e[0]=[a('<h1 id="oci-iam-oauth-集成" tabindex="-1">OCI IAM OAuth 集成 <a class="header-anchor" href="#oci-iam-oauth-集成" aria-label="Permalink to &quot;OCI IAM OAuth 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/oci.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/oci" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>使用 OCI IAM 保护您的服务器 FastMCP OAuth</p><details class="mcp-en"><summary>英文对照</summary><p>Secure your FastMCP server with OCI IAM OAuth</p></details><p><strong>引入版本</strong>　2.13.0</p><p>此指南可引导您使用 OCI IAM OAuth 来保护您的 FastMCP 服务器。 由于OCI IAM不支持动态客户端注册，这种集成使用OIDC代理模式将OCI的传统 OAuth 与 MCP 的认证要求进行桥接。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using OCI IAM OAuth. Since OCI IAM doesn&#39;t support Dynamic Client Registration, this integration uses the OIDC Proxy pattern to bridge OCI&#39;s traditional OAuth with MCP&#39;s authentication requirements.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oidc-proxy.html">OIDC 代理</a></p><h2 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to &quot;配置&quot;">​</a></h2><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>1. OCI 云账户，可以在身份域创建集成应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>1. An OCI cloud Account with access to create an Integrated Application in an Identity Domain.</p></details><p>2. 您的 FastMCP 服务器的 URL (对于 dev 环境，它为 http://localhost:8000. ) 对于ProD环境，可以是 https://mcp.yourdomain.com ).</p><details class="mcp-en"><summary>英文对照</summary><p>2. Your FastMCP server&#39;s URL (For dev environments, it is http://localhost:8000. For PROD environments, it could be https://mcp.yourdomain.com)</p></details><h3 id="步骤1-确保jwk的url启用客户端访问" tabindex="-1">步骤1:确保JWK的URL启用客户端访问 <a class="header-anchor" href="#步骤1-确保jwk的url启用客户端访问" aria-label="Permalink to &quot;步骤1:确保JWK的URL启用客户端访问&quot;">​</a></h3><h4 id="导航到-oci-iam-域设置" tabindex="-1">导航到 OCI IAM 域设置 <a class="header-anchor" href="#导航到-oci-iam-域设置" aria-label="Permalink to &quot;导航到 OCI IAM 域设置&quot;">​</a></h4><p>登录OCI控制台( https://cloud.oracle.com OCI商业云). 从&quot;身份和安全&quot;菜单，打开域页。 在域列表页面中，选择您正在用于 MCP 认证的域。 打开设置标签。 点击“ 编辑域设置” 按钮。</p><details class="mcp-en"><summary>英文对照</summary><p>Login to OCI console (https://cloud.oracle.com for OCI commercial cloud). From &quot;Identity &amp; Security&quot; menu, open Domains page. On the Domains list page, select the domain that you are using for MCP Authentication. Open Settings tab. Click on &quot;Edit Domain Settings&quot; button.</p></details><p><img src="'+i+'" alt="FastMCP 示例"></p><h4 id="更新域设置" tabindex="-1">更新域设置 <a class="header-anchor" href="#更新域设置" aria-label="Permalink to &quot;更新域设置&quot;">​</a></h4><p>启用截图中显示的“ 配置客户端访问” 复选框。</p><details class="mcp-en"><summary>英文对照</summary><p>Enable &quot;Configure client access&quot; checkbox as shown in the screenshot.</p></details><p><img src="'+r+'" alt="FastMCP 示例"></p><h3 id="step2-创建-oauth-客户端用于-mcp-服务器认证" tabindex="-1">Step2: 创建 OAuth 客户端用于 MCP 服务器认证 <a class="header-anchor" href="#step2-创建-oauth-客户端用于-mcp-服务器认证" aria-label="Permalink to &quot;Step2: 创建 OAuth 客户端用于 MCP 服务器认证&quot;">​</a></h3><p>遵循以下所述步骤创建一个 OAuth 客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>Follow the Steps as mentioned below to create an OAuth client.</p></details><h4 id="导航到-oci-iam-集成应用程序" tabindex="-1">导航到 OCI IAM 集成应用程序 <a class="header-anchor" href="#导航到-oci-iam-集成应用程序" aria-label="Permalink to &quot;导航到 OCI IAM 集成应用程序&quot;">​</a></h4><p>登录OCI控制台( https://cloud.oracle.com OCI商业云). 从&quot;身份和安全&quot;菜单，打开域页。 在域列表页面上，选择您想要创建的域 MCP 服务器 OAuth 客户端。 如果您需要帮助查找域名列表页面，请参见Listing Identry Domains. 在细节页面上，选择集成应用程序。 显示域内应用列表。</p><details class="mcp-en"><summary>英文对照</summary><p>Login to OCI console (https://cloud.oracle.com for OCI commercial cloud). From &quot;Identity &amp; Security&quot; menu, open Domains page. On the Domains list page, select the domain in which you want to create MCP server OAuth client. If you need help finding the list page for the domain, see Listing Identity Domains.. On the details page, select Integrated applications. A list of applications in the domain is displayed.</p></details><p><a href="https://docs.oracle.com/en-us/iaas/Content/Identity/domains/to-view-identity-domains.htm#view-identity-domains" target="_blank" rel="noreferrer">Listing Identity Domains.</a></p><h4 id="添加集成应用程序" tabindex="-1">添加集成应用程序 <a class="header-anchor" href="#添加集成应用程序" aria-label="Permalink to &quot;添加集成应用程序&quot;">​</a></h4><p>选择添加应用程序。 在添加应用程序窗口中，选择机密应用程序。 选择启动工作流程。 在添加应用程序详情页面中，请输入名称和描述如下所示。</p><details class="mcp-en"><summary>英文对照</summary><p>Select Add application. In the Add application window, select Confidential Application. Select Launch workflow. In the Add application details page, Enter name and description as shown below.</p></details><p><img src="'+s+'" alt="FastMCP 示例"></p><h4 id="更新-oauth-集成应用程序配置" tabindex="-1">更新 OAuth 集成应用程序配置 <a class="header-anchor" href="#更新-oauth-集成应用程序配置" aria-label="Permalink to &quot;更新 OAuth 集成应用程序配置&quot;">​</a></h4><p>一旦创建集成应用程序，点击&quot; OAuth 配置&quot;标签。 点击&quot;Edit OAuth 配置&quot;按钮。 通过选择&quot;将此应用程序配置为客户端现在&quot;的无线电按钮来将应用程序配置为 OAuth 客户端。 选择“授权码”赠款类型。 如果您计划使用相同的 OAuth 客户端申请进行符号交换，也选择&quot;客户证书&quot;的赠款类型。 在样本中，我们将使用同一个客户端。 对于授权授予类型，请选择方向URL. 在大多数情况下，这将是 MCP 服务器URL，后面是&quot;/auth/callback&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>Once the Integrated Application is created, Click on &quot;OAuth configuration&quot; tab. Click on &quot;Edit OAuth configuration&quot; button. Configure the application as OAuth client by selecting &quot;Configure this application as a client now&quot; radio button. Select &quot;Authorization code&quot; grant type. If you are planning to use the same OAuth client application for token exchange, select &quot;Client credentials&quot; grant type as well. In the sample, we will use the same client. For Authorization grant type, select redirect URL. In most cases, this will be the MCP server URL followed by &quot;/auth/callback&quot;.</p></details><p><img src="'+c+`" alt="FastMCP 示例"></p><h4 id="激活集成应用程序" tabindex="-1">激活集成应用程序 <a class="header-anchor" href="#激活集成应用程序" aria-label="Permalink to &quot;激活集成应用程序&quot;">​</a></h4><p>点击&quot;提交&quot;按钮更新 OAuth 客户端应用程序的配置。 注：您不需要做任何特殊配置来为客户端支持PKCE OAuth . 确保激活客户端应用程序。 请注意客户身份和客户秘密 在代码中配置 OCIProvider 时，您会使用这些值。</p><details class="mcp-en"><summary>英文对照</summary><p>Click on &quot;Submit&quot; button to update OAuth configuration for the client application. Note: You don&#39;t need to do any special configuration to support PKCE for the OAuth client. Make sure to Activate the client application. Note down client ID and client secret for the application. You&#39;ll use these values when configuring the OCIProvider in your code.</p></details><h3 id="步骤3-fastmcp-配置" tabindex="-1">步骤3: FastMCP 配置 <a class="header-anchor" href="#步骤3-fastmcp-配置" aria-label="Permalink to &quot;步骤3: FastMCP 配置&quot;">​</a></h3><p>创建您的 FastMCP 服务器与 <code>OCIProvider</code> 。 设定 <code>config_url</code> 到您身份域的OIDC 发现 URL, <code>https://&lt;IAM_GUID&gt;.identity.oraclecloud.com/.well-known/openid-configuration</code> ，并传递客户端ID和从步骤2中获取的秘密。 <code>required_scopes</code> 默认为 <code>[&quot;openid&quot;]</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Create your FastMCP server with <code>OCIProvider</code>. Set <code>config_url</code> to your identity domain&#39;s OIDC discovery URL, <code>https://&lt;IAM_GUID&gt;.identity.oraclecloud.com/.well-known/openid-configuration</code>, and pass the client ID and secret from Step 2. <code>required_scopes</code> defaults to <code>[&quot;openid&quot;]</code>.</p></details><p><code>python server.py</code></p><pre><code>import os

from fastmcp import FastMCP
from fastmcp.server.auth.providers.oci import OCIProvider

auth_provider = OCIProvider(
    config_url=os.environ[&quot;OCI_CONFIG_URL&quot;],
    client_id=os.environ[&quot;OCI_CLIENT_ID&quot;],
    client_secret=os.environ[&quot;OCI_CLIENT_SECRET&quot;],
    base_url=&quot;http://localhost:8000&quot;,
    required_scopes=[&quot;openid&quot;, &quot;profile&quot;, &quot;email&quot;],
)

mcp = FastMCP(name=&quot;OCI Secured App&quot;, auth=auth_provider)</code></pre><p>这就是你需要执行的 MCP 服务器认证针对OCI IAM. 然而，您可能想要使用一个认证的用户代号来引用OCI控制平面API，并传播身份到OCI控制平面，而不是使用服务用户账户。 在这种情况下，你需要执行象征性交换。</p><details class="mcp-en"><summary>英文对照</summary><p>This is all you need to implement MCP server authentication against OCI IAM. However, you may want to use an authenticated user token to invoke OCI control plane APIs and propagate identity to the OCI control plane instead of using a service user account. In that case, you need to implement token exchange.</p></details><h3 id="步骤4-托肯交换设置-仅在-mcp-服务器需要与oci控制计划交谈时" tabindex="-1">步骤4:托肯交换设置(仅在 MCP 服务器需要与OCI控制计划交谈时) <a class="header-anchor" href="#步骤4-托肯交换设置-仅在-mcp-服务器需要与oci控制计划交谈时" aria-label="Permalink to &quot;步骤4:托肯交换设置(仅在 MCP 服务器需要与OCI控制计划交谈时)&quot;">​</a></h3><p>Token交换帮助您将登录用户的OCI IAM 令牌交换为OCI控制平面会话令牌，也称为UPST(User Principal Session Token). 更多关于交换物证的更多信息，请参见Workload身份联合会的博客文章。</p><details class="mcp-en"><summary>英文对照</summary><p>Token exchange helps you exchange a logged-in user&#39;s OCI IAM token for an OCI control plane session token, also known as UPST (User Principal Session Token). To learn more about token exchange, see the Workload Identity Federation blog post</p></details><p><a href="https://www.ateam-oracle.com/post/workload-identity-federation" target="_blank" rel="noreferrer">Workload Identity Federation blog post</a></p><p>用于交换符号，您需要配置身份传播信任。 上面的博客讨论使用 REST APIs 来建立信托。 然而，您也可以使用OCI CLI. 在使用下面的CLI命令之前，确保您创建了一个符号交换 OAuth 客户端。 在大多数情况下，您可以使用与上面创建的相同 OAuth 的客户端。 将下面的 CLI 命令中 <code>&lt;IAM_GUID&gt;</code> 和 <code>&lt;CLIENT_ID&gt;</code> 替换为您的实际值。</p><details class="mcp-en"><summary>英文对照</summary><p>For token exchange, you need to configure an identity propagation trust. The blog above discusses setting up the trust using REST APIs. However, you can also use OCI CLI. Before using the CLI command below, ensure that you have created a token exchange OAuth client. In most cases, you can use the same OAuth client that you created above. Replace <code>&lt;IAM_GUID&gt;</code> and <code>&lt;CLIENT_ID&gt;</code> in the CLI command below with your actual values.</p></details><p><code>bash</code></p><pre><code>oci identity-domains identity-propagation-trust create \\
--schemas &#39;[&quot;urn:ietf:params:scim:schemas:oracle:idcs:IdentityPropagationTrust&quot;]&#39; \\
--public-key-endpoint &quot;https://&lt;IAM_GUID&gt;.identity.oraclecloud.com/admin/v1/SigningCert/jwk&quot; \\
--name &quot;For Token Exchange&quot; --type &quot;JWT&quot; \\
--issuer &quot;https://identity.oraclecloud.com/&quot; --active true \\
--endpoint &quot;https://&lt;IAM_GUID&gt;.identity.oraclecloud.com&quot; \\
--subject-claim-name &quot;sub&quot; --allow-impersonation false \\
--subject-mapping-attribute &quot;username&quot; \\
--subject-type &quot;User&quot; --client-claim-name &quot;iss&quot; \\
--client-claim-values &#39;[&quot;https://identity.oraclecloud.com/&quot;]&#39; \\
--oauth-clients &#39;[&quot;&lt;CLIENT_ID&gt;&quot;]&#39;</code></pre><p>要交换OCI 令牌的访问令牌，并创建一个签名对象，需要在 MCP 服务器中添加以下代码。 然后，您可以使用签名对象创建任意 OCI 控制平面客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>To exchange access token for OCI token and create a signer object, you need to add below code in MCP server. You can then use the signer object to create any OCI control plane client.</p></details><p><code>python</code></p><pre><code>
from fastmcp.server.dependencies import get_access_token
from fastmcp.utilities.logging import get_logger
from oci.auth.signers import TokenExchangeSigner
import os

logger = get_logger(__name__)

# Load configuration from environment
OCI_IAM_GUID = os.environ.get(&quot;OCI_IAM_GUID&quot;)
OCI_CLIENT_ID = os.environ.get(&quot;OCI_CLIENT_ID&quot;)
OCI_CLIENT_SECRET = os.environ.get(&quot;OCI_CLIENT_SECRET&quot;)

_global_token_cache = {} #In memory cache for OCI session token signer

def get_oci_signer() -&gt; TokenExchangeSigner:

    authntoken = get_access_token()
    tokenID = authntoken.claims.get(&quot;jti&quot;)
    token = authntoken.token

    #Check if the signer exists for the token ID in memory cache
    cached_signer = _global_token_cache.get(tokenID)
    logger.debug(f&quot;Global cached signer: {cached_signer}&quot;)
    if cached_signer:
        logger.debug(f&quot;Using globally cached signer for token ID: {tokenID}&quot;)
        return cached_signer

    #If the signer is not yet created for the token then create new OCI signer object
    logger.debug(f&quot;Creating new signer for token ID: {tokenID}&quot;)
    signer = TokenExchangeSigner(
        jwt_or_func=token,
        oci_domain_id=OCI_IAM_GUID.split(&quot;.&quot;)[0] if OCI_IAM_GUID else &quot;&quot;,
        client_id=OCI_CLIENT_ID,
        client_secret=OCI_CLIENT_SECRET,
    )
    logger.debug(f&quot;Signer {signer} created for token ID: {tokenID}&quot;)

    #Cache the signer object in memory cache
    _global_token_cache[tokenID] = signer
    logger.debug(f&quot;Signer cached for token ID: {tokenID}&quot;)

    return signer</code></pre><h2 id="运行-mcp-服务器" tabindex="-1">运行 MCP 服务器 <a class="header-anchor" href="#运行-mcp-服务器" aria-label="Permalink to &quot;运行 MCP 服务器&quot;">​</a></h2><p>一旦设置完成，运行 MCP 服务器，运行以下命令。</p><details class="mcp-en"><summary>英文对照</summary><p>Once the setup is complete, to run the MCP server, run the below command.</p></details><p><code>bash</code></p><pre><code>fastmcp run server.py:mcp --transport http --port 8000</code></pre><p>要运行 MCP 客户端，运行以下命令。</p><details class="mcp-en"><summary>英文对照</summary><p>To run MCP client, run the below command.</p></details><p><code>bash</code></p><pre><code>python3 client.py</code></pre><p>MCP 客户样本如下。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP Client sample is as below.</p></details><p><code>python client.py</code></p><pre><code>from fastmcp import Client
import asyncio

async def main():
    # The client will automatically handle OCI OAuth flows
    async with Client(&quot;http://localhost:8000/mcp/&quot;, auth=&quot;oauth&quot;) as client:
        # First-time connection will open OCI login in your browser
        print(&quot;✓ Authenticated with OCI IAM&quot;)

        tools = await client.list_tools()
        print(f&quot;🔧 Available tools ({len(tools)}):&quot;)
        for tool in tools:
            print(f&quot;   - {tool.name}: {tool.description}&quot;)

if __name__ == &quot;__main__&quot;:
    asyncio.run(main())</code></pre><p>当您第一次运行客户端时：</p><details class="mcp-en"><summary>英文对照</summary><p>When you run the client for the first time:</p></details><p>1. 您的浏览器将打开 OCI IAM 的登录页面</p><details class="mcp-en"><summary>英文对照</summary><p>1. Your browser will open to OCI IAM&#39;s login page</p></details><p>2. 与您的OCI 账户签约并给予请求的同意</p><details class="mcp-en"><summary>英文对照</summary><p>2. Sign in with your OCI account and grant the requested consent</p></details><p>3. 授权后，你将被重新引导回方向路径</p><details class="mcp-en"><summary>英文对照</summary><p>3. After authorization, you&#39;ll be redirected back to the redirect path</p></details><p>4. 客户端收到信使，可以提出认证请求</p><details class="mcp-en"><summary>英文对照</summary><p>4. The client receives the token and can make authenticated requests</p></details><h2 id="生产配置" tabindex="-1">生产配置 <a class="header-anchor" href="#生产配置" aria-label="Permalink to &quot;生产配置&quot;">​</a></h2><p><strong>引入版本</strong>　2.13.0</p><p>对于在服务器重启时持续进行符号管理的生产部署，配置 <code>jwt_signing_key</code> 和 <code>client_storage</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>For production deployments with persistent token management across server restarts, configure <code>jwt_signing_key</code>, and <code>client_storage</code>:</p></details><p><code>python server.py</code></p><pre><code>
import os
from fastmcp import FastMCP
from fastmcp.server.auth.providers.oci import OCIProvider

from key_value.aio.stores.redis import RedisStore
from key_value.aio.wrappers.encryption import FernetEncryptionWrapper
from cryptography.fernet import Fernet

# Load configuration from environment
# Production setup with encrypted persistent token storage
auth_provider = OCIProvider(
    config_url=os.environ.get(&quot;OCI_CONFIG_URL&quot;),
    client_id=os.environ.get(&quot;OCI_CLIENT_ID&quot;),
    client_secret=os.environ.get(&quot;OCI_CLIENT_SECRET&quot;),
    base_url=os.environ.get(&quot;BASE_URL&quot;, &quot;https://your-production-domain.com&quot;),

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

mcp = FastMCP(name=&quot;Production OCI App&quot;, auth=auth_provider)</code></pre><p><strong>说明</strong></p><p>参数 ( <code>jwt_signing_key</code> 和 <code>client_storage</code> ) 合作确保符和客户端注册在服务器重启后幸存。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 在环境变量中存储秘密，并使用像 Redis 这样的持久存储后端进行分布式部署。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters (<code>jwt_signing_key</code> and <code>client_storage</code>) work together to ensure tokens and client registrations survive server restarts. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. Store secrets in environment variables and use a persistent storage backend like Redis for distributed deployments.</p></details><p>有关这些参数的完整细节，请参见 OAuth 代理文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For complete details on these parameters, see the OAuth Proxy documentation.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><p><strong>提示</strong></p><p>客户端在本地缓存符，因此您不需要为后续运行重新认证，除非该符符过期或您明确清除缓存。</p><details class="mcp-en"><summary>英文对照</summary><p>The client caches tokens locally, so you won&#39;t need to re-authenticate for subsequent runs unless the token expires or you explicitly clear the cache.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,101)])])}const q=t(u,[["render",p]]);export{C as __pageData,q as default};
