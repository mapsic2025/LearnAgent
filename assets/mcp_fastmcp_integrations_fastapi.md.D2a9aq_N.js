import{_ as e,o as a,c as o,a2 as n}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"FastAPI 集成","description":"","frontmatter":{"title":"FastAPI 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/fastapi.md","filePath":"mcp/fastmcp/integrations/fastapi.md"}'),s={name:"mcp/fastmcp/integrations/fastapi.md"};function r(p,t,i,c,d,u){return a(),o("div",null,[...t[0]||(t[0]=[n(`<h1 id="fastapi-集成" tabindex="-1">FastAPI 集成 <a class="header-anchor" href="#fastapi-集成" aria-label="Permalink to &quot;FastAPI 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/fastapi.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/fastapi" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将 FastMCP 与 FastAPI 应用程序整合</p><details class="mcp-en"><summary>英文对照</summary><p>Integrate FastMCP with FastAPI applications</p></details><p>FastMCP 提供了两种强大的与 FastAPI 应用程序整合的方法：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP provides two powerful ways to integrate with FastAPI applications:</p></details><p>1. 从您的 FastAPI app 生成一个 MCP 服务器 - 将现有的 API 端点转换为 MCP 工具</p><details class="mcp-en"><summary>英文对照</summary><p>1. Generate an MCP server FROM your FastAPI app - Convert existing API endpoints into MCP tools</p></details><p>2. 挂载一个 MCP 服务器 ONTO您的 FastAPI app - 添加 MCP 功能到您的网络应用程序</p><details class="mcp-en"><summary>英文对照</summary><p>2. Mount an MCP server INTO your FastAPI app - Add MCP functionality to your web application</p></details><p><strong>说明</strong></p><p>在从 FastAPI 生成一个 MCP 服务器时， FastMCP 使用引擎盖下的OpenAPIProvider(v3.0.0+)从你的 FastAPI app的 OpenAPI spec中获取源工具。 见供应商如何理解 FastMCP 源组件。</p><details class="mcp-en"><summary>英文对照</summary><p>When generating an MCP server from FastAPI, FastMCP uses OpenAPIProvider (v3.0.0+) under the hood to source tools from your FastAPI app&#39;s OpenAPI spec. See Providers to understand how FastMCP sources components.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/providers/overview.html">组件提供方概览</a></p><p><strong>提示</strong></p><p>从 OpenAPI 生成 MCP 服务器是用 FastMCP 开始的绝佳方法，但实际上LLMs在设计良好和设计精良的 MCP 服务器上比自动转换的 OpenAPI 服务器上能实现显著的更好性能。 对于具有许多终点和参数的复杂API来说，情况尤其如此。</p><details class="mcp-en"><summary>英文对照</summary><p>Generating MCP servers from OpenAPI is a great way to get started with FastMCP, but in practice LLMs achieve significantly better performance with well-designed and curated MCP servers than with auto-converted OpenAPI servers. This is especially true for complex APIs with many endpoints and parameters.</p></details><p>我们建议使用 FastAPI 集成用于靴子绑定和原型，而不是用于将你的API反射给LLM客户端。 详见该帖子停止将您的 REST APIS 转换为 MCP 。</p><details class="mcp-en"><summary>英文对照</summary><p>We recommend using the FastAPI integration for bootstrapping and prototyping, not for mirroring your API to LLM clients. See the post Stop Converting Your REST APIs to MCP for more details.</p></details><p><a href="https://www.jlowin.dev/blog/stop-converting-rest-apis-to-mcp" target="_blank" rel="noreferrer">Stop Converting Your REST APIs to MCP</a></p><p><strong>说明</strong></p><p>FastMCP *不* 包括 FastAPI ;您必须单独安装才能使用此集成。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP does *not* include FastAPI as a dependency; you must install it separately to use this integration.</p></details><h2 id="示例-fastapi-应用程序" tabindex="-1">示例 FastAPI 应用程序 <a class="header-anchor" href="#示例-fastapi-应用程序" aria-label="Permalink to &quot;示例 FastAPI 应用程序&quot;">​</a></h2><p>在整个指南中，我们将使用这个电子商务API作为我们的例子(点击 <code>Copy</code> 按钮将其复制，以便与其他代码块一起使用):</p><details class="mcp-en"><summary>英文对照</summary><p>Throughout this guide, we&#39;ll use this e-commerce API as our example (click the <code>Copy</code> button to copy it for use with other code blocks):</p></details><p><code>python expandable</code></p><pre><code># Copy this FastAPI server into other code blocks in this guide

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

