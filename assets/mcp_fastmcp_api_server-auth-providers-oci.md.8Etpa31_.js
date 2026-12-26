import{_ as t,o,c as n,a2 as r}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"fastmcp.server.auth.providers.oci","description":"","frontmatter":{"title":"fastmcp.server.auth.providers.oci","editLink":false,"prev":false,"next":false,"outline":2,"search":false},"headers":[],"relativePath":"mcp/fastmcp/api/server-auth-providers-oci.md","filePath":"mcp/fastmcp/api/server-auth-providers-oci.md"}'),a={name:"mcp/fastmcp/api/server-auth-providers-oci.md"};function i(s,e,c,p,m,l){return o(),n("div",null,[...e[0]||(e[0]=[r(`<h1 id="fastmcp-server-auth-providers-oci" tabindex="-1">fastmcp.server.auth.providers.oci <a class="header-anchor" href="#fastmcp-server-auth-providers-oci" aria-label="Permalink to &quot;fastmcp.server.auth.providers.oci&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-oci.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-oci" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>OCI OIDC供应商 FastMCP .</p><details class="mcp-en"><summary>英文对照</summary><p>OCI OIDC provider for FastMCP.</p></details><p>对提供者的拉动请求被提交到 fastmcp.</p><details class="mcp-en"><summary>英文对照</summary><p>The pull request for the provider is submitted to fastmcp.</p></details><p>这个模块提供OIDC执行，将 MCP 服务器与OCI整合。 您只需要 OCI 身份域的发现 URL，客户端 ID，客户端秘密，和基址。</p><details class="mcp-en"><summary>英文对照</summary><p>This module provides OIDC Implementation to integrate MCP servers with OCI. You only need OCI Identity Domain&#39;s discovery URL, client ID, client secret, and base URL.</p></details><p>后认证，您可以得到 OCI IAM 域名访问令牌。 授权不得使用OCI控制飞机。 您需要交换 OCI UPST 令牌的 IAM 域名访问令牌，以引用 OCI 控制平面 API。 下面的样本代码有获取_oci_signer函数，可以返回 OCI TokenExchangeSigner 对象。 您可以使用签名对象创建 OCI 服务对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Post Authentication, you get OCI IAM domain access token. That is not authorized to invoke OCI control plane. You need to exchange the IAM domain access token for OCI UPST token to invoke OCI control plane APIs. The sample code below has get_oci_signer function that returns OCI TokenExchangeSigner object. You can use the signer object to create OCI service object.</p></details><p>示例</p><details class="mcp-en"><summary>英文对照</summary><p>Example:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from fastmcp.server.auth.providers.oci import OCIProvider
from fastmcp.server.dependencies import get_access_token
from fastmcp.utilities.logging import get_logger

import os

import oci
from oci.auth.signers import TokenExchangeSigner

logger = get_logger(__name__)

# Load configuration from environment
config_url = os.environ.get(&quot;OCI_CONFIG_URL&quot;)  # OCI IAM Domain OIDC discovery URL
client_id = os.environ.get(&quot;OCI_CLIENT_ID&quot;)  # Client ID configured for the OCI IAM Domain Integrated Application
client_secret = os.environ.get(&quot;OCI_CLIENT_SECRET&quot;)  # Client secret configured for the OCI IAM Domain Integrated Application
iam_guid = os.environ.get(&quot;OCI_IAM_GUID&quot;)  # IAM GUID configured for the OCI IAM Domain

# Simple OCI OIDC protection
auth = OCIProvider(
    config_url=config_url,  # config URL is the OCI IAM Domain OIDC discovery URL
    client_id=client_id,  # This is same as the client ID configured for the OCI IAM Domain Integrated Application
    client_secret=client_secret,  # This is same as the client secret configured for the OCI IAM Domain Integrated Application
    required_scopes=[&quot;openid&quot;, &quot;profile&quot;, &quot;email&quot;],
    redirect_path=&quot;/auth/callback&quot;,
    base_url=&quot;http://localhost:8000&quot;,
)

# NOTE: For production use, replace this with a thread-safe cache implementation
# such as threading.Lock-protected dict or a proper caching library
_global_token_cache = {}  # In memory cache for OCI session token signer

def get_oci_signer() -&gt; TokenExchangeSigner:

    authntoken = get_access_token()
    tokenID = authntoken.claims.get(&quot;jti&quot;)
    token = authntoken.token

    # Check if the signer exists for the token ID in memory cache
    cached_signer = _global_token_cache.get(tokenID)
    logger.debug(f&quot;Global cached signer: {cached_signer}&quot;)
    if cached_signer:
        logger.debug(f&quot;Using globally cached signer for token ID: {tokenID}&quot;)
        return cached_signer

    # If the signer is not yet created for the token then create new OCI signer object
    logger.debug(f&quot;Creating new signer for token ID: {tokenID}&quot;)
    signer = TokenExchangeSigner(
        jwt_or_func=token,
        oci_domain_id=iam_guid.split(&quot;.&quot;)[0] if iam_guid else None,  # This is same as IAM GUID configured for the OCI IAM Domain
        client_id=client_id,  # This is same as the client ID configured for the OCI IAM Domain Integrated Application
        client_secret=client_secret,  # This is same as the client secret configured for the OCI IAM Domain Integrated Application
    )
    logger.debug(f&quot;Signer {signer} created for token ID: {tokenID}&quot;)

    #Cache the signer object in memory cache
    _global_token_cache[tokenID] = signer
    logger.debug(f&quot;Signer cached for token ID: {tokenID}&quot;)

    return signer

mcp = FastMCP(&quot;My Protected Server&quot;, auth=auth)</code></pre><h2 id="类" tabindex="-1">类 <a class="header-anchor" href="#类" aria-label="Permalink to &quot;类&quot;">​</a></h2><h3 id="ociprovider" tabindex="-1"><code>OCIProvider</code> <a class="header-anchor" href="#ociprovider" aria-label="Permalink to &quot;\`OCIProvider\`&quot;">​</a></h3><p>OCI IAM域名供应商实施 FastMCP .</p><details class="mcp-en"><summary>英文对照</summary><p>An OCI IAM Domain provider implementation for FastMCP.</p></details><p>这个提供者是一个完整的OCI集成，它准备使用只有配置URL，客户端ID，客户端秘密，和基础URL的功能。</p><details class="mcp-en"><summary>英文对照</summary><p>This provider is a complete OCI integration that&#39;s ready to use with just the configuration URL, client ID, client secret, and base URL.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,23)])])}const h=t(a,[["render",i]]);export{u as __pageData,h as default};
