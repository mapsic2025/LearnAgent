---
title: "AuthKit 集成"
editLink: false
prev: false
next: false
outline: 2
---

# AuthKit 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/authkit.mdx) · [中文站对照](https://fastmcp.cn/integrations/authkit)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 WorkOS 的 AuthKit 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with AuthKit by WorkOS</p></details>

**引入版本**　2.11.0

<p v-pre>本指南向您演示如何使用WorkOS的AuthKit来保障您的服务器 FastMCP ，这是完整的认证和用户管理解决方案。 此集成使用远程 OAuth 模式，并带有 RFC 8707 资源指标：AuthKit 发行的符号，其 <code>aud</code> 的称号与您服务器的资源 URL 绑定， FastMCP 自动验证该称号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using WorkOS's AuthKit, a complete authentication and user management solution. This integration uses the Remote OAuth pattern with RFC 8707 resource indicators: AuthKit issues tokens whose <code>aud</code> claim is bound to your server's resource URL, and FastMCP validates that claim automatically.</p></details>

[远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth) · [RFC 8707](https://www.rfc-editor.org/rfc/rfc8707.html)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 一个工作OS账户和一个新项目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A WorkOS Account and a new Project.</p></details>

[WorkOS Account](https://workos.com/)

<p v-pre>2. 工作OS项目中配置的 AuthKit 实例。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. An AuthKit instance configured within your WorkOS project.</p></details>

[AuthKit](https://www.authkit.com/)

<p v-pre>3. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://127.0.0.1:8000</code> )。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://127.0.0.1:8000</code>).</p></details>

### 步骤1:工作操作系统板

<p v-pre>在 WorkOS 盘中，请访问 Connect ~ 配置和配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the WorkOS Dashboard, go to Connect → Configuration and configure:</p></details>

#### MCP Auth 语句

<p v-pre>启用动态客户注册(DCR)，因此 MCP 客户可以自己注册。 或者，如果您的客户端支持，启用客户端ID元数据文档( CIMD)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable Dynamic Client Registration (DCR) so MCP clients can register themselves. Alternatively, enable Client ID Metadata Document (CIMD) if your clients support it.</p></details>

#### MCP 资源指标

<p v-pre>添加您的 FastMCP 服务器的资源 URL(例如 <code>http://127.0.0.1:8000/mcp</code> )作为有效的资源指标。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add your FastMCP server's resource URL (e.g., <code>http://127.0.0.1:8000/mcp</code>) as a valid resource indicator.</p></details>

<p v-pre>这必须与 FastMCP 在其受保护资源元数据中广告的内容完全一致。 首先启动您的服务器，并在启动时登录正确的 URL— 复制该值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This must exactly match what FastMCP advertises in its protected resource metadata. Start your server first and it will log the correct URL on startup — copy that value.</p></details>

<p v-pre>没有这一步骤，AuthKit就会回归到默认的环境范围受众，以401的成绩验证观众会失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without this step, AuthKit falls back to a default environment-scoped audience and audience validation will fail with a 401.</p></details>

#### 注意您的 AuthKit 域

<p v-pre>在配置页面中查找您的 AuthKit 域。 看上去会像 <code>https://your-project-12345.authkit.app</code> . 需要这个来配置你的 FastMCP 服务器配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Find your AuthKit Domain on the configuration page. It will look like <code>https://your-project-12345.authkit.app</code>. You'll need this for your FastMCP server configuration.</p></details>

### 步骤2: FastMCP 配置

<p v-pre>创建您的 FastMCP 服务器文件，并使用 <code>AuthKitProvider</code> 自动处理所有 OAuth 集成：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server file and use the <code>AuthKitProvider</code> to handle all the OAuth integration automatically:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.workos import AuthKitProvider&#10;&#10;# AuthKitProvider automatically discovers WorkOS endpoints, configures JWT&#10;# validation, and binds the token audience to this server's resource URL.&#10;auth_provider = AuthKitProvider(&#10;    authkit_domain="https://your-project-12345.authkit.app",&#10;    base_url="http://127.0.0.1:8000",  # Use your actual server URL&#10;)&#10;&#10;mcp = FastMCP(name="AuthKit Secured App", auth=auth_provider)</code></pre>

<p v-pre>当服务器启动时，它会登录它正在验证的资源 URL。 将 URL 粘贴到您的 Dashboard MCP 资源指标列表中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the server starts, it logs the resource URL it is validating against. Paste that URL into your Dashboard's MCP resource indicators list.</p></details>

## 测试

<p v-pre>为了测试您的服务器，您可以使用 <code>fastmcp</code> CLI 来本地运行。 假设您将上面的代码保存到 <code>server.py</code> (在用实际值替换 <code>authkit_domain</code> 和 <code>base_url</code> 之后)，您可以运行以下命令：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To test your server, you can use the <code>fastmcp</code> CLI to run it locally. Assuming you've saved the above code to <code>server.py</code> (after replacing the <code>authkit_domain</code> and <code>base_url</code> with your actual values!), you can run the following command:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>AuthKit默认 DCR 客户端为 <code>client_secret_basic</code> 用于符号交换，这与一些 MCP 客户端如何发送证书有冲突。 为了避免令牌交换错误，通过设置 <code>token_endpoint_auth_method</code> 至 <code>"none"</code> 来注册为公共客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>AuthKit defaults DCR clients to <code>client_secret_basic</code> for token exchange, which conflicts with how some MCP clients send credentials. To avoid token exchange errors, register as a public client by setting <code>token_endpoint_auth_method</code> to <code>"none"</code>:</p></details>

`python client.py`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import OAuth&#10;import asyncio&#10;&#10;auth = OAuth(additional_client_metadata={"token_endpoint_auth_method": "none"})&#10;&#10;async def main():&#10;    async with Client("http://127.0.0.1:8000/mcp", auth=auth) as client:&#10;        tools = await client.list_tools()&#10;        print(f"Authenticated. Server exposes {len(tools)} tools.")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

## 生产配置

<p v-pre>对于生产部署，从环境变量中进行负载配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load configuration from environment variables:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.workos import AuthKitProvider&#10;&#10;# Load configuration from environment variables&#10;auth = AuthKitProvider(&#10;    authkit_domain=os.environ["AUTHKIT_DOMAIN"],&#10;    base_url=os.environ.get("BASE_URL", "https://your-server.com"),&#10;)&#10;&#10;mcp = FastMCP(name="AuthKit Secured App", auth=auth)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