# Models
class Product(BaseModel):
    name: str
    price: float
    category: str
    description: str | None = None

class ProductResponse(BaseModel):
    id: int
    name: str
    price: float
    category: str
    description: str | None = None

# Create FastAPI app
app = FastAPI(title=&quot;E-commerce API&quot;, version=&quot;1.0.0&quot;)

# In-memory database
products_db = {
    1: ProductResponse(
        id=1, name=&quot;Laptop&quot;, price=999.99, category=&quot;Electronics&quot;
    ),
    2: ProductResponse(
        id=2, name=&quot;Mouse&quot;, price=29.99, category=&quot;Electronics&quot;
    ),
    3: ProductResponse(
        id=3, name=&quot;Desk Chair&quot;, price=299.99, category=&quot;Furniture&quot;
    ),
}
next_id = 4

@app.get(&quot;/products&quot;, response_model=list[ProductResponse])
def list_products(
    category: str | None = None,
    max_price: float | None = None,
) -&gt; list[ProductResponse]:
    &quot;&quot;&quot;List all products with optional filtering.&quot;&quot;&quot;
    products = list(products_db.values())
    if category:
        products = [p for p in products if p.category == category]
    if max_price:
        products = [p for p in products if p.price &lt;= max_price]
    return products

@app.get(&quot;/products/{product_id}&quot;, response_model=ProductResponse)
def get_product(product_id: int):
    &quot;&quot;&quot;Get a specific product by ID.&quot;&quot;&quot;
    if product_id not in products_db:
        raise HTTPException(status_code=404, detail=&quot;Product not found&quot;)
    return products_db[product_id]

@app.post(&quot;/products&quot;, response_model=ProductResponse)
def create_product(product: Product):
    &quot;&quot;&quot;Create a new product.&quot;&quot;&quot;
    global next_id
    product_response = ProductResponse(id=next_id, **product.model_dump())
    products_db[next_id] = product_response
    next_id += 1
    return product_response

@app.put(&quot;/products/{product_id}&quot;, response_model=ProductResponse)
def update_product(product_id: int, product: Product):
    &quot;&quot;&quot;Update an existing product.&quot;&quot;&quot;
    if product_id not in products_db:
        raise HTTPException(status_code=404, detail=&quot;Product not found&quot;)
    products_db[product_id] = ProductResponse(
        id=product_id,
        **product.model_dump(),
    )
    return products_db[product_id]

