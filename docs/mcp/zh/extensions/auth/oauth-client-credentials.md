---
title: "OAuth 客户端凭据"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# OAuth 客户端凭据

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/auth/oauth-client-credentials.mdx)

> OAuth Client Credentials
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP 使用 OAuth 2.0 客户证书流程的机器对机器认证

<details class="mcp-en"><summary>英文对照</summary><p>Machine-to-machine authentication for MCP using the OAuth 2.0 client credentials flow</p></details>

OAuth 客户证扩展( `io.modelcontextprotocol/oauth-client-credentials` ) 将支持 OAuth 2.0 客户证流增加为 MCP . 这使得自动化系统无需交互式用户授权就能连接到 MCP 服务器。

[参考链接](https://datatracker.ietf.org/doc/html/rfc6749#section-4.4)

<details class="mcp-en"><summary>英文对照</summary><p>The OAuth Client Credentials extension (&#96;io.modelcontextprotocol/oauth-client-credentials&#96;) adds support for the OAuth 2.0 client credentials flow to MCP. This enables automated systems to connect to MCP servers without interactive user authorization.</p></details>

#### 规范

[Specification](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/stable/oauth-client-credentials/2026-07-28/oauth-client-credentials.mdx)

OAuth 客户证书扩展的完整技术规范。

<details class="mcp-en"><summary>英文对照</summary><p>Full technical specification for the OAuth Client Credentials extension.</p></details>

## 是什么来着?

标准 MCP 授权流程需要用户交互批准访问——浏览器打开，用户登录进入，并给予许可。 这对人类来说是很好的，但是在没有用户在场时就崩溃了。

<details class="mcp-en"><summary>英文对照</summary><p>The standard MCP authorization flow requires a user to interactively approve access — a browser opens, the user logs in, and grants permission. That works well for humans, but breaks down when there's no user present.</p></details>

OAuth 客户身份扩展解决这个问题的方法是让客户端使用应用程序级证书(客户身份和秘密，或签名的JWT断言)进行认证，而不是授权用户证书。 客户端直接向授权服务器证明身份，服务器发布访问令牌时不需要浏览器重定向或用户交互。

<details class="mcp-en"><summary>英文对照</summary><p>The OAuth Client Credentials extension solves this by letting a client authenticate using application-level credentials (a client ID and secret, or a signed JWT assertion) rather than delegated user credentials. The client proves its identity directly to the authorization server, which issues an access token without requiring a browser redirect or user interaction.</p></details>

## 什么时候用

使用 OAuth 客户端证书时：

<details class="mcp-en"><summary>英文对照</summary><p>Use OAuth Client Credentials when:</p></details>

-背景服务需要调用 MCP 时间表或事件应对工具，没有用户在场

<details class="mcp-en"><summary>英文对照</summary><p>- Background services need to call MCP tools on a schedule or in response to events, without a user present</p></details>

- 使用CI/CD管道 MCP 服务器作为自动构建、测试或部署工作流程的一部分

<details class="mcp-en"><summary>英文对照</summary><p>- CI/CD pipelines invoke MCP servers as part of automated build, test, or deployment workflows</p></details>

- 服务器对服务器集成连接两个没有最终用户参与的后端系统

<details class="mcp-en"><summary>英文对照</summary><p>- Server-to-server integrations connect two backend systems where there's no end user involved</p></details>

- 守护进程或长期工作进程需要持续获得 MCP 资源

<details class="mcp-en"><summary>英文对照</summary><p>- Daemon processes or long-running workers need persistent access to MCP resources</p></details>

如果您的整合有一个人类用户，应该明确授权访问，则使用标准 MCP 的授权流代替。

<details class="mcp-en"><summary>英文对照</summary><p>If your integration has a human user who should explicitly authorize access, use the standard MCP authorization flow instead.</p></details>

## 工作原理

扩展支持两种证书格式：

<details class="mcp-en"><summary>英文对照</summary><p>The extension supports two credential formats:</p></details>

### JWT 熊鼠攻击(建议)

定义于 RFC 7523 ,JWT Bearer Asserentions让客户端用私人钥匙签名一个令牌，并把它作为身份证明。 授权服务器使用客户端注册的公钥验证签名。

[RFC 7523](https://datatracker.ietf.org/doc/html/rfc7523)

<details class="mcp-en"><summary>英文对照</summary><p>Defined in RFC 7523, JWT Bearer Assertions let the client sign a token with its private key and present it as proof of identity. The authorization server validates the signature using the client's registered public key.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant AS as Authorization Server&#10;    participant MCP as MCP Server&#10;&#10;    Client-&gt;&gt;AS: POST /token&lt;br/&gt;grant_type=client_credentials&lt;br/&gt;client_assertion_type=urn:ietf:params:&lt;br/&gt;oauth:client-assertion-type:jwt-bearer&lt;br/&gt;client_assertion=&lt;signed JWT&gt;&lt;br/&gt;resource=&lt;MCP server URI&gt;&#10;    AS--&gt;&gt;Client: access_token&#10;    Client-&gt;&gt;MCP: MCP request (Bearer token)</code></pre>

联合世界观察组织的说法通常包括：

<details class="mcp-en"><summary>英文对照</summary><p>The JWT assertion typically includes:</p></details>

- `iss` :客户身份(发行方)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;iss&#96;: Client ID (the issuer)</p></details>

- `sub` :客户身份(主体正在认证)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;sub&#96;: Client ID (subject being authenticated)</p></details>

- `aud` :授权服务器发行器标识符(其元数据中的 `issuer` 值)，作为唯一值。 RFC 10070 不允许符号端点 URL，这是 RFC 7523 允许的

[RFC 10070](https://www.rfc-editor.org/rfc/rfc10070.html)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;aud&#96;: Authorization server issuer identifier (the &#96;issuer&#96; value from its metadata), as the only value. RFC 10070 disallows the token endpoint URL, which RFC 7523 permitted</p></details>

- `exp` :过期时间

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;exp&#96;: Expiration time</p></details>

- `iat` : 及时发行

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;iat&#96;: Issued-at time</p></details>

### 客户端机密

对于更简单的部署，扩展也支持使用一个 `client_id` 和 `client_secret` 的标准客户端证书流。 客户端直接将其证书发送给授权服务器的代号端点，并收到一个访问令牌作为回报。

<details class="mcp-en"><summary>英文对照</summary><p>For simpler deployments, the extension also supports the standard client credentials flow using a &#96;client_id&#96; and &#96;client_secret&#96;. The client sends its credentials directly to the authorization server's token endpoint and receives an access token in return.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant AS as Authorization Server&#10;    participant MCP as MCP Server&#10;&#10;    Client-&gt;&gt;AS: POST /token&lt;br/&gt;grant_type=client_credentials&lt;br/&gt;client_id + client_secret&lt;br/&gt;resource=&lt;MCP server URI&gt;&#10;    AS--&gt;&gt;Client: access_token&#10;    Client-&gt;&gt;MCP: MCP request (Bearer token)</code></pre>

**警告**

客户端秘密是长寿的证书，在没有用户互动的情况下允许访问。 如果泄露秘密，攻击者可以默默认证为您的申请，直到秘密被旋转。 为减少风险：

<details class="mcp-en"><summary>英文对照</summary><p>Client secrets are long-lived credentials that grant access without user interaction. If a secret is leaked, an attacker can silently authenticate as your application until the secret is rotated. To reduce risk:</p></details>

- 将秘密存储在机密管理器中，从源代码或环境文件中检查到版本控制。

<details class="mcp-en"><summary>英文对照</summary><p>- Store secrets in a secrets manager, never in source code or environment files checked into version control.</p></details>

-在任何可疑妥协之后，按常规时间表和立即旋转秘密。

<details class="mcp-en"><summary>英文对照</summary><p>- Rotate secrets on a regular schedule and immediately after any suspected compromise.</p></details>

- 范围证书达到所需的最低许可。

<details class="mcp-en"><summary>英文对照</summary><p>- Scope credentials to the minimum permissions required.</p></details>

- 尽可能优先使用JWT的说法——它们寿命短，不需要传送签名密钥。

<details class="mcp-en"><summary>英文对照</summary><p>- Prefer JWT assertions when possible — they are short-lived and do not require transmitting the signing key.</p></details>

## 执行指南

### MCP 客户

要使用 OAuth 客户身份扩展名，客户端必须：

<details class="mcp-en"><summary>英文对照</summary><p>To use the OAuth Client Credentials extension, your client must:</p></details>

#### 宣布支持

将延长列入按请求应具备的能力：

<details class="mcp-en"><summary>英文对照</summary><p>Include the extension in its per-request capabilities:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "...",&#10;  "params": {&#10;    // Other fields...&#10;    "_meta": {&#10;      // Other fields...&#10;      "io.modelcontextprotocol/clientCapabilities": {&#10;        "extensions": {&#10;          "io.modelcontextprotocol/oauth-client-credentials": {},&#10;        },&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

#### 获取访问符

在连接到 MCP 服务器之前，使用客户端证书授权授权服务器请求一个令牌。

<details class="mcp-en"><summary>英文对照</summary><p>Request a token from the authorization server using the client credentials grant before connecting to the MCP server.</p></details>

#### 包含符号

将HTTP请求的 `Authorization` 请求头中的令牌传递给 MCP 服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Pass the token in the &#96;Authorization&#96; header of HTTP requests to the MCP server:</p></details>

<pre v-pre><code>Authorization: Bearer &lt;access_token&gt;</code></pre>

#### 处理新手

客户证书的符证一般寿命比用户授权的符证短。 执行符号刷新逻辑，以便在到期前获得新符号。

<details class="mcp-en"><summary>英文对照</summary><p>Client credentials tokens typically have shorter lifetimes than user-delegated tokens. Implement token refresh logic to obtain a new token before expiry.</p></details>

### MCP 服务器

要接受客户端证书符，您的服务器必须：

<details class="mcp-en"><summary>英文对照</summary><p>To accept client credentials tokens, your server must:</p></details>

#### 验证此符号

每项请求均按Token Maching描述的验证访问符及其受众。

[Token Handling](https://modelcontextprotocol.io/specification/latest/basic/authorization#token-handling)

<details class="mcp-en"><summary>英文对照</summary><p>On each request, validate the access token and its audience as described in Token Handling.</p></details>

#### 检查范围

确保该标志包括请求操作所需的范围。

<details class="mcp-en"><summary>英文对照</summary><p>Ensure the token includes the required scopes for the requested operation.</p></details>

#### 广告支持

可选(但建议可发现)，包括在 `server/discover` 回复中扩展：

<details class="mcp-en"><summary>英文对照</summary><p>Optionally (but recommended for discoverability), include the extension in the &#96;server/discover&#96; response:</p></details>

*jsonc*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    // Other fields...&#10;    "capabilities": {&#10;      "extensions": {&#10;        "io.modelcontextprotocol/oauth-client-credentials": {},&#10;      },&#10;    },&#10;  },&#10;}</code></pre>

## SDK 实例

官方 MCP SDKs为客户端证书认证提供内置支持。 既处理令牌获取，又自动刷新。

<details class="mcp-en"><summary>英文对照</summary><p>The official MCP SDKs provide built-in support for client credentials authentication. Both handle token acquisition and refresh automatically.</p></details>

#### 安装 SDK

#### TypeScript

*bash*

<pre v-pre><code>npm install @modelcontextprotocol/client</code></pre>

#### Python

*bash*

<pre v-pre><code>pip install mcp</code></pre>

#### 创建提供者并连接

每个样本都会给提供资质授权服务器的发行方钉上针头，因此客户端拒绝将其发送到服务器可能广告中的任何其他授权服务器 MCP .

<details class="mcp-en"><summary>英文对照</summary><p>Each sample pins the issuer of the authorization server that provisioned the credentials, so the client refuses to send them to any other authorization server the MCP server might advertise.</p></details>

选择符合您设置的证书格式：

<details class="mcp-en"><summary>英文对照</summary><p>Choose the credential format that matches your setup:</p></details>

#### 使用客户端的机密

#### TypeScript

*typescript*

<pre v-pre><code>import {&#10;  Client,&#10;  ClientCredentialsProvider,&#10;  StreamableHTTPClientTransport,&#10;} from "@modelcontextprotocol/client";&#10;&#10;const provider = new ClientCredentialsProvider({&#10;  clientId: "my-service",&#10;  clientSecret: "s3cr3t",&#10;  expectedIssuer: "https://auth.example.com",&#10;});&#10;&#10;const client = new Client(&#10;  { name: "my-service", version: "1.0.0" },&#10;  { capabilities: {} },&#10;);&#10;&#10;const transport = new StreamableHTTPClientTransport(&#10;  new URL("https://mcp.example.com/mcp"),&#10;  { authProvider: provider },&#10;);&#10;&#10;await client.connect(transport);&#10;&#10;// Use the client&#10;const tools = await client.listTools();&#10;console.log(&#10;  "Available tools:",&#10;  tools.tools.map((t) =&gt; t.name),&#10;);&#10;&#10;await transport.close();</code></pre>

#### Python

*python*

<pre v-pre><code>import asyncio&#10;&#10;import httpx2&#10;&#10;from mcp import Client&#10;from mcp.client.auth.extensions.client_credentials import (&#10;    ClientCredentialsOAuthProvider,&#10;)&#10;from mcp.client.streamable_http import streamable_http_client&#10;from mcp.shared.auth import OAuthClientInformationFull, OAuthToken&#10;&#10;&#10;class InMemoryTokenStorage:&#10;    def __init__(self) -&gt; None:&#10;        self.tokens: OAuthToken | None = None&#10;        self.client_info: OAuthClientInformationFull | None = None&#10;&#10;    async def get_tokens(self) -&gt; OAuthToken | None:&#10;        return self.tokens&#10;&#10;    async def set_tokens(self, tokens: OAuthToken) -&gt; None:&#10;        self.tokens = tokens&#10;&#10;    async def get_client_info(self) -&gt; OAuthClientInformationFull | None:&#10;        return self.client_info&#10;&#10;    async def set_client_info(self, client_info: OAuthClientInformationFull) -&gt; None:&#10;        self.client_info = client_info&#10;&#10;&#10;provider = ClientCredentialsOAuthProvider(&#10;    server_url="https://mcp.example.com/mcp",&#10;    storage=InMemoryTokenStorage(),&#10;    client_id="my-service",&#10;    client_secret="s3cr3t",&#10;    scope="read write",&#10;    issuer="https://auth.example.com",&#10;)&#10;&#10;&#10;async def main() -&gt; None:&#10;    async with httpx2.AsyncClient(auth=provider) as http_client:&#10;        transport = streamable_http_client(&#10;            "https://mcp.example.com/mcp",&#10;            http_client=http_client,&#10;        )&#10;        async with Client(transport) as client:&#10;            # Use the client&#10;            tools = await client.list_tools()&#10;            print("Available tools:", [t.name for t in tools.tools])&#10;&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

#### 使用 JWT 私钥

#### TypeScript

*typescript*

<pre v-pre><code>import {&#10;  Client,&#10;  PrivateKeyJwtProvider,&#10;  StreamableHTTPClientTransport,&#10;} from "@modelcontextprotocol/client";&#10;&#10;const provider = new PrivateKeyJwtProvider({&#10;  clientId: "my-service",&#10;  privateKey: process.env.CLIENT_PRIVATE_KEY_PEM,&#10;  algorithm: "RS256",&#10;  expectedIssuer: "https://auth.example.com",&#10;});&#10;&#10;const client = new Client(&#10;  { name: "my-service", version: "1.0.0" },&#10;  { capabilities: {} },&#10;);&#10;&#10;const transport = new StreamableHTTPClientTransport(&#10;  new URL("https://mcp.example.com/mcp"),&#10;  { authProvider: provider },&#10;);&#10;&#10;await client.connect(transport);&#10;&#10;// Use the client&#10;const tools = await client.listTools();&#10;console.log(&#10;  "Available tools:",&#10;  tools.tools.map((t) =&gt; t.name),&#10;);&#10;&#10;await transport.close();</code></pre>

#### Python

*python*

<pre v-pre><code>import asyncio&#10;from pathlib import Path&#10;&#10;import httpx2&#10;&#10;from mcp import Client&#10;from mcp.client.auth.extensions.client_credentials import (&#10;    PrivateKeyJWTOAuthProvider,&#10;    SignedJWTParameters,&#10;)&#10;from mcp.client.streamable_http import streamable_http_client&#10;from mcp.shared.auth import OAuthClientInformationFull, OAuthToken&#10;&#10;&#10;class InMemoryTokenStorage:&#10;    def __init__(self) -&gt; None:&#10;        self.tokens: OAuthToken | None = None&#10;        self.client_info: OAuthClientInformationFull | None = None&#10;&#10;    async def get_tokens(self) -&gt; OAuthToken | None:&#10;        return self.tokens&#10;&#10;    async def set_tokens(self, tokens: OAuthToken) -&gt; None:&#10;        self.tokens = tokens&#10;&#10;    async def get_client_info(self) -&gt; OAuthClientInformationFull | None:&#10;        return self.client_info&#10;&#10;    async def set_client_info(self, client_info: OAuthClientInformationFull) -&gt; None:&#10;        self.client_info = client_info&#10;&#10;&#10;# Create a signed JWT assertion provider from key parameters&#10;jwt_params = SignedJWTParameters(&#10;    issuer="my-service",&#10;    subject="my-service",&#10;    signing_key=Path("private_key.pem").read_text(),&#10;    signing_algorithm="RS256",&#10;    lifetime_seconds=300,&#10;)&#10;&#10;provider = PrivateKeyJWTOAuthProvider(&#10;    server_url="https://mcp.example.com/mcp",&#10;    storage=InMemoryTokenStorage(),&#10;    client_id="my-service",&#10;    assertion_provider=jwt_params.create_assertion_provider(),&#10;    scope="read write",&#10;    issuer="https://auth.example.com",&#10;)&#10;&#10;&#10;async def main() -&gt; None:&#10;    async with httpx2.AsyncClient(auth=provider) as http_client:&#10;        transport = streamable_http_client(&#10;            "https://mcp.example.com/mcp",&#10;            http_client=http_client,&#10;        )&#10;        async with Client(transport) as client:&#10;            # Use the client&#10;            tools = await client.list_tools()&#10;            print("Available tools:", [t.name for t in tools.tools])&#10;&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

## 客户支持

**说明**

对该扩展的支持因客户端而异。 扩展是选择进入，默认情况下永远不会活动。

<details class="mcp-en"><summary>英文对照</summary><p>Support for this extension varies by client. Extensions are opt-in and never active by default.</p></details>

请检查access-date=中的日期值 (帮助) 客户端矩阵查询当前客户端执行状况 MCP 客户端列表。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>Check the client matrix for current implementation status across MCP clients.</p></details>

## 相关资源

#### ext-auth 仓库

[ext-auth repository](https://github.com/modelcontextprotocol/ext-auth)

源代码和参考执行

<details class="mcp-en"><summary>英文对照</summary><p>Source code and reference implementations</p></details>

#### 完整规范

[Full specification](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/stable/oauth-client-credentials/2026-07-28/oauth-client-credentials.mdx)

具有规范要求的技术规范

<details class="mcp-en"><summary>英文对照</summary><p>Technical specification with normative requirements</p></details>

#### RFC 6749 — 客户证书赠款

[参考链接](https://datatracker.ietf.org/doc/html/rfc6749#section-4.4)

基本 OAuth 2.0 规范

<details class="mcp-en"><summary>英文对照</summary><p>The underlying OAuth 2.0 specification</p></details>

#### RFC 7523 — JWT 熊熊式喷雾器

[参考链接](https://datatracker.ietf.org/doc/html/rfc7523)

JWT 断言格式规范

<details class="mcp-en"><summary>英文对照</summary><p>JWT assertion format specification</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
