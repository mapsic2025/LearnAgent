---
title: "PropelAuth 集成"
editLink: false
prev: false
next: false
outline: 2
---

# PropelAuth 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/propelauth.mdx) · [中文站对照](https://fastmcp.cn/integrations/propelauth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 PropelAuth 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with PropelAuth</p></details>

**引入版本**　3.1.0

<p v-pre>本指南向您演示如何使用PropelAuth来保障您的服务器 FastMCP ，这是一个完整的认证和用户管理解决方案。 这种集成方式使用远程 OAuth 模式，其中PropelAuth处理用户登录，同意管理，而您的 FastMCP 服务器验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using PropelAuth, a complete authentication and user management solution. This integration uses the Remote OAuth pattern, where PropelAuth handles user login, consent management, and your FastMCP server validates the tokens.</p></details>

[PropelAuth](https://www.propelauth.com) · [远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. PropelAuth 账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. A PropelAuth account</p></details>

[PropelAuth](https://www.propelauth.com)

<p v-pre>2. 您的 FastMCP 服务器的基址( 可以是本地主机用于开发，例如 <code>http://localhost:8000</code> ) Name</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's base URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:配置PropelAuth

#### 启用 MCP 认证

<p v-pre>导航到您PropelAuth仪表板中的 MCP 部分，单击 Election MCP ，并选择启用它的环境(Test, Staging, Prod).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Navigate to the MCP section in your PropelAuth dashboard, click Enable MCP, and choose which environments to enable it for (Test, Staging, Prod).</p></details>

#### 配置允许 MCP 客户端

<p v-pre>在 MCP &gt;允许的 MCP 客户端下，为您想要允许的每个 MCP 客户端添加方向调整的URI. PropelAuth为Claude,Cursor等受欢迎客户提供模板 ChatGPT .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under MCP &gt; Allowed MCP Clients, add redirect URIs for each MCP client you want to allow. PropelAuth provides templates for popular clients like Claude, Cursor, and ChatGPT.</p></details>

#### 配置范围

<p v-pre>在 MCP &gt;"范围"下，定义 MCP 客户端可用的权限(如 <code>read:user_data</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under MCP &gt; Scopes, define the permissions available to MCP clients (e.g., <code>read:user_data</code>).</p></details>

#### 选择用户如何创建 OAuth 客户端

<p v-pre>在 MCP &gt; 设置下&gt; 用户如何创建 OAuth 客户端?，您可以选择启用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under MCP &gt; Settings &gt; How Do Users Create OAuth Clients?, you can optionally enable:</p></details>

<p v-pre>- 动态客户注册——客户通过DCR协议自动进行自我注册</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dynamic Client Registration — clients self-register automatically via the DCR protocol</p></details>

<p v-pre>- 手动通过主机页面——PropelAuth创建用户注册UI OAuth 客户端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Manually via Hosted Pages — PropelAuth creates a UI for your users to register OAuth clients</p></details>

<p v-pre>两者皆不能启用 如果你不启用，你就能管理 OAuth 客户端自己创建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can enable neither, one, or both. If you enable neither, you'll manage OAuth client creation yourself.</p></details>

#### 生成内向权限

<p v-pre>跳到 MCP &gt; 请求验证并点击 Create Creatisal. 注意客户身份和客户秘密 -您需要这些来验证代号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Go to MCP &gt; Request Validation and click Create Credentials. Note the Client ID and Client Secret - you'll need these to validate tokens.</p></details>

#### 注意您的 Auth URL 语句

<p v-pre>在仪表板的后端集成部分中查找您的 Auth URL(例如 <code>https://auth.yourdomain.com</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Find your Auth URL in the Backend Integration section of the dashboard (e.g., <code>https://auth.yourdomain.com</code>).</p></details>

<p v-pre>详见PropelAuth MCP 文献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For more details, see the PropelAuth MCP documentation.</p></details>

[PropelAuth MCP documentation](https://docs.propelauth.com/mcp-authentication/overview)

### 步骤2:环境设置

<p v-pre>创建一个 <code>.env</code> 带有您的PropelAuth配置的文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a <code>.env</code> file with your PropelAuth configuration:</p></details>

`bash`

<pre v-pre><code>PROPELAUTH_AUTH_URL=https://auth.yourdomain.com          # From Backend Integration page&#10;PROPELAUTH_INTROSPECTION_CLIENT_ID=your-client-id        # From MCP &gt; Request Validation&#10;PROPELAUTH_INTROSPECTION_CLIENT_SECRET=your-client-secret # From MCP &gt; Request Validation&#10;SERVER_URL=http://localhost:8000                          # Your server's base URL</code></pre>

### 步骤3: FastMCP 配置

<p v-pre>创建您的 FastMCP 服务器文件，并使用 PropelAuth Provider 处理所有 OAuth 集成：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server file and use the PropelAuthProvider to handle all the OAuth integration automatically:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.propelauth import PropelAuthProvider&#10;&#10;auth_provider = PropelAuthProvider(&#10;    auth_url=os.environ["PROPELAUTH_AUTH_URL"],&#10;    introspection_client_id=os.environ["PROPELAUTH_INTROSPECTION_CLIENT_ID"],&#10;    introspection_client_secret=os.environ["PROPELAUTH_INTROSPECTION_CLIENT_SECRET"],&#10;    base_url=os.environ["SERVER_URL"],&#10;    required_scopes=["read:user_data"],                          # Optional scope enforcement&#10;)&#10;&#10;mcp = FastMCP(name="My PropelAuth Protected Server", auth=auth_provider)</code></pre>

## 测试

<p v-pre>装入您的 <code>.env</code> 后，启动服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With your <code>.env</code> loaded, start the server:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>然后使用一个 FastMCP 客户端来验证认证工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then use a FastMCP client to verify authentication works:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        tools = await client.list_tools()&#10;        print(f"Authenticated. Server exposes {len(tools)} tools.")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

## 访问用户信息

<p v-pre>您可以在工具内使用 <code>get_access_token()</code> 来识别认证用户：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can use <code>get_access_token()</code> inside your tools to identify the authenticated user:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.propelauth import PropelAuthProvider&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;auth = PropelAuthProvider(&#10;    auth_url=os.environ["PROPELAUTH_AUTH_URL"],&#10;    introspection_client_id=os.environ["PROPELAUTH_INTROSPECTION_CLIENT_ID"],&#10;    introspection_client_secret=os.environ["PROPELAUTH_INTROSPECTION_CLIENT_SECRET"],&#10;    base_url=os.environ["SERVER_URL"],&#10;    required_scopes=["read:user_data"],&#10;)&#10;&#10;mcp = FastMCP(name="My PropelAuth Protected Server", auth=auth)&#10;&#10;@mcp.tool&#10;def whoami() -&gt; dict:&#10;    """Return the authenticated user's ID."""&#10;    token = get_access_token()&#10;    if token is None:&#10;        return {"error": "Not authenticated"}&#10;    user_id = token.claims.get("sub")&#10;    return {"user_id": user_id}</code></pre>

## 高级配置

<p v-pre><code>PropelAuthProvider</code> 支持符号内观行为可选的超标，包括缓存和请求超时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>PropelAuthProvider</code> supports optional overrides for token introspection behavior, including caching and request timeouts:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.propelauth import PropelAuthProvider&#10;&#10;auth = PropelAuthProvider(&#10;    auth_url=os.environ["PROPELAUTH_AUTH_URL"],&#10;    introspection_client_id=os.environ["PROPELAUTH_INTROSPECTION_CLIENT_ID"],&#10;    introspection_client_secret=os.environ["PROPELAUTH_INTROSPECTION_CLIENT_SECRET"],&#10;    base_url=os.environ["SERVER_URL"],&#10;    required_scopes=["read:user_data"],&#10;    resource="https://your-server.com/mcp",              # Restrict to tokens intended for this server (RFC 8707)&#10;    token_introspection_overrides={&#10;        "cache_ttl_seconds": 300,       # Cache introspection results for 5 minutes&#10;        "max_cache_size": 1000,         # Maximum cached tokens&#10;        "timeout_seconds": 15,          # HTTP request timeout&#10;    },&#10;)&#10;&#10;mcp = FastMCP(name="My PropelAuth Protected Server", auth=auth)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