@app.delete(&quot;/products/{product_id}&quot;)
def delete_product(product_id: int):
    &quot;&quot;&quot;Delete a product.&quot;&quot;&quot;
    if product_id not in products_db:
        raise HTTPException(status_code=404, detail=&quot;Product not found&quot;)
    del products_db[product_id]
    return {&quot;message&quot;: &quot;Product deleted&quot;}</code></pre><p><strong>提示</strong></p><p>本指南中所有后续的代码示例都假设您已经定义了上面 FastAPI 应用程序代码。 每个实例都基于这个基础应用程序， <code>app</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>All subsequent code examples in this guide assume you have the above FastAPI application code already defined. Each example builds upon this base application, <code>app</code>.</p></details><h2 id="生成一个-mcp-服务器" tabindex="-1">生成一个 MCP 服务器 <a class="header-anchor" href="#生成一个-mcp-服务器" aria-label="Permalink to &quot;生成一个 MCP 服务器&quot;">​</a></h2><p><strong>引入版本</strong>　2.0.0</p><p>用于拖曳一个 MCP 服务器的最常见方法之一是从一个现有的 FastAPI 应用程序生成它。 FastMCP 将公开您的 FastAPI 端点为 MCP 组件(工具，默认情况下)，以便将您的API暴露给LLM客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>One of the most common ways to bootstrap an MCP server is to generate it from an existing FastAPI application. FastMCP will expose your FastAPI endpoints as MCP components (tools, by default) in order to expose your API to LLM clients.</p></details><h3 id="基本转换" tabindex="-1">基本转换 <a class="header-anchor" href="#基本转换" aria-label="Permalink to &quot;基本转换&quot;">​</a></h3><p>将 FastAPI app转换为单行的 MCP 服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Convert the FastAPI app to an MCP server with a single line:</p></details><p><code>python</code></p><pre><code># Assumes the FastAPI app from above is already defined
from fastmcp import FastMCP

# Convert to MCP server
mcp = FastMCP.from_fastapi(app=app)

if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><h3 id="添加组件" tabindex="-1">添加组件 <a class="header-anchor" href="#添加组件" aria-label="Permalink to &quot;添加组件&quot;">​</a></h3><p>您的转换 MCP 服务器是一个完整的 FastMCP 实例，意思是您可以像其他 FastMCP 实例一样，在它中添加新的工具、资源和其他组件。</p><details class="mcp-en"><summary>英文对照</summary><p>Your converted MCP server is a full FastMCP instance, meaning you can add new tools, resources, and other components to it just like you would with any other FastMCP instance.</p></details><p><code>python</code></p><pre><code># Assumes the FastAPI app from above is already defined
from fastmcp import FastMCP

# Convert to MCP server
mcp = FastMCP.from_fastapi(app=app)

# Add a new tool
@mcp.tool
def get_product(product_id: int) -&gt; ProductResponse:
    &quot;&quot;&quot;Get a product by ID.&quot;&quot;&quot;
    return products_db[product_id]

# Run the MCP server
if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><h3 id="与-mcp-服务器进行交互" tabindex="-1">与 MCP 服务器进行交互 <a class="header-anchor" href="#与-mcp-服务器进行交互" aria-label="Permalink to &quot;与 MCP 服务器进行交互&quot;">​</a></h3><p>一旦将您的 FastAPI 应用程序转换为一个 MCP 服务器，就可以在将其部署到基于LLM的应用程序之前，使用 FastMCP 客户端来测试功能，与它互动。</p><details class="mcp-en"><summary>英文对照</summary><p>Once you&#39;ve converted your FastAPI app to an MCP server, you can interact with it using the FastMCP client to test functionality before deploying it to an LLM-based application.</p></details><p><code>python</code></p><pre><code># Assumes the FastAPI app from above is already defined
from fastmcp import FastMCP
from fastmcp.client import Client
import asyncio

# Convert to MCP server
mcp = FastMCP.from_fastapi(app=app)

async def demo():
    async with Client(mcp) as client:
        # List available tools
        tools = await client.list_tools()
        print(f&quot;Available tools: {[t.name for t in tools]}&quot;)

        # Create a product
        result = await client.call_tool(
            &quot;create_product_products_post&quot;,
            {
                &quot;name&quot;: &quot;Wireless Keyboard&quot;,
                &quot;price&quot;: 79.99,
                &quot;category&quot;: &quot;Electronics&quot;,
                &quot;description&quot;: &quot;Bluetooth mechanical keyboard&quot;
            }
        )
        print(f&quot;Created product: {result.data}&quot;)

        # List electronics under $100
        result = await client.call_tool(
            &quot;list_products_products_get&quot;,
            {&quot;category&quot;: &quot;Electronics&quot;, &quot;max_price&quot;: 100}
        )
        print(f&quot;Affordable electronics: {result.data}&quot;)

