import{_ as t,o,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"Permit.io Authorization 集成","description":"","frontmatter":{"title":"Permit.io Authorization 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/permit.md","filePath":"mcp/fastmcp/integrations/permit.md"}'),i={name:"mcp/fastmcp/integrations/permit.md"};function s(n,e,m,p,d,c){return o(),a("div",null,[...e[0]||(e[0]=[r(`<h1 id="permit-io-authorization-集成" tabindex="-1">Permit.io Authorization 集成 <a class="header-anchor" href="#permit-io-authorization-集成" aria-label="Permalink to &quot;Permit.io Authorization 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/permit.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/permit" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>添加精细授权给您的 FastMCP 服务器，并带有 percess.io</p><details class="mcp-en"><summary>英文对照</summary><p>Add fine-grained authorization to your FastMCP servers with Permit.io</p></details><p>在您的服务器中添加基于政策的授权 FastMCP ，使用许可。io的授权中间软件的单行代码。</p><details class="mcp-en"><summary>英文对照</summary><p>Add policy-based authorization to your FastMCP servers with a single line of code using the Permit.io authorization middleware.</p></details><p><a href="https://github.com/permitio" target="_blank" rel="noreferrer">Permit.io</a></p><p>控制哪些工具，资源和提示 MCP 客户端可以在您的服务器上查看和执行。 利用Perife.io强大的RBAC、ABAC和REBAC能力，确定动态政策，并获得对所有访问企图和违规情况的全面审计记录。</p><details class="mcp-en"><summary>英文对照</summary><p>Control which tools, resources and prompts MCP clients can view and execute on your server. Define dynamic policies using Permit.io&#39;s powerful RBAC, ABAC, and REBAC capabilities, and obtain comprehensive audit logs of all access attempts and violations.</p></details><h2 id="工作原理" tabindex="-1">工作原理 <a class="header-anchor" href="#工作原理" aria-label="Permalink to &quot;工作原理&quot;">​</a></h2><p>使用 FastMCP 的 Middleware, percess.io 中间ware 截取所有 MCP 请求您的服务器，并自动映射 MCP 授权检查的方法与您的Lacus.io 政策，既包括服务器方法，也包括工具执行。</p><details class="mcp-en"><summary>英文对照</summary><p>Leveraging FastMCP&#39;s Middleware, the Permit.io middleware intercepts all MCP requests to your server and automatically maps MCP methods to authorization checks against your Permit.io policies, covering both server methods and tool execution.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/middleware.html">中间件</a></p><h3 id="政策绘图" tabindex="-1">政策绘图 <a class="header-anchor" href="#政策绘图" aria-label="Permalink to &quot;政策绘图&quot;">​</a></h3><p>中间软件自动映射 MCP 允许。io 资源与动作的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware automatically maps MCP methods to Permit.io resources and actions:</p></details><p>- MCP 服务器方法(例如 <code>tools/list</code> , <code>resources/read</code> ):</p><details class="mcp-en"><summary>英文对照</summary><p>- MCP server methods (e.g., <code>tools/list</code>, <code>resources/read</code>):</p></details><p>- 资源： <code>{server_name}_{component}</code> (例如 <code>myserver_tools</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>- Resource: <code>{server_name}_{component}</code> (e.g., <code>myserver_tools</code>)</p></details><p>- 动作：动词(如 <code>list</code> , <code>read</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>- Action: The method verb (e.g., <code>list</code>, <code>read</code>)</p></details><p>- 工具执行(方法 <code>tools/call</code> ):</p><details class="mcp-en"><summary>英文对照</summary><p>- Tool execution (method <code>tools/call</code>):</p></details><p>- 资源： <code>{server_name}</code> (例如 <code>myserver</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>- Resource: <code>{server_name}</code> (e.g., <code>myserver</code>)</p></details><p>- 动作：工具名称(例如 <code>greet</code> )</p><details class="mcp-en"><summary>英文对照</summary><p>- Action: The tool name (e.g., <code>greet</code>)</p></details><p>政策绘图示例</p><details class="mcp-en"><summary>英文对照</summary><p>Permit.io Policy Mapping Example</p></details><p>*例：在passency.io中，“admin”角色被授予对中间软件所绘制的资源和行动的授权。 例如，“ greet” 、 “ greet-jwt” 和“ login”是“mcp_ server” 资源上的动作，“ list”是“mcp_ server_tools” 资源上的动作。*</p><details class="mcp-en"><summary>英文对照</summary><p>*Example: In Permit.io, the &#39;Admin&#39; role is granted permissions on resources and actions as mapped by the middleware. For example, &#39;greet&#39;, &#39;greet-jwt&#39;, and &#39;login&#39; are actions on the &#39;mcp_server&#39; resource, and &#39;list&#39; is an action on the &#39;mcp_server_tools&#39; resource.*</p></details><p>&gt; 注释：</p><details class="mcp-en"><summary>英文对照</summary><p>&gt; Note:</p></details><p>&gt;不要忘记在许可。io目录中将相关角色(如Admin，用户)指定给用户认证给您的 MCP 服务器(如JWT中的用户). 没有正确的角色分配，用户将无法访问您在政策中配置的资源和行动。</p><details class="mcp-en"><summary>英文对照</summary><p>&gt; Don&#39;t forget to assign the relevant role (e.g., Admin, User) to the user authenticating to your MCP server (such as the user in the JWT) in the Permit.io Directory. Without the correct role assignment, users will not have access to the resources and actions you&#39;ve configured in your policies.</p></details><p>&gt;</p><p>&gt; perform.io目录角色指派示例</p><details class="mcp-en"><summary>英文对照</summary><p>&gt; Permit.io Directory Role Assignment Example</p></details><p>&gt;</p><p>&gt;*例：在passency.io目录中，“客户”和“admin”两个用户都被指定“admin”角色，并给予他们在您政策映射中定义的权限。*</p><details class="mcp-en"><summary>英文对照</summary><p>&gt; *Example: In Permit.io Directory, both &#39;client&#39; and &#39;admin&#39; users are assigned the &#39;Admin&#39; role, granting them the permissions defined in your policy mapping.*</p></details><p>详细政策绘图实例和配置见详细政策绘图。</p><details class="mcp-en"><summary>英文对照</summary><p>For detailed policy mapping examples and configuration, see Detailed Policy Mapping.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/policy-mapping.md" target="_blank" rel="noreferrer">Detailed Policy Mapping</a></p><h3 id="列出操作" tabindex="-1">列出操作 <a class="header-anchor" href="#列出操作" aria-label="Permalink to &quot;列出操作&quot;">​</a></h3><p>中间软件表现为用于列出操作的过滤器( <code>tools/list</code> , <code>resources/list</code> , <code>prompts/list</code> )，隐藏定义的政策不授权的组件。</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware behaves as a filter for listing operations (<code>tools/list</code>, <code>resources/list</code>, <code>prompts/list</code>), hiding components that the defined policies do not authorize.</p></details><p><code>mermaid</code></p><pre><code>sequenceDiagram
    participant MCPClient as MCP Client
    participant PermitMiddleware as Permit.io Middleware
    participant MCPServer as FastMCP Server
    participant PermitPDP as Permit.io PDP

    MCPClient-&gt;&gt;PermitMiddleware: MCP Listing Request (e.g., tools/list)
    PermitMiddleware-&gt;&gt;MCPServer: MCP Listing Request
    MCPServer--&gt;&gt;PermitMiddleware: MCP Listing Response
    PermitMiddleware-&gt;&gt;PermitPDP: Authorization Checks
    PermitPDP-&gt;&gt;PermitMiddleware: Authorization Decisions
    PermitMiddleware--&gt;&gt;MCPClient: Filtered MCP Listing Response</code></pre><h3 id="执行行动" tabindex="-1">执行行动 <a class="header-anchor" href="#执行行动" aria-label="Permalink to &quot;执行行动&quot;">​</a></h3><p>中间软件作为执行操作的执行点( <code>tools/call</code> , <code>resources/read</code> , <code>prompts/get</code> )，阻断未获得定义政策授权的操作。</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware behaves as an enforcement point for execution operations (<code>tools/call</code>, <code>resources/read</code>, <code>prompts/get</code>), blocking operations that are not authorized by the defined policies.</p></details><p><code>mermaid</code></p><pre><code>sequenceDiagram
    participant MCPClient as MCP Client
    participant PermitMiddleware as Permit.io Middleware
    participant MCPServer as FastMCP Server
    participant PermitPDP as Permit.io PDP

    MCPClient-&gt;&gt;PermitMiddleware: MCP Execution Request (e.g., tools/call)
    PermitMiddleware-&gt;&gt;PermitPDP: Authorization Check
    PermitPDP-&gt;&gt;PermitMiddleware: Authorization Decision
    PermitMiddleware--&gt;&gt;MCPClient: MCP Unauthorized Error (if denied)
    PermitMiddleware-&gt;&gt;MCPServer: MCP Execution Request (if allowed)
    MCPServer--&gt;&gt;PermitMiddleware: MCP Execution Response (if allowed)
    PermitMiddleware--&gt;&gt;MCPClient: MCP Execution Response (if allowed)</code></pre><h2 id="添加授权到您的服务器" tabindex="-1">添加授权到您的服务器 <a class="header-anchor" href="#添加授权到您的服务器" aria-label="Permalink to &quot;添加授权到您的服务器&quot;">​</a></h2><p><strong>说明</strong></p><p>percess.io是云母的代理服务。 您需要许可证。io 账户和运行中的政策决策点( PDP) 才能运行中件。 您可以在本地使用Docker运行 PDP，或使用Livers.io的云PDP.</p><details class="mcp-en"><summary>英文对照</summary><p>Permit.io is a cloud-native authorization service. You need a Permit.io account and a running Policy Decision Point (PDP) for the middleware to function. You can run the PDP locally with Docker or use Permit.io&#39;s cloud PDP.</p></details><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>1. 许可证。io账户：在许可证。io上签字</p><details class="mcp-en"><summary>英文对照</summary><p>1. Permit.io Account: Sign up at permit.io</p></details><p><a href="https://permit.io" target="_blank" rel="noreferrer">permit.io</a></p><p>2. PDP设置：本地运行许可证。io PDP或使用云PDP(仅RBAC)</p><details class="mcp-en"><summary>英文对照</summary><p>2. PDP Setup: Run the Permit.io PDP locally or use the cloud PDP (RBAC only)</p></details><p>3. API 密钥：从仪表盘中获取您的许可。io API 密钥</p><details class="mcp-en"><summary>英文对照</summary><p>3. API Key: Get your Permit.io API key from the dashboard</p></details><h3 id="运行许可证。io-pdp" tabindex="-1">运行许可证。io PDP <a class="header-anchor" href="#运行许可证。io-pdp" aria-label="Permalink to &quot;运行许可证。io PDP&quot;">​</a></h3><p>与 Docker 一起本地运行 PDP:</p><details class="mcp-en"><summary>英文对照</summary><p>Run the PDP locally with Docker:</p></details><p><code>bash</code></p><pre><code>docker run -p 7766:7766 permitio/pdp:latest</code></pre><p>或使用云PDP URL: <code>https://cloudpdp.api.permit.io</code> 云PDP URL:</p><details class="mcp-en"><summary>英文对照</summary><p>Or use the cloud PDP URL: <code>https://cloudpdp.api.permit.io</code></p></details><h3 id="创建授权服务器" tabindex="-1">创建授权服务器 <a class="header-anchor" href="#创建授权服务器" aria-label="Permalink to &quot;创建授权服务器&quot;">​</a></h3><p>首先，安装 <code>permit-fastmcp</code> 包：</p><details class="mcp-en"><summary>英文对照</summary><p>First, install the <code>permit-fastmcp</code> package:</p></details><p><code>bash</code></p><pre><code># Using UV (recommended)
uv add permit-fastmcp

# Using pip
pip install permit-fastmcp</code></pre><p>然后创建一个 FastMCP 服务器，并添加Livers.io中件：</p><details class="mcp-en"><summary>英文对照</summary><p>Then create a FastMCP server and add the Permit.io middleware:</p></details><p><code>python server.py</code></p><pre><code>from fastmcp import FastMCP
from permit_fastmcp.middleware.middleware import PermitMcpMiddleware

mcp = FastMCP(&quot;Secure FastMCP Server 🔒&quot;)

@mcp.tool
def greet(name: str) -&gt; str:
    &quot;&quot;&quot;Greet a user by name&quot;&quot;&quot;
    return f&quot;Hello, {name}!&quot;

@mcp.tool
def add(a: int, b: int) -&gt; int:
    &quot;&quot;&quot;Add two numbers&quot;&quot;&quot;
    return a + b

# Add Permit.io authorization middleware
mcp.add_middleware(PermitMcpMiddleware(
    permit_pdp_url=&quot;http://localhost:7766&quot;,
    permit_api_key=&quot;your-permit-api-key&quot;
))

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;)</code></pre><h3 id="配置访问政策" tabindex="-1">配置访问政策 <a class="header-anchor" href="#配置访问政策" aria-label="Permalink to &quot;配置访问政策&quot;">​</a></h3><p>在许可。io仪表板中创建您的授权政策：</p><details class="mcp-en"><summary>英文对照</summary><p>Create your authorization policies in the Permit.io dashboard:</p></details><p>1. 创建资源：定义资源如 <code>mcp_server</code> 和 <code>mcp_server_tools</code></p><details class="mcp-en"><summary>英文对照</summary><p>1. Create Resources: Define resources like <code>mcp_server</code> and <code>mcp_server_tools</code></p></details><p>2. 定义动作：添加动作如 <code>greet</code> , <code>add</code> , <code>list</code> , <code>read</code></p><details class="mcp-en"><summary>英文对照</summary><p>2. Define Actions: Add actions like <code>greet</code>, <code>add</code>, <code>list</code>, <code>read</code></p></details><p>3. 创建角色：定义角色如 <code>Admin</code> , <code>User</code> , <code>Guest</code></p><details class="mcp-en"><summary>英文对照</summary><p>3. Create Roles: Define roles like <code>Admin</code>, <code>User</code>, <code>Guest</code></p></details><p>4. 分配权限：授予角色获取特定资源和行动</p><details class="mcp-en"><summary>英文对照</summary><p>4. Assign Permissions: Grant roles access to specific resources and actions</p></details><p>5. 指派用户：在许可。io目录中向用户指派角色</p><details class="mcp-en"><summary>英文对照</summary><p>5. Assign Users: Assign roles to users in the Permit.io Directory</p></details><p>关于分步设置指令和故障排除，参见Gene Started&amp; FAQ.</p><details class="mcp-en"><summary>英文对照</summary><p>For step-by-step setup instructions and troubleshooting, see Getting Started &amp; FAQ.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/getting-started.md" target="_blank" rel="noreferrer">Getting Started &amp; FAQ</a></p><h4 id="示例政策配置" tabindex="-1">示例政策配置 <a class="header-anchor" href="#示例政策配置" aria-label="Permalink to &quot;示例政策配置&quot;">​</a></h4><p>政策在许可。io仪表板中定义，但您也可以使用许可。io Terraform供应商在代码中定义政策。</p><details class="mcp-en"><summary>英文对照</summary><p>Policies are defined in the Permit.io dashboard, but you can also use the Permit.io Terraform provider to define policies in code.</p></details><p><a href="https://github.com/permitio/terraform-provider-permit-io" target="_blank" rel="noreferrer">Permit.io Terraform provider</a></p><p><code>terraform</code></p><pre><code># Resources
resource &quot;permitio_resource&quot; &quot;mcp_server&quot; {
  name = &quot;mcp_server&quot;
  key  = &quot;mcp_server&quot;

  actions = {
    &quot;greet&quot; = { name = &quot;greet&quot; }
    &quot;add&quot;   = { name = &quot;add&quot; }
  }
}

