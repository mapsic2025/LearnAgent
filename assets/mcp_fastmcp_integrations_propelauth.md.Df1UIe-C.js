import{_ as t,o as a,c as o,a2 as r}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"PropelAuth 集成","description":"","frontmatter":{"title":"PropelAuth 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/propelauth.md","filePath":"mcp/fastmcp/integrations/propelauth.md"}'),s={name:"mcp/fastmcp/integrations/propelauth.md"};function n(u,e,i,p,l,c){return a(),o("div",null,[...e[0]||(e[0]=[r(`<h1 id="propelauth-集成" tabindex="-1">PropelAuth 集成 <a class="header-anchor" href="#propelauth-集成" aria-label="Permalink to &quot;PropelAuth 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/propelauth.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/propelauth" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>使用 PropelAuth 保护您的服务器 FastMCP</p><details class="mcp-en"><summary>英文对照</summary><p>Secure your FastMCP server with PropelAuth</p></details><p><strong>引入版本</strong>　3.1.0</p><p>本指南向您演示如何使用PropelAuth来保障您的服务器 FastMCP ，这是一个完整的认证和用户管理解决方案。 这种集成方式使用远程 OAuth 模式，其中PropelAuth处理用户登录，同意管理，而您的 FastMCP 服务器验证器。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using PropelAuth, a complete authentication and user management solution. This integration uses the Remote OAuth pattern, where PropelAuth handles user login, consent management, and your FastMCP server validates the tokens.</p></details><p><a href="https://www.propelauth.com" target="_blank" rel="noreferrer">PropelAuth</a> · <a href="/LearnAgent/mcp/fastmcp/servers/auth/remote-oauth.html">远程 OAuth</a></p><h2 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to &quot;配置&quot;">​</a></h2><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>在开始之前，你需要：</p><details class="mcp-en"><summary>英文对照</summary><p>Before you begin, you will need:</p></details><p>1. PropelAuth 账户</p><details class="mcp-en"><summary>英文对照</summary><p>1. A PropelAuth account</p></details><p><a href="https://www.propelauth.com" target="_blank" rel="noreferrer">PropelAuth</a></p><p>2. 您的 FastMCP 服务器的基址( 可以是本地主机用于开发，例如 <code>http://localhost:8000</code> ) Name</p><details class="mcp-en"><summary>英文对照</summary><p>2. Your FastMCP server&#39;s base URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details><h3 id="步骤1-配置propelauth" tabindex="-1">步骤1:配置PropelAuth <a class="header-anchor" href="#步骤1-配置propelauth" aria-label="Permalink to &quot;步骤1:配置PropelAuth&quot;">​</a></h3><h4 id="启用-mcp-认证" tabindex="-1">启用 MCP 认证 <a class="header-anchor" href="#启用-mcp-认证" aria-label="Permalink to &quot;启用 MCP 认证&quot;">​</a></h4><p>导航到您PropelAuth仪表板中的 MCP 部分，单击 Election MCP ，并选择启用它的环境(Test, Staging, Prod).</p><details class="mcp-en"><summary>英文对照</summary><p>Navigate to the MCP section in your PropelAuth dashboard, click Enable MCP, and choose which environments to enable it for (Test, Staging, Prod).</p></details><h4 id="配置允许-mcp-客户端" tabindex="-1">配置允许 MCP 客户端 <a class="header-anchor" href="#配置允许-mcp-客户端" aria-label="Permalink to &quot;配置允许 MCP 客户端&quot;">​</a></h4><p>在 MCP &gt;允许的 MCP 客户端下，为您想要允许的每个 MCP 客户端添加方向调整的URI. PropelAuth为Claude,Cursor等受欢迎客户提供模板 ChatGPT .</p><details class="mcp-en"><summary>英文对照</summary><p>Under MCP &gt; Allowed MCP Clients, add redirect URIs for each MCP client you want to allow. PropelAuth provides templates for popular clients like Claude, Cursor, and ChatGPT.</p></details><h4 id="配置范围" tabindex="-1">配置范围 <a class="header-anchor" href="#配置范围" aria-label="Permalink to &quot;配置范围&quot;">​</a></h4><p>在 MCP &gt;&quot;范围&quot;下，定义 MCP 客户端可用的权限(如 <code>read:user_data</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Under MCP &gt; Scopes, define the permissions available to MCP clients (e.g., <code>read:user_data</code>).</p></details><h4 id="选择用户如何创建-oauth-客户端" tabindex="-1">选择用户如何创建 OAuth 客户端 <a class="header-anchor" href="#选择用户如何创建-oauth-客户端" aria-label="Permalink to &quot;选择用户如何创建 OAuth 客户端&quot;">​</a></h4><p>在 MCP &gt; 设置下&gt; 用户如何创建 OAuth 客户端?，您可以选择启用：</p><details class="mcp-en"><summary>英文对照</summary><p>Under MCP &gt; Settings &gt; How Do Users Create OAuth Clients?, you can optionally enable:</p></details><p>- 动态客户注册——客户通过DCR协议自动进行自我注册</p><details class="mcp-en"><summary>英文对照</summary><p>- Dynamic Client Registration — clients self-register automatically via the DCR protocol</p></details><p>- 手动通过主机页面——PropelAuth创建用户注册UI OAuth 客户端</p><details class="mcp-en"><summary>英文对照</summary><p>- Manually via Hosted Pages — PropelAuth creates a UI for your users to register OAuth clients</p></details><p>两者皆不能启用 如果你不启用，你就能管理 OAuth 客户端自己创建。</p><details class="mcp-en"><summary>英文对照</summary><p>You can enable neither, one, or both. If you enable neither, you&#39;ll manage OAuth client creation yourself.</p></details><h4 id="生成内向权限" tabindex="-1">生成内向权限 <a class="header-anchor" href="#生成内向权限" aria-label="Permalink to &quot;生成内向权限&quot;">​</a></h4><p>跳到 MCP &gt; 请求验证并点击 Create Creatisal. 注意客户身份和客户秘密 -您需要这些来验证代号。</p><details class="mcp-en"><summary>英文对照</summary><p>Go to MCP &gt; Request Validation and click Create Credentials. Note the Client ID and Client Secret - you&#39;ll need these to validate tokens.</p></details><h4 id="注意您的-auth-url-语句" tabindex="-1">注意您的 Auth URL 语句 <a class="header-anchor" href="#注意您的-auth-url-语句" aria-label="Permalink to &quot;注意您的 Auth URL 语句&quot;">​</a></h4><p>在仪表板的后端集成部分中查找您的 Auth URL(例如 <code>https://auth.yourdomain.com</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Find your Auth URL in the Backend Integration section of the dashboard (e.g., <code>https://auth.yourdomain.com</code>).</p></details><p>详见PropelAuth MCP 文献。</p><details class="mcp-en"><summary>英文对照</summary><p>For more details, see the PropelAuth MCP documentation.</p></details><p><a href="https://docs.propelauth.com/mcp-authentication/overview" target="_blank" rel="noreferrer">PropelAuth MCP documentation</a></p><h3 id="步骤2-环境设置" tabindex="-1">步骤2:环境设置 <a class="header-anchor" href="#步骤2-环境设置" aria-label="Permalink to &quot;步骤2:环境设置&quot;">​</a></h3><p>创建一个 <code>.env</code> 带有您的PropelAuth配置的文件：</p><details class="mcp-en"><summary>英文对照</summary><p>Create a <code>.env</code> file with your PropelAuth configuration:</p></details><p><code>bash</code></p><pre><code>PROPELAUTH_AUTH_URL=https://auth.yourdomain.com          # From Backend Integration page
PROPELAUTH_INTROSPECTION_CLIENT_ID=your-client-id        # From MCP &gt; Request Validation
PROPELAUTH_INTROSPECTION_CLIENT_SECRET=your-client-secret # From MCP &gt; Request Validation
SERVER_URL=http://localhost:8000                          # Your server&#39;s base URL</code></pre><h3 id="步骤3-fastmcp-配置" tabindex="-1">步骤3: FastMCP 配置 <a class="header-anchor" href="#步骤3-fastmcp-配置" aria-label="Permalink to &quot;步骤3: FastMCP 配置&quot;">​</a></h3><p>创建您的 FastMCP 服务器文件，并使用 PropelAuth Provider 处理所有 OAuth 集成：</p><details class="mcp-en"><summary>英文对照</summary><p>Create your FastMCP server file and use the PropelAuthProvider to handle all the OAuth integration automatically:</p></details><p><code>python server.py</code></p><pre><code>import os
from fastmcp import FastMCP
from fastmcp.server.auth.providers.propelauth import PropelAuthProvider