if __name__ == &quot;__main__&quot;:
    asyncio.run(demo())</code></pre><h3 id="自定义路线映射" tabindex="-1">自定义路线映射 <a class="header-anchor" href="#自定义路线映射" aria-label="Permalink to &quot;自定义路线映射&quot;">​</a></h3><p>因为 FastMCP 的 FastAPI 集成是基于它的 OpenAPI 集成，所以可以完全以同样的方式自定义端点转换成 MCP 组件的方式。 例如，我们在这里使用一个 <code>RouteMap</code> 来映射所有请求到 MCP 资源，所有 POST/PUT/DELETE 请求到 MCP 工具：</p><details class="mcp-en"><summary>英文对照</summary><p>Because FastMCP&#39;s FastAPI integration is based on its OpenAPI integration, you can customize how endpoints are converted to MCP components in exactly the same way. For example, here we use a <code>RouteMap</code> to map all GET requests to MCP resources, and all POST/PUT/DELETE requests to MCP tools:</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a></p><p><code>python</code></p><pre><code># Assumes the FastAPI app from above is already defined
from fastmcp import FastMCP
from fastmcp.server.providers.openapi import RouteMap, MCPType

# Custom mapping rules
mcp = FastMCP.from_fastapi(
    app=app,
    route_maps=[
        # GET with path params → ResourceTemplates
        RouteMap(
            methods=[&quot;GET&quot;], 
            pattern=r&quot;.*\\{.*\\}.*&quot;, 
            mcp_type=MCPType.RESOURCE_TEMPLATE
        ),
        # Other GETs → Resources
        RouteMap(
            methods=[&quot;GET&quot;], 
            pattern=r&quot;.*&quot;, 
            mcp_type=MCPType.RESOURCE
        ),
        # POST/PUT/DELETE → Tools (default)
    ],
)

# Now:
# - GET /products → Resource
# - GET /products/{id} → ResourceTemplate
# - POST/PUT/DELETE → Tools</code></pre><p><strong>提示</strong></p><p>要更多地了解转换过程的定制，请参见 OpenAPI 整合指南。</p><details class="mcp-en"><summary>英文对照</summary><p>To learn more about customizing the conversion process, see the OpenAPI Integration guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a></p><h3 id="认证和请求头" tabindex="-1">认证和请求头 <a class="header-anchor" href="#认证和请求头" aria-label="Permalink to &quot;认证和请求头&quot;">​</a></h3><p>您可以通过 <code>httpx_client_kwargs</code> 参数配置头和其他客户端选项。 例如，为了在您的 FastAPI 应用中添加认证，您可以将一个 <code>headers</code> 字典通过 <code>httpx_client_kwargs</code> 参数：</p><details class="mcp-en"><summary>英文对照</summary><p>You can configure headers and other client options via the <code>httpx_client_kwargs</code> parameter. For example, to add authentication to your FastAPI app, you can pass a <code>headers</code> dictionary to the <code>httpx_client_kwargs</code> parameter:</p></details><p><code>python</code></p><pre><code># Assumes the FastAPI app from above is already defined
from fastmcp import FastMCP

# Add authentication to your FastAPI app
from fastapi import Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if credentials.credentials != &quot;secret-token&quot;:
        raise HTTPException(status_code=401, detail=&quot;Invalid authentication&quot;)
    return credentials.credentials

# Add a protected endpoint
@app.get(&quot;/admin/stats&quot;, dependencies=[Depends(verify_token)])
def get_admin_stats():
    return {
        &quot;total_products&quot;: len(products_db),
        &quot;categories&quot;: list(set(p.category for p in products_db.values()))
    }

