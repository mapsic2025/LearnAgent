---
title: "让大模型调用 REST API"
editLink: false
prev: false
next: false
outline: 2
---

# 让大模型调用 REST API

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/tutorials/rest-api.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>一个渐进的指南，用于使任何REST API具有 OpenAPI 光谱，供LLMs使用 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A step-by-step guide to making any REST API with an OpenAPI spec available to LLMs using FastMCP.</p></details>

<p v-pre>你已经建立了一个强大的 REST API，现在，你希望你的LLM能够使用它。 手动为每个端点写一个包式功能是乏味的，容易出错，难以维护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You've built a powerful REST API, and now you want your LLM to be able to use it. Manually writing a wrapper function for every single endpoint is tedious, error-prone, and hard to maintain.</p></details>

<p v-pre>这儿 FastMCP 闪耀着。 如果您的API有 OpenAPI (或Swagger)规范， FastMCP 可以自动将您的整个API转换成一个全功能的 MCP 服务器，使每个端点都可以作为您的AI模型的安全，打字工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is where FastMCP shines. If your API has an OpenAPI (or Swagger) specification, FastMCP can automatically convert your entire API into a fully-featured MCP server, making every endpoint available as a secure, typed tool for your AI model.</p></details>

<p v-pre>此指南会通过将一个公共的 REST API 转换成一个 MCP 服务器来引导您，只需几行代码即可。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide will walk you through converting a public REST API into an MCP server in just a few lines of code.</p></details>

**提示**

<p v-pre>此教程中的每个代码块都是完整，可运行的例子。 你可以复制并粘贴到一个文件中运行，或者直接粘贴到一个 Python REPL中，像IPython那样进行尝试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every code block in this tutorial is a complete, runnable example. You can copy and paste it into a file and run it, or paste it directly into a Python REPL like IPython to try it out.</p></details>

### 前提条件

<p v-pre>确保安装了 FastMCP . 如果没有，请遵守安装指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Make sure you have FastMCP installed. If not, follow the installation guide.</p></details>

[安装与验证](/mcp/fastmcp/getting-started/installation)

`bash`

<pre v-pre><code>pip install fastmcp</code></pre>

## 步骤1:选择目标 API

<p v-pre>对于这个教程，我们将使用JSONPlacehouse API，一个免费的，假的在线REST API，用于测试和原型。 其完美是因为其简单且有公开 OpenAPI 规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For this tutorial, we'll use the JSONPlaceholder API, a free, fake online REST API for testing and prototyping. It's perfect because it's simple and has a public OpenAPI specification.</p></details>

[JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

<p v-pre>- API 基础 URL: <code>https://jsonplaceholder.typicode.com</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- API Base URL: <code>https://jsonplaceholder.typicode.com</code></p></details>

<p v-pre>- OpenAPI Spec URL:我们将使用社区提供的规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OpenAPI Spec URL: We'll use a community-provided spec for it.</p></details>

## 步骤2:创建 MCP 服务器

<p v-pre>现在来魔力。 使用 <code>FastMCP.from_openapi</code> (中文(简体) ). 这种方法需要为您的 API 及其 OpenAPI 规范配置一个 <code>httpx2.AsyncClient</code> ，并自动将每个端点转换成可调用 MCP <code>Tool</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Now for the magic. We'll use <code>FastMCP.from_openapi</code>. This method takes an <code>httpx2.AsyncClient</code> configured for your API and its OpenAPI specification, and automatically converts every endpoint into a callable MCP <code>Tool</code>.</p></details>

**提示**

<p v-pre>更多学习与 OpenAPI 谱系合作的 OpenAPI 集成docs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about working with OpenAPI specs in the OpenAPI integration docs.</p></details>

[OpenAPI 集成](/mcp/fastmcp/integrations/openapi)

**说明**

<p v-pre>对于这个教程，我们将直接在代码中使用简化的 OpenAPI spec. 在真实的工程中，您通常会从 URL 或本地文件中装入 spec。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For this tutorial, we'll use a simplified OpenAPI spec directly in the code. In a real project, you would typically load the spec from a URL or local file.</p></details>

<p v-pre>创建名为 <code>api_server.py</code> 的文件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a file named <code>api_server.py</code>:</p></details>

`python api_server.py`

<pre v-pre><code>import httpx2&#10;from fastmcp import FastMCP&#10;&#10;# Create an HTTP client for the target API&#10;client = httpx2.AsyncClient(base_url="https://jsonplaceholder.typicode.com")&#10;&#10;# Define a simplified OpenAPI spec for JSONPlaceholder&#10;openapi_spec = {&#10;    "openapi": "3.0.0",&#10;    "info": {"title": "JSONPlaceholder API", "version": "1.0"},&#10;    "paths": {&#10;        "/users": {&#10;            "get": {&#10;                "summary": "Get all users",&#10;                "operationId": "get_users",&#10;                "responses": {"200": {"description": "A list of users."}}&#10;            }&#10;        },&#10;        "/users/{id}": {&#10;            "get": {&#10;                "summary": "Get a user by ID",&#10;                "operationId": "get_user_by_id",&#10;                "parameters": [{"name": "id", "in": "path", "required": True, "schema": {"type": "integer"}}],&#10;                "responses": {"200": {"description": "A single user."}}&#10;            }&#10;        }&#10;    }&#10;}&#10;&#10;# Create the MCP server from the OpenAPI spec&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=openapi_spec,&#10;    client=client,&#10;    name="JSONPlaceholder MCP Server"&#10;)&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

<p v-pre>就是这样! 仅凭几行代码，你创建了一个 MCP 服务器，将整个JSONPlacehoen API暴露为工具集。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>And that's it! With just a few lines of code, you've created an MCP server that exposes the entire JSONPlaceholder API as a collection of tools.</p></details>

## 步骤 3: 测试生成的服务器

<p v-pre>核实一下我们的新 MCP 服务器是否有效。 我们可以使用 <code>fastmcp.Client</code> 连接它，检查它的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Let's verify that our new MCP server works. We can use the <code>fastmcp.Client</code> to connect to it and inspect its tools.</p></details>

**提示**

<p v-pre>更多了解客户端的 FastMCP 客户端在客户端docs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about the FastMCP client in the client docs.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

<p v-pre>创建一个单独的文件， <code>api_client.py</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a separate file, <code>api_client.py</code>:</p></details>

`python api_client.py`

<pre v-pre><code>import asyncio&#10;from fastmcp import Client&#10;&#10;async def main():&#10;    # Connect to the MCP server we just created&#10;    async with Client("http://127.0.0.1:8000/mcp") as client:&#10;&#10;        # List the tools that were automatically generated&#10;        tools = await client.list_tools()&#10;        print("Generated Tools:")&#10;        for tool in tools:&#10;            print(f"- {tool.name}")&#10;&#10;        # Call one of the generated tools&#10;        print("\n\nCalling tool 'get_user_by_id'...")&#10;        user = await client.call_tool("get_user_by_id", {"id": 1})&#10;        print(f"Result:\n{user.data}")&#10;&#10;if __name__ == "__main__":&#10;    asyncio.run(main())</code></pre>

<p v-pre>首先，运行您的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, run your server:</p></details>

`bash`

<pre v-pre><code>python api_server.py</code></pre>

<p v-pre>然后，在另一个终端，运行客户端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Then, in another terminal, run the client:</p></details>

`bash`

<pre v-pre><code>python api_client.py</code></pre>

<p v-pre>您应该看到一个生成工具列表 ( <code>get_users</code> , <code>get_user_by_id</code> ) 和调用 <code>get_user_by_id</code> 工具的结果，它从活的 JSONPlacehoener API 中获取数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You should see a list of generated tools (<code>get_users</code>, <code>get_user_by_id</code>) and the result of calling the <code>get_user_by_id</code> tool, which fetches data from the live JSONPlaceholder API.</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/tutorial-rest-api-result.png)

## 步骤4:自定义路线图

<p v-pre>默认情况下， FastMCP 将每个API端点转换成 MCP <code>Tool</code> . 这确保了与当代LLM客户端的最大兼容性，其中许多只支持 MCP 规范的 <code>tools</code> 部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP converts every API endpoint into an MCP <code>Tool</code>. This ensures maximum compatibility with contemporary LLM clients, many of which only support the <code>tools</code> part of the MCP specification.</p></details>

