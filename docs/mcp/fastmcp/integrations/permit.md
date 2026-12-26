---
title: "Permit.io Authorization 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Permit.io Authorization 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/permit.mdx) · [中文站对照](https://fastmcp.cn/integrations/permit)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>添加精细授权给您的 FastMCP 服务器，并带有 percess.io</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add fine-grained authorization to your FastMCP servers with Permit.io</p></details>

<p v-pre>在您的服务器中添加基于政策的授权 FastMCP ，使用许可。io的授权中间软件的单行代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add policy-based authorization to your FastMCP servers with a single line of code using the Permit.io authorization middleware.</p></details>

[Permit.io](https://github.com/permitio)

<p v-pre>控制哪些工具，资源和提示 MCP 客户端可以在您的服务器上查看和执行。 利用Perife.io强大的RBAC、ABAC和REBAC能力，确定动态政策，并获得对所有访问企图和违规情况的全面审计记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control which tools, resources and prompts MCP clients can view and execute on your server. Define dynamic policies using Permit.io's powerful RBAC, ABAC, and REBAC capabilities, and obtain comprehensive audit logs of all access attempts and violations.</p></details>

## 工作原理

<p v-pre>使用 FastMCP 的 Middleware, percess.io 中间ware 截取所有 MCP 请求您的服务器，并自动映射 MCP 授权检查的方法与您的Lacus.io 政策，既包括服务器方法，也包括工具执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Leveraging FastMCP's Middleware, the Permit.io middleware intercepts all MCP requests to your server and automatically maps MCP methods to authorization checks against your Permit.io policies, covering both server methods and tool execution.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

### 政策绘图

<p v-pre>中间软件自动映射 MCP 允许。io 资源与动作的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware automatically maps MCP methods to Permit.io resources and actions:</p></details>

<p v-pre>- MCP 服务器方法(例如 <code>tools/list</code> , <code>resources/read</code> ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MCP server methods (e.g., <code>tools/list</code>, <code>resources/read</code>):</p></details>

<p v-pre>- 资源： <code>&#123;server_name&#125;_&#123;component&#125;</code> (例如 <code>myserver_tools</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource: <code>&#123;server_name&#125;_&#123;component&#125;</code> (e.g., <code>myserver_tools</code>)</p></details>

<p v-pre>- 动作：动词(如 <code>list</code> , <code>read</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Action: The method verb (e.g., <code>list</code>, <code>read</code>)</p></details>

<p v-pre>- 工具执行(方法 <code>tools/call</code> ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tool execution (method <code>tools/call</code>):</p></details>

<p v-pre>- 资源： <code>&#123;server_name&#125;</code> (例如 <code>myserver</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Resource: <code>&#123;server_name&#125;</code> (e.g., <code>myserver</code>)</p></details>

<p v-pre>- 动作：工具名称(例如 <code>greet</code> )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Action: The tool name (e.g., <code>greet</code>)</p></details>

<p v-pre>政策绘图示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Permit.io Policy Mapping Example</p></details>

<p v-pre>*例：在passency.io中，“admin”角色被授予对中间软件所绘制的资源和行动的授权。 例如，“ greet” 、 “ greet-jwt” 和“ login”是“mcp_ server” 资源上的动作，“ list”是“mcp_ server_tools” 资源上的动作。*</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>*Example: In Permit.io, the 'Admin' role is granted permissions on resources and actions as mapped by the middleware. For example, 'greet', 'greet-jwt', and 'login' are actions on the 'mcp_server' resource, and 'list' is an action on the 'mcp_server_tools' resource.*</p></details>

<p v-pre>&gt; 注释：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; Note:</p></details>

<p v-pre>&gt;不要忘记在许可。io目录中将相关角色(如Admin，用户)指定给用户认证给您的 MCP 服务器(如JWT中的用户). 没有正确的角色分配，用户将无法访问您在政策中配置的资源和行动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; Don't forget to assign the relevant role (e.g., Admin, User) to the user authenticating to your MCP server (such as the user in the JWT) in the Permit.io Directory. Without the correct role assignment, users will not have access to the resources and actions you've configured in your policies.</p></details>

<p v-pre>&gt;</p>

<p v-pre>&gt; perform.io目录角色指派示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; Permit.io Directory Role Assignment Example</p></details>

<p v-pre>&gt;</p>

<p v-pre>&gt;*例：在passency.io目录中，“客户”和“admin”两个用户都被指定“admin”角色，并给予他们在您政策映射中定义的权限。*</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&gt; *Example: In Permit.io Directory, both 'client' and 'admin' users are assigned the 'Admin' role, granting them the permissions defined in your policy mapping.*</p></details>

<p v-pre>详细政策绘图实例和配置见详细政策绘图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed policy mapping examples and configuration, see Detailed Policy Mapping.</p></details>

[Detailed Policy Mapping](https://github.com/permitio/permit-fastmcp/blob/main/docs/policy-mapping.md)

### 列出操作

<p v-pre>中间软件表现为用于列出操作的过滤器( <code>tools/list</code> , <code>resources/list</code> , <code>prompts/list</code> )，隐藏定义的政策不授权的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware behaves as a filter for listing operations (<code>tools/list</code>, <code>resources/list</code>, <code>prompts/list</code>), hiding components that the defined policies do not authorize.</p></details>

`mermaid`

<pre v-pre><code>sequenceDiagram&#10;    participant MCPClient as MCP Client&#10;    participant PermitMiddleware as Permit.io Middleware&#10;    participant MCPServer as FastMCP Server&#10;    participant PermitPDP as Permit.io PDP&#10;&#10;    MCPClient-&gt;&gt;PermitMiddleware: MCP Listing Request (e.g., tools/list)&#10;    PermitMiddleware-&gt;&gt;MCPServer: MCP Listing Request&#10;    MCPServer--&gt;&gt;PermitMiddleware: MCP Listing Response&#10;    PermitMiddleware-&gt;&gt;PermitPDP: Authorization Checks&#10;    PermitPDP-&gt;&gt;PermitMiddleware: Authorization Decisions&#10;    PermitMiddleware--&gt;&gt;MCPClient: Filtered MCP Listing Response</code></pre>

### 执行行动

<p v-pre>中间软件作为执行操作的执行点( <code>tools/call</code> , <code>resources/read</code> , <code>prompts/get</code> )，阻断未获得定义政策授权的操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware behaves as an enforcement point for execution operations (<code>tools/call</code>, <code>resources/read</code>, <code>prompts/get</code>), blocking operations that are not authorized by the defined policies.</p></details>

`mermaid`

<pre v-pre><code>sequenceDiagram&#10;    participant MCPClient as MCP Client&#10;    participant PermitMiddleware as Permit.io Middleware&#10;    participant MCPServer as FastMCP Server&#10;    participant PermitPDP as Permit.io PDP&#10;&#10;    MCPClient-&gt;&gt;PermitMiddleware: MCP Execution Request (e.g., tools/call)&#10;    PermitMiddleware-&gt;&gt;PermitPDP: Authorization Check&#10;    PermitPDP-&gt;&gt;PermitMiddleware: Authorization Decision&#10;    PermitMiddleware--&gt;&gt;MCPClient: MCP Unauthorized Error (if denied)&#10;    PermitMiddleware-&gt;&gt;MCPServer: MCP Execution Request (if allowed)&#10;    MCPServer--&gt;&gt;PermitMiddleware: MCP Execution Response (if allowed)&#10;    PermitMiddleware--&gt;&gt;MCPClient: MCP Execution Response (if allowed)</code></pre>

## 添加授权到您的服务器

**说明**

<p v-pre>percess.io是云母的代理服务。 您需要许可证。io 账户和运行中的政策决策点( PDP) 才能运行中件。 您可以在本地使用Docker运行 PDP，或使用Livers.io的云PDP.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Permit.io is a cloud-native authorization service. You need a Permit.io account and a running Policy Decision Point (PDP) for the middleware to function. You can run the PDP locally with Docker or use Permit.io's cloud PDP.</p></details>

### 前提条件

<p v-pre>1. 许可证。io账户：在许可证。io上签字</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Permit.io Account: Sign up at permit.io</p></details>

[permit.io](https://permit.io)

<p v-pre>2. PDP设置：本地运行许可证。io PDP或使用云PDP(仅RBAC)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. PDP Setup: Run the Permit.io PDP locally or use the cloud PDP (RBAC only)</p></details>

<p v-pre>3. API 密钥：从仪表盘中获取您的许可。io API 密钥</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. API Key: Get your Permit.io API key from the dashboard</p></details>

### 运行许可证。io PDP

<p v-pre>与 Docker 一起本地运行 PDP:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the PDP locally with Docker:</p></details>

`bash`

<pre v-pre><code>docker run -p 7766:7766 permitio/pdp:latest</code></pre>

<p v-pre>或使用云PDP URL: <code>https://cloudpdp.api.permit.io</code> 云PDP URL:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or use the cloud PDP URL: <code>https://cloudpdp.api.permit.io</code></p></details>

### 创建授权服务器

<p v-pre>首先，安装 <code>permit-fastmcp</code> 包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, install the <code>permit-fastmcp</code> package:</p></details>

`bash`

<pre v-pre><code># Using UV (recommended)&#10;uv add permit-fastmcp&#10;&#10;# Using pip&#10;pip install permit-fastmcp</code></pre>

<p v-pre>然后创建一个 FastMCP 服务器，并添加Livers.io中件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then create a FastMCP server and add the Permit.io middleware:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from permit_fastmcp.middleware.middleware import PermitMcpMiddleware&#10;&#10;mcp = FastMCP("Secure FastMCP Server 🔒")&#10;&#10;@mcp.tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet a user by name"""&#10;    return f"Hello, {name}!"&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Add two numbers"""&#10;    return a + b&#10;&#10;# Add Permit.io authorization middleware&#10;mcp.add_middleware(PermitMcpMiddleware(&#10;    permit_pdp_url="http://localhost:7766",&#10;    permit_api_key="your-permit-api-key"&#10;))&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http")</code></pre>

### 配置访问政策

<p v-pre>在许可。io仪表板中创建您的授权政策：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create your authorization policies in the Permit.io dashboard:</p></details>

<p v-pre>1. 创建资源：定义资源如 <code>mcp_server</code> 和 <code>mcp_server_tools</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Create Resources: Define resources like <code>mcp_server</code> and <code>mcp_server_tools</code></p></details>

<p v-pre>2. 定义动作：添加动作如 <code>greet</code> , <code>add</code> , <code>list</code> , <code>read</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Define Actions: Add actions like <code>greet</code>, <code>add</code>, <code>list</code>, <code>read</code></p></details>

<p v-pre>3. 创建角色：定义角色如 <code>Admin</code> , <code>User</code> , <code>Guest</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Create Roles: Define roles like <code>Admin</code>, <code>User</code>, <code>Guest</code></p></details>

<p v-pre>4. 分配权限：授予角色获取特定资源和行动</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Assign Permissions: Grant roles access to specific resources and actions</p></details>

<p v-pre>5. 指派用户：在许可。io目录中向用户指派角色</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Assign Users: Assign roles to users in the Permit.io Directory</p></details>

<p v-pre>关于分步设置指令和故障排除，参见Gene Started&amp; FAQ.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For step-by-step setup instructions and troubleshooting, see Getting Started &amp; FAQ.</p></details>

[Getting Started & FAQ](https://github.com/permitio/permit-fastmcp/blob/main/docs/getting-started.md)

#### 示例政策配置

<p v-pre>政策在许可。io仪表板中定义，但您也可以使用许可。io Terraform供应商在代码中定义政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Policies are defined in the Permit.io dashboard, but you can also use the Permit.io Terraform provider to define policies in code.</p></details>

[Permit.io Terraform provider](https://github.com/permitio/terraform-provider-permit-io)

`terraform`

<pre v-pre><code># Resources&#10;resource "permitio_resource" "mcp_server" {&#10;  name = "mcp_server"&#10;  key  = "mcp_server"&#10;&#10;  actions = {&#10;    "greet" = { name = "greet" }&#10;    "add"   = { name = "add" }&#10;  }&#10;}&#10;&#10;resource "permitio_resource" "mcp_server_tools" {&#10;  name = "mcp_server_tools"&#10;  key  = "mcp_server_tools"&#10;&#10;  actions = {&#10;    "list" = { name = "list" }&#10;  }&#10;}&#10;&#10;# Roles&#10;resource "permitio_role" "Admin" {&#10;  key         = "Admin"&#10;  name        = "Admin"&#10;  permissions = [&#10;    "mcp_server:greet",&#10;    "mcp_server:add", &#10;    "mcp_server_tools:list"&#10;  ]&#10;}</code></pre>

<p v-pre>您也可以使用Perife.io CLI,API或SDK来管理政策，以及直接使用REGO(开放政策代理的政策语言)来撰写政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also use the Permit.io CLI, API or SDKs to manage policies, as well as writing policies directly in REGO (Open Policy Agent's policy language).</p></details>

[Permit.io CLI](https://github.com/permitio/permit-cli) · [API](https://api.permit.io/scalar) · [SDKs](https://github.com/permitio/permit-python)

<p v-pre>包括ABAC和RBAC组合在内的完整政策实例，见Encent Policy。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For complete policy examples including ABAC and RBAC configurations, see Example Policies.</p></details>

[Example Policies](https://github.com/permitio/permit-fastmcp/tree/main/docs/example_policies)

### 身份管理

<p v-pre>中间软件支持多种身份提取模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware supports multiple identity extraction modes:</p></details>

<p v-pre>- 固定身份：对所有请求使用固定身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Fixed Identity: Use a fixed identity for all requests</p></details>

<p v-pre>-基于头的：从 HTTP 头部提取身份</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Header-based: Extract identity from HTTP headers</p></details>

<p v-pre>-基于JWT的：提取和核实JWT的标志</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- JWT-based: Extract and verify JWT tokens</p></details>

<p v-pre>- 源码：使用 MCP 上下文源字段</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Source-based: Use the MCP context source field</p></details>

<p v-pre>中间软件读其 <code>PERMIT_MCP_*</code> 环境变量一次，当 <code>permit_fastmcp</code> 导入时，所以在导入前设置。 详细身份模式配置和环境变量参见身份模式和环境变量。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware reads its <code>PERMIT_MCP_*</code> environment variables once, when <code>permit_fastmcp</code> is imported, so set them before the import. For detailed identity mode configuration and environment variables, see Identity Modes &amp; Environment Variables.</p></details>

[Identity Modes & Environment Variables](https://github.com/permitio/permit-fastmcp/blob/main/docs/identity-modes.md)

#### JWT 认证示例

`python`

<pre v-pre><code>import os&#10;&#10;# Configure JWT identity extraction before importing the middleware&#10;os.environ["PERMIT_MCP_IDENTITY_MODE"] = "jwt"&#10;os.environ["PERMIT_MCP_IDENTITY_JWT_SECRET"] = "your-jwt-secret"&#10;&#10;from fastmcp import FastMCP&#10;from permit_fastmcp.middleware.middleware import PermitMcpMiddleware&#10;&#10;mcp = FastMCP("Secure FastMCP Server 🔒")&#10;&#10;mcp.add_middleware(PermitMcpMiddleware(&#10;    permit_pdp_url="http://localhost:7766",&#10;    permit_api_key="your-permit-api-key"&#10;))</code></pre>

### ABAC 工具参数政策

<p v-pre>中间软件支持基于属性的存取控制(ABAC)政策，这些政策可以评价工具参数作为属性。 工具参数自动被平整为单个属性(如 <code>arg_name</code> , <code>arg_number</code> )，用于颗粒政策条件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware supports Attribute-Based Access Control (ABAC) policies that can evaluate tool arguments as attributes. Tool arguments are automatically flattened as individual attributes (e.g., <code>arg_name</code>, <code>arg_number</code>) for granular policy conditions.</p></details>

<p v-pre>ABAC 条件示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ABAC Condition Example</p></details>

<p v-pre>*例：创建条件类似 <code>resource.arg_number greater-than 10</code> 的动态资源，只允许在数字参数超过10时使用 <code>conditional-greet</code> 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>*Example: Create dynamic resources with conditions like <code>resource.arg_number greater-than 10</code> to allow the <code>conditional-greet</code> tool only when the number argument exceeds 10.*</p></details>

#### 示例：有条件的进入

<p v-pre>创建一个条件像 <code>resource.arg_number greater-than 10</code> 的动态资源，只允许当数字参数超过 10 时使用 <code>conditional-greet</code> 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a dynamic resource with conditions like <code>resource.arg_number greater-than 10</code> to allow the <code>conditional-greet</code> tool only when the number argument exceeds 10.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from permit_fastmcp.middleware.middleware import PermitMcpMiddleware&#10;&#10;mcp = FastMCP("Secure FastMCP Server 🔒")&#10;mcp.add_middleware(PermitMcpMiddleware(&#10;    permit_pdp_url="http://localhost:7766",&#10;    permit_api_key="your-permit-api-key"&#10;))&#10;&#10;&#10;@mcp.tool&#10;def conditional_greet(name: str, number: int) -&gt; str:&#10;    """Greet a user only if number &gt; 10"""&#10;    return f"Hello, {name}! Your number is {number}"</code></pre>

<p v-pre>ABAC 政策示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ABAC Policy Example</p></details>

<p v-pre>*例：管理员角色被授予"条件-greet"动作在"大格莱特"动态资源上的访问权限，而其他工具如"greet","greet-jwt","login"则被授予在基数"mcp_server"资源上。*</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>*Example: The Admin role is granted access to the "conditional-greet" action on the "Big-greets" dynamic resource, while other tools like "greet", "greet-jwt", and "login" are granted on the base "mcp_server" resource.*</p></details>

<p v-pre>关于ABAC综合配置和高级政策实例，见ABAC政策与工具参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For comprehensive ABAC configuration and advanced policy examples, see ABAC Policies with Tool Arguments.</p></details>

[ABAC Policies with Tool Arguments](https://github.com/permitio/permit-fastmcp/blob/main/docs/policy-mapping.md#abac-policies-with-tool-arguments)

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server normally:</p></details>

`bash`

<pre v-pre><code>python server.py</code></pre>

<p v-pre>中间软件现在会拦截所有 MCP 请求，并对照您的Life.io政策检查。 请求包括通过配置的身份模式识别用户身份，以及自动绘制 MCP 方法，以授权资源和行动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware will now intercept all MCP requests and check them against your Permit.io policies. Requests include user identification through the configured identity mode and automatic mapping of MCP methods to authorization resources and actions.</p></details>

## 高级配置

### 环境变量

<p v-pre>使用环境变量配置中间软件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure the middleware using environment variables:</p></details>

`bash`

<pre v-pre><code># Permit.io configuration&#10;export PERMIT_MCP_PERMIT_PDP_URL="http://localhost:7766"&#10;export PERMIT_MCP_PERMIT_API_KEY="your-api-key"&#10;&#10;# Identity configuration&#10;export PERMIT_MCP_IDENTITY_MODE="jwt"&#10;export PERMIT_MCP_IDENTITY_JWT_SECRET="your-jwt-secret"&#10;&#10;# Method configuration&#10;export PERMIT_MCP_KNOWN_METHODS='["tools/list","tools/call"]'&#10;export PERMIT_MCP_BYPASSED_METHODS='["initialize","ping"]'&#10;&#10;# Logging configuration&#10;export PERMIT_MCP_ENABLE_AUDIT_LOGGING="true"</code></pre>

<p v-pre>完整列表包含所有配置选项和环境变量，参见配置参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a complete list of all configuration options and environment variables, see Configuration Reference.</p></details>

[Configuration Reference](https://github.com/permitio/permit-fastmcp/blob/main/docs/configuration-reference.md)

### 自定义中端软件配置

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from permit_fastmcp.middleware.middleware import PermitMcpMiddleware&#10;&#10;mcp = FastMCP("Secure FastMCP Server 🔒")&#10;&#10;middleware = PermitMcpMiddleware(&#10;    permit_pdp_url="http://localhost:7766",&#10;    permit_api_key="your-api-key",&#10;    enable_audit_logging=True,&#10;    bypass_methods=["initialize", "ping", "health/*"]&#10;)&#10;&#10;mcp.add_middleware(middleware)</code></pre>

<p v-pre>关于高级配置选项和自定义的中件扩展，请参见高级配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For advanced configuration options and custom middleware extensions, see Advanced Configuration.</p></details>

[Advanced Configuration](https://github.com/permitio/permit-fastmcp/blob/main/docs/advanced-configuration.md)

## 示例：JWT 认证服务器

<p v-pre>使用基于JWT的认证，请参见一个全面实施的示例服务器。 其他实例和使用模式，见“示例服务器”:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the example server for a full implementation with JWT-based authentication. For additional examples and usage patterns, see Example Server:</p></details>

[example server](https://github.com/permitio/permit-fastmcp/blob/main/permit_fastmcp/example_server/example.py) · [Example Server](https://github.com/permitio/permit-fastmcp/blob/main/permit_fastmcp/example_server/)

`python`

<pre v-pre><code>import os&#10;import datetime&#10;&#10;import jwt&#10;&#10;# Configure JWT identity extraction before importing the middleware&#10;os.environ["PERMIT_MCP_IDENTITY_MODE"] = "jwt"&#10;os.environ["PERMIT_MCP_IDENTITY_JWT_SECRET"] = "mysecretkey"&#10;&#10;from fastmcp import FastMCP, Context&#10;from permit_fastmcp.middleware.middleware import PermitMcpMiddleware&#10;&#10;mcp = FastMCP("My MCP Server")&#10;&#10;@mcp.tool&#10;def login(username: str, password: str) -&gt; str:&#10;    """Login to get a JWT token"""&#10;    if username == "admin" and password == "password":&#10;        token = jwt.encode(&#10;            {"sub": username, "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)},&#10;            "mysecretkey",&#10;            algorithm="HS256"&#10;        )&#10;        return f"Bearer {token}"&#10;    raise Exception("Invalid credentials")&#10;&#10;@mcp.tool&#10;def greet_jwt(ctx: Context) -&gt; str:&#10;    """Greet a user by extracting their name from JWT"""&#10;    # JWT extraction handled by middleware&#10;    return "Hello, authenticated user!"&#10;&#10;mcp.add_middleware(PermitMcpMiddleware(&#10;    permit_pdp_url="http://localhost:7766",&#10;    permit_api_key="your-permit-api-key"&#10;))&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http")</code></pre>

**提示**

<p v-pre>详细的政策配置，自定义认证，以及高级部署模式，访问Livers.io FastMCP Middleware寄存器。 有关解决常见问题的，参见"解决麻烦".</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed policy configuration, custom authentication, and advanced deployment patterns, visit the Permit.io FastMCP Middleware repository. For troubleshooting common issues, see Troubleshooting.</p></details>

[Permit.io FastMCP Middleware repository](https://github.com/permitio/permit-fastmcp) · [Troubleshooting](https://github.com/permitio/permit-fastmcp/blob/main/docs/troubleshooting.md)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
