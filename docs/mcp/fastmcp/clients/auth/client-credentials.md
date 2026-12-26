---
title: "机器间认证"
editLink: false
prev: false
next: false
outline: 2
---

# 机器间认证

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/auth/client-credentials.mdx) · [中文站对照](https://fastmcp.cn/clients/auth/client-credentials)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>认证您的客户端 FastMCP 到一个没有浏览器的保护服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authenticate your FastMCP client to a protected server without a browser.</p></details>

**引入版本**　4.0.0

**提示**

<p v-pre>机对机认证仅与基于HTTP的传输相关。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Machine-to-machine authentication is only relevant for HTTP-based transports.</p></details>

<p v-pre>当一个 FastMCP 客户端在没有人类现货的情况下运行——后端服务，预定任务，CI管道，一个 MCP 服务器调用另一个——它不能完成基于浏览器的 OAuth 流量。 相反，它使用 OAuth 2.0 客户端证书授权认证自己：客户端直接向授权服务器提交自己的证书，接收访问令牌，并将该令牌附在每一份请求上。 没有方向、同意屏幕和用户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a FastMCP client runs without a human present — a backend service, a scheduled job, a CI pipeline, one MCP server calling another — it cannot complete the browser-based OAuth flow. Instead it authenticates as itself using the OAuth 2.0 client credentials grant: the client presents its own credentials directly to the authorization server, receives an access token, and attaches that token to every request. There is no redirect, no consent screen, and no user.</p></details>

[OAuth 认证](/mcp/fastmcp/clients/auth/oauth)

<p v-pre>FastMCP 为此提供了三个提供者，所有执行 <code>httpx2.Auth</code> 接口，因此它们会像其他客户端认证选项一样，掉入相同的 <code>auth=</code> 参数。 您通过 MCP 服务器 URL，而不是一个符号的终点——符号的终点是从服务器的 OAuth 元数据中发现的，与交互式的 <code>OAuth</code> 帮助器完全一样。 和 <code>OAuth</code> 一样，你可以完全省略URL，让传输提供。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides three providers for this, all implementing the <code>httpx2.Auth</code> interface so they drop into the same <code>auth=</code> parameter as every other client auth option. You pass the MCP server URL, not a token endpoint — the token endpoint is discovered from the server's OAuth metadata, exactly as the interactive <code>OAuth</code> helper does. As with <code>OAuth</code>, you can omit the URL entirely and let the transport supply it.</p></details>

## 客户身份和秘密

<p v-pre>常见案件是预先注册的客户端，并有身份证和秘密。 使用 <code>ClientCredentialsOAuthProvider</code> 并传递到您的 <code>Client</code> 或传输的 <code>auth</code> 参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The common case is a pre-registered client with an ID and a secret. Use <code>ClientCredentialsOAuthProvider</code> and pass it to the <code>auth</code> parameter of your <code>Client</code> or transport:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import ClientCredentialsOAuthProvider&#10;&#10;auth = ClientCredentialsOAuthProvider(&#10;    client_id="my-client-id",&#10;    client_secret="my-client-secret",&#10;    scopes=["read", "write"],&#10;    issuer="https://auth.example.com",&#10;)&#10;&#10;async with Client("https://example.com/mcp", auth=auth) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>提供者发现授权服务器，交换访问符的证书，并将该符作为存储器缓存，以用于客户端的生命。 当该令牌过期时，它会在下次请求时自动重新获得。 因为重新获得一个符号是单一的非交互请求，所以符号默认在内存中被持有，没有警告——不同于交互式 <code>OAuth</code> 流，在重启成本上丢失缓存一无所有。 缓存的符号被客户端ID隔离，请求范围，以及配置的发行者，因此更改 <code>issuer</code> 获得一个新的符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider discovers the authorization server, exchanges the credentials for an access token, and caches the token in memory for the life of the client. When the token expires it is re-acquired automatically on the next request. Because re-acquiring a token is a single non-interactive request, tokens are held in memory by default with no warning — unlike the interactive <code>OAuth</code> flow, losing the cache on restart costs nothing. Cached tokens are isolated by client ID, requested scopes, and configured issuer, so changing <code>issuer</code> acquires a new token.</p></details>

<p v-pre>总是通过 <code>issuer</code> ，签发您证书的授权服务器的发行者标识符。 没有它， MCP 服务器决定哪个授权服务器接收它们，因此恶意或失密的服务器可以给自己的授权服务器做广告，收集你的客户端秘密或签名断言。 有了 <code>issuer</code> 设定，提供者只向一个授权服务器发送证书，其发现的元数据名称是发行者，否则会用 <code>OAuthFlowError</code> 停止。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Always pass <code>issuer</code>, the issuer identifier of the authorization server that issued your credentials. Without it, the MCP server decides which authorization server receives them, so a malicious or compromised server can advertise its own authorization server and collect your client secret or signed assertion. With <code>issuer</code> set, the provider only sends credentials to an authorization server whose discovered metadata names that issuer, and otherwise stops with an <code>OAuthFlowError</code>.</p></details>

<p v-pre>Omitting <code>issuer</code> 仍然支持兼容性并发出一个 <code>MCPDeprecationWarning</code> ;单是升级并不能约束现有的证书。 设置 <code>issuer</code> 当升级时，并旋转可能已经发送到一个不可信服务器的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Omitting <code>issuer</code> remains supported for compatibility and emits an <code>MCPDeprecationWarning</code>; upgrading alone does not bind existing credentials. Set <code>issuer</code> when upgrading, and rotate credentials that may already have been sent to an untrusted server.</p></details>

### `ClientCredentialsOAuthProvider` 参数

<p v-pre>- <code>mcp_url</code> ( <code>str</code> ，可选):完全URL到 MCP 端点。 将提供者传递到 <code>Client(auth=...)</code> 时关闭——传输自动提供URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_url</code> (<code>str</code>, optional): Full URL to the MCP endpoint. Omit it when passing the provider to <code>Client(auth=...)</code> — the transport supplies the URL automatically.</p></details>

<p v-pre>- <code>client_id</code> ( <code>str</code> ，要求):预先注册的 OAuth 客户身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code> (<code>str</code>, required): The pre-registered OAuth client ID.</p></details>

<p v-pre>- <code>client_secret</code> ( <code>str</code> ，要求): OAuth 客户端秘密。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_secret</code> (<code>str</code>, required): The OAuth client secret.</p></details>

<p v-pre>- <code>scopes</code> ( <code>str | list[str]</code> ，可选):请求的范围，作为空格分隔的字符串或列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code> (<code>str | list[str]</code>, optional): Scopes to request, as a space-separated string or a list.</p></details>

<p v-pre>- <code>token_endpoint_auth_method</code> ( <code>"client_secret_basic" | "client_secret_post"</code> ，可选):如何将证书呈交到符号端点。 默认为 <code>"client_secret_basic"</code> (一个 HTTP Basic <code>Authorization</code> 头); 使用 <code>"client_secret_post"</code> 将其发送到请求体中代替。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_endpoint_auth_method</code> (<code>"client_secret_basic" | "client_secret_post"</code>, optional): How the credentials are presented to the token endpoint. Defaults to <code>"client_secret_basic"</code> (an HTTP Basic <code>Authorization</code> header); use <code>"client_secret_post"</code> to send them in the request body instead.</p></details>

<p v-pre>- <code>issuer</code> ( <code>str</code> ，可选): 4.1.2 签发这些证书的授权服务器的发行方标识。 证书只发给授权服务器，其发现的元数据名称为此发行者。 总是设。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>issuer</code> (<code>str</code>, optional): 4.1.2 The issuer identifier of the authorization server that issued these credentials. Credentials are only sent to an authorization server whose discovered metadata names this issuer. Always set it.</p></details>

<p v-pre>- <code>token_storage</code> ( <code>AsyncKeyValue</code> ，可选):用于获得的代币的密钥价值商店。 默认为内存存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_storage</code> (<code>AsyncKeyValue</code>, optional): A key-value store for the acquired token. Defaults to in-memory storage.</p></details>

## 私人密钥 JWT

<p v-pre>一些授权服务器要求客户端用一个签名的JWT断言( RFC 7523 <code>private_key_jwt</code> )来证明自己的身份，而不是共享秘密。 这与工作量身份联合会是共同的，联合会的说法来自云身份提供者。 使用 <code>PrivateKeyJWTOAuthProvider</code> 并提供一个 <code>assertion_provider</code> ——一个接收授权服务器的发行器标识符(所需的JWT受众)的Async回调器，并返回断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some authorization servers require the client to prove its identity with a signed JWT assertion (RFC 7523 <code>private_key_jwt</code>) instead of a shared secret. This is common with workload identity federation, where the assertion comes from a cloud identity provider. Use <code>PrivateKeyJWTOAuthProvider</code> and supply an <code>assertion_provider</code> — an async callback that receives the authorization server's issuer identifier (the required JWT audience) and returns the assertion.</p></details>

<p v-pre>使用 <code>SignedJWTParameters</code> 构建回调：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a locally signed assertion, build the callback with <code>SignedJWTParameters</code>:</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.client.auth import (&#10;    PrivateKeyJWTOAuthProvider,&#10;    SignedJWTParameters,&#10;)&#10;&#10;private_key_pem = Path("client-signing-key.pem").read_text()&#10;&#10;jwt_params = SignedJWTParameters(&#10;    issuer="my-client-id",&#10;    subject="my-client-id",&#10;    signing_key=private_key_pem,&#10;)&#10;&#10;auth = PrivateKeyJWTOAuthProvider(&#10;    client_id="my-client-id",&#10;    assertion_provider=jwt_params.create_assertion_provider(),&#10;    issuer="https://auth.example.com",&#10;)&#10;&#10;async with Client("https://example.com/mcp", auth=auth) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>如果您已经从身份提供者那里得到JWT，请用 <code>static_assertion_provider</code> 包扎，或者通过自己的 <code>async def provider(audience: str) -&gt; str</code> 回调，以便按要求取回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you already have a JWT from an identity provider, wrap it with <code>static_assertion_provider</code>, or pass your own <code>async def provider(audience: str) -&gt; str</code> callback to fetch one on demand.</p></details>

### `PrivateKeyJWTOAuthProvider` 参数

<p v-pre>- <code>mcp_url</code> ( <code>str</code> ，可选):完全URL到 MCP 端点。 将供应商传递给 <code>Client(auth=...)</code> 时，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_url</code> (<code>str</code>, optional): Full URL to the MCP endpoint. Omit it when passing the provider to <code>Client(auth=...)</code>.</p></details>

<p v-pre>- <code>client_id</code> ( <code>str</code> ，要求): OAuth 客户身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>client_id</code> (<code>str</code>, required): The OAuth client ID.</p></details>

<p v-pre>- <code>assertion_provider</code> ( <code>Callable[[str], Awaitable[str]]</code> ，需要):接收授权服务器的发行器标识符并返回一个签名的JWT断言的Async回调。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>assertion_provider</code> (<code>Callable[[str], Awaitable[str]]</code>, required): Async callback that receives the authorization server's issuer identifier and returns a signed JWT assertion.</p></details>

<p v-pre>- <code>scopes</code> ( <code>str | list[str]</code> ，可选):请求的范围，作为空格分隔的字符串或列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code> (<code>str | list[str]</code>, optional): Scopes to request, as a space-separated string or a list.</p></details>

<p v-pre>- <code>issuer</code> ( <code>str</code> ，可选): 4.1.2 签发这些证书的授权服务器的发行方标识。 证书只发给授权服务器，其发现的元数据名称为此发行者。 总是设。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>issuer</code> (<code>str</code>, optional): 4.1.2 The issuer identifier of the authorization server that issued these credentials. Credentials are only sent to an authorization server whose discovered metadata names this issuer. Always set it.</p></details>

<p v-pre>- <code>token_storage</code> ( <code>AsyncKeyValue</code> ，可选):用于获得的代币的密钥价值商店。 默认为内存存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_storage</code> (<code>AsyncKeyValue</code>, optional): A key-value store for the acquired token. Defaults to in-memory storage.</p></details>

## JWT 熊鼠赠款

<p v-pre>一些服务器接受由你代理的平台签署的JWT作为赠款本身，例如工作量授权赠款。 客户端用 RFC 7523 <code>jwt-bearer</code> 授与和没有客户端认证的符号端点发送：没有客户端ID或秘密，因为签有JWT的就是证书。 使用 <code>JWTBearerOAuthProvider</code> 并使用 <code>assertion_provider</code> 请求您的平台向授权服务器的发行方提供赠款：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some servers accept a JWT signed by your agent's platform as the grant itself, such as a workload authorization grant. The client sends it to the token endpoint with the RFC 7523 <code>jwt-bearer</code> grant and no client authentication: there is no client ID or secret, because the signed JWT is the credential. Use <code>JWTBearerOAuthProvider</code> with an <code>assertion_provider</code> that asks your platform for a grant addressed to the authorization server's issuer:</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

`python testskip`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import JWTBearerOAuthProvider&#10;&#10;&#10;async def get_grant(audience: str) -&gt; str:&#10;    # Ask your agent platform for a grant whose `aud` is `audience`.&#10;    return await my_platform.sign_grant(audience=audience)&#10;&#10;&#10;auth = JWTBearerOAuthProvider(&#10;    assertion_provider=get_grant,&#10;    issuer="https://auth.example.com",&#10;)&#10;&#10;async with Client("https://example.com/mcp", auth=auth) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>赠款是短生命周期的，并且是单用途的，所以每当访问符到期时，回调就会再次运行。 无需刷新符号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Grants are short-lived and single-use, so the callback runs again whenever the access token expires. No refresh token is used.</p></details>

### `JWTBearerOAuthProvider` 参数

<p v-pre>- <code>mcp_url</code> ( <code>str</code> ，可选):完全URL到 MCP 端点。 将供应商传递给 <code>Client(auth=...)</code> 时，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>mcp_url</code> (<code>str</code>, optional): Full URL to the MCP endpoint. Omit it when passing the provider to <code>Client(auth=...)</code>.</p></details>

<p v-pre>- <code>assertion_provider</code> ( <code>Callable[[str], Awaitable[str]]</code> ，需要):接收授权服务器的发行器标识符并返回所签名的JWT的Async调用符以显示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>assertion_provider</code> (<code>Callable[[str], Awaitable[str]]</code>, required): Async callback that receives the authorization server's issuer identifier and returns the signed JWT to present.</p></details>

<p v-pre>- <code>scopes</code> ( <code>str | list[str]</code> ，可选):请求的范围，作为空格分隔的字符串或列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>scopes</code> (<code>str | list[str]</code>, optional): Scopes to request, as a space-separated string or a list.</p></details>

<p v-pre>- <code>issuer</code> ( <code>str</code> ，可选):授权服务器的发行者标识符，该授权是该授权的意向。 赠款只用于向一个授权服务器申请和发送，该服务器已发现的元数据名称是该发行商。 总是设。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>issuer</code> (<code>str</code>, optional): The issuer identifier of the authorization server the grant is meant for. Grants are only requested for, and sent to, an authorization server whose discovered metadata names this issuer. Always set it.</p></details>

<p v-pre>- <code>token_storage</code> ( <code>AsyncKeyValue</code> ，可选):用于获得的代币的密钥价值商店。 默认为内存存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token_storage</code> (<code>AsyncKeyValue</code>, optional): A key-value store for the acquired token. Defaults to in-memory storage.</p></details>

<p v-pre>- <code>cache_key</code> ( <code>str</code> ，可选): 列出工作量，如其代理ID，其代币被缓存于 <code>token_storage</code> . 共享商店再利用信号的提供商仅在其密钥匹配时才会使用。 没有钥匙，每个提供者都会保留自己的象征，没有任何人能幸存下来重新开始。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>cache_key</code> (<code>str</code>, optional): Names the workload, such as its agent ID, whose tokens are cached in <code>token_storage</code>. Providers that share a store reuse tokens only when their keys match. Without a key, each provider keeps its tokens to itself, and none survive a restart.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
