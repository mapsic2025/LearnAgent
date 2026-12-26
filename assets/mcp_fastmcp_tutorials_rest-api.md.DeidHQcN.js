import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const p="/LearnAgent/fastmcp-images/assets/images/tutorial-rest-api-result.png",q=JSON.parse('{"title":"让大模型调用 REST API","description":"","frontmatter":{"title":"让大模型调用 REST API","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/tutorials/rest-api.md","filePath":"mcp/fastmcp/tutorials/rest-api.md"}'),n={name:"mcp/fastmcp/tutorials/rest-api.md"};function r(c,e,u,i,l,d){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="让大模型调用-rest-api" tabindex="-1">让大模型调用 REST API <a class="header-anchor" href="#让大模型调用-rest-api" aria-label="Permalink to &quot;让大模型调用 REST API&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/tutorials/rest-api.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>一个渐进的指南，用于使任何REST API具有 OpenAPI 光谱，供LLMs使用 FastMCP .</p><details class="mcp-en"><summary>英文对照</summary><p>A step-by-step guide to making any REST API with an OpenAPI spec available to LLMs using FastMCP.</p></details><p>你已经建立了一个强大的 REST API，现在，你希望你的LLM能够使用它。 手动为每个端点写一个包式功能是乏味的，容易出错，难以维护。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ve built a powerful REST API, and now you want your LLM to be able to use it. Manually writing a wrapper function for every single endpoint is tedious, error-prone, and hard to maintain.</p></details><p>这儿 FastMCP 闪耀着。 如果您的API有 OpenAPI (或Swagger)规范， FastMCP 可以自动将您的整个API转换成一个全功能的 MCP 服务器，使每个端点都可以作为您的AI模型的安全，打字工具。</p><details class="mcp-en"><summary>英文对照</summary><p>This is where FastMCP shines. If your API has an OpenAPI (or Swagger) specification, FastMCP can automatically convert your entire API into a fully-featured MCP server, making every endpoint available as a secure, typed tool for your AI model.</p></details><p>此指南会通过将一个公共的 REST API 转换成一个 MCP 服务器来引导您，只需几行代码即可。</p><details class="mcp-en"><summary>英文对照</summary><p>This guide will walk you through converting a public REST API into an MCP server in just a few lines of code.</p></details><p><strong>提示</strong></p><p>此教程中的每个代码块都是完整，可运行的例子。 你可以复制并粘贴到一个文件中运行，或者直接粘贴到一个 Python REPL中，像IPython那样进行尝试。</p><details class="mcp-en"><summary>英文对照</summary><p>Every code block in this tutorial is a complete, runnable example. You can copy and paste it into a file and run it, or paste it directly into a Python REPL like IPython to try it out.</p></details><h3 id="前提条件" tabindex="-1">前提条件 <a class="header-anchor" href="#前提条件" aria-label="Permalink to &quot;前提条件&quot;">​</a></h3><p>确保安装了 FastMCP . 如果没有，请遵守安装指南。</p><details class="mcp-en"><summary>英文对照</summary><p>Make sure you have FastMCP installed. If not, follow the installation guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/getting-started/installation.html">安装与验证</a></p><p><code>bash</code></p><pre><code>pip install fastmcp</code></pre><h2 id="步骤1-选择目标-api" tabindex="-1">步骤1:选择目标 API <a class="header-anchor" href="#步骤1-选择目标-api" aria-label="Permalink to &quot;步骤1:选择目标 API&quot;">​</a></h2><p>对于这个教程，我们将使用JSONPlacehouse API，一个免费的，假的在线REST API，用于测试和原型。 其完美是因为其简单且有公开 OpenAPI 规范。</p><details class="mcp-en"><summary>英文对照</summary><p>For this tutorial, we&#39;ll use the JSONPlaceholder API, a free, fake online REST API for testing and prototyping. It&#39;s perfect because it&#39;s simple and has a public OpenAPI specification.</p></details><p><a href="https://jsonplaceholder.typicode.com/" target="_blank" rel="noreferrer">JSONPlaceholder API</a></p><p>- API 基础 URL: <code>https://jsonplaceholder.typicode.com</code></p><details class="mcp-en"><summary>英文对照</summary><p>- API Base URL: <code>https://jsonplaceholder.typicode.com</code></p></details><p>- OpenAPI Spec URL:我们将使用社区提供的规范。</p><details class="mcp-en"><summary>英文对照</summary><p>- OpenAPI Spec URL: We&#39;ll use a community-provided spec for it.</p></details><h2 id="步骤2-创建-mcp-服务器" tabindex="-1">步骤2:创建 MCP 服务器 <a class="header-anchor" href="#步骤2-创建-mcp-服务器" aria-label="Permalink to &quot;步骤2:创建 MCP 服务器&quot;">​</a></h2><p>现在来魔力。 使用 <code>FastMCP.from_openapi</code> (中文(简体) ). 这种方法需要为您的 API 及其 OpenAPI 规范配置一个 <code>httpx2.AsyncClient</code> ，并自动将每个端点转换成可调用 MCP <code>Tool</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Now for the magic. We&#39;ll use <code>FastMCP.from_openapi</code>. This method takes an <code>httpx2.AsyncClient</code> configured for your API and its OpenAPI specification, and automatically converts every endpoint into a callable MCP <code>Tool</code>.</p></details><p><strong>提示</strong></p><p>更多学习与 OpenAPI 谱系合作的 OpenAPI 集成docs.</p><details class="mcp-en"><summary>英文对照</summary><p>Learn more about working with OpenAPI specs in the OpenAPI integration docs.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a></p><p><strong>说明</strong></p><p>对于这个教程，我们将直接在代码中使用简化的 OpenAPI spec. 在真实的工程中，您通常会从 URL 或本地文件中装入 spec。</p><details class="mcp-en"><summary>英文对照</summary><p>For this tutorial, we&#39;ll use a simplified OpenAPI spec directly in the code. In a real project, you would typically load the spec from a URL or local file.</p></details><p>创建名为 <code>api_server.py</code> 的文件：</p><details class="mcp-en"><summary>英文对照</summary><p>Create a file named <code>api_server.py</code>:</p></details><p><code>python api_server.py</code></p><pre><code>import httpx2
from fastmcp import FastMCP

# Create an HTTP client for the target API
client = httpx2.AsyncClient(base_url=&quot;https://jsonplaceholder.typicode.com&quot;)

# Define a simplified OpenAPI spec for JSONPlaceholder
openapi_spec = {
    &quot;openapi&quot;: &quot;3.0.0&quot;,
    &quot;info&quot;: {&quot;title&quot;: &quot;JSONPlaceholder API&quot;, &quot;version&quot;: &quot;1.0&quot;},
    &quot;paths&quot;: {
        &quot;/users&quot;: {
            &quot;get&quot;: {
                &quot;summary&quot;: &quot;Get all users&quot;,
                &quot;operationId&quot;: &quot;get_users&quot;,
                &quot;responses&quot;: {&quot;200&quot;: {&quot;description&quot;: &quot;A list of users.&quot;}}
            }
        },
        &quot;/users/{id}&quot;: {
            &quot;get&quot;: {
                &quot;summary&quot;: &quot;Get a user by ID&quot;,
                &quot;operationId&quot;: &quot;get_user_by_id&quot;,
                &quot;parameters&quot;: [{&quot;name&quot;: &quot;id&quot;, &quot;in&quot;: &quot;path&quot;, &quot;required&quot;: True, &quot;schema&quot;: {&quot;type&quot;: &quot;integer&quot;}}],
                &quot;responses&quot;: {&quot;200&quot;: {&quot;description&quot;: &quot;A single user.&quot;}}
            }
        }
    }
}

# Create the MCP server from the OpenAPI spec
mcp = FastMCP.from_openapi(
    openapi_spec=openapi_spec,
    client=client,
    name=&quot;JSONPlaceholder MCP Server&quot;
)

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, port=8000)</code></pre><p>就是这样! 仅凭几行代码，你创建了一个 MCP 服务器，将整个JSONPlacehoen API暴露为工具集。</p><details class="mcp-en"><summary>英文对照</summary><p>And that&#39;s it! With just a few lines of code, you&#39;ve created an MCP server that exposes the entire JSONPlaceholder API as a collection of tools.</p></details><h2 id="步骤-3-测试生成的服务器" tabindex="-1">步骤 3: 测试生成的服务器 <a class="header-anchor" href="#步骤-3-测试生成的服务器" aria-label="Permalink to &quot;步骤 3: 测试生成的服务器&quot;">​</a></h2><p>核实一下我们的新 MCP 服务器是否有效。 我们可以使用 <code>fastmcp.Client</code> 连接它，检查它的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s verify that our new MCP server works. We can use the <code>fastmcp.Client</code> to connect to it and inspect its tools.</p></details><p><strong>提示</strong></p><p>更多了解客户端的 FastMCP 客户端在客户端docs.</p><details class="mcp-en"><summary>英文对照</summary><p>Learn more about the FastMCP client in the client docs.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/client.html">FastMCP 客户端</a></p><p>创建一个单独的文件， <code>api_client.py</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Create a separate file, <code>api_client.py</code>:</p></details><p><code>python api_client.py</code></p><pre><code>import asyncio
from fastmcp import Client

async def main():
    # Connect to the MCP server we just created
    async with Client(&quot;http://127.0.0.1:8000/mcp&quot;) as client:

        # List the tools that were automatically generated
        tools = await client.list_tools()
        print(&quot;Generated Tools:&quot;)
        for tool in tools:
            print(f&quot;- {tool.name}&quot;)

        # Call one of the generated tools
        print(&quot;\\n\\nCalling tool &#39;get_user_by_id&#39;...&quot;)
        user = await client.call_tool(&quot;get_user_by_id&quot;, {&quot;id&quot;: 1})
        print(f&quot;Result:\\n{user.data}&quot;)

if __name__ == &quot;__main__&quot;:
    asyncio.run(main())</code></pre><p>首先，运行您的服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>First, run your server:</p></details><p><code>bash</code></p><pre><code>python api_server.py</code></pre><p>然后，在另一个终端，运行客户端：</p><details class="mcp-en"><summary>英文对照</summary><p>Then, in another terminal, run the client:</p></details><p><code>bash</code></p><pre><code>python api_client.py</code></pre><p>您应该看到一个生成工具列表 ( <code>get_users</code> , <code>get_user_by_id</code> ) 和调用 <code>get_user_by_id</code> 工具的结果，它从活的 JSONPlacehoener API 中获取数据。</p><details class="mcp-en"><summary>英文对照</summary><p>You should see a list of generated tools (<code>get_users</code>, <code>get_user_by_id</code>) and the result of calling the <code>get_user_by_id</code> tool, which fetches data from the live JSONPlaceholder API.</p></details><p><img src="`+p+`" alt="FastMCP 示例"></p><h2 id="步骤4-自定义路线图" tabindex="-1">步骤4:自定义路线图 <a class="header-anchor" href="#步骤4-自定义路线图" aria-label="Permalink to &quot;步骤4:自定义路线图&quot;">​</a></h2><p>默认情况下， FastMCP 将每个API端点转换成 MCP <code>Tool</code> . 这确保了与当代LLM客户端的最大兼容性，其中许多只支持 MCP 规范的 <code>tools</code> 部分。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, FastMCP converts every API endpoint into an MCP <code>Tool</code>. This ensures maximum compatibility with contemporary LLM clients, many of which only support the <code>tools</code> part of the MCP specification.</p></details><p>然而，对于支持完整 MCP spec，代表 <code>GET</code> 请求作为 <code>Resources</code> 的客户来说，可以更精准，更有效率。</p><details class="mcp-en"><summary>英文对照</summary><p>However, for clients that support the full MCP spec, representing <code>GET</code> requests as <code>Resources</code> can be more semantically correct and efficient.</p></details><p>FastMCP 允许用户使用&quot;路由图&quot;的概念自定义这种行为。 A <code>RouteMap</code> 是将API路由映射到一个 MCP 型。 FastMCP 对照您的自定义地图检查每个API路径顺序。 如果一个路线匹配地图，则转换为指定的 <code>mcp_type</code> . 任何与您的自定义地图不匹配的路径都会回到默认行为(成为a <code>Tool</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP allows users to customize this behavior using the concept of &quot;route maps&quot;. A <code>RouteMap</code> is a mapping of an API route to an MCP type. FastMCP checks each API route against your custom maps in order. If a route matches a map, it&#39;s converted to the specified <code>mcp_type</code>. Any route that doesn&#39;t match your custom maps will fall back to the default behavior (becoming a <code>Tool</code>).</p></details><p><strong>提示</strong></p><p>在 OpenAPI 集成docs中更多地了解路由图。</p><details class="mcp-en"><summary>英文对照</summary><p>Learn more about route maps in the OpenAPI integration docs.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a></p><p>以下是您如何添加自定义路由图，将 <code>GET</code> 请求转换为 <code>Resources</code> 和 <code>ResourceTemplates</code> (如果它们有路径参数 ):</p><details class="mcp-en"><summary>英文对照</summary><p>Here’s how you can add custom route maps to turn <code>GET</code> requests into <code>Resources</code> and <code>ResourceTemplates</code> (if they have path parameters):</p></details><p><code>python api_server_with_resources.py</code></p><pre><code>import httpx2
from fastmcp import FastMCP
from fastmcp.server.providers.openapi import RouteMap, MCPType


# Create an HTTP client for the target API
client = httpx2.AsyncClient(base_url=&quot;https://jsonplaceholder.typicode.com&quot;)

# Define a simplified OpenAPI spec for JSONPlaceholder
openapi_spec = {
    &quot;openapi&quot;: &quot;3.0.0&quot;,
    &quot;info&quot;: {&quot;title&quot;: &quot;JSONPlaceholder API&quot;, &quot;version&quot;: &quot;1.0&quot;},
    &quot;paths&quot;: {
        &quot;/users&quot;: {
            &quot;get&quot;: {
                &quot;summary&quot;: &quot;Get all users&quot;,
                &quot;operationId&quot;: &quot;get_users&quot;,
                &quot;responses&quot;: {&quot;200&quot;: {&quot;description&quot;: &quot;A list of users.&quot;}}
            }
        },
        &quot;/users/{id}&quot;: {
            &quot;get&quot;: {
                &quot;summary&quot;: &quot;Get a user by ID&quot;,
                &quot;operationId&quot;: &quot;get_user_by_id&quot;,
                &quot;parameters&quot;: [{&quot;name&quot;: &quot;id&quot;, &quot;in&quot;: &quot;path&quot;, &quot;required&quot;: True, &quot;schema&quot;: {&quot;type&quot;: &quot;integer&quot;}}],
                &quot;responses&quot;: {&quot;200&quot;: {&quot;description&quot;: &quot;A single user.&quot;}}
            }
        }
    }
}

# Create the MCP server with custom route mapping
mcp = FastMCP.from_openapi(
    openapi_spec=openapi_spec,
    client=client,
    name=&quot;JSONPlaceholder MCP Server&quot;,
    route_maps=[
        # Map GET requests with path parameters (e.g., /users/{id}) to ResourceTemplate
        RouteMap(methods=[&quot;GET&quot;], pattern=r&quot;.*\\{.*\\}.*&quot;, mcp_type=MCPType.RESOURCE_TEMPLATE),
        # Map all other GET requests to Resource
        RouteMap(methods=[&quot;GET&quot;], mcp_type=MCPType.RESOURCE),
    ]
)

if __name__ == &quot;__main__&quot;:
    mcp.run(transport=&quot;http&quot;, port=8000)</code></pre><p>使用此配置：</p><details class="mcp-en"><summary>英文对照</summary><p>With this configuration:</p></details><p>- <code>GET /users/{id}</code> 变成 <code>ResourceTemplate</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>GET /users/{id}</code> becomes a <code>ResourceTemplate</code>.</p></details><p>- <code>GET /users</code> 变成 <code>Resource</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>GET /users</code> becomes a <code>Resource</code>.</p></details><p>- 任何 <code>POST</code> , <code>PUT</code> 等终点默认仍会变成 <code>Tools</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>- Any <code>POST</code>, <code>PUT</code>, etc. endpoints would still become <code>Tools</code> by default.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,91)])])}const h=t(n,[["render",r]]);export{q as __pageData,h as default};
