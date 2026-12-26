import{_ as t,o as a,c as n,a2 as r}from"./chunks/framework.B3-UceDD.js";const h=JSON.parse('{"title":"OAuth 客户端凭据","description":"","frontmatter":{"title":"OAuth 客户端凭据","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/extensions/auth/oauth-client-credentials.md","filePath":"mcp/zh/extensions/auth/oauth-client-credentials.md"}'),o={name:"mcp/zh/extensions/auth/oauth-client-credentials.md"};function s(i,e,l,c,p,u){return a(),n("div",null,[...e[0]||(e[0]=[r(`<h1 id="oauth-客户端凭据" tabindex="-1">OAuth 客户端凭据 <a class="header-anchor" href="#oauth-客户端凭据" aria-label="Permalink to &quot;OAuth 客户端凭据&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　MCP 扩展　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/auth/oauth-client-credentials.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>OAuth Client Credentials</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>MCP 使用 OAuth 2.0 客户证书流程的机器对机器认证</p><details class="mcp-en"><summary>英文对照</summary><p>Machine-to-machine authentication for MCP using the OAuth 2.0 client credentials flow</p></details><p>OAuth 客户证扩展( <code>io.modelcontextprotocol/oauth-client-credentials</code> ) 将支持 OAuth 2.0 客户证流增加为 MCP . 这使得自动化系统无需交互式用户授权就能连接到 MCP 服务器。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc6749#section-4.4" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>The OAuth Client Credentials extension (\`io.modelcontextprotocol/oauth-client-credentials\`) adds support for the OAuth 2.0 client credentials flow to MCP. This enables automated systems to connect to MCP servers without interactive user authorization.</p></details><h4 id="规范" tabindex="-1">规范 <a class="header-anchor" href="#规范" aria-label="Permalink to &quot;规范&quot;">​</a></h4><p><a href="https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/stable/oauth-client-credentials/2026-07-28/oauth-client-credentials.mdx" target="_blank" rel="noreferrer">Specification</a></p><p>OAuth 客户证书扩展的完整技术规范。</p><details class="mcp-en"><summary>英文对照</summary><p>Full technical specification for the OAuth Client Credentials extension.</p></details><h2 id="是什么来着" tabindex="-1">是什么来着? <a class="header-anchor" href="#是什么来着" aria-label="Permalink to &quot;是什么来着?&quot;">​</a></h2><p>标准 MCP 授权流程需要用户交互批准访问——浏览器打开，用户登录进入，并给予许可。 这对人类来说是很好的，但是在没有用户在场时就崩溃了。</p><details class="mcp-en"><summary>英文对照</summary><p>The standard MCP authorization flow requires a user to interactively approve access — a browser opens, the user logs in, and grants permission. That works well for humans, but breaks down when there&#39;s no user present.</p></details><p>OAuth 客户身份扩展解决这个问题的方法是让客户端使用应用程序级证书(客户身份和秘密，或签名的JWT断言)进行认证，而不是授权用户证书。 客户端直接向授权服务器证明身份，服务器发布访问令牌时不需要浏览器重定向或用户交互。</p><details class="mcp-en"><summary>英文对照</summary><p>The OAuth Client Credentials extension solves this by letting a client authenticate using application-level credentials (a client ID and secret, or a signed JWT assertion) rather than delegated user credentials. The client proves its identity directly to the authorization server, which issues an access token without requiring a browser redirect or user interaction.</p></details><h2 id="什么时候用" tabindex="-1">什么时候用 <a class="header-anchor" href="#什么时候用" aria-label="Permalink to &quot;什么时候用&quot;">​</a></h2><p>使用 OAuth 客户端证书时：</p><details class="mcp-en"><summary>英文对照</summary><p>Use OAuth Client Credentials when:</p></details><p>-背景服务需要调用 MCP 时间表或事件应对工具，没有用户在场</p><details class="mcp-en"><summary>英文对照</summary><p>- Background services need to call MCP tools on a schedule or in response to events, without a user present</p></details><ul><li>使用CI/CD管道 MCP 服务器作为自动构建、测试或部署工作流程的一部分</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- CI/CD pipelines invoke MCP servers as part of automated build, test, or deployment workflows</p></details><ul><li>服务器对服务器集成连接两个没有最终用户参与的后端系统</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Server-to-server integrations connect two backend systems where there&#39;s no end user involved</p></details><ul><li>守护进程或长期工作进程需要持续获得 MCP 资源</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Daemon processes or long-running workers need persistent access to MCP resources</p></details><p>如果您的整合有一个人类用户，应该明确授权访问，则使用标准 MCP 的授权流代替。</p><details class="mcp-en"><summary>英文对照</summary><p>If your integration has a human user who should explicitly authorize access, use the standard MCP authorization flow instead.</p></details><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>扩展支持两种证书格式：</p><details class="mcp-en"><summary>英文对照</summary><p>The extension supports two credential formats:</p></details><h3 id="jwt-熊鼠攻击-建议" tabindex="-1">JWT 熊鼠攻击(建议) <a class="header-anchor" href="#jwt-熊鼠攻击-建议" aria-label="Permalink to &quot;JWT 熊鼠攻击(建议)&quot;">​</a></h3><p>定义于 RFC 7523 ,JWT Bearer Asserentions让客户端用私人钥匙签名一个令牌，并把它作为身份证明。 授权服务器使用客户端注册的公钥验证签名。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc7523" target="_blank" rel="noreferrer">RFC 7523</a></p><details class="mcp-en"><summary>英文对照</summary><p>Defined in RFC 7523, JWT Bearer Assertions let the client sign a token with its private key and present it as proof of identity. The authorization server validates the signature using the client&#39;s registered public key.</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Client
    participant AS as Authorization Server
    participant MCP as MCP Server

    Client-&gt;&gt;AS: POST /token&lt;br/&gt;grant_type=client_credentials&lt;br/&gt;client_assertion_type=urn:ietf:params:&lt;br/&gt;oauth:client-assertion-type:jwt-bearer&lt;br/&gt;client_assertion=&lt;signed JWT&gt;&lt;br/&gt;resource=&lt;MCP server URI&gt;
    AS--&gt;&gt;Client: access_token
    Client-&gt;&gt;MCP: MCP request (Bearer token)</code></pre><p>联合世界观察组织的说法通常包括：</p><details class="mcp-en"><summary>英文对照</summary><p>The JWT assertion typically includes:</p></details><ul><li><code>iss</code> :客户身份(发行方)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`iss\`: Client ID (the issuer)</p></details><ul><li><code>sub</code> :客户身份(主体正在认证)</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`sub\`: Client ID (subject being authenticated)</p></details><ul><li><code>aud</code> :授权服务器发行器标识符(其元数据中的 <code>issuer</code> 值)，作为唯一值。 RFC 10070 不允许符号端点 URL，这是 RFC 7523 允许的</li></ul><p><a href="https://www.rfc-editor.org/rfc/rfc10070.html" target="_blank" rel="noreferrer">RFC 10070</a></p><details class="mcp-en"><summary>英文对照</summary><p>- \`aud\`: Authorization server issuer identifier (the \`issuer\` value from its metadata), as the only value. RFC 10070 disallows the token endpoint URL, which RFC 7523 permitted</p></details><ul><li><code>exp</code> :过期时间</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`exp\`: Expiration time</p></details><ul><li><code>iat</code> : 及时发行</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- \`iat\`: Issued-at time</p></details><h3 id="客户端机密" tabindex="-1">客户端机密 <a class="header-anchor" href="#客户端机密" aria-label="Permalink to &quot;客户端机密&quot;">​</a></h3><p>对于更简单的部署，扩展也支持使用一个 <code>client_id</code> 和 <code>client_secret</code> 的标准客户端证书流。 客户端直接将其证书发送给授权服务器的代号端点，并收到一个访问令牌作为回报。</p><details class="mcp-en"><summary>英文对照</summary><p>For simpler deployments, the extension also supports the standard client credentials flow using a \`client_id\` and \`client_secret\`. The client sends its credentials directly to the authorization server&#39;s token endpoint and receives an access token in return.</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant Client
    participant AS as Authorization Server
    participant MCP as MCP Server

    Client-&gt;&gt;AS: POST /token&lt;br/&gt;grant_type=client_credentials&lt;br/&gt;client_id + client_secret&lt;br/&gt;resource=&lt;MCP server URI&gt;
    AS--&gt;&gt;Client: access_token
    Client-&gt;&gt;MCP: MCP request (Bearer token)</code></pre><p><strong>警告</strong></p><p>客户端秘密是长寿的证书，在没有用户互动的情况下允许访问。 如果泄露秘密，攻击者可以默默认证为您的申请，直到秘密被旋转。 为减少风险：</p><details class="mcp-en"><summary>英文对照</summary><p>Client secrets are long-lived credentials that grant access without user interaction. If a secret is leaked, an attacker can silently authenticate as your application until the secret is rotated. To reduce risk:</p></details><ul><li>将秘密存储在机密管理器中，从源代码或环境文件中检查到版本控制。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store secrets in a secrets manager, never in source code or environment files checked into version control.</p></details><p>-在任何可疑妥协之后，按常规时间表和立即旋转秘密。</p><details class="mcp-en"><summary>英文对照</summary><p>- Rotate secrets on a regular schedule and immediately after any suspected compromise.</p></details><ul><li>范围证书达到所需的最低许可。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Scope credentials to the minimum permissions required.</p></details><ul><li>尽可能优先使用JWT的说法——它们寿命短，不需要传送签名密钥。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Prefer JWT assertions when possible — they are short-lived and do not require transmitting the signing key.</p></details><h2 id="执行指南" tabindex="-1">执行指南 <a class="header-anchor" href="#执行指南" aria-label="Permalink to &quot;执行指南&quot;">​</a></h2><h3 id="mcp-客户" tabindex="-1">MCP 客户 <a class="header-anchor" href="#mcp-客户" aria-label="Permalink to &quot;MCP 客户&quot;">​</a></h3><p>要使用 OAuth 客户身份扩展名，客户端必须：</p><details class="mcp-en"><summary>英文对照</summary><p>To use the OAuth Client Credentials extension, your client must:</p></details><h4 id="宣布支持" tabindex="-1">宣布支持 <a class="header-anchor" href="#宣布支持" aria-label="Permalink to &quot;宣布支持&quot;">​</a></h4><p>将延长列入按请求应具备的能力：</p><details class="mcp-en"><summary>英文对照</summary><p>Include the extension in its per-request capabilities:</p></details><p><em>jsonc</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;...&quot;,
  &quot;params&quot;: {
    // Other fields...
    &quot;_meta&quot;: {
      // Other fields...
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {
        &quot;extensions&quot;: {
          &quot;io.modelcontextprotocol/oauth-client-credentials&quot;: {},
        },
      },
    },
  },
}</code></pre><h4 id="获取访问符" tabindex="-1">获取访问符 <a class="header-anchor" href="#获取访问符" aria-label="Permalink to &quot;获取访问符&quot;">​</a></h4><p>在连接到 MCP 服务器之前，使用客户端证书授权授权服务器请求一个令牌。</p><details class="mcp-en"><summary>英文对照</summary><p>Request a token from the authorization server using the client credentials grant before connecting to the MCP server.</p></details><h4 id="包含符号" tabindex="-1">包含符号 <a class="header-anchor" href="#包含符号" aria-label="Permalink to &quot;包含符号&quot;">​</a></h4><p>将HTTP请求的 <code>Authorization</code> 请求头中的令牌传递给 MCP 服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Pass the token in the \`Authorization\` header of HTTP requests to the MCP server:</p></details><pre><code>Authorization: Bearer &lt;access_token&gt;</code></pre><h4 id="处理新手" tabindex="-1">处理新手 <a class="header-anchor" href="#处理新手" aria-label="Permalink to &quot;处理新手&quot;">​</a></h4><p>客户证书的符证一般寿命比用户授权的符证短。 执行符号刷新逻辑，以便在到期前获得新符号。</p><details class="mcp-en"><summary>英文对照</summary><p>Client credentials tokens typically have shorter lifetimes than user-delegated tokens. Implement token refresh logic to obtain a new token before expiry.</p></details><h3 id="mcp-服务器" tabindex="-1">MCP 服务器 <a class="header-anchor" href="#mcp-服务器" aria-label="Permalink to &quot;MCP 服务器&quot;">​</a></h3><p>要接受客户端证书符，您的服务器必须：</p><details class="mcp-en"><summary>英文对照</summary><p>To accept client credentials tokens, your server must:</p></details><h4 id="验证此符号" tabindex="-1">验证此符号 <a class="header-anchor" href="#验证此符号" aria-label="Permalink to &quot;验证此符号&quot;">​</a></h4><p>每项请求均按Token Maching描述的验证访问符及其受众。</p><p><a href="https://modelcontextprotocol.io/specification/latest/basic/authorization#token-handling" target="_blank" rel="noreferrer">Token Handling</a></p><details class="mcp-en"><summary>英文对照</summary><p>On each request, validate the access token and its audience as described in Token Handling.</p></details><h4 id="检查范围" tabindex="-1">检查范围 <a class="header-anchor" href="#检查范围" aria-label="Permalink to &quot;检查范围&quot;">​</a></h4><p>确保该标志包括请求操作所需的范围。</p><details class="mcp-en"><summary>英文对照</summary><p>Ensure the token includes the required scopes for the requested operation.</p></details><h4 id="广告支持" tabindex="-1">广告支持 <a class="header-anchor" href="#广告支持" aria-label="Permalink to &quot;广告支持&quot;">​</a></h4><p>可选(但建议可发现)，包括在 <code>server/discover</code> 回复中扩展：</p><details class="mcp-en"><summary>英文对照</summary><p>Optionally (but recommended for discoverability), include the extension in the \`server/discover\` response:</p></details><p><em>jsonc</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    // Other fields...
    &quot;capabilities&quot;: {
      &quot;extensions&quot;: {
        &quot;io.modelcontextprotocol/oauth-client-credentials&quot;: {},
      },
    },
  },
}</code></pre><h2 id="sdk-实例" tabindex="-1">SDK 实例 <a class="header-anchor" href="#sdk-实例" aria-label="Permalink to &quot;SDK 实例&quot;">​</a></h2><p>官方 MCP SDKs为客户端证书认证提供内置支持。 既处理令牌获取，又自动刷新。</p><details class="mcp-en"><summary>英文对照</summary><p>The official MCP SDKs provide built-in support for client credentials authentication. Both handle token acquisition and refresh automatically.</p></details><h4 id="安装-sdk" tabindex="-1">安装 SDK <a class="header-anchor" href="#安装-sdk" aria-label="Permalink to &quot;安装 SDK&quot;">​</a></h4><h4 id="typescript" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p><em>bash</em></p><pre><code>npm install @modelcontextprotocol/client</code></pre><h4 id="python" tabindex="-1">Python <a class="header-anchor" href="#python" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p><em>bash</em></p><pre><code>pip install mcp</code></pre><h4 id="创建提供者并连接" tabindex="-1">创建提供者并连接 <a class="header-anchor" href="#创建提供者并连接" aria-label="Permalink to &quot;创建提供者并连接&quot;">​</a></h4><p>每个样本都会给提供资质授权服务器的发行方钉上针头，因此客户端拒绝将其发送到服务器可能广告中的任何其他授权服务器 MCP .</p><details class="mcp-en"><summary>英文对照</summary><p>Each sample pins the issuer of the authorization server that provisioned the credentials, so the client refuses to send them to any other authorization server the MCP server might advertise.</p></details><p>选择符合您设置的证书格式：</p><details class="mcp-en"><summary>英文对照</summary><p>Choose the credential format that matches your setup:</p></details><h4 id="使用客户端的机密" tabindex="-1">使用客户端的机密 <a class="header-anchor" href="#使用客户端的机密" aria-label="Permalink to &quot;使用客户端的机密&quot;">​</a></h4><h4 id="typescript-1" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript-1" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p><em>typescript</em></p><pre><code>import {
  Client,
  ClientCredentialsProvider,
  StreamableHTTPClientTransport,
} from &quot;@modelcontextprotocol/client&quot;;

const provider = new ClientCredentialsProvider({
  clientId: &quot;my-service&quot;,
  clientSecret: &quot;s3cr3t&quot;,
  expectedIssuer: &quot;https://auth.example.com&quot;,
});

const client = new Client(
  { name: &quot;my-service&quot;, version: &quot;1.0.0&quot; },
  { capabilities: {} },
);

const transport = new StreamableHTTPClientTransport(
  new URL(&quot;https://mcp.example.com/mcp&quot;),
  { authProvider: provider },
);

await client.connect(transport);

// Use the client
const tools = await client.listTools();
console.log(
  &quot;Available tools:&quot;,
  tools.tools.map((t) =&gt; t.name),
);

await transport.close();</code></pre><h4 id="python-1" tabindex="-1">Python <a class="header-anchor" href="#python-1" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p><em>python</em></p><pre><code>import asyncio

import httpx2

from mcp import Client
from mcp.client.auth.extensions.client_credentials import (
    ClientCredentialsOAuthProvider,
)
from mcp.client.streamable_http import streamable_http_client
from mcp.shared.auth import OAuthClientInformationFull, OAuthToken


class InMemoryTokenStorage:
    def __init__(self) -&gt; None:
        self.tokens: OAuthToken | None = None
        self.client_info: OAuthClientInformationFull | None = None

    async def get_tokens(self) -&gt; OAuthToken | None:
        return self.tokens

    async def set_tokens(self, tokens: OAuthToken) -&gt; None:
        self.tokens = tokens

    async def get_client_info(self) -&gt; OAuthClientInformationFull | None:
        return self.client_info

    async def set_client_info(self, client_info: OAuthClientInformationFull) -&gt; None:
        self.client_info = client_info


provider = ClientCredentialsOAuthProvider(
    server_url=&quot;https://mcp.example.com/mcp&quot;,
    storage=InMemoryTokenStorage(),
    client_id=&quot;my-service&quot;,
    client_secret=&quot;s3cr3t&quot;,
    scope=&quot;read write&quot;,
    issuer=&quot;https://auth.example.com&quot;,
)


async def main() -&gt; None:
    async with httpx2.AsyncClient(auth=provider) as http_client:
        transport = streamable_http_client(
            &quot;https://mcp.example.com/mcp&quot;,
            http_client=http_client,
        )
        async with Client(transport) as client:
            # Use the client
            tools = await client.list_tools()
            print(&quot;Available tools:&quot;, [t.name for t in tools.tools])


if __name__ == &quot;__main__&quot;:
    asyncio.run(main())</code></pre><h4 id="使用-jwt-私钥" tabindex="-1">使用 JWT 私钥 <a class="header-anchor" href="#使用-jwt-私钥" aria-label="Permalink to &quot;使用 JWT 私钥&quot;">​</a></h4><h4 id="typescript-2" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript-2" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p><em>typescript</em></p><pre><code>import {
  Client,
  PrivateKeyJwtProvider,
  StreamableHTTPClientTransport,
} from &quot;@modelcontextprotocol/client&quot;;

const provider = new PrivateKeyJwtProvider({
  clientId: &quot;my-service&quot;,
  privateKey: process.env.CLIENT_PRIVATE_KEY_PEM,
  algorithm: &quot;RS256&quot;,
  expectedIssuer: &quot;https://auth.example.com&quot;,
});

const client = new Client(
  { name: &quot;my-service&quot;, version: &quot;1.0.0&quot; },
  { capabilities: {} },
);

const transport = new StreamableHTTPClientTransport(
  new URL(&quot;https://mcp.example.com/mcp&quot;),
  { authProvider: provider },
);

await client.connect(transport);

// Use the client
const tools = await client.listTools();
console.log(
  &quot;Available tools:&quot;,
  tools.tools.map((t) =&gt; t.name),
);

await transport.close();</code></pre><h4 id="python-2" tabindex="-1">Python <a class="header-anchor" href="#python-2" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p><em>python</em></p><pre><code>import asyncio
from pathlib import Path

import httpx2

from mcp import Client
from mcp.client.auth.extensions.client_credentials import (
    PrivateKeyJWTOAuthProvider,
    SignedJWTParameters,
)
from mcp.client.streamable_http import streamable_http_client
from mcp.shared.auth import OAuthClientInformationFull, OAuthToken


class InMemoryTokenStorage:
    def __init__(self) -&gt; None:
        self.tokens: OAuthToken | None = None
        self.client_info: OAuthClientInformationFull | None = None

    async def get_tokens(self) -&gt; OAuthToken | None:
        return self.tokens

    async def set_tokens(self, tokens: OAuthToken) -&gt; None:
        self.tokens = tokens

    async def get_client_info(self) -&gt; OAuthClientInformationFull | None:
        return self.client_info

    async def set_client_info(self, client_info: OAuthClientInformationFull) -&gt; None:
        self.client_info = client_info


# Create a signed JWT assertion provider from key parameters
jwt_params = SignedJWTParameters(
    issuer=&quot;my-service&quot;,
    subject=&quot;my-service&quot;,
    signing_key=Path(&quot;private_key.pem&quot;).read_text(),
    signing_algorithm=&quot;RS256&quot;,
    lifetime_seconds=300,
)

provider = PrivateKeyJWTOAuthProvider(
    server_url=&quot;https://mcp.example.com/mcp&quot;,
    storage=InMemoryTokenStorage(),
    client_id=&quot;my-service&quot;,
    assertion_provider=jwt_params.create_assertion_provider(),
    scope=&quot;read write&quot;,
    issuer=&quot;https://auth.example.com&quot;,
)


async def main() -&gt; None:
    async with httpx2.AsyncClient(auth=provider) as http_client:
        transport = streamable_http_client(
            &quot;https://mcp.example.com/mcp&quot;,
            http_client=http_client,
        )
        async with Client(transport) as client:
            # Use the client
            tools = await client.list_tools()
            print(&quot;Available tools:&quot;, [t.name for t in tools.tools])


if __name__ == &quot;__main__&quot;:
    asyncio.run(main())</code></pre><h2 id="客户支持" tabindex="-1">客户支持 <a class="header-anchor" href="#客户支持" aria-label="Permalink to &quot;客户支持&quot;">​</a></h2><p><strong>说明</strong></p><p>对该扩展的支持因客户端而异。 扩展是选择进入，默认情况下永远不会活动。</p><details class="mcp-en"><summary>英文对照</summary><p>Support for this extension varies by client. Extensions are opt-in and never active by default.</p></details><p>请检查access-date=中的日期值 (帮助) 客户端矩阵查询当前客户端执行状况 MCP 客户端列表。</p><p><a href="/LearnAgent/mcp/zh/extensions/client-matrix.html">扩展支持矩阵</a></p><details class="mcp-en"><summary>英文对照</summary><p>Check the client matrix for current implementation status across MCP clients.</p></details><h2 id="相关资源" tabindex="-1">相关资源 <a class="header-anchor" href="#相关资源" aria-label="Permalink to &quot;相关资源&quot;">​</a></h2><h4 id="ext-auth-仓库" tabindex="-1">ext-auth 仓库 <a class="header-anchor" href="#ext-auth-仓库" aria-label="Permalink to &quot;ext-auth 仓库&quot;">​</a></h4><p><a href="https://github.com/modelcontextprotocol/ext-auth" target="_blank" rel="noreferrer">ext-auth repository</a></p><p>源代码和参考执行</p><details class="mcp-en"><summary>英文对照</summary><p>Source code and reference implementations</p></details><h4 id="完整规范" tabindex="-1">完整规范 <a class="header-anchor" href="#完整规范" aria-label="Permalink to &quot;完整规范&quot;">​</a></h4><p><a href="https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/stable/oauth-client-credentials/2026-07-28/oauth-client-credentials.mdx" target="_blank" rel="noreferrer">Full specification</a></p><p>具有规范要求的技术规范</p><details class="mcp-en"><summary>英文对照</summary><p>Technical specification with normative requirements</p></details><h4 id="rfc-6749-—-客户证书赠款" tabindex="-1">RFC 6749 — 客户证书赠款 <a class="header-anchor" href="#rfc-6749-—-客户证书赠款" aria-label="Permalink to &quot;RFC 6749 — 客户证书赠款&quot;">​</a></h4><p><a href="https://datatracker.ietf.org/doc/html/rfc6749#section-4.4" target="_blank" rel="noreferrer">参考链接</a></p><p>基本 OAuth 2.0 规范</p><details class="mcp-en"><summary>英文对照</summary><p>The underlying OAuth 2.0 specification</p></details><h4 id="rfc-7523-—-jwt-熊熊式喷雾器" tabindex="-1">RFC 7523 — JWT 熊熊式喷雾器 <a class="header-anchor" href="#rfc-7523-—-jwt-熊熊式喷雾器" aria-label="Permalink to &quot;RFC 7523 — JWT 熊熊式喷雾器&quot;">​</a></h4><p><a href="https://datatracker.ietf.org/doc/html/rfc7523" target="_blank" rel="noreferrer">参考链接</a></p><p>JWT 断言格式规范</p><details class="mcp-en"><summary>英文对照</summary><p>JWT assertion format specification</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,157)])])}const d=t(o,[["render",s]]);export{h as __pageData,d as default};