# Create MCP server with authentication headers
mcp = FastMCP.from_fastapi(
    app=app,
    httpx_client_kwargs={
        &quot;headers&quot;: {
            &quot;Authorization&quot;: &quot;Bearer secret-token&quot;,
        }
    }
)</code></pre><h2 id="正在挂载一个-mcp-服务器" tabindex="-1">正在挂载一个 MCP 服务器 <a class="header-anchor" href="#正在挂载一个-mcp-服务器" aria-label="Permalink to &quot;正在挂载一个 MCP 服务器&quot;">​</a></h2><p><strong>引入版本</strong>　2.3.1</p><p>除了生成服务器， FastMCP 还可以为您现有的 FastAPI 应用程序中添加 MCP 服务器提供便利。 您可以通过挂载 MCP ASGI 应用程序来做到这一点。</p><details class="mcp-en"><summary>英文对照</summary><p>In addition to generating servers, FastMCP can facilitate adding MCP servers to your existing FastAPI application. You can do this by mounting the MCP ASGI application.</p></details><h3 id="基本挂载" tabindex="-1">基本挂载 <a class="header-anchor" href="#基本挂载" aria-label="Permalink to &quot;基本挂载&quot;">​</a></h3><p>要挂载一个 MCP 服务器，您可以在您的 FastMCP 实例上使用 <code>http_app</code> 方法。 这将返回一个可以挂载到您的 ASGI 应用程序 FastAPI 。</p><details class="mcp-en"><summary>英文对照</summary><p>To mount an MCP server, you can use the <code>http_app</code> method on your FastMCP instance. This will return an ASGI application that can be mounted to your FastAPI application.</p></details><p><code>python</code></p><pre><code># Assumes products_db from the example app above is already defined
from fastmcp import FastMCP
from fastapi import FastAPI

# Create MCP server
mcp = FastMCP(&quot;Analytics Tools&quot;)

@mcp.tool
def analyze_pricing(category: str) -&gt; dict:
    &quot;&quot;&quot;Analyze pricing for a category.&quot;&quot;&quot;
    products = [p for p in products_db.values() if p.category == category]
    if not products:
        return {&quot;error&quot;: f&quot;No products in {category}&quot;}

    prices = [p.price for p in products]
    return {
        &quot;category&quot;: category,
        &quot;avg_price&quot;: round(sum(prices) / len(prices), 2),
        &quot;min&quot;: min(prices),
        &quot;max&quot;: max(prices),
    }