auth_provider = PropelAuthProvider(
    auth_url=os.environ[&quot;PROPELAUTH_AUTH_URL&quot;],
    introspection_client_id=os.environ[&quot;PROPELAUTH_INTROSPECTION_CLIENT_ID&quot;],
    introspection_client_secret=os.environ[&quot;PROPELAUTH_INTROSPECTION_CLIENT_SECRET&quot;],
    base_url=os.environ[&quot;SERVER_URL&quot;],
    required_scopes=[&quot;read:user_data&quot;],                          # Optional scope enforcement
)

mcp = FastMCP(name=&quot;My PropelAuth Protected Server&quot;, auth=auth_provider)</code></pre><h2 id="测试" tabindex="-1">测试 <a class="header-anchor" href="#测试" aria-label="Permalink to &quot;测试&quot;">​</a></h2><p>装入您的 <code>.env</code> 后，启动服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>With your <code>.env</code> loaded, start the server:</p></details><p><code>bash</code></p><pre><code>fastmcp run server.py --transport http --port 8000</code></pre><p>然后使用一个 FastMCP 客户端来验证认证工作：</p><details class="mcp-en"><summary>英文对照</summary><p>Then use a FastMCP client to verify authentication works:</p></details><p><code>python</code></p><pre><code>from fastmcp import Client
import asyncio

