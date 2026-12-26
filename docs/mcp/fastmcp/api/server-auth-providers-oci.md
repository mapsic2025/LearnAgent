---
title: "fastmcp.server.auth.providers.oci"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.oci

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-oci.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-oci)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OCI OIDC供应商 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OCI OIDC provider for FastMCP.</p></details>

<p v-pre>对提供者的拉动请求被提交到 fastmcp.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The pull request for the provider is submitted to fastmcp.</p></details>

<p v-pre>这个模块提供OIDC执行，将 MCP 服务器与OCI整合。 您只需要 OCI 身份域的发现 URL，客户端 ID，客户端秘密，和基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides OIDC Implementation to integrate MCP servers with OCI. You only need OCI Identity Domain's discovery URL, client ID, client secret, and base URL.</p></details>

<p v-pre>后认证，您可以得到 OCI IAM 域名访问令牌。 授权不得使用OCI控制飞机。 您需要交换 OCI UPST 令牌的 IAM 域名访问令牌，以引用 OCI 控制平面 API。 下面的样本代码有获取_oci_signer函数，可以返回 OCI TokenExchangeSigner 对象。 您可以使用签名对象创建 OCI 服务对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Post Authentication, you get OCI IAM domain access token. That is not authorized to invoke OCI control plane. You need to exchange the IAM domain access token for OCI UPST token to invoke OCI control plane APIs. The sample code below has get_oci_signer function that returns OCI TokenExchangeSigner object. You can use the signer object to create OCI service object.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.oci import OCIProvider&#10;from fastmcp.server.dependencies import get_access_token&#10;from fastmcp.utilities.logging import get_logger&#10;&#10;import os&#10;&#10;import oci&#10;from oci.auth.signers import TokenExchangeSigner&#10;&#10;logger = get_logger(__name__)&#10;&#10;# Load configuration from environment&#10;config_url = os.environ.get("OCI_CONFIG_URL")  # OCI IAM Domain OIDC discovery URL&#10;client_id = os.environ.get("OCI_CLIENT_ID")  # Client ID configured for the OCI IAM Domain Integrated Application&#10;client_secret = os.environ.get("OCI_CLIENT_SECRET")  # Client secret configured for the OCI IAM Domain Integrated Application&#10;iam_guid = os.environ.get("OCI_IAM_GUID")  # IAM GUID configured for the OCI IAM Domain&#10;&#10;# Simple OCI OIDC protection&#10;auth = OCIProvider(&#10;    config_url=config_url,  # config URL is the OCI IAM Domain OIDC discovery URL&#10;    client_id=client_id,  # This is same as the client ID configured for the OCI IAM Domain Integrated Application&#10;    client_secret=client_secret,  # This is same as the client secret configured for the OCI IAM Domain Integrated Application&#10;    required_scopes=["openid", "profile", "email"],&#10;    redirect_path="/auth/callback",&#10;    base_url="http://localhost:8000",&#10;)&#10;&#10;# NOTE: For production use, replace this with a thread-safe cache implementation&#10;# such as threading.Lock-protected dict or a proper caching library&#10;_global_token_cache = {}  # In memory cache for OCI session token signer&#10;&#10;def get_oci_signer() -&gt; TokenExchangeSigner:&#10;&#10;    authntoken = get_access_token()&#10;    tokenID = authntoken.claims.get("jti")&#10;    token = authntoken.token&#10;&#10;    # Check if the signer exists for the token ID in memory cache&#10;    cached_signer = _global_token_cache.get(tokenID)&#10;    logger.debug(f"Global cached signer: {cached_signer}")&#10;    if cached_signer:&#10;        logger.debug(f"Using globally cached signer for token ID: {tokenID}")&#10;        return cached_signer&#10;&#10;    # If the signer is not yet created for the token then create new OCI signer object&#10;    logger.debug(f"Creating new signer for token ID: {tokenID}")&#10;    signer = TokenExchangeSigner(&#10;        jwt_or_func=token,&#10;        oci_domain_id=iam_guid.split(".")[0] if iam_guid else None,  # This is same as IAM GUID configured for the OCI IAM Domain&#10;        client_id=client_id,  # This is same as the client ID configured for the OCI IAM Domain Integrated Application&#10;        client_secret=client_secret,  # This is same as the client secret configured for the OCI IAM Domain Integrated Application&#10;    )&#10;    logger.debug(f"Signer {signer} created for token ID: {tokenID}")&#10;&#10;    #Cache the signer object in memory cache&#10;    _global_token_cache[tokenID] = signer&#10;    logger.debug(f"Signer cached for token ID: {tokenID}")&#10;&#10;    return signer&#10;&#10;mcp = FastMCP("My Protected Server", auth=auth)</code></pre>

## 类

### `OCIProvider`

<p v-pre>OCI IAM域名供应商实施 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An OCI IAM Domain provider implementation for FastMCP.</p></details>

<p v-pre>这个提供者是一个完整的OCI集成，它准备使用只有配置URL，客户端ID，客户端秘密，和基础URL的功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider is a complete OCI integration that's ready to use with just the configuration URL, client ID, client secret, and base URL.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
