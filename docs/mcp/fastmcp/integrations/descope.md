---
title: "Descope 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Descope 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/descope.mdx) · [中文站对照](https://fastmcp.cn/integrations/descope)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>使用 Descope 保护您的服务器 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Secure your FastMCP server with Descope</p></details>

**引入版本**　2.12.4

<p v-pre>本指南向您演示了如何使用Descope，一个完整的认证和用户管理解决方案来保障您的服务器 FastMCP . 这种集成使用远程 OAuth 模式，Descope处理用户登录，而您的 FastMCP 服务器验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide shows you how to secure your FastMCP server using Descope, a complete authentication and user management solution. This integration uses the Remote OAuth pattern, where Descope handles user login and your FastMCP server validates the tokens.</p></details>

[Descope](https://www.descope.com) · [远程 OAuth](/mcp/fastmcp/servers/auth/remote-oauth)

## 配置

### 前提条件

<p v-pre>在开始之前，你需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before you begin, you will need:</p></details>

<p v-pre>1. 注册一个免费永远的Descope账户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. To sign up for a Free Forever Descope account</p></details>

[sign up](https://www.descope.com/sign-up)

<p v-pre>2. 您的 FastMCP 服务器的 URL(可以成为本地主机用于开发，例如 <code>http://localhost:8000</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Your FastMCP server's URL (can be localhost for development, e.g., <code>http://localhost:8000</code>)</p></details>

### 步骤1:配置扫描仪

#### 配置一个 DEscope 应用程序

<p v-pre>您可以使用一个资源专用的Descope MCP 服务器或项目级的输入应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can use either a resource-specific Descope MCP Server or a project-level inbound app.</p></details>

<p v-pre>要创建一个 MCP 服务器，请到Descope Console的 MCP 服务器页面，创建服务器，并启用动态客户端注册(DCR).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To create an MCP Server, go to the MCP Servers page of the Descope Console, create a server, and enable Dynamic Client Registration (DCR).</p></details>

[MCP Servers page](https://app.descope.com/mcp-servers)

**警告**

<p v-pre>DSR是用于 FastMCP 客户端在您的认证服务器中自动注册的要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>DCR is required for FastMCP clients to automatically register with your authentication server.</p></details>

#### 复制熟知的 URL

<p v-pre><code>DescopeProvider</code> 接受两种资源专用 MCP 服务器URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>DescopeProvider</code> accepts both resource-specific MCP Server URLs:</p></details>

`text`

<pre v-pre><code>https://api.descope.com/v1/apps/agentic/P.../M.../.well-known/openid-configuration</code></pre>

<p v-pre>和项目级别输入应用程序 URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>and project-level inbound app URLs:</p></details>

`text`

<pre v-pre><code>https://api.descope.com/v1/apps/P.../.well-known/openid-configuration</code></pre>

<p v-pre>项目级URL是推荐的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The project-level URL is the recommended one.</p></details>

### 步骤2:环境设置

<p v-pre>创建一个 <code>.env</code> 带有您的“ 瞄准镜” 配置的文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a <code>.env</code> file with your Descope configuration:</p></details>

`bash`

<pre v-pre><code>DESCOPE_CONFIG_URL=https://api.descope.com/v1/apps/P.../.well-known/openid-configuration&#10;BASE_URL=http://localhost:8000</code></pre>

### 步骤3: FastMCP 配置

<p v-pre>创建您的 FastMCP 服务器文件，并使用DescopeProvider自动处理所有 OAuth 集成。 无字读 <code>.env</code> 自动，所以在构建提供者之前，明确加载到python-dotenv ( <code>pip install python-dotenv</code> ) ——否则你刚写的值就保持隐蔽到 <code>os.environ</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your FastMCP server file and use the DescopeProvider to handle all the OAuth integration automatically. Nothing reads <code>.env</code> automatically, so load it explicitly with python-dotenv (<code>pip install python-dotenv</code>) before constructing the provider — otherwise the values you just wrote stay invisible to <code>os.environ</code>.</p></details>

[python-dotenv](https://pypi.org/project/python-dotenv/)

`python server.py`

<pre v-pre><code>import os&#10;&#10;from dotenv import load_dotenv&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.descope import DescopeProvider&#10;&#10;load_dotenv()&#10;&#10;# DescopeProvider accepts either supported Well-Known URL format.&#10;auth_provider = DescopeProvider(&#10;    config_url=os.environ["DESCOPE_CONFIG_URL"],&#10;    base_url=os.environ.get("BASE_URL", "http://localhost:8000"),&#10;)&#10;&#10;# Create FastMCP server with auth&#10;mcp = FastMCP(name="My Descope Protected Server", auth=auth_provider)</code></pre>

### 范围发现和验证

**引入版本**　4.0.0

<p v-pre>当同时 <code>scopes_supported</code> 和 <code>required_scopes</code> 被省略时， <code>DescopeProvider</code> 从OpenID配置中懒散地发现 <code>scopes_supported</code> ，并给 MCP 客户端做广告。 提供方的建造仍然没有网络，在后来的元数据请求中重新测试了瞬态发现失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When both <code>scopes_supported</code> and <code>required_scopes</code> are omitted, <code>DescopeProvider</code> discovers <code>scopes_supported</code> lazily from the OpenID configuration and advertises them to MCP clients. Provider construction remains network-free, and a transient discovery failure is retried on a later metadata request.</p></details>

<p v-pre>当客户端要求比服务器在每一个符上要求的更广泛的范围时，设置两个选项：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set both options when clients should request a broader set of scopes than the server requires on every token:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.descope import DescopeProvider&#10;&#10;auth_provider = DescopeProvider(&#10;    config_url="https://api.descope.com/v1/apps/P.../.well-known/openid-configuration",&#10;    base_url="https://your-fastmcp-server.com",&#10;    scopes_supported=["mcp:read", "mcp:write"],&#10;    required_scopes=["mcp:read"],&#10;)</code></pre>

<p v-pre><code>scopes_supported</code> 控制受保护资源元数据广告的内容。 <code>required_scopes</code> 控制JWT验证器在符号验证时的要求。 当仅设定 <code>required_scopes</code> 时，这些范围也会向客户发布广告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>scopes_supported</code> controls what the protected resource metadata advertises. <code>required_scopes</code> controls what the JWT verifier requires during token validation. When only <code>required_scopes</code> is set, those scopes are also advertised to clients.</p></details>

## 测试

<p v-pre>为了测试您的服务器，您可以使用 <code>fastmcp</code> CLI 来本地运行。 假设您将上述代码保存到 <code>server.py</code> (在用实际值替换环境变量后!)，您可以运行以下命令：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To test your server, you can use the <code>fastmcp</code> CLI to run it locally. Assuming you've saved the above code to <code>server.py</code> (after replacing the environment variables with your actual values!), you can run the following command:</p></details>

`bash`

<pre v-pre><code>fastmcp run server.py --transport http --port 8000</code></pre>

<p v-pre>现在，你可以使用一个 FastMCP 客户端来测试，在认证后可以到达您的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now, you can use a FastMCP client to test that you can reach your server after authenticating:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;import asyncio&#10;&#10;async def main():&#10;    async with Client("http://localhost:8000/mcp", auth="oauth") as client:&#10;        tools = await client.list_tools()&#10;        print(f"Authenticated. Server exposes {len(tools)} tools.")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

## 生产配置

<p v-pre>对于生产部署，从环境变量中进行负载配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, load configuration from environment variables:</p></details>

`python server.py`

<pre v-pre><code>import os&#10;from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.descope import DescopeProvider&#10;&#10;# Load configuration from environment variables&#10;auth = DescopeProvider(&#10;    config_url=os.environ["DESCOPE_CONFIG_URL"],&#10;    base_url=os.environ.get("BASE_URL", "https://your-server.com")&#10;)&#10;&#10;mcp = FastMCP(name="My Descope Protected Server", auth=auth)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