<p v-pre>然而，对于支持完整 MCP spec，代表 <code>GET</code> 请求作为 <code>Resources</code> 的客户来说，可以更精准，更有效率。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>However, for clients that support the full MCP spec, representing <code>GET</code> requests as <code>Resources</code> can be more semantically correct and efficient.</p></details>

<p v-pre>FastMCP 允许用户使用"路由图"的概念自定义这种行为。 A <code>RouteMap</code> 是将API路由映射到一个 MCP 型。 FastMCP 对照您的自定义地图检查每个API路径顺序。 如果一个路线匹配地图，则转换为指定的 <code>mcp_type</code> . 任何与您的自定义地图不匹配的路径都会回到默认行为(成为a <code>Tool</code> ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP allows users to customize this behavior using the concept of "route maps". A <code>RouteMap</code> is a mapping of an API route to an MCP type. FastMCP checks each API route against your custom maps in order. If a route matches a map, it's converted to the specified <code>mcp_type</code>. Any route that doesn't match your custom maps will fall back to the default behavior (becoming a <code>Tool</code>).</p></details>

**提示**

<p v-pre>在 OpenAPI 集成docs中更多地了解路由图。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about route maps in the OpenAPI integration docs.</p></details>

[OpenAPI 集成](/mcp/fastmcp/integrations/openapi)

<p v-pre>以下是您如何添加自定义路由图，将 <code>GET</code> 请求转换为 <code>Resources</code> 和 <code>ResourceTemplates</code> (如果它们有路径参数 ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Here’s how you can add custom route maps to turn <code>GET</code> requests into <code>Resources</code> and <code>ResourceTemplates</code> (if they have path parameters):</p></details>

`python api_server_with_resources.py`

<pre v-pre><code>import httpx2&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers.openapi import RouteMap, MCPType&#10;&#10;&#10;# Create an HTTP client for the target API&#10;client = httpx2.AsyncClient(base_url="https://jsonplaceholder.typicode.com")&#10;&#10;# Define a simplified OpenAPI spec for JSONPlaceholder&#10;openapi_spec = {&#10;    "openapi": "3.0.0",&#10;    "info": {"title": "JSONPlaceholder API", "version": "1.0"},&#10;    "paths": {&#10;        "/users": {&#10;            "get": {&#10;                "summary": "Get all users",&#10;                "operationId": "get_users",&#10;                "responses": {"200": {"description": "A list of users."}}&#10;            }&#10;        },&#10;        "/users/{id}": {&#10;            "get": {&#10;                "summary": "Get a user by ID",&#10;                "operationId": "get_user_by_id",&#10;                "parameters": [{"name": "id", "in": "path", "required": True, "schema": {"type": "integer"}}],&#10;                "responses": {"200": {"description": "A single user."}}&#10;            }&#10;        }&#10;    }&#10;}&#10;&#10;# Create the MCP server with custom route mapping&#10;mcp = FastMCP.from_openapi(&#10;    openapi_spec=openapi_spec,&#10;    client=client,&#10;    name="JSONPlaceholder MCP Server",&#10;    route_maps=[&#10;        # Map GET requests with path parameters (e.g., /users/{id}) to ResourceTemplate&#10;        RouteMap(methods=["GET"], pattern=r".*\{.*\}.*", mcp_type=MCPType.RESOURCE_TEMPLATE),&#10;        # Map all other GET requests to Resource&#10;        RouteMap(methods=["GET"], mcp_type=MCPType.RESOURCE),&#10;    ]&#10;)&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

<p v-pre>使用此配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With this configuration:</p></details>

<p v-pre>- <code>GET /users/&#123;id&#125;</code> 变成 <code>ResourceTemplate</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>GET /users/&#123;id&#125;</code> becomes a <code>ResourceTemplate</code>.</p></details>

<p v-pre>- <code>GET /users</code> 变成 <code>Resource</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>GET /users</code> becomes a <code>Resource</code>.</p></details>

<p v-pre>- 任何 <code>POST</code> , <code>PUT</code> 等终点默认仍会变成 <code>Tools</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Any <code>POST</code>, <code>PUT</code>, etc. endpoints would still become <code>Tools</code> by default.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
