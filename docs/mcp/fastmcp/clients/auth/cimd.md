---
title: "CIMD 认证"
editLink: false
prev: false
next: false
outline: 2
---

# CIMD 认证

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/auth/cimd.mdx) · [中文站对照](https://fastmcp.cn/clients/auth/cimd)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用客户端ID元数据文档进行可验证的，基于域的客户端身份。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use Client ID Metadata Documents for verifiable, domain-based client identity.</p></details>

**引入版本**　3.0.0

**提示**

<p v-pre>CIMD认证仅与基于HTTP的传输相关，需要一个服务器来广告CIMD支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD authentication is only relevant for HTTP-based transports and requires a server that advertises CIMD support.</p></details>

<p v-pre>以标准 OAuth ，您的客户端会与其连接的每个服务器动态注册，每次接收一个新鲜的 <code>client_id</code> . 这有效果，但服务器无法验证*你的客户端实际是谁——任何客户端在注册期间都可以声称任何名字。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With standard OAuth, your client registers dynamically with every server it connects to, receiving a fresh <code>client_id</code> each time. This works, but the server has no way to verify *who* your client actually is — any client can claim any name during registration.</p></details>

<p v-pre>CIMD( 身份识别元数据文档) 翻转此选项。 您在您控制的 HTTPS URL 中主机了 JSON文件，而该 URL 成为您的 <code>client_id</code> 。 当客户端连接到服务器时，服务器会获取您的元数据文档，并可以通过您的域名验证您的身份。 在 FastMCP OAuth 代理上，用户在同意屏幕上看到一个经过核实的域名，而不是一个未经核实的客户名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD (Client ID Metadata Documents) flips this around. You host a small JSON document at an HTTPS URL you control, and that URL becomes your <code>client_id</code>. When your client connects to a server, the server fetches your metadata document and can verify your identity through your domain ownership. On a FastMCP OAuth proxy, users see a verified domain badge in the consent screen instead of an unverified client name.</p></details>

## 客户端使用

<p v-pre>将您的 CIMD文件 URL 传递到 <code>client_metadata_url</code> 参数 <code>OAuth</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass your CIMD document URL to the <code>client_metadata_url</code> parameter of <code>OAuth</code>:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import OAuth&#10;&#10;async with Client(&#10;    "https://mcp-server.example.com/mcp",&#10;    auth=OAuth(&#10;        client_metadata_url="https://myapp.example.com/oauth/client.json",&#10;    ),&#10;) as client:&#10;    await client.list_tools()</code></pre>

<p v-pre>当服务器的授权元数据广告CIMD支持时，客户端使用你的元数据URL作为其 <code>client_id</code> ，而不是进行动态客户端注册。 服务器获取您的文档，验证其，并遵循标准 OAuth 的授权流。 当服务器不发布CIMD支持广告时，客户端会回归动态客户端注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the server's authorization metadata advertises CIMD support, the client uses your metadata URL as its <code>client_id</code> instead of performing Dynamic Client Registration. The server fetches your document, validates it, and proceeds with the standard OAuth authorization flow. When the server does not advertise CIMD support, the client falls back to Dynamic Client Registration.</p></details>

**说明**

<p v-pre>在使用 <code>OAuth</code> 与 <code>Client(auth=...)</code> 时，不需要通过 <code>mcp_url</code> ——传输自动提供服务器URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You don't need to pass <code>mcp_url</code> when using <code>OAuth</code> with <code>Client(auth=...)</code> — the transport provides the server URL automatically.</p></details>

## 创建 CIMD 文档

<p v-pre>一个CIMD文档是描述您的客户端的JSON文件。 最重要的字段是 <code>client_id</code> ，它必须完全匹配您托管文档的 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A CIMD document is a JSON file that describes your client. The most important field is <code>client_id</code>, which must exactly match the URL where you host the document.</p></details>

<p v-pre>使用 FastMCP CLI 生成一个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the FastMCP CLI to generate one:</p></details>

`bash`

<pre v-pre><code>fastmcp auth cimd create \&#10;    --name "My Application" \&#10;    --redirect-uri "http://localhost:*/callback" \&#10;    --client-id "https://myapp.example.com/oauth/client.json"</code></pre>

<p v-pre>由此产生了：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This produces:</p></details>

`json`

<pre v-pre><code>{&#10;  "client_id": "https://myapp.example.com/oauth/client.json",&#10;  "client_name": "My Application",&#10;  "redirect_uris": ["http://localhost:*/callback"],&#10;  "token_endpoint_auth_method": "none",&#10;  "grant_types": ["authorization_code"],&#10;  "response_types": ["code"]&#10;}</code></pre>

<p v-pre>如果您省略 <code>--client-id</code> , CLI 生成占位符值，并提醒您在主机运行前更新它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you omit <code>--client-id</code>, the CLI generates a placeholder value and reminds you to update it before hosting.</p></details>

### CLI 选项

<p v-pre><code>create</code> 命令接受这些参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>create</code> command accepts these flags:</p></details>

<table v-pre><tbody><tr><th>参数</th><th>描述</th></tr><tr><td><code>--name</code></td><td>人读客户名( 需要)</td></tr><tr><td><code>--redirect-uri</code>, <code>-r</code></td><td>允许重定向的 URI ——可以被多次指定( 需要)。</td></tr><tr><td><code>--client-id</code></td><td>您将在此文档主机的 URL (sets <code>client_id</code> 直接)</td></tr><tr><td><code>--output</code>, <code>-o</code></td><td>写入文件而不是stdout</td></tr><tr><td><code>--scope</code></td><td>客户端可能要求的空格分隔范围列表</td></tr><tr><td><code>--client-uri</code></td><td>客户端主页的 URL</td></tr><tr><td><code>--logo-uri</code></td><td>客户端标志图像的 URL</td></tr><tr><td><code>--pretty=false</code></td><td>输出紧凑 JSON</td></tr></tbody></table>

### 重定向 URIs

<p v-pre><code>redirect_uris</code> 字段支持对本地主机的通配符端口匹配。 模式 <code>http://localhost:*/callback</code> 匹配任意端口，这对绑定在随机可用的端口上的开发客户端有用(这是 FastMCP 的 <code>OAuth</code> 帮助者默认情况下所做的).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>redirect_uris</code> field supports wildcard port matching for localhost. The pattern <code>http://localhost:*/callback</code> matches any port, which is useful for development clients that bind to random available ports (which is what FastMCP's <code>OAuth</code> helper does by default).</p></details>

## 东道方要求

<p v-pre>CIMD文件必须以可公开访问的 HTTPS URL 运行，并带有非根路：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD documents must be hosted at a publicly accessible HTTPS URL with a non-root path:</p></details>

<p v-pre>- 需要HTTPS - HTTP URL 拒绝安全性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTPS required — HTTP URLs are rejected for security</p></details>

<p v-pre>-非根路——URL必须有一个路径组件(例如 <code>/oauth/client.json</code> ，而不仅仅是 <code>/</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Non-root path — The URL must have a path component (e.g., <code>/oauth/client.json</code>, not just <code>/</code>)</p></details>

<p v-pre>- 公众访问——服务器必须能够通过互联网获取文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Public accessibility — The server must be able to fetch the document over the internet</p></details>

<p v-pre>- 匹配 <code>client_id</code> — 文档中的 <code>client_id</code> 字段必须完全匹配主机 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Matching <code>client_id</code> — The <code>client_id</code> field in the document must exactly match the hosting URL</p></details>

<p v-pre>常见的托管选项包括静态文件托管服务，如 GitHub Pages, Cloudflare Pages,Vercel，或S3——任何您都可以在HTTPS上服务一个JSON文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Common hosting options include static file hosting services like GitHub Pages, Cloudflare Pages, Vercel, or S3 — anywhere you can serve a JSON file over HTTPS.</p></details>

## 正在验证您的文档

<p v-pre>在部署前，请检查您的主机文件是否通过验证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before deploying, verify your hosted document passes validation:</p></details>

`bash`

<pre v-pre><code>fastmcp auth cimd validate https://myapp.example.com/oauth/client.json</code></pre>

<p v-pre>校验器获取文档并检查：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The validator fetches the document and checks that:</p></details>

<p v-pre>- URL是有效的(HTTPS，非根路)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The URL is valid (HTTPS, non-root path)</p></details>

<p v-pre>- 该文件符合CIMD计划，造型良好</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The document is well-formed JSON conforming to the CIMD schema</p></details>

<p v-pre>- 文档中的 <code>client_id</code> 与它从中获取的 URL 匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The <code>client_id</code> in the document matches the URL it was fetched from</p></details>

## 工作原理

<p v-pre>当客户端连接到一个CIMD启用的服务器时，流是这样工作的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When your client connects to a CIMD-enabled server, the flow works like this:</p></details>

#### 客户端提交元数据 URL

<p v-pre>你的客户端发送了 <code>client_metadata_url</code> 作为 OAuth 授权请求中的 <code>client_id</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your client sends its <code>client_metadata_url</code> as the <code>client_id</code> in the OAuth authorization request.</p></details>

#### 服务器识别 CIMD URL

<p v-pre>服务器看到 <code>client_id</code> 是一个带有路径的HTTPS URL——CIMD客户端的签名，并从文档中解决，而不是寻找注册客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server sees that the <code>client_id</code> is an HTTPS URL with a path — the signature of a CIMD client — and resolves it from the document instead of looking up a registered client.</p></details>

#### 服务器获取和验证

<p v-pre>服务器从 URL 获取您的 JSON 文档，验证 <code>client_id</code> 符合 URL，并提取您的客户端元数据(名称，重定向 URI，范围)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server fetches your JSON document from the URL, validates that <code>client_id</code> matches the URL, and extracts your client metadata (name, redirect URIs, scopes).</p></details>

#### 授权收益

<p v-pre>标准 OAuth 流续：浏览器打开，征求用户同意，授权码交换，令牌发行。 同意屏幕显示您已核实的域。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The standard OAuth flow continues: browser opens for user consent, authorization code exchange, token issuance. The consent screen shows your verified domain.</p></details>

<p v-pre>服务器根据 HTTP 缓存头缓存您的 CIMD 文档，因此后续请求不需要重排。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server caches your CIMD document according to HTTP cache headers, so subsequent requests don't require re-fetching.</p></details>

## 服务器配置

<p v-pre>CIMD是服务器侧面的功能，您的 MCP 服务器必须支持。 FastMCP OAuth 代理供应商 ( GitHub ,Google,Auth0等)默认支持CIMD. 见 OAuth 服务器侧配置的代理CIMD文档，包括私钥JWT认证和安全细节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD is a server-side feature that your MCP server must support. FastMCP's OAuth proxy providers (GitHub, Google, Auth0, etc.) support CIMD by default. See the OAuth Proxy CIMD documentation for server-side configuration, including private key JWT authentication and security details.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