async def main():
    async with Client(&quot;http://localhost:8000/mcp&quot;, auth=&quot;oauth&quot;) as client:
        tools = await client.list_tools()
        print(f&quot;Authenticated. Server exposes {len(tools)} tools.&quot;)

if __name__ == &quot;__main__&quot;:
    asyncio.run(main())</code></pre><h2 id="访问用户信息" tabindex="-1">访问用户信息 <a class="header-anchor" href="#访问用户信息" aria-label="Permalink to &quot;访问用户信息&quot;">​</a></h2><p>您可以在工具内使用 <code>get_access_token()</code> 来识别认证用户：</p><details class="mcp-en"><summary>英文对照</summary><p>You can use <code>get_access_token()</code> inside your tools to identify the authenticated user:</p></details><p><code>python server.py</code></p><pre><code>import os
from fastmcp import FastMCP
from fastmcp.server.auth.providers.propelauth import PropelAuthProvider
from fastmcp.server.dependencies import get_access_token

auth = PropelAuthProvider(
    auth_url=os.environ[&quot;PROPELAUTH_AUTH_URL&quot;],
    introspection_client_id=os.environ[&quot;PROPELAUTH_INTROSPECTION_CLIENT_ID&quot;],
    introspection_client_secret=os.environ[&quot;PROPELAUTH_INTROSPECTION_CLIENT_SECRET&quot;],
    base_url=os.environ[&quot;SERVER_URL&quot;],
    required_scopes=[&quot;read:user_data&quot;],
)

mcp = FastMCP(name=&quot;My PropelAuth Protected Server&quot;, auth=auth)

@mcp.tool
def whoami() -&gt; dict:
    &quot;&quot;&quot;Return the authenticated user&#39;s ID.&quot;&quot;&quot;
    token = get_access_token()
    if token is None:
        return {&quot;error&quot;: &quot;Not authenticated&quot;}
    user_id = token.claims.get(&quot;sub&quot;)
    return {&quot;user_id&quot;: user_id}</code></pre><h2 id="高级配置" tabindex="-1">高级配置 <a class="header-anchor" href="#高级配置" aria-label="Permalink to &quot;高级配置&quot;">​</a></h2><p><code>PropelAuthProvider</code> 支持符号内观行为可选的超标，包括缓存和请求超时：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>PropelAuthProvider</code> supports optional overrides for token introspection behavior, including caching and request timeouts:</p></details><p><code>python server.py</code></p><pre><code>import os
from fastmcp import FastMCP
from fastmcp.server.auth.providers.propelauth import PropelAuthProvider

auth = PropelAuthProvider(
    auth_url=os.environ[&quot;PROPELAUTH_AUTH_URL&quot;],
    introspection_client_id=os.environ[&quot;PROPELAUTH_INTROSPECTION_CLIENT_ID&quot;],
    introspection_client_secret=os.environ[&quot;PROPELAUTH_INTROSPECTION_CLIENT_SECRET&quot;],
    base_url=os.environ[&quot;SERVER_URL&quot;],
    required_scopes=[&quot;read:user_data&quot;],
    resource=&quot;https://your-server.com/mcp&quot;,              # Restrict to tokens intended for this server (RFC 8707)
    token_introspection_overrides={
        &quot;cache_ttl_seconds&quot;: 300,       # Cache introspection results for 5 minutes
        &quot;max_cache_size&quot;: 1000,         # Maximum cached tokens
        &quot;timeout_seconds&quot;: 15,          # HTTP request timeout
    },
)

mcp = FastMCP(name=&quot;My PropelAuth Protected Server&quot;, auth=auth)</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,77)])])}const m=t(s,[["render",n]]);export{d as __pageData,m as default};
