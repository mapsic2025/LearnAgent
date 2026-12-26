---
title: "Eunomia Authorization 集成"
editLink: false
prev: false
next: false
outline: 2
---

# Eunomia Authorization 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/eunomia-authorization.mdx) · [中文站对照](https://fastmcp.cn/integrations/eunomia-authorization)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将基于政策的授权添加到您的服务器中 FastMCP ，并配有 Eunomia</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add policy-based authorization to your FastMCP servers with Eunomia</p></details>

<p v-pre>在您的 FastMCP 服务器中添加基于政策的授权，使用Eunomia的授权中间软件，并使用单行代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add policy-based authorization to your FastMCP servers with a single line of code using the Eunomia authorization middleware.</p></details>

[Eunomia](https://github.com/whataboutyou-ai/eunomia)

<p v-pre>控制哪些工具，资源和提示 MCP 客户端可以在您的服务器上查看和执行。 界定基于JSON的动态政策，并获得对所有访问企图和违反情况的全面审计记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Control which tools, resources and prompts MCP clients can view and execute on your server. Define dynamic JSON-based policies and obtain a comprehensive audit log of all access attempts and violations.</p></details>

## 工作原理

<p v-pre>建于 FastMCP 的Middleware上，Eunomia中端ware截取了所有 MCP 请求到您的服务器，并自动映射 MCP 授权检查的方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Built on FastMCP's Middleware, the Eunomia middleware intercepts all MCP requests to your server and automatically maps MCP methods to authorization checks.</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

### 列出操作

<p v-pre>中间软件表现为用于列出操作的过滤器( <code>tools/list</code> , <code>resources/list</code> , <code>prompts/list</code> )，隐藏定义的政策不授权的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware behaves as a filter for listing operations (<code>tools/list</code>, <code>resources/list</code>, <code>prompts/list</code>), hiding components that the defined policies do not authorize.</p></details>

`mermaid`

<pre v-pre><code>sequenceDiagram&#10;    participant MCPClient as MCP Client&#10;    participant EunomiaMiddleware as Eunomia Middleware&#10;    participant MCPServer as FastMCP Server&#10;    participant EunomiaServer as Eunomia Server&#10;&#10;    MCPClient-&gt;&gt;EunomiaMiddleware: MCP Listing Request (e.g., tools/list)&#10;    EunomiaMiddleware-&gt;&gt;MCPServer: MCP Listing Request&#10;    MCPServer--&gt;&gt;EunomiaMiddleware: MCP Listing Response&#10;    EunomiaMiddleware-&gt;&gt;EunomiaServer: Authorization Checks&#10;    EunomiaServer-&gt;&gt;EunomiaMiddleware: Authorization Decisions&#10;    EunomiaMiddleware--&gt;&gt;MCPClient: Filtered MCP Listing Response</code></pre>

### 执行行动

<p v-pre>中间软件作为执行操作的防火墙( <code>tools/call</code> , <code>resources/read</code> , <code>prompts/get</code> )，阻断未获得定义政策授权的操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware behaves as a firewall for execution operations (<code>tools/call</code>, <code>resources/read</code>, <code>prompts/get</code>), blocking operations that are not authorized by the defined policies.</p></details>

`mermaid`

<pre v-pre><code>sequenceDiagram&#10;    participant MCPClient as MCP Client&#10;    participant EunomiaMiddleware as Eunomia Middleware&#10;    participant MCPServer as FastMCP Server&#10;    participant EunomiaServer as Eunomia Server&#10;&#10;    MCPClient-&gt;&gt;EunomiaMiddleware: MCP Execution Request (e.g., tools/call)&#10;    EunomiaMiddleware-&gt;&gt;EunomiaServer: Authorization Check&#10;    EunomiaServer-&gt;&gt;EunomiaMiddleware: Authorization Decision&#10;    EunomiaMiddleware--&gt;&gt;MCPClient: MCP Unauthorized Error (if denied)&#10;    EunomiaMiddleware-&gt;&gt;MCPServer: MCP Execution Request (if allowed)&#10;    MCPServer--&gt;&gt;EunomiaMiddleware: MCP Execution Response (if allowed)&#10;    EunomiaMiddleware--&gt;&gt;MCPClient: MCP Execution Response (if allowed)</code></pre>

## 添加授权到您的服务器

**说明**

<p v-pre>Eunomia是AI专用的授权服务器，负责处理政策决定。 服务器默认会运行嵌入在您的 MCP 服务器内，用于零功率配置，但也可以远程运行，用于集中决策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Eunomia is an AI-specific authorization server that handles policy decisions. The server runs embedded within your MCP server by default for a zero-effort configuration, but can alternatively be run remotely for centralized policy decisions.</p></details>

### 创建授权服务器

<p v-pre>首先，安装 <code>eunomia-mcp</code> 包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, install the <code>eunomia-mcp</code> package:</p></details>

`bash`

<pre v-pre><code>pip install eunomia-mcp</code></pre>

<p v-pre>然后创建一个 FastMCP 服务器，并在一行中添加Eunomia中件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then create a FastMCP server and add the Eunomia middleware in one line:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;from eunomia_mcp import create_eunomia_middleware&#10;&#10;# Create your FastMCP server&#10;mcp = FastMCP("Secure MCP Server 🔒")&#10;&#10;@mcp.tool()&#10;def add(a: int, b: int) -&gt; int:&#10;    """Add two numbers"""&#10;    return a + b&#10;&#10;# Add middleware to your server&#10;middleware = create_eunomia_middleware(policy_file="mcp_policies.json")&#10;mcp.add_middleware(middleware)&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

### 配置访问政策

<p v-pre>在您的终端中使用 <code>eunomia-mcp</code> CLI 来管理您的授权政策：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use the <code>eunomia-mcp</code> CLI in your terminal to manage your authorization policies:</p></details>

`bash`

<pre v-pre><code># Create a default policy file&#10;eunomia-mcp init&#10;&#10;# Or create a policy file customized for your FastMCP server&#10;eunomia-mcp init --custom-mcp "app.server:mcp"</code></pre>

<p v-pre>这创建了 <code>mcp_policies.json</code> 文件，您可以进一步编辑您的访问控制需要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This creates <code>mcp_policies.json</code> file that you can further edit to your access control needs.</p></details>

`bash`

<pre v-pre><code># Once edited, validate your policy file&#10;eunomia-mcp validate mcp_policies.json</code></pre>

### 运行服务器

<p v-pre>启动您的 FastMCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start your FastMCP server normally:</p></details>

`bash`

<pre v-pre><code>python server.py</code></pre>

<p v-pre>中间软件现在截取了所有 MCP 请求，并对照您的政策检查，将每个 MCP 方法映射到授权的资源和行动。 超过HTTP传输，中间软件从 <code>X-Agent-ID</code> , <code>X-User-ID</code> ，和 <code>User-Agent</code> 头识别调用者;超过 stdio 没有头，因此请求被评价为未知的代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The middleware now intercepts all MCP requests and checks them against your policies, mapping each MCP method to an authorization resource and action. Over HTTP transports, the middleware identifies the caller from the <code>X-Agent-ID</code>, <code>X-User-ID</code>, and <code>User-Agent</code> headers; over stdio there are no headers, so requests are evaluated as an unknown agent.</p></details>

**提示**

<p v-pre>详细政策配置，自定义认证，以及远程部署，访问Eunomia MCP Middleware寄存器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For detailed policy configuration, custom authentication, and remote deployments, visit the Eunomia MCP Middleware repository.</p></details>

[Eunomia MCP Middleware repository](https://github.com/whataboutyou-ai/eunomia/tree/main/pkgs/extensions/mcp)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
