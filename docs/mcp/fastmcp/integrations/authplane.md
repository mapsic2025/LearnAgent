---
title: "Authplane OAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Authplane OAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/authplane.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Authplane 来保护您的服务器 FastMCP ，这是自办的 OAuth 2.1 授权服务器，用于 MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Authplane, a self-hosted OAuth 2.1 authorization server for MCP.</p></details>

<p v-pre>Authplane是自发托管的 OAuth 2.1 授权服务器，用于 Model Context Protocol ，作为单Go二进制运出。 它执行 MCP 授权规范( 2025-11-25 )，包括动态客户端注册( RFC 7591 )，客户端ID元数据文档，资源指标( RFC 8707 )和JWT访问符( RFC 9068 ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authplane is a self-hosted OAuth 2.1 authorization server for the Model Context Protocol, shipped as a single Go binary. It implements the MCP Authorization specification (2025-11-25), including Dynamic Client Registration (RFC 7591), Client ID Metadata Documents, Resource Indicators (RFC 8707) and JWT access tokens (RFC 9068).</p></details>

[Authplane](https://github.com/AuthPlane/authserver)

<p v-pre>因为Authplane支持DCR, MCP 客户端在运行时自行注册——您不必为每一个想要到达您的服务器的客户端预先提供 <code>client_id</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Because Authplane supports DCR, MCP clients register themselves at runtime — you do not have to pre-provision a <code>client_id</code> for every client that wants to reach your server.</p></details>

## 配置

**说明**

<p v-pre><code>AuthplaneAuthProvider</code> 使您的 FastMCP 服务器成为资源服务器。 它对照Authplane的JWKS验证进场的JWT，并服务于保护资源元数据( RFC 9728 )，因此客户端可以发现授权服务器。 Authplane本身单独运行，处理授权流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>AuthplaneAuthProvider</code> makes your FastMCP server a resource server. It verifies incoming JWTs against Authplane's JWKS and serves Protected Resource Metadata (RFC 9728) so clients can discover the authorization server. Authplane itself runs separately and handles the authorization flow.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.authplane import AuthplaneAuthProvider&#10;&#10;auth = AuthplaneAuthProvider(&#10;    issuer="https://auth.example.com",&#10;    base_url="https://my-mcp-server.example.com",&#10;    required_scopes=["tools/read"],&#10;)&#10;&#10;mcp = FastMCP("My App", auth=auth)&#10;&#10;&#10;@mcp.tool&#10;def read_record(record_id: str) -&gt; str:&#10;    return f"record {record_id}"&#10;&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

### 参数

<p v-pre><code>ParamField body="issuer" type="str" required</code></p>

<p v-pre>您的 Authplane 授权服务器的基址。 这是 <code>iss</code> 的主张值和 RFC 8414 的发现文件的根。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base URL of your Authplane authorization server. This is the <code>iss</code> claim value and the root of the RFC 8414 discovery document.</p></details>

<p v-pre><code>ParamField body="base_url" type="str" required</code></p>

<p v-pre>此 FastMCP 服务器的公开 URL.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Public URL of this FastMCP server.</p></details>

<p v-pre><code>ParamField body="required_scopes" type="list[str] | str"</code></p>

<p v-pre>每一进信物必须包含的范围。 默认为无，执行留给单个工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes that must be present on every incoming token. Defaults to none, leaving enforcement to individual tools.</p></details>

<p v-pre><code>ParamField body="scopes_supported" type="list[str] | str"</code></p>

<p v-pre>范围在保护资源元数据中公布，使客户知道需要什么。 默认为 <code>required_scopes</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scopes advertised in Protected Resource Metadata so clients know what to request. Defaults to <code>required_scopes</code>.</p></details>

<p v-pre><code>ParamField body="audience" type="str | list[str]"</code></p>

<p v-pre>期望 <code>aud</code> 索赔。 此服务器的资源 URL 的默认值 –见 Auditence 绑定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expected <code>aud</code> claim. Defaults to this server's resource URL — see Audience binding.</p></details>

<p v-pre><code>ParamField body="algorithm" type='"ES256" | "RS256"' default="ES256"</code></p>

<p v-pre>JWT 签名算法接受。 Authplane在访问符上签有ES256(默认)或RS256;只有这两个被接受。 HS256和 <code>none</code> 被否决。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>JWT signing algorithm to accept. Authplane signs access tokens with ES256 (its default) or RS256; only these two are accepted. HS256 and <code>none</code> are rejected.</p></details>

<p v-pre><code>ParamField body="resource_base_url" type="str"</code></p>

<p v-pre>当保护资源与 <code>base_url</code> 不同时，例如，在反向代理后，保护资源的公共基址。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Public base URL of the protected resource when it differs from <code>base_url</code>, for example behind a reverse proxy.</p></details>

<p v-pre><code>ParamField body="token_verifier" type="TokenVerifier"</code></p>

<p v-pre>自定义符号验证器。 默认为 <code>JWTVerifier</code> 指 <code>&#123;issuer&#125;/.well-known/jwks.json</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Custom token verifier. Defaults to a <code>JWTVerifier</code> pointed at <code>&#123;issuer&#125;/.well-known/jwks.json</code>.</p></details>

## 观众绑定

<p v-pre>Authplane select-binds 客户端要求的资源URI的每个访问符 ( RFC 8707 )，因此一个 MCP 服务器的刻制符不能对另一个服务器重播。 提供者执行这个约束您：一旦 FastMCP 报告您 MCP 端点的路径挂载，验证器的预期 <code>aud</code> 被设定到相应的资源 URL—— 与在保护资源元数据中公布的相同 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authplane audience-binds every access token to the resource URI the client asked for (RFC 8707), so a token minted for one MCP server cannot be replayed against another. The provider enforces that binding for you: once FastMCP reports the path your MCP endpoint is mounted at, the verifier's expected <code>aud</code> is set to the resulting resource URL — the same URL advertised in Protected Resource Metadata.</p></details>

<p v-pre>有了上面的配置和默认的 <code>/mcp</code> 路径，符号必须携带 <code>aud: "https://my-mcp-server.example.com/mcp"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With the configuration above and the default <code>/mcp</code> path, tokens must carry <code>aud: "https://my-mcp-server.example.com/mcp"</code>.</p></details>

<p v-pre>传 <code>audience</code> 明确前提是您的部署超过资源指标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass <code>audience</code> explicitly only if your deployment overrides resource indicators.</p></details>

## 本地运行的 Authplane 程序

`bash`

<pre v-pre><code>export AUTHPLANE_ADMIN_API_KEY="$(openssl rand -hex 32)"&#10;export AUTHPLANE_SESSION_SECRET="$(openssl rand -hex 32)"&#10;&#10;docker run -p 9000:9000 -p 9001:9001 \&#10;  -e AUTHPLANE_ADMIN_API_KEY \&#10;  -e AUTHPLANE_SESSION_SECRET \&#10;  -v authserver-data:/data \&#10;  authplane/authserver:latest serve</code></pre>

<p v-pre>公 OAuth 端点在端口 <code>9000</code> ;点 <code>issuer</code> 点在 <code>http://localhost:9000</code> ，行政UI在 <code>http://localhost:9001/admin/ui/</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The public OAuth endpoints are on port <code>9000</code>; point <code>issuer</code> at <code>http://localhost:9000</code> and the Admin UI at <code>http://localhost:9001/admin/ui/</code>.</p></details>

## 将您的服务器注册为资源

<p v-pre>在客户端连接前将您的 MCP 服务器的 URL 注册为 Authplane 中的资源。 注册 <code>uri</code> 必须与该供应商广告的URL匹配—— <code>base_url</code> + MCP 路径——准确：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register your MCP server's URL as a resource in Authplane before clients connect. The registered <code>uri</code> must match the URL this provider advertises — <code>base_url</code> plus the MCP path — exactly:</p></details>

`bash`

<pre v-pre><code>curl -X POST http://localhost:9001/admin/resources \&#10;  -H "Authorization: Bearer $AUTHPLANE_ADMIN_API_KEY" \&#10;  -H "Content-Type: application/json" \&#10;  -d '{&#10;    "slug": "my-mcp-server",&#10;    "uri": "https://my-mcp-server.example.com/mcp",&#10;    "backend_kind": "mint",&#10;    "display_name": "My App",&#10;    "scopes": [&#10;      {"name": "tools/read", "description": "Read records"}&#10;    ]&#10;  }'</code></pre>

<p v-pre>Authplane select-binds sorms to this <code>uri</code> ( RFC 8707 )) 提供商要求观众，所以两者必须匹配。 在您列出的 <code>required_scopes</code> 每一个范围也必须在此声明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authplane audience-binds tokens to this <code>uri</code> (RFC 8707) and the provider requires that audience, so the two must match. Every scope you list in <code>required_scopes</code> must also be declared here.</p></details>

## 校验线条

`bash`

<pre v-pre><code># The authorization server's metadata (served by Authplane)&#10;curl -s http://localhost:9000/.well-known/oauth-authorization-server | jq&#10;&#10;# Your server's protected resource metadata (served by this provider)&#10;curl -s http://localhost:8000/.well-known/oauth-protected-resource/mcp | jq</code></pre>

<p v-pre>第二文档中的 <code>authorization_servers</code> 阵列必须包含从第一个发行者。 如果它没有， <code>issuer</code> 和运行中的Authplane except 意见不一。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>authorization_servers</code> array in the second document must contain the issuer from the first. If it does not, <code>issuer</code> and the running Authplane instance disagree.</p></details>

## DPop 绑定符

<p v-pre>这个提供者只验证无记名符号，并拒绝DPop-blood coords(那些带有 <code>cnf</code> 个索赔的);如果您的Authplane部署发布这些信号，Authplane会发布自己的 <code>authplane-fastmcp</code> 适配器，以验证DPop的证明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This provider validates bearer tokens only and rejects DPoP-bound tokens (those carrying a <code>cnf</code> claim); if your Authplane deployment issues them, Authplane publishes its own <code>authplane-fastmcp</code> adapter, which verifies DPoP proofs.</p></details>

[authplane-fastmcp](https://github.com/AuthPlane/python-sdk/tree/main/authplane-fastmcp)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
