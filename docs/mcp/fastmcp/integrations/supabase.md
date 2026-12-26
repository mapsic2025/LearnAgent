---
title: "Supabase 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Supabase 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/supabase.mdx) · [中文站对照](https://fastmcp.cn/integrations/supabase)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Supabase Auth 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Supabase Auth</p></details>

**引入版本**　2.13.0

<p v-pre>此指南显示您如何使用 Supabase Auth 来保护您的服务器 FastMCP 。 这种集成使用远程 OAuth 模式，Supabase处理用户认证，而您的 FastMCP 服务器验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Supabase Auth. This integration uses the Remote OAuth pattern, where Supabase handles user authentication and your FastMCP server validates the tokens.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

**警告**

<p v-pre>Supabase Auth目前不支持 RFC 8707 资源指标，因此 FastMCP 无法验证是否为特定资源服务器发布了令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supabase Auth does not currently support RFC 8707 resource indicators, so FastMCP cannot validate that tokens were issued for the specific resource server.</p></details>

[RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)

## 同意UI要求

<p v-pre>Supabase's OAuth 服务器将用户同意屏幕代表您的应用程序。 当一个 MCP 客户端启动授权时，Supabase认证用户，然后在配置的回调URL(如 <code>https://your-app.com/oauth/callback?authorization_id=...</code> )中重定向到您的应用程序。 您的应用程序必须主机端一个页面，该页面可以调用Supabase的 <code>approveAuthorization()</code> 或 <code>denyAuthorization()</code> API来完成流量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supabase's OAuth Server delegates the user consent screen to your application. When an MCP client initiates authorization, Supabase authenticates the user and then redirects to your application at a configured callback URL (e.g., <code>https://your-app.com/oauth/callback?authorization_id=...</code>). Your application must host a page that calls Supabase's <code>approveAuthorization()</code> or <code>denyAuthorization()</code> APIs to complete the flow.</p></details>

<p v-pre><code>SupabaseProvider</code> 处理资源服务器侧(token 校验和元数据)，但您负责单独构建和托管同意UI. 有关执行授权页面的细节，请参见Supabase's OAuth 服务器文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>SupabaseProvider</code> handles the resource server side (token verification and metadata), but you are responsible for building and hosting the consent UI separately. See Supabase's OAuth Server documentation for details on implementing the authorization page.</p></details>

[Supabase's OAuth Server documentation](https://supabase.com/docs/guides/auth/oauth-server/getting-started)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 具有项目或自办的Supabase Auth实例的Supabase账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A Supabase Account with a project or a self-hosted Supabase Auth instance</p></details>

[Supabase Account](https://supabase.com/)

<p v-pre>2. OAuth 服务器在您的Supabase Dashboard( 认证 ) 中启用 – OAuth 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. OAuth Server enabled in your Supabase Dashboard (Authentication → OAuth Server)</p></details>

<p v-pre>3. 在同一环境中启用动态客户注册</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Dynamic Client Registration enabled in the same settings</p></details>

<p v-pre>4. 您配置的授权路径所寄存的同意 UI (见上文)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. A consent UI hosted at your configured authorization path (see above)</p></details>

<p v-pre>5. 你的Supabase Auth JWT签名算法。 <code>SupabaseProvider</code> 默认为 <code>ES256</code> ;如果您的工程配置为RSA签名，则设置 <code>algorithm="RS256"</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Your Supabase Auth JWT signing algorithm. <code>SupabaseProvider</code> defaults to <code>ES256</code>; set <code>algorithm="RS256"</code> if your project is configured for RSA signing.</p></details>

<p v-pre>6. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>6. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:启用Supabase OAuth 服务器

<p v-pre>在你的Supabase板上：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your Supabase Dashboard:</p></details>

<p v-pre>1. 转到认证 ~ OAuth 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Go to Authentication → OAuth Server</p></details>

<p v-pre>2. 启用 OAuth 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Enable the OAuth Server</p></details>

<p v-pre>3. 设置您的网站 URL，以您同意的 UI 所在位置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Set your Site URL to where your consent UI is hosted</p></details>

<p v-pre>4. 设置授权路径(例如 <code>/oauth/callback</code> ) Name</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Set the Authorization Path (e.g., <code>/oauth/callback</code>)</p></details>

<p v-pre>5. 启用允许动态 OAuth Apps for MCP 客户端注册</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Enable Allow Dynamic OAuth Apps for MCP client registration</p></details>

### 步骤2: 获取 Supabase 工程 URL

<p v-pre>在你的Supabase板上：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your Supabase Dashboard:</p></details>

<p v-pre>1. 转到工程设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Go to Project Settings</p></details>

<p v-pre>2. 复制您的工程 URL(例如 <code>https://abc123.supabase.co</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Copy your Project URL (e.g., <code>https://abc123.supabase.co</code>)</p></details>

### 步骤3: FastMCP 配置

<p v-pre>使用 <code>SupabaseProvider</code> 创建您的 FastMCP 服务器。 它验证了反对JWKS在 <code>&#123;project_url&#125;/auth/v1</code> 下发布的符号;如果自办的Supabase Auth实例服务于不同的路径，则通过 <code>auth_route</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server using the <code>SupabaseProvider</code>. It verifies tokens against the JWKS published under <code>&#123;project_url&#125;/auth/v1</code>; pass <code>auth_route</code> if a self-hosted Supabase Auth instance serves a different path.</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.supabase import SupabaseProvider&#10;&#10;auth = SupabaseProvider(&#10;    project_url="https://abc123.supabase.co",&#10;    base_url="http://localhost:8000",&#10;    algorithm="ES256",  # Match your Supabase Auth JWT signing algorithm&#10;)&#10;&#10;mcp = FastMCP("Supabase Protected Server", auth=auth)&#10;&#10;@mcp.tool&#10;def protected_tool(message: str) -&gt; str:&#10;    """This tool requires authentication."""&#10;    return f"Authenticated user says: {message}"&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

## 测试

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器，以启动 OAuth 流量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server with HTTP transport to enable OAuth flows:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

### 与客户端的测试

<p v-pre>创建一个测试客户端，以您 Supabase 保护的服务器认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a test client that authenticates with your Supabase-protected server:</p></details>

`python client.py`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        print("Authenticated with Supabase!")&#10;&#10;        result = await client.call_tool("protected_tool", {"message": "Hello!"})&#10;        print(result)&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>当您第一次运行客户端时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you run the client for the first time:</p></details>

<p v-pre>1. 您的浏览器将打开 Supabase 的授权端点</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Your browser will open to Supabase's authorization endpoint</p></details>

<p v-pre>2. 认证后，Supabase会重新定向到您的同意UI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. After authenticating, Supabase redirects to your consent UI</p></details>

<p v-pre>3. 批准后，客户端收到信使，可以提出认证请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. After you approve, the client receives the token and can make authenticated requests</p></details>

## 生产配置

<p v-pre>对于生产部署，从环境变量中进行负载配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load configuration from environment variables:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.supabase import SupabaseProvider&#10;&#10;auth = SupabaseProvider(&#10;    project_url=os.environ["SUPABASE_PROJECT_URL"],&#10;    base_url=os.environ.get("BASE_URL", "https://your-server.com"),&#10;    algorithm=os.environ.get("SUPABASE_JWT_ALGORITHM", "ES256"),&#10;)&#10;&#10;mcp = FastMCP(name="Supabase Secured App", auth=auth)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