# Create ASGI app from MCP server
mcp_app = mcp.http_app(path=&#39;/mcp&#39;)

# Key: Pass lifespan to FastAPI
app = FastAPI(title=&quot;E-commerce API&quot;, lifespan=mcp_app.lifespan)

# Mount the MCP server
app.mount(&quot;/analytics&quot;, mcp_app)

# Now: MCP at /analytics/mcp</code></pre><h3 id="测试挂载的服务器" tabindex="-1">测试挂载的服务器 <a class="header-anchor" href="#测试挂载的服务器" aria-label="Permalink to &quot;测试挂载的服务器&quot;">​</a></h3><p>要测试挂载的HTTP端点，请通过 <code>StreamingASGITransport</code> 连接 FastMCP 客户端。 这通过您 FastAPI 在同一过程中的应用程序发送请求，包括它的中间软件，路由，和认证，而无需启动单独的HTTP服务器。 使用 <code>run_asgi_lifespan</code> 运行母应用程序的启动和关闭。</p><details class="mcp-en"><summary>英文对照</summary><p>To test the mounted HTTP endpoint, connect the FastMCP client through <code>StreamingASGITransport</code>. This sends requests through your FastAPI application in the same process, including its middleware, routing, and authentication, without starting a separate HTTP server. Use <code>run_asgi_lifespan</code> to run the parent application&#39;s startup and shutdown.</p></details><p>以下独立测试使用一个只测试的无记名符号。 以测试指南中描述的 <code>auto</code> 模式配置 <code>pytest-asyncio</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>The following standalone test uses a test-only bearer token. Configure <code>pytest-asyncio</code> in <code>auto</code> mode as described in the testing guide:</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/testing.html">测试 FastMCP 服务器</a></p><p><code>python</code></p><pre><code>import httpx2
from fastapi import FastAPI

from fastmcp import Client, FastMCP
from fastmcp.client.transports import StreamableHttpTransport
from fastmcp.server.auth.providers.jwt import StaticTokenVerifier
from fastmcp.utilities.asgi_transport import (
    StreamingASGITransport,
    run_asgi_lifespan,
)


async def test_mounted_mcp():
    auth = StaticTokenVerifier(
        tokens={&quot;test-token&quot;: {&quot;client_id&quot;: &quot;test-client&quot;, &quot;scopes&quot;: []}}
    )
    mcp = FastMCP(&quot;Test Tools&quot;, auth=auth)

    @mcp.tool
    def add(a: int, b: int) -&gt; int:
        return a + b

    mcp_app = mcp.http_app(path=&quot;/mcp&quot;)
    app = FastAPI(lifespan=mcp_app.lifespan)
    app.mount(&quot;/analytics&quot;, mcp_app)

    def http_client_factory(**kwargs):
        return httpx2.AsyncClient(
            transport=StreamingASGITransport(app),
            **kwargs,
        )

    transport = StreamableHttpTransport(
        url=&quot;http://testserver/analytics/mcp&quot;,
        auth=&quot;test-token&quot;,
        httpx_client_factory=http_client_factory,
    )
    async with run_asgi_lifespan(app):
        async with Client(transport) as client:
            result = await client.call_tool(&quot;add&quot;, {&quot;a&quot;: 1, &quot;b&quot;: 2})
            assert result.data == 3</code></pre><p>客户端URL既包括挂载前缀( <code>/analytics</code> )，也包括 MCP 应用程序路径( <code>/mcp</code> ). <code>StreamingASGITransport</code> 流回音即到达;标准 <code>httpx2.ASGITransport</code> 缓冲响应，无法完成一个长寿的SSE响应。 通过HTTP客户端工厂传递 <code>kwargs</code> ，保留了传输头，认证，以及超时设置。</p><details class="mcp-en"><summary>英文对照</summary><p>The client URL includes both the mount prefix (<code>/analytics</code>) and the MCP application&#39;s path (<code>/mcp</code>). <code>StreamingASGITransport</code> streams responses as they arrive; the standard <code>httpx2.ASGITransport</code> buffers responses and cannot complete a long-lived SSE response. Passing <code>kwargs</code> through the HTTP client factory preserves the transport&#39;s headers, authentication, and timeout settings.</p></details><h2 id="提供llm友好的api" tabindex="-1">提供LLM友好的API <a class="header-anchor" href="#提供llm友好的api" aria-label="Permalink to &quot;提供LLM友好的API&quot;">​</a></h2><p>一个常见的模式是从您的 FastAPI 应用生成一个 MCP 服务器，并服务同一应用程序的两种接口。 与您的常规 API 一起提供一个 LLM 优化接口：</p><details class="mcp-en"><summary>英文对照</summary><p>A common pattern is to generate an MCP server from your FastAPI app and serve both interfaces from the same application. This provides an LLM-optimized interface alongside your regular API:</p></details><p><code>python</code></p><pre><code># Assumes the FastAPI app from above is already defined
from fastmcp import FastMCP
from fastapi import FastAPI

# 1. Generate MCP server from your API
mcp = FastMCP.from_fastapi(app=app, name=&quot;E-commerce MCP&quot;)

# 2. Create the MCP&#39;s ASGI app
mcp_app = mcp.http_app(path=&#39;/mcp&#39;)

# 3. Create a new FastAPI app that combines both sets of routes
combined_app = FastAPI(
    title=&quot;E-commerce API with MCP&quot;,
    routes=[
        *mcp_app.routes,  # MCP routes
        *app.routes,      # Original API routes
    ],
    lifespan=mcp_app.lifespan,
)

# Now you have:
# - Regular API: http://localhost:8000/products
# - LLM-friendly MCP: http://localhost:8000/mcp
# Both served from the same FastAPI application!</code></pre><p>这种方法允许您保持一个单一的代码库，同时同时为LLM客户端提供传统的REST端点和 MCP - 兼容端点。</p><details class="mcp-en"><summary>英文对照</summary><p>This approach lets you maintain a single codebase while offering both traditional REST endpoints and MCP-compatible endpoints for LLM clients.</p></details><h2 id="主要考虑因素" tabindex="-1">主要考虑因素 <a class="header-anchor" href="#主要考虑因素" aria-label="Permalink to &quot;主要考虑因素&quot;">​</a></h2><h3 id="操作标识" tabindex="-1">操作标识 <a class="header-anchor" href="#操作标识" aria-label="Permalink to &quot;操作标识&quot;">​</a></h3><p>FastAPI 操作ID成为 MCP 组件名称，切到第一个双下划线( <code>__</code> ). 没有明文 <code>operation_id</code> , FastAPI 生成一个如 <code>get_user_users__user_id__get</code> ，成为工具名 <code>get_user_users</code> . 指定有意义的操作标识：</p><details class="mcp-en"><summary>英文对照</summary><p>FastAPI operation IDs become MCP component names, cut at the first double underscore (<code>__</code>). Without an explicit <code>operation_id</code>, FastAPI generates one such as <code>get_user_users__user_id__get</code>, which becomes the tool name <code>get_user_users</code>. Specify meaningful operation IDs:</p></details><p><code>python</code></p><pre><code># Good - explicit operation_id
@app.get(&quot;/users/{user_id}&quot;, operation_id=&quot;get_user_by_id&quot;)
def get_user(user_id: int):
    return {&quot;id&quot;: user_id}

# Less ideal - auto-generated name
@app.get(&quot;/users/{user_id}&quot;)
def get_user(user_id: int):
    return {&quot;id&quot;: user_id}</code></pre><h3 id="生命周期管理" tabindex="-1">生命周期管理 <a class="header-anchor" href="#生命周期管理" aria-label="Permalink to &quot;生命周期管理&quot;">​</a></h3><p>当安装 MCP 服务器时，总是通过生命周期上下文：</p><details class="mcp-en"><summary>英文对照</summary><p>When mounting MCP servers, always pass the lifespan context:</p></details><p><code>python</code></p><pre><code># Correct - lifespan passed, path=&quot;/&quot; since we mount at /mcp
mcp_app = mcp.http_app(path=&quot;/&quot;)
app = FastAPI(lifespan=mcp_app.lifespan)
app.mount(&quot;/mcp&quot;, mcp_app)  # MCP endpoint at /mcp

# Incorrect - missing lifespan
app = FastAPI()
app.mount(&quot;/mcp&quot;, mcp.http_app(path=&quot;/&quot;))  # Session manager won&#39;t initialize</code></pre><p>如果您正在路径前缀下安装一个认证的 MCP 服务器，请参看 Mounting 认证服务器，以考虑重要的 OAuth 路由因素。</p><details class="mcp-en"><summary>英文对照</summary><p>If you&#39;re mounting an authenticated MCP server under a path prefix, see Mounting Authenticated Servers for important OAuth routing considerations.</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/http.html">HTTP 部署</a></p><h3 id="cors-中件软件" tabindex="-1">CORS 中件软件 <a class="header-anchor" href="#cors-中件软件" aria-label="Permalink to &quot;CORS 中件软件&quot;">​</a></h3><p>如果您的 FastAPI 应用使用 <code>CORSMiddleware</code> ，并且正在安装一个 OAuth -受保护的 FastMCP 服务器，则避免添加全应用程序的CORS中端软件。 FastMCP 和 MCP SDK已经处理过CORS的 OAuth 路由，分层的CORS中间软件可以引起冲突(如 <code>.well-known</code> 路由错误或OPSIONs请求404个错误).</p><details class="mcp-en"><summary>英文对照</summary><p>If your FastAPI app uses <code>CORSMiddleware</code> and you&#39;re mounting an OAuth-protected FastMCP server, avoid adding application-wide CORS middleware. FastMCP and the MCP SDK already handle CORS for OAuth routes, and layering CORS middleware can cause conflicts (such as 404 errors on <code>.well-known</code> routes or OPTIONS requests).</p></details><p>如果您需要 CORS在自己的 FastAPI 路由上，请使用子应用模式：挂载您的 API 和 FastMCP 作为单独的应用，每一个应用都有自己的中间软件，而不是在合并的应用程序中添加顶级 <code>CORSMiddleware</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>If you need CORS on your own FastAPI routes, use the sub-app pattern: mount your API and FastMCP as separate apps, each with their own middleware, rather than adding top-level <code>CORSMiddleware</code> to the combined application.</p></details><h3 id="组合生命板" tabindex="-1">组合生命板 <a class="header-anchor" href="#组合生命板" aria-label="Permalink to &quot;组合生命板&quot;">​</a></h3><p>如果您的 FastAPI 应用程序已经有一个生命周期(用于数据库连接，启动任务等)，那么不能简单地用 MCP 生命周期来替换它。 使用 <code>combine_lifespans</code> 运行两个：</p><details class="mcp-en"><summary>英文对照</summary><p>If your FastAPI app already has a lifespan (for database connections, startup tasks, etc.), you can&#39;t simply replace it with the MCP lifespan. Use <code>combine_lifespans</code> to run both:</p></details><p><code>python</code></p><pre><code>from fastapi import FastAPI
from fastmcp import FastMCP
from fastmcp.utilities.lifespan import combine_lifespans
from contextlib import asynccontextmanager

# Your existing lifespan
@asynccontextmanager
async def app_lifespan(app: FastAPI):
    print(&quot;Starting up the app...&quot;)
    yield
    print(&quot;Shutting down the app...&quot;)

# Create MCP server
mcp = FastMCP(&quot;Tools&quot;)
mcp_app = mcp.http_app(path=&quot;/&quot;)

# Combine both lifespans
app = FastAPI(lifespan=combine_lifespans(app_lifespan, mcp_app.lifespan))
app.mount(&quot;/mcp&quot;, mcp_app)  # MCP endpoint at /mcp</code></pre><p><code>combine_lifespans</code> 按顺序进入生命周期，逆序退出。</p><details class="mcp-en"><summary>英文对照</summary><p><code>combine_lifespans</code> enters lifespans in order and exits in reverse order.</p></details><h3 id="性能提示" tabindex="-1">性能提示 <a class="header-anchor" href="#性能提示" aria-label="Permalink to &quot;性能提示&quot;">​</a></h3><p>1. 使用内膜传输进行测试 - Pass MCP 服务器直接发送给客户端</p><details class="mcp-en"><summary>英文对照</summary><p>1. Use in-memory transport for testing - Pass MCP servers directly to clients</p></details><p>2. 设计目的建造 MCP 工具 -比自动转换复合API更好</p><details class="mcp-en"><summary>英文对照</summary><p>2. Design purpose-built MCP tools - Better than auto-converting complex APIs</p></details><p>3. 保持工具参数简单 - LLM 以焦点界面运行效果更好</p><details class="mcp-en"><summary>英文对照</summary><p>3. Keep tool parameters simple - LLMs perform better with focused interfaces</p></details><p>配置选项的更多细节，请参见 OpenAPI 整合指南。</p><details class="mcp-en"><summary>英文对照</summary><p>For more details on configuration options, see the OpenAPI Integration guide.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/openapi.html">OpenAPI 集成</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,130)])])}const P=e(s,[["render",r]]);export{l as __pageData,P as default};