resource &quot;permitio_resource&quot; &quot;mcp_server_tools&quot; {
  name = &quot;mcp_server_tools&quot;
  key  = &quot;mcp_server_tools&quot;

  actions = {
    &quot;list&quot; = { name = &quot;list&quot; }
  }
}

# Roles
resource &quot;permitio_role&quot; &quot;Admin&quot; {
  key         = &quot;Admin&quot;
  name        = &quot;Admin&quot;
  permissions = [
    &quot;mcp_server:greet&quot;,
    &quot;mcp_server:add&quot;, 
    &quot;mcp_server_tools:list&quot;
  ]
}</code></pre><p>您也可以使用Perife.io CLI,API或SDK来管理政策，以及直接使用REGO(开放政策代理的政策语言)来撰写政策。</p><details class="mcp-en"><summary>英文对照</summary><p>You can also use the Permit.io CLI, API or SDKs to manage policies, as well as writing policies directly in REGO (Open Policy Agent&#39;s policy language).</p></details><p><a href="https://github.com/permitio/permit-cli" target="_blank" rel="noreferrer">Permit.io CLI</a> · <a href="https://api.permit.io/scalar" target="_blank" rel="noreferrer">API</a> · <a href="https://github.com/permitio/permit-python" target="_blank" rel="noreferrer">SDKs</a></p><p>包括ABAC和RBAC组合在内的完整政策实例，见Encent Policy。</p><details class="mcp-en"><summary>英文对照</summary><p>For complete policy examples including ABAC and RBAC configurations, see Example Policies.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/tree/main/docs/example_policies" target="_blank" rel="noreferrer">Example Policies</a></p><h3 id="身份管理" tabindex="-1">身份管理 <a class="header-anchor" href="#身份管理" aria-label="Permalink to &quot;身份管理&quot;">​</a></h3><p>中间软件支持多种身份提取模式：</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware supports multiple identity extraction modes:</p></details><p>- 固定身份：对所有请求使用固定身份</p><details class="mcp-en"><summary>英文对照</summary><p>- Fixed Identity: Use a fixed identity for all requests</p></details><p>-基于头的：从 HTTP 头部提取身份</p><details class="mcp-en"><summary>英文对照</summary><p>- Header-based: Extract identity from HTTP headers</p></details><p>-基于JWT的：提取和核实JWT的标志</p><details class="mcp-en"><summary>英文对照</summary><p>- JWT-based: Extract and verify JWT tokens</p></details><p>- 源码：使用 MCP 上下文源字段</p><details class="mcp-en"><summary>英文对照</summary><p>- Source-based: Use the MCP context source field</p></details><p>中间软件读其 <code>PERMIT_MCP_*</code> 环境变量一次，当 <code>permit_fastmcp</code> 导入时，所以在导入前设置。 详细身份模式配置和环境变量参见身份模式和环境变量。</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware reads its <code>PERMIT_MCP_*</code> environment variables once, when <code>permit_fastmcp</code> is imported, so set them before the import. For detailed identity mode configuration and environment variables, see Identity Modes &amp; Environment Variables.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/identity-modes.md" target="_blank" rel="noreferrer">Identity Modes &amp; Environment Variables</a></p><h4 id="jwt-认证示例" tabindex="-1">JWT 认证示例 <a class="header-anchor" href="#jwt-认证示例" aria-label="Permalink to &quot;JWT 认证示例&quot;">​</a></h4><p><code>python</code></p><pre><code>import os

# Configure JWT identity extraction before importing the middleware
os.environ[&quot;PERMIT_MCP_IDENTITY_MODE&quot;] = &quot;jwt&quot;
os.environ[&quot;PERMIT_MCP_IDENTITY_JWT_SECRET&quot;] = &quot;your-jwt-secret&quot;

from fastmcp import FastMCP
from permit_fastmcp.middleware.middleware import PermitMcpMiddleware

mcp = FastMCP(&quot;Secure FastMCP Server 🔒&quot;)

mcp.add_middleware(PermitMcpMiddleware(
    permit_pdp_url=&quot;http://localhost:7766&quot;,
    permit_api_key=&quot;your-permit-api-key&quot;
))</code></pre><h3 id="abac-工具参数政策" tabindex="-1">ABAC 工具参数政策 <a class="header-anchor" href="#abac-工具参数政策" aria-label="Permalink to &quot;ABAC 工具参数政策&quot;">​</a></h3><p>中间软件支持基于属性的存取控制(ABAC)政策，这些政策可以评价工具参数作为属性。 工具参数自动被平整为单个属性(如 <code>arg_name</code> , <code>arg_number</code> )，用于颗粒政策条件。</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware supports Attribute-Based Access Control (ABAC) policies that can evaluate tool arguments as attributes. Tool arguments are automatically flattened as individual attributes (e.g., <code>arg_name</code>, <code>arg_number</code>) for granular policy conditions.</p></details><p>ABAC 条件示例</p><details class="mcp-en"><summary>英文对照</summary><p>ABAC Condition Example</p></details><p>*例：创建条件类似 <code>resource.arg_number greater-than 10</code> 的动态资源，只允许在数字参数超过10时使用 <code>conditional-greet</code> 工具。</p><details class="mcp-en"><summary>英文对照</summary><p>*Example: Create dynamic resources with conditions like <code>resource.arg_number greater-than 10</code> to allow the <code>conditional-greet</code> tool only when the number argument exceeds 10.*</p></details><h4 id="示例-有条件的进入" tabindex="-1">示例：有条件的进入 <a class="header-anchor" href="#示例-有条件的进入" aria-label="Permalink to &quot;示例：有条件的进入&quot;">​</a></h4><p>创建一个条件像 <code>resource.arg_number greater-than 10</code> 的动态资源，只允许当数字参数超过 10 时使用 <code>conditional-greet</code> 工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Create a dynamic resource with conditions like <code>resource.arg_number greater-than 10</code> to allow the <code>conditional-greet</code> tool only when the number argument exceeds 10.</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from permit_fastmcp.middleware.middleware import PermitMcpMiddleware

mcp = FastMCP(&quot;Secure FastMCP Server 🔒&quot;)
mcp.add_middleware(PermitMcpMiddleware(
    permit_pdp_url=&quot;http://localhost:7766&quot;,
    permit_api_key=&quot;your-permit-api-key&quot;
))


@mcp.tool
def conditional_greet(name: str, number: int) -&gt; str:
    &quot;&quot;&quot;Greet a user only if number &gt; 10&quot;&quot;&quot;
    return f&quot;Hello, {name}! Your number is {number}&quot;</code></pre><p>ABAC 政策示例</p><details class="mcp-en"><summary>英文对照</summary><p>ABAC Policy Example</p></details><p>*例：管理员角色被授予&quot;条件-greet&quot;动作在&quot;大格莱特&quot;动态资源上的访问权限，而其他工具如&quot;greet&quot;,&quot;greet-jwt&quot;,&quot;login&quot;则被授予在基数&quot;mcp_server&quot;资源上。*</p><details class="mcp-en"><summary>英文对照</summary><p>*Example: The Admin role is granted access to the &quot;conditional-greet&quot; action on the &quot;Big-greets&quot; dynamic resource, while other tools like &quot;greet&quot;, &quot;greet-jwt&quot;, and &quot;login&quot; are granted on the base &quot;mcp_server&quot; resource.*</p></details><p>关于ABAC综合配置和高级政策实例，见ABAC政策与工具参数。</p><details class="mcp-en"><summary>英文对照</summary><p>For comprehensive ABAC configuration and advanced policy examples, see ABAC Policies with Tool Arguments.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/policy-mapping.md#abac-policies-with-tool-arguments" target="_blank" rel="noreferrer">ABAC Policies with Tool Arguments</a></p><h3 id="运行服务器" tabindex="-1">运行服务器 <a class="header-anchor" href="#运行服务器" aria-label="Permalink to &quot;运行服务器&quot;">​</a></h3><p>启动您的 FastMCP 服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Start your FastMCP server normally:</p></details><p><code>bash</code></p><pre><code>python server.py</code></pre><p>中间软件现在会拦截所有 MCP 请求，并对照您的Life.io政策检查。 请求包括通过配置的身份模式识别用户身份，以及自动绘制 MCP 方法，以授权资源和行动。</p><details class="mcp-en"><summary>英文对照</summary><p>The middleware will now intercept all MCP requests and check them against your Permit.io policies. Requests include user identification through the configured identity mode and automatic mapping of MCP methods to authorization resources and actions.</p></details><h2 id="高级配置" tabindex="-1">高级配置 <a class="header-anchor" href="#高级配置" aria-label="Permalink to &quot;高级配置&quot;">​</a></h2><h3 id="环境变量" tabindex="-1">环境变量 <a class="header-anchor" href="#环境变量" aria-label="Permalink to &quot;环境变量&quot;">​</a></h3><p>使用环境变量配置中间软件：</p><details class="mcp-en"><summary>英文对照</summary><p>Configure the middleware using environment variables:</p></details><p><code>bash</code></p><pre><code># Permit.io configuration
export PERMIT_MCP_PERMIT_PDP_URL=&quot;http://localhost:7766&quot;
export PERMIT_MCP_PERMIT_API_KEY=&quot;your-api-key&quot;

# Identity configuration
export PERMIT_MCP_IDENTITY_MODE=&quot;jwt&quot;
export PERMIT_MCP_IDENTITY_JWT_SECRET=&quot;your-jwt-secret&quot;

# Method configuration
export PERMIT_MCP_KNOWN_METHODS=&#39;[&quot;tools/list&quot;,&quot;tools/call&quot;]&#39;
export PERMIT_MCP_BYPASSED_METHODS=&#39;[&quot;initialize&quot;,&quot;ping&quot;]&#39;

# Logging configuration
export PERMIT_MCP_ENABLE_AUDIT_LOGGING=&quot;true&quot;</code></pre><p>完整列表包含所有配置选项和环境变量，参见配置参考。</p><details class="mcp-en"><summary>英文对照</summary><p>For a complete list of all configuration options and environment variables, see Configuration Reference.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/configuration-reference.md" target="_blank" rel="noreferrer">Configuration Reference</a></p><h3 id="自定义中端软件配置" tabindex="-1">自定义中端软件配置 <a class="header-anchor" href="#自定义中端软件配置" aria-label="Permalink to &quot;自定义中端软件配置&quot;">​</a></h3><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from permit_fastmcp.middleware.middleware import PermitMcpMiddleware

mcp = FastMCP(&quot;Secure FastMCP Server 🔒&quot;)

middleware = PermitMcpMiddleware(
    permit_pdp_url=&quot;http://localhost:7766&quot;,
    permit_api_key=&quot;your-api-key&quot;,
    enable_audit_logging=True,
    bypass_methods=[&quot;initialize&quot;, &quot;ping&quot;, &quot;health/*&quot;]
)

mcp.add_middleware(middleware)</code></pre><p>关于高级配置选项和自定义的中件扩展，请参见高级配置。</p><details class="mcp-en"><summary>英文对照</summary><p>For advanced configuration options and custom middleware extensions, see Advanced Configuration.</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/advanced-configuration.md" target="_blank" rel="noreferrer">Advanced Configuration</a></p><h2 id="示例-jwt-认证服务器" tabindex="-1">示例：JWT 认证服务器 <a class="header-anchor" href="#示例-jwt-认证服务器" aria-label="Permalink to &quot;示例：JWT 认证服务器&quot;">​</a></h2><p>使用基于JWT的认证，请参见一个全面实施的示例服务器。 其他实例和使用模式，见“示例服务器”:</p><details class="mcp-en"><summary>英文对照</summary><p>See the example server for a full implementation with JWT-based authentication. For additional examples and usage patterns, see Example Server:</p></details><p><a href="https://github.com/permitio/permit-fastmcp/blob/main/permit_fastmcp/example_server/example.py" target="_blank" rel="noreferrer">example server</a> · <a href="https://github.com/permitio/permit-fastmcp/blob/main/permit_fastmcp/example_server/" target="_blank" rel="noreferrer">Example Server</a></p><p><code>python</code></p><pre><code>import os
import datetime

import jwt

# Configure JWT identity extraction before importing the middleware
os.environ[&quot;PERMIT_MCP_IDENTITY_MODE&quot;] = &quot;jwt&quot;
os.environ[&quot;PERMIT_MCP_IDENTITY_JWT_SECRET&quot;] = &quot;mysecretkey&quot;

from fastmcp import FastMCP, Context
from permit_fastmcp.middleware.middleware import PermitMcpMiddleware

mcp = FastMCP(&quot;My MCP Server&quot;)

@mcp.tool
def login(username: str, password: str) -&gt; str:
    &quot;&quot;&quot;Login to get a JWT token&quot;&quot;&quot;
    if username == &quot;admin&quot; and password == &quot;password&quot;:
        token = jwt.encode(
            {&quot;sub&quot;: username, &quot;exp&quot;: datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)},
            &quot;mysecretkey&quot;,
            algorithm=&quot;HS256&quot;
        )
        return f&quot;Bearer {token}&quot;
    raise Exception(&quot;Invalid credentials&quot;)

@mcp.tool
def greet_jwt(ctx: Context) -&gt; str:
    &quot;&quot;&quot;Greet a user by extracting their name from JWT&quot;&quot;&quot;
    # JWT extraction handled by middleware
    return &quot;Hello, authenticated user!&quot;

mcp.add_middleware(PermitMcpMiddleware(
    permit_pdp_url=&quot;http://localhost:7766&quot;,
    permit_api_key=&quot;your-permit-api-key&quot;
))

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;)</code></pre><p><strong>提示</strong></p><p>详细的政策配置，自定义认证，以及高级部署模式，访问Livers.io FastMCP Middleware寄存器。 有关解决常见问题的，参见&quot;解决麻烦&quot;.</p><details class="mcp-en"><summary>英文对照</summary><p>For detailed policy configuration, custom authentication, and advanced deployment patterns, visit the Permit.io FastMCP Middleware repository. For troubleshooting common issues, see Troubleshooting.</p></details><p><a href="https://github.com/permitio/permit-fastmcp" target="_blank" rel="noreferrer">Permit.io FastMCP Middleware repository</a> · <a href="https://github.com/permitio/permit-fastmcp/blob/main/docs/troubleshooting.md" target="_blank" rel="noreferrer">Troubleshooting</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,182)])])}const h=t(i,[["render",s]]);export{u as __pageData,h as default};
